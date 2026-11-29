export const idiomas = ['es', 'en'] as const;
export type Idioma = (typeof idiomas)[number];

export type Pagina = { tipo: 'inicio' } | { tipo: 'proyecto'; slug: string };

const segmentoProyectos: Record<Idioma, string> = {
  es: 'proyectos',
  en: 'projects',
};

/** URL de una página en un idioma. El español vive en la raíz. */
export function ruta(idioma: Idioma, pagina: Pagina): string {
  const base = idioma === 'es' ? '/' : `/${idioma}/`;
  switch (pagina.tipo) {
    case 'inicio':
      return base;
    case 'proyecto':
      return `${base}${segmentoProyectos[idioma]}/${pagina.slug}/`;
  }
}

export function otroIdioma(idioma: Idioma): Idioma {
  return idioma === 'es' ? 'en' : 'es';
}
