// Borrar un regalo: lo puede hacer el dueño del árbol (con su clave privada) o un administrador.
import { json, mismoOrigen, usuarioActual, esAdmin } from "../../../../_lib.js";
import { esquema, error, borrarRegalo } from "../../_navidad.js";

export async function onRequestDelete(context) {
  if (!mismoOrigen(context.request)) return error("Origen no permitido", 403);
  const env = context.env;
  await esquema(env.DB);
  const rid = String(context.params.rid || "");
  const g = await env.DB.prepare("SELECT r.id, a.clave FROM nav_regalos r JOIN nav_arboles a ON a.id = r.arbol_id WHERE r.id = ?").bind(rid).first();
  if (!g) return error("Regalo no encontrado.", 404);
  const clave = context.request.headers.get("x-clave") || "";
  const ok = (clave && clave === g.clave) || esAdmin(context, await usuarioActual(context).catch(() => null));
  if (!ok) return error("Solo el dueño del árbol puede quitar regalos.", 403);
  await borrarRegalo(env, rid);
  return json({ ok: true });
}
