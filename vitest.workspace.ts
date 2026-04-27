import { defineConfig } from 'vitest/config';
import { createWorkspaceVitestConfig } from './workspace.foundation';

export default defineConfig({
  test: createWorkspaceVitestConfig(),
});
