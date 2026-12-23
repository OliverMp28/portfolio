import { useEffect, useState, useSyncExternalStore, type ReactNode } from 'react';
import { colorear } from '../colorear';
import './Pantalla.css';

export interface Captura {
  slug: string;
  /** Página a la que lleva la pantalla. */
  href: string;
  titulo: string;
  /** Sin imagen, se dibuja el buscador. */
  imagen: { src: string; srcSet: string; alt: string } | null;
}

interface Props {
  capturas: Captura[];
  codigo: string;
  archivo: string;
  busqueda: string;
  /** Lo que se lee sobre la pantalla al pasar por encima. */
  abrir: string;
}

function pintar(linea: string): ReactNode[] {
  return colorear(linea).map(({ texto, clase }, i) =>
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

/**
 * La pantalla del portátil: enseña el proyecto que se está leyendo, o el que se
 * señala en la presentación, y lleva a su página.
 */
export default function Pantalla(props: Props) {
  const { capturas, codigo, archivo, busqueda, abrir } = props;
  const [activo, setActivo] = useState<string | null>(null);
  // Las capturas solo se piden cuando la isla está viva (en móvil no lo está).
  const viva = useSyncExternalStore(
    sinCambios,
    () => true,
    () => false,
  );

  useEffect(() => {
    const filas = [...document.querySelectorAll<HTMLElement>('[data-proyecto]')];
    const menciones = [...document.querySelectorAll<HTMLElement>('[data-muestra]')];
    const visibles = new Set<string>();
    const leyendo = () => [...visibles].at(-1) ?? null;

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const { target, isIntersecting } of entradas) {
          const slug = (target as HTMLElement).dataset['proyecto'];
          if (!slug) continue;
          if (isIntersecting) visibles.add(slug);
          else visibles.delete(slug);
        }
        setActivo(leyendo());
      },
      // Solo cuenta la franja central de la ventana.
      { rootMargin: '-45% 0px -45% 0px' },
    );

    const alEnfocar = (evento: Event) => {
      const fila = evento.currentTarget as HTMLElement;
      setActivo(fila.dataset['proyecto'] ?? null);
    };
    const alMencionar = (evento: Event) => {
      const mencion = evento.currentTarget as HTMLElement;
      setActivo(mencion.dataset['muestra'] ?? null);
    };
    const alSoltar = () => setActivo(leyendo());

    for (const fila of filas) {
      observador.observe(fila);
      fila.addEventListener('focusin', alEnfocar);
      fila.addEventListener('pointerenter', alEnfocar);
    }
    for (const mencion of menciones) {
      mencion.addEventListener('focus', alMencionar);
      mencion.addEventListener('pointerenter', alMencionar);
      mencion.addEventListener('blur', alSoltar);
      mencion.addEventListener('pointerleave', alSoltar);
    }
    return () => {
      observador.disconnect();
      for (const mencion of menciones) {
        mencion.removeEventListener('focus', alMencionar);
        mencion.removeEventListener('pointerenter', alMencionar);
        mencion.removeEventListener('blur', alSoltar);
        mencion.removeEventListener('pointerleave', alSoltar);
      }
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
      <div
        className="editor"
        data-editor
        data-visible={activo === null}
        aria-hidden="true"
      >
        <p className="pestana">{archivo}</p>
        <pre>
          {codigo.split('\n').map((linea, i) => (
            <span key={i} className="linea">
              {pintar(linea)}
              {'\n'}
            </span>
          ))}
        </pre>
        <p className="barra-estado">main</p>
      </div>
      {viva &&
        capturas.map(({ slug, href, titulo, imagen }) => (
          // Con el teclado ya se llega desde el texto: aquí sería un paso repetido.
          <a
            key={slug}
            className="captura"
            href={href}
            tabIndex={-1}
            data-captura={slug}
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
            <span className="abrir">
              {abrir}: {titulo}
            </span>
          </a>
        ))}
    </div>
  );
}
