import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const paginas = [
  '/',
  '/en/',
  '/proyectos/vout/',
  '/en/projects/vout/',
  '/proyectos/portal-inmobiliario/',
  '/en/projects/portal-inmobiliario/',
  '/404.html',
];

for (const pagina of paginas) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test(`${pagina} en ${colorScheme}: sin errores y accesible`, async ({ page }) => {
      const errores: string[] = [];
      page.on('console', (m) => {
        if (m.type() === 'error') errores.push(m.text());
      });
      page.on('pageerror', (e) => errores.push(e.message));

      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(pagina);
      await page.waitForLoadState('networkidle');

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.html}`)).toEqual([]);

      // Los bloqueos de la CSP salen como errores de consola.
      expect(errores).toEqual([]);
    });
  }
}

test('no hay estilos en línea y la CSP está puesta', async ({ request }) => {
  for (const pagina of paginas) {
    const html = await (await request.get(pagina)).text();
    expect(html, pagina).not.toMatch(/\sstyle="/);
    expect(html, pagina).toContain('http-equiv="content-security-policy"');
  }
});

test('los enlaces internos existen', async ({ page, request }) => {
  for (const pagina of paginas) {
    await page.goto(pagina);
    const enlaces = await page
      .locator('a[href^="/"]')
      .evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).pathname));
    for (const enlace of new Set(enlaces)) {
      expect((await request.get(enlace)).status(), enlace).toBe(200);
    }
  }
});

test('a 320 px no se desborda', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  for (const pagina of paginas) {
    await page.goto(pagina);
    const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(ancho, pagina).toBeLessThanOrEqual(320);
  }
});
