function validateInput(input) {
  if (typeof input !== 'string' || input.trim() === '') {
    throw new TypeError('runtime input must be a non-empty string');
  }
}

export function createRuntime(options = {}) {
  const execute =
    options.execute ??
    (async ({ input, context }) => ({
      output: input,
      context,
    }));

  if (typeof execute !== 'function') {
    throw new TypeError('runtime execute must be a function');
  }

  return {
    async run(input, context = {}) {
      validateInput(input);

      return execute({ input, context });
    },
  };
}

export function runRuntime(input, options = {}) {
  const runtime = createRuntime(options);

  return runtime.run(input, options.context ?? {});
}
