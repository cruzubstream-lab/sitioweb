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
  let nombre = null;
  try {
    await esquema(context.env.DB);
    const a = await context.env.DB.prepare("SELECT nombre FROM nav_arboles WHERE id = ?").bind(id).first();
    nombre = a && a.nombre;
  } catch {}
  const res = new Response(base.body, base);
  res.headers.set("cache-control", "no-store");
  if (!nombre) return res;
  const titulo = nombre + " · Merry Christmas";
  const desc = "Leave a gift under " + nombre + ". It opens on December 25. · Déjale un regalo: se abre el 25 de diciembre.";
  return new HTMLRewriter()
    .on("title", new Texto(titulo))
    .on('meta[property="og:title"]', new Atributo("content", titulo))
    .on('meta[property="og:description"]', new Atributo("content", desc))
    .on('meta[name="description"]', new Atributo("content", desc))
    .transform(res);
}
