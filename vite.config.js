import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Served from https://<user>.github.io/portfolio/
  base: '/portfolio/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Portfolio',
        short_name: 'Portfolio',
        description: 'Personal portfolio: projects, experience, CV and links',
        theme_color: '#1f2937',
        background_color: '#ffffff',
        display: 'standalone',
        start_url: '/portfolio/',
        scope: '/portfolio/',
        icons: [
          { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,jpg,jpeg,webp}'],
        navigateFallback: 'index.html',
        // Let the browser open PDFs itself instead of serving the SPA shell for them.
        navigateFallbackDenylist: [/\.pdf$/i],
      },
    }),
  ],
});
