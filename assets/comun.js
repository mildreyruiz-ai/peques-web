// Cabecera, pie y detalles comunes a todas las páginas.
// Redes sociales: pon aquí la dirección cuando estén creadas (si se deja vacío, no se muestra).
const REDES = {
  instagram: "",   // ej.: "https://www.instagram.com/peques.ciudadreal/"
  facebook: ""     // ej.: "https://www.facebook.com/..."
};

(function () {
  const $ = (s) => document.querySelector(s);
  // temporada (colores, barra superior)
  if (typeof TEMAS !== "undefined" && !document.body.dataset.tema) {
    const id = temaActual();
    document.body.dataset.tema = id;
    const b = $("#barra"); if (b && !b.dataset.fija) b.textContent = TEMAS[id].barra;
  }
  // enlace de ofertas solo mientras dura la campaña
  const hayOfertas = typeof campanaActiva === "function" && campanaActiva();
  document.querySelectorAll("[data-ofertas]").forEach((el) => { if (!hayOfertas) el.remove(); });
  // contador del pedido
  try {
    const p = JSON.parse(localStorage.getItem("peques_pedido") || "[]");
    const c = $("#contador"); if (c) c.textContent = p.reduce((a, l) => a + (l.cant || 0), 0);
  } catch (e) {}
  // redes
  const r = $("#redes");
  if (r) {
    const items = [["instagram", "Instagram"], ["facebook", "Facebook"]].filter(([k]) => REDES[k]);
    r.innerHTML = items.map(([k, n]) => `<li><a href="${REDES[k]}" target="_blank" rel="noopener">${n}</a></li>`).join("");
  }
  const y = $("#anio"); if (y) y.textContent = new Date().getFullYear();
})();

// Animaciones (se cargan desde la misma carpeta que este archivo)
(function () {
  const yo = document.currentScript && document.currentScript.src;
  if (!yo) return;
  const s = document.createElement("script");
  s.src = yo.replace(/comun\.js(\?.*)?$/, "animaciones.js"); s.defer = true;
  document.body.appendChild(s);
  const l = document.createElement("script");
  l.src = yo.replace(/comun\.js(\?.*)?$/, "lupa.js"); l.defer = true;
  document.body.appendChild(l);
})();
