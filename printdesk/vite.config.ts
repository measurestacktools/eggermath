import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base so the built PWA works on a subdomain or a sub-path.
  base: './',
  server: { port: 5174, host: true },
});
