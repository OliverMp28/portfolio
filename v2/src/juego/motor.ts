/*
  Motor del juego de la 404: funciones puras, sin DOM ni React. La física va a
  pasos fijos, así que la partida es la misma a 144 o a 20 fotogramas.
*/

export const PASO_S = 1 / 120;
export const ANCHO = 520;
export const X_DINO = 40;

const GRAVEDAD = 1500;
const IMPULSO = 540;
const CAIDA_RAPIDA = 2.6;
const VELOCIDAD_INICIAL = 230;
const VELOCIDAD_MAXIMA = 480;
const ACELERACION = 6;
/** Segundos entre un obstáculo y el siguiente. */
const HUECO = { minimo: 0.95, extra: 0.8 };
/** Cuánto se perdona en cada lado de un choque. */
const MARGEN = 6;

export type Tipo = 'cactus' | 'hilera' | 'ptero';

/** Tamaños en pantalla; "aire" es la altura a la que vuela. */
export const MEDIDAS = {
  dino: { ancho: 42, alto: 42 },
  agachado: { ancho: 52, alto: 24 },
  cactus: { ancho: 24, alto: 48, aire: 0 },
  hilera: { ancho: 64, alto: 48, aire: 0 },
  ptero: { ancho: 48, alto: 28, aire: 28 },
} as const;

export interface Obstaculo {
  id: number;
  tipo: Tipo;
  x: number;
}

export interface Partida {
  viva: boolean;
  altura: number;
  subida: number;
  agachado: boolean;
  velocidad: number;
  metros: number;
  obstaculos: Obstaculo[];
  siguiente: number;
  creados: number;
  semilla: number;
}

export interface Entrada {
  saltar: boolean;
  agacharse: boolean;
}

export function nuevaPartida(semilla: number): Partida {
  return {
    viva: true,
    altura: 0,
    subida: 0,
    agachado: false,
    velocidad: VELOCIDAD_INICIAL,
    metros: 0,
    obstaculos: [],
    siguiente: 1.2,
    creados: 0,
    semilla: semilla >>> 0 || 1,
  };
}

/** Azar repetible: la misma semilla da siempre el mismo recorrido. */
function azar(semilla: number): [number, number] {
  const s = (semilla + 0x6d2b79f5) >>> 0;
  let t = Math.imul(s ^ (s >>> 15), s | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return [((t ^ (t >>> 14)) >>> 0) / 4294967296, s];
}

function elegir(valor: number, creados: number): Tipo {
  // Los primeros son fáciles, para aprender a saltar.
  if (creados < 3) return 'cactus';
  if (valor < 0.5) return 'cactus';
  return valor < 0.75 ? 'ptero' : 'hilera';
}

function choca(partida: Partida, { tipo, x }: Obstaculo): boolean {
  const cuerpo = partida.agachado ? MEDIDAS.agachado : MEDIDAS.dino;
  const bulto = MEDIDAS[tipo];
  return (
    X_DINO + cuerpo.ancho - MARGEN > x + MARGEN &&
    X_DINO + MARGEN < x + bulto.ancho - MARGEN &&
    partida.altura < bulto.aire + bulto.alto - MARGEN &&
    partida.altura + cuerpo.alto - MARGEN / 2 > bulto.aire
  );
}

/** Avanza un paso fijo. No cambia la partida que recibe. */
export function avanzar(antes: Partida, entrada: Entrada): Partida {
  if (!antes.viva) return antes;
  const p = { ...antes };

  const enSuelo = p.altura === 0;
  if (entrada.saltar && enSuelo) p.subida = IMPULSO;
  p.agachado = entrada.agacharse && enSuelo && p.subida <= 0;

  const peso = entrada.agacharse && !enSuelo ? GRAVEDAD * CAIDA_RAPIDA : GRAVEDAD;
  p.altura += p.subida * PASO_S;
  p.subida -= peso * PASO_S;
  if (p.altura <= 0) {
    p.altura = 0;
    p.subida = 0;
  }

  p.velocidad = Math.min(VELOCIDAD_MAXIMA, p.velocidad + ACELERACION * PASO_S);
  p.metros += (p.velocidad * PASO_S) / 40;
  p.obstaculos = p.obstaculos
    .map((o) => ({ ...o, x: o.x - p.velocidad * PASO_S }))
    .filter((o) => o.x > -80);

  p.siguiente -= PASO_S;
  if (p.siguiente <= 0) {
    const [valor, s1] = azar(p.semilla);
    const [hueco, s2] = azar(s1);
    p.semilla = s2;
    p.obstaculos = [
      ...p.obstaculos,
      { id: p.creados, tipo: elegir(valor, p.creados), x: ANCHO + 10 },
    ];
    p.creados += 1;
    p.siguiente = HUECO.minimo + hueco * HUECO.extra;
  }

  p.viva = !p.obstaculos.some((o) => choca(p, o));
  return p;
}
