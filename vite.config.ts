import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: { target: 'esnext' },
  publicDir: 'public',
  esbuild: { jsx: 'automatic' },
  base: '/'
});