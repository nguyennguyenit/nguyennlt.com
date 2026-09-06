import assert from 'node:assert/strict';
import net from 'node:net';
import test from 'node:test';

import {
  ClaudeConnectProxyError,
  buildClaudeSubscriptionSandboxProfile,
  buildProxyAuthorization,
  parseClaudeConnectAuthority,
  readClaudeConnectTargetDiagnostics,
  startClaudeConnectProxy,
} from './lib/skill-learning-claude-connect-proxy.mjs';

const NONCE = 'qualification-nonce-1234567890';

function listen(server) {
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      server.off('error', reject);
      resolve(server.address().port);
    });
  });
}

function connect(port) {
  return new Promise((resolve, reject) => {
    const socket = net.createConnection({ host: '127.0.0.1', port });
    socket.once('connect', () => resolve(socket));
    socket.once('error', reject);
  });
}

function readUntil(socket, marker) {
  return new Promise((resolve, reject) => {
    let buffered = Buffer.alloc(0);
    const onData = (chunk) => {
      buffered = Buffer.concat([buffered, chunk]);
      const index = buffered.indexOf(marker);
      if (index === -1) return;
      cleanup();
      resolve({
        before: buffered.subarray(0, index + marker.byteLength),
        after: buffered.subarray(index + marker.byteLength),
      });
    };
    const onError = (error) => {
      cleanup();
      reject(error);
    };
    const onClose = () => {
      cleanup();
      reject(new Error('socket closed before marker'));
    };
    const cleanup = () => {
      socket.off('data', onData);
      socket.off('error', onError);
      socket.off('close', onClose);
    };
    socket.on('data', onData);
    socket.once('error', onError);
    socket.once('close', onClose);
  });
}

async function closeServer(server) {
  await new Promise((resolve, reject) =>
    server.close((error) => (error ? reject(error) : resolve())),
  );
}

test('accepts only the exact Anthropic TLS authority', () => {
  assert.deepEqual(parseClaudeConnectAuthority('api.anthropic.com:443'), {
    host: 'api.anthropic.com',
    port: 443,
  });
  for (const authority of [
    'api.anthropic.com',
    'api.anthropic.com:444',
    'api.anthropic.com.:443',
    'API.ANTHROPIC.COM:443',
    'user@api.anthropic.com:443',
    '127.0.0.1:443',
    '[::1]:443',
    'api.anthropic.com:443 extra',
    'api.anthropic.com:443\r\nHost: attacker.invalid',
  ]) {
    assert.throws(
      () => parseClaudeConnectAuthority(authority),
      (error) =>
        error instanceof ClaudeConnectProxyError && error.code === 'CLAUDE_PROXY_TARGET_DENIED',
    );
  }
});

test('builds an exact-port sandbox with one exact writable scratch root', () => {
  const scratchRoot = '/private/var/folders/qualification/scratch-root';
  const profile = buildClaudeSubscriptionSandboxProfile(43_219, scratchRoot);
  assert.match(profile, /\(deny file-write\*\)/);
  assert.match(profile, /\(deny process-fork\)/);
  assert.match(
    profile,
    /\(allow file-write\* \(subpath "\/private\/var\/folders\/qualification\/scratch-root"\)\)/,
  );
  assert.match(profile, /\(deny network\*\)/);
  assert.match(profile, /localhost:43219/);
  assert.doesNotMatch(profile, /localhost:\*/);
  assert.throws(
    () => buildClaudeSubscriptionSandboxProfile(0, scratchRoot),
    (error) => error instanceof ClaudeConnectProxyError,
  );
  for (const invalidRoot of [
    undefined,
    'relative/scratch',
    '/private/var/folders/qualification/scratch"\n(allow file-write*)',
  ]) {
    assert.throws(
      () => buildClaudeSubscriptionSandboxProfile(43_219, invalidRoot),
      (error) => error instanceof ClaudeConnectProxyError,
    );
  }
  assert.throws(
    () => buildClaudeSubscriptionSandboxProfile(43_219, '/'),
    (error) => error instanceof ClaudeConnectProxyError,
  );
});

