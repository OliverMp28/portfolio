# Portfolio, versión 2

Mi escritorio: una lámpara de luna que cambia entre día y noche, y un portátil que enseña el proyecto que se está leyendo.

Astro 7 estático, React solo en la pantalla del portátil (y solo en escritorio), TypeScript, Tailwind CSS 4 y pnpm. En español en `/` y en inglés en `/en/`.

## Empezar

Hace falta Node 22.23.4 o superior (la recomendada es la 24) y pnpm 12. La versión exacta está en `packageManager`, dentro de `package.json`; fuera de este proyecto, pnpm se actualiza con `pnpm self-update`.

```bash
pnpm install
pnpm dev
```

| Orden          | Qué hace                                                                        |
| -------------- | ------------------------------------------------------------------------------- |
| `pnpm build`   | Genera el sitio en `dist/`                                                      |
| `pnpm preview` | Sirve el build. La CSP solo actúa aquí, no en `dev`                             |
| `pnpm check`   | Tipos                                                                           |
| `pnpm lint`    | ESLint y Prettier                                                               |
| `pnpm generar` | Los PDF del CV, las imágenes para redes y el icono de iOS, en `public/`         |
| `pnpm test`    | Playwright y axe sobre el build. Antes: `pnpm exec playwright install chromium` |

Si hay otro `pnpm preview` abierto, los tests no arrancan: se para con `pnpm exec astro preview stop`.

## Dónde está cada cosa

| Quiero cambiar                        | Está en                                                                  |
| ------------------------------------- | ------------------------------------------------------------------------ |
| Datos, experiencia, estudios, jornada | `src/data/perfil.ts`                                                     |
| Textos de la interfaz                 | `src/i18n/es.ts` y `src/i18n/en.ts`                                      |
| Un proyecto                           | `src/content/proyectos/{es,en}/*.md`                                     |
| El CV                                 | `src/data/perfil.ts` y luego `pnpm generar`                              |
| Los primeros proyectos                | `src/data/inicios.ts`                                                    |
| El teclado de tecnologías             | `src/data/tecnologias.ts` y `src/data/pruebas.json` (enlaces por commit) |
| Las frases del buscador               | `frases`, en `portal-inmobiliario.md`                                    |
| Colores                               | `src/styles/global.css`                                                  |
| El dibujo del escritorio              | `src/componentes/escritorio/`                                            |
| Qué se ve en la pantalla del portátil | `src/componentes/islas/Pantalla.tsx`                                     |

Un proyecto existe en los dos idiomas con el mismo nombre de archivo. Con `publicada: false` sale en la portada pero no tiene página propia.

## Decisiones

- **Sin adaptador de Vercel.** Es un sitio estático; las imágenes se optimizan al compilar.
- **TypeScript 6, no 7.** `@astrojs/check` solo admite la 5 y la 6.
- **CSP con hashes.** Por eso no hay atributos `style`, ni `<ClientRouter />`, ni Shiki. Las transiciones entre páginas son las nativas del navegador.
- **`src/scripts/tema-inicial.js` va en línea** para que no parpadee el tema. `astro.config.mjs` calcula su hash.
- **pnpm espera 3 días** antes de aceptar una versión nueva y no ejecuta scripts de instalación (`pnpm-workspace.yaml`).

## Detalles de uso

Cosas que no se ven en una captura. Casi todas tienen su prueba en `tests/detalles.spec.ts`.

