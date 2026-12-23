const raiz = document.documentElement;
const pista = document.querySelector<HTMLElement>('[data-pista]');
const interruptores = document.querySelectorAll<HTMLButtonElement>('[data-lampara]');

function esDeNoche() {
  return raiz.dataset['tema'] === 'noche';
}

function reflejar() {
  for (const boton of interruptores) {
    // El del pie ya dice en su texto lo que va a hacer.
    if (boton.dataset['lampara'] !== 'texto') {
      boton.setAttribute('aria-pressed', String(esDeNoche()));
    }
  }
  dispatchEvent(new Event('lampara'));
}

function recordar(encendida: boolean) {
  try {
    localStorage.setItem('lampara', encendida ? 'encendida' : 'apagada');
  } catch {
    // Sin almacenamiento, la elección vale para esta visita.
  }
}

function recordada() {
  try {
    return localStorage.getItem('lampara');
  } catch {
    return null;
  }
}

// La portada enseña esta función en la pantalla del portátil.
function pulsar() {
  const encendida = !esDeNoche();
  raiz.dataset['tema'] = encendida ? 'noche' : 'dia';

  reflejar();
  recordar(encendida);
  pista?.remove();
}

/** Marca en el portátil, una a una, las líneas que se acaban de ejecutar. */
function seguirCodigo() {
  const editor = document.querySelector<HTMLElement>('[data-editor]');
  editor?.removeAttribute('data-corre');
  void editor?.offsetWidth;
  editor?.setAttribute('data-corre', '');
}

/** Pone la luz que toca sin que nadie haya pulsado aquí. */
function poner(noche: boolean) {
  if (noche === esDeNoche()) return;
  raiz.dataset['tema'] = noche ? 'noche' : 'dia';
  reflejar();
}

for (const boton of interruptores) {
  boton.addEventListener('click', () => {
    pulsar();
    seguirCodigo();
  });
  boton.hidden = false;
  delete boton.dataset['espera'];
}

// Otra pestaña ha tocado la lámpara.
addEventListener('storage', ({ key, newValue }) => {
  if (key === 'lampara' && newValue) poner(newValue === 'encendida');
});

// Al volver atrás, el navegador enseña la página tal como estaba.
addEventListener('pageshow', ({ persisted }) => {
  const ultima = recordada();
  if (persisted && ultima) poner(ultima === 'encendida');
});

// Quien no la ha tocado sigue al sistema, también si cambia de noche a día.
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({ matches }) => {
  if (!recordada()) poner(matches);
});

reflejar();
// Quien ya la ha usado no necesita la pista.
if (pista && !recordada()) pista.hidden = false;