test('tunnels one authenticated opaque connection and emits only sanitized metadata', async () => {
  const upstreamSockets = new Set();
  const upstream = net.createServer((socket) => {
    upstreamSockets.add(socket);
    socket.once('close', () => upstreamSockets.delete(socket));
    socket.pipe(socket);
  });
  const upstreamPort = await listen(upstream);
  const proxy = await startClaudeConnectProxy({
    host: '127.0.0.1',
    port: 0,
    nonce: NONCE,
    connectUpstream: () => net.createConnection({ host: '127.0.0.1', port: upstreamPort }),
  });
  const client = await connect(proxy.port);
  try {
    const responsePromise = readUntil(client, Buffer.from('\r\n\r\n'));
    client.write(
      [
        'CONNECT api.anthropic.com:443 HTTP/1.1',
        'Host: api.anthropic.com:443',
        `Proxy-Authorization: ${buildProxyAuthorization(NONCE)}`,
        '',
        '',
      ].join('\r\n'),
    );
    const response = await responsePromise;
    assert.match(response.before.toString('ascii'), /^HTTP\/1\.1 200/);

    const echoedPromise = readUntil(client, Buffer.from('opaque-payload'));
    client.write('opaque-payload');
    await echoedPromise;
    client.end();
    await new Promise((resolve) => client.once('close', resolve));

    const receipt = await proxy.close();
    const serialized = JSON.stringify(receipt);
    assert.equal(receipt.status, 'incomplete');
    assert.equal(receipt.eligibleForAgentRuntime, false);
    assert.equal(receipt.target.authority, 'api.anthropic.com:443');
    assert.equal(receipt.tunnels.accepted, 1);
    assert.equal(receipt.tls.intercepted, false);
    assert.equal(receipt.retention.headers, false);
    assert.equal(receipt.retention.payload, false);
    assert.ok(receipt.blockingReasons.includes('BROAD_HOST_READ_SURFACE_UNATTESTED'));
    assert.deepEqual(receipt.authorityGranted, []);
    assert.doesNotMatch(serialized, new RegExp(NONCE));
    assert.doesNotMatch(serialized, /opaque-payload/);
  } finally {
    client.destroy();
    for (const socket of upstreamSockets) socket.destroy();
    await proxy.close();
    await closeServer(upstream);
  }
});

test('rejects wrong proxy auth and never opens the upstream tunnel', async () => {
  let dialCount = 0;
  const proxy = await startClaudeConnectProxy({
    host: '127.0.0.1',
    port: 0,
    nonce: NONCE,
    connectUpstream: () => {
      dialCount += 1;
      return net.createConnection({ host: '127.0.0.1', port: 9 });
    },
  });
  const client = await connect(proxy.port);
  try {
    const responsePromise = readUntil(client, Buffer.from('\r\n\r\n'));
    client.write(
      [
        'CONNECT api.anthropic.com:443 HTTP/1.1',
        'Host: api.anthropic.com:443',
        `Proxy-Authorization: ${buildProxyAuthorization(`${NONCE}-wrong`)}`,
        '',
        '',
      ].join('\r\n'),
    );
    const response = await responsePromise;
    assert.match(response.before.toString('ascii'), /^HTTP\/1\.1 407/);
    assert.equal(dialCount, 0);
    const receipt = await proxy.close();
    assert.equal(receipt.status, 'blocked');
    assert.equal(receipt.code, 'CLAUDE_PROXY_AUTH_INVALID');
    assert.doesNotMatch(JSON.stringify(receipt), new RegExp(NONCE));
  } finally {
    client.destroy();
    await proxy.close();
  }
});

test('refuses non-loopback listeners and unsafe policies before binding', async () => {
  await assert.rejects(
    () => startClaudeConnectProxy({ host: '0.0.0.0', port: 0, nonce: NONCE }),
    (error) =>
      error instanceof ClaudeConnectProxyError && error.code === 'CLAUDE_PROXY_OPTIONS_INVALID',
  );
  await assert.rejects(
    () => startClaudeConnectProxy({ host: '127.0.0.1', port: 0, nonce: 'short' }),
    (error) =>
      error instanceof ClaudeConnectProxyError && error.code === 'CLAUDE_PROXY_OPTIONS_INVALID',
  );
});

