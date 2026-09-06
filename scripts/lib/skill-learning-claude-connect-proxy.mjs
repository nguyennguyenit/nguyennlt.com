import { timingSafeEqual } from 'node:crypto';
import http from 'node:http';
import net from 'node:net';
import path from 'node:path';
import { canonicalJson } from './skill-learning-contract.mjs';

const targetDiagnosticReaders = new WeakMap();

const TARGET_AUTHORITY = 'api.anthropic.com:443';
const SUBSCRIPTION_AUTHORITIES = Object.freeze([
  TARGET_AUTHORITY,
  'claude.ai:443',
  'platform.claude.com:443',
]);
const MAX_HEADER_BYTES = 8 * 1024;
const DEFAULT_MAX_TUNNEL_BYTES = 32 * 1024 * 1024;
const DEFAULT_TUNNEL_TIMEOUT_MS = 120_000;

export class ClaudeConnectProxyError extends Error {
  constructor(code, message) {
    super(message);
    this.name = 'ClaudeConnectProxyError';
    this.code = code;
  }
}

function fail(code, message) {
  throw new ClaudeConnectProxyError(code, message);
}

function equalSecret(left, right) {
  if (typeof left !== 'string' || typeof right !== 'string') return false;
  const leftBytes = Buffer.from(left);
  const rightBytes = Buffer.from(right);
  return leftBytes.byteLength === rightBytes.byteLength && timingSafeEqual(leftBytes, rightBytes);
}

export function parseClaudeConnectAuthority(authority) {
  if (authority !== TARGET_AUTHORITY) {
    fail('CLAUDE_PROXY_TARGET_DENIED', 'CONNECT target is not allowlisted');
  }
  return { host: 'api.anthropic.com', port: 443 };
}

// Retain a fixed label only: unknown authorities can contain private hostnames or credentials.
function rejectedTargetCategory(authority) {
  if (authority === 'api.anthropic.com') return 'api-missing-port';
  if (/^api\.anthropic\.com:0+443$/.test(authority)) return 'api-noncanonical-port';
  if (/^api\.anthropic\.com:[0-9]{1,5}$/.test(authority)) return 'api-other-port';
  if (/^api\.anthropic\.com\.?:443$/i.test(authority)) return 'api-noncanonical-host';
  // Classification only; recognizing a service never grants access to that authority.
  switch (authority) {
    case 'platform.claude.com:443':
      return 'documented-platform-host';
    case 'claude.ai:443':
      return 'documented-account-host';
    case 'claude.com:443':
      return 'documented-signin-host';
    case 'mcp-proxy.anthropic.com:443':
      return 'documented-connector-host';
    case 'downloads.claude.ai:443':
      return 'documented-download-host';
    default:
      return 'other-target-redacted';
  }
}

export function readClaudeConnectTargetDiagnostics(proxy) {
  const read = targetDiagnosticReaders.get(proxy);
  if (!read)
    fail('CLAUDE_PROXY_DIAGNOSTICS_UNAVAILABLE', 'local proxy diagnostics are unavailable');
  return { schemaVersion: 1, firstRejectedTargetCategory: read() };
}

export function buildProxyAuthorization(nonce) {
  if (typeof nonce !== 'string' || nonce.length < 24 || nonce.length > 256) {
    fail('CLAUDE_PROXY_OPTIONS_INVALID', 'proxy nonce policy is invalid');
  }
  return `Basic ${Buffer.from(`qualification:${nonce}`).toString('base64')}`;
}

export function buildClaudeSubscriptionSandboxProfile(proxyPort, scratchRoot) {
  const scratchRootValid =
    typeof scratchRoot === 'string' &&
    scratchRoot.length > 1 &&
    scratchRoot.length <= 1_024 &&
    path.isAbsolute(scratchRoot) &&
    path.normalize(scratchRoot) === scratchRoot &&
    /^\/(?:[A-Za-z0-9._-]+\/)*[A-Za-z0-9._-]+$/.test(scratchRoot);
  if (!Number.isInteger(proxyPort) || proxyPort < 1 || proxyPort > 65_535 || !scratchRootValid) {
    fail('CLAUDE_PROXY_OPTIONS_INVALID', 'proxy port policy is invalid');
  }
  return [
    '(version 1)',
    '(allow default)',
    '(deny file-write*)',
    `(allow file-write* (literal "${scratchRoot}"))`,
    `(allow file-write* (subpath "${scratchRoot}"))`,
    `(deny file-write-mode (literal "${scratchRoot}"))`,
    `(deny file-write-owner (literal "${scratchRoot}"))`,
    `(deny file-write-unlink (literal "${scratchRoot}"))`,
    '(deny process-fork)',
    '(deny network*)',
    `(allow network-outbound (remote ip "localhost:${proxyPort}"))`,
  ].join('');
}

