import { defineConfig } from 'vitest/config';

export default defineConfig({
  base: './',
  oxc: { jsx: { runtime: 'classic' } },
  server: { host: 'localhost', port: 3000, strictPort: true },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', include: ['src/**/*.test.jsx'] },
});
