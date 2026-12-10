// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { SITE } from './src/config.ts';
import { rehypeFigure } from './src/lib/rehype-figure.mjs';

// Sitio 100% estático: Vercel lo detecta como Astro y publica la carpeta `dist`.
// https://docs.astro.build/es/reference/configuration-reference/
export default defineConfig({
  site: SITE.url,
  output: 'static',
  integrations: [sitemap()],
  markdown: {
    // Imágenes del cuerpo de las noticias → <figure> con <figcaption>.
    rehypePlugins: [rehypeFigure],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
