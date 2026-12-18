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
export const FORMAS = ["clasico", "pino", "espiral"];
export const PATRONES = ["lisa", "rayas", "lunares", "estrellas", "cuadros", "copos", "fresas", "zigzag", "corazones", "brillos"];

// Envoltura: "#rrggbb|patron|#rrggbb" (papel, patrón y color de la cinta).
export function envoltura(v) {
  const [c, p, k] = String(v || "").split("|");
  const hex = (x, d) => (/^#[0-9a-f]{6}$/i.test(x || "") ? x.toLowerCase() : d);
  return [hex(c, "#e0344a"), PATRONES.includes(p) ? p : "lisa", hex(k, "#f6f1e6")].join("|");
}

const MSG = {
  origin: ["Origin not allowed", "Origen no permitido", "Origem não permitida"],
  bad: ["Invalid data", "Datos no válidos", "Dados inválidos"],
  name: ["Give your tree a name.", "Ponle un nombre a tu árbol.", "Dê um nome para a sua árvore."],
  manyTrees: ["You've made a lot of trees in a row. Wait a bit.", "Has creado muchos árboles seguidos. Espera un rato.", "Você criou muitas árvores seguidas. Espere um pouco."],
  noTree: ["This tree doesn't exist.", "Este árbol no existe.", "Esta árvore não existe."],
  yourName: ["Write your name.", "Escribe tu nombre.", "Escreva seu nome."],
  tooLongText: ["The message is too long for one gift. Split it into two gifts.", "El mensaje es demasiado largo para un solo regalo. Divídelo en dos regalos.", "A mensagem é longa demais para um presente. Divida em dois presentes."],
  empty: ["Write a message or add a photo, audio or video.", "Escribe un mensaje o añade una foto, audio o video.", "Escreva uma mensagem ou adicione uma foto, áudio ou vídeo."],
  maxFiles: ["Up to {n} files per gift.", "Máximo {n} archivos por regalo.", "Até {n} arquivos por presente."],
  badFile: ["One of the files isn't a supported photo, audio or video.", "Uno de los archivos no es una foto, audio o video compatible.", "Um dos arquivos não é uma foto, áudio ou vídeo compatível."],
  big: ["A file is too big (max {n} MB).", "Un archivo pesa demasiado (máximo {n} MB).", "Um arquivo é grande demais (máximo {n} MB)."],
  dur: ["Audio and video must be {n} seconds or less.", "Los audios y videos deben durar {n} segundos o menos.", "Áudios e vídeos devem ter {n} segundos ou menos."],
  maxAudio: ["Up to {n} audios per gift.", "Máximo {n} audios por regalo.", "Até {n} áudios por presente."],
  maxVideo: ["Up to {n} videos per gift.", "Máximo {n} videos por regalo.", "Até {n} vídeos por presente."],
  total: ["This gift's files are too big in total.", "Los archivos de este regalo pesan demasiado en total.", "Os arquivos deste presente são grandes demais no total."],
  full: ["Storage for photos and videos is full for now. You can still leave a text-only gift.", "El espacio para fotos y videos está lleno por ahora. Puedes dejar tu regalo solo con texto.", "O espaço para fotos e vídeos está cheio por enquanto. Você ainda pode deixar um presente só com texto."],
  manyGifts: ["You've left a lot of gifts in a row. Wait a bit.", "Has dejado muchos regalos seguidos. Espera un rato.", "Você deixou muitos presentes seguidos. Espere um pouco."],
  upload: ["Invalid upload.", "Subida no válida.", "Envio inválido."],
  part: ["Invalid part.", "Parte no válida.", "Parte inválida."],
  noStore: ["Storage not available.", "Almacenamiento no disponible.", "Armazenamento indisponível."],
  mismatch: ["The file doesn't match what was announced.", "El archivo no coincide con lo anunciado.", "O arquivo não corresponde ao anunciado."],
  noGift: ["Gift not found.", "Regalo no encontrado.", "Presente não encontrado."],
  denied: ["Not allowed.", "No autorizado.", "Não autorizado."],
  missing: ["Some files are still uploading.", "Faltan archivos por subir.", "Ainda faltam arquivos para enviar."],
  ownerOnly: ["Only the tree's owner can do this.", "Solo el dueño del árbol puede hacer esto.", "Só o dono da árvore pode fazer isso."],
};
export function idioma(request) {
  const l = (request.headers.get("x-lang") || "en").toLowerCase();
  return l.startsWith("es") ? 1 : l.startsWith("pt") ? 2 : 0;
}
export function error(request, clave, status = 400, vars = {}) {
  let s = (MSG[clave] || [clave])[request ? idioma(request) : 0] || MSG[clave][0];
  for (const k in vars) s = s.split("{" + k + "}").join(vars[k]);
  return json({ ok: false, error: s }, status);
}

let listo = false;
export async function esquema(db) {
  if (listo) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS nav_arboles (id TEXT PRIMARY KEY, nombre TEXT NOT NULL, clave TEXT NOT NULL, creado INTEGER NOT NULL, ip TEXT, forma TEXT NOT NULL DEFAULT 'clasico')"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_regalos (id TEXT PRIMARY KEY, arbol_id TEXT NOT NULL, de TEXT NOT NULL, mensaje TEXT NOT NULL, color TEXT NOT NULL, estado TEXT NOT NULL, token TEXT, creado INTEGER NOT NULL, ip TEXT)"),
    db.prepare("CREATE INDEX IF NOT EXISTS nav_regalos_arbol ON nav_regalos (arbol_id, creado)"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_medios (id TEXT PRIMARY KEY, regalo_id TEXT NOT NULL, tipo TEXT NOT NULL, mime TEXT NOT NULL, tam INTEGER NOT NULL, partes INTEGER NOT NULL, recibidas INTEGER NOT NULL DEFAULT 0, almacen TEXT NOT NULL, orden INTEGER NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS nav_medios_regalo ON nav_medios (regalo_id, orden)"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_partes (medio_id TEXT NOT NULL, n INTEGER NOT NULL, datos BLOB NOT NULL, PRIMARY KEY (medio_id, n))"),
    db.prepare("CREATE TABLE IF NOT EXISTS nav_imagenes (arbol_id TEXT PRIMARY KEY, datos BLOB NOT NULL, actualizado INTEGER NOT NULL)"),
  ]);
  // Bases creadas antes de que existieran las formas de árbol.
  await db.prepare("ALTER TABLE nav_arboles ADD COLUMN forma TEXT NOT NULL DEFAULT 'clasico'").run().catch(() => {});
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
