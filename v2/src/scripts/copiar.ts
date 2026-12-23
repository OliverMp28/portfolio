const boton = document.querySelector<HTMLButtonElement>('[data-copiar]');
const correo = document.querySelector<HTMLElement>('[data-correo]');
const aviso = document.querySelector<HTMLElement>('[data-aviso]');
let espera = 0;

async function copiar() {
  if (!boton || !correo) return;
  clearTimeout(espera);
  let dicho = boton.dataset['copiado'] ?? '';
  try {
    await navigator.clipboard.writeText(boton.dataset['copiar'] ?? '');
    boton.dataset['hecho'] = '';
  } catch {
    // Sin permiso, se deja seleccionado para copiarlo a mano.
    getSelection()?.selectAllChildren(correo);
    dicho = boton.dataset['seleccionado'] ?? '';
  }
  if (aviso) aviso.textContent = dicho;
  espera = window.setTimeout(() => {
    delete boton.dataset['hecho'];
    if (aviso) aviso.textContent = '';
  }, 2500);
}

if (boton) {
  boton.hidden = false;
  boton.addEventListener('click', () => void copiar());
}

export {};
