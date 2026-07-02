import { defineConfig } from 'vite';

export default defineConfig({
  server: { port: 3100, open: false },
  build: { outDir: 'dist' }
});
