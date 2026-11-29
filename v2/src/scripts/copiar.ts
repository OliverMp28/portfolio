const boton = document.querySelector<HTMLButtonElement>('[data-copiar]');
const aviso = document.querySelector<HTMLElement>('[data-aviso]');

// Sin API de portapapeles el botón no aparece: el correo ya está escrito al lado.
if (boton && 'clipboard' in navigator) {
  const original = boton.textContent;
  boton.hidden = false;
  boton.addEventListener('click', async () => {
    const { copiar = '', copiado = '' } = boton.dataset;
    try {
      await navigator.clipboard.writeText(copiar);
    } catch {
      return;
    }
    boton.textContent = copiado;
    if (aviso) aviso.textContent = copiado;
    setTimeout(() => {
      boton.textContent = original;
      if (aviso) aviso.textContent = '';
    }, 2500);
  });
}
