import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import {
  ANCHO,
  avanzar,
  MEDIDAS,
  nuevaPartida,
  PASO_S,
  X_DINO,
  type Partida,
} from '../../juego/motor';
import './Juego.css';

interface Dibujo {
  ancho: number;
  alto: number;
  d: string;
}

interface Textos {
  etiqueta: string;
  jugar: string;
  otra: string;
  saltar: string;
  agacharse: string;
  ayuda: string;
  fin: string;
  metros: string;
  mejor: string;
}

interface Props {
  textos: Record<'es' | 'en', Textos>;
  dibujos: Record<'dino' | 'salto' | 'agachado' | 'cactus' | 'hilera' | 'ptero', Dibujo>;
}

type Fase = 'espera' | 'jugando' | 'fin';

const SUELO = 168;
const CLAVE = 'mejor-404';
/** Tras chocar, para que la última pulsación no empiece otra partida. */
const PAUSA_MS = 450;

const sinCambios = () => () => undefined;

function leerMejor(): number {
  try {
    return Number(localStorage.getItem(CLAVE)) || 0;
  } catch {
    return 0;
  }
}

function guardarMejor(metros: number) {
  try {
    localStorage.setItem(CLAVE, String(metros));
  } catch {
    // Sin almacenamiento, la marca vale para esta visita.
  }
}

function Figura({ dibujo, x, aire }: { dibujo: Dibujo; x: number; aire: number }) {
  return (
    <path
      d={dibujo.d}
      transform={`translate(${x} ${SUELO - aire - dibujo.alto * 2}) scale(2)`}
    />
  );
}

/** El dinosaurio de Daino, para no irse de vacío de la 404. */
export default function Juego({ textos, dibujos }: Props) {
  // La 404 es la misma en los dos idiomas; manda la dirección que se pidió.
  const idioma = useSyncExternalStore(
    sinCambios,
    () => (location.pathname.startsWith('/en/') ? 'en' : 'es'),
    () => 'es' as const,
  );
  const t = textos[idioma];

  const [fase, setFase] = useState<Fase>('espera');
  const [partida, setPartida] = useState<Partida>(() => nuevaPartida(1));
  const [mejor, setMejor] = useState(0);
  const entrada = useRef({ saltar: false, agacharse: false });
  const finEn = useRef(-Infinity);

  function empezar() {
    if (performance.now() - finEn.current < PAUSA_MS) return;
    entrada.current = { saltar: false, agacharse: false };
    setMejor(leerMejor());
    setPartida(nuevaPartida(Date.now()));
    setFase('jugando');
  }

  // El bucle: física a pasos fijos, un dibujo por fotograma.
  useEffect(() => {
    if (fase !== 'jugando') return;
    let cuadro = 0;
    let previo = performance.now();
    let resto = 0;
    let actual: Partida | null = null;

    const pintar = (ahora: number) => {
      // Tras un parón no se simula todo de golpe.
      resto += Math.min(0.1, (ahora - previo) / 1000);
      previo = ahora;
      setPartida((p) => {
        actual ??= p;
        while (resto >= PASO_S && actual.viva) {
          actual = avanzar(actual, entrada.current);
          resto -= PASO_S;
        }
        return actual;
      });
      cuadro = requestAnimationFrame(pintar);
    };
    cuadro = requestAnimationFrame(pintar);
    return () => cancelAnimationFrame(cuadro);
  }, [fase]);

  const metros = Math.floor(partida.metros);

  useEffect(() => {
    if (fase !== 'jugando' || partida.viva) return;
    finEn.current = performance.now();
    if (metros > mejor) guardarMejor(metros);
    const fin = requestAnimationFrame(() => {
      setMejor((m) => Math.max(m, metros));
      setFase('fin');
    });
    return () => cancelAnimationFrame(fin);
  }, [fase, partida.viva, metros, mejor]);

  // El teclado solo se usa mientras se juega: fuera, la página va normal.
  useEffect(() => {
    if (fase !== 'jugando') return;
    const tecla = (evento: KeyboardEvent) => {
      const baja = evento.type === 'keydown';
      if (evento.code === 'Space' || evento.code === 'ArrowUp') {
        entrada.current.saltar = baja;
      } else if (evento.code === 'ArrowDown') {
        entrada.current.agacharse = baja;
      } else {
        return;
      }
      evento.preventDefault();
    };
    const soltar = () => {
      entrada.current = { saltar: false, agacharse: false };
    };
    addEventListener('keydown', tecla);
    addEventListener('keyup', tecla);
    addEventListener('blur', soltar);
    return () => {
      removeEventListener('keydown', tecla);
      removeEventListener('keyup', tecla);
      removeEventListener('blur', soltar);
    };
  }, [fase]);

  const mantener = (cual: 'saltar' | 'agacharse') => ({
    onPointerDown: () => {
      entrada.current[cual] = true;
    },
    onPointerUp: () => {
      entrada.current[cual] = false;
    },
    onPointerCancel: () => {
      entrada.current[cual] = false;
    },
    onPointerLeave: () => {
      entrada.current[cual] = false;
    },
  });

  const postura = partida.agachado
    ? dibujos.agachado
    : partida.altura > 0
      ? dibujos.salto
      : dibujos.dino;

  return (
    <section className="juego-404" aria-label={t.etiqueta} lang={idioma} data-fase={fase}>
      <svg
        viewBox={`0 0 ${ANCHO} 190`}
        aria-hidden="true"
        {...(fase === 'jugando' ? mantener('saltar') : {})}
      >
        <path className="suelo" d={`M0 ${SUELO + 1}H${ANCHO}`} />
        <g className="dino">
          <Figura dibujo={postura} x={X_DINO} aire={partida.altura} />
        </g>
        {partida.obstaculos.map(({ id, tipo, x }) => (
          <g key={id} className={tipo === 'ptero' ? 'vuela' : 'planta'}>
            <Figura dibujo={dibujos[tipo]} x={x} aire={MEDIDAS[tipo].aire} />
          </g>
        ))}
        <text className="marca" x={ANCHO - 12} y="28" textAnchor="end">
          {metros} {t.metros}
        </text>
        {mejor > 0 && (
          <text className="mejor" x={ANCHO - 12} y="48" textAnchor="end">
            {t.mejor} {mejor} {t.metros}
          </text>
        )}
      </svg>

      <div className="mandos">
        {fase === 'jugando' ? (
          <>
            <button type="button" className="tecla" {...mantener('agacharse')}>
              {t.agacharse}
            </button>
            <button
              type="button"
              className="tecla tecla-principal"
              {...mantener('saltar')}
            >
              {t.saltar}
            </button>
          </>
        ) : (
          <button type="button" className="tecla tecla-principal" onClick={empezar}>
            {fase === 'fin' ? t.otra : t.jugar}
          </button>
        )}
      </div>
      <p className="ayuda">{t.ayuda}</p>
      <p className="sr-only" role="status">
        {fase === 'fin' ? `${t.fin} ${metros} ${t.metros}.` : ''}
      </p>
    </section>
  );
}
