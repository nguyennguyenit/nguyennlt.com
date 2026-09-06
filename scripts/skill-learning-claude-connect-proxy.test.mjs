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
  startClaudeSubscriptionConnectProxy,
  validateClaudeSubscriptionProxyReceipt,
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
    ['platform.claude.com:443', 'documented-platform-host'],
    ['claude.ai:443', 'documented-account-host'],
    ['claude.com:443', 'documented-signin-host'],
    ['mcp-proxy.anthropic.com:443', 'documented-connector-host'],
    ['downloads.claude.ai:443', 'documented-download-host'],
    ['platform.claude.com.evil.invalid:443', 'other-target-redacted'],
    ['user:private-secret@platform.claude.com:443', 'other-target-redacted'],
    ['platform.claude.com:444', 'other-target-redacted'],
    ['private-user.platform.claude.com:443', 'other-target-redacted'],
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

async function requestTunnel(proxy, authority, authorization = buildProxyAuthorization(NONCE)) {
  const client = await connect(proxy.port);
  const response = readUntil(client, Buffer.from('\r\n\r\n'));
  client.write(
    `CONNECT ${authority} HTTP/1.1\r\nHost: ${authority}\r\nProxy-Authorization: ${authorization}\r\n\r\n`,
  );
  return { client, response: (await response).before.toString('ascii') };
}

test('subscription proxy reserves one tunnel per exact host and rejects replay', async () => {
  const sockets = new Set();
  const upstream = net.createServer((socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
    socket.pipe(socket);
  });
  const upstreamPort = await listen(upstream);
  const dials = [];
  const proxy = await startClaudeSubscriptionConnectProxy({
    host: '127.0.0.1',
    port: 0,
    nonce: NONCE,
    connectUpstream: (target) => {
      dials.push(target);
      return net.createConnection({ host: '127.0.0.1', port: upstreamPort });
    },
  });
  const clients = [];
  try {
    for (const host of ['api.anthropic.com', 'claude.ai', 'platform.claude.com']) {
      const result = await requestTunnel(proxy, `${host}:443`);
      clients.push(result.client);
      assert.match(result.response, /^HTTP\/1\.1 200/);
      const echoed = readUntil(result.client, Buffer.from('opaque-data'));
      result.client.write('opaque-data');
      await echoed;
    }
    assert.deepEqual(
      dials.map((target) => target.host),
      ['api.anthropic.com', 'claude.ai', 'platform.claude.com'],
    );
    const replay = await requestTunnel(proxy, 'claude.ai:443');
    clients.push(replay.client);
    assert.match(replay.response, /^HTTP\/1\.1 409/);
    assert.equal(dials.length, 3);
    const receipt = await proxy.close();
    assert.equal(receipt.schemaVersion, 2);
    assert.equal(receipt.tunnels.accepted, 3);
    assert.equal(receipt.tunnels.maxAccepted, 3);
    assert.equal(receipt.tunnels.oneUseNoncePerAuthority, true);
    assert.deepEqual(receipt.target.authorities, [
      'api.anthropic.com:443',
      'claude.ai:443',
      'platform.claude.com:443',
    ]);
    assert.equal(receipt.code, 'CLAUDE_PROXY_NONCE_REUSED');
    assert.equal(receipt.eligibleForAgentRuntime, false);
    assert.deepEqual(receipt.authorityGranted, []);
    assert.doesNotMatch(JSON.stringify(receipt), /opaque-data|qualification-nonce/);
  } finally {
    for (const client of clients) client.destroy();
    for (const socket of sockets) socket.destroy();
    await proxy.close();
    await closeServer(upstream);
  }
});

