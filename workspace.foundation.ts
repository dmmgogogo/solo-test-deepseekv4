export const workspacePackageGlobs = ['packages/*', 'tests/*'];
export const ignoredOutputGlobs = ['node_modules/', 'coverage/', 'dist/'];
export const coverageBaselineFiles = ['workspace.foundation.ts', 'vitest.workspace.ts'];

const normalizeLine = (line: string) => line.trim();

export const listMissingWorkspacePackageGlobs = (workspaceContents: string): string[] => {
  const workspaceLines = workspaceContents.split('\n').map(normalizeLine);

  return workspacePackageGlobs.filter(
    (workspacePackageGlob) => !workspaceLines.includes(`- '${workspacePackageGlob}'`),
  );
};

export const listMissingIgnoreRules = (ignoreContents: string): string[] => {
  const ignoreLines = ignoreContents.split('\n').map(normalizeLine);

  return ignoredOutputGlobs.filter((ignoredOutputGlob) => !ignoreLines.includes(ignoredOutputGlob));
};

export const createWorkspaceVitestConfig = () => ({
  environment: 'node',
  include: [
    'workspace.foundation.test.ts',
    'packages/**/*.test.ts',
    'packages/**/*.spec.ts',
    'tests/**/*.test.ts',
    'tests/**/*.spec.ts',
  ],
  exclude: ignoredOutputGlobs.map((glob) => `**/${glob}**`),
  coverage: {
    all: true,
    include: coverageBaselineFiles,
    provider: 'v8' as const,
    reporter: ['text', 'lcov'] as const,
    reportsDirectory: './coverage',
  },
});
