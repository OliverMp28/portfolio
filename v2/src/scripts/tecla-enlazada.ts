/** Un enlace a "#tec-python" deja esa tecla pulsada. */
function pulsarEnlazada() {
  const tecla = document.getElementById(location.hash.slice(1));
  if (!(tecla instanceof HTMLInputElement) || !('tecla' in tecla.dataset)) return;
  tecla.checked = true;
  tecla.focus({ preventScroll: true });
  tecla.closest('fieldset')?.scrollIntoView();
}

addEventListener('hashchange', pulsarEnlazada);

// Un segundo clic en el mismo enlace no cambia el hash.
document.addEventListener('click', (evento) => {
  const enlace = (evento.target as Element).closest('a');
  if (enlace?.hash.startsWith('#tec-') && enlace.hash === location.hash) pulsarEnlazada();
});

pulsarEnlazada();
