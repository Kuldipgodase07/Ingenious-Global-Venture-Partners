import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: 'public',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        advisory: resolve(__dirname, 'advisory.html'),
        ventureStudio: resolve(__dirname, 'venture-studio.html'),
        institute: resolve(__dirname, 'institute.html'),
        joinBench: resolve(__dirname, 'join-bench.html'),
        about: resolve(__dirname, 'about.html'),
        insights: resolve(__dirname, 'insights.html'),
        careers: resolve(__dirname, 'careers.html'),
      },
    },
  },
});
