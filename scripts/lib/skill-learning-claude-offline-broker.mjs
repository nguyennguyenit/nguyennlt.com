import { createHash } from 'node:crypto';
import http from 'node:http';

import {
  ClaudeRuntimeQualificationError,
  buildFakeClaudeSse,
  observeClaudeRequestEnvelope,
  qualifyClaudeBrokerRequest,
  qualifyClaudeRequestEnvelope,
} from './skill-learning-claude-runtime.mjs';

const MAX_REQUEST_BYTES = 1_048_576;

function sha256(value) {
  return createHash('sha256').update(value).digest('hex');
}

function errorBody() {
  return Buffer.from(
    JSON.stringify({
      type: 'error',
      error: { type: 'qualification_rejected', message: 'request rejected' },
    }),
  );
}

function sendJson(response, statusCode) {
  const body = errorBody();
  response.writeHead(statusCode, {
    'content-type': 'application/json',
    'content-length': body.byteLength,
    'cache-control': 'no-store',
  });
  response.end(body);
}

function blockedReceipt(code) {
  return {
    schemaVersion: 1,
    kind: 'skill-learning-claude-offline-broker-receipt',
    status: 'blocked',
    code,
    eligibleForAgentRuntime: false,
    authorityGranted: [],
  };
}

function headersFromRequest(request) {
  const result = {};
  for (const [name, value] of Object.entries(request.headers)) {
    if (Array.isArray(value)) result[name] = value.join(',');
    else if (typeof value === 'string') result[name] = value;
  }
  return result;
}

function readBoundedRequest(request) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let byteLength = 0;
    let tooLarge = false;
    request.on('data', (chunk) => {
      byteLength += chunk.byteLength;
      if (byteLength > MAX_REQUEST_BYTES) {
        tooLarge = true;
        chunks.length = 0;
      } else if (!tooLarge) {
        chunks.push(chunk);
      }
    });
    request.once('end', () => resolve(tooLarge ? undefined : Buffer.concat(chunks)));
    request.once('error', reject);
  });
}

function createReceiptPromise() {
  let settle;
  const promise = new Promise((resolve) => {
    settle = resolve;
  });
  return { promise, settle };
}

export async function startClaudeOfflineBroker({
  host,
  port,
  expectedCredential,
  expectedRequest,
  envelopePolicy,
  modelId,
  outputText,
}) {
  if (host !== '127.0.0.1' || !Number.isInteger(port) || port < 0 || port > 65_535) {
    throw new ClaudeRuntimeQualificationError(
      'CLAUDE_BROKER_OPTIONS_INVALID',
      'offline Claude broker options are invalid',
    );
  }
  if (Boolean(expectedRequest) === Boolean(envelopePolicy)) {
    throw new ClaudeRuntimeQualificationError(
      'CLAUDE_BROKER_OPTIONS_INVALID',
      'offline Claude broker requires exactly one strict request or observation policy',
    );
  }
  const receiptState = createReceiptPromise();
  let consumed = false;
  let receiptSettled = false;
  let closePromise;
  const sockets = new Set();
  const settleReceipt = (value) => {
    if (receiptSettled) return;
    receiptSettled = true;
    receiptState.settle(value);
  };

  const server = http.createServer(async (request, response) => {
    if (request.method === 'HEAD' && request.url === '/api/hello') {
      sendJson(response, 404);
      return;
    }
    if (request.method !== 'POST' || request.url !== '/v1/messages?beta=true') {
      sendJson(response, 404);
      return;
    }
    if (consumed) {
      sendJson(response, 409);
      return;
    }

    let route;
    try {
      route = qualifyClaudeBrokerRequest({
        method: request.method,
        url: request.url,
        headers: headersFromRequest(request),
        expectedCredential,
      });
    } catch (error) {
      const code =
        error instanceof ClaudeRuntimeQualificationError
          ? error.code
          : 'CLAUDE_BROKER_REQUEST_INVALID';
      sendJson(
        response,
        code === 'CLAUDE_BROKER_CREDENTIAL_INVALID' ||
          code === 'CLAUDE_BROKER_AUTHORIZATION_UNEXPECTED'
          ? 401
          : 422,
      );
      return;
    }

    consumed = true;
    let requestBytes;
    try {
      requestBytes = await readBoundedRequest(request);
    } catch {
      settleReceipt(blockedReceipt('CLAUDE_BROKER_REQUEST_READ_FAILED'));
      sendJson(response, 400);
      return;
    }
    if (!requestBytes) {
      settleReceipt(blockedReceipt('CLAUDE_BROKER_REQUEST_TOO_LARGE'));
      sendJson(response, 413);
      return;
    }

    let requestReceipt;
    let observation;
    try {
      if (expectedRequest) {
        requestReceipt = qualifyClaudeRequestEnvelope(requestBytes, expectedRequest);
      } else {
        observation = observeClaudeRequestEnvelope(requestBytes, envelopePolicy);
      }
    } catch (error) {
      const code =
        error instanceof ClaudeRuntimeQualificationError
          ? error.code
          : 'CLAUDE_BROKER_REQUEST_INVALID';
      settleReceipt(blockedReceipt(code));
      sendJson(response, 422);
      return;
    }

    const responseBytes = buildFakeClaudeSse({ modelId, outputText });
    const receipt = {
      schemaVersion: 1,
      kind: 'skill-learning-claude-offline-broker-receipt',
      status: 'incomplete',
      eligibleForAgentRuntime: false,
      route,
      ...(requestReceipt ? { request: requestReceipt } : { observation }),
      response: {
        sha256: sha256(responseBytes),
        byteLength: responseBytes.byteLength,
        fullyBufferedBeforeDelivery: true,
        profile: 'anthropic-text-only-sse-v1',
      },
      blockingReasons: [
        'PRODUCTION_TRANSPORT_UNQUALIFIED',
        'PROVIDER_CREDENTIAL_UNAVAILABLE',
        'AUTHENTICATED_MODEL_IDENTITY_UNATTESTED',
      ],
      authorityGranted: [],
    };
    response.writeHead(200, {
      'content-type': 'text/event-stream; charset=utf-8',
      'content-length': responseBytes.byteLength,
      'cache-control': 'no-store',
    });
    response.end(responseBytes, () => settleReceipt(receipt));
  });
  server.on('connection', (socket) => {
    sockets.add(socket);
    socket.once('close', () => sockets.delete(socket));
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
    throw new ClaudeRuntimeQualificationError(
      'CLAUDE_BROKER_LISTEN_FAILED',
      'offline Claude broker did not bind a TCP port',
    );
  }

  return {
    host,
    port: address.port,
    receipt: receiptState.promise,
    close: () => {
      if (closePromise) return closePromise;
      settleReceipt(blockedReceipt('CLAUDE_BROKER_CLOSED_BEFORE_RECEIPT'));
      closePromise = new Promise((resolve, reject) => {
        if (!server.listening) {
          resolve();
          return;
        }
        server.close((error) => (error ? reject(error) : resolve()));
        for (const socket of sockets) socket.destroy();
      });
      return closePromise;
    },
  };
}
