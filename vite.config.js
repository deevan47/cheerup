// Build config for the Cheer Up site: base '/' because it's served from its own domain.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import photos from './scripts/photos-plugin.mjs';

// base '/' because the site is served from the root of its own domain (see CNAME)
// and the pages are real paths like /gifts, not '#/gifts'. A relative base would
// break asset URLs on any page below the root.
export default defineConfig({
  base: '/',
  plugins: [react(), photos()],   // photos(): the numbered files in /images
  build: { rollupOptions: { input: 'index.html' } },
});
