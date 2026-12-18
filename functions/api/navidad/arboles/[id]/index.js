// Ver un árbol y sus regalos. Antes del 25 de diciembre solo se ve quién dejó cada regalo y qué
// trae (cuántas fotos, audios o videos); el mensaje y los archivos se entregan al abrirse.
import { json } from "../../../../_lib.js";
import { esquema, error, abierto, abreEn, puedeVerAntes, envoltura } from "../../_navidad.js";

export async function onRequestGet(context) {
  const db = context.env.DB;
  await esquema(db);
  const arbolId = String(context.params.id || "");
  const a = await db.prepare("SELECT id, nombre, clave, creado, forma FROM nav_arboles WHERE id = ?").bind(arbolId).first();
  if (!a) return error(context.request, "noTree", 404);
  const url = new URL(context.request.url);
  const esDueno = url.searchParams.get("clave") === a.clave;
  const vista = url.searchParams.get("vista") === "1" && (await puedeVerAntes(context));
  const ab = abierto(a.creado) || vista;

  const { results: regalos } = await db.prepare(
    "SELECT id, de, color, creado" + (ab ? ", mensaje" : ", length(mensaje) AS largo") + " FROM nav_regalos WHERE arbol_id = ? AND estado = 'listo' ORDER BY creado LIMIT 500"
  ).bind(arbolId).all();
  const { results: medios } = await db.prepare(
    "SELECT m.id, m.regalo_id, m.tipo, m.mime FROM nav_medios m JOIN nav_regalos r ON r.id = m.regalo_id WHERE r.arbol_id = ? AND r.estado = 'listo' ORDER BY m.orden"
  ).bind(arbolId).all();
  const porRegalo = {};
  for (const m of medios) (porRegalo[m.regalo_id] ||= []).push(m);

  const lista = regalos.map((g) => {
    const ms = porRegalo[g.id] || [];
    const cuenta = { foto: 0, audio: 0, video: 0 };
    ms.forEach((m) => cuenta[m.tipo]++);
    const o = { id: g.id, de: g.de, color: envoltura(g.color), creado: g.creado, cuenta };
    if (ab) {
      o.mensaje = g.mensaje;
      o.medios = ms.map((m) => ({ id: m.id, tipo: m.tipo, mime: m.mime, url: "/api/navidad/medios/" + m.id + (vista ? "?vista=1" : "") }));
    }
    return o;
  });
  return json({
    ok: true,
    arbol: { id: a.id, nombre: a.nombre, creado: a.creado, forma: a.forma || "clasico" },
    esDueno,
    abierto: ab,
    abreEn: abreEn(a.creado),
    ahora: Date.now(),
    regalos: lista,
  });
}
