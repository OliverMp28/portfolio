/*
  Iconos de simple-icons, incrustados al compilar: al navegador solo llega el
  trazo. Los tres que no están en la colección se dibujan aquí.
*/
import {
  siAstro,
  siDocker,
  siGithubactions,
  siInertia,
  siJavascript,
  siKotlin,
  siLaravel,
  siMariadb,
  siMediapipe,
  siMysql,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVitest,
  siWordpress,
} from 'simple-icons';

export const trazos: Record<string, string> = {
  astro: siAstro.path,
  docker: siDocker.path,
  'github-actions': siGithubactions.path,
  inertia: siInertia.path,
  java: siOpenjdk.path,
  javascript: siJavascript.path,
  kotlin: siKotlin.path,
  laravel: siLaravel.path,
  mariadb: siMariadb.path,
  mediapipe: siMediapipe.path,
  mysql: siMysql.path,
  php: siPhp.path,
  postgresql: siPostgresql.path,
  python: siPython.path,
  react: siReact.path,
  tailwind: siTailwindcss.path,
  typescript: siTypescript.path,
  vitest: siVitest.path,
  wordpress: siWordpress.path,
  // Píxeles que suben.
  pixijs: 'M2 14h6v6H2zM9 8h6v12H9zM16 2h6v18h-6z',
  // Barras de sonido.
  webaudio: 'M1 9h3v6H1zM6 5h3v14H6zM11 1h3v22h-3zM16 6h3v12h-3zM21 10h2v4h-2z',
  // Una ventana de navegador que se prueba sola.
  playwright: 'M1 3h22v18H1zm2 5v11h18V8zm6 2 7 3.5-7 3.5z',
};
