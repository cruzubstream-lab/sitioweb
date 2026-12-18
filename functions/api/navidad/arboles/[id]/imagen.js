// Imagen de vista previa del enlace de cada árbol (la que sale al compartirlo en WhatsApp, Discord…).
// GET: la imagen del árbol, o la general si el dueño aún no la ha generado.
// POST (dueño, cabecera x-clave): guarda la foto del árbol que genera su página (JPEG, máx. 1.5 MB).
import { json, mismoOrigen } from "../../../../_lib.js";
import { esquema, error } from "../../_navidad.js";

export async function onRequestGet(context) {
  const db = context.env.DB;
  await esquema(db);
  const f = await db.prepare("SELECT datos FROM nav_imagenes WHERE arbol_id = ?").bind(String(context.params.id || "")).first();
  if (!f) return Response.redirect(new URL("/merry-christmas/og-navidad.png", context.request.url).toString(), 302);
  return new Response(new Uint8Array(f.datos), { headers: { "content-type": "image/jpeg", "cache-control": "public, max-age=600" } });
}

export async function onRequestPost(context) {
  if (!mismoOrigen(context.request)) return error(context.request, "origin", 403);
  const db = context.env.DB;
  await esquema(db);
  const arbolId = String(context.params.id || "");
  const a = await db.prepare("SELECT clave FROM nav_arboles WHERE id = ?").bind(arbolId).first();
  if (!a) return error(context.request, "noTree", 404);
  if ((context.request.headers.get("x-clave") || "") !== a.clave) return error(context.request, "ownerOnly", 403);
  const datos = await context.request.arrayBuffer();
  const b = new Uint8Array(datos.slice(0, 3));
  if (datos.byteLength < 1000 || datos.byteLength > 1_500_000 || b[0] !== 0xff || b[1] !== 0xd8) return error(context.request, "bad");
  await db.prepare("INSERT INTO nav_imagenes (arbol_id, datos, actualizado) VALUES (?, ?, ?) ON CONFLICT(arbol_id) DO UPDATE SET datos = excluded.datos, actualizado = excluded.actualizado")
    .bind(arbolId, datos, Date.now()).run();
  return json({ ok: true });
}
