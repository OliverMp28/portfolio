import { expect, test } from '@playwright/test';
import { avanzar, MEDIDAS, nuevaPartida, PASO_S, X_DINO } from '../src/juego/motor';

/** Juega mirando el obstáculo más cercano, como haría una persona atenta. */
function jugar(semilla: number, segundos: number) {
  let p = nuevaPartida(semilla);
  for (let t = 0; t < segundos && p.viva; t += PASO_S) {
    const cerca = p.obstaculos.find((o) => o.x + MEDIDAS[o.tipo].ancho > X_DINO);
    const falta = cerca ? cerca.x - (X_DINO + MEDIDAS.dino.ancho) : Infinity;
    const aviso = p.velocidad * 0.13;
    p = avanzar(p, {
      saltar: cerca?.tipo !== 'ptero' && falta < aviso && falta > -20,
      agacharse: cerca?.tipo === 'ptero' && falta < aviso,
    });
  }
  return p;
}

test.describe('motor de la 404', () => {
  test('todos los recorridos se pueden superar', () => {
    for (let semilla = 1; semilla <= 40; semilla++) {
      expect(jugar(semilla, 60).viva, `semilla ${semilla}`).toBe(true);
    }
  });

  test('quien no hace nada, choca', () => {
    let p = nuevaPartida(7);
    for (let i = 0; i < 120 * 10; i++)
      p = avanzar(p, { saltar: false, agacharse: false });
    expect(p.viva).toBe(false);
  });

  test('la misma semilla da la misma partida', () => {
    expect(jugar(5, 20)).toEqual(jugar(5, 20));
  });
});

test('la 404 se juega con el teclado y termina', async ({ page }) => {
  const respuesta = await page.goto('/una-pagina-que-no-existe/');
  expect(respuesta?.status()).toBe(404);
  const juego = page.locator('.juego-404');
  await juego.scrollIntoViewIfNeeded();
  await expect(page.locator('astro-island[ssr]')).toHaveCount(0);

  await page.getByRole('button', { name: 'Jugar' }).click();
  await expect(juego).toHaveAttribute('data-fase', 'jugando');
  const antes = await page.evaluate(() => scrollY);
  await page.keyboard.press('Space');
  expect(await page.evaluate(() => scrollY)).toBe(antes);

  // Sin tocar nada, el primer cactus acaba la partida.
  await expect(juego).toHaveAttribute('data-fase', 'fin', { timeout: 15_000 });
  await expect(juego.getByRole('status')).toHaveText(/\d+ m/);
  await expect(page.getByRole('button', { name: 'Otra vez' })).toBeVisible();
});

test('la 404 habla inglés si se pidió en inglés', async ({ page }) => {
  await page.goto('/en/nothing-here/');
  await page.locator('.juego-404').scrollIntoViewIfNeeded();
  await expect(page.getByRole('button', { name: 'Play' })).toBeVisible();
});

test.describe('v1 contra v2', () => {
  test('la carrera enseña los fotogramas a su tiempo y se puede parar', async ({
    page,
  }) => {
    await page.goto('/v1-y-v2/');
    const [vieja, nueva] = [
      page.locator('[data-pista]').nth(0),
      page.locator('[data-pista]').nth(1),
    ];
    await expect(vieja.locator('[data-reloj]')).toHaveText('22,6 s');
    await page.getByRole('button', { name: 'Cargar las dos a la vez' }).click();
    await expect(nueva.locator('[data-reloj]')).toHaveAttribute('data-lista', '');
    await expect(nueva.locator('[data-reloj]')).toHaveText('1,7 s');
    await expect(vieja.locator('[data-reloj]')).not.toHaveAttribute('data-lista');

    await page.getByRole('button', { name: 'Parar' }).click();
    await expect(vieja.locator('[data-reloj]')).toHaveText('22,6 s');
    await expect(vieja.locator('img[data-visible]')).toHaveCount(1);
  });

  test('se llega desde el pie', async ({ page }) => {
    await page.goto('/en/');
    await page.locator('footer').getByRole('link', { name: /2025/ }).click();
    await expect(page).toHaveURL(/\/en\/v1-and-v2\/$/);
  });
});
