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
| `pnpm test`    | Playwright y axe sobre el build. Antes: `pnpm exec playwright install chromium` |

Si hay otro `pnpm preview` abierto, los tests no arrancan: se para con `pnpm exec astro preview stop`.

## Dónde está cada cosa

| Quiero cambiar                        | Está en                              |
| ------------------------------------- | ------------------------------------ |
| Datos, experiencia, estudios, jornada | `src/data/perfil.ts`                 |
| Textos de la interfaz                 | `src/i18n/es.ts` y `src/i18n/en.ts`  |
| Un proyecto                           | `src/content/proyectos/{es,en}/*.md` |
| Los primeros proyectos                | `src/data/inicios.ts`                |
| Colores                               | `src/styles/global.css`              |
| El dibujo del escritorio              | `src/componentes/escritorio/`        |
| Qué se ve en la pantalla del portátil | `src/componentes/islas/Pantalla.tsx` |

Un proyecto existe en los dos idiomas con el mismo nombre de archivo. Con `publicada: false` sale en la portada pero no tiene página propia.

## Decisiones

- **Sin adaptador de Vercel.** Es un sitio estático; las imágenes se optimizan al compilar.
- **TypeScript 6, no 7.** `@astrojs/check` solo admite la 5 y la 6.
- **CSP con hashes.** Por eso no hay atributos `style`, ni `<ClientRouter />`, ni Shiki. Las transiciones entre páginas son las nativas del navegador.
- **`src/scripts/tema-inicial.js` va en línea** para que no parpadee el tema. `astro.config.mjs` calcula su hash.
- **pnpm espera 3 días** antes de aceptar una versión nueva y no ejecuta scripts de instalación (`pnpm-workspace.yaml`).

## La letra

`src/assets/fuentes/recursive.woff2` es [Recursive](https://www.recursive.design/) (licencia OFL, junto al archivo), recortada de 305 KB a 61 KB: solo letras latinas y los ejes de peso y "casual". Se generó con fonttools:

```bash
fonttools varLib.instancer recursive-latin-full-normal.woff2 MONO=0 slnt=0 CRSV=0.5 CASL=0:1 wght=400:800 -o inst.ttf
pyftsubset inst.ttf --flavor=woff2 --output-file=recursive.woff2 \
  --layout-features='kern,liga,calt,ccmp,locl,mark,mkmk,tnum,case' \
  --unicodes='U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+2013-2014,U+2018-201A,U+201C-201E,U+2022,U+2026,U+20AC,U+2190-2193,U+2212'
```
