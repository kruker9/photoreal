import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import photoreal from '../tools/vite.js';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  root: path('.'),
  base: './',
  plugins: [photoreal()],
  resolve: {
    alias: { 'photoreal-engine/device': path('../src/device.ts'), 'photoreal-engine': path('../src/index.ts') },
  },
  build: {
    target: 'es2022',
    outDir: path('../dist'),
    emptyOutDir: true,
    chunkSizeWarningLimit: 2000,
    rollupOptions: {
      input: ['.', './room', './storeroom', './sundial', './embed'].map((p) => path(`${p}/index.html`)),
    },
  },
});
