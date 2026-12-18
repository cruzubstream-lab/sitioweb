/* Textos (English / Español) y utilidades compartidas de Merry Christmas. */
(function () {
  "use strict";
  var TX = {
    en: {
      hint: "Drag to spin · tap a gift to see it",
      made: "Made on {d}",
      gifts0: "0 gifts under the tree", gifts1: "1 gift under the tree", giftsN: "{n} gifts under the tree",
      first: "Be the first to leave something.", waiting: "They open by themselves on December 25.", openedSub: "Tap a gift or scroll down to read them.",
      leave: "Leave a gift", makeYours: "Make yours", share: "Share", copied: "Link copied",
      days: "{n} days", day: "1 day", hm: "{h} h {m} min", untilD: "and {h} h until the gifts open (December 25)", untilH: "until the gifts open",
      merry: "Merry Christmas!", openNow: "The gifts are open.",
      wrapped: "Still wrapped", from: "From {n}", wrappedBody: "This gift opens by itself on December 25. Come back that day!",
      opened: "Opened!", inside: "Inside:", photo1: "1 photo", photoN: "{n} photos", audio1: "1 audio", audioN: "{n} audios", video1: "1 video", videoN: "{n} videos", text: "a message",
      yourName: "Your name", msg: "Your message", msgHint: "Write as much as you want. It will be read on December 25.",
      wrap: "Wrapping paper", add: "Add photos, videos or audio", addPhoto: "Photos", addVideo: "Video (30 s max)", addAudio: "Audio (30 s max)", record: "Record audio", stop: "Stop",
      put: "Put under the tree", cancel: "Cancel", close: "Close", remove: "Remove",
      tooLong: "“{f}” lasts more than 30 seconds. Trim it and try again.", badType: "“{f}” is not a supported photo, audio or video.", tooBig: "“{f}” is too big.",
      needSome: "Write a message or add a photo, audio or video.", needName: "Write your name.",
      uploading: "Wrapping… {p}%", sent: "Your gift is under the tree!", fail: "Couldn't save the gift. Check your connection and try again.",
      yours: "This is your tree. Share the link so people can leave you gifts.", del: "Remove gift", delQ: "Remove this gift from your tree?",
      notFound: "This tree doesn't exist or was deleted.", loading: "Loading…", readMore: "Read more", readLess: "Show less",
      micNo: "Couldn't use the microphone. You can upload an audio file instead.", recording: "Recording… {s}s",
      preview: "Preview: you're seeing the gifts open early (admin)."
    },
    es: {
      hint: "Arrastra para girar · toca un regalo para verlo",
      made: "Hecho el {d}",
      gifts0: "0 regalos bajo el árbol", gifts1: "1 regalo bajo el árbol", giftsN: "{n} regalos bajo el árbol",
      first: "Sé el primero en dejar algo.", waiting: "Se abren solos el 25 de diciembre.", openedSub: "Toca un regalo o baja para leerlos.",
      leave: "Dejar un regalo", makeYours: "Haz el tuyo", share: "Compartir", copied: "Enlace copiado",
      days: "{n} días", day: "1 día", hm: "{h} h {m} min", untilD: "y {h} h para abrir los regalos (25 de diciembre)", untilH: "para abrir los regalos",
      merry: "¡Feliz Navidad!", openNow: "Los regalos ya están abiertos.",
      wrapped: "Todavía envuelto", from: "De {n}", wrappedBody: "Este regalo se abre solo el 25 de diciembre. ¡Vuelve ese día!",
      opened: "¡Abierto!", inside: "Trae:", photo1: "1 foto", photoN: "{n} fotos", audio1: "1 audio", audioN: "{n} audios", video1: "1 video", videoN: "{n} videos", text: "un mensaje",
      yourName: "Tu nombre", msg: "Tu mensaje", msgHint: "Escribe todo lo que quieras. Se lee el 25 de diciembre.",
      wrap: "Papel de regalo", add: "Añade fotos, videos o audios", addPhoto: "Fotos", addVideo: "Video (máx. 30 s)", addAudio: "Audio (máx. 30 s)", record: "Grabar audio", stop: "Detener",
      put: "Poner bajo el árbol", cancel: "Cancelar", close: "Cerrar", remove: "Quitar",
      tooLong: "«{f}» dura más de 30 segundos. Recórtalo y vuelve a intentarlo.", badType: "«{f}» no es una foto, audio o video compatible.", tooBig: "«{f}» pesa demasiado.",
      needSome: "Escribe un mensaje o añade una foto, audio o video.", needName: "Escribe tu nombre.",
      uploading: "Envolviendo… {p}%", sent: "¡Tu regalo ya está bajo el árbol!", fail: "No se pudo guardar el regalo. Revisa tu conexión e inténtalo otra vez.",
      yours: "Este es tu árbol. Comparte el enlace para que te dejen regalos.", del: "Quitar regalo", delQ: "¿Quitar este regalo de tu árbol?",
      notFound: "Este árbol no existe o fue borrado.", loading: "Cargando…", readMore: "Leer más", readLess: "Ver menos",
      micNo: "No se pudo usar el micrófono. Puedes subir un archivo de audio.", recording: "Grabando… {s} s",
      preview: "Vista previa: estás viendo los regalos abiertos antes de tiempo (admin)."
    }
  };
  var MES = {
    en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    es: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"]
  };
  function guardado(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) { return null; } }
  var lang = guardado("hs_nav_lang") || ((navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en");
  if (!TX[lang]) lang = "en";
  var N = window.Navidad = {
    lang: lang,
    t: function (k, vars) {
      var s = (TX[N.lang] && TX[N.lang][k]) || TX.en[k] || k;
      if (vars) for (var v in vars) s = s.split("{" + v + "}").join(vars[v]);
      return s;
    },
    fecha: function (ms) {
      var d = new Date(ms), m = MES[N.lang][d.getMonth()];
      return N.lang === "es" ? d.getDate() + " de " + m + " de " + d.getFullYear() : m + " " + d.getDate() + ", " + d.getFullYear();
    },
    cambiar: function () { N.lang = N.lang === "es" ? "en" : "es"; guardado("hs_nav_lang", N.lang); location.reload(); },
    traducir: function (raiz) {
      document.documentElement.lang = N.lang;
      (raiz || document).querySelectorAll("[data-t]").forEach(function (e) { e.textContent = N.t(e.dataset.t); });
      (raiz || document).querySelectorAll("[data-tp]").forEach(function (e) { e.placeholder = N.t(e.dataset.tp); });
    },
    misArboles: function () { try { return JSON.parse(guardado("hs_nav_arboles") || "[]"); } catch (_) { return []; } },
    guardarArbol: function (a) {
      var l = N.misArboles().filter(function (x) { return x.id !== a.id; });
      l.unshift(a); guardado("hs_nav_arboles", JSON.stringify(l.slice(0, 20)));
    },
    api: async function (ruta, op) {
      var r = await fetch(ruta, Object.assign({ headers: { "content-type": "application/json" } }, op || {}));
      var d = null; try { d = await r.json(); } catch (_) {}
      if (!r.ok) { var e = new Error((d && d.error) || "Error " + r.status); e.status = r.status; throw e; }
      return d;
    },
    // Día de abrir en la hora local de quien mira.
    diaAbrir: function (creado) { return new Date(new Date(creado).getFullYear(), 11, 25); }
  };
})();
