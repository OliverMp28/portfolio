import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('la lámpara cambia el tema y lo recuerda', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const raiz = page.locator('html');
  const lampara = page.locator('.interruptor');

  await expect(raiz).toHaveAttribute('data-tema', 'dia');
  await expect(lampara).toHaveAttribute('aria-pressed', 'false');

  await lampara.click();
  await expect(raiz).toHaveAttribute('data-tema', 'noche');
  await expect(lampara).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.luna')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-pista]')).toHaveCount(0);

  await page.goto('/proyectos/vout/');
  await expect(raiz).toHaveAttribute('data-tema', 'noche');
});

test('la lámpara se maneja con el teclado', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.locator('.luna').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('html')).toHaveAttribute('data-tema', 'noche');
});

test('el portátil enseña el código de la lámpara y luego el proyecto que se lee', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'En móvil las capturas van dentro de cada proyecto.');
  await page.goto('/');
  await expect(page.locator('.portatil-pantalla .editor')).toHaveAttribute(
    'data-visible',
    'true',
  );
  await expect(page.locator('.portatil-pantalla .editor pre')).toContainText(
    'function pulsar()',
  );
  await expect(page.locator('.portatil-pantalla .editor pre')).toContainText(
    'recordar(encendida)',
  );

  // Las capturas aparecen cuando la isla está viva.
  await expect(page.locator('.portatil-pantalla .captura[data-visible]')).toHaveCount(3);
  const daino = page.locator('[data-proyecto="daino"]');
  await daino.getByRole('link').first().focus();
  await expect(daino).toHaveAttribute('data-activo', '');
  await expect(
    page.locator('.portatil-pantalla .captura[data-visible="true"] img'),
  ).toHaveAttribute('src', /daino/);
});

test('en móvil no se descarga React', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'Solo aplica a móvil.');
  const scripts: string[] = [];
  page.on('request', (r) => {
    if (r.resourceType() === 'script') scripts.push(r.url());
  });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  expect(scripts).toEqual([]);
});

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('el contenido y los enlaces siguen ahí', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('[data-proyecto]')).toHaveCount(3);
    await expect(page.locator('.interruptor')).toBeHidden();
    await expect(page.locator('.correo a')).toBeVisible();
  });
});

test('cada proyecto existe en los dos idiomas', () => {
  const archivos = (idioma: string) =>
    readdirSync(new URL(`../src/content/proyectos/${idioma}`, import.meta.url)).sort();
  expect(archivos('en')).toEqual(archivos('es'));
});
