import type { Textos } from './es';

export const en: Textos = {
  idioma: { cambiar: 'Español', invitar: 'Leer en español', codigo: 'en_GB' },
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
    probar: 'Try it at',
    codigo: 'Code on GitHub',
    seguir: 'Continue with',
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
    versiones: 'This portfolio has a past too: the 2025 version against this one',
    ahora: 'Today',
    comparar: 'Compare',
    seVe: '{ano}: {antes}%. Today: {hoy}%',
    altCalculadora: 'The calculator running, with number and operator buttons.',
    altStellargia: 'Stellargia start screen, with a ringed planet.',
    codigo: 'See the code',
  },
  cv: {
    titulo: 'CV of Oliver Llauca, full stack developer',
    descripcion:
      'Experience, projects, education and tools of Oliver Llauca, full stack developer in Almería, Spain. Also available as a PDF.',
    descargar: 'Download as PDF',
    paginas: '1 page',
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
    seleccionado: 'Email selected: copy it with your keyboard',
    abrir: 'Open in your mail app',
    horaMas: 'Time in Almería: {hora}, {horas} ahead of you.',
    horaMenos: 'Time in Almería: {hora}, {horas} behind you.',
  },
  pie: 'Built with Astro. The code on the laptop is the code that turns on the lamp.',
  anterior: 'How it improved since 2025',
  repositorio: 'Code of this website',
  apagar: 'Turn the lamp off on your way out',
  encender: 'Turn the lamp on',
  juego: {
    etiqueta: 'Dinosaur game',
    jugar: 'Play',
    otra: 'Play again',
    saltar: 'Jump',
    agacharse: 'Duck',
    ayuda: 'Space or up arrow to jump, down arrow to duck. On a phone, use the buttons.',
    fin: 'You crashed at',
    metros: 'm',
    mejor: 'Your best:',
  },
  versiones: {
    meta: 'My 2025 portfolio against this one',
    titulo: 'The 2025 one against this one',
    intro:
      'Both versions of my portfolio loading on the same simulated phone, over a slow connection. The frames and the times are real.',
    carrera: 'Both loading',
    antes: 'The 2025 one',
    ahora: 'This one',
    cargar: 'Load both at once',
    parar: 'Stop',
    aviso: 'Both have finished.',
    nota: 'The 2025 one showed its text in under 3 seconds. What took so long was the photo: it weighed 1 MB and was shown in a small circle.',
    alt: {
      v1: 'Home page of the 2025 version, with the photo in the middle.',
      v2: 'Home page of this version, with the desk.',
    },
    medidas: 'In numbers',
    ninguno: 'None',
    filas: {
      lcp: 'Until the main content shows',
      pagina: 'Weight of the whole page',
      js: 'JavaScript files on mobile',
      axe: 'Accessibility rules it fails',
    },
    metodo:
      'Measured on both published sites with Chromium, 1.6 Mb/s, 150 ms of latency and a processor four times slower. Times: median of three loads. Accessibility: axe, day and night, on the home page. Measured on',
    cambios: 'What I changed',
    lista: [
      {
        clave: 'The images.',
        texto:
          'They used to be served whole, even when shown small. Now they are resized and converted at build time, and the ones further down wait their turn.',
      },
      {
        clave: 'The HTML arrives ready.',
        texto:
          'React used to draw the whole page in the browser. Now it only loads where there is something to touch, and everything can be read without JavaScript.',
      },
      {
        clave: 'Accessibility checks itself.',
        texto: 'On every change, the tests run axe on every page, day and night.',
      },
      {
        clave: 'Fewer lists, more proof.',
        texto: 'I used to list technologies. Now each one leads to what I did with it.',
      },
    ],
  },
  noEncontrada: {
    titulo: 'Nothing here',
    texto: 'The page you are looking for does not exist or has moved.',
    volver: 'Go to the home page',
  },
};
