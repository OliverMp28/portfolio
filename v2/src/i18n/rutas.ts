export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

export type Pagina =
  | { tipo: 'inicio' }
  | { tipo: 'cv' }
  | { tipo: 'versiones' }
  | { tipo: 'proyecto'; slug: string };

const segmentoProyectos: Record<Idioma, string> = {
  es: 'proyectos',
  en: 'projects',
};

const segmentoVersiones: Record<Idioma, string> = { es: 'v1-y-v2', en: 'v1-and-v2' };

/** URL de una página en un idioma. El español vive en la raíz. */
export function ruta(idioma: Idioma, pagina: Pagina): string {
  const base = idioma === 'es' ? '/' : `/${idioma}/`;
  switch (pagina.tipo) {
    case 'inicio':
      return base;
    case 'cv':
      return `${base}cv/`;
    case 'versiones':
      return `${base}${segmentoVersiones[idioma]}/`;
    case 'proyecto':
      return `${base}${segmentoProyectos[idioma]}/${pagina.slug}/`;
  }
}

/** Lo genera scripts/generar.mjs. */
export function pdfDelCv(idioma: Idioma): string {
  return `/cv/oliver-llauca-cv-${idioma}.pdf`;
}

export function otroIdioma(idioma: Idioma): Idioma {
  return idioma === 'es' ? 'en' : 'es';
}
