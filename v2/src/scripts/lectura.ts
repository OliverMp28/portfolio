/*
  Sigue por dónde va la lectura: marca esa parte en el menú y la pone en el
  enlace al otro idioma, para que al cambiar no haya que volver a buscarla.
*/
const raiz = document.documentElement;
const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
const idioma = document.querySelector<HTMLAnchorElement>('[data-idioma]');
const menu = new Map(
  [...document.querySelectorAll<HTMLAnchorElement>('[data-menu] a')].map((enlace) => [
    enlace.hash.slice(1),
    enlace,
  ]),
);
const partes = [
  ...document.querySelectorAll<HTMLElement>(
    'main section[id], main article[id], .prosa h2[id]',
  ),
];
/** En las fichas, el título de cada parte tiene otro nombre en el otro idioma. */
const anclas = JSON.parse(idioma?.dataset['anclas'] ?? '{}') as Record<string, string>;
const esPortada = partes.some(({ id }) => menu.has(id));

let pendiente = false;

function seguir() {
  pendiente = false;
  cabecera?.toggleAttribute('data-pegada', scrollY > 8);

  // Abajo del todo, la última parte puede no llegar a la línea de lectura.
  const alFinal = scrollY > 0 && innerHeight + scrollY >= raiz.scrollHeight - 4;
  const linea = innerHeight * 0.25;
  const leidas = alFinal
    ? partes
    : partes.filter((parte) => parte.getBoundingClientRect().top <= linea);
  const parte = leidas.at(-1)?.id;

  if (idioma) idioma.hash = parte ? (anclas[parte] ?? parte) : '';
  if (!esPortada) return;
  const enMenu = leidas.findLast(({ id }) => menu.has(id))?.id;
  for (const [id, enlace] of menu) {
    if (id === enMenu) enlace.setAttribute('aria-current', 'true');
    else enlace.removeAttribute('aria-current');
  }
}

function avisar() {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(seguir);
}

// Al pulsar un enlace de la página, no antes: ver global.css.
addEventListener('click', () => raiz.setAttribute('data-suave', ''), { capture: true });
addEventListener('scroll', avisar, { passive: true });
addEventListener('resize', avisar);
seguir();

export {};
