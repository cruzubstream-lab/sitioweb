// Crear un árbol (POST {nombre}). Sin sesión. Devuelve el id y una clave privada del dueño.
import { json, limpiar, mismoOrigen, nuevoToken } from "../../../_lib.js";
import { esquema, id, ipHash, error, almacen, abreEn, LIMITES } from "../_navidad.js";

export async function onRequestPost(context) {
  if (!mismoOrigen(context.request)) return error("Origen no permitido", 403);
  const db = context.env.DB;
  await esquema(db);
  let d;
  try { d = await context.request.json(); } catch { return error("Datos no válidos"); }
  const nombre = limpiar(d.nombre, 40).replace(/\s+/g, " ");
  if (nombre.length < 1) return error("Ponle un nombre a tu árbol.");
  const ip = await ipHash(context.request);
  const ahora = Date.now();
  const r = await db.prepare("SELECT COUNT(*) AS n FROM nav_arboles WHERE ip = ? AND creado > ?").bind(ip, ahora - 3600_000).first();
  if (r.n >= 6) return error("Has creado muchos árboles seguidos. Espera un rato.", 429);
  const arbolId = id(8);
  const clave = nuevoToken();
  await db.prepare("INSERT INTO nav_arboles (id, nombre, clave, creado, ip) VALUES (?, ?, ?, ?, ?)").bind(arbolId, nombre, clave, ahora, ip).run();
  return json({ ok: true, id: arbolId, clave, nombre, creado: ahora, abreEn: abreEn(ahora) }, 201);
}

// Datos de configuración para la página (dónde se guardan los archivos y los límites).
export async function onRequestGet(context) {
  return json({ ok: true, almacen: almacen(context.env), limites: LIMITES });
}
