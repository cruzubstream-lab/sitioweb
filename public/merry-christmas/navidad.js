/* Textos (English principal, Español, Português do Brasil) y utilidades de Merry Christmas. */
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
      opened: "Opened!", inside: "Inside:", photo1: "1 photo", photoN: "{n} photos", audio1: "1 audio", audioN: "{n} audios", video1: "1 video", videoN: "{n} videos",
      yourName: "Your name", msg: "Your message", msgHint: "Write as much as you want. It will be read on December 25.",
      wrap: "Wrapping", paper: "Paper color", pattern: "Pattern", ribbon: "Ribbon", custom: "Any color",
      add: "Photos, videos or audio", optional: "(optional)", addPhoto: "Photos", addVideo: "Video (30 s max)", addAudio: "Audio (30 s max)", record: "Record audio", stop: "Stop",
      put: "Put under the tree", cancel: "Cancel", close: "Close", remove: "Remove",
      tooLong: "“{f}” lasts more than 30 seconds. Trim it and try again.", badType: "“{f}” is not a supported photo, audio or video.", tooBig: "“{f}” is too big.",
      needSome: "Write a message or add a photo, audio or video.", needName: "Write your name.",
      uploading: "Wrapping… {p}%", sent: "Your gift is under the tree!", fail: "Couldn't save the gift. Check your connection and try again.",
      yours: "This is your tree. Share your link so people can leave you gifts.", del: "Remove gift", delQ: "Remove this gift from your tree?",
      notFound: "This tree doesn't exist or was deleted.", loading: "Loading…", readMore: "Read more", readLess: "Show less",
      micNo: "Couldn't use the microphone. You can upload an audio file instead.", recording: "Recording… {s}s",
      preview: "Preview: you're seeing the gifts open early (admin).",
      p_lisa: "Plain", p_rayas: "Stripes", p_lunares: "Polka dots", p_estrellas: "Stars", p_cuadros: "Plaid", p_copos: "Snowflakes", p_fresas: "Strawberries", p_zigzag: "Zigzag", p_corazones: "Hearts", p_brillos: "Sparkles",
      shape: "Tree shape", f_clasico: "Classic", f_pino: "Pine", f_espiral: "Spiral",
      shareT: "Share your tree", shareLink: "Your tree's link", download: "Download image", copy: "Copy link", shareBtn: "Share",
      imgLeave: "Leave me a gift", imgOpens: "Opens December 25", imgMake: "Make yours at hyrostudios.com",
      heroT: "Make your <b>tree</b>", heroP: "Share the link and your friends leave gifts under it: messages, photos, audio and videos. They all open by themselves on December 25.",
      treeName: "Your tree’s name (e.g. Anna’s tree)", makeTree: "Make my tree", yourTrees: "Your trees", noAccount: "No account needed to make a tree or leave gifts.",
      s1t: "Make your tree", s1p: "Pick a shape and a name. Lights, ornaments and strawberries included.",
      s2t: "Share your link", s2p: "Every tree has its own link and picture to send on WhatsApp, Discord or anywhere.",
      s3t: "They open on the 25th", s3p: "That day the gifts open by themselves and you see everything people left you.",
      langName: "English"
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
      opened: "¡Abierto!", inside: "Trae:", photo1: "1 foto", photoN: "{n} fotos", audio1: "1 audio", audioN: "{n} audios", video1: "1 video", videoN: "{n} videos",
      yourName: "Tu nombre", msg: "Tu mensaje", msgHint: "Escribe todo lo que quieras. Se lee el 25 de diciembre.",
      wrap: "Envoltura", paper: "Color del papel", pattern: "Diseño", ribbon: "Cinta", custom: "Cualquier color",
      add: "Fotos, videos o audios", optional: "(opcional)", addPhoto: "Fotos", addVideo: "Video (máx. 30 s)", addAudio: "Audio (máx. 30 s)", record: "Grabar audio", stop: "Detener",
      put: "Poner bajo el árbol", cancel: "Cancelar", close: "Cerrar", remove: "Quitar",
      tooLong: "«{f}» dura más de 30 segundos. Recórtalo y vuelve a intentarlo.", badType: "«{f}» no es una foto, audio o video compatible.", tooBig: "«{f}» pesa demasiado.",
      needSome: "Escribe un mensaje o añade una foto, audio o video.", needName: "Escribe tu nombre.",
      uploading: "Envolviendo… {p}%", sent: "¡Tu regalo ya está bajo el árbol!", fail: "No se pudo guardar el regalo. Revisa tu conexión e inténtalo otra vez.",
      yours: "Este es tu árbol. Comparte tu enlace para que te dejen regalos.", del: "Quitar regalo", delQ: "¿Quitar este regalo de tu árbol?",
      notFound: "Este árbol no existe o fue borrado.", loading: "Cargando…", readMore: "Leer más", readLess: "Ver menos",
      micNo: "No se pudo usar el micrófono. Puedes subir un archivo de audio.", recording: "Grabando… {s} s",
      preview: "Vista previa: estás viendo los regalos abiertos antes de tiempo (admin).",
      p_lisa: "Liso", p_rayas: "Rayas", p_lunares: "Lunares", p_estrellas: "Estrellas", p_cuadros: "Cuadros", p_copos: "Copos de nieve", p_fresas: "Fresas", p_zigzag: "Zigzag", p_corazones: "Corazones", p_brillos: "Brillos",
      shape: "Forma del árbol", f_clasico: "Clásico", f_pino: "Pino", f_espiral: "Espiral",
      shareT: "Comparte tu árbol", shareLink: "El enlace de tu árbol", download: "Descargar imagen", copy: "Copiar enlace", shareBtn: "Compartir",
      imgLeave: "Déjame un regalo", imgOpens: "Se abre el 25 de diciembre", imgMake: "Haz el tuyo en hyrostudios.com",
      heroT: "Haz tu <b>árbol</b>", heroP: "Comparte el enlace y tus amigos te dejan regalos debajo: mensajes, fotos, audios y videos. Todos se abren solos el 25 de diciembre.",
      treeName: "Nombre de tu árbol (ej. El árbol de Ana)", makeTree: "Crear mi árbol", yourTrees: "Tus árboles", noAccount: "No necesitas cuenta para crear un árbol ni para dejar regalos.",
      s1t: "Crea tu árbol", s1p: "Elige forma y nombre. Lleva luces, esferas y fresas.",
      s2t: "Comparte tu enlace", s2p: "Cada árbol tiene su propio enlace y su foto para mandar por WhatsApp, Discord o donde quieras.",
      s3t: "Se abren el 25", s3p: "Ese día los regalos se abren solos y ves todo lo que te dejaron.",
      langName: "Español"
    },
    pt: {
      hint: "Arraste para girar · toque em um presente para ver",
      made: "Criada em {d}",
      gifts0: "0 presentes debaixo da árvore", gifts1: "1 presente debaixo da árvore", giftsN: "{n} presentes debaixo da árvore",
      first: "Seja o primeiro a deixar algo.", waiting: "Eles abrem sozinhos em 25 de dezembro.", openedSub: "Toque em um presente ou role para ler.",
      leave: "Deixar um presente", makeYours: "Faça a sua", share: "Compartilhar", copied: "Link copiado",
      days: "{n} dias", day: "1 dia", hm: "{h} h {m} min", untilD: "e {h} h para abrir os presentes (25 de dezembro)", untilH: "para abrir os presentes",
      merry: "Feliz Natal!", openNow: "Os presentes já estão abertos.",
      wrapped: "Ainda embrulhado", from: "De {n}", wrappedBody: "Este presente abre sozinho em 25 de dezembro. Volte nesse dia!",
      opened: "Aberto!", inside: "Tem:", photo1: "1 foto", photoN: "{n} fotos", audio1: "1 áudio", audioN: "{n} áudios", video1: "1 vídeo", videoN: "{n} vídeos",
      yourName: "Seu nome", msg: "Sua mensagem", msgHint: "Escreva o quanto quiser. Ela será lida em 25 de dezembro.",
      wrap: "Embrulho", paper: "Cor do papel", pattern: "Estampa", ribbon: "Fita", custom: "Qualquer cor",
      add: "Fotos, vídeos ou áudios", optional: "(opcional)", addPhoto: "Fotos", addVideo: "Vídeo (máx. 30 s)", addAudio: "Áudio (máx. 30 s)", record: "Gravar áudio", stop: "Parar",
      put: "Colocar debaixo da árvore", cancel: "Cancelar", close: "Fechar", remove: "Remover",
      tooLong: "“{f}” tem mais de 30 segundos. Corte e tente de novo.", badType: "“{f}” não é uma foto, áudio ou vídeo compatível.", tooBig: "“{f}” é grande demais.",
      needSome: "Escreva uma mensagem ou adicione uma foto, áudio ou vídeo.", needName: "Escreva seu nome.",
      uploading: "Embrulhando… {p}%", sent: "Seu presente já está debaixo da árvore!", fail: "Não foi possível salvar o presente. Verifique sua conexão e tente de novo.",
      yours: "Esta é a sua árvore. Compartilhe seu link para te deixarem presentes.", del: "Remover presente", delQ: "Remover este presente da sua árvore?",
      notFound: "Esta árvore não existe ou foi apagada.", loading: "Carregando…", readMore: "Ler mais", readLess: "Ver menos",
      micNo: "Não foi possível usar o microfone. Você pode enviar um arquivo de áudio.", recording: "Gravando… {s} s",
      preview: "Prévia: você está vendo os presentes abertos antes da hora (admin).",
      p_lisa: "Liso", p_rayas: "Listras", p_lunares: "Bolinhas", p_estrellas: "Estrelas", p_cuadros: "Xadrez", p_copos: "Flocos de neve", p_fresas: "Morangos", p_zigzag: "Zigue-zague", p_corazones: "Corações", p_brillos: "Brilhos",
      shape: "Formato da árvore", f_clasico: "Clássica", f_pino: "Pinheiro", f_espiral: "Espiral",
      shareT: "Compartilhe sua árvore", shareLink: "O link da sua árvore", download: "Baixar imagem", copy: "Copiar link", shareBtn: "Compartilhar",
      imgLeave: "Me deixe um presente", imgOpens: "Abre em 25 de dezembro", imgMake: "Faça a sua em hyrostudios.com",
      heroT: "Monte sua <b>árvore</b>", heroP: "Compartilhe o link e seus amigos deixam presentes debaixo dela: mensagens, fotos, áudios e vídeos. Todos abrem sozinhos em 25 de dezembro.",
      treeName: "Nome da sua árvore (ex. A árvore da Ana)", makeTree: "Criar minha árvore", yourTrees: "Suas árvores", noAccount: "Não precisa de conta para criar uma árvore nem para deixar presentes.",
      s1t: "Crie sua árvore", s1p: "Escolha o formato e o nome. Vem com luzes, bolas e morangos.",
      s2t: "Compartilhe seu link", s2p: "Cada árvore tem seu próprio link e sua foto para mandar no WhatsApp, Discord ou onde quiser.",
      s3t: "Abrem no dia 25", s3p: "Nesse dia os presentes abrem sozinhos e você vê tudo o que deixaram.",
      langName: "Português"
    }
  };
  var MES = {
    en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
    es: ["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
    pt: ["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"]
  };
  function guardado(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (_) { return null; } }
  // El inglés es el idioma principal; se recuerda el que elija cada persona.
  var q = new URLSearchParams(location.search).get("lang");
  var lang = (q && TX[q]) ? q : (guardado("hs_nav_lang") || "en");
  if (!TX[lang]) lang = "en";
  if (q && TX[q]) guardado("hs_nav_lang", q);
  var N = window.Navidad = {
    lang: lang,
    t: function (k, vars) {
      var s = (TX[N.lang] && TX[N.lang][k]) || TX.en[k] || k;
      if (vars) for (var v in vars) s = s.split("{" + v + "}").join(vars[v]);
      return s;
    },
    fecha: function (ms) {
      var d = new Date(ms), m = MES[N.lang][d.getMonth()];
      return N.lang === "en" ? m + " " + d.getDate() + ", " + d.getFullYear() : d.getDate() + " de " + m + " de " + d.getFullYear();
    },
    // Selector de idioma (EN / ES / PT) en el elemento <select id="lang">.
    selector: function (sel) {
      sel.title = TX[N.lang].langName;
      sel.innerHTML = ["en", "es", "pt"].map(function (l) { return '<option value="' + l + '"' + (l === N.lang ? " selected" : "") + ">" + l.toUpperCase() + "</option>"; }).join("");
      sel.onchange = function () { guardado("hs_nav_lang", sel.value); var u = new URL(location.href); u.searchParams.delete("lang"); location.href = u.toString(); };
    },
    traducir: function (raiz) {
      document.documentElement.lang = N.lang === "pt" ? "pt-BR" : N.lang;
      (raiz || document).querySelectorAll("[data-t]").forEach(function (e) { e.textContent = N.t(e.dataset.t); });
      (raiz || document).querySelectorAll("[data-tp]").forEach(function (e) { e.placeholder = N.t(e.dataset.tp); e.setAttribute("aria-label", N.t(e.dataset.tp)); });
    },
    misArboles: function () { try { return JSON.parse(guardado("hs_nav_arboles") || "[]"); } catch (_) { return []; } },
    guardarArbol: function (a) {
      var l = N.misArboles().filter(function (x) { return x.id !== a.id; });
      l.unshift(a); guardado("hs_nav_arboles", JSON.stringify(l.slice(0, 20)));
    },
    api: async function (ruta, op) {
      op = op || {};
      op.headers = Object.assign({ "content-type": "application/json", "x-lang": N.lang }, op.headers || {});
      var r = await fetch(ruta, op);
      var d = null; try { d = await r.json(); } catch (_) {}
      if (!r.ok) { var e = new Error((d && d.error) || "Error " + r.status); e.status = r.status; throw e; }
      return d;
    },
    // Día de abrir en la hora local de quien mira.
    diaAbrir: function (creado) { return new Date(new Date(creado).getFullYear(), 11, 25); },

    // Imagen para compartir el árbol: foto 3D + nombre + enlace. ancho × alto (1080×1350 o 1200×630).
    imagen: async function (arbol3d, nombre, enlace, ancho, alto) {
      try { await document.fonts.ready; } catch (_) {}
      var c = document.createElement("canvas"); c.width = ancho; c.height = alto;
      var x = c.getContext("2d"), horizontal = ancho > alto;
      x.fillStyle = "#e8ebe5"; x.fillRect(0, 0, ancho, alto);
      var serif = "Fraunces, Georgia, serif", sans = '"DM Sans", system-ui, sans-serif';
      function ajustar(txt, max, tam, fuente) {
        var t = tam; x.font = fuente.replace("{t}", t);
        while (x.measureText(txt).width > max && t > 20) { t -= 2; x.font = fuente.replace("{t}", t); }
        return t;
      }
      if (horizontal) {
        var foto = arbol3d.captura(alto, alto);
        x.drawImage(foto, ancho - alto - 10, 0, alto, alto);
        var izq = 64, w = ancho - alto - 60;
        x.fillStyle = "#e0344a"; x.font = "italic 500 40px " + serif; x.fillText("Merry Christmas", izq, 110);
        x.fillStyle = "#1c2620"; ajustar(nombre, w, 76, "italic 400 {t}px " + serif); x.fillText(nombre, izq, 230);
        x.font = "500 34px " + sans; x.fillText(N.t("imgLeave") + " 🎁", izq, 320);
        x.fillStyle = "#5b665e"; x.font = "400 28px " + sans; x.fillText(N.t("imgOpens"), izq, 370);
        x.fillStyle = "#21392c"; ajustar(enlace, w, 26, "700 {t}px " + sans); x.fillText(enlace, izq, alto - 70);
      } else {
        var lado = ancho;
        var f2 = arbol3d.captura(lado, lado);
        x.drawImage(f2, 0, 40, lado, lado);
        x.textAlign = "center";
        x.fillStyle = "#e0344a"; x.font = "italic 500 54px " + serif; x.fillText("Merry Christmas", ancho / 2, 92);
        x.fillStyle = "#1c2620"; ajustar(nombre, ancho - 120, 84, "italic 400 {t}px " + serif); x.fillText(nombre, ancho / 2, lado + 70);
        x.font = "500 40px " + sans; x.fillText(N.t("imgLeave") + " 🎁 · " + N.t("imgOpens"), ancho / 2, lado + 140, ancho - 80);
        x.fillStyle = "#21392c"; ajustar(enlace, ancho - 120, 32, "700 {t}px " + sans); x.fillText(enlace, ancho / 2, lado + 196);
        x.fillStyle = "#5b665e"; x.font = "400 26px " + sans; x.fillText(N.t("imgMake"), ancho / 2, alto - 24);
      }
      return c;
    }
  };
})();
