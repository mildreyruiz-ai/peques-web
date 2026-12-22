// Mapa de la tienda: Google Maps solo se carga cuando la persona lo pide.
(function () {
  const caja = document.getElementById("mapa"), ver = document.getElementById("mapaVer");
  if (!caja || !ver) return;
  ver.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = "https://www.google.com/maps?q=38.9854825,-3.9282843&hl=es&z=18&output=embed";
    f.title = "Mapa interactivo de Google con la tienda Peque's";
    f.allowFullscreen = true;
    f.referrerPolicy = "no-referrer-when-downgrade";
    caja.appendChild(f);
    caja.classList.add("viva");
    f.focus();
  });
})();
