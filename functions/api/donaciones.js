// Contador de donaciones para la Hyro Network.
// GET: cualquiera ve lo recaudado. POST: solo administradores lo cambian.
import { json, usuarioActual, esAdmin, mismoOrigen } from "../_lib.js";

const INICIAL = { recaudado: 40, meta: 600 };

async function tabla(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS ajustes (clave TEXT PRIMARY KEY, valor TEXT NOT NULL, actualizado INTEGER NOT NULL)").run();
}

async function leer(db) {
  await tabla(db);
  const f = await db.prepare("SELECT valor, actualizado FROM ajustes WHERE clave = 'donaciones'").first();
  if (!f) return { ...INICIAL, actualizado: null };
  try {
    const v = JSON.parse(f.valor);
    return { recaudado: Number(v.recaudado) || 0, meta: Number(v.meta) || INICIAL.meta, actualizado: f.actualizado };
  } catch {
    return { ...INICIAL, actualizado: null };
  }
}

function cifra(x) {
  const n = Math.round(Number(x) * 100) / 100;
  return Number.isFinite(n) && n >= 0 && n <= 1000000 ? n : null;
}

export async function onRequestGet(context) {
  const d = await leer(context.env.DB);
  return json({ ok: true, ...d, moneda: "USD" });
}

// POST {recaudado: 40, meta: 600}
export async function onRequestPost(context) {
  if (!mismoOrigen(context.request)) return json({ ok: false, error: "Origen no permitido" }, 403);
  const u = await usuarioActual(context);
  if (!esAdmin(context, u)) return json({ ok: false, error: "Solo administradores" }, 403);
  let body;
  try { body = await context.request.json(); } catch { return json({ ok: false, error: "Datos no válidos" }, 400); }
  const actual = await leer(context.env.DB);
  const recaudado = body.recaudado === undefined ? actual.recaudado : cifra(body.recaudado);
  const meta = body.meta === undefined ? actual.meta : cifra(body.meta);
  if (recaudado === null || meta === null || meta <= 0) return json({ ok: false, error: "Pon cantidades válidas (la meta debe ser mayor que 0)." }, 400);
  const ahora = Date.now();
  await context.env.DB.prepare(
    "INSERT INTO ajustes (clave, valor, actualizado) VALUES ('donaciones', ?, ?) ON CONFLICT(clave) DO UPDATE SET valor = excluded.valor, actualizado = excluded.actualizado"
  ).bind(JSON.stringify({ recaudado, meta }), ahora).run();
  return json({ ok: true, recaudado, meta, actualizado: ahora, moneda: "USD" });
}