test('subscription proxy denies noncanonical targets and authentication failures without dialing', async () => {
  for (const authority of [
    'claude.ai:444',
    'CLAUDE.AI:443',
    'claude.ai.:443',
    'claude.ai:0443',
    'user@claude.ai:443',
    'claude.ai.attacker.invalid:443',
    'sub.claude.ai:443',
    'platform.claude.com:80',
    'mcp-proxy.anthropic.com:443',
    'downloads.claude.ai:443',
    'claude.com:443',
    '127.0.0.1:443',
  ]) {
    let dials = 0;
    const proxy = await startClaudeSubscriptionConnectProxy({
      host: '127.0.0.1',
      port: 0,
      nonce: NONCE,
      connectUpstream: () => {
        dials++;
        throw new Error('must not dial');
      },
    });
    const clients = [];
    try {
      const denied = await requestTunnel(proxy, authority);
      clients.push(denied.client);
      assert.match(denied.response, /^HTTP\/1\.1 403/);
      const later = await requestTunnel(proxy, 'api.anthropic.com:443');
      clients.push(later.client);
      assert.match(later.response, /^HTTP\/1\.1 403/);
      assert.equal(dials, 0);
      const receipt = await proxy.close();
      assert.equal(receipt.status, 'blocked');
      assert.equal(receipt.code, 'CLAUDE_PROXY_TARGET_DENIED');
    } finally {
      for (const client of clients) client.destroy();
      await proxy.close();
    }
  }
  for (const host of ['api.anthropic.com', 'claude.ai', 'platform.claude.com']) {
    const proxy = await startClaudeSubscriptionConnectProxy({
      host: '127.0.0.1',
      port: 0,
      nonce: NONCE,
      connectUpstream: () => {
        throw new Error('must not dial');
      },
    });
    try {
      const result = await requestTunnel(proxy, `${host}:443`, 'Basic invalid');
      assert.match(result.response, /^HTTP\/1\.1 407/);
      result.client.destroy();
      assert.equal((await proxy.close()).code, 'CLAUDE_PROXY_AUTH_INVALID');
    } finally {
      await proxy.close();
    }
  }
});

test('subscription proxy does not retry failed upstreams and caps tunnel lifetime', async () => {
  await assert.rejects(
    () =>
      startClaudeSubscriptionConnectProxy({
        host: '127.0.0.1',
        port: 0,
        nonce: NONCE,
        tunnelTimeoutMs: 120001,
      }),
    { code: 'CLAUDE_PROXY_OPTIONS_INVALID' },
  );
  let dials = 0;
  const proxy = await startClaudeSubscriptionConnectProxy({
    host: '127.0.0.1',
    port: 0,
    nonce: NONCE,
    connectUpstream: () => {
      dials++;
      throw new Error('private detail');
    },
  });
  try {
    const first = await requestTunnel(proxy, 'claude.ai:443');
    assert.match(first.response, /^HTTP\/1\.1 502/);
    first.client.destroy();
    const second = await requestTunnel(proxy, 'claude.ai:443');
    assert.match(second.response, /^HTTP\/1\.1 403/);
    second.client.destroy();
    assert.equal(dials, 1);
    const receipt = await proxy.close();
    assert.equal(receipt.tunnels.byAuthority['claude.ai:443'].reserved, 1);
    assert.equal(receipt.tunnels.byAuthority['claude.ai:443'].accepted, 0);
    assert.doesNotMatch(JSON.stringify(receipt), /private detail/);
  } finally {
    await proxy.close();
  }
});

test('subscription proxy reserves before concurrent dials complete', async () => {
  let dials = 0;
  const pending = [];
  const proxy = await startClaudeSubscriptionConnectProxy({
    host: '127.0.0.1',
    port: 0,
    nonce: NONCE,
    connectUpstream: () => {
      dials++;
      const socket = new net.Socket();
      pending.push(socket);
      return socket;
    },
  });
  const first = await connect(proxy.port);
  let second;
  try {
    first.write(
      `CONNECT claude.ai:443 HTTP/1.1\r\nProxy-Authorization: ${buildProxyAuthorization(NONCE)}\r\n\r\n`,
    );
    // A loopback round-trip orders the duplicate after the first header is sent;
    // the upstream deliberately remains pending until cleanup.
    second = await requestTunnel(proxy, 'claude.ai:443');
    assert.match(second.response, /^HTTP\/1\.1 409/);
    assert.equal(dials, 1);
    const receipt = await proxy.close();
    assert.equal(receipt.tunnels.byAuthority['claude.ai:443'].reserved, 1);
    assert.equal(receipt.tunnels.accepted, 0);
  } finally {
    first.destroy();
    second?.client.destroy();
    for (const socket of pending) socket.destroy();
    await proxy.close();
  }
});

