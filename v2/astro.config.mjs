// @ts-check
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, fontProviders } from 'astro/config';

// El script que pone el tema antes de pintar va en línea. La CSP solo lo deja
// pasar si conoce su hash, así que se calcula aquí con el mismo texto que
// inserta el layout (ver src/layouts/Base.astro).
const temaInicial = readFileSync(
  new URL('./src/scripts/tema-inicial.js', import.meta.url),
  'utf8',
);
/** @type {`sha256-${string}`} */
const hashTemaInicial = `sha256-${createHash('sha256')
  .update(temaInicial.replaceAll('\r\n', '\n').trim())
  .digest('base64')}`;

export default defineConfig({
  site: 'https://oliver-llauca.vercel.app',
  output: 'static',
  trailingSlash: 'always',

  // Son unos 5 KB comprimidos: en línea ahorran una petición antes de pintar.
  build: { inlineStylesheets: 'always' },

  // Las URL traducidas se generan en src/i18n/rutas.ts.
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },

  integrations: [react(), sitemap()],

  // Recursive, recortada a los ejes y letras que se usan (ver README).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Recursive',
      cssVariable: '--fuente-recursive',
      fallbacks: ['Trebuchet MS', 'Segoe UI', 'sans-serif'],
      options: {
        variants: [
          {
            src: ['./src/assets/fuentes/recursive.woff2'],
            weight: '400 800',
            style: 'normal',
          },
        ],
      },
    },
  ],

  // Sin colorear código: Shiki usa estilos en línea y no es compatible con la CSP.
  markdown: { syntaxHighlight: false },

  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      scriptDirective: { hashes: [hashTemaInicial] },
    },
  },

  vite: { plugins: [tailwindcss()] },
});
