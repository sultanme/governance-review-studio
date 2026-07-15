import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['packages/**/*.spec.ts', 'apps/**/*.spec.ts'],
    exclude: ['apps/**/e2e/**'],
    coverage: {
      reporter: ['text', 'html'],
    },
  },
});