function headerCount(request, name) {
  let count = 0;
  for (let index = 0; index < request.rawHeaders.length; index += 2) {
    if (request.rawHeaders[index]?.toLowerCase() === name) count += 1;
  }
  return count;
}

function writeConnectError(socket, statusCode, reason) {
  if (!socket.destroyed) {
    socket.end(
      `HTTP/1.1 ${statusCode} ${reason}\r\nConnection: close\r\nContent-Length: 0\r\n\r\n`,
    );
  }
}

function defaultConnectUpstream({ host, port }) {
  return net.createConnection({ host, port });
}

function sanitizedReceipt({ status, code, attempts, accepted, bytes }) {
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-connect-proxy-receipt',
    status,
    ...(code ? { code } : {}),
    eligibleForAgentRuntime: false,
    target: { authority: TARGET_AUTHORITY, exactAllowlist: true },
    tunnels: { attempted: attempts, accepted, oneUseNonce: true },
    bytes: {
      clientToUpstream: bytes.clientToUpstream,
      upstreamToClient: bytes.upstreamToClient,
    },
    tls: { intercepted: false, contentsObservable: false },
    retention: { headers: false, payload: false, credential: false },
    blockingReasons: [
      'OPAQUE_TLS_REQUEST_ENVELOPE_UNATTESTED',
      'SUBSCRIPTION_AUTH_REFRESH_BOUNDARY_UNQUALIFIED',
      'KEYCHAIN_SIDE_EFFECTS_UNATTESTED',
      'MANAGED_POLICY_BOUNDARY_UNATTESTED',
      'BROAD_HOST_READ_SURFACE_UNATTESTED',
    ],
    authorityGranted: [],
  };
}

export function startClaudeConnectProxy(options) {
  return startConnectProxy(options, false);
}

export function startClaudeSubscriptionConnectProxy(options) {
  return startConnectProxy(options, true);
}

