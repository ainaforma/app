import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import { readFileSync } from 'node:fs';
import { editionPlugin, loadEdition, description, DEFAULT_SITE } from './scripts/edition.mjs';

// One build per edition: SITE=<id> (a folder in content/sites/). Output in dist/<id>/, served at /<id>/.
const SITE = process.env.SITE || DEFAULT_SITE;
const BASE = `/${SITE}/`;
const site = loadEdition(SITE).site;

// The newest CHANGELOG.md entry gives the version, date and "Quoi de neuf" shown on the home screen.
//   ## 0.2.0 – 2026-12-20
//   ### Quoi de neuf
//   - ...
function latestRelease() {
  const md = readFileSync(new URL('./CHANGELOG.md', import.meta.url), 'utf8');
  const m = md.match(/^## +(\S+) +[–-] +(\S+)\s*$([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!m) return { version: '0.0.0', date: '', notes: [] };
  const sect = (m[3].match(/^### +Quoi de neuf\s*$([\s\S]*?)(?=^### |(?![\s\S]))/m) || [])[1] || '';
  const notes = sect.split('\n').map((l) => l.match(/^\s*[-*] +(.*)/)).filter(Boolean).map((x) => x[1].trim());
  return { version: m[1], date: m[2], notes };
}

export default defineConfig({
  base: BASE,
  define: { __APP_RELEASE__: JSON.stringify(latestRelease()) },
  build: { target: 'es2018', outDir: `dist/${SITE}`, emptyOutDir: true },
  plugins: [
    editionPlugin(SITE),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icons/icon.svg'],
      manifest: {
        id: BASE,
        name: site.name,
        short_name: site.shortName || site.name,
        description: description(site),
        lang: 'fr',
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#f4f6f8',
        theme_color: site.theme || '#0b5d7a',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,webmanifest}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true
      }
    })
  ]
});
