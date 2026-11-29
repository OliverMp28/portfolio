export const es = {
  idioma: { cambiar: 'English', codigo: 'es_ES' },
  meta: {
    titulo: 'Oliver Llauca, desarrollador full stack',
    descripcion:
      'Desarrollador full stack en Almería. Laravel, React y TypeScript. Creador de Vout, un portal de juegos con control por gestos, y de Daino.',
  },
  saltar: 'Saltar al contenido',
  nav: {
    etiqueta: 'Principal',
    proyectos: 'Proyectos',
    experiencia: 'Experiencia',
    sobreMi: 'Sobre mí',
    contacto: 'Contacto',
  },
  lampara: 'Lámpara (modo noche)',
  hero: {
    titulo: 'Soy Oliver. Hago aplicaciones web de principio a fin.',
    texto:
      'Soy desarrollador full stack y vivo en Almería. Mis dos proyectos más grandes son Vout, un portal de juegos que se maneja con la cara, y Daino, un juego en el que cada nivel es una canción. Los dos se pueden probar ahora mismo.',
    verProyectos: 'Ver proyectos',
    escribir: 'Escribirme',
    pista: 'La lámpara funciona. Púlsala.',
  },
  proyectos: {
    titulo: 'Proyectos',
    leer: 'Cómo está hecho',
    probar: 'Probarlo',
    codigo: 'Ver el código',
    otros: 'También está publicado',
    volver: 'Todos los proyectos',
    rol: 'Mi parte',
    tecnologias: 'Hecho con',
    estado: { produccion: 'En producción', desarrollo: 'En desarrollo' },
    busqueda: 'casa con patio cerca de un parque',
  },
  experiencia: { titulo: 'Experiencia' },
  sobreMi: {
    titulo: 'Sobre mí',
    texto: [
      'Empecé Ingeniería de Sistemas en Perú, me formé en desarrollo multiplataforma y web en Granada y pasé año y medio programando en una empresa. Ahora sigo formándome en la Universidad de Almería mientras desarrollo mis propios proyectos.',
      'Me gusta entender las cosas hasta el fondo. Por eso Vout tiene su propio servidor de identidad y Daino analiza la música él mismo en vez de pedírselo a otro servicio.',
    ],
    estudios: 'Estudios',
    herramientas: 'Con qué trabajo',
  },
  contacto: {
    titulo: 'Hablamos',
    copiar: 'Copiar correo',
    copiado: 'Correo copiado',
  },
  pie: 'Hecho con Astro. El código del portátil es el que enciende la lámpara.',
  noEncontrada: {
    titulo: 'Aquí no hay nada',
    texto: 'La página que buscas no existe o ha cambiado de sitio.',
    volver: 'Ir al inicio',
  },
} as const;

type Ensanchar<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Ensanchar<U>[]
    : { readonly [K in keyof T]: Ensanchar<T[K]> };

/** Forma que deben cumplir todos los idiomas: si falta un texto, no compila. */
export type Textos = Ensanchar<typeof es>;
