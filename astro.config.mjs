// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://gianlucazaccarelli.github.io',
  server: { port: 4323 },
  // Astro 7 toglierebbe gli spazi fra elementi in linea ("ENTJ — MBTI" -> "ENTJ— MBTI")
  compressHTML: true,

  // CSS incorporato nell'HTML: ~17 KB compressi, niente fogli che bloccano il primo disegno
  build: {
    inlineStylesheets: 'always',
  },

  integrations: [
    sitemap({
      filter: (page) => !page.includes('/cv-print'),
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
    // Senza, Vite 8 toglie -webkit-backdrop-filter, che serve a Safari fino alla 17
    build: { cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4', 'ios16.4'] },
  },
});