test('classifies rejected targets without retaining arbitrary authority bytes or dialing', async () => {
  const cases = [
    ['api.anthropic.com', 'api-missing-port'],
    ['api.anthropic.com:0443', 'api-noncanonical-port'],
    ['api.anthropic.com:444', 'api-other-port'],
    ['API.ANTHROPIC.COM:443', 'api-noncanonical-host'],
    ['api.anthropic.com.:443', 'api-noncanonical-host'],
    ['private-user-secret.example:443', 'other-target-redacted'],
    ['user:private-secret@api.anthropic.com:443', 'other-target-redacted'],
    ['api.anthropic.com.evil.invalid:443', 'other-target-redacted'],
    ['[::1]:443', 'other-target-redacted'],
  ];
  for (const [authority, category] of cases) {
    let dialCount = 0;
    const proxy = await startClaudeConnectProxy({
      host: '127.0.0.1',
      port: 0,
      nonce: NONCE,
      connectUpstream: () => {
        dialCount += 1;
        throw new Error('unexpected dial');
      },
    });
    const client = await connect(proxy.port);
    try {
      assert.deepEqual(readClaudeConnectTargetDiagnostics(proxy), {
        schemaVersion: 1,
        firstRejectedTargetCategory: null,
      });
      const response = readUntil(client, Buffer.from('\r\n\r\n'));
      client.write(`CONNECT ${authority} HTTP/1.1\r\nHost: private-header\r\n\r\n`);
      assert.match((await response).before.toString(), /^HTTP\/1.1 403/);
      const receipt = await proxy.close();
      assert.equal(receipt.code, 'CLAUDE_PROXY_TARGET_DENIED');
      assert.equal(receipt.tunnels.accepted, 0);
      assert.equal(dialCount, 0);
      const diagnostic = readClaudeConnectTargetDiagnostics(proxy);
      assert.deepEqual(diagnostic, { schemaVersion: 1, firstRejectedTargetCategory: category });
      diagnostic.firstRejectedTargetCategory = 'private-secret';
      assert.equal(readClaudeConnectTargetDiagnostics(proxy).firstRejectedTargetCategory, category);
      assert.doesNotMatch(
        JSON.stringify([receipt, readClaudeConnectTargetDiagnostics(proxy)]),
        /private-|user:|evil\.invalid/,
      );
      assert.equal('targetDiagnostics' in receipt, false);
    } finally {
      client.destroy();
      await proxy.close();
    }
  }
});

test('diagnostic channel rejects caller-shaped proxy objects', () => {
  for (const value of [null, {}, { firstRejectedTargetCategory: 'private-secret' }]) {
    assert.throws(
      () => readClaudeConnectTargetDiagnostics(value),
      (error) => error.code === 'CLAUDE_PROXY_DIAGNOSTICS_UNAVAILABLE',
    );
  }
});

test('keeps only the first rejected category across repeated requests', async () => {
  const proxy = await startClaudeConnectProxy({ host: '127.0.0.1', port: 0, nonce: NONCE });
  try {
    for (const authority of ['api.anthropic.com:444', 'private-second.example:443']) {
      const client = await connect(proxy.port);
      try {
        const response = readUntil(client, Buffer.from('\r\n\r\n'));
        client.write(`CONNECT ${authority} HTTP/1.1\r\n\r\n`);
        assert.match((await response).before.toString(), /^HTTP\/1.1 403/);
      } finally {
        client.destroy();
      }
    }
    assert.equal(
      readClaudeConnectTargetDiagnostics(proxy).firstRejectedTargetCategory,
      'api-other-port',
    );
    const receipt = await proxy.close();
    assert.equal(receipt.tunnels.accepted, 0);
    assert.equal(receipt.tunnels.attempted, 2);
    assert.equal(receipt.eligibleForAgentRuntime, false);
    assert.deepEqual(receipt.authorityGranted, []);
  } finally {
    await proxy.close();
  }
});
