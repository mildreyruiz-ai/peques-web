# Peque's · Moda infantil en Ciudad Real

**Caso de estudio:** identidad de marca, plan de acción online y web escaparate para una tienda de moda infantil de barrio.

🔗 **Ver la propuesta:** [Página de inicio](./index.html) · [Propuesta A · Atelier](./tienda.html) · [Propuesta B · Color Club](./propuesta-b.html) · [Notas para la clienta](./notas.html)

![Propuestas A y B en escritorio](assets/previews/a.jpg)

---

## El encargo

Peque's es una tienda de moda infantil (de 0 meses a 18 años) en la Plaza Mayor de Ciudad Real. Su fuerte son la **comunión, la ceremonia y los grandes momentos**. Trabaja con marcas como Eva Martínez, Club Cadete, Novadrina y Montecelo.

Partíamos de:

- Una imagen de los años 90: cartel naranja y logotipo en letra script.
- Ninguna web propia y ningún Instagram.
- Datos de contacto distintos según dónde se buscara.
- Un nombre que se confunde con otras tiendas y portales que también se llaman "peques".

El objetivo era darle una imagen actual, ordenar su presencia online y proponer una primera web que la clienta pudiera revisar **desde el móvil**.

## 1 · Investigación

- **Presencia online.** Revisamos la ficha de Google, los directorios, las redes, los dominios y el nombre en buscadores. Encontramos nombres escritos de varias formas (Peque´s, PEKE'S…), dos teléfonos distintos y ninguna web enlazada.
- **Dominios.** *peques.com* y *peques.es* son de terceros. Propusimos **pequesciudadreal.es** (y .com), que estaban libres en la búsqueda que hicimos.
- **Competencia.** Hay otra tienda infantil en la misma plaza, con Instagram activo, y una tienda de otra ciudad con un usuario de Instagram muy parecido. La diferenciación tiene que ser clara.

**Posicionamiento:** *la tienda de los grandes momentos* de Ciudad Real.
**Claim:** «Vestimos sus grandes momentos».

## 2 · Identidad

Exploramos varias rutas: atelier clásica, sello o botón, juego, monograma, soportales de la plaza, lazo, crecimiento… La clienta eligió la ruta **"Pop"**:

- "peque's" en **Fredoka 700**, en minúsculas y en Azul Noche.
- El apóstrofo es un **lazo rosa**. Es el elemento que se reconoce de un vistazo y que funciona solo como avatar.
- Iconos de apoyo: percha, vestido, jersey y estrella.
- Variantes: principal, negativo, mandarina, monocromo y avatar "p" con lazo.

<p>
  <img src="assets/logos/11_final_principal.svg" alt="Logo principal" height="70">
  &nbsp;&nbsp;
  <img src="assets/logos/11_final_avatar.svg" alt="Avatar" height="70">
</p>

**Paleta**

| Algodón | Azul Noche | Rosa Lazo | Salvia | Cielo | Mandarina | Sol |
|---|---|---|---|---|---|---|
| `#F7F1E8` | `#22304A` | `#E3A6A1` | `#9FB295` | `#A9C9DA` | `#EE7A3A` | `#F3BE4A` |

Mandarina es un guiño al naranja del cartel de siempre, pero solo como acento.
**Tipografías:** Fraunces para los titulares, DM Sans para el texto y Fredoka para la marca.

## 3 · Plan de acción para el dueño

Un documento corto y práctico, con una **versión pensada para leer en el móvil**:

1. Unificar los datos (nombre, teléfono, horario y dirección) en todas partes.
2. Completar la ficha de Google.
3. Comprar el dominio y lanzar la web inicial con la imagen nueva.
4. Preparar la campaña de comunión 2027 y una rutina de contenido.
5. Redes sociales, como paso siguiente a la web.

Incluye un calendario de tres semanas y un coste aproximado del dominio.

## 4 · Dos propuestas de web

| | **A · Atelier** | **B · Color Club** |
|---|---|---|
| Tono | Sobria y elegante | Alegre e informal |
| Color | Tonos suaves, foto protagonista | Colores vivos, pegatinas y formas |
| Letra | Clásica (Fraunces) | Redonda (Fredoka) |
| Extra | Escaparate funcional y temas de temporada | Maqueta visual |

Una página de inicio presenta las dos opciones con muy poco texto, para que la clienta elija.

## 5 · Escaparate (propuesta A)

Es una tienda **sin pasarela de pago**, pensada para una tienda física que vende con trato personal:

- **Catálogo con filtros:** comunión niña y niño, ceremonia, accesorios, bebé y bautizo, y regalos.
- **Ficha de producto:** colores con su foto, tallas (las agotadas aparecen tachadas), cantidad y **notas por prenda** (bordado, arreglos, fecha del evento…).
- **Pedido por WhatsApp:** la cesta se guarda en el navegador y genera un mensaje ordenado para enviarlo a la tienda. No hace falta backend ni cuenta.
- **Pensada primero para el móvil:** botón de añadir siempre visible, campos de 16 px (para que iOS no haga zoom), filtros con scroll horizontal y fotos sin cortes. Hemos revisado **todos los recortes** para que no se corte ninguna cabeza.
- **Notas para la clienta:** un modo demo muestra post-its sobre la propia página que explican cada sección. También hay una página aparte con lo que falta confirmar.

### Temas de temporada

Como los *doodles* de Google, la web cambia sola según la fecha:

| Tema | Fechas | Detalle |
|---|---|---|
| 🎄 Navidad | 1 dic – 6 ene | Guirnalda, estrella y nieve |
| ❄️ Invierno | 7 ene – 28 feb | Tonos fríos y copos suaves |
| 🌸 Primavera | 1 mar – 31 may | Pétalos y campaña de comunión |
| ☀️ Verano | 1 jun – 31 ago | Colores luminosos |
| 🍂 Otoño | 1 sep – 30 nov | Hojas y vuelta al cole |

Para ver cualquiera de ellos, añade `?tema=navidad|invierno|primavera|verano|otono` a la dirección. Las partículas respetan la opción `prefers-reduced-motion`.

## Tecnología

- HTML, CSS y JavaScript sin frameworks ni compilación. Se publica directamente en **GitHub Pages**.
- Los temas usan variables CSS (`body[data-tema]`), y las partículas, un `<canvas>` ligero.
- La cesta se guarda en `localStorage` y el pedido se envía con un enlace `wa.me` con el texto ya escrito.
- Vídeos comprimidos con ffmpeg (H.264, `faststart`, sin audio) y con imagen de portada.

```
index.html        Página de inicio con las dos propuestas
tienda.html       Propuesta A: escaparate funcional
propuesta-b.html  Propuesta B: maqueta Color Club
notas.html        Notas para la clienta
assets/           Estilos, JS, catálogo, temas, logos, imágenes y vídeo
```

## Estado

Es un **borrador para revisar con la clienta**. Faltan por confirmar el horario, los precios y el catálogo real, y los servicios (arreglos, señal…).

---

### Créditos y permisos

- **Fotos y vídeos de producto:** pertenecen a sus marcas (Eva Martínez, Club Cadete, Novadrina y Montecelo). Aquí se usan **solo como muestra en una propuesta**. Antes de publicar la web definitiva hay que pedir permiso a cada marca o sustituirlas por fotos propias.
- El vídeo de la sección de bebé es material de stock.
- La marca Peque's y su identidad se han diseñado para la tienda.
