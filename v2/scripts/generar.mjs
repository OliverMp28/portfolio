/*
  Genera lo que depende del build y se guarda en public/: los PDF del CV y las
  imágenes para redes. Se lanza con "pnpm generar" al cambiar perfil.ts, un
  proyecto o los colores.
*/
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { build, preview } from 'astro';

const destinos = {
  es: { cv: '/cv/', inicio: '/' },
  en: { cv: '/en/cv/', inicio: '/en/' },
};

await mkdir('public/cv', { recursive: true });
await mkdir('public/redes', { recursive: true });
await build({ logLevel: 'warn' });
const servidor = await preview({ logLevel: 'warn', server: { port: 4600 } });
const navegador = await chromium.launch();

try {
  const base = `http://localhost:${servidor.port}`;

  for (const [idioma, rutas] of Object.entries(destinos)) {
    const hoja = await navegador.newPage();
    await hoja.goto(base + rutas.cv, { waitUntil: 'networkidle' });
    await hoja.evaluate(() => document.fonts.ready.then(() => true));
    const pdf = await hoja.pdf({
      path: `public/cv/oliver-llauca-cv-${idioma}.pdf`,
      preferCSSPageSize: true,
      tagged: true,
    });
    await hoja.close();
    const paginas = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length;
    if (paginas !== 1) throw new Error(`El CV en ${idioma} ocupa ${paginas} páginas`);

    // bypassCSP: los estilos de la foto no forman parte de la página.
    const contexto = await navegador.newContext({
      bypassCSP: true,
      colorScheme: 'dark',
      reducedMotion: 'reduce',
      viewport: { width: 1200, height: 630 },
    });
    const portada = await contexto.newPage();
    await portada.goto(base + rutas.inicio, { waitUntil: 'networkidle' });
    await portada.addStyleTag({
      content: `
        body > header, .presentacion p, .pista, .proyectos { display: none !important; }
        .presentacion { padding-top: 11.5rem !important; }
        h1 { font-size: 3rem !important; }
        .escena { top: 2rem !important; }
        .cuarto { min-height: 100vh; }
      `,
    });
    await portada.evaluate(() => document.fonts.ready.then(() => true));
    await portada.screenshot({ path: `public/redes/portada-${idioma}.png` });
    await contexto.close();
  }
} finally {
  await navegador.close();
  await servidor.stop();
}
