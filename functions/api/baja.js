// Baja de la lista de novedades y rebajas
//   GET  /api/baja?t=<token>   · enlace del pie de cada correo: lleva a baja.html para CONFIRMAR
//                                 (no borra al abrirlo, porque algunos programas de correo abren los enlaces solos)
//   POST /api/baja  t=<token>   · confirmación desde baja.html
//   POST /api/baja  email=...   · formulario de baja.html sin enlace
import { json, EMAIL, tabla, leer, quiereJson, volver } from "./_comun.js";

const TOKEN = /^[0-9a-f-]{36}$/i;

export async function onRequestGet({ request }) {
  const t = new URL(request.url).searchParams.get("t") || "";
  return volver(request, TOKEN.test(t) ? `/baja.html?t=${t}` : "/baja.html");
}

export async function onRequestPost({ request, env }) {
  const d = await leer(request);
  const conJs = quiereJson(request);
  const t = String(d.t || "");
  const email = String(d.email || "").trim().toLowerCase();
  const mal = (msg, estado) => conJs ? json({ ok: false, error: msg }, estado) : volver(request, "/baja.html?estado=error");
  if (!TOKEN.test(t) && !EMAIL.test(email)) return mal("Revisa el correo: parece que no está bien escrito.", 400);
  if (!env.DB) return mal("No está disponible ahora mismo. Escríbenos a info@pequesciudadreal.es.", 503);
  await tabla(env.DB);
  if (TOKEN.test(t)) await env.DB.prepare("DELETE FROM suscriptores WHERE token = ?1").bind(t).run();
  else await env.DB.prepare("DELETE FROM suscriptores WHERE email = ?1").bind(email).run();
  // Siempre la misma respuesta: no revela si el correo estaba en la lista
  return conJs ? json({ ok: true }) : volver(request, "/baja.html?estado=ok");
}
