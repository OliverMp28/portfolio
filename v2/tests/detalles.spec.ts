import { readdirSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';

/** Deja una parte arriba, como si se hubiera llegado leyendo. */
async function leer(page: Page, selector: string) {
  await page
    .locator(selector)
    .evaluate((parte) => parte.scrollIntoView({ behavior: 'instant' }));
}

test.describe('cambiar de idioma', () => {
  test('en la portada se sigue en la misma sección', async ({ page }) => {
    await page.goto('/');
    await leer(page, '#experiencia');
    await expect(page.locator('[data-idioma]')).toHaveAttribute(
      'href',
      /\/en\/#experiencia$/,
    );
    await page.locator('[data-idioma]').evaluate((a: HTMLElement) => a.click());
    await expect(page).toHaveURL(/\/en\/#experiencia$/);
    await expect(page.getByRole('heading', { name: 'Experience' })).toBeInViewport();
  });

  test('en una ficha, aunque el título sea otro', async ({ page }) => {
    await page.goto('/proyectos/daino/');
    await leer(page, '#lo-que-decidí');
    await expect(page.locator('[data-idioma]')).toHaveAttribute(
      'href',
      /\/en\/projects\/daino\/#what-i-decided$/,
    );
  });

  test('arriba del todo no añade nada a la dirección', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-idioma]')).toHaveAttribute('href', /\/en\/$/);
  });

  for (const [locale, invita] of [
    ['es-ES', false],
    ['en-GB', true],
    ['de-DE', true],
  ] as const) {
    test(`con el navegador en ${locale} ${invita ? 'se' : 'no se'} hace notar`, async ({
      browser,
    }) => {
      const contexto = await browser.newContext({ locale });
      const page = await contexto.newPage();
      await page.goto('/');
      await expect(page.getByText('Read in English')).toBeVisible({ visible: invita });
      await contexto.close();
    });
  }
});

test.describe('la lámpara', () => {
  test('cambia también en las otras pestañas', async ({ page, context }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const otra = await context.newPage();
    await otra.emulateMedia({ colorScheme: 'light' });
    await otra.goto('/cv/');
    await page.locator('.interruptor').click();
    await expect(otra.locator('html')).toHaveAttribute('data-tema', 'noche');
  });

  test('sigue al sistema hasta que alguien la toca', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const raiz = page.locator('html');
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(raiz).toHaveAttribute('data-tema', 'noche');

    await page.locator('.interruptor').click();
    await expect(raiz).toHaveAttribute('data-tema', 'dia');
    await page.emulateMedia({ colorScheme: 'light' });
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(raiz).toHaveAttribute('data-tema', 'dia');
  });

  test('enciende el icono de la pestaña y la barra del móvil', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    const icono = page.locator('link[rel="icon"]');
    await expect(icono).toHaveAttribute('href', /favicon-dia\.svg$/);
    await page.locator('.interruptor').click();
    await expect(icono).toHaveAttribute('href', /favicon\.svg$/);
    await expect(page.locator('meta[name="theme-color"][media="all"]')).toHaveAttribute(
      'data-tono',
      'noche',
    );
  });

  test('la pista no vuelve a salir a quien ya la usó', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-pista]')).toBeVisible();
    await page.locator('.interruptor').click();
    await page.reload();
    await expect(page.locator('[data-pista]')).toBeHidden();
  });

  test('se apaga desde el pie, y el botón dice lo que hace', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/cv/');
    await page.getByRole('button', { name: 'Apaga la lámpara al salir' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-tema', 'dia');
    await expect(page.getByRole('button', { name: 'Enciende la lámpara' })).toBeVisible();
  });
});

