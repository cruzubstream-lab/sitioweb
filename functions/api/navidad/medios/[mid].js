// Archivos de los regalos.
// PUT ?t=TOKEN&n=PARTE → paso 2: sube un archivo (R2: entero; D1: un trozo cada vez).
// GET → ver o escuchar el archivo, solo cuando el regalo ya se abrió. Admite Range (necesario para video en iPhone).
import { mismoOrigen } from "../../../_lib.js";
import { esquema, error, abierto, puedeVerAntes, TROZO } from "../_navidad.js";

async function medioCon(db, mid) {
  return db.prepare(
    "SELECT m.*, r.token, r.estado, a.creado AS arbol_creado FROM nav_medios m JOIN nav_regalos r ON r.id = m.regalo_id JOIN nav_arboles a ON a.id = r.arbol_id WHERE m.id = ?"
  ).bind(mid).first();
}

export async function onRequestPut(context) {
  if (!mismoOrigen(context.request)) return error("Origen no permitido", 403);
  const env = context.env, db = env.DB;
  await esquema(db);
  const url = new URL(context.request.url);
  const m = await medioCon(db, String(context.params.mid || ""));
  if (!m || m.estado !== "subiendo" || !m.token || url.searchParams.get("t") !== m.token) return error("Subida no válida.", 403);
  const n = Math.floor(Number(url.searchParams.get("n") || 0));
  if (!(n >= 0 && n < m.partes)) return error("Parte no válida.");

  if (m.almacen === "r2") {
    if (!env.NAVIDAD) return error("Almacenamiento no disponible.", 503);
    const largo = Number(context.request.headers.get("content-length"));
    if (largo !== m.tam) return error("El archivo no coincide con lo anunciado.");
    await env.NAVIDAD.put("medios/" + m.id, context.request.body, { httpMetadata: { contentType: m.mime } });
    await db.prepare("UPDATE nav_medios SET recibidas = partes WHERE id = ?").bind(m.id).run();
    return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } });
  }

  const datos = await context.request.arrayBuffer();
  const esperado = n === m.partes - 1 ? m.tam - TROZO * (m.partes - 1) : TROZO;
  if (datos.byteLength !== esperado) return error("El trozo no tiene el tamaño esperado.");
  await db.batch([
    db.prepare("INSERT OR REPLACE INTO nav_partes (medio_id, n, datos) VALUES (?, ?, ?)").bind(m.id, n, datos),
    db.prepare("UPDATE nav_medios SET recibidas = (SELECT COUNT(*) FROM nav_partes WHERE medio_id = ?) WHERE id = ?").bind(m.id, m.id),
  ]);
  return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } });
}

function rango(h, tam) {
  const r = /^bytes=(\d*)-(\d*)$/.exec(h || "");
  if (!r) return null;
  let a, b;
  if (r[1] === "") { const s = Number(r[2]); if (!s) return null; a = Math.max(0, tam - s); b = tam - 1; }
  else { a = Number(r[1]); b = r[2] === "" ? tam - 1 : Math.min(Number(r[2]), tam - 1); }
  if (a > b || a >= tam) return "mal";
  return { a, b };
}

export async function onRequestGet(context) {
  const env = context.env, db = env.DB;
  await esquema(db);
  const m = await medioCon(db, String(context.params.mid || ""));
  if (!m || m.estado !== "listo") return new Response("No encontrado", { status: 404 });
  const url = new URL(context.request.url);
  if (!abierto(m.arbol_creado) && !(url.searchParams.get("vista") === "1" && (await puedeVerAntes(context)))) {
    return new Response("Este regalo se abre el 25 de diciembre", { status: 403 });
  }
  const base = {
    "content-type": m.mime,
    "accept-ranges": "bytes",
    "cache-control": "private, max-age=86400",
    "content-disposition": "inline",
  };
  let r = rango(context.request.headers.get("range"), m.tam);
  if (r === "mal") return new Response(null, { status: 416, headers: { "content-range": `bytes */${m.tam}` } });

  if (m.almacen === "r2") {
    if (!env.NAVIDAD) return new Response("No disponible", { status: 503 });
    const obj = await env.NAVIDAD.get("medios/" + m.id, r ? { range: { offset: r.a, length: r.b - r.a + 1 } } : {});
    if (!obj) return new Response("No encontrado", { status: 404 });
    if (r) return new Response(obj.body, { status: 206, headers: { ...base, "content-range": `bytes ${r.a}-${r.b}/${m.tam}`, "content-length": String(r.b - r.a + 1) } });
    return new Response(obj.body, { headers: { ...base, "content-length": String(m.tam) } });
  }

  // D1: se sirve como máximo unos pocos trozos por petición (el navegador pide el resto con Range).
  if (r) {
    const max = 3 * TROZO;
    if (r.b - r.a + 1 > max) r.b = r.a + max - 1;
  }
  const a = r ? r.a : 0, b = r ? r.b : m.tam - 1;
  const n0 = Math.floor(a / TROZO), n1 = Math.floor(b / TROZO);
  if (r) {
    const { results } = await db.prepare("SELECT n, datos FROM nav_partes WHERE medio_id = ? AND n BETWEEN ? AND ? ORDER BY n").bind(m.id, n0, n1).all();
    const out = new Uint8Array(b - a + 1);
    let pos = 0;
    for (const p of results) {
      const buf = new Uint8Array(p.datos);
      const ini = p.n === n0 ? a - n0 * TROZO : 0;
      const fin = p.n === n1 ? b - n1 * TROZO + 1 : buf.length;
      out.set(buf.subarray(ini, fin), pos);
      pos += fin - ini;
    }
    return new Response(out, { status: 206, headers: { ...base, "content-range": `bytes ${a}-${b}/${m.tam}`, "content-length": String(out.length) } });
  }
  // Sin Range: se envía entero, un trozo detrás de otro.
  let n = 0;
  const flujo = new ReadableStream({
    async pull(ctrl) {
      if (n >= m.partes) return ctrl.close();
      const p = await db.prepare("SELECT datos FROM nav_partes WHERE medio_id = ? AND n = ?").bind(m.id, n).first();
      n++;
      if (!p) return ctrl.error(new Error("falta un trozo"));
      ctrl.enqueue(new Uint8Array(p.datos));
    },
  });
  return new Response(flujo, { headers: { ...base, "content-length": String(m.tam) } });
}
