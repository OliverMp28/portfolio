import { en } from './en';
import { es, type Textos } from './es';
import type { Idioma } from './rutas';

const textos: Record<Idioma, Textos> = { es, en };

export function usarTextos(idioma: Idioma): Textos {
  return textos[idioma];
}
