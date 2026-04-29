import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { describe, expect, it, vi } from 'vitest';
import { parseCliArgs, runCli } from './index.js';

const packageJsonPath = resolve(import.meta.dirname, '../package.json');
const packageRoot = resolve(import.meta.dirname, '..');
const cliEntryPath = resolve(packageRoot, './src/index.js');
const execFileAsync = promisify(execFile);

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

  it('provides a local package command entry that runs the CLI bin target', async () => {
    expect(readFileSync(cliEntryPath, 'utf8')).toContain('#!/usr/bin/env node');

    const { stdout, stderr } = await execFileAsync(process.execPath, [
      cliEntryPath,
      'hello runtime',
    ]);

    expect(stderr).toBe('');
    expect(JSON.parse(stdout)).toEqual({
      context: {},
      output: 'hello runtime',
    });
  });

  it('parses a single positional input for runtime execution', () => {
    expect(parseCliArgs(['hello runtime'])).toEqual({
      input: 'hello runtime',
    });
  });

  it('writes runtime output to stdout on the success path', async () => {
    const io = createIo();

    await expect(runCli(['hello runtime'], io)).resolves.toBe(0);

    expect(io.stdout.write).toHaveBeenCalledTimes(1);
    expect(JSON.parse(io.stdout.write.mock.calls[0][0])).toEqual({
      context: {},
      output: 'hello runtime',
    });
    expect(io.stderr.write).not.toHaveBeenCalled();
  });

  it('fails with the runtime validation message when no input is provided', async () => {
    const io = createIo();

    await expect(runCli([], io)).resolves.toBe(1);

    expect(io.stderr.write).toHaveBeenCalledWith(
      'runtime input must be a non-empty string\n',
    );
    expect(io.stdout.write).not.toHaveBeenCalled();
  });

  it('fails with the runtime validation message when the input is blank', async () => {
    const io = createIo();

    await expect(runCli(['   '], io)).resolves.toBe(1);

    expect(io.stderr.write).toHaveBeenCalledWith(
      'runtime input must be a non-empty string\n',
    );
    expect(io.stdout.write).not.toHaveBeenCalled();
  });

  it('fails with the runtime validation message when multiple positional inputs are provided', async () => {
    const io = createIo();

    await expect(runCli(['first', 'second'], io)).resolves.toBe(1);

    expect(io.stderr.write).toHaveBeenCalledWith(
      'runtime input must be a non-empty string\n',
    );
    expect(io.stdout.write).not.toHaveBeenCalled();
  });
});
