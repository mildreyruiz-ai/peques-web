// POST /api/toque · suma un toque en un botón de WhatsApp o Messenger.
// Solo guarda día, tipo, página y cuántos: nada que identifique a la persona.
// Para verlo: Cloudflare > D1 > peques-suscriptores > SELECT * FROM toques ORDER BY dia DESC, n DESC;
const TIPOS = ["pregunta", "pedido", "compartir", "messenger"];
const PAGINA = /^\/(?:rebaja\/[a-z0-9-]{1,50}|[a-z0-9-]{0,40})$/;
const nada = (estado = 204) => new Response(null, { status: estado, headers: { "cache-control": "no-store" } });

export async function onRequestPost({ request, env }) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return nada(403);
  if (Number(request.headers.get("content-length") || 0) > 300) return nada(413);
  let d;
  try { d = JSON.parse(await request.text()); } catch (e) { return nada(400); }
  const tipo = String((d && d.tipo) || ""), pagina = String((d && d.pagina) || "").replace(/\.html$/, "");
  if (!TIPOS.includes(tipo) || !PAGINA.test(pagina)) return nada(400);
  // La página tiene que existir, para que nadie llene la tabla con direcciones inventadas
  if (env.ASSETS && !(await env.ASSETS.fetch(new URL(pagina, request.url))).ok) return nada(400);
  if (!env.DB) return nada(503);
  const dia = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Madrid" }).format(new Date());
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS toques (dia TEXT NOT NULL, tipo TEXT NOT NULL, pagina TEXT NOT NULL, n INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (dia, tipo, pagina))").run();
  await env.DB.prepare("INSERT INTO toques (dia, tipo, pagina, n) VALUES (?1, ?2, ?3, 1) ON CONFLICT(dia, tipo, pagina) DO UPDATE SET n = n + 1").bind(dia, tipo, pagina).run();
  return nada();
}

export const onRequest = () => nada(405);
