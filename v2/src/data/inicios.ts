import type { Idioma } from '@/i18n/rutas';

type Traducido = Record<Idioma, string>;

export interface Inicio {
  id: 'daino' | 'tout' | 'calculadora' | 'stellargia';
  ano: number;
  titulo: Traducido;
  texto: Traducido;
  codigo?: string;
  /** Proyecto actual que salió de este. */
  hoy?: 'daino' | 'vout';
}

/** Lo primero que hice, en el orden en que se ve en la balda. */
export const inicios: Inicio[] = [
  {
    id: 'daino',
    ano: 2023,
    titulo: { es: 'El primer Daino', en: 'The first Daino' },
    texto: {
      es: 'El dinosaurio de Chrome en una web mía. Lo primero que programé solo por curiosidad.',
      en: 'The Chrome dinosaur on a website of my own. The first thing I coded out of pure curiosity.',
    },
    hoy: 'daino',
  },
  {
    id: 'tout',
    ano: 2024,
    titulo: { es: 'Tout', en: 'Tout' },
    texto: {
      es: 'Mi proyecto de fin de curso: minijuegos que se manejaban con la cara.',
      en: 'My final course project: minigames you played with your face.',
    },
    codigo: 'https://github.com/OliverMp28/proyecto_vision',
    hoy: 'vout',
  },
  {
    id: 'calculadora',
    ano: 2023,
    titulo: { es: 'Calculadora', en: 'Calculator' },
    texto: {
      es: 'En Java, con instalador para Windows.',
      en: 'In Java, with a Windows installer.',
    },
    codigo: 'https://github.com/OliverMp28/calculadora-java',
  },
  {
    id: 'stellargia',
    ano: 2023,
    titulo: { es: 'Stellargia', en: 'Stellargia' },
    texto: {
      es: 'App de Android sobre planetas y constelaciones.',
      en: 'An Android app about planets and constellations.',
    },
  },
];
