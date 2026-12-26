import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // GitHub Pages subpath for sumitraj-saroj/daymark-website.
  // Switch to '/' if a custom domain is configured later.
  base: '/daymark-website/',
  plugins: [react(), tailwindcss()],
});