async function startConnectProxy(
  {
    host,
    port,
    nonce,
    connectUpstream = defaultConnectUpstream,
    maxTunnelBytes = DEFAULT_MAX_TUNNEL_BYTES,
    tunnelTimeoutMs = DEFAULT_TUNNEL_TIMEOUT_MS,
  },
  subscriptionPolicy,
) {
  if (
    host !== '127.0.0.1' ||
    !Number.isInteger(port) ||
    port < 0 ||
    port > 65_535 ||
    typeof nonce !== 'string' ||
    nonce.length < 24 ||
    nonce.length > 256 ||
    typeof connectUpstream !== 'function' ||
    !Number.isInteger(maxTunnelBytes) ||
    maxTunnelBytes < 1_024 ||
    maxTunnelBytes > 128 * 1024 * 1024 ||
    !Number.isInteger(tunnelTimeoutMs) ||
    tunnelTimeoutMs < 1_000 ||
    tunnelTimeoutMs > (subscriptionPolicy ? 120_000 : 300_000)
  ) {
    fail('CLAUDE_PROXY_OPTIONS_INVALID', 'CONNECT proxy options are invalid');
  }

  const expectedAuthorization = buildProxyAuthorization(nonce);
  const clientSockets = new Set();
  const upstreamSockets = new Set();
  const bytes = { clientToUpstream: 0, upstreamToClient: 0 };
  let attempts = 0;
  let accepted = 0;
  const allowedAuthorities = subscriptionPolicy ? SUBSCRIPTION_AUTHORITIES : [TARGET_AUTHORITY];
  const reservedAuthorities = new Set();
  const acceptedByAuthority = Object.fromEntries(
    allowedAuthorities.map((authority) => [authority, 0]),
  );
  let blockedCode;
  let firstRejectedTargetCategory = null;
  let closePromise;

  const block = (code) => {
    blockedCode ??= code;
  };

  const server = http.createServer({ maxHeaderSize: MAX_HEADER_BYTES }, (_request, response) => {
    block('CLAUDE_PROXY_NON_CONNECT_REQUEST');
    response.writeHead(405, { connection: 'close', 'content-length': '0' });
    response.end();
  });

  server.on('connect', (request, clientSocket, head) => {
    attempts += 1;
    clientSockets.add(clientSocket);
    clientSocket.once('close', () => clientSockets.delete(clientSocket));

    if (subscriptionPolicy && blockedCode) {
      writeConnectError(clientSocket, 403, 'Forbidden');
      return;
    }
    let target;
    try {
      if (subscriptionPolicy) {
        if (!allowedAuthorities.includes(request.url)) {
          fail('CLAUDE_PROXY_TARGET_DENIED', 'CONNECT target is not allowlisted');
        }
        target = { host: request.url.slice(0, -4), port: 443 };
      } else {
        target = parseClaudeConnectAuthority(request.url);
      }
    } catch (error) {
      firstRejectedTargetCategory ??= rejectedTargetCategory(request.url);
      block(error.code ?? 'CLAUDE_PROXY_TARGET_DENIED');
      writeConnectError(clientSocket, 403, 'Forbidden');
      return;
    }
    if (
      request.method !== 'CONNECT' ||
      headerCount(request, 'proxy-authorization') !== 1 ||
      headerCount(request, 'host') > 1 ||
      !equalSecret(request.headers['proxy-authorization'], expectedAuthorization)
    ) {
      block('CLAUDE_PROXY_AUTH_INVALID');
      writeConnectError(clientSocket, 407, 'Proxy Authentication Required');
      return;
    }
    if (
      reservedAuthorities.has(request.url) ||
      reservedAuthorities.size >= allowedAuthorities.length
    ) {
      block('CLAUDE_PROXY_NONCE_REUSED');
      writeConnectError(clientSocket, 409, 'Conflict');
      return;
    }
    reservedAuthorities.add(request.url);

    let upstreamSocket;
    try {
      upstreamSocket = connectUpstream(target);
    } catch {
      block('CLAUDE_PROXY_UPSTREAM_CONNECT_FAILED');
      writeConnectError(clientSocket, 502, 'Bad Gateway');
      return;
    }
    if (!(upstreamSocket instanceof net.Socket)) {
      block('CLAUDE_PROXY_UPSTREAM_INVALID');
      writeConnectError(clientSocket, 502, 'Bad Gateway');
      return;
    }
    upstreamSockets.add(upstreamSocket);
    upstreamSocket.once('close', () => upstreamSockets.delete(upstreamSocket));

    const closeTunnel = (code) => {
      if (code) block(code);
      clientSocket.destroy();
      upstreamSocket.destroy();
    };
    const relay = (chunk, destination, direction) => {
      bytes[direction] += chunk.byteLength;
      if (bytes[direction] > maxTunnelBytes) {
        closeTunnel('CLAUDE_PROXY_TUNNEL_TOO_LARGE');
        return;
      }
      if (!destination.destroyed) destination.write(chunk);
    };
    const timer = setTimeout(() => closeTunnel('CLAUDE_PROXY_TUNNEL_TIMEOUT'), tunnelTimeoutMs);
    timer.unref?.();
    const clearTimer = () => clearTimeout(timer);
    clientSocket.once('close', clearTimer);
    upstreamSocket.once('close', clearTimer);
    clientSocket.once('error', () => closeTunnel('CLAUDE_PROXY_CLIENT_FAILED'));
    upstreamSocket.once('error', () => closeTunnel('CLAUDE_PROXY_UPSTREAM_CONNECT_FAILED'));
    clientSocket.on('data', (chunk) => relay(chunk, upstreamSocket, 'clientToUpstream'));
    upstreamSocket.on('data', (chunk) => relay(chunk, clientSocket, 'upstreamToClient'));
    clientSocket.once('end', () => upstreamSocket.end());
    upstreamSocket.once('end', () => clientSocket.end());

    upstreamSocket.once('connect', () => {
      accepted += 1;
      acceptedByAuthority[request.url] += 1;
      clientSocket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
      if (head.byteLength > 0) relay(head, upstreamSocket, 'clientToUpstream');
    });
  });

  server.on('clientError', (_error, socket) => {
    block('CLAUDE_PROXY_HTTP_INVALID');
    writeConnectError(socket, 400, 'Bad Request');
  });
  server.on('connection', (socket) => {
    clientSockets.add(socket);
    socket.once('close', () => clientSockets.delete(socket));
  });

  await new Promise((resolve, reject) => {
    const onError = (error) => {
      server.off('listening', onListening);
      reject(error);
    };
    const onListening = () => {
      server.off('error', onError);
      resolve();
    };
    server.once('error', onError);
    server.once('listening', onListening);
    server.listen(port, host);
  });
  const address = server.address();
  if (!address || typeof address === 'string') {
    await new Promise((resolve) => server.close(resolve));
    fail('CLAUDE_PROXY_LISTEN_FAILED', 'CONNECT proxy did not bind a TCP port');
  }

  const proxy = {
    host,
    port: address.port,
    close: () => {
      if (closePromise) return closePromise;
      closePromise = new Promise((resolve, reject) => {
        const finish = (error) => {
          for (const socket of clientSockets) socket.destroy();
          for (const socket of upstreamSockets) socket.destroy();
          if (error) {
            reject(error);
            return;
          }
          const code = blockedCode ?? (accepted === 0 ? 'CLAUDE_PROXY_NO_TUNNEL' : undefined);
          const receipt = sanitizedReceipt({
            status: code ? 'blocked' : 'incomplete',
            code,
            attempts,
            accepted,
            bytes,
          });
          if (subscriptionPolicy) {
            receipt.schemaVersion = 2;
            receipt.target = { authorities: [...SUBSCRIPTION_AUTHORITIES], exactAllowlist: true };
            receipt.tunnels = {
              attempted: attempts,
              accepted,
              maxAccepted: 3,
              oneUseNoncePerAuthority: true,
              timeoutMs: tunnelTimeoutMs,
              byAuthority: Object.fromEntries(
                allowedAuthorities.map((authority) => [
                  authority,
                  {
                    reserved: reservedAuthorities.has(authority) ? 1 : 0,
                    accepted: acceptedByAuthority[authority],
                  },
                ]),
              ),
            };
          }
          resolve(receipt);
        };
        if (!server.listening) {
          finish();
          return;
        }
        server.close(finish);
        for (const socket of clientSockets) socket.destroy();
        for (const socket of upstreamSockets) socket.destroy();
      });
      return closePromise;
    },
  };
  targetDiagnosticReaders.set(proxy, () => firstRejectedTargetCategory);
  return proxy;
}

