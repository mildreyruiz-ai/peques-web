// Rebajas: filtros del listado y botones de cada ficha.
(function () {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

  /* ---------- listado: filtros a la izquierda ----------
     Dentro de un apartado se suman opciones (niña o niño); entre apartados se acota (niña y 8 años).
     Los números de cada opción dicen cuántas prendas quedarían con el resto de filtros puestos. */
  const lado = $("#rLado");
  if (lado) {
    const min = $("#fMin"), max = $("#fMax"), abrir = $("#fAbrir");
    const ops = [...lado.querySelectorAll("input[name]")];
    const num = (t) => { const n = parseFloat(t.replace(",", ".")); return n >= 0 ? n : null; };
    const euros = (n) => String(n).replace(".", ",") + " €";
    const cards = $$(".r-sec .r-card").map((el) => ({ el, para: el.dataset.para.split("|"), tipo: [el.dataset.tipo], talla: el.dataset.talla.split("|"), precio: parseFloat(el.dataset.precio) }));
    let rango = null; // precio escrito a mano: [mín, máx], cualquiera de los dos puede ser null

    const elegidos = (campo) => ops.filter((i) => i.name === campo && i.checked && i.value).map((i) => i.value);
    const enPrecio = (p, [a, b], hastaIncluido) => (a === null || p >= a) && (b === null || (hastaIncluido ? p <= b : p < b));
    const tramo = (v) => v.split("-").map((x) => (x === "" ? null : +x));
    const cumple = (c, campo, valores) => !valores.length || valores.some((v) => (campo === "precio" ? enPrecio(c.precio, tramo(v)) : c[campo].includes(v)));
    const pasa = (c, est, menos) => ["para", "tipo", "talla", "precio"].every((k) => k === menos || cumple(c, k, est[k])) && (menos === "precio" || !rango || enPrecio(c.precio, rango, true));
    const prendas = (n) => n + (n === 1 ? " prenda" : " prendas");

    const guardar = (est) => {
      const q = new URLSearchParams();
      ["para", "tipo", "talla", "precio"].forEach((k) => est[k].forEach((v) => q.append(k, v)));
      if (rango) q.set("rango", rango.map((x) => x ?? "").join("-"));
      try { history.replaceState(null, "", location.pathname + (q.size || [...q].length ? "?" + q : "") + location.hash); } catch (e) { /* vista previa */ }
    };
    const chip = (texto, quitar) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = texto + " ×"; b.setAttribute("aria-label", "Quitar filtro: " + texto);
      b.addEventListener("click", () => { quitar(); pintar(); ($("#rActivos button") || abrir).focus({ preventScroll: true }); });
      return b;
    };
    const quitarRango = () => { rango = null; min.value = max.value = ""; };
    const todosPrecios = () => { ops.find((i) => i.name === "precio" && !i.value).checked = true; };

    function pintar() {
      const est = {}; ["para", "tipo", "talla", "precio"].forEach((k) => (est[k] = elegidos(k)));
      let n = 0;
      cards.forEach((c) => { c.el.hidden = !pasa(c, est); if (!c.el.hidden) n++; });
      $$(".r-sec").forEach((s) => (s.hidden = !s.querySelector(".r-card:not([hidden])")));
      ops.forEach((i) => {
        const k = cards.filter((c) => pasa(c, est, i.name) && (!i.value || cumple(c, i.name, [i.value]))).length;
        const fila = i.closest("label");
        fila.querySelector("small").textContent = k;
        i.disabled = !k && !i.checked; fila.classList.toggle("nada", i.disabled);
      });
      const activos = ops.filter((i) => i.checked && i.value).map((i) => chip(i.dataset.txt, () => { i.checked = false; if (i.type === "radio") todosPrecios(); }));
      if (rango) activos.push(chip(rango[0] === null ? "Hasta " + euros(rango[1]) : rango[1] === null ? "Desde " + euros(rango[0]) : `De ${euros(rango[0])} a ${euros(rango[1])}`, quitarRango));
      const hay = activos.length;
      if (hay > 1) { const b = document.createElement("button"); b.type = "button"; b.className = "todo"; b.textContent = "Quitar todos"; b.addEventListener("click", limpiar); activos.push(b); }
      $("#rActivos").replaceChildren(...activos); $("#rActivos").hidden = !hay;
      $("#fNum").textContent = hay; $("#fNum").hidden = !hay;
      $("#rCuenta").textContent = hay ? `${n} de ${prendas(cards.length)}` : prendas(n);
      $("#fVer").textContent = "Ver " + prendas(n);
      $("#rVacio").hidden = n > 0;
      guardar(est);
    }
    function limpiar() { ops.forEach((i) => (i.checked = false)); todosPrecios(); quitarRango(); pintar(); }

    lado.addEventListener("change", (e) => {
      if (!e.target.name) return;
      if (e.target.name === "precio") quitarRango();
      pintar();
    });
    lado.addEventListener("submit", (e) => {
      e.preventDefault();
      let a = num(min.value), b = num(max.value);
      if (a !== null && b !== null && a > b) { [a, b] = [b, a]; min.value = String(a).replace(".", ","); max.value = String(b).replace(".", ","); }
      rango = a === null && b === null ? null : [a, b];
      todosPrecios(); pintar();
    });
    $$("[data-limpiar]").forEach((b) => b.addEventListener("click", limpiar));

    // En el móvil los filtros se abren a pantalla completa
    const fuera = [...document.body.children].filter((x) => !x.contains(lado) && x.tagName !== "SCRIPT");
    const panel = (on) => {
      lado.classList.toggle("abierto", on); document.documentElement.classList.toggle("sin-scroll", on);
      abrir.setAttribute("aria-expanded", on); fuera.forEach((x) => (x.inert = on));
      const res = $(".r-res"); res.inert = on;
      if (on) $("#fCerrar").focus(); else abrir.focus({ preventScroll: true });
    };
    abrir.addEventListener("click", () => panel(true));
    $("#fCerrar").addEventListener("click", () => panel(false));
    $("#fVer").addEventListener("click", () => { panel(false); $(".r-lista").scrollIntoView(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && lado.classList.contains("abierto")) panel(false); });
    matchMedia("(min-width:901px)").addEventListener("change", (e) => { if (e.matches && lado.classList.contains("abierto")) panel(false); });

    // Un enlace a un grupo (#comunion) que los filtros han ocultado: se quitan los filtros
    $$('a[href*="#"]').forEach((a) => a.addEventListener("click", () => { const s = a.hash.length > 1 && document.getElementById(a.hash.slice(1)); if (s && s.hidden) limpiar(); }));

    // Los filtros van en la dirección: se conservan al volver de una prenda y se pueden compartir
    const q = new URLSearchParams(location.search);
    ops.forEach((i) => { if (i.value && q.getAll(i.name).includes(i.value)) i.checked = true; });
    if (q.get("rango")) { const [a, b] = q.get("rango").split("-").map(num); if (a !== null || (b ?? null) !== null) { rango = [a, b ?? null]; min.value = a ?? ""; max.value = b ?? ""; } }
    pintar();
  }

  /* ---------- ficha ---------- */
  const btn = $("#rAnadir");
  if (!btn) return;
  const leer = () => { try { return JSON.parse(localStorage.getItem("peques_pedido") || "[]"); } catch (e) { return []; } };
  let base = JSON.parse(btn.dataset.linea), talla;
  const cajaTallas = $("#rTallas"), tallas = () => [...cajaTallas.querySelectorAll("button")];
  const unica = () => { const b = tallas(); return b.length === 1 ? b[0].dataset.t : null; };
  const marcar = (t) => { talla = t; tallas().forEach((b) => { const on = b.dataset.t === t; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); $("#rAviso").textContent = ""; };
  cajaTallas.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) marcar(b.dataset.t); });
  talla = unica();

  const busca = new URLSearchParams(location.search);
  const q = busca.get("editar");
  const prev = q === null ? null : leer()[+q];

  /* Mismo modelo en varios colores: la miniatura elegida cambia la foto, las tallas, el precio y los demás datos */
  const colores = $("#rDatos") ? JSON.parse($("#rDatos").textContent) : [];
  if (colores.length) {
    const foto = $("#rFoto"), minis = $$("#rColores button"), vistas = $("#rVistas");
    if (vistas) vistas.addEventListener("click", (e) => { // más fotos del color elegido
      const b = e.target.closest("button"); if (!b) return;
      const i = b.querySelector("img");
      if (i.dataset.xl) foto.dataset.xl = i.dataset.xl; else delete foto.dataset.xl;
      foto.src = i.getAttribute("src"); foto.alt = i.alt;
      vistas.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    });
    const elegir = (c) => {
      if (c.xl) foto.dataset.xl = c.xl; else delete foto.dataset.xl;
      foto.src = c.img; foto.alt = c.alt;
      if (vistas) vistas.innerHTML = c.vistas;
      $(".r-ficha .dto").textContent = c.dto;
      $(".r-ficha h1").textContent = c.nombre;
      $(".info .r-precio").outerHTML = c.precio;
      $(".info .desc").textContent = c.desc;
      $(".info dl").innerHTML = c.lista;
      cajaTallas.previousElementSibling.firstChild.nodeValue = c.quedan + " ";
      cajaTallas.innerHTML = c.tallas;
      $(".r-quedan").textContent = c.solo;
      $("#rWa").href = c.wa; $("#rCompartir").href = c.compartir; $("#rMessenger").dataset.enlace = c.enlace;
      base = c.linea; talla = unica(); $("#rAviso").textContent = "";
      minis.forEach((b) => b.setAttribute("aria-pressed", b.dataset.color === c.id));
    };
    minis.forEach((b) => b.addEventListener("click", () => {
      elegir(colores.find((c) => c.id === b.dataset.color));
      busca.set("color", b.dataset.color);
      try { history.replaceState(null, "", location.pathname + "?" + busca); } catch (e) { /* vista previa */ }
    }));
    const pedido = colores.find((c) => c.id === (prev ? prev.id : busca.get("color")));
    if (pedido) elegir(pedido);
  }

  // «Editar» desde Mi pedido llega con ?editar=<posición>
  const editando = prev && prev.id === base.id;
  if (editando) { marcar(prev.talla); $("#rNota").value = prev.nota || ""; btn.textContent = "Guardar cambios"; }

  // Las miniaturas de fotos las gestiona lupa.js (galería: cambian de sitio con la principal)

  btn.addEventListener("click", () => {
    if (!talla) { $("#rAviso").textContent = "Elige una talla para continuar."; return; }
    const pedido = leer(), linea = { ...base, talla, nota: $("#rNota").value.trim() };
    if (editando) { pedido[+q] = linea; }
    else {
      const ya = pedido.findIndex((l) => l.id === base.id && l.talla === talla);
      if (ya >= 0) pedido[ya] = linea; else pedido.push(linea);
    }
    localStorage.setItem("peques_pedido", JSON.stringify(pedido));
    if (editando) { location.href = "../tienda.html?pedido=1"; return; }
    $("#contador").textContent = pedido.reduce((a, l) => a + (l.cant || 0), 0);
    const t = $("#toast"); t.textContent = "Añadido a tu pedido"; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 2200);
  });
})();
