import type { Idioma } from '@/i18n/rutas';

type Traducido = Record<Idioma, string>;

export interface Inicio {
  titulo: Traducido;
  texto: Traducido;
  codigo?: string;
  /** Proyecto actual que salió de este. */
  hoy?: 'daino' | 'vout';
}

/** Lo primero que hice, del más antiguo al más reciente. */
export const inicios: { ano: number; lista: Inicio[] }[] = [
  {
    ano: 2023,
    lista: [
      {
        titulo: { es: 'El primer Daino', en: 'The first Daino' },
        texto: {
          es: 'El dinosaurio de Chrome llevado a una web mía, con JavaScript, PHP y MySQL. Fue lo primero que programé solo por curiosidad.',
          en: 'The Chrome dinosaur brought to a website of my own, with JavaScript, PHP and MySQL. The first thing I ever coded out of pure curiosity.',
        },
        hoy: 'daino',
      },
      {
        titulo: { es: 'Calculadora', en: 'Calculator' },
        texto: {
          es: 'De escritorio, en Java, con su propio instalador para Windows.',
          en: 'A desktop app in Java, with its own Windows installer.',
        },
        codigo: 'https://github.com/OliverMp28/calculadora-java',
      },
      {
        titulo: { es: 'Stellargia', en: 'Stellargia' },
        texto: {
          es: 'Una app de Android en Kotlin sobre planetas y constelaciones, para probar cómo era programar para móvil.',
          en: 'An Android app in Kotlin about planets and constellations, to find out what mobile development was like.',
        },
      },
    ],
  },
  {
    ano: 2024,
    lista: [
      {
        titulo: { es: 'Tout', en: 'Tout' },
        texto: {
          es: 'Mi proyecto de fin de curso: minijuegos que se manejaban moviendo la cara delante de la cámara.',
          en: 'My final course project: minigames you played by moving your face in front of the camera.',
        },
        codigo: 'https://github.com/OliverMp28/proyecto_vision',
        hoy: 'vout',
      },
    ],
  },
];
