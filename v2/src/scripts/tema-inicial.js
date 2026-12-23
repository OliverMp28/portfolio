(function () {
  var raiz = document.documentElement;
  var guardado = null;
  try {
    guardado = localStorage.getItem('lampara');
  } catch {
    // Sin almacenamiento: manda la preferencia del sistema.
  }
  var noche = guardado
    ? guardado === 'encendida'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  raiz.dataset.tema = noche ? 'noche' : 'dia';

  // El icono de la pestaña y la barra del móvil van con la lámpara.
  function vestir() {
    var encendida = raiz.dataset.tema === 'noche';
    var icono = document.querySelector('link[rel="icon"]');
    icono.href = encendida ? icono.dataset.noche : icono.dataset.dia;
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.media = (meta.dataset.tono === 'noche') === encendida ? 'all' : 'not all';
    });
  }
  vestir();
  addEventListener('lampara', vestir);

  // Si el navegador prefiere el otro idioma, su enlace se hace notar.
  var preferido = navigator.languages
    .map(function (idioma) {
      return idioma.slice(0, 2);
    })
    .find(function (idioma) {
      return idioma === 'es' || idioma === 'en';
    });
  if ((preferido || 'en') !== raiz.lang) raiz.dataset.idiomaAjeno = '';
})();
