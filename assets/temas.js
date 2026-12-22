// Temas de temporada. Se eligen solos según la fecha.
// Para ver otro tema: añade ?tema=navidad (o invierno, primavera, verano, otono) a la dirección.
const TEMAS = {
  navidad: {
    nombre: "Navidad", desde: "12-01", hasta: "01-06",
    barra: "🎄 Rebajas de Navidad hasta -50 % · Envolvemos tus regalos gratis · Plaza Mayor, 21, Local 4, 13001 Ciudad Real",
    antetitulo: "Navidad en Peque's",
    titulo: "Abrigados<br><em>para las fiestas</em>",
    texto: "Rebajas de hasta el 50 % en ropa de temporada y vestidos de comunión, ropa para las cenas de Navidad y detalles para Reyes. De 0 a 16 años.",
    boton: "Ver ideas de regalo", filtro: "regalos",
    sello: ["Rebajas", "-50%", "hasta Reyes"],
    imagen: "navidad-ninos-abrigos-md.webp", imagenMovil: "navidad-ninos-abrigos-movil.webp",
    particulas: ["❄", "✦", "❅"], color: "rgba(255,255,255,.9)", cantidad: 46, caida: 1
  },
  invierno: {
    nombre: "Invierno", desde: "01-07", hasta: "02-28",
    barra: "Rebajas de invierno · Ya está aquí la comunión 2027: ven a verla",
    antetitulo: "Invierno · Comunión 2027",
    titulo: "Empieza a soñar<br><em>su gran día</em>",
    texto: "Ya han llegado las colecciones de comunión. Ven a verlas cuando quieras y te ayudamos a elegir su talla.",
    boton: "Ver comunión 2027", filtro: "comunion-nina",
    sello: ["Comunión", "2027", "ya en tienda"],
    particulas: ["❄", "·"], color: "rgba(255,255,255,.75)", cantidad: 26, caida: .6
  },
  primavera: {
    nombre: "Primavera · Comuniones", desde: "03-01", hasta: "05-31",
    barra: "Temporada de comuniones · Ajustes a medida · Te asesoramos por WhatsApp",
    antetitulo: "Colección Comunión 2027",
    titulo: "Vestimos sus<br><em>grandes momentos</em>",
    texto: "Comunión, ceremonia y moda infantil de 0 a 16 años, elegida con mimo en el corazón de Ciudad Real.",
    boton: "Ver colección", filtro: "comunion-nina",
    sello: ["Tu tienda en la", "Plaza Mayor", "Ciudad Real"],
    particulas: ["✿", "❀", "•"], color: "rgba(242,212,207,.95)", cantidad: 30, caida: .7
  },
  verano: {
    nombre: "Verano", desde: "06-01", hasta: "08-31",
    barra: "☀ Ceremonias de verano · Lino, algodón y colores frescos",
    antetitulo: "Verano en Peque's",
    titulo: "Bodas, bautizos<br><em>y tardes de verano</em>",
    texto: "Lino, batista y colores frescos para las celebraciones de verano.",
    boton: "Ver ceremonia", filtro: "ceremonia",
    sello: ["Ceremonia", "de verano", "0 a 16 años"],
    particulas: ["✦", "·"], color: "rgba(243,190,74,.9)", cantidad: 22, caida: -.3
  },
  otono: {
    nombre: "Otoño", desde: "09-01", hasta: "11-30",
    barra: "🍂 Vuelta al cole · Novedades de otoño · Primeras novedades de comunión 2027",
    antetitulo: "Otoño en Peque's",
    titulo: "Tonos cálidos<br><em>para la nueva estación</em>",
    texto: "Lo nuevo de otoño para el día a día y las primeras ceremonias de la temporada.",
    boton: "Ver novedades", filtro: "todo",
    sello: ["Nueva", "temporada", "otoño"],
    particulas: ["🍂", "🍁"], color: "#c96a2b", cantidad: 18, caida: .8
  }
};

function temaPorFecha(d = new Date()) {
  const md = String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  for (const [id, t] of Object.entries(TEMAS)) {
    if (t.desde <= t.hasta ? (md >= t.desde && md <= t.hasta) : (md >= t.desde || md <= t.hasta)) return id;
  }
  return "primavera";
}

function temaActual() {
  const q = new URLSearchParams(location.search).get("tema");
  if (q && TEMAS[q]) return q;
  return temaPorFecha();
}
