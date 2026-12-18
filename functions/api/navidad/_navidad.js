// Merry Christmas: árboles con regalos que se abren el 25 de diciembre.
// No pide iniciar sesión. Los archivos (fotos, audios y videos) se guardan en R2 si existe
// el binding NAVIDAD; si no, en D1 partidos en trozos.
import { json, usuarioActual, esAdmin } from "../../_lib.js";

export const TROZO = 1_900_000; // bytes por trozo en D1 (una fila de D1 admite hasta 2 MB)
export const LIMITES = {
  foto: 15 * 1024 * 1024,
  audio: 20 * 1024 * 1024,
  video: 60 * 1024 * 1024,
  porRegalo: 150 * 1024 * 1024,
  archivos: 12,
  audios: 4,
  videos: 4,
  segundos: 30,
  // Texto: sin límite práctico. D1 guarda hasta ~2 MB por fila (≈ 1 millón de letras).
  texto: 1_800_000,
  // Si no hay R2, no dejar que los archivos llenen la base de datos del sitio.
  d1Total: 400 * 1024 * 1024,
};
export const MIMES = {
  foto: ["image/jpeg", "image/png", "image/webp", "image/gif"],
  audio: ["audio/mpeg", "audio/mp4", "audio/aac", "audio/x-m4a", "audio/m4a", "audio/webm", "audio/ogg", "audio/wav", "audio/x-wav", "audio/wave"],
  video: ["video/mp4", "video/quicktime", "video/webm"],
};
export const COLORES = ["#e0344a", "#2f5a43", "#d6a649", "#f1efe8", "#e98fa6", "#3d6fb0"];

let listo = false;
export async function esquema(db) {
  if (listo) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS nav_arboles (id TEXT PRIMARY KEY, nombre TEXT NOT NULL, clave TEXT NOT NULL, creado INTEGER NOT NULL, ip TEXT)"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_regalos (id TEXT PRIMARY KEY, arbol_id TEXT NOT NULL, de TEXT NOT NULL, mensaje TEXT NOT NULL, color TEXT NOT NULL, estado TEXT NOT NULL, token TEXT, creado INTEGER NOT NULL, ip TEXT)"),
    db.prepare("CREATE INDEX IF NOT EXISTS nav_regalos_arbol ON nav_regalos (arbol_id, creado)"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_medios (id TEXT PRIMARY KEY, regalo_id TEXT NOT NULL, tipo TEXT NOT NULL, mime TEXT NOT NULL, tam INTEGER NOT NULL, partes INTEGER NOT NULL, recibidas INTEGER NOT NULL DEFAULT 0, almacen TEXT NOT NULL, orden INTEGER NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS nav_medios_regalo ON nav_medios (regalo_id, orden)"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_partes (medio_id TEXT NOT NULL, n INTEGER NOT NULL, datos BLOB NOT NULL, PRIMARY KEY (medio_id, n))"),
  ]);
  listo = true;
}

export function id(largo = 16) {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";
  const b = new Uint8Array(largo);
  crypto.getRandomValues(b);
  return [...b].map((x) => abc[x % abc.length]).join("");
}

export async function ipHash(request) {
  const ip = request.headers.get("cf-connecting-ip") || "local";
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("hyro-navidad:" + ip));
  return [...new Uint8Array(d)].slice(0, 12).map((x) => x.toString(16).padStart(2, "0")).join("");
}

// Los regalos se abren el 25 de diciembre. El servidor los libera cuando ya es 25 en la primera
// zona horaria del mundo (24 dic, 10:00 UTC); cada página espera además al 25 en la hora local.
export function abreEn(creadoMs) {
  const y = new Date(creadoMs).getUTCFullYear();
  return Date.UTC(y, 11, 24, 10, 0, 0);
}
export function abierto(creadoMs, ahora = Date.now()) {
  return ahora >= abreEn(creadoMs);
}

export async function puedeVerAntes(context) {
  const u = await usuarioActual(context).catch(() => null);
  return esAdmin(context, u);
}

export function almacen(env) {
  return env.NAVIDAD ? "r2" : "d1";
}

export function tipoDe(mime) {
  for (const [t, lista] of Object.entries(MIMES)) if (lista.includes(mime)) return t;
  return null;
}

export function error(msg, status = 400) {
  return json({ ok: false, error: msg }, status);
}

export async function borrarRegalo(env, regaloId) {
  const { results } = await env.DB.prepare("SELECT id, almacen FROM nav_medios WHERE regalo_id = ?").bind(regaloId).all();
  for (const m of results) {
    if (m.almacen === "r2" && env.NAVIDAD) await env.NAVIDAD.delete("medios/" + m.id).catch(() => {});
  }
  await env.DB.batch([
    env.DB.prepare("DELETE FROM nav_partes WHERE medio_id IN (SELECT id FROM nav_medios WHERE regalo_id = ?)").bind(regaloId),
    env.DB.prepare("DELETE FROM nav_medios WHERE regalo_id = ?").bind(regaloId),
    env.DB.prepare("DELETE FROM nav_regalos WHERE id = ?").bind(regaloId),
  ]);
}
