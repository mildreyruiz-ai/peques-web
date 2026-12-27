// Portada de Navidad: pinta las ofertas, la cuenta atrás, la nieve y las ideas de regalo.
(function () {
  if (!campanaActiva()) return; // desde el 7 de enero se ve la portada de comunión
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const WA = "34630201072";

  $("#xTitulo").innerHTML = CAMPANA.titulo;
  $("#xTexto").textContent = CAMPANA.texto;
  $("#xSello").innerHTML = `<small>${esc(CAMPANA.sello[0])}</small><b>${esc(CAMPANA.sello[1])}</b><small>${esc(CAMPANA.sello[2])}</small>`;
  if ($("#condiciones")) $("#condiciones").textContent = CAMPANA.condiciones;

  // cinta de avisos (se duplica para que el desplazamiento sea continuo)
  const cinta = $("#cinta");
  if (cinta && CAMPANA.cinta) {
    const t = CAMPANA.cinta.map((x) => `<span>${esc(x)}</span><i aria-hidden="true">✦</i>`).join("");
    cinta.innerHTML = `<div class="pista">${t}${t.replace(/<span>/g, '<span aria-hidden="true">')}</div>`;
  }

  // abrigos destacados (alternan rojo y verde)
  const enlace = (d) => d.enlace || PAGINA_REBAJAS;
  $("#destacados").innerHTML = DESTACADOS.map((d, i) => `
    <a class="abrigo ${i % 2 ? "verde" : "rojo"}" href="${enlace(d)}">
      <div class="ph"><img src="assets/img/${esc(d.img)}" alt="${esc(d.nombre)}" loading="lazy"><span class="dto">${esc(d.descuento)}</span></div>
      <h3>${esc(d.nombre)}</h3>
      ${d.precio ? `<p class="precios"><b>${esc(d.precio)}</b>${d.antes ? ` <s>${esc(d.antes)}</s>` : ""}</p>` : ""}
      <p class="talla">${d.talla ? "Talla " + esc(d.talla) + " · " : ""}Ver prenda →</p>
    </a>`).join("");
  document.querySelectorAll("[data-rebajas]").forEach((a) => a.setAttribute("href", PAGINA_REBAJAS));

  if ($("#listaOfertas")) $("#listaOfertas").innerHTML = OFERTAS.map((o) => {
    const msg = encodeURIComponent(`Hola Peque's, me interesa la oferta de Navidad "${o.titulo}" (${o.descuento}).`);
    return `<article class="oferta ${OFERTAS.indexOf(o) % 2 ? "verde" : "rojo"}">
      <a class="ph" href="tienda.html?cat=${esc(o.filtro)}#catalogo"><img src="assets/img/${esc(o.img)}" alt="${esc(o.titulo)}" loading="lazy"><span class="dto">${esc(o.descuento)}</span></a>
      <div class="cu"><h3>${esc(o.titulo)}</h3><p>${esc(o.texto)}</p>
        <div class="acc"><a class="btn btn-dark" href="tienda.html?cat=${esc(o.filtro)}#catalogo">Ver productos</a><a class="btn" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${msg}">Reservar</a></div></div>
    </article>`;
  }).join("");

  // mensaje de Reyes
  const rey = CAMPANA.reyes, xr = $("#xReyes");
  if (rey && xr && new Date() <= new Date(rey.hasta + "T23:59:59")) {
    const m = encodeURIComponent("Hola Peque's, quiero reservar un regalo de Reyes. Busco: ... Talla: ...");
    xr.innerHTML = `${esc(rey.texto)} <a target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${m}">${esc(rey.boton)} →</a>`;
    xr.hidden = false;
  }

  // cuenta atrás hasta Reyes
  const dias = Math.ceil((new Date(CAMPANA.fechaReyes + "T00:00:00") - new Date()) / 864e5);
  if (dias > 0) { $("#dias").textContent = dias; $("#diasTx").textContent = dias === 1 ? "día" : "días"; $("#cuenta").hidden = false; }
  else if (dias === 0) { $("#cuenta").innerHTML = "<b>¡Hoy</b> es el Día de Reyes!"; $("#cuenta").hidden = false; }

  // ideas de regalo (del catálogo)
  const orden = ["regalos", "bebe", "accesorios", "ceremonia"];
  const ideas = PRODUCTOS.filter((p) => orden.includes(p.categoria))
    .sort((a, b) => orden.indexOf(a.categoria) - orden.indexOf(b.categoria)).slice(0, 8);
  $("#ideas").innerHTML = ideas.map((p) => `
    <a class="card" href="tienda.html?producto=${esc(p.id)}">
      <div class="ph"><img src="assets/img/${esc(p.colores[0].img)}" alt="${esc(p.nombre)}" loading="lazy">${p.etiqueta ? `<span class="tag">${esc(p.etiqueta)}</span>` : ""}<span class="quick">Elegir color y talla</span></div>
      <div class="brand">${esc(p.marca)}</div><h4>${esc(p.nombre)}</h4>
    </a>`).join("");

  // nieve
  const cv = $("#nieve");
  if (cv && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = cv.getContext("2d");
    const tam = () => { cv.width = cv.offsetWidth * devicePixelRatio; cv.height = cv.offsetHeight * devicePixelRatio; };
    tam(); addEventListener("resize", tam);
    const n = innerWidth < 700 ? 26 : 50, ch = ["❄", "✦", "❅", "·"];
    const ps = Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), s: 9 + Math.random() * 15, v: .0006 + Math.random() * .0012, d: Math.random() * 6.28, c: ch[Math.floor(Math.random() * ch.length)], a: .35 + Math.random() * .55 }));
    const paso = () => {
      ctx.clearRect(0, 0, cv.width, cv.height); ctx.fillStyle = "#FBF3E4";
      for (const p of ps) {
        p.y += p.v; p.d += .01; p.x += Math.sin(p.d) * .0006; if (p.y > 1.05) p.y = -.05;
        ctx.globalAlpha = p.a; ctx.font = p.s * devicePixelRatio + "px serif"; ctx.fillText(p.c, p.x * cv.width, p.y * cv.height);
      }
      requestAnimationFrame(paso);
    };
    paso();
  }
})();
