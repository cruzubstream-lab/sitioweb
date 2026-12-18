// Dejar un regalo (sin sesión). Paso 1 de 3:
// POST {de, mensaje, color, medios:[{mime, tam, dur}]} → crea el regalo "subiendo" y devuelve
// un token para subir cada archivo a /api/navidad/medios/:id y luego cerrar con /listo.
import { json, limpiar, mismoOrigen, nuevoToken } from "../../../../_lib.js";
import { esquema, id, ipHash, error, almacen, tipoDe, borrarRegalo, LIMITES, COLORES, TROZO } from "../../_navidad.js";

export async function onRequestPost(context) {
  if (!mismoOrigen(context.request)) return error("Origen no permitido", 403);
  const env = context.env, db = env.DB;
  await esquema(db);
  const arbolId = String(context.params.id || "");
  const a = await db.prepare("SELECT id FROM nav_arboles WHERE id = ?").bind(arbolId).first();
  if (!a) return error("Este árbol no existe.", 404);

  let d;
  try { d = await context.request.json(); } catch { return error("Datos no válidos"); }
  const de = limpiar(d.de, 40);
  const mensaje = String(d.mensaje || "").replace(/\r\n/g, "\n").trim();
  const color = COLORES.includes(d.color) ? d.color : COLORES[0];
  if (!de) return error("Escribe tu nombre.");
  if (new TextEncoder().encode(mensaje).length > LIMITES.texto) return error("El mensaje es demasiado largo para un solo regalo. Divídelo en dos regalos.");

  const pedidos = Array.isArray(d.medios) ? d.medios : [];
  if (!mensaje && !pedidos.length) return error("Escribe un mensaje o añade una foto, audio o video.");
  if (pedidos.length > LIMITES.archivos) return error(`Máximo ${LIMITES.archivos} archivos por regalo.`);
  const donde = almacen(env);
  let total = 0, nAudio = 0, nVideo = 0;
  const medios = [];
  for (const [i, p] of pedidos.entries()) {
    const mime = String(p.mime || "").toLowerCase().split(";")[0];
    const tipo = tipoDe(mime);
    const tam = Math.floor(Number(p.tam));
    if (!tipo) return error("Uno de los archivos no es una foto, audio o video compatible.");
    if (!(tam > 0) || tam > LIMITES[tipo]) return error(`Un ${tipo} pesa demasiado (máximo ${Math.round(LIMITES[tipo] / 1048576)} MB).`);
    if (tipo !== "foto") {
      const dur = Number(p.dur);
      if (!(dur > 0) || dur > LIMITES.segundos + 0.5) return error(`Los audios y videos deben durar ${LIMITES.segundos} segundos o menos.`);
    }
    if (tipo === "audio") nAudio++;
    if (tipo === "video") nVideo++;
    total += tam;
    medios.push({ id: id(), tipo, mime, tam, partes: donde === "r2" ? 1 : Math.ceil(tam / TROZO), orden: i });
  }
  if (nAudio > LIMITES.audios) return error(`Máximo ${LIMITES.audios} audios por regalo.`);
  if (nVideo > LIMITES.videos) return error(`Máximo ${LIMITES.videos} videos por regalo.`);
  if (total > LIMITES.porRegalo) return error("Los archivos de este regalo pesan demasiado en total.");

  if (donde === "d1" && total > 0) {
    const r = await db.prepare("SELECT COALESCE(SUM(tam), 0) AS t FROM nav_medios WHERE almacen = 'd1'").first();
    if (r.t + total > LIMITES.d1Total) return error("El espacio para fotos y videos está lleno por ahora. Puedes dejar tu regalo solo con texto.", 507);
  }

  const ip = await ipHash(context.request);
  const ahora = Date.now();
  const rec = await db.prepare("SELECT COUNT(*) AS n FROM nav_regalos WHERE ip = ? AND creado > ?").bind(ip, ahora - 3600_000).first();
  if (rec.n >= 20) return error("Has dejado muchos regalos seguidos. Espera un rato.", 429);

  // Regalos que se quedaron a medio subir hace más de un día: se borran.
  context.waitUntil(limpiarViejos(env, ahora).catch(() => {}));

  const regaloId = id();
  const token = nuevoToken();
  const estado = medios.length ? "subiendo" : "listo";
  const stmts = [
    db.prepare("INSERT INTO nav_regalos (id, arbol_id, de, mensaje, color, estado, token, creado, ip) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(regaloId, arbolId, de, mensaje, color, estado, medios.length ? token : null, ahora, ip),
    ...medios.map((m) =>
      db.prepare("INSERT INTO nav_medios (id, regalo_id, tipo, mime, tam, partes, recibidas, almacen, orden) VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)")
        .bind(m.id, regaloId, m.tipo, m.mime, m.tam, m.partes, donde, m.orden)
    ),
  ];
  await db.batch(stmts);
  return json({ ok: true, id: regaloId, token: medios.length ? token : null, estado, trozo: TROZO, almacen: donde, medios: medios.map((m) => ({ id: m.id, partes: m.partes })) }, 201);
}

async function limpiarViejos(env, ahora) {
  const { results } = await env.DB.prepare("SELECT id FROM nav_regalos WHERE estado = 'subiendo' AND creado < ? LIMIT 5").bind(ahora - 86400_000).all();
  for (const r of results) await borrarRegalo(env, r.id);
}
