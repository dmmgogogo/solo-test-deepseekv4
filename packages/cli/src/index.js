#!/usr/bin/env node

import { fileURLToPath } from 'node:url';
import { runRuntime } from '../../runtime/src/index.js';

export const usageText =
  'Usage: solo-test-deepseekv4 <input> [--trace-id <trace-id>]\n' +
  '  --trace-id  Attach a trace identifier to the runtime context.';

const isFlag = (value) => value.startsWith('--');

export function parseCliArgs(argv) {
  const context = {};
  let input;

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];

    if (argument === '--help' || argument === '-h') {
      return { help: true };
    }

    if (argument === '--trace-id') {
      const traceId = argv[index + 1];

      if (!traceId || isFlag(traceId)) {
        throw new TypeError('Missing value for --trace-id');
      }

      context.traceId = traceId;
      index += 1;
      continue;
    }

    if (isFlag(argument)) {
      throw new TypeError(`Unknown flag: ${argument}`);
    }

    if (input !== undefined) {
      throw new TypeError('Only one input value is supported');
    }

    input = argument;
  }

  if (!input) {
    throw new TypeError('Missing required input');
  }

  return { context, input };
}

export async function runCli(
  argv,
  io = { stderr: process.stderr, stdout: process.stdout },
) {
  try {
    const parsed = parseCliArgs(argv);

    if ('help' in parsed) {
      io.stdout.write(`${usageText}\n`);
      return 0;
    }

    const result = await runRuntime(parsed.input, {
      context: parsed.context,
    });

    io.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return 0;
  } catch (error) {
    io.stderr.write(`${usageText}\n`);
    io.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
    return 1;
  }
}

const currentFilePath = fileURLToPath(import.meta.url);

if (process.argv[1] === currentFilePath) {
  const exitCode = await runCli(process.argv.slice(2));
  process.exitCode = exitCode;
}
