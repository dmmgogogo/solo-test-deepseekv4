import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  coverageBaselineFiles,
  createWorkspaceVitestConfig,
  ignoredOutputGlobs,
  listMissingIgnoreRules,
  listMissingWorkspacePackageGlobs,
  workspacePackageGlobs,
} from './workspace.foundation';
import workspaceConfig from './vitest.workspace';

const rootDir = resolve(import.meta.dirname);

describe('Node.js workspace foundation', () => {
  it('declares workspace package globs for packages and tests', () => {
    const workspace = readFileSync(resolve(rootDir, 'pnpm-workspace.yaml'), 'utf8');

    expect(listMissingWorkspacePackageGlobs(workspace)).toEqual([]);
  });

  it('ignores dependency, build, and coverage outputs', () => {
    const ignoreRules = readFileSync(resolve(rootDir, '.gitignore'), 'utf8');

    expect(listMissingIgnoreRules(ignoreRules)).toEqual([]);
  });

  it('routes vitest config through a runtime-loaded baseline file', () => {
    const expectedTestConfig = createWorkspaceVitestConfig();

    expect(workspaceConfig.test).toEqual(expectedTestConfig);
    expect(expectedTestConfig.coverage?.include).toEqual(coverageBaselineFiles);
    expect(expectedTestConfig.exclude).toEqual([
      '**/node_modules/**',
      '**/coverage/**',
      '**/dist/**',
    ]);
  });

  it('keeps the source baseline focused on executable workspace logic', () => {
    expect(workspacePackageGlobs).toEqual(['packages/*', 'tests/*']);
    expect(ignoredOutputGlobs).toEqual(['node_modules/', 'coverage/', 'dist/']);
    expect(coverageBaselineFiles).toEqual([
      'workspace.foundation.ts',
      'vitest.workspace.ts',
    ]);
  });
});
