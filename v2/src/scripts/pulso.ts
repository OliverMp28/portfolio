/*
  Toca el pulso de la tira de Daino: un golpe en cada tiempo real de la canción
  y el dinosaurio que salta o se agacha en su momento. El reloj es el del audio,
  como en el juego.
*/
import { compases, duracion, obstaculos, tiempos } from '@/data/compas.json';

const figura = document.querySelector<HTMLElement>('[data-compas]');
const boton = figura?.querySelector<HTMLButtonElement>('[data-pulso]');
const corredor = figura?.querySelector<SVGGElement>('[data-corredor]');
const marcador = figura?.querySelector<SVGPathElement>('[data-marcador]');
const tira = figura?.querySelector<HTMLElement>('[data-tira]');

const PX_POR_SEGUNDO = 100;
const SALTO_S = 0.36;
const ALTURA = 74;
const ANTES_S = 0.4;
/** Lleva al dinosaurio desde su sitio hasta el marcador. */
const desfase = Number(corredor?.dataset['desfase'] ?? 0);

let audio: AudioContext | null = null;
let cuadro = 0;

function golpe(
  ctx: AudioContext,
  cuando: number,
  tono: number,
  hasta: number,
  fuerza: number,
) {
  const nota = ctx.createOscillator();
  const volumen = ctx.createGain();
  nota.frequency.setValueAtTime(tono, cuando);
  nota.frequency.exponentialRampToValueAtTime(hasta, cuando + 0.09);
  volumen.gain.setValueAtTime(fuerza, cuando);
  volumen.gain.exponentialRampToValueAtTime(0.001, cuando + 0.1);
  nota.connect(volumen).connect(ctx.destination);
  nota.start(cuando);
  nota.stop(cuando + 0.12);
}

function parar() {
  cancelAnimationFrame(cuadro);
  void audio?.close();
  audio = null;
  if (!boton || !corredor || !marcador) return;
  boton.textContent = boton.dataset['tocar'] ?? '';
  boton.setAttribute('aria-pressed', 'false');
  corredor.removeAttribute('transform');
  corredor.dataset['postura'] = 'corre';
  marcador.removeAttribute('transform');
  marcador.dataset['visible'] = 'false';
}

function tocar() {
  if (!boton || !corredor || !marcador) return;
  const ctx = new AudioContext();
  audio = ctx;
  const inicio = ctx.currentTime + ANTES_S;

  const abre = new Set(compases);
  for (const t of tiempos) golpe(ctx, inicio + t, abre.has(t) ? 900 : 600, 300, 0.18);
  for (const { t, tipo } of obstaculos) {
    if (tipo === 'ptero') golpe(ctx, inicio + t, 420, 180, 0.12);
    else golpe(ctx, inicio + t, 500, 1100, 0.12);
  }

  boton.textContent = boton.dataset['parar'] ?? '';
  boton.setAttribute('aria-pressed', 'true');
  marcador.dataset['visible'] = 'true';
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const pintar = () => {
    const t = ctx.currentTime - inicio;
    if (t > duracion + 0.2) return parar();

    const x = Math.max(0, t) * PX_POR_SEGUNDO;
    marcador.setAttribute('transform', `translate(${x} 0)`);

    let aire = 0;
    let postura = 'corre';
    for (const { t: cuando, tipo } of obstaculos) {
      const lejos = Math.abs(t - cuando) / SALTO_S;
      if (lejos >= 1) continue;
      if (tipo === 'ptero') postura = 'agachado';
      else if (!quieto) aire = Math.max(aire, ALTURA * (1 - lejos * lejos));
    }
    corredor.setAttribute('transform', `translate(${x + desfase} ${-aire})`);
    corredor.dataset['postura'] = postura;

    if (tira && tira.scrollWidth > tira.clientWidth) {
      const escala =
        tira.scrollWidth / (tira.querySelector('svg')?.viewBox.baseVal.width ?? 1);
      tira.scrollLeft = x * escala - tira.clientWidth / 3;
    }
    cuadro = requestAnimationFrame(pintar);
  };
  pintar();
}

if (boton) {
  boton.hidden = false;
  boton.addEventListener('click', () => (audio ? parar() : tocar()));
  // Al salir de la página o cambiar de pestaña no se queda sonando.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && audio) parar();
  });
}
