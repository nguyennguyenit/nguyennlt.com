#!/usr/bin/env node
import childProcess from 'node:child_process';
import { createHash } from 'node:crypto';
import dgram from 'node:dgram';
import dns from 'node:dns';
import http from 'node:http';
import https from 'node:https';
import { registerHooks, syncBuiltinESMExports } from 'node:module';
import net from 'node:net';
import tls from 'node:tls';

const MAX_MODULES = 512;
const modules = new Map();
const builtins = new Set();

function blockSideEffect() {
  throw Object.assign(new Error('side effect is unavailable during import-only tracing'), {
    code: 'SOURCE_TRACE_SIDE_EFFECT_BLOCKED',
  });
}

function replaceFunctions(target, names) {
  for (const name of names) {
    Object.defineProperty(target, name, {
      configurable: false,
      enumerable: true,
      value: blockSideEffect,
      writable: false,
    });
  }
}

replaceFunctions(childProcess, [
  'exec',
  'execFile',
  'execFileSync',
  'execSync',
  'fork',
  'spawn',
  'spawnSync',
]);
Object.defineProperty(childProcess.ChildProcess.prototype, 'spawn', {
  configurable: false,
  value: blockSideEffect,
  writable: false,
});
replaceFunctions(dgram, ['createSocket']);
replaceFunctions(dns, ['lookup', 'lookupService', 'resolve', 'resolve4', 'resolve6', 'resolveAny']);
replaceFunctions(http, ['get', 'request']);
replaceFunctions(https, ['get', 'request']);
replaceFunctions(net, ['connect', 'createConnection']);
replaceFunctions(tls, ['connect']);
Object.defineProperty(globalThis, 'fetch', {
  configurable: false,
  value: blockSideEffect,
  writable: false,
});
syncBuiltinESMExports();

function canonicalJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalJson).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value)
      .sort()
      .map((key) => `${JSON.stringify(key)}:${canonicalJson(value[key])}`)
      .join(',')}}`;
  }
  return JSON.stringify(value);
}

function sourceBytes(source) {
  if (typeof source === 'string') return Buffer.from(source);
  if (source instanceof ArrayBuffer) return Buffer.from(source);
  if (ArrayBuffer.isView(source)) {
    return Buffer.from(source.buffer, source.byteOffset, source.byteLength);
  }
  throw Object.assign(new Error('loader did not expose source bytes'), {
    code: 'SOURCE_TRACE_BYTES_UNAVAILABLE',
  });
}

function recordBuiltin(url) {
  if (url.startsWith('node:')) builtins.add(url);
}

if (process.argv.length !== 4) {
  process.stderr.write('{"code":"SOURCE_TRACE_ARGUMENT_INVALID"}\n');
  process.exit(1);
}

const entrypointUrl = process.argv[2];

registerHooks({
  resolve(specifier, context, nextResolve) {
    const result = nextResolve(specifier, context);
    recordBuiltin(result.url);
    return result;
  },
  load(url, context, nextLoad) {
    const result = nextLoad(url, context);
    if (url.startsWith('node:')) {
      recordBuiltin(url);
      return result;
    }
    if (!url.startsWith('file:')) {
      throw Object.assign(new Error('unsupported module URL'), {
        code: 'SOURCE_TRACE_URL_UNSUPPORTED',
      });
    }
    if (!['module', 'commonjs', 'json'].includes(result.format)) {
      throw Object.assign(new Error('unsupported module format'), {
        code: 'SOURCE_TRACE_FORMAT_UNSUPPORTED',
      });
    }
    const bytes = sourceBytes(result.source);
    modules.set(url, {
      url,
      format: result.format,
      byteLength: bytes.byteLength,
      sha256: createHash('sha256').update(bytes).digest('hex'),
    });
    if (modules.size > MAX_MODULES) {
      throw Object.assign(new Error('module limit exceeded'), {
        code: 'SOURCE_TRACE_MODULE_LIMIT',
      });
    }
    return result;
  },
});

try {
  await import(entrypointUrl);
  const receipt = {
    schemaVersion: 1,
    kind: 'skill-learning-source-load-trace',
    entrypointUrl,
    modules: [...modules.values()].sort((left, right) => left.url.localeCompare(right.url)),
    builtins: [
      ...new Set([
        ...builtins,
        'node:child_process',
        'node:crypto',
        'node:dgram',
        'node:dns',
        'node:http',
        'node:https',
        'node:module',
        'node:net',
        'node:tls',
      ]),
    ].sort(),
    controllerMainInvoked: false,
    modelExecutionObserved: false,
  };
  process.stdout.write(`${canonicalJson(receipt)}\n`);
} catch (error) {
  process.stderr.write(
    `${JSON.stringify({ code: error?.code ?? 'SOURCE_TRACE_IMPORT_FAILED' })}\n`,
  );
  process.exitCode = 1;
}
