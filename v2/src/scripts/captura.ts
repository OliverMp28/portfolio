/*
  Al abrir un proyecto, su captura viaja desde la portada hasta la página nueva,
  y vuelve a su sitio al ir atrás. Es la transición nativa del navegador; donde
  no existe, la página cambia sin más.
*/
function capturaDe(url: string | null | undefined): HTMLElement | null {
  const slug =
    url && /\/(?:proyectos|projects)\/([^/]+)\/$/.exec(new URL(url).pathname)?.[1];
  if (!slug) return null;
  const sitios = document.querySelectorAll<HTMLElement>(`[data-captura="${slug}"]`);
  // La del móvil o la del portátil: la que se esté viendo.
  return (
    [...sitios].find(
      (sitio) => sitio.offsetParent && sitio.dataset['visible'] !== 'false',
    ) ?? null
  );
}

async function nombrar(captura: HTMLElement | null, transicion: ViewTransition | null) {
  if (!captura || !transicion) return;
  captura.style.setProperty('view-transition-name', 'captura');
  await transicion.finished.catch(() => undefined);
  captura.style.removeProperty('view-transition-name');
}

addEventListener('pageswap', ({ activation, viewTransition }) => {
  void nombrar(capturaDe(activation?.entry.url), viewTransition);
});

addEventListener('pagereveal', ({ viewTransition }) => {
  if (!viewTransition) return;
  void nombrar(capturaDe(window.navigation?.activation?.from?.url), viewTransition);
});

export {};
