export interface Trozo {
  texto: string;
  clase?: 'clave' | 'cadena' | 'nota';
}

const sintaxis =
  /(\/\/[^\n]*)|('[^']*')|\b(function|const|for|of|if|try|catch|return)\b/g;

/** Colorea lo justo para que el código se lea como código. */
export function colorear(codigo: string): Trozo[] {
  const trozos: Trozo[] = [];
  let hasta = 0;
  for (const m of codigo.matchAll(sintaxis)) {
    trozos.push({ texto: codigo.slice(hasta, m.index) });
    trozos.push({ texto: m[0], clase: m[1] ? 'nota' : m[2] ? 'cadena' : 'clave' });
    hasta = m.index + m[0].length;
  }
  trozos.push({ texto: codigo.slice(hasta) });
  return trozos.filter(({ texto }) => texto !== '');
}
