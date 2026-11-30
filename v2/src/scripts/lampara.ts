const raiz = document.documentElement;
const pista = document.querySelector<HTMLElement>('[data-pista]');
const interruptores = document.querySelectorAll<HTMLButtonElement>('[data-lampara]');

function esDeNoche() {
  return raiz.dataset['tema'] === 'noche';
}

function reflejar() {
  for (const boton of interruptores) {
    boton.setAttribute('aria-pressed', String(esDeNoche()));
  }
}

function recordar(encendida: boolean) {
  try {
    localStorage.setItem('lampara', encendida ? 'encendida' : 'apagada');
  } catch {
    // Sin almacenamiento, la elección vale para esta visita.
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

for (const boton of interruptores) {
  boton.addEventListener('click', pulsar);
  boton.hidden = false;
  delete boton.dataset['espera'];
}

reflejar();
if (pista) pista.hidden = false;