test.describe('contacto', () => {
  test('copiar el correo lo confirma sin mover nada', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('/#contacto');
    const boton = page.locator('[data-copiar]');
    const antes = await boton.boundingBox();
    await boton.click();
    await expect(page.getByRole('button', { name: 'Correo copiado' })).toBeVisible();
    expect((await boton.boundingBox())?.width).toBe(antes?.width);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      await boton.getAttribute('data-copiar'),
    );
  });

  test('si el navegador no deja copiar, queda seleccionado', async ({ page }) => {
    await page.addInitScript(() => {
      navigator.clipboard.writeText = () => Promise.reject(new Error('sin permiso'));
    });
    await page.goto('/#contacto');
    await page.locator('[data-copiar]').click();
    const correo = await page.locator('[data-copiar]').getAttribute('data-copiar');
    expect(await page.evaluate(() => getSelection()?.toString().trim())).toBe(correo);
    await expect(page.locator('[data-aviso]')).toContainText('seleccionado');
  });

  for (const [timezoneId, texto] of [
    ['Europe/Madrid', null],
    ['America/Lima', /horas más que donde estás/],
    ['Asia/Tokyo', /horas menos que donde estás/],
  ] as const) {
    test(`la hora de Almería, vista desde ${timezoneId}`, async ({ browser }) => {
      const contexto = await browser.newContext({ timezoneId });
      const page = await contexto.newPage();
      await page.goto('/');
      const hora = page.locator('[data-hora]');
      if (texto) await expect(hora).toHaveText(texto);
      else await expect(hora).toBeHidden();
      await contexto.close();
    });
  }
});

test.describe('orientarse', () => {
  test('el menú marca lo que se está leyendo', async ({ page }) => {
    await page.goto('/');
    const marcado = page.locator('[data-menu] [aria-current]');
    await expect(marcado).toHaveCount(0);
    for (const [id, nombre] of [
      ['daino', 'Proyectos'],
      ['experiencia', 'Experiencia'],
      ['contacto', 'Contacto'],
    ] as const) {
      await leer(page, `#${id}`);
      await expect(marcado).toHaveText([nombre]);
      await expect(marcado).toBeInViewport();
    }
  });

  test('en el teclado, la pantalla se ve desde la última tecla', async ({ page }) => {
    await page.goto('/');
    const ultima = page.locator('label:has([data-tecla])').last();
    await ultima.click();
    await expect(ultima).toBeInViewport();
    await expect(page.locator('.par .titulo').filter({ visible: true })).toBeInViewport();
  });

  test('se puede leer un proyecto detrás de otro y volver al suyo', async ({ page }) => {
    await page.goto('/proyectos/vout/');
    for (const slug of ['daino', 'portal-inmobiliario', 'vout']) {
      await page.locator('.siguiente').click();
      await expect(page).toHaveURL(new RegExp(`/proyectos/${slug}/$`));
    }
    await page.getByRole('link', { name: 'Todos los proyectos' }).click();
    await expect(page).toHaveURL(/\/#vout$/);
    await expect(page.locator('#vout h3')).toBeInViewport();
  });

  test('el portátil enseña el proyecto que se nombra y lleva a él', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'En móvil el portátil no cambia.');
    await page.goto('/');
    const pantalla = page.locator('.portatil-pantalla .captura[data-visible="true"]');
    await expect(page.locator('.portatil-pantalla .captura')).toHaveCount(3);
    await page.locator('[data-muestra="daino"]').hover();
    await expect(pantalla).toHaveAttribute('data-captura', 'daino');
    await page.mouse.move(2, 2);
    await expect(page.locator('[data-editor]')).toHaveAttribute('data-visible', 'true');

    await leer(page, '#vout');
    await expect(pantalla).toHaveAttribute('data-captura', 'vout');
    await pantalla.click();
    await expect(page).toHaveURL(/\/proyectos\/vout\/$/);
  });
});

test('cada ficha se comparte con su propia imagen', async ({ page, request }) => {
  const fichas = readdirSync(new URL('../dist/proyectos', import.meta.url));
  for (const slug of fichas) {
    await page.goto(`/proyectos/${slug}/`);
    const url = await page.locator('meta[property="og:image"]').getAttribute('content');
    const respuesta = await request.get(new URL(url ?? '').pathname);
    expect(respuesta.headers()['content-type'], slug).toBe('image/png');
    expect(url).toContain(`/${slug}-es.png`);
  }
});
