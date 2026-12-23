import { readdirSync, readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

const pantallaVisible = (page: Page) =>
  page.locator('.pantalla').filter({ visible: true }).and(page.locator('fieldset *'));

test.describe('teclado de tecnologías', () => {
  test('cada tecla enseña lo suyo, con ratón y con flechas', async ({ page }) => {
    await page.goto('/');
    await expect(pantallaVisible(page)).toContainText('TypeScript');

    await page.locator('label', { hasText: 'Python' }).click();
    await expect(pantallaVisible(page)).toHaveCount(1);
    await expect(pantallaVisible(page)).toContainText('Daino');
    await expect(
      pantallaVisible(page).getByRole('link', { name: /GitHub/ }),
    ).toHaveAttribute(
      'href',
      /github\.com\/OliverMp28\/daino\/blob\/[0-9a-f]{40}\/.+#L\d+/,
    );

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tec-postgresql')).toBeChecked();
    await expect(pantallaVisible(page)).toContainText('PostgreSQL');
  });

  test('cambiar de tecla no mueve la página', async ({ page }) => {
    await page.goto('/');
    const teclado = page.locator('fieldset');
    await teclado.scrollIntoViewIfNeeded();
    const alto = async () => (await teclado.boundingBox())?.height;
    const antes = await alto();
    for (const tecla of await page.locator('label:has([data-tecla])').all()) {
      await tecla.click();
      expect(await alto(), await tecla.innerText()).toBe(antes);
    }
  });

  test('los enlaces del menú llegan a su sección', async ({ page }) => {
    // Sin animación: otro salto a mitad de camino la interrumpe.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const id of ['contacto', 'experiencia', 'sobre-mi']) {
      await page.goto(`/#${id}`);
      await expect(page.locator(`#${id} h2`)).toBeInViewport();
    }
  });

  test('los iconos de un proyecto abren su tecla', async ({ page }) => {
    await page.goto('/proyectos/daino/');
    await page.getByRole('link', { name: 'MariaDB' }).click();
    await expect(page).toHaveURL(/#tec-mariadb$/);
    await expect(page.locator('#tec-mariadb')).toBeChecked();
    await expect(pantallaVisible(page)).toContainText('MariaDB');

    // También sin salir de la portada.
    await page
      .locator('[data-proyecto="vout"]')
      .getByRole('link', { name: 'React' })
      .click();
    await expect(page.locator('#tec-react')).toBeChecked();
  });

  test('toda tecnología de un proyecto tiene tecla', () => {
    const teclado = readFileSync(
      new URL('../src/data/tecnologias.ts', import.meta.url),
      'utf8',
    );
    const carpeta = new URL('../src/content/proyectos/es/', import.meta.url);
    for (const archivo of readdirSync(carpeta)) {
      const texto = readFileSync(new URL(archivo, carpeta), 'utf8');
      const lista = /^tecnologias: \[(.+)\]$/m.exec(texto)?.[1] ?? '';
      for (const nombre of lista.split(', ')) {
        expect(teclado, `${archivo}: ${nombre}`).toContain(`nombre: '${nombre}'`);
      }
    }
  });

  test.describe('sin JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('el teclado sigue funcionando', async ({ page }) => {
      await page.goto('/');
      await page.locator('label', { hasText: 'Docker' }).click();
      await expect(pantallaVisible(page)).toContainText('Docker');
    });
  });
});

test('los monitores de la balda comparan antes y hoy con el teclado', async ({
  page,
  isMobile,
}) => {
  await page.goto('/');
  if (isMobile) {
    await expect(page.locator('.balda')).toBeHidden();
    await page.getByText('Ver mis primeros proyectos').click();
  }
  const barra = page.getByRole('slider', { name: /Daino/ });
  const comparador = page.locator('[data-comparador]').first();
  await barra.focus();
  await page.keyboard.press('Home');
  await expect(comparador).toHaveCSS('--corte', '0%');
  await page.keyboard.press('End');
  await expect(comparador).toHaveCSS('--corte', '100%');
});

test('la cara de Vout salta y se agacha sin pedir la cámara', async ({ page }) => {
  await page.goto('/proyectos/vout/');
  const demo = page.locator('.cara-demo');
  await demo.scrollIntoViewIfNeeded();
  // La isla se hidrata al verse.
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);

  await page.getByRole('button', { name: 'Levantar las cejas' }).click();
  await expect(demo).toHaveAttribute('data-gesto', 'cejas');
  await expect(demo.getByRole('status')).toHaveText(/Daino salta/);

  await page.getByRole('button', { name: 'Abrir la boca' }).click();
  await expect(demo.getByRole('status')).toHaveText(/Daino se agacha/);
  await expect(demo).toHaveAttribute('data-gesto', 'ninguno');
});

test('el pulso de Daino se toca y se para', async ({ page }) => {
  await page.goto('/proyectos/daino/');
  const boton = page.locator('[data-pulso]');
  await expect(boton).toHaveText('Escuchar el pulso');
  await boton.click();
  await expect(boton).toHaveText('Parar');
  await expect(page.locator('[data-marcador]')).toHaveAttribute('data-visible', 'true');
  await boton.click();
  await expect(boton).toHaveText('Escuchar el pulso');
  await expect(page.locator('[data-marcador]')).toHaveAttribute('data-visible', 'false');
});

test('el portal enseña lo que entiende de cada frase', async ({ page }) => {
  await page.goto('/proyectos/portal-inmobiliario/');
  const visible = page.locator('.frase').filter({ visible: true });
  await expect(visible).toContainText('Miraflores, Lima');
  await page.getByRole('radio', { name: /Surco/ }).check();
  await expect(visible).toHaveCount(1);
  await expect(visible).toContainText('dólares, pasados a soles');
});
