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
    cv: 'Ver CV',
    escribir: 'Escribirme',
    pista: 'La lámpara funciona. Púlsala.',
  },
  proyectos: {
    titulo: 'Proyectos',
    leer: 'Cómo está hecho',
    probar: 'Probarlo',
    codigo: 'Ver el código',
    otros: 'También está publicado',
    estadoEtiqueta: 'Estado',
    fraseEtiqueta: 'Elige una frase para ver lo que entiende el buscador',
    volver: 'Todos los proyectos',
    rol: 'Mi parte',
    tecnologias: 'Hecho con',
    estado: { produccion: 'En producción', desarrollo: 'En desarrollo' },
    busqueda: 'depa de 3 dormitorios cerca de parques',
  },
  teclado: {
    titulo: 'Con qué trabajo',
    intro: 'Pulsa una tecla y verás dónde la he usado. Cada punto es un proyecto.',
    uno: 'proyecto',
    varios: 'proyectos',
    archivo: 'Ver en GitHub',
    tambien: 'También uso a diario:',
  },
  experiencia: { titulo: 'Experiencia' },
  sobreMi: {
    titulo: 'Sobre mí',
    texto: [
      'Empecé Ingeniería de Sistemas en Perú, me formé en desarrollo multiplataforma y web en Granada y pasé año y medio programando en una empresa. Ahora sigo formándome en la Universidad de Almería.',
      'Me gusta entender las cosas hasta el fondo. Por eso Vout tiene su propio servidor de identidad y Daino analiza la música él mismo en vez de pedírselo a otro servicio.',
      'Cuando una idea me da curiosidad, la construyo en mi tiempo libre para entenderla. Daino empezó así en 2023 y lo he rehecho desde cero con lo que sé ahora. Es mi manera de no parar nunca de aprender.',
    ],
    estudios: 'Estudios',
    herramientas: 'Con qué trabajo',
    idiomas: 'Idiomas',
  },
  inicios: {
    titulo: 'Por dónde empecé',
    texto: 'Arrastra cada pantalla para ver en qué se convirtió.',
    hoy: 'Hoy es',
    ahora: 'Hoy',
    comparar: 'Comparar',
    altCalculadora: 'La calculadora en marcha, con botones de números y operaciones.',
    altStellargia: 'Pantalla de inicio de Stellargia, con un planeta con anillo.',
    codigo: 'Ver el código',
  },
  cv: {
    titulo: 'CV de Oliver Llauca, desarrollador full stack',
    descripcion:
      'Experiencia, proyectos, estudios y herramientas de Oliver Llauca, desarrollador full stack en Almería. También en PDF.',
    descargar: 'Descargar en PDF',
  },
  cara: {
    cejas: 'Levantar las cejas',
    boca: 'Abrir la boca',
    caraAlt: 'Una cara dibujada con puntos y líneas, como la ve MediaPipe.',
    aviso:
      'Es un dibujo a cámara lenta y no usa tu cámara. En Vout, el gesto se detecta en unos 75 milisegundos.',
    pasos: [
      { nombre: 'Cámara', texto: 'Un fotograma, que no sale del dispositivo' },
      { nombre: 'Web Worker', texto: 'MediaPipe mide la cara sin parar el juego' },
      { nombre: 'Acción', texto: 'El gesto se convierte en una tecla' },
      { nombre: 'Juego', texto: 'Recibe la tecla y responde' },
    ],
    acciones: {
      cejas: { accion: 'BrowRaise: barra espaciadora', juego: 'Daino salta' },
      boca: { accion: 'MouthOpen: flecha abajo', juego: 'Daino se agacha' },
    },
  },
  compas: {
    tocar: 'Escuchar el pulso',
    parar: 'Parar',
    etiqueta: 'Doce segundos de un nivel de Daino',
    alt: 'Un dinosaurio en píxeles ante once obstáculos, cada uno colocado encima de un tiempo de la canción.',
    pie: 'Doce segundos de un nivel real. Debajo están los tiempos de la canción, y los largos abren compás. Los cactus se saltan y ante los pterodáctilos hay que agacharse.',
  },
  contacto: {
    titulo: 'Hablamos',
    copiar: 'Copiar correo',
    copiado: 'Correo copiado',
  },
  pie: 'Hecho con Astro. El código del portátil es el que enciende la lámpara.',
  anterior: 'Ver la versión de 2025',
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
