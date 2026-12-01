// Versiones de la portada por idioma para Google: /en/ y /pt-br/.
// Sirven la misma página, pero con el título, la descripción y el idioma ya puestos en el HTML.
export const VERSIONES = {
  en: {
    ruta: "/en/", lang: "en", og: "en_US",
    titulo: "Hyro Studios · Minecraft launchers, creator apps and community",
    desc: "We build tools for players and content creators: Minecraft launchers, HyroPix to edit photos and videos, StryxStream for streamers, and a community with giveaways and a forum.",
  },
  pt: {
    ruta: "/pt-br/", lang: "pt-BR", og: "pt_BR",
    titulo: "Hyro Studios · Launchers de Minecraft, apps para criadores e comunidade",
    desc: "Criamos ferramentas para jogadores e criadores de conteúdo: launchers de Minecraft, HyroPix para editar fotos e vídeos, StryxStream para streamers, e uma comunidade com sorteios e fórum.",
  },
};

export function versionDe(pathname) {
  const p = pathname.toLowerCase().replace(/\/+$/, "") + "/";
  if (p === "/en/") return "en";
  if (p === "/pt-br/" || p === "/pt/") return "pt";
  return null;
}

class Atributo {
  constructor(attr, valor) { this.attr = attr; this.valor = valor; }
  element(e) { e.setAttribute(this.attr, this.valor); }
}
class Texto {
  constructor(valor) { this.valor = valor; }
  element(e) { e.setInnerContent(this.valor); }
}

export async function servirVersion(context, clave) {
  const v = VERSIONES[clave];
  const url = new URL(context.request.url);
  if (url.pathname !== v.ruta) return Response.redirect(new URL(v.ruta + url.search, url).toString(), 301);
  const base = await context.env.ASSETS.fetch(new URL("/", url));
  const url_v = "https://hyrostudios.com" + v.ruta;
  return new HTMLRewriter()
    .on("html", new Atributo("lang", v.lang))
    .on("html", new Atributo("data-idioma", clave))
    .on("title", new Texto(v.titulo))
    .on('meta[name="description"]', new Atributo("content", v.desc))
    .on('meta[property="og:title"]', new Atributo("content", v.titulo))
    .on('meta[property="og:description"]', new Atributo("content", v.desc))
    .on('meta[property="og:url"]', new Atributo("content", url_v))
    .on('meta[property="og:locale"]', new Atributo("content", v.og))
    .on('link[rel="canonical"]', new Atributo("href", url_v))
    .transform(new Response(base.body, base));
}
