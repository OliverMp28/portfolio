(function () {
  var guardado = null;
  try {
    guardado = localStorage.getItem('lampara');
  } catch {
    // Sin almacenamiento: manda la preferencia del sistema.
  }
  var noche = guardado
    ? guardado === 'encendida'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.tema = noche ? 'noche' : 'dia';
})();
