// Utilidades comunes de las funciones de la suscripción (Cloudflare Pages Functions).
// Necesita una base de datos D1 enlazada al proyecto con el nombre DB.

export const json = (datos, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

export const EMAIL = /^[^\s@<>"',;]{1,64}@[^\s@<>"',;]{1,190}\.[a-z]{2,24}$/i;

export async function tabla(db) {
  await db.prepare(
    `CREATE TABLE IF NOT EXISTS suscriptores (
       email TEXT PRIMARY KEY,
       alta TEXT NOT NULL,
       origen TEXT,
       token TEXT NOT NULL UNIQUE
     )`
  ).run();
}

// Lee el cuerpo tanto si llega como JSON como si llega como formulario
export async function leer(request) {
  const tipo = request.headers.get("content-type") || "";
  if (tipo.includes("application/json")) {
    try { return await request.json(); } catch { return {}; }
  }
  try { return Object.fromEntries(await request.formData()); } catch { return {}; }
}

// Si llega desde un formulario sin JavaScript, vuelve a una página; si llega por fetch, responde JSON
export const quiereJson = (request) =>
  (request.headers.get("accept") || "").includes("application/json");

export const volver = (request, ruta) =>
  Response.redirect(new URL(ruta, request.url).toString(), 303);
