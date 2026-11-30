/** Reproduce a tiempo real los fotogramas de carga de las dos versiones. */
const carrera = document.querySelector<HTMLElement>('[data-carrera]');
const boton = carrera?.querySelector<HTMLButtonElement>('[data-cargar]');
const aviso = carrera?.querySelector<HTMLElement>('[data-aviso-carrera]');
const pistas = [...(carrera?.querySelectorAll<HTMLElement>('[data-pista]') ?? [])].map(
  (pista) => ({
    fotos: [...pista.querySelectorAll<HTMLImageElement>('img')],
    reloj: pista.querySelector<HTMLElement>('[data-reloj]'),
    final: Number(pista.dataset['final']),
  }),
);
const segundos = new Intl.NumberFormat(document.documentElement.lang, {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

let cuadro = 0;
let corriendo = false;

/** Deja cada pista como estaba a los tantos milisegundos. */
function mostrar(ms: number) {
  for (const { fotos, reloj, final } of pistas) {
    const hasta = fotos.filter((foto) => Number(foto.dataset['ms']) <= ms).length;
    fotos.forEach((foto, i) => foto.toggleAttribute('data-visible', i === hasta - 1));
    if (reloj) reloj.textContent = `${segundos.format(Math.min(ms, final) / 1000)} s`;
    reloj?.toggleAttribute('data-lista', ms >= final);
  }
}

function acabar() {
  cancelAnimationFrame(cuadro);
  corriendo = false;
  mostrar(Infinity);
  if (boton) boton.textContent = boton.dataset['cargar'] ?? '';
}

async function correr() {
  if (!boton) return;
  corriendo = true;
  boton.textContent = boton.dataset['parar'] ?? '';
  if (aviso) aviso.textContent = '';

  // Los fotogramas, antes de salir: si no, se mediría otra cosa.
  const fotos = pistas.flatMap((pista) => pista.fotos);
  for (const foto of fotos) foto.loading = 'eager';
  await Promise.all(fotos.map((foto) => foto.decode().catch(() => undefined)));
  if (!corriendo) return;

  const ultima = Math.max(...pistas.map(({ final }) => final));
  const salida = performance.now();
  const pintar = () => {
    const ms = performance.now() - salida;
    if (ms >= ultima) {
      acabar();
      if (aviso) aviso.textContent = aviso.dataset['texto'] ?? '';
      return;
    }
    mostrar(ms);
    cuadro = requestAnimationFrame(pintar);
  };
  pintar();
}

if (boton) {
  boton.hidden = false;
  boton.addEventListener('click', () => {
    if (corriendo) acabar();
    else void correr();
  });
}

export {};
