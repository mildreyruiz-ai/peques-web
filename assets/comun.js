// Cabecera, pie y detalles comunes a todas las páginas.
// Redes sociales: pon aquí la dirección cuando estén creadas (si se deja vacío, no se muestra).
const REDES = {
  instagram: "",   // ej.: "https://www.instagram.com/peques.ciudadreal/"
  facebook: "https://www.facebook.com/p/Moda-infantil-Peques-100063560050831/",
  tiktok: ""       // ej.: "https://www.tiktok.com/@..."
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
    const ICONOS = {
    instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
    facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
    tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
    };
    const items = [["instagram", "Instagram"], ["facebook", "Facebook"], ["tiktok", "TikTok"]].filter(([k]) => REDES[k]);
    r.innerHTML = items.map(([k, n]) => `<a class="soc" href="${REDES[k]}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false"><path fill="currentColor" d="${ICONOS[k]}"/></svg><span>${n}</span></a>`).join("");
    if (!items.length) r.remove();
  }
  const y = $("#anio"); if (y) y.textContent = new Date().getFullYear();
  // Suscripción a novedades y baja: se envían sin salir de la página
  document.querySelectorAll("#fSus, #fBaja").forEach((f) => f.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = f.querySelector(".sus-msg"), btn = f.querySelector("button"), alta = f.id === "fSus";
    const datos = { email: f.email ? f.email.value.trim() : "" };
    if (f.dataset.token) datos.t = f.dataset.token;
    if (alta) { datos.acepto = f.acepto.checked; datos.web = f.web.value; datos.origen = location.pathname; }
    f.classList.remove("ok", "mal");
    if (!datos.t && !f.email.checkValidity()) { f.classList.add("mal"); msg.textContent = "Revisa el correo: parece que no está bien escrito."; f.email.focus(); return; }
    if (alta && !datos.acepto) { f.classList.add("mal"); msg.textContent = "Para suscribirte, marca la casilla de la política de privacidad."; return; }
    btn.disabled = true; msg.textContent = "Enviando…";
    try {
      const r = await fetch(f.getAttribute("action"), { method: "POST", headers: { "content-type": "application/json", accept: "application/json" }, body: JSON.stringify(datos) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "");
      f.classList.add("ok"); f.reset();
      msg.textContent = alta ? "¡Gracias! Ya estás apuntado a las novedades y rebajas de Peque's." : "Listo: ya no recibirás más correos de novedades.";
    } catch (err) {
      f.classList.add("mal");
      msg.textContent = err.message || "No se ha podido enviar. Inténtalo de nuevo o escríbenos a info@pequesciudadreal.es.";
    } finally { btn.disabled = false; }
  }));
})();

// Menú: marca solo la página (o la categoría de la tienda) en la que estás. app.js la llama al cambiar de categoría.
function marcarMenu() {
  const nav = document.querySelector("nav.main"); if (!nav) return;
  const ruta = (u) => u.pathname.replace(/\.html$/, "").replace(/\/index$/, "/");
  const aqui = ruta(location), cat = new URLSearchParams(location.search).get("cat");
  let activo = null;
  nav.querySelectorAll("a").forEach((a) => {
    const u = new URL(a.href), c = u.searchParams.get("cat");
    const si = a.classList.contains("reb") ? aqui === ruta(u) || /\/rebaja\/[^/]+$/.test(aqui)
      : aqui === ruta(u) && (c ? c === cat : !u.hash);
    if (si) { a.setAttribute("aria-current", "page"); activo = a; } else a.removeAttribute("aria-current");
  });
  // en el móvil el menú se desliza: que se vea la página actual
  if (activo && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = activo.offsetLeft - nav.offsetLeft - (nav.clientWidth - activo.offsetWidth) / 2;
}
marcarMenu();

// «Atrás»: vuelve a la página anterior si es de esta web; si se ha entrado directamente, sigue el enlace (inicio o rebajas)
(function () {
  const b = document.getElementById("volver"); if (!b) return;
  const hayAnterior = () => {
    if (window.navigation && "canGoBack" in navigation) return navigation.canGoBack;
    if (history.length < 2) return false;
    if (history.state && history.state.peques) return true;
    try { return new URL(document.referrer).origin === location.origin; } catch (e) { return false; }
  };
  if (b.hidden) b.hidden = !hayAnterior();
  b.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || !hayAnterior()) return;
    e.preventDefault(); history.back();
  });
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

// Cuenta los toques en WhatsApp (día, tipo y página; nada personal). Ver functions/api/toque.js
function contarToque(tipo) {
  try { fetch("/api/toque", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ tipo, pagina: location.pathname }) }).catch(() => {}); } catch (e) {}
}
["click", "auxclick"].forEach((ev) => document.addEventListener(ev, (e) => {
  if (ev === "auxclick" && e.button !== 1) return;
  const a = e.target.closest && e.target.closest('a[href^="https://wa.me/"]');
  if (a) contarToque(a.id === "rCompartir" ? "compartir" : "pregunta");
}));

// Compartir por Messenger. En el móvil abre la aplicación con el enlace puesto. En el ordenador, Facebook
// solo deja rellenar el mensaje a quien tiene una aplicación registrada: copiamos el enlace y abrimos los chats.
function copiarTexto(t) {
  const c = document.createElement("textarea");
  c.value = t; c.readOnly = true; c.style.cssText = "position:fixed;top:0;opacity:0";
  document.body.appendChild(c); c.select(); c.setSelectionRange(0, t.length);
  let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
  c.remove(); return ok;
}
(() => {
  const m = document.getElementById("rMessenger"), aviso = document.getElementById("rCopiado");
  if (!m) return;
  m.addEventListener("click", (e) => {
    const enlace = m.dataset.enlace, ok = copiarTexto(enlace);
    const movil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    contarToque("messenger");
    aviso.textContent = !ok ? "Copia este enlace y pégalo en el chat: " + enlace
      : movil ? "Enlace copiado. Si Messenger no se abre, pégalo tú en el chat."
      : "Enlace copiado. Elige el chat en Messenger y pégalo con Ctrl + V (Cmd + V en Mac).";
    if (movil) { e.preventDefault(); location.href = "fb-messenger://share/?link=" + encodeURIComponent(enlace); }
  });
})();
