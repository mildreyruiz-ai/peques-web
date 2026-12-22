/* Lupa: amplía la ropa al pasar el ratón (o manteniendo el dedo pulsado en móvil). */
(function () {
  "use strict";
  const SEL = ".ph img, .r-ficha .grande img, #mFoto";
  const TILT = ".abrigo, .oferta, .r-card, .ventaja";
  const TAM = 190;                     // diámetro de la lupa en px
  const lupa = document.createElement("div");
  lupa.className = "lupa"; lupa.setAttribute("aria-hidden", "true");
  document.body.appendChild(lupa);
  let actual = null;
  const grandes = {};                  // data-xl ya cargadas: ruta -> ancho real
  function xl(img) {
    const u = img.dataset.xl; if (!u) return null;
    if (grandes[u]) return { u, w: grandes[u] };
    if (grandes[u] === undefined) {
      grandes[u] = 0;
      const i = new Image();
      i.onload = () => { grandes[u] = i.naturalWidth; };
      i.onerror = () => { grandes[u] = -1; };
      i.src = u;
    }
    return null;
  }

  // Geometría de la imagen tal y como se ve (object-fit: cover + object-position)
  function geo(img) {
    const r = img.getBoundingClientRect(), nw = img.naturalWidth, nh = img.naturalHeight;
    if (!nw || !nh || !r.width) return null;
    const cs = getComputedStyle(img), cover = cs.objectFit === "cover";
    const s = cover ? Math.max(r.width / nw, r.height / nh) : Math.min(r.width / nw, r.height / nh);
    const rw = nw * s, rh = nh * s;
    const pos = cs.objectPosition.split(" ").map((v) => v.endsWith("%") ? parseFloat(v) / 100 : (parseFloat(v) || 0) / Math.max(1, (r.width - rw) || 1));
    const ox = (r.width - rw) * (pos[0] ?? .5), oy = (r.height - rh) * (pos[1] ?? .5);
    // Aumento: el de la foto más grande disponible, entre 1,8x y 2,6x
    const g = xl(img), src = g ? g.u : (img.currentSrc || img.src);
    const z = Math.min(2.6, Math.max(1.8, (g ? g.w : nw) / rw));
    return { r, rw, rh, ox, oy, z, src };
  }

  function mostrar(img, x, y, arriba) {
    const g = geo(img); if (!g) return ocultar();
    const ix = (x - g.r.left - g.ox) / g.rw, iy = (y - g.r.top - g.oy) / g.rh;
    if (x < g.r.left || x > g.r.right || y < g.r.top || y > g.r.bottom) return ocultar();
    const bw = g.rw * g.z, bh = g.rh * g.z;
    lupa.style.backgroundImage = `url("${g.src}")`;
    lupa.style.backgroundSize = `${bw}px ${bh}px`;
    lupa.style.backgroundPosition = `${-(ix * bw - TAM / 2)}px ${-(iy * bh - TAM / 2)}px`;
    lupa.style.transform = `translate(${x - TAM / 2}px, ${y - TAM / 2 - (arriba ? TAM * .75 : 0)}px)`;
    if (actual !== img) {
      if (actual) soltar(actual);
      actual = img;
      const ph = img.closest(".ph, .grande, .foto"); if (ph) ph.classList.add("lupa-on");
      const c = img.closest(TILT); if (c) { c.classList.add("con-lupa"); c.classList.remove("inclina"); }
    }
    lupa.classList.add("on");
  }
  function soltar(img) {
    const ph = img.closest(".ph, .grande, .foto"); if (ph) ph.classList.remove("lupa-on");
    const c = img.closest(TILT); if (c) c.classList.remove("con-lupa");
  }
  function ocultar() {
    lupa.classList.remove("on");
    if (actual) { soltar(actual); actual = null; }
  }

  // Ratón (también en portátiles con pantalla táctil): según el tipo de puntero, no según el dispositivo
  {
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const img = e.target.closest && e.target.closest(SEL);
      if (img && img.complete) mostrar(img, e.clientX, e.clientY, false); else if (actual) ocultar();
    }, { passive: true });
    document.addEventListener("pointerleave", ocultar);
    window.addEventListener("scroll", ocultar, { passive: true });
  }
  {
    // Móvil: mantener pulsada la foto grande de la ficha o de la tienda y deslizar
    const TACTIL = ".r-ficha .grande img, #mFoto";
    let espera = null, activa = false;
    document.addEventListener("touchstart", (e) => {
      const img = e.target.closest && e.target.closest(TACTIL); if (!img) return;
      const t = e.touches[0];
      espera = setTimeout(() => { activa = true; mostrar(img, t.clientX, t.clientY, true); }, 280);
    }, { passive: true });
    document.addEventListener("touchmove", (e) => {
      if (activa && actual) { e.preventDefault(); const t = e.touches[0]; mostrar(actual, t.clientX, t.clientY, true); }
      else { clearTimeout(espera); }
    }, { passive: false });
    const fin = () => { clearTimeout(espera); activa = false; ocultar(); };
    document.addEventListener("touchend", fin); document.addEventListener("touchcancel", fin);
    document.addEventListener("contextmenu", (e) => { if (activa || (e.target.closest && e.target.closest(TACTIL))) e.preventDefault(); });
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".galeria .minis button, [data-galeria] .minis button");
    if (!b) return;
    const caja = b.closest(".galeria, [data-galeria]");
    const prin = caja.querySelector("#rFoto, #mFoto") || caja.querySelector(".grande img, .principal > img");
    const mini = b.querySelector("img"); if (!prin || !mini) return;
    e.preventDefault(); ocultar();
    const a = { src: prin.getAttribute("src"), alt: prin.alt, xl: prin.dataset.xl };
    prin.removeAttribute("srcset"); mini.removeAttribute("srcset");
    prin.src = mini.getAttribute("src"); prin.alt = mini.alt;
    if (mini.dataset.xl) prin.dataset.xl = mini.dataset.xl; else delete prin.dataset.xl;
    mini.src = a.src; mini.alt = a.alt;
    if (a.xl) mini.dataset.xl = a.xl; else delete mini.dataset.xl;
    prin.animate && prin.animate([{ opacity: .35 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
  });
})();
