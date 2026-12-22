// OFERTAS DE NAVIDAD · Pantalla inicial (index.html)
// Para cambiar una oferta, edita el texto entre comillas. Para quitarla, borra su bloque { ... }.
// Fuera de las fechas "desde"/"hasta", la portada lleva directamente a la tienda.
const CAMPANA = {
  activa: true,
  desde: "2026-12-01",
  hasta: "2027-01-06",               // último día de la campaña (incluido)
  fechaReyes: "2027-01-06",
  titulo: "Rebajas de <em>Navidad</em>",
  texto: "Abrigos, anoraks y ropa de invierno hasta un 50 % más barata. Para que lleguen abrigados a la cabalgata, y con el regalo envuelto gratis.",
  sello: ["Hasta", "-50%", "rebajas"],
  cinta: ["Abrigos y anoraks hasta -50 %", "Envolvemos tus regalos gratis", "Hasta el 6 de enero", "Plaza Mayor, 21, Local 4, 13001 Ciudad Real", "Reserva por WhatsApp"],
  condiciones: "Descuentos válidos hasta el 6 de enero de 2027 o fin de existencias, en la tienda de Plaza Mayor, 21, Local 4, 13001 Ciudad Real. No acumulables con otras promociones. El descuento se aplica sobre el precio marcado en tienda."
};

// Abrigos destacados en la portada (fotos de la tienda, 21/12/2026).
// "enlace" = ficha de la prenda (la crea la página de rebajas); si está vacío, lleva a rebajas.html.
// "precio", "antes" y "talla" se muestran si se rellenan.
const DESTACADOS = [
  { nombre: "Trenca de paño granate", img: "reb-trenca-granate.webp", descuento: "-50%", enlace: "rebaja/trenca-granate.html", precio: "37,95 €", antes: "75,90 €", talla: "10 años" },
  { nombre: "Abrigo borrego camel", img: "reb-abrigo-borrego-camel.webp", descuento: "-50%", enlace: "rebaja/abrigo-borrego-camel.html", precio: "28,45 €", antes: "56,90 €", talla: "12 años" },
  { nombre: "Anorak granate con flores", img: "reb-anorak-granate-flores.webp", descuento: "-50%", enlace: "rebaja/anorak-granate-flores.html", precio: "29,95 €", antes: "59,90 €", talla: "6 y 9 meses" },
  { nombre: "Plumas rosa con lazo", img: "reb-plumas-rosa-lazo.webp", descuento: "-50%", enlace: "rebaja/plumas-rosa-lazo.html", precio: "37,95 €", antes: "75,90 €", talla: "5 años" },
  { nombre: "Anorak fucsia reversible", img: "reb-anorak-fucsia-reversible.webp", descuento: "-50%", enlace: "rebaja/anorak-fucsia-reversible.html", precio: "32,95 €", antes: "65,90 €", talla: "8 años" },
  { nombre: "Anorak marino de niño", img: "reb-anorak-marino-nino.webp", descuento: "-50%", enlace: "rebaja/anorak-marino-nino.html", precio: "38,45 €", antes: "76,90 €", talla: "24 y 36 meses" }
];
const PAGINA_REBAJAS = "rebajas.html";

const OFERTAS = [
  {
    descuento: "-20%",
    titulo: "Vestidos y conjuntos de fiesta",
    texto: "Ceremonia de Eva Martínez para Nochebuena, Nochevieja y la foto de familia.",
    img: "em-rosa-tul.jpg", filtro: "ceremonia"
  },
  {
    descuento: "-15%",
    titulo: "Tocados, diademas y esparteñas",
    texto: "Los detalles que completan el look de las fiestas. Toda la colección de accesorios.",
    img: "acc-tocados.jpg", filtro: "accesorios"
  },
  {
    descuento: "-10%",
    titulo: "Bebé y cajas de bautizo",
    texto: "Primera puesta y canastillas. Un regalo de Reyes que se guarda para siempre.",
    img: "bebe-caja-bautizo.jpg", filtro: "bebe"
  },
  {
    descuento: "-10%",
    titulo: "Reserva tu comunión 2027",
    texto: "Si reservas el vestido o el traje de comunión antes de Reyes, te descontamos un 10 %.",
    img: "em-nina-largo.jpg", filtro: "comunion-nina"
  }
];

function campanaActiva(d = new Date()) {
  if (!CAMPANA.activa) return false;
  const hoy = d.toISOString().slice(0, 10);
  return hoy >= CAMPANA.desde && hoy <= CAMPANA.hasta;
}
