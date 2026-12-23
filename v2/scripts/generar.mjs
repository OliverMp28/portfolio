/*
  Genera lo que depende del build y se guarda en public/: los PDF del CV, las
  imágenes para redes (la portada y una por ficha) y el icono para el móvil. Se
  lanza con "pnpm generar" al cambiar perfil.ts, un proyecto o los colores.
*/
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { build, preview } from 'astro';

const destinos = {
  es: { cv: '/cv/', inicio: '/', fichas: '/proyectos/' },
  en: { cv: '/en/cv/', inicio: '/en/', fichas: '/en/projects/' },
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
    await portada.close();

    // Las fichas que tienen página, tal como están en el build.
    const fichas = await readdir(`dist${rutas.fichas}`);
    await Promise.all(
      fichas.map(async (slug) => {
        const ficha = await contexto.newPage();
        await ficha.goto(`${base}${rutas.fichas}${slug}/`, { waitUntil: 'networkidle' });
        await ficha.addStyleTag({
          content: `
            body > header, .resumen, .acciones { display: none !important; }
            main header { padding-top: 3.5rem !important; }
            h1 { font-size: 5.5rem !important; }
            .gancho { max-width: none !important; }
          `,
        });
        await ficha.evaluate(() => document.fonts.ready.then(() => true));
        await ficha.screenshot({ path: `public/redes/${slug}-${idioma}.png` });
        await ficha.close();
      }),
    );
    await contexto.close();
  }

  // iOS no admite SVG en la pantalla de inicio.
  const icono = await navegador.newPage({ viewport: { width: 180, height: 180 } });
  await icono.setContent(
    `<style>body{margin:0;display:grid;place-items:center;height:100vh;background:#16241f}svg{width:132px}</style>${await readFile('public/favicon.svg', 'utf8')}`,
  );
  await icono.screenshot({ path: 'public/icono-180.png' });
} finally {
  await navegador.close();
  await servidor.stop();
}
