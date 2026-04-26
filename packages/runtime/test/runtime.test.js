import test from 'node:test';
import assert from 'node:assert/strict';

import { createRuntime } from '../src/index.js';

test('createRuntime uses the provided executor to produce a structured result', async () => {
  const runtime = createRuntime({
    execute: async ({ input, context }) => ({
      output: input.toUpperCase(),
      context
    })
  });

  const result = await runtime.run('hello runtime', {
    traceId: 'trace-001'
  });

  assert.deepEqual(result, {
    output: 'HELLO RUNTIME',
    context: {
      traceId: 'trace-001'
    }
  });
});

test('runtime rejects blank string input before delegating execution', async () => {
  const runtime = createRuntime();

  await assert.rejects(
    runtime.run('   '),
    new TypeError('runtime input must be a non-empty string')
  );
});

test('runtime rejects non-string input before delegating execution', async () => {
  const runtime = createRuntime();

  await assert.rejects(
    runtime.run(42),
    new TypeError('runtime input must be a non-empty string')
  );
});

test('createRuntime falls back to the default executor when none is provided', async () => {
  const runtime = createRuntime();
  const result = await runtime.run('echo me', {
    requestId: 'req-001'
  });

  assert.deepEqual(result, {
    output: 'echo me',
    context: {
      requestId: 'req-001'
    }
  });
});

test('createRuntime rejects a non-function executor', () => {
  assert.throws(
    () => createRuntime({ execute: 'invalid' }),
    new TypeError('runtime execute must be a function')
  );
});
