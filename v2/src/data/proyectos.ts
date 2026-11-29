import { getCollection, type CollectionEntry } from 'astro:content';
import type { Idioma } from '@/i18n/rutas';

export type Proyecto = CollectionEntry<'proyectos'> & { slug: string };

/** Proyectos de un idioma, en orden. El id de cada entrada es "es/vout". */
export async function proyectosDe(idioma: Idioma): Promise<Proyecto[]> {
  const entradas = await getCollection('proyectos', ({ id }) =>
    id.startsWith(`${idioma}/`),
  );
  return entradas
    .map((entrada) => ({ ...entrada, slug: entrada.id.slice(idioma.length + 1) }))
    .sort((a, b) => a.data.orden - b.data.orden);
}

export function tieneFicha(proyecto: Proyecto): boolean {
  return proyecto.data.tipo === 'ficha' && proyecto.data.publicada;
}
