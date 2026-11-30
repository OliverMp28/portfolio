import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { colorear } from '../colorear';
import './Pantalla.css';

export interface Captura {
  slug: string;
  /** Sin imagen, se dibuja el buscador. */
  imagen: { src: string; srcSet: string; alt: string } | null;
}

interface Props {
  capturas: Captura[];
  codigo: string;
  archivo: string;
  busqueda: string;
}

function pintar(codigo: string): ReactNode[] {
  return colorear(codigo).map(({ texto, clase }, i) =>
    clase ? (
      <span key={i} className={clase}>
        {texto}
      </span>
    ) : (
      texto
    ),
  );
}

const sinCambios = () => () => undefined;

/** La pantalla del portátil: enseña el proyecto que se está leyendo. */
export default function Pantalla({ capturas, codigo, archivo, busqueda }: Props) {
  const [activo, setActivo] = useState<string | null>(null);
  // Las capturas solo se piden cuando la isla está viva (en móvil no lo está).
  const viva = useSyncExternalStore(
    sinCambios,
    () => true,
    () => false,
  );

  useEffect(() => {
    const filas = [...document.querySelectorAll<HTMLElement>('[data-proyecto]')];
    const visibles = new Set<string>();

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting } of entradas) {
          const slug = (target as HTMLElement).dataset['proyecto'];
          if (!slug) continue;
          if (isIntersecting) visibles.add(slug);
          else visibles.delete(slug);
        }
        setActivo([...visibles].at(-1) ?? null);
      },
      // Solo cuenta la franja central de la ventana.
      { rootMargin: '-45% 0px -45% 0px' },
    );

    const alEnfocar = (evento: Event) => {
      const fila = evento.currentTarget as HTMLElement;
      setActivo(fila.dataset['proyecto'] ?? null);
    };

    for (const fila of filas) {
      observador.observe(fila);
      fila.addEventListener('focusin', alEnfocar);
      fila.addEventListener('pointerenter', alEnfocar);
    }
    return () => {
      observador.disconnect();
      for (const fila of filas) {
        fila.removeEventListener('focusin', alEnfocar);
        fila.removeEventListener('pointerenter', alEnfocar);
      }
    };
  }, []);

  useEffect(() => {
    for (const fila of document.querySelectorAll<HTMLElement>('[data-proyecto]')) {
      fila.toggleAttribute('data-activo', fila.dataset['proyecto'] === activo);
    }
  }, [activo]);

  return (
    <div className="portatil-pantalla">
      <div className="editor" data-visible={activo === null} aria-hidden="true">
        <p className="pestana">{archivo}</p>
        <pre>{pintar(codigo)}</pre>
        <p className="barra-estado">main</p>
      </div>
      {viva &&
        capturas.map(({ slug, imagen }) => (
          <div
            key={slug}
            className="captura"
            data-visible={activo === slug}
            aria-hidden={activo !== slug}
          >
            {imagen ? (
              <img
                src={imagen.src}
                srcSet={imagen.srcSet}
                sizes="40vw"
                alt={imagen.alt}
                width={1280}
                height={800}
                decoding="async"
              />
            ) : (
              <div className="buscador" aria-hidden="true">
                <p className="campo">{busqueda}</p>
                <span className="resultado" />
                <span className="resultado" />
                <span className="resultado" />
              </div>
            )}
          </div>
        ))}
    </div>
  );
}
