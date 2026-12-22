// POST /api/suscribir  · alta en la lista de novedades y rebajas
import { json, EMAIL, tabla, leer, quiereJson, volver } from "./_comun.js";

export async function onRequestPost({ request, env }) {
  const d = await leer(request);
  const conJs = quiereJson(request);
  const error = (msg, estado = 400) => conJs ? json({ ok: false, error: msg }, estado) : volver(request, "/suscripcion.html?estado=error");

  if (d.web) return conJs ? json({ ok: true }) : volver(request, "/suscripcion.html?estado=ok"); // trampa para robots
  const email = String(d.email || "").trim().toLowerCase();
  if (!EMAIL.test(email)) return error("Revisa el correo: parece que no está bien escrito.");
  if (!(d.acepto === true || d.acepto === "si" || d.acepto === "on")) return error("Para suscribirte, marca la casilla de la política de privacidad.");
  if (!env.DB) return error("La suscripción no está disponible ahora mismo. Inténtalo más tarde.", 503);

  await tabla(env.DB);
  const origen = String(d.origen || "").slice(0, 120);
  await env.DB.prepare(
    "INSERT INTO suscriptores (email, alta, origen, token) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(email) DO NOTHING"
  ).bind(email, new Date().toISOString(), origen, crypto.randomUUID()).run();

  return conJs ? json({ ok: true }) : volver(request, "/suscripcion.html?estado=ok");
}

export const onRequest = () => json({ ok: false, error: "Método no permitido" }, 405);
