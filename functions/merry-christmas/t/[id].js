// /merry-christmas/t/ID → página del árbol, con el nombre del árbol en el título y en la vista previa del enlace.
import { esquema } from "../../api/navidad/_navidad.js";

class Atributo {
  constructor(attr, valor) { this.attr = attr; this.valor = valor; }
  element(e) { e.setAttribute(this.attr, this.valor); }
}
class Texto {
  constructor(valor) { this.valor = valor; }
  element(e) { e.setInnerContent(this.valor); }
}

export async function onRequestGet(context) {
  const url = new URL(context.request.url);
  const base = await context.env.ASSETS.fetch(new URL("/merry-christmas/arbol", url));
  const id = String(context.params.id || "");
  let nombre = null, img = null;
  try {
    await esquema(context.env.DB);
    const a = await context.env.DB.prepare("SELECT a.nombre, i.actualizado FROM nav_arboles a LEFT JOIN nav_imagenes i ON i.arbol_id = a.id WHERE a.id = ?").bind(id).first();
    nombre = a && a.nombre;
    if (a && a.actualizado) img = `${url.origin}/api/navidad/arboles/${encodeURIComponent(id)}/imagen?v=${a.actualizado}`;
  } catch {}
  const res = new Response(base.body, base);
  res.headers.set("cache-control", "no-store");
  if (!nombre) return res;
  const titulo = nombre + " · Merry Christmas";
  const desc = "Leave a gift under " + nombre + ". It opens on December 25. 🎁";
  const urlArbol = `${url.origin}/merry-christmas/t/${encodeURIComponent(id)}`;
  return new HTMLRewriter()
    .on('meta[property="og:url"]', new Atributo("content", urlArbol))
    .on('meta[property="og:image"]', new Atributo("content", img || `${url.origin}/merry-christmas/og-navidad.png`))
    .on("title", new Texto(titulo))
    .on('meta[property="og:title"]', new Atributo("content", titulo))
    .on('meta[property="og:description"]', new Atributo("content", desc))
    .on('meta[name="description"]', new Atributo("content", desc))
    .transform(res);
}
