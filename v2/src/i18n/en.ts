import type { Textos } from './es';

export const en: Textos = {
  idioma: { cambiar: 'Español', codigo: 'en_GB' },
  meta: {
    titulo: 'Oliver Llauca, full stack developer',
    descripcion:
      'Full stack developer in Almería, Spain. Laravel, React and TypeScript. Creator of Vout, a game portal with gesture control, and Daino.',
  },
  saltar: 'Skip to content',
  nav: {
    etiqueta: 'Main',
    proyectos: 'Projects',
    experiencia: 'Experience',
    sobreMi: 'About',
    contacto: 'Contact',
  },
  lampara: 'Lamp (night mode)',
  hero: {
    titulo: 'I’m Oliver. I build web applications from start to finish.',
    texto:
      'I’m a full stack developer living in Almería, Spain. My two biggest projects are Vout, a game portal you control with your face, and Daino, a game where every level is a song. You can try both right now.',
    verProyectos: 'See projects',
    escribir: 'Email me',
    pista: 'The lamp works. Press it.',
  },
  proyectos: {
    titulo: 'Projects',
    leer: 'How it is built',
    probar: 'Try it',
    codigo: 'See the code',
    otros: 'Also published',
    volver: 'All projects',
    rol: 'My part',
    tecnologias: 'Built with',
    estado: { produccion: 'In production', desarrollo: 'In development' },
    busqueda: 'house with a patio near a park',
  },
  experiencia: { titulo: 'Experience' },
  sobreMi: {
    titulo: 'About me',
    texto: [
      'I started Systems Engineering in Peru, trained in cross-platform and web development in Granada, and spent a year and a half programming at a company. I keep studying at the University of Almería while I build my own projects.',
      'I like to understand things all the way down. That is why Vout has its own identity server, and why Daino analyses the music itself instead of asking another service.',
    ],
    estudios: 'Education',
    herramientas: 'What I work with',
  },
  contacto: {
    titulo: 'Let’s talk',
    copiar: 'Copy email',
    copiado: 'Email copied',
  },
  pie: 'Built with Astro. The code on the laptop is the code that turns on the lamp.',
  noEncontrada: {
    titulo: 'Nothing here',
    texto: 'The page you are looking for does not exist or has moved.',
    volver: 'Go to the home page',
  },
};
