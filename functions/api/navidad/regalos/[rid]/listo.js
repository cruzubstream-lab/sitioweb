// Paso 3: cuando todos los archivos están subidos, el regalo aparece bajo el árbol.
import { json, mismoOrigen } from "../../../../_lib.js";
import { esquema, error } from "../../_navidad.js";

export async function onRequestPost(context) {
  if (!mismoOrigen(context.request)) return error(context.request, "origin", 403);
  const db = context.env.DB;
  await esquema(db);
  let d;
  try { d = await context.request.json(); } catch { return error(context.request, "bad"); }
  const rid = String(context.params.rid || "");
  const g = await db.prepare("SELECT id, token, estado FROM nav_regalos WHERE id = ?").bind(rid).first();
  if (!g) return error(context.request, "noGift", 404);
  if (g.estado === "listo") return json({ ok: true });
  if (!g.token || d.t !== g.token) return error(context.request, "denied", 403);
  const f = await db.prepare("SELECT COUNT(*) AS n FROM nav_medios WHERE regalo_id = ? AND recibidas < partes").bind(rid).first();
  if (f.n > 0) return error(context.request, "missing", 409);
  await db.prepare("UPDATE nav_regalos SET estado = 'listo', token = NULL WHERE id = ?").bind(rid).run();
  return json({ ok: true });
}
