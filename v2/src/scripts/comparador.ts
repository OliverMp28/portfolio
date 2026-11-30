/** Mueve el corte entre la imagen de antes y la de hoy. */
for (const comparador of document.querySelectorAll<HTMLElement>('[data-comparador]')) {
  const barra = comparador.querySelector('input');
  barra?.addEventListener('input', () => {
    comparador.style.setProperty('--corte', `${barra.value}%`);
  });
}
