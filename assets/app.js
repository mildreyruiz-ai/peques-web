(function () {
  const WA = "34630201072";
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const IMG = (f) => "assets/img/" + f;

  /* ---------- temporada ---------- */
  let tema = temaActual();
  function aplicarTema(id) {
    tema = id;
    const t = TEMAS[id];
    document.body.dataset.tema = id;
    $("#barra").textContent = t.barra;
    $("#heroAnte").textContent = t.antetitulo;
    $("#heroTitulo").innerHTML = t.titulo;
    $("#heroTexto").textContent = t.texto;
    $("#heroBoton").textContent = t.boton;
    $("#heroBoton").dataset.filtro = t.filtro;
    $("#sello").innerHTML = `<small>${esc(t.sello[0])}</small><b>${esc(t.sello[1])}</b><small>${esc(t.sello[2])}</small>`;
    // foto de temporada en lugar del vídeo (p. ej. Navidad)
    const v = document.querySelector(".hero video"); let f = document.querySelector(".hero .foto-tema");
    if (t.imagen) {
      if (!f) { f = document.createElement("picture"); f.className = "foto-tema"; v.after(f); }
      f.innerHTML = `<source media="(max-width: 900px)" srcset="assets/img/${t.imagenMovil || t.imagen}"><img class="poster" src="assets/img/${t.imagen}" alt="">`;
      v.pause(); v.hidden = true;
    } else { if (f) f.remove(); v.hidden = false; if (!v.getAttribute("src")) v.src = v.dataset.src; v.play && v.play().catch(() => {}); }
    iniciarParticulas(t);
  }

  /* partículas (nieve, pétalos, hojas…) */
  let anim;
  function iniciarParticulas(t) {
    const cv = $("#particulas"); if (!cv) return;
    cancelAnimationFrame(anim);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    const tam = () => { cv.width = cv.offsetWidth * devicePixelRatio; cv.height = cv.offsetHeight * devicePixelRatio; };
    tam(); addEventListener("resize", tam);
    const n = innerWidth < 700 ? Math.round(t.cantidad * .5) : t.cantidad;
    const ps = Array.from({ length: n }, () => ({
      x: Math.random(), y: Math.random(), s: 10 + Math.random() * 16, v: (.0006 + Math.random() * .0012) * t.caida,
      d: Math.random() * 6.28, c: t.particulas[Math.floor(Math.random() * t.particulas.length)], a: .45 + Math.random() * .5
    }));
    const paso = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = t.color;
      for (const p of ps) {
        p.y += p.v; p.d += .01; p.x += Math.sin(p.d) * .0006;
        if (p.y > 1.05) p.y = -.05; if (p.y < -.05) p.y = 1.05;
        ctx.globalAlpha = p.a;
        ctx.font = p.s * devicePixelRatio + "px serif";
        ctx.fillText(p.c, p.x * cv.width, p.y * cv.height);
      }
      anim = requestAnimationFrame(paso);
    };
    paso();
  }

  /* ---------- catálogo ---------- */
  let filtro = "todo";
  function pintarFiltros() {
    $("#filtros").innerHTML = CATEGORIAS.map((c) => `<button data-f="${c.id}" class="${c.id === filtro ? "on" : ""}">${esc(c.nombre)}</button>`).join("");
  }
  function pintarGrid() {
    const lista = PRODUCTOS.filter((p) => filtro === "todo" || p.categoria === filtro);
    $("#grid").innerHTML = lista.map((p) => `
      <article class="card" data-id="${p.id}" tabindex="0">
        <div class="ph"><img src="${IMG(p.colores[0].img)}" alt="${esc(p.nombre)}" loading="lazy">${p.etiqueta ? `<span class="tag">${esc(p.etiqueta)}</span>` : ""}<span class="quick">Elegir color y talla</span></div>
        <div class="brand">${esc(p.marca)}</div><h4>${esc(p.nombre)}</h4>
        <div class="dots">${p.colores.slice(0, 5).map((c) => `<i style="background:${c.hex}" title="${esc(c.nombre)}"></i>`).join("")}<span>${p.colores.length} ${p.colores.length > 1 ? "colores" : "color"}</span></div>
      </article>`).join("");
  }
  // La comunión rebajada (escrita en el HTML por generar_seo.py) sale en su categoría, antes de la colección
  function pintarRebajas() {
    let hay = false;
    document.querySelectorAll(".reb-cat").forEach((s) => { s.hidden = s.dataset.cat !== filtro; if (!s.hidden) hay = true; });
    $("#titColeccion").hidden = !hay;
  }
  function poner(f) {
    filtro = CATEGORIAS.some((c) => c.id === f) ? f : "todo"; pintarFiltros(); pintarGrid(); pintarRebajas();
  }
  // Cada categoría elegida es un paso del historial, para que «Atrás» vuelva a la anterior
  function filtrar(f) {
    const antes = filtro; poner(f);
    const u = new URL(location); u.searchParams.delete("producto"); u.searchParams.delete("pedido");
    if (filtro === "todo") u.searchParams.delete("cat"); else u.searchParams.set("cat", filtro);
    if (filtro !== antes) history.pushState({ peques: 1 }, "", u);
    marcarMenu();
  }
  addEventListener("popstate", () => {
    const c = new URLSearchParams(location.search).get("cat") || "todo";
    if (c !== filtro) poner(c);
    marcarMenu();
  });
  $("#filtros").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) filtrar(b.dataset.f); });
  document.querySelectorAll("[data-filtro]").forEach((el) => el.addEventListener("click", (e) => {
    e.preventDefault();
    filtrar(el.dataset.filtro || "todo");
    $(filtro === "todo" ? "#catalogo" : "#filtros").scrollIntoView({ behavior: "smooth" }); // con categoría, directo a las prendas
  }));
  $("#grid").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) abrirFicha(c.dataset.id); });
  $("#grid").addEventListener("keydown", (e) => { const c = e.target.closest(".card"); if (c && e.key === "Enter") abrirFicha(c.dataset.id); });

  /* ---------- ficha ---------- */
  let sel = null;
  function abrirFicha(id, editarIdx) {
    const p = PRODUCTOS.find((x) => x.id === id); if (!p) return;
    const prev = editarIdx != null ? pedido[editarIdx] : null;
    sel = { p, color: prev ? p.colores.findIndex((c) => c.nombre === prev.color) : 0, talla: prev ? prev.talla : (p.tallas.length === 1 ? p.tallas[0] : null), cant: prev ? prev.cant : 1, editar: editarIdx };
    if (sel.color < 0) sel.color = 0;
    $("#mMarca").textContent = p.marca;
    $("#mTitulo").textContent = p.nombre;
    $("#mDesc").textContent = p.descripcion;
    $("#mNota").value = prev ? prev.nota : "";
    $("#mNotaAyuda").textContent = p.personalizable ? "Escribe el nombre y la fecha que quieres en la personalización." : "Escribe aquí arreglos, fechas o cualquier detalle.";
    $("#mAnadir").textContent = prev ? "Guardar cambios" : "Añadir a mi pedido";
    $("#mAviso").textContent = "";
    pintarFicha();
    $("#capa").classList.add("on"); document.body.style.overflow = "hidden";
  }
  function pintarFicha() {
    const { p } = sel; const c = p.colores[sel.color];
    $("#mFoto").src = IMG(c.img); $("#mFoto").alt = p.nombre + " · " + c.nombre;
    // Más fotos del mismo color (conjunto, frente y espalda…): miniaturas que cambian de sitio con la principal
    $("#mMinis").innerHTML = (c.fotos || []).map((f, i) => `<button type="button" aria-label="Ver foto ${i + 2}"><img src="${IMG(f)}" alt="${esc(p.nombre)} · foto ${i + 2}"></button>`).join("");
    $("#mColorNom").textContent = c.nombre;
    $("#mColores").innerHTML = p.colores.map((x, i) => `<button data-i="${i}" class="${i === sel.color ? "on" : ""}" style="background:${x.hex}" title="${esc(x.nombre)}" aria-label="${esc(x.nombre)}"></button>`).join("");
    const agot = (p.agotadas && p.agotadas[c.nombre]) || [];
    if (agot.includes(sel.talla)) sel.talla = null;
    $("#mTallas").innerHTML = p.tallas.map((t) => `<button data-t="${t}" class="${t === sel.talla ? "on" : ""}" ${agot.includes(t) ? "disabled title='Agotada en este color'" : ""}>${esc(t)}</button>`).join("");
    $("#mCant").textContent = sel.cant;
  }
  $("#mColores").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; sel.color = +b.dataset.i; pintarFicha(); });
  $("#mTallas").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b || b.disabled) return; sel.talla = b.dataset.t; $("#mAviso").textContent = ""; pintarFicha(); });
  $("#mMenos").onclick = () => { sel.cant = Math.max(1, sel.cant - 1); pintarFicha(); };
  $("#mMas").onclick = () => { sel.cant = Math.min(10, sel.cant + 1); pintarFicha(); };
  const cerrarFicha = () => { $("#capa").classList.remove("on"); document.body.style.overflow = ""; };
  $("#mCerrar").onclick = cerrarFicha;
  $("#capa").addEventListener("click", (e) => { if (e.target.id === "capa") cerrarFicha(); });
  $("#mAnadir").onclick = () => {
    if (!sel.talla) { $("#mAviso").textContent = "Elige una talla para continuar."; return; }
    const c = sel.p.colores[sel.color];
    const linea = { id: sel.p.id, nombre: sel.p.nombre, marca: sel.p.marca, color: c.nombre, img: c.img, talla: sel.talla, cant: sel.cant, nota: $("#mNota").value.trim() };
    if (sel.editar != null) pedido[sel.editar] = linea; else pedido.push(linea);
    guardar(); cerrarFicha();
    aviso(sel.editar != null ? "Cambios guardados" : "Añadido a tu pedido ✓");
    if (sel.editar != null) abrirCajon();
  };

  /* ---------- pedido ---------- */
  let pedido = [];
  try { pedido = JSON.parse(localStorage.getItem("peques_pedido") || "[]"); } catch (e) { pedido = []; }
  const datos = JSON.parse(localStorage.getItem("peques_datos") || "{}");
  ["cNombre", "cFecha", "cNota"].forEach((k) => { $("#" + k).value = datos[k] || ""; $("#" + k).addEventListener("input", () => { datos[k] = $("#" + k).value; localStorage.setItem("peques_datos", JSON.stringify(datos)); }); });
  function guardar() { localStorage.setItem("peques_pedido", JSON.stringify(pedido)); pintarPedido(); }
  function pintarPedido() {
    const n = pedido.reduce((a, l) => a + l.cant, 0);
    $("#contador").textContent = n;
    $("#cPie").style.display = pedido.length ? "" : "none";
    $("#cLineas").innerHTML = pedido.length ? pedido.map((l, i) => `
      <div class="linea"><img src="${IMG(l.img)}" alt="">
        <div><div class="eyebrow" style="font-size:10px;color:var(--gris)">${esc(l.marca)}</div><h5>${esc(l.nombre)}</h5>
          <div class="det">Color: ${esc(l.color)} · Talla: ${esc(l.talla)} · Cantidad: ${l.cant}</div>
          ${l.nota ? `<div class="nota">📝 ${esc(l.nota)}</div>` : ""}
          <div class="acc"><button data-ed="${i}">Editar o añadir nota</button><button data-del="${i}">Quitar</button></div></div></div>`).join("")
      : `<div class="vacio"><p style="font-size:40px">🛍</p><p>Tu pedido está vacío.<br>Elige prendas en el escaparate.</p></div>`;
  }
  $("#cLineas").addEventListener("click", (e) => {
    const d = e.target.closest("[data-del]"), ed = e.target.closest("[data-ed]");
    if (d) { pedido.splice(+d.dataset.del, 1); guardar(); }
    if (ed && pedido[+ed.dataset.ed].rebaja) { location.href = pedido[+ed.dataset.ed].rebaja + "?editar=" + ed.dataset.ed; return; }
    if (ed) { cerrarCajon(); abrirFicha(pedido[+ed.dataset.ed].id, +ed.dataset.ed); }
  });
  const abrirCajon = () => { pintarPedido(); $("#cajon").classList.add("on"); };
  const cerrarCajon = () => $("#cajon").classList.remove("on");
  $("#abrirPedido").onclick = (e) => { e.preventDefault(); abrirCajon(); }; $("#cCerrar").onclick = cerrarCajon;
  $("#cEnviar").onclick = () => {
    const lin = pedido.map((l, i) => `${i + 1}. ${l.nombre} (${l.marca})\n   Color: ${l.color} · Talla: ${l.talla} · Cantidad: ${l.cant}${l.nota ? `\n   Nota: ${l.nota}` : ""}`).join("\n");
    const txt = `Hola Peque's 👋 Me gustaría reservar estas prendas:\n\n${lin}\n\n` +
      (datos.cNombre ? `Nombre: ${datos.cNombre}\n` : "") + (datos.cFecha ? `Fecha del evento: ${datos.cFecha}\n` : "") + (datos.cNota ? `Notas: ${datos.cNota}\n` : "") +
      `\n¿Me confirmáis disponibilidad y precio? Lo recojo en la tienda / Quiero que me lo enviéis a casa (tachad lo que no sea). ¡Gracias!`;
    if (typeof contarToque === "function") contarToque("pedido");
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
  };
  addEventListener("keydown", (e) => { if (e.key === "Escape") { cerrarFicha(); cerrarCajon(); } });

  function aviso(t) { const el = $("#toast"); el.textContent = t; el.classList.add("on"); clearTimeout(aviso.t); aviso.t = setTimeout(() => el.classList.remove("on"), 2200); }

  /* ---------- enlaces desde otras páginas: ?cat=, ?producto=, ?pedido ---------- */
  const q = new URLSearchParams(location.search);
  aplicarTema(tema);
  if (q.get("cat")) filtro = CATEGORIAS.some((c) => c.id === q.get("cat")) ? q.get("cat") : "todo";
  pintarFiltros(); pintarGrid(); pintarRebajas(); pintarPedido();
  // al volver con «Atrás» el navegador recupera el punto donde estabas: no hay que moverlo
  const vuelve = (performance.getEntriesByType("navigation")[0] || {}).type === "back_forward";
  if (!vuelve && (q.get("cat") || location.hash === "#catalogo")) {
    const ir = () => $(filtro === "todo" ? "#catalogo" : "#filtros").scrollIntoView();
    if (document.readyState === "complete") ir(); else addEventListener("load", ir);
  }
  if (q.get("producto")) abrirFicha(q.get("producto"));
  if (q.has("pedido")) abrirCajon();
})();
