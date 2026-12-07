import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: true },
  build: {
    target: 'es2019',
    sourcemap: false,
    rollupOptions: {
      // Two pages: Kun Workouts at the root, Kun Fuel at /fuel/ (its own app,
      // its own manifest). Fuel's code is a separate entry, so Workouts' own
      // bundle does not grow.
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        fuel: resolve(import.meta.dirname, 'fuel/index.html')
      }
    }
  }
});