export function claudeSubscriptionNetworkPolicy() {
  return {
    authorities: [...SUBSCRIPTION_AUTHORITIES],
    maxAccepted: 3,
    maxPerAuthority: 1,
    processTimeoutMs: 120000,
  };
}

// Validate evidence shape only; authenticity comes from the local host execution path.
export function validateClaudeSubscriptionProxyReceipt(receipt, requireSuccess = false) {
  try {
    const { tunnels, bytes, status, code } = receipt;
    const integer = (value) => Number.isSafeInteger(value) && value >= 0;
    if (
      !['blocked', 'incomplete'].includes(status) ||
      (status === 'blocked' ? !/^CLAUDE_PROXY_[A-Z0-9_]+$/.test(code ?? '') : code !== undefined) ||
      !integer(tunnels.attempted) ||
      !integer(tunnels.accepted) ||
      tunnels.accepted > 3 ||
      tunnels.accepted > tunnels.attempted ||
      tunnels.timeoutMs !== 120000 ||
      !integer(bytes.clientToUpstream) ||
      !integer(bytes.upstreamToClient)
    )
      return false;
    let reserved = 0;
    let accepted = 0;
    const counts = {};
    for (const authority of SUBSCRIPTION_AUTHORITIES) {
      const count = tunnels.byAuthority[authority];
      if (
        ![0, 1].includes(count.reserved) ||
        ![0, 1].includes(count.accepted) ||
        count.accepted > count.reserved
      )
        return false;
      reserved += count.reserved;
      accepted += count.accepted;
      counts[authority] = { reserved: count.reserved, accepted: count.accepted };
    }
    if (
      accepted !== tunnels.accepted ||
      reserved > tunnels.attempted ||
      (status === 'incomplete' && accepted === 0) ||
      (requireSuccess &&
        (status !== 'incomplete' ||
          accepted !== reserved ||
          tunnels.attempted !== reserved ||
          counts[TARGET_AUTHORITY].accepted !== 1))
    )
      return false;
    const expected = sanitizedReceipt({
      status,
      code,
      attempts: tunnels.attempted,
      accepted,
      bytes: {
        clientToUpstream: bytes.clientToUpstream,
        upstreamToClient: bytes.upstreamToClient,
      },
    });
    expected.schemaVersion = 2;
    expected.target = { authorities: [...SUBSCRIPTION_AUTHORITIES], exactAllowlist: true };
    expected.tunnels = {
      attempted: tunnels.attempted,
      accepted,
      maxAccepted: 3,
      oneUseNoncePerAuthority: true,
      timeoutMs: 120000,
      byAuthority: counts,
    };
    return canonicalJson(receipt) === canonicalJson(expected);
  } catch {
    return false;
  }
}
