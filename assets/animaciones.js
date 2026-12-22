// Animaciones de la web de Peque's.
// Todo se desactiva si el usuario pide "reducir movimiento" en su sistema.
(function () {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  const body = document.body;
  const fino = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const festivo = body.dataset.tema && body.dataset.tema !== "atelier";
  const info = body.dataset.tema === "atelier";

  /* ---------- barra de progreso de lectura y cabecera compacta (siempre) ---------- */
  const barra = document.createElement("div");
  barra.className = "progreso"; barra.setAttribute("aria-hidden", "true");
  body.appendChild(barra);
  const header = document.querySelector("header");
  let pend = false;
  function alDesplazar() {
    pend = false;
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (header) header.classList.toggle("compacta", y > 60);
    if (!reducido && parallax.length) for (const p of parallax) {
      const r = p.el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) p.el.style.transform = `translate3d(0,${(-r.top * p.v).toFixed(1)}px,0) scale(${p.s})`;
    }
  }
  addEventListener("scroll", () => { if (!pend) { pend = true; requestAnimationFrame(alDesplazar); } }, { passive: true });

  /* ---------- parallax suave en las fotos grandes ---------- */
  const parallax = reducido ? [] : [
    ...[...document.querySelectorAll(".fx-hero picture img, .hero .foto-tema img, .hero video")].map((el) => ({ el, v: .18, s: 1.12 })),
    ...[...document.querySelectorAll(".comu .img img, .visit .img img")].map((el) => ({ el, v: .06, s: 1.08 }))
  ];
  alDesplazar();

  if (reducido) { root.classList.add("sin-movimiento"); return; }
  root.classList.add("anim");

  /* ---------- entrada del hero ---------- */
  const heroTx = document.querySelector(".fx-hero .tx, .hero .in, .r-hero .tx, .doc, .e404");
  if (heroTx) {
    [...heroTx.children].forEach((el, i) => { el.classList.add("entra"); el.style.animationDelay = (.12 + i * .11) + "s"; });
  }
  document.querySelectorAll(".sello").forEach((s) => s.classList.add("sello-anim"));

  /* ---------- contadores: -50 %, días para Reyes ---------- */
  function contar(el, hasta, pre, suf, dur) {
    const t0 = performance.now();
    const paso = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + Math.round(hasta * e) + suf;
      if (k < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
  setTimeout(() => {
    document.querySelectorAll(".sello b").forEach((b) => {
      const m = b.textContent.trim().match(/^(-?)(\d+)(%?)$/);
      if (m) contar(b, +m[2], m[1], m[3], 1100);
    });
    const d = document.getElementById("dias");
    if (d && +d.textContent > 0) contar(d, +d.textContent, "", "", 900);
  }, 450);

  /* ---------- aparición al hacer scroll (con escalonado) ---------- */
  const SEL = info
    ? ".doc h2, .doc table, .doc .caja"
    : [".sec-h", ".age", ".card", ".oferta", ".abrigo", ".ventaja", ".r-card", ".comu", ".visit", ".bebe-row > *",
       ".edit .imgs img", ".serv", ".banner", ".brands span", ".tienda-aviso", ".entrar", ".ver-todo", ".r-sec > *:not(.r-grid)",
       ".r-filtros", "footer .cols > div", ".r-ficha > *", ".ficha > *"].join(",");
  const io = new IntersectionObserver((ents) => {
    for (const e of ents) if (e.isIntersecting) {
      const el = e.target; el.classList.add("visto"); io.unobserve(el);
      // al terminar, se quitan las clases para que los efectos al pasar el ratón funcionen normal
      const ms = 850 + (parseFloat(el.style.transitionDelay) || 0);
      setTimeout(() => { el.classList.remove("revela", "visto"); el.classList.add("listo"); el.style.transitionDelay = ""; }, ms);
    }
  }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
  function preparar(scope) {
    (scope || document).querySelectorAll(SEL).forEach((el) => {
      if (el.classList.contains("revela") || el.classList.contains("listo")) return;
      el.classList.add("revela");
      const hermanos = el.parentElement ? [...el.parentElement.children].filter((x) => x.matches(SEL)) : [el];
      const i = Math.max(0, hermanos.indexOf(el));
      el.style.transitionDelay = Math.min(i, 8) * 70 + "ms";
      io.observe(el);
    });
  }
  preparar();
  // contenido que se pinta después (escaparate filtrado, ofertas, rebajas…)
  new MutationObserver((ms) => {
    for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1) {
      preparar(n.parentElement || n);
    }
  }).observe(body, { childList: true, subtree: true });

  /* ---------- inclinación 3D de tarjetas al pasar el ratón ---------- */
  if (fino && !info) {
    const TILT = ".abrigo, .oferta, .r-card, .ventaja";
    body.addEventListener("pointermove", (e) => {
      const c = e.target.closest && e.target.closest(TILT); if (!c) return;
      if (c.classList.contains("con-lupa")) return;   // con la lupa, la tarjeta se queda quieta
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.setProperty("--rx", (-y * 7).toFixed(2) + "deg"); c.style.setProperty("--ry", (x * 9).toFixed(2) + "deg");
      c.style.setProperty("--mx", (x + .5) * 100 + "%"); c.style.setProperty("--my", (y + .5) * 100 + "%");
      c.classList.add("inclina");
    });
    body.addEventListener("pointerout", (e) => {
      const c = e.target.closest && e.target.closest(TILT);
      if (c && !c.contains(e.relatedTarget)) { c.classList.remove("inclina"); c.style.removeProperty("--rx"); c.style.removeProperty("--ry"); }
    });
  }

  /* ---------- botón "Mi pedido": salta al añadir ---------- */
  const cont = document.getElementById("contador");
  if (cont) new MutationObserver(() => {
    const b = cont.closest(".pedido-btn"); if (!b) return;
    b.classList.remove("salta"); void b.offsetWidth; b.classList.add("salta");
  }).observe(cont, { childList: true, characterData: true, subtree: true });

  /* ---------- destellos que siguen al ratón en el hero (solo temporada festiva) ---------- */
  const hero = document.querySelector(".fx-hero, .hero, .r-hero");
  if (hero && fino && festivo && body.dataset.tema === "navidad") {
    let ult = 0;
    hero.addEventListener("pointermove", (e) => {
      const t = performance.now(); if (t - ult < 45) return; ult = t;
      const r = hero.getBoundingClientRect(), s = document.createElement("span");
      s.className = "destello"; s.textContent = Math.random() < .5 ? "✦" : "❄";
      s.style.left = e.clientX - r.left + "px"; s.style.top = e.clientY - r.top + "px";
      s.style.setProperty("--dx", (Math.random() * 40 - 20).toFixed(0) + "px");
      hero.appendChild(s); setTimeout(() => s.remove(), 900);
    });
  }

  /* ---------- WhatsApp: pequeño saludo de vez en cuando ---------- */
  const wa = document.querySelector(".wa");
  if (wa) setInterval(() => { if (document.hidden) return; wa.classList.remove("hola"); void wa.offsetWidth; wa.classList.add("hola"); }, 9000);
})();
