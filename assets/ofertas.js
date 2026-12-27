// OFERTAS DE NAVIDAD · Pantalla inicial (index.html)
// Para cambiar una oferta, edita el texto entre comillas. Para quitarla, borra su bloque { ... }.
// Pasada la fecha "hasta", index.html enseña la portada de comunión (_herramientas/portada_enero.py).
const CAMPANA = {
  activa: true,
  desde: "2026-12-01",
  hasta: "2027-01-06",               // último día de la campaña (incluido)
  fechaReyes: "2027-01-06",
  titulo: "¡Comienzan las <em>rebajas de Navidad</em>!",
  texto: "Hasta -50 % para todas las edades. Tallas únicas: ¡no te quedes sin la tuya!",
  // mensaje de Reyes: se ve hasta el día indicado (incluido)
  reyes: { hasta: "2027-01-05", texto: "Reserva hoy su regalo de Reyes por WhatsApp. El 5 de enero es el último día de tienda antes de Reyes.", boton: "Reservar su regalo" },
  sello: ["Hasta", "-50%", "rebajas"],
  cinta: ["Ropa de temporada hasta -50 %", "Vestidos de comunión en rebajas", "Envolvemos tus regalos gratis", "Compras de Navidad: cambios hasta el 15 de enero", "Hasta el 6 de enero", "Plaza Mayor, 21, Local 4, 13001 Ciudad Real", "Reserva por WhatsApp"],
  condiciones: "Rebajas de Navidad hasta el 6 de enero de 2027 o fin de existencias. Los vestidos y trajes de comunión rebajados son modelos únicos y mantienen su descuento hasta que se vendan. En la tienda de Plaza Mayor, 21, Local 4, 13001 Ciudad Real. No acumulables con otras promociones. El descuento se aplica sobre el precio marcado en tienda."
};

// Prendas destacadas en la portada (fotos de la tienda, 21/12/2026).
// "enlace" = ficha de la prenda (la crea la página de rebajas); si está vacío, lleva a rebajas.html.
// "precio", "antes" y "talla" se muestran si se rellenan.
const DESTACADOS = [
  { nombre: "Trenca de paño granate", img: "reb-trenca-granate.webp", descuento: "-50%", enlace: "rebaja/trenca-granate.html", precio: "37,95 €", antes: "75,90 €", talla: "10 años" },
  { nombre: "Abrigo borrego camel", img: "reb-abrigo-borrego-camel.webp", descuento: "-50%", enlace: "rebaja/abrigo-borrego-camel.html", precio: "28,45 €", antes: "56,90 €", talla: "12 años" },
  { nombre: "Anorak granate con flores", img: "reb-anorak-granate-flores.webp", descuento: "-50%", enlace: "rebaja/anorak-granate-flores.html", precio: "29,95 €", antes: "59,90 €", talla: "6 y 9 meses" },
  { nombre: "Conjunto de blusa y short", img: "reb-conjunto-cuadros.webp", descuento: "-50%", enlace: "rebaja/conjunto-cuadros.html", precio: "29,95 €", antes: "59,90 €", talla: "12 años" },
  { nombre: "Pantalón rojo de cuadros", img: "reb-pantalon-rojo-cuadros.webp", descuento: "-50%", enlace: "rebaja/pantalon-rojo-cuadros.html", precio: "16,95 €", antes: "33,90 €", talla: "10 años" },
  { nombre: "Anorak marino de niño", img: "reb-anorak-marino-nino.webp", descuento: "-50%", enlace: "rebaja/anorak-marino-nino.html", precio: "38,45 €", antes: "76,90 €", talla: "24 y 36 meses" }
];
const PAGINA_REBAJAS = "rebajas.html";

// Por ahora no hay más descuentos que las rebajas (Mildrey, 22/12/2026): el resto de la web es escaparate.
const OFERTAS = [];

function campanaActiva(d = new Date()) {
  if (!CAMPANA.activa) return false;
  const hoy = d.toISOString().slice(0, 10);
  return hoy >= CAMPANA.desde && hoy <= CAMPANA.hasta;
}
