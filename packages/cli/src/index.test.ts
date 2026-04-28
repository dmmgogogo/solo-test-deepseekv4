import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import { parseCliArgs, runCli, usageText } from './index.js';

const packageJsonPath = resolve(import.meta.dirname, '../package.json');

const createIo = () => ({
  stderr: {
    write: vi.fn(),
  },
  stdout: {
    write: vi.fn(),
  },
});

describe('cli package baseline', () => {
  it('publishes a package manifest with a bin entry and runtime dependency', () => {
    const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8')) as {
      bin?: Record<string, string>;
      dependencies?: Record<string, string>;
      name?: string;
      type?: string;
    };

    expect(packageJson).toMatchObject({
      name: '@solo-test-deepseekv4/cli',
      type: 'module',
      bin: {
        'solo-test-deepseekv4': './src/index.js',
      },
      dependencies: {
        '@solo-test-deepseekv4/runtime': 'workspace:*',
      },
    });
  });

  it('parses positional input and trace context for runtime execution', () => {
    expect(parseCliArgs(['hello runtime', '--trace-id', 'trace-001'])).toEqual({
      context: {
        traceId: 'trace-001',
      },
      input: 'hello runtime',
    });
  });

  it('writes runtime output to stdout on the success path', async () => {
    const io = createIo();

    await expect(runCli(['hello runtime', '--trace-id', 'trace-001'], io)).resolves.toBe(0);

    expect(io.stdout.write).toHaveBeenCalledTimes(1);
    expect(JSON.parse(io.stdout.write.mock.calls[0][0])).toEqual({
      context: {
        traceId: 'trace-001',
      },
      output: 'hello runtime',
    });
    expect(io.stderr.write).not.toHaveBeenCalled();
  });

  it('prints usage to stderr when no input is provided', async () => {
    const io = createIo();

    await expect(runCli([], io)).resolves.toBe(1);

    expect(io.stderr.write).toHaveBeenCalledWith(`${usageText}\n`);
    expect(io.stdout.write).not.toHaveBeenCalled();
  });
});
