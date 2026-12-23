/** Mueve el corte entre la imagen de antes y la de hoy. */
for (const comparador of document.querySelectorAll<HTMLElement>('[data-comparador]')) {
  const barra = comparador.querySelector('input');
  if (!barra) continue;

  const mover = () => {
    const corte = Number(barra.value);
    comparador.style.setProperty('--corte', `${corte}%`);
    // Un rótulo no se queda sobre la imagen que no es la suya.
    comparador.toggleAttribute('data-sin-antes', corte < 22);
    comparador.toggleAttribute('data-sin-hoy', corte > 78);
    // En voz: "2023: 30 %. Hoy: 70 %", y no un número suelto.
    barra.setAttribute(
      'aria-valuetext',
      (barra.dataset['seVe'] ?? '')
        .replace('{antes}', String(corte))
        .replace('{hoy}', String(100 - corte)),
    );
  };
  barra.addEventListener('input', mover);
  mover();
}
