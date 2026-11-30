import { useEffect, useState } from 'react';
import './Cara.css';

type Gesto = 'cejas' | 'boca';

interface Dibujo {
  ancho: number;
  alto: number;
  d: string;
}

interface Props {
  textos: {
    cejas: string;
    boca: string;
    aviso: string;
    caraAlt: string;
    pasos: readonly { nombre: string; texto: string }[];
    acciones: Record<Gesto, { accion: string; juego: string }>;
  };
  dibujos: Record<'dino' | 'salto' | 'agachado' | 'cactus' | 'ptero', Dibujo>;
}

/** Mucho más lento que en Vout, para que se vea el camino. */
const MS_POR_PASO = 260;

const SUELO = 108;
const CELDA = 2;

const contorno =
  'M100 14L146 26L174 68L178 122L162 174L130 212L100 222L70 212L38 174L22 122L26 68L54 26Z';
const malla =
  'M54 26L70 60L100 48L130 60L146 26M26 68L70 60L54 96L22 122M174 68L130 60L146 96L178 122M100 48L100 104M54 96L86 140L100 104L114 140L146 96M22 122L62 138L86 140M178 122L138 138L114 140M62 138L38 174L68 171M138 138L162 174L132 171M86 140L100 152L114 140M68 171L70 212M132 171L130 212M100 152L100 168';
const puntos = [
  [100, 14],
  [146, 26],
  [174, 68],
  [178, 122],
  [162, 174],
  [130, 212],
  [100, 222],
  [70, 212],
  [38, 174],
  [22, 122],
  [26, 68],
  [54, 26],
  [70, 60],
  [130, 60],
  [100, 48],
  [100, 104],
  [86, 140],
  [114, 140],
  [100, 152],
  [62, 138],
  [138, 138],
] as const;

function Figura({ dibujo, x, aire = 0 }: { dibujo: Dibujo; x: number; aire?: number }) {
  const y = SUELO - aire - dibujo.alto * CELDA;
  return <path d={dibujo.d} transform={`translate(${x} ${y}) scale(${CELDA})`} />;
}

/** Demostración del control por gestos de Vout, sin cámara. */
export default function Cara({ textos, dibujos }: Props) {
  const [gesto, setGesto] = useState<Gesto | null>(null);
  const [paso, setPaso] = useState(0);

  useEffect(() => {
    if (!gesto) return;
    if (paso < textos.pasos.length) {
      const siguiente = setTimeout(() => setPaso(paso + 1), MS_POR_PASO);
      return () => clearTimeout(siguiente);
    }
    const fin = setTimeout(() => setGesto(null), 1600);
    return () => clearTimeout(fin);
  }, [gesto, paso, textos.pasos.length]);

  function hacer(nuevo: Gesto) {
    setGesto(nuevo);
    setPaso(1);
  }

  const enJuego = gesto !== null && paso === textos.pasos.length;
  const accion = gesto && textos.acciones[gesto];
  const saltando = enJuego && gesto === 'cejas';
  const agachado = enJuego && gesto === 'boca';

  return (
    <div className="cara-demo" data-gesto={gesto ?? 'ninguno'}>
      <div className="cara-lado">
        <svg
          className="cara"
          viewBox="0 0 200 236"
          role="img"
          aria-label={textos.caraAlt}
        >
          <path className="malla" d={malla} />
          <path className="contorno" d={contorno} />
          <g className="puntos">
            {puntos.map(([x, y]) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" />
            ))}
          </g>
          <path
            className="rasgo"
            d="M56 111L64 102L77 102L84 111L77 119L64 119ZM116 111L123 102L136 102L144 111L136 119L123 119Z"
          />
          <circle className="pupila" cx="70" cy="111" r="4.5" />
          <circle className="pupila" cx="130" cy="111" r="4.5" />
          <g className="cejas">
            <path className="rasgo" d="M50 91L70 83L90 87M110 87L130 83L150 91" />
            <g className="puntos">
              {[50, 70, 90, 110, 130, 150].map((x) => (
                <circle
                  key={x}
                  cx={x}
                  cy={x === 70 || x === 130 ? 83 : x === 50 || x === 150 ? 91 : 87}
                  r="2.8"
                />
              ))}
            </g>
          </g>
          <path className="boca" d="M72 174L100 178L128 174L117 204L83 204Z" />
          <path className="rasgo" d="M68 171L86 175L100 174L114 175L132 171" />
        </svg>
        <p className="cara-botones">
          <button type="button" className="tecla" onClick={() => hacer('cejas')}>
            {textos.cejas}
          </button>
          <button type="button" className="tecla" onClick={() => hacer('boca')}>
            {textos.boca}
          </button>
        </p>
      </div>

      <div className="cara-lado">
        <ol className="camino">
          {textos.pasos.map(({ nombre, texto }, i) => (
            <li key={nombre} data-encendido={gesto !== null && paso > i}>
              <strong>{nombre}</strong>
              <span>
                {i === 2 && accion && paso > i
                  ? accion.accion
                  : i === 3 && accion && paso > i
                    ? accion.juego
                    : texto}
              </span>
            </li>
          ))}
        </ol>
        <svg className="juego" viewBox="0 0 360 120" aria-hidden="true">
          <path className="suelo" d={`M0 ${SUELO + 1}H360`} />
          <g className={saltando ? 'corredor saltando' : 'corredor'}>
            <Figura
              dibujo={
                saltando ? dibujos.salto : agachado ? dibujos.agachado : dibujos.dino
              }
              x={60}
            />
          </g>
          {saltando && (
            <g className="obstaculo salto">
              <Figura dibujo={dibujos.cactus} x={64} />
            </g>
          )}
          {agachado && (
            <g className="obstaculo agachado">
              <Figura dibujo={dibujos.ptero} x={64} aire={36} />
            </g>
          )}
        </svg>
        <p className="aviso">{textos.aviso}</p>
        <p className="sr-only" role="status">
          {enJuego && accion ? `${accion.accion}. ${accion.juego}.` : ''}
        </p>
      </div>
    </div>
  );
}
