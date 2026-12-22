/* Escribe el logo de la cabecera una vez por visita.
   Uso: justo después de la imagen del logo, <script src="assets/logo-animado.js"></script>
   y en la imagen, data-animado="assets/logos/peques-animado.svg".
   Sin JavaScript o con «reducir movimiento» se ve el logo fijo de siempre. */
(function () {
  var img = document.querySelector("header .logo img[data-animado]");
  if (!img || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try {
    if (sessionStorage.getItem("logoEscrito")) return;
    sessionStorage.setItem("logoEscrito", "1");
  } catch (e) { return; }
  img.src = img.dataset.animado;
})();