| Detalle                                                                                    | Está en                   |
| ------------------------------------------------------------------------------------------ | ------------------------- |
| Cambiar de idioma no pierde el sitio, tampoco en las fichas, donde los títulos son otros   | `scripts/lectura.ts`      |
| Si el navegador prefiere el otro idioma, su enlace se hace notar                           | `scripts/tema-inicial.js` |
| La lámpara cambia en todas las pestañas, y al volver atrás la página no se queda desfasada | `scripts/lampara.ts`      |
| Quien no toca la lámpara sigue al sistema, y la pista solo sale a quien no la ha usado     | `scripts/lampara.ts`      |
| Al pulsarla, el portátil recorre las líneas que se acaban de ejecutar                      | `islas/Pantalla.css`      |
| Se enciende también el icono de la pestaña y la barra del navegador en el móvil            | `scripts/tema-inicial.js` |
| Nombrar un proyecto en la presentación lo enseña en el portátil                            | `islas/Pantalla.tsx`      |
| La captura de un proyecto viaja hasta su ficha                                             | `scripts/captura.ts`      |
| La pantalla del teclado se queda a la vista mientras se prueban teclas                     | `Teclado.astro`           |
| Copiar el correo no cambia el tamaño del botón; si no se puede, lo deja seleccionado       | `scripts/copiar.ts`       |
| La hora de Almería solo sale a quien está en otro huso                                     | `scripts/hora.ts`         |
| Los enlaces dicen a qué web llevan, y el del CV lo que pesa                                | `vistas/`                 |
| Los comparadores dicen en voz alta lo que se ve, no un número                              | `scripts/comparador.ts`   |
| Al imprimir solo queda lo que se lee, con las direcciones escritas                         | `styles/global.css`       |

El desplazamiento es suave dentro de la página, pero directo al llegar desde otra: animado se cortaba a mitad de camino.

## La versión de 2025

`public/v1/` es el build congelado de `../v1`, con la ruta `/v1/`. No se edita a mano. Respecto al original cambia solo esto:

- aviso de versión archivada y `noindex`;
- el botón del CV descarga el actual;
- la fecha de salida y la duración en Creative Quality, que estaban mal, y sin su base de datos;
- sin los enlaces de descarga de programas, y el de Daino va al código actual;
- dos imágenes que no existían y solo las que se usan.

## Publicar en Vercel

Root Directory `v2` y framework Astro. Cada push a `v2` crea una vista previa y cada push a `main` publica.

- **pnpm:** `vercel.json` instala y compila con `corepack pnpm`. La variable `ENABLE_EXPERIMENTAL_COREPACK` no sirve aquí, porque busca `packageManager` en la raíz del repositorio.
- **`/V1`:** es una reescritura y no una redirección. Vercel no distingue mayúsculas en las redirecciones y también saltaría en `/v1/`.

## Las piezas interactivas

| Pieza                      | Cómo está hecha                                                                   |
| -------------------------- | --------------------------------------------------------------------------------- |
| Teclado, frases del portal | Radios nativos y `:has()`. Sin JavaScript                                         |
| Balda de los inicios       | `input type="range"` y unas líneas de TypeScript                                  |
| La cara de Vout            | Isla de React, se carga al verse                                                  |
| El pulso de Daino          | Web Audio y TypeScript                                                            |
| La 404                     | Isla de React; el motor, sin DOM, en `src/juego/motor.ts`                         |
| v1 contra v2               | Fotogramas reales en `src/assets/versiones/` y medidas en `src/data/medidas.json` |

El teclado solo enseña proyectos propios, nunca el trabajo en empresas. Los enlaces de `pruebas.json` van a un commit concreto, así que no se rompen si el archivo cambia.

Los iconos son de [simple-icons](https://simpleicons.org) (CC0; el de PHP es CC BY-SA 4.0, el de JavaScript MIT y el de OpenJDK BSD). Los de PixiJS, Web Audio y Playwright están dibujados aquí.

## La letra

`src/assets/fuentes/recursive.woff2` es [Recursive](https://www.recursive.design/) (licencia OFL, junto al archivo), recortada de 305 KB a 61 KB: solo letras latinas y los ejes de peso y "casual". Se generó con fonttools:

```bash
fonttools varLib.instancer recursive-latin-full-normal.woff2 MONO=0 slnt=0 CRSV=0.5 CASL=0:1 wght=400:800 -o inst.ttf
pyftsubset inst.ttf --flavor=woff2 --output-file=recursive.woff2 \
  --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,case' \
  --unicodes='U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+20AC,U+2190-2193,U+2212'
```
