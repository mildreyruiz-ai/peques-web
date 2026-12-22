// Rebajas: filtros del listado y botones de cada ficha.
(function () {
  const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];

  /* ---------- listado ---------- */
  const sel = $("#fTalla");
  if (sel) {
    let cat = "";
    const pintar = () => {
      let n = 0;
      $$(".r-sec").forEach((s) => {
        let v = 0;
        s.querySelectorAll(".r-card").forEach((c) => {
          const ok = (!cat || c.dataset.cat === cat) && (!sel.value || c.dataset.tallas.split("|").includes(sel.value));
          c.hidden = !ok; if (ok) v++;
        });
        s.hidden = !v; n += v;
      });
      $$(".r-filtros [data-cat]").forEach((b) => { const on = b.dataset.cat === cat; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
      $("#rCuenta").textContent = n + (n === 1 ? " prenda" : " prendas");
      $("#rVacio").hidden = n > 0;
    };
    $$(".r-filtros [data-cat]").forEach((b) => b.addEventListener("click", () => { cat = b.dataset.cat; pintar(); }));
    sel.addEventListener("change", pintar);
    $("#rTodo").addEventListener("click", () => { cat = ""; sel.value = ""; pintar(); });
    pintar();
  }

  /* ---------- ficha ---------- */
  const btn = $("#rAnadir");
  if (!btn) return;
  const leer = () => { try { return JSON.parse(localStorage.getItem("peques_pedido") || "[]"); } catch (e) { return []; } };
  const base = JSON.parse(btn.dataset.linea);
  const tallas = $$("#rTallas button");
  let talla = tallas.length === 1 ? tallas[0].dataset.t : null;
  const marcar = (t) => { talla = t; tallas.forEach((b) => { const on = b.dataset.t === t; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); }); $("#rAviso").textContent = ""; };
  tallas.forEach((b) => b.addEventListener("click", () => marcar(b.dataset.t)));

  // «Editar» desde Mi pedido llega con ?editar=<posición>
  const q = new URLSearchParams(location.search).get("editar");
  const prev = q === null ? null : leer()[+q];
  const editando = prev && prev.id === base.id;
  if (editando) { marcar(prev.talla); $("#rNota").value = prev.nota || ""; btn.textContent = "Guardar cambios"; }

  $$(".minis button").forEach((b) => b.addEventListener("click", () => {
    $("#rFoto").src = b.dataset.f;
    $$(".minis button").forEach((x) => x.classList.toggle("on", x === b));
  }));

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
