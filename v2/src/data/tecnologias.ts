import pruebas from '@/data/pruebas.json';
import type { Idioma } from '@/i18n/rutas';

type Traducido = Record<Idioma, string>;

/** Dónde se usó. Los tres primeros son proyectos con página o web propia. */
export type Origen =
  | 'vout'
  | 'daino'
  | 'portal-inmobiliario'
  | 'ahorro-tranquilo'
  | 'portfolio'
  | 'primer-daino'
  | 'tout'
  | 'calculadora'
  | 'stellargia'
  | 'wordpress';

export interface Uso {
  donde: Origen;
  texto: Traducido;
}

export interface Tecnologia {
  id: string;
  nombre: string;
  fila: 1 | 2 | 3;
  /** El primero es el que enlaza a su archivo, si es público. */
  usos: [Uso, ...Uso[]];
}

/** Enlace por commit a un archivo donde se usa, si el código es público. */
export function pruebaDe(id: string): { archivo: string; enlace: string } | undefined {
  return (pruebas as Record<string, { archivo: string; enlace: string }>)[id];
}

export const tecnologias: Tecnologia[] = [
  {
    id: 'typescript',
    nombre: 'TypeScript',
    fila: 1,
    usos: [
      {
        donde: 'vout',
        texto: {
          es: 'El portal comprueba de qué ventana viene cada mensaje antes de contestar.',
          en: 'The portal checks which window each message comes from before answering.',
        },
      },
      {
        donde: 'ahorro-tranquilo',
        texto: {
          es: 'El motor que hace las cuentas.',
          en: 'The engine that does the maths.',
        },
      },
      {
        donde: 'portal-inmobiliario',
        texto: { es: 'El frontend.', en: 'The frontend.' },
      },
      {
        donde: 'portfolio',
        texto: { es: 'Todo el código de esta web.', en: 'All the code of this website.' },
      },
    ],
  },
  {
    id: 'javascript',
    nombre: 'JavaScript',
    fila: 1,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'El obstáculo se coloca con el segundo de la canción, así que nunca se desfasa.',
          en: 'The obstacle is placed using the second of the song, so it never drifts.',
        },
      },
      {
        donde: 'tout',
        texto: {
          es: 'Los gestos delante de la cámara.',
          en: 'Gestures in front of the camera.',
        },
      },
      {
        donde: 'primer-daino',
        texto: { es: 'El juego entero.', en: 'The whole game.' },
      },
    ],
  },
  {
    id: 'react',
    nombre: 'React',
    fila: 1,
    usos: [
      {
        donde: 'ahorro-tranquilo',
        texto: {
          es: 'Recuerda lo último que escribiste sin sacarlo del navegador.',
          en: 'It remembers what you last typed without taking it out of the browser.',
        },
      },
      {
        donde: 'vout',
        texto: {
          es: 'El asistente que calibra tu cara y el editor de gestos.',
          en: 'The wizard that calibrates your face and the gesture editor.',
        },
      },
      {
        donde: 'portal-inmobiliario',
        texto: { es: 'La interfaz del portal.', en: 'The portal’s interface.' },
      },
      {
        donde: 'portfolio',
        texto: { es: 'La pantalla del portátil.', en: 'The laptop screen.' },
      },
    ],
  },
  {
    id: 'inertia',
    nombre: 'Inertia',
    fila: 1,
    usos: [
      {
        donde: 'vout',
        texto: {
          es: 'Laravel entrega los datos a React sin montar una API aparte.',
          en: 'Laravel hands the data to React without building a separate API.',
        },
      },
    ],
  },
  {
    id: 'astro',
    nombre: 'Astro',
    fila: 1,
    usos: [
      {
        donde: 'portfolio',
        texto: {
          es: 'El portátil de la portada solo carga React en pantallas grandes.',
          en: 'The laptop on the home page only loads React on large screens.',
        },
      },
      {
        donde: 'ahorro-tranquilo',
        texto: {
          es: 'Web estática: ningún dato viaja a un servidor.',
          en: 'A static site: no data travels to a server.',
        },
      },
    ],
  },
  {
    id: 'tailwind',
    nombre: 'Tailwind CSS',
    fila: 1,
    usos: [
      {
        donde: 'ahorro-tranquilo',
        texto: {
          es: 'Los colores tienen el contraste calculado para personas mayores.',
          en: 'The colours have their contrast worked out for older people.',
        },
      },
      {
        donde: 'vout',
        texto: { es: 'Los estilos del portal.', en: 'The portal’s styles.' },
      },
      {
        donde: 'daino',
        texto: { es: 'Los menús del juego.', en: 'The game menus.' },
      },
      {
        donde: 'portfolio',
        texto: { es: 'La base de los estilos.', en: 'The base of the styles.' },
      },
    ],
  },
  {
    id: 'pixijs',
    nombre: 'PixiJS',
    fila: 1,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'El cielo que reacciona a la música es un shader propio.',
          en: 'The sky that reacts to the music is a shader of my own.',
        },
      },
    ],
  },
  {
    id: 'webaudio',
    nombre: 'Web Audio',
    fila: 1,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'El reloj del juego es la canción, y descuenta el retraso de los altavoces.',
          en: 'The game clock is the song, and it makes up for speaker latency.',
        },
      },
    ],
  },
  {
    id: 'php',
    nombre: 'PHP',
    fila: 2,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'Un enrutador propio: el juego no necesitaba un framework entero.',
          en: 'A router of my own: the game did not need a whole framework.',
        },
      },
      {
        donde: 'vout',
        texto: {
          es: 'Todo el backend, con Laravel.',
          en: 'The whole backend, with Laravel.',
        },
      },
      {
        donde: 'portal-inmobiliario',
        texto: { es: 'Parte del backend.', en: 'Part of the backend.' },
      },
      {
        donde: 'tout',
        texto: {
          es: 'Cuentas, juegos y comentarios.',
          en: 'Accounts, games and comments.',
        },
      },
      {
        donde: 'primer-daino',
        texto: { es: 'Cuentas y puntuaciones.', en: 'Accounts and scores.' },
      },
    ],
  },
  {
    id: 'laravel',
    nombre: 'Laravel',
    fila: 2,
    usos: [
      {
        donde: 'vout',
        texto: {
          es: 'Publica las claves con las que cada juego verifica los tokens por su cuenta.',
          en: 'It publishes the keys each game uses to verify tokens on its own.',
        },
      },
      {
        donde: 'portal-inmobiliario',
        texto: {
          es: 'Parte del backend, con el buscador.',
          en: 'Part of the backend, including the search engine.',
        },
      },
    ],
  },
  {
    id: 'python',
    nombre: 'Python',
    fila: 2,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'Ajusta cada tiempo de la canción al golpe que de verdad se oye.',
          en: 'It snaps every beat of the song to the hit you actually hear.',
        },
      },
    ],
  },
  {
    id: 'postgresql',
    nombre: 'PostgreSQL',
    fila: 2,
    usos: [
      {
        donde: 'portal-inmobiliario',
        texto: {
          es: 'La base de datos, con la búsqueda por significado.',
          en: 'The database, including search by meaning.',
        },
      },
    ],
  },
  {
    id: 'mysql',
    nombre: 'MySQL',
    fila: 2,
    usos: [
      {
        donde: 'tout',
        texto: { es: 'Usuarios y juegos.', en: 'Users and games.' },
      },
      {
        donde: 'primer-daino',
        texto: { es: 'Usuarios y puntuaciones.', en: 'Users and scores.' },
      },
    ],
  },
  {
    id: 'mariadb',
    nombre: 'MariaDB',
    fila: 2,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'La cola de canciones por analizar: dos procesos nunca cogen la misma.',
          en: 'The queue of songs to analyse: two processes never pick the same one.',
        },
      },
      {
        donde: 'vout',
        texto: { es: 'La base de datos del portal.', en: 'The portal’s database.' },
      },
    ],
  },
  {
    id: 'docker',
    nombre: 'Docker',
    fila: 2,
    usos: [
      {
        donde: 'daino',
        texto: {
          es: 'El analizador de música corre en su propio contenedor.',
          en: 'The music analyser runs in its own container.',
        },
      },
      {
        donde: 'vout',
        texto: { es: 'El entorno de desarrollo.', en: 'The development environment.' },
      },
      {
        donde: 'portal-inmobiliario',
        texto: {
          es: 'El entorno y el despliegue.',
          en: 'The environment and deployment.',
        },
      },
    ],
  },
  {
    id: 'github-actions',
    nombre: 'GitHub Actions',
    fila: 3,
    usos: [
      {
        donde: 'portfolio',
        texto: {
          es: 'Cada cambio pasa auditoría, estilo, tipos y tests.',
          en: 'Every change goes through audit, style, types and tests.',
        },
      },
      {
        donde: 'vout',
        texto: { es: 'Tests en dos versiones de PHP.', en: 'Tests on two PHP versions.' },
      },
      {
        donde: 'daino',
        texto: { es: 'Construye las imágenes.', en: 'It builds the images.' },
      },
    ],
  },
  {
    id: 'playwright',
    nombre: 'Playwright',
    fila: 3,
    usos: [
      {
        donde: 'portfolio',
        texto: {
          es: 'Este test vigila que la portada no descargue React en el móvil.',
          en: 'This test makes sure the home page never downloads React on mobile.',
        },
      },
      {
        donde: 'vout',
        texto: { es: 'Los tests de navegador.', en: 'The browser tests.' },
      },
    ],
  },
  {
    id: 'vitest',
    nombre: 'Vitest',
    fila: 3,
    usos: [
      {
        donde: 'ahorro-tranquilo',
        texto: {
          es: 'Los impuestos del ahorro, comprobados tramo a tramo.',
          en: 'Taxes on savings, checked bracket by bracket.',
        },
      },
    ],
  },
  {
    id: 'mediapipe',
    nombre: 'MediaPipe',
    fila: 3,
    usos: [
      {
        donde: 'vout',
        texto: {
          es: 'Detecta la cara en un proceso aparte, sin parar el juego.',
          en: 'It detects the face in a separate process, without stopping the game.',
        },
      },
      {
        donde: 'tout',
        texto: { es: 'El primer intento, en 2024.', en: 'The first attempt, in 2024.' },
      },
    ],
  },
  {
    id: 'java',
    nombre: 'Java',
    fila: 3,
    usos: [
      {
        donde: 'calculadora',
        texto: {
          es: 'Resuelve la operación con dos pilas, respetando el orden de las operaciones.',
          en: 'It solves the expression with two stacks, respecting the order of operations.',
        },
      },
    ],
  },
  {
    id: 'kotlin',
    nombre: 'Kotlin',
    fila: 3,
    usos: [
      {
        donde: 'stellargia',
        texto: {
          es: 'Una app de Android sobre planetas y constelaciones. No tiene repositorio público.',
          en: 'An Android app about planets and constellations. It has no public repository.',
        },
      },
    ],
  },
  {
    id: 'wordpress',
    nombre: 'WordPress',
    fila: 3,
    usos: [
      {
        donde: 'wordpress',
        texto: {
          es: 'Una tienda con WooCommerce y una web inmobiliaria.',
          en: 'A WooCommerce shop and a real estate website.',
        },
      },
    ],
  },
];

/** Lo uso a diario, pero no hay un archivo que enseñar. */
export const tambienUso = ['Git', 'Figma', 'Claude Code'];

export function teclaDe(nombre: string): Tecnologia | undefined {
  return tecnologias.find((tecnologia) => tecnologia.nombre === nombre);
}
