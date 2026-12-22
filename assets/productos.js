// Catálogo de muestra. Cada color apunta a su foto (img).
// Si un color tiene más fotos (conjunto, frente y espalda…), ponlas en fotos: ["otra.jpg", …]
// y saldrán en miniatura junto a la principal.
// Para añadir un producto: copia un bloque, cambia los datos y las fotos.
const TALLAS_COMUNION_NINO = ["7", "8", "9", "10", "11", "12", "14"];
const TALLAS_NINA = ["2", "3", "4", "5", "6", "8", "10", "12"];
const TALLAS_NINO = ["2", "3", "4", "5", "6", "8", "10"];
const TALLAS_CALZADO = ["24", "25", "26", "27", "28", "29", "30", "31", "32", "33", "34"];

const PRODUCTOS = [
  {
    id: "almirante-club-cadete", nombre: "Almirante de comunión", marca: "Club Cadete",
    categoria: "comunion-nino", etiqueta: "Comunión 2027",
    descripcion: "Chaqueta almirante con botonadura dorada y galón en la manga. Incluye pantalón y camisa a juego.",
    colores: [
      { nombre: "Azul", hex: "#5B7FB4", img: "cc-azul.jpg" },
      { nombre: "Celeste", hex: "#A9C2DC", img: "cc-celeste.jpg" },
      { nombre: "Blanco", hex: "#F4F4F2", img: "cc-blanco.jpg" },
      { nombre: "Marfil", hex: "#EDE6D6", img: "cc-marfil.jpg" }
    ],
    tallas: TALLAS_COMUNION_NINO, agotadas: { "Blanco": ["14"] }
  },
  {
    id: "marinero-club-cadete", nombre: "Marinero de comunión", marca: "Club Cadete",
    categoria: "comunion-nino",
    descripcion: "Marinero clásico con cuello y pañuelo, en lino de algodón.",
    colores: [
      { nombre: "Celeste", hex: "#BFD8DF", img: "cc-marinero2.jpg" },
      { nombre: "Marfil", hex: "#EDE6D6", img: "cc-marinero.jpg" },
      { nombre: "Crudo y celeste", hex: "#D9D2C2", img: "cc-retrato.jpg" }
    ],
    tallas: TALLAS_COMUNION_NINO
  },
  {
    id: "azor-novadrina", nombre: "Almirante Azor", marca: "Novadrina",
    categoria: "comunion-nino", etiqueta: "Nuevo",
    descripcion: "Almirante blanco con cordón y detalles en verde agua. Corte actual y tejido con caída.",
    colores: [
      { nombre: "Blanco", hex: "#F6F6F4", img: "nv-azor.jpg", fotos: ["nv-azor-retrato.jpg"] }
    ],
    tallas: TALLAS_COMUNION_NINO
  },
  {
    id: "marinero-novadrina", nombre: "Marinero Island", marca: "Novadrina",
    categoria: "comunion-nino",
    descripcion: "Marinero con cuello en contraste. Ideal para comuniones de primavera.",
    colores: [
      { nombre: "Aguamarina", hex: "#9ED3D0", img: "nv-aqua.jpg" },
      { nombre: "Celeste y marino", hex: "#B8D2E0", img: "nv-island.jpg" }
    ],
    tallas: TALLAS_COMUNION_NINO
  },
  {
    id: "americana-novadrina", nombre: "Traje de americana", marca: "Novadrina",
    categoria: "comunion-nino", etiqueta: "Exclusivo",
    descripcion: "Americana con corbata y pantalón. Cuatro modelos: Cannes, Génova, Jónico y Lille.",
    colores: [
      { nombre: "Cannes · verde agua", hex: "#BFDCD2", img: "nv-cannes.jpg" },
      { nombre: "Génova · azul marino", hex: "#23345A", img: "nv-genova.jpg" },
      { nombre: "Jónico · chaleco", hex: "#2B3550", img: "nv-jonico.jpg" },
      { nombre: "Lille · marino", hex: "#1E2C4F", img: "nv-lille.jpg" }
    ],
    tallas: TALLAS_COMUNION_NINO
  },
  {
    id: "vestido-fajin-eva", nombre: "Vestido de ceremonia con fajín", marca: "Eva Martínez",
    categoria: "ceremonia", etiqueta: "Más pedido",
    descripcion: "Vestido de batista con volantes, manga corta y fajín en contraste. Hecho a mano.",
    colores: [
      { nombre: "Rosa empolvado", hex: "#E3A6A1", img: "em-rosa-tul.jpg" },
      { nombre: "Salvia", hex: "#9FB295", img: "em-salvia.jpg" },
      { nombre: "Marfil con rosa", hex: "#EFE3D6", img: "em-marfil.jpg" }
    ],
    tallas: TALLAS_NINA, agotadas: { "Salvia": ["12"] }
  },
  {
    id: "vestido-comunion-largo", nombre: "Vestido de comunión largo", marca: "Eva Martínez",
    categoria: "comunion-nina", etiqueta: "Comunión 2027",
    descripcion: "Vestido largo en blanco roto con fajín rosa y bordado en el canesú.",
    colores: [
      { nombre: "Blanco roto", hex: "#F7F3EA", img: "em-nina-largo.jpg", fotos: ["em-trio-flores.jpg"] }
    ],
    tallas: ["7", "8", "9", "10", "11", "12"]
  },
  {
    id: "conjunto-tirantes-eva", nombre: "Conjunto de pantalón con tirantes", marca: "Eva Martínez",
    categoria: "ceremonia",
    descripcion: "Camisa de cuello mao y pantalón corto con tirantes. Combina con los vestidos de la colección.",
    colores: [
      { nombre: "Oliva", hex: "#7C7A55", img: "em-nino-tirantes.jpg" },
      { nombre: "Blanco", hex: "#F5F3EE", img: "em-nino-blanco.jpg" },
      { nombre: "Salvia (hermanos)", hex: "#A8B59C", img: "em-salvia-manos.jpg" }
    ],
    tallas: TALLAS_NINO
  },
  {
    id: "diadema-eva", nombre: "Diadema y lazo de tul", marca: "Eva Martínez",
    categoria: "accesorios",
    descripcion: "Diadema bordada con lazo de tul o lazo grande de pinza, a juego con los vestidos.",
    colores: [
      { nombre: "Diadema rosa", hex: "#EBC9BE", img: "em-diadema.jpg" },
      { nombre: "Lazo blanco", hex: "#FAFAF8", img: "em-lazo-pelo.jpg" }
    ],
    tallas: ["Única"]
  },
  {
    id: "tocado-nora", nombre: "Tocado Nora de flor preservada", marca: "Montecelo",
    categoria: "accesorios",
    descripcion: "Tocado de hortensia preservada. Se puede encargar en el color del fajín.",
    colores: [
      { nombre: "Rosa", hex: "#E7B8C4", img: "acc-tocados.jpg" },
      { nombre: "Azul", hex: "#A9C2DC", img: "acc-tocados.jpg" },
      { nombre: "Verde", hex: "#9FB295", img: "acc-tocados.jpg" },
      { nombre: "Lila", hex: "#C3B3D6", img: "acc-tocados.jpg" }
    ],
    tallas: ["Única"]
  },
  {
    id: "cruz-marin", nombre: "Cruz Marín", marca: "Montecelo",
    categoria: "accesorios",
    descripcion: "Cruz de comunión con cordón trenzado.",
    colores: [
      { nombre: "Dorada", hex: "#D2B26A", img: "acc-cruz-marin.jpg" },
      { nombre: "Plateada", hex: "#C8CCD0", img: "acc-cruz-marin.jpg" }
    ],
    tallas: ["Única"]
  },
  {
    id: "espartenas", nombre: "Esparteñas con lazo", marca: "Montecelo",
    categoria: "accesorios",
    descripcion: "Esparteñas de lino con lazo de terciopelo y flores a juego.",
    colores: [
      { nombre: "Rosa", hex: "#EDC7C3", img: "acc-espartenas.jpg" },
      { nombre: "Verde", hex: "#5E7A3E", img: "acc-espartenas-verde.jpg" }
    ],
    tallas: TALLAS_CALZADO
  },
  {
    id: "zapatillas-paloma", nombre: "Zapatillas Paloma", marca: "Montecelo",
    categoria: "accesorios",
    descripcion: "Zapatillas de lona con lazo y flores bordadas.",
    colores: [
      { nombre: "Rosa", hex: "#F0C6C8", img: "acc-zapatillas.jpg" },
      { nombre: "Azul", hex: "#B9CFE3", img: "acc-zapatillas.jpg" }
    ],
    tallas: TALLAS_CALZADO
  },
  {
    id: "caja-bautizo", nombre: "Caja de bautizo", marca: "Montecelo",
    categoria: "bebe", etiqueta: "Bebé",
    descripcion: "Canastilla de bautizo con babero, toquilla, vela y concha. Se puede personalizar con el nombre y la fecha.",
    colores: [
      { nombre: "Natural", hex: "#E9DCC6", img: "bebe-caja-bautizo.jpg" },
      { nombre: "Azul", hex: "#A9C9DA", img: "acc-bautizo.jpg" }
    ],
    tallas: ["Única"], personalizable: true
  },
  {
    id: "caja-comunion", nombre: "Caja de recuerdo de comunión", marca: "Montecelo",
    categoria: "regalos", etiqueta: "Ideal para regalar",
    descripcion: "Caja de recuerdo con vela, babero y detalles para guardar el día.",
    colores: [{ nombre: "Natural", hex: "#E6E0D2", img: "acc-caja-comunion.jpg" }],
    tallas: ["Única"]
  },
  {
    id: "atrapasuenos", nombre: "Atrapasueños de comunión", marca: "Montecelo",
    categoria: "regalos",
    descripcion: "Atrapasueños de macramé personalizable con el nombre y la fecha.",
    colores: [{ nombre: "Natural", hex: "#E9DCC6", img: "acc-atrapasuenos.jpg" }],
    tallas: ["Única"], personalizable: true
  },
  {
    id: "coleccion-iria", nombre: "Cesta y limosnera Iria", marca: "Montecelo",
    categoria: "regalos",
    descripcion: "Cesta de mimbre con flores y limosnera a juego.",
    colores: [{ nombre: "Azul", hex: "#B8CCE0", img: "acc-coleccion-iria.jpg" }],
    tallas: ["Única"]
  }
];

const CATEGORIAS = [
  { id: "todo", nombre: "Todo" },
  { id: "comunion-nina", nombre: "Comunión niña" },
  { id: "comunion-nino", nombre: "Comunión niño" },
  { id: "ceremonia", nombre: "Ceremonia" },
  { id: "accesorios", nombre: "Accesorios" },
  { id: "bebe", nombre: "Bebé y bautizo" },
  { id: "regalos", nombre: "Regalos" }
];
