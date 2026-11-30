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
    cv: 'See CV',
    escribir: 'Email me',
    pista: 'The lamp works. Press it.',
  },
  proyectos: {
    titulo: 'Projects',
    leer: 'How it is built',
    probar: 'Try it',
    codigo: 'See the code',
    otros: 'Also published',
    estadoEtiqueta: 'Status',
    fraseEtiqueta: 'Choose a sentence to see what the search engine understands',
    volver: 'All projects',
    rol: 'My part',
    tecnologias: 'Built with',
    estado: { produccion: 'In production', desarrollo: 'In development' },
    busqueda: 'three-bedroom flat near parks',
  },
  teclado: {
    titulo: 'What I work with',
    intro: 'Press a key to see where I have used it. Each dot is a project.',
    uno: 'project',
    varios: 'projects',
    archivo: 'See on GitHub',
    tambien: 'Also part of my day:',
  },
  experiencia: { titulo: 'Experience' },
  sobreMi: {
    titulo: 'About me',
    texto: [
      'I started Systems Engineering in Peru, trained in cross-platform and web development in Granada, and spent a year and a half programming at a company. I keep studying at the University of Almería.',
      'I like to understand things all the way down. That is why Vout has its own identity server, and why Daino analyses the music itself instead of asking another service.',
      'When an idea makes me curious, I build it in my spare time to understand it. Daino started that way in 2023, and I have rebuilt it from scratch with what I know now. It is how I never stop learning.',
    ],
    estudios: 'Education',
    herramientas: 'What I work with',
    idiomas: 'Languages',
  },
  inicios: {
    titulo: 'Where I started',
    texto: 'Drag each screen to see what it became.',
    hoy: 'Today it is',
    ahora: 'Today',
    comparar: 'Compare',
    altCalculadora: 'The calculator running, with number and operator buttons.',
    altStellargia: 'Stellargia start screen, with a ringed planet.',
    codigo: 'See the code',
  },
  cv: {
    titulo: 'CV of Oliver Llauca, full stack developer',
    descripcion:
      'Experience, projects, education and tools of Oliver Llauca, full stack developer in Almería, Spain. Also available as a PDF.',
    descargar: 'Download as PDF',
  },
  cara: {
    cejas: 'Raise eyebrows',
    boca: 'Open mouth',
    caraAlt: 'A face drawn with dots and lines, the way MediaPipe sees it.',
    aviso:
      'This is a slow-motion drawing and it does not use your camera. In Vout, the gesture is detected in about 75 milliseconds.',
    pasos: [
      { nombre: 'Camera', texto: 'One frame, which stays on the device' },
      {
        nombre: 'Web Worker',
        texto: 'MediaPipe measures the face without stopping the game',
      },
      { nombre: 'Action', texto: 'The gesture becomes a key' },
      { nombre: 'Game', texto: 'It receives the key and responds' },
    ],
    acciones: {
      cejas: { accion: 'BrowRaise: space bar', juego: 'Daino jumps' },
      boca: { accion: 'MouthOpen: down arrow', juego: 'Daino ducks' },
    },
  },
  compas: {
    tocar: 'Hear the beat',
    parar: 'Stop',
    etiqueta: 'Twelve seconds of a Daino level',
    alt: 'A pixel dinosaur facing eleven obstacles, each one placed on a beat of the song.',
    pie: 'Twelve seconds of a real level. Below are the beats of the song, and the long ones open a bar. You jump over the cacti and duck under the pterodactyls.',
  },
  contacto: {
    titulo: 'Let’s talk',
    copiar: 'Copy email',
    copiado: 'Email copied',
  },
  pie: 'Built with Astro. The code on the laptop is the code that turns on the lamp.',
  anterior: 'See the 2025 version (in Spanish)',
  noEncontrada: {
    titulo: 'Nothing here',
    texto: 'The page you are looking for does not exist or has moved.',
    volver: 'Go to the home page',
  },
};
