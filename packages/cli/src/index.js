#!/usr/bin/env node

import { fileURLToPath } from 'node:url';
import { runRuntime } from '../../runtime/src/index.js';

export function parseCliArgs(argv) {
  return {
    input: argv.length === 1 ? argv[0] : undefined,
  };
}

export async function runCli(
  argv,
  io = { stderr: process.stderr, stdout: process.stdout },
) {
  try {
    const parsed = parseCliArgs(argv);
    const result = await runRuntime(parsed.input);

    io.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return 0;
  } catch (error) {
    io.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    return 1;
  }
}

const currentFilePath = fileURLToPath(import.meta.url);

if (process.argv[1] === currentFilePath) {
  const exitCode = await runCli(process.argv.slice(2));
  process.exitCode = exitCode;
}
