import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { createRuntime, runRuntime } from './index.js';

const packageJsonPath = resolve(import.meta.dirname, '../package.json');

describe('runtime package baseline', () => {
  it('publishes a workspace package manifest for downstream consumers', () => {
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
      exports?: string;
      name?: string;
      type?: string;
    };

    expect(packageJson).toMatchObject({
      name: '@solo-test-deepseekv4/runtime',
      type: 'module',
      exports: './src/index.js',
    });
  });

  it('provides a convenience runner on top of the runtime executor', async () => {
    await expect(
      runRuntime('hello runtime', {
        execute: async ({ input, context }) => ({
          output: input.toUpperCase(),
          context,
        }),
        context: { traceId: 'trace-001' },
      }),
    ).resolves.toEqual({
      output: 'HELLO RUNTIME',
      context: { traceId: 'trace-001' },
    });
  });

  it('rejects blank input before invoking the executor', async () => {
    const execute = vi.fn(async ({ input, context }: { input: string; context: object }) => ({
      output: input,
      context,
    }));

    const runtime = createRuntime({ execute });

    await expect(runtime.run('   ')).rejects.toThrowError(
      new TypeError('runtime input must be a non-empty string'),
    );
    expect(execute).not.toHaveBeenCalled();
  });
});
