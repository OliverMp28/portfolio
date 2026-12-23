import type { Idioma } from '@/i18n/rutas';

type Traducido = Record<Idioma, string>;

/** Fuente única de los datos personales: portada, CV y datos estructurados. */
export const perfil = {
  nombre: 'Oliver Llauca Galvez',
  nombreCorto: 'Oliver Llauca',
  correo: 'olivermppr@gmail.com',
  web: 'https://oliver-llauca.vercel.app',
  github: 'https://github.com/OliverMp28',
  linkedin: 'https://www.linkedin.com/in/oliver-l-233417295/',
  repositorio: 'https://github.com/OliverMp28/portfolio',
  puesto: {
    es: 'Desarrollador full stack',
    en: 'Full stack developer',
  } satisfies Traducido,
  lugar: { es: 'Almería', en: 'Almería, Spain' } satisfies Traducido,
  /** Solo sale en el CV. */
  resumen: {
    es: 'Desarrollador web con año y medio de experiencia en empresa. En el backend trabajo sobre todo con PHP y Laravel, y en el frontend con React y TypeScript. He llevado dos proyectos propios desde la primera idea hasta producción.',
    en: 'Web developer with a year and a half of company experience. I mostly work with PHP and Laravel on the backend, and with React and TypeScript on the frontend. I have taken two projects of my own from the first idea to production.',
  } satisfies Traducido,
  disponibilidad: {
    es: 'Busco trabajo a jornada parcial, en Almería, híbrido o remoto. También me mudaría a otra ciudad.',
    en: 'I’m looking for part-time work in Almería, hybrid or remote. I would also move to another city.',
  } satisfies Traducido,
};

export interface Puesto {
  empresa: Traducido;
  puesto: Traducido;
  periodo: Traducido;
  /** Para no tener que restar fechas. Solo sale en la portada. */
  duracion?: Traducido;
  texto: Traducido;
  /** En la portada ya se cuenta entre los proyectos. */
  soloCv?: boolean;
  /** Capturas que se enseñan en la portada. */
  webs?: { imagen: 'perfumes' | 'inmobiliaria'; alt: Traducido }[];
}

export const experiencia: Puesto[] = [
  {
    empresa: { es: 'Creative Quality, Granada', en: 'Creative Quality, Granada' },
    puesto: { es: 'Programador web', en: 'Web developer' },
    periodo: {
      es: 'De marzo de 2024 a septiembre de 2025',
      en: 'March 2024 to September 2025',
    },
    duracion: { es: 'Año y medio', en: 'A year and a half' },
    texto: {
      es: 'Entré en prácticas y me quedé como programador. Trabajé en Time Laboris, sobre todo en el backend con PHP y bases de datos SQL, y también en la interfaz.',
      en: 'I joined as an intern and stayed on as a developer. I worked on Time Laboris, mostly on the backend with PHP and SQL databases, and also on the interface.',
    },
  },
  {
    empresa: { es: 'Por cuenta propia', en: 'Freelance' },
    puesto: { es: 'Desarrollador WordPress', en: 'WordPress developer' },
    periodo: {
      es: 'Septiembre y octubre de 2024',
      en: 'September and October 2024',
    },
    texto: {
      es: 'Una tienda de perfumes con WooCommerce y la web de un agente inmobiliario. Traté directamente con los dos clientes.',
      en: 'A perfume shop with WooCommerce and a website for a real estate agent. I dealt directly with both clients.',
    },
    webs: [
      {
        imagen: 'perfumes',
        alt: {
          es: 'Portada de la tienda de perfumes árabes.',
          en: 'Home page of the Arabian perfume shop.',
        },
      },
      {
        imagen: 'inmobiliaria',
        alt: {
          es: 'Portada de la web inmobiliaria, con su buscador.',
          en: 'Home page of the real estate website, with its search bar.',
        },
      },
    ],
  },
  {
    empresa: { es: 'Portal inmobiliario', en: 'Real estate portal' },
    puesto: { es: 'Desarrollador full stack', en: 'Full stack developer' },
    periodo: { es: 'En mi tiempo libre', en: 'In my spare time' },
    soloCv: true,
    texto: {
      es: 'Somos tres: un socio que conoce el sector inmobiliario peruano, un desarrollador centrado en backend y base de datos, y yo. Llevo el frontend, parte del backend, el buscador y el despliegue.',
      en: 'There are three of us: a partner who knows the Peruvian real estate sector, a developer focused on backend and database, and me. I handle the frontend, part of the backend, the search engine and deployment.',
    },
  },
];

export interface Estudio {
  titulo: Traducido;
  centro: Traducido;
  periodo: Traducido;
}

export const estudios: Estudio[] = [
  {
    titulo: {
      es: 'Grado en Ingeniería Informática',
      en: 'Bachelor’s degree in Computer Engineering',
    },
    centro: { es: 'Universidad de Almería', en: 'University of Almería' },
    periodo: { es: 'En curso', en: 'In progress' },
  },
  {
    titulo: {
      es: 'Desarrollo de Aplicaciones Web, grado superior',
      en: 'Web Application Development, higher vocational degree',
    },
    centro: { es: 'Atlántida, Granada', en: 'Atlántida, Granada' },
    periodo: { es: '2024 a 2025', en: '2024 to 2025' },
  },
  {
    titulo: {
      es: 'Desarrollo de Aplicaciones Multiplataforma, grado superior',
      en: 'Cross-platform Application Development, higher vocational degree',
    },
    centro: { es: 'Atlántida, Granada', en: 'Atlántida, Granada' },
    periodo: { es: '2022 a 2024', en: '2022 to 2024' },
  },
];

export const idiomasHablados: Traducido[] = [
  { es: 'Español, nativo', en: 'Spanish, native' },
  { es: 'Inglés, nivel B1', en: 'English, B1 level' },
];

export interface GrupoHerramientas {
  grupo: Traducido;
  lista: string[];
}

export const herramientas: GrupoHerramientas[] = [
  {
    grupo: { es: 'Frontend', en: 'Frontend' },
    lista: ['TypeScript', 'React', 'Inertia', 'Astro', 'Tailwind CSS', 'PixiJS'],
  },
  {
    grupo: { es: 'Backend', en: 'Backend' },
    lista: ['PHP', 'Laravel', 'PostgreSQL', 'MySQL', 'MariaDB', 'Python'],
  },
  {
    grupo: { es: 'Herramientas', en: 'Tools' },
    lista: ['Git', 'Docker', 'GitHub Actions', 'Playwright', 'Figma', 'Claude Code'],
  },
];
