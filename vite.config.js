import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Custom domain (donotuse.si) is served at the apex, so base is '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
});