test('subscription proxy reports successful three-host transport without runtime authority', async () => {
  const sockets = new Set();
  const upstream = net.createServer((socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
  });
  const port = await listen(upstream);
  const proxy = await startClaudeSubscriptionConnectProxy({
    host: '127.0.0.1',
    port: 0,
    nonce: NONCE,
    connectUpstream: () => net.createConnection({ host: '127.0.0.1', port }),
  });
  const clients = [];
  try {
    for (const authority of ['platform.claude.com:443', 'claude.ai:443', 'api.anthropic.com:443']) {
      const result = await requestTunnel(proxy, authority);
      clients.push(result.client);
      assert.match(result.response, /^HTTP\/1\.1 200/);
    }
    const receipt = await proxy.close();
    assert.equal(receipt.status, 'incomplete');
    assert.equal(receipt.tunnels.timeoutMs, 120000);
    assert.equal(validateClaudeSubscriptionProxyReceipt(receipt, true), true);
    const mutations = [
      (value) => {
        value.schemaVersion = 1;
      },
      (value) => {
        value.target.authorities.push('attacker.invalid:443');
      },
      (value) => {
        value.target.authorities.reverse();
      },
      (value) => {
        value.tunnels.maxAccepted = 4;
      },
      (value) => {
        value.tunnels.timeoutMs = 120001;
      },
      (value) => {
        value.tunnels.attempted = 4;
      },
      (value) => {
        value.tunnels.byAuthority['claude.ai:443'].reserved = 2;
      },
      (value) => {
        value.tunnels.byAuthority['claude.ai:443'].accepted = 0;
      },
      (value) => {
        value.tunnels.byAuthority['claude.ai:443'].extra = true;
      },
      (value) => {
        value.retention.payload = true;
      },
      (value) => {
        value.tls.intercepted = true;
      },
      (value) => {
        value.rawOutput = 'private';
      },
      (value) => {
        value.eligibleForAgentRuntime = true;
      },
      (value) => {
        value.authorityGranted = ['promotion'];
      },
      (value) => {
        value.bytes.clientToUpstream = -1;
      },
      (value) => {
        value.bytes.clientToUpstream = Number.MAX_SAFE_INTEGER + 1;
      },
      (value) => {
        value.status = 'blocked';
        value.code = 'CLAUDE_PROXY_TARGET_DENIED';
      },
    ];
    for (const mutate of mutations) {
      const changed = structuredClone(receipt);
      mutate(changed);
      assert.equal(validateClaudeSubscriptionProxyReceipt(changed, true), false);
    }
    const authOnly = structuredClone(receipt);
    authOnly.tunnels.byAuthority['api.anthropic.com:443'] = { reserved: 0, accepted: 0 };
    authOnly.tunnels.attempted = 2;
    authOnly.tunnels.accepted = 2;
    assert.equal(validateClaudeSubscriptionProxyReceipt(authOnly), true);
    assert.equal(validateClaudeSubscriptionProxyReceipt(authOnly, true), false);
    const blocked = structuredClone(receipt);
    blocked.status = 'blocked';
    blocked.code = 'CLAUDE_PROXY_NONCE_REUSED';
    blocked.tunnels.attempted = 4;
    assert.equal(validateClaudeSubscriptionProxyReceipt(blocked), true);
    blocked.code = 'private-message';
    assert.equal(validateClaudeSubscriptionProxyReceipt(blocked), false);
    for (const malformed of [null, {}, undefined, []])
      assert.equal(validateClaudeSubscriptionProxyReceipt(malformed), false);

    assert.equal(receipt.tunnels.accepted, 3);
    for (const counts of Object.values(receipt.tunnels.byAuthority))
      assert.deepEqual(counts, { reserved: 1, accepted: 1 });
    assert.equal(Object.hasOwn(receipt.tunnels, 'oneUseNonce'), false);
    assert.equal(Object.hasOwn(receipt.target, 'authority'), false);
    assert.equal(receipt.eligibleForAgentRuntime, false);
    assert.deepEqual(receipt.authorityGranted, []);
  } finally {
    for (const client of clients) client.destroy();
    for (const socket of sockets) socket.destroy();
    await proxy.close();
    await closeServer(upstream);
  }
});
