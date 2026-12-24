import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { pluginAlbums } from './scripts/albums.mjs';

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), pluginAlbums()],
  define: { __ANNEE__: new Date().getFullYear() },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  ssr: { noExternal: ['lucide-react'] },
  // Le second build ne sert qu'à écrire le HTML des pages (scripts/prerendre.mjs).
  build: isSsrBuild ? { outDir: 'dist-ssr', copyPublicDir: false } : { manifest: true },
}));
