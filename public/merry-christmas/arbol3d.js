/* Árbol de Navidad 3D con fresas y regalos (Three.js r128).
   Uso: const a = Arbol3D(contenedor, { forma: "clasico" | "pino" | "espiral", alTocarRegalo(regalo) {} });
        a.ponerRegalos(lista); a.abrir(); a.setForma("pino"); a.captura(1080, 1080) → canvas
   Envolturas.dibujar(ctx, tam, papel, patron, cinta) dibuja el papel de regalo (también para las muestras). */
(function () {
  "use strict";

  /* ---------- papel de regalo ---------- */
  function estrella(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    c.closePath(); c.fill();
  }
  function corazon(c, x, y, r) {
    c.beginPath();
    c.moveTo(x, y + r * 0.9);
    c.bezierCurveTo(x - r * 1.4, y - r * 0.1, x - r * 0.6, y - r * 1.1, x, y - r * 0.35);
    c.bezierCurveTo(x + r * 0.6, y - r * 1.1, x + r * 1.4, y - r * 0.1, x, y + r * 0.9);
    c.fill();
  }
  var Envolturas = window.Envolturas = {
    PATRONES: ["lisa", "rayas", "lunares", "estrellas", "cuadros", "copos", "fresas", "zigzag", "corazones", "brillos"],
    leer: function (v) {
      var p = String(v || "").split("|");
      return { papel: /^#[0-9a-f]{6}$/i.test(p[0]) ? p[0] : "#e0344a", patron: Envolturas.PATRONES.indexOf(p[1]) >= 0 ? p[1] : "lisa", cinta: /^#[0-9a-f]{6}$/i.test(p[2]) ? p[2] : "#f6f1e6" };
    },
    dibujar: function (c, S, papel, patron, cinta) {
      c.fillStyle = papel; c.fillRect(0, 0, S, S);
      c.fillStyle = cinta; c.strokeStyle = cinta;
      var u = S / 8, i, j, k;
      if (patron === "rayas") {
        c.lineWidth = u * 0.7;
        for (i = -8; i < 16; i++) { c.beginPath(); c.moveTo(i * u * 1.6, 0); c.lineTo(i * u * 1.6 + S, S); c.stroke(); }
      } else if (patron === "lunares") {
        for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) { c.beginPath(); c.arc((i + (j % 2) * 0.5 + 0.25) * S / 4, (j + 0.5) * S / 4, u * 0.42, 0, 7); c.fill(); }
      } else if (patron === "estrellas") {
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) estrella(c, (i + (j % 2) * 0.5 + 0.25) * S / 3, (j + 0.5) * S / 3, u * 0.75);
      } else if (patron === "cuadros") {
        c.globalAlpha = 0.45;
        for (i = 0; i < 4; i++) { c.fillRect(i * S / 4 + u * 0.4, 0, u * 0.9, S); c.fillRect(0, i * S / 4 + u * 0.4, S, u * 0.9); }
        c.globalAlpha = 0.9; c.lineWidth = Math.max(1, u * 0.12);
        for (i = 0; i < 4; i++) { c.beginPath(); c.moveTo(i * S / 4 + u * 1.6, 0); c.lineTo(i * S / 4 + u * 1.6, S); c.moveTo(0, i * S / 4 + u * 1.6); c.lineTo(S, i * S / 4 + u * 1.6); c.stroke(); }
        c.globalAlpha = 1;
      } else if (patron === "copos") {
        c.lineWidth = Math.max(1, u * 0.14); c.lineCap = "round";
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
          var x = (i + (j % 2) * 0.5 + 0.25) * S / 3, y = (j + 0.5) * S / 3, r = u * 0.8;
          for (k = 0; k < 6; k++) {
            var a = k * Math.PI / 3, ex = x + Math.cos(a) * r, ey = y + Math.sin(a) * r;
            c.beginPath(); c.moveTo(x, y); c.lineTo(ex, ey);
            var mx = x + Math.cos(a) * r * 0.6, my = y + Math.sin(a) * r * 0.6;
            c.moveTo(mx, my); c.lineTo(mx + Math.cos(a + 0.7) * r * 0.3, my + Math.sin(a + 0.7) * r * 0.3);
            c.moveTo(mx, my); c.lineTo(mx + Math.cos(a - 0.7) * r * 0.3, my + Math.sin(a - 0.7) * r * 0.3);
            c.stroke();
          }
        }
      } else if (patron === "fresas") {
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) {
          var fx = (i + (j % 2) * 0.5 + 0.25) * S / 3, fy = (j + 0.5) * S / 3, fr = u * 0.6;
          c.fillStyle = "#d92b3a"; c.beginPath(); c.moveTo(fx - fr, fy - fr * 0.3);
          c.quadraticCurveTo(fx - fr, fy + fr * 0.9, fx, fy + fr * 1.3); c.quadraticCurveTo(fx + fr, fy + fr * 0.9, fx + fr, fy - fr * 0.3);
          c.quadraticCurveTo(fx, fy - fr * 0.8, fx - fr, fy - fr * 0.3); c.fill();
          c.fillStyle = "#3f8a3a"; estrella(c, fx, fy - fr * 0.45, fr * 0.6);
          c.fillStyle = "#f5d36a";
          for (k = 0; k < 4; k++) { c.beginPath(); c.arc(fx + (k % 2 ? 0.35 : -0.35) * fr, fy + (k < 2 ? 0.2 : 0.65) * fr, fr * 0.08, 0, 7); c.fill(); }
        }
      } else if (patron === "zigzag") {
        c.lineWidth = u * 0.4; c.lineJoin = "miter";
        for (j = 0; j < 4; j++) {
          c.beginPath();
          for (i = 0; i <= 8; i++) c.lineTo(i * S / 8, (j + 0.5) * S / 4 + (i % 2 ? -u * 0.6 : u * 0.6));
          c.stroke();
        }
      } else if (patron === "corazones") {
        for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) corazon(c, (i + (j % 2) * 0.5 + 0.25) * S / 3, (j + 0.5) * S / 3, u * 0.6);
      } else if (patron === "brillos") {
        [[0.15, 0.2, 1], [0.6, 0.12, 0.6], [0.85, 0.45, 0.9], [0.35, 0.55, 0.7], [0.12, 0.82, 0.8], [0.62, 0.8, 1], [0.9, 0.9, 0.5], [0.45, 0.3, 0.45]].forEach(function (p) {
          var x = p[0] * S, y = p[1] * S, r = u * 0.9 * p[2];
          c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r * 0.5, y); c.quadraticCurveTo(x, y, x, y + r);
          c.quadraticCurveTo(x, y, x - r * 0.5, y); c.quadraticCurveTo(x, y, x, y - r); c.fill();
        });
      }
    }
  };

  window.Arbol3D = function (stage, op) {
    op = op || {};
    var T3 = window.THREE;
    var renderer = new T3.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputEncoding = T3.sRGBEncoding;
    renderer.shadowMap.enabled = true;
    stage.prepend(renderer.domElement);
    var scene = new T3.Scene();
    var camera = new T3.PerspectiveCamera(34, 1, 0.1, 100);
    scene.add(new T3.HemisphereLight(0xffffff, 0xb9c4b5, 0.85));
    var sun = new T3.DirectionalLight(0xffffff, 0.85);
    sun.position.set(3, 7, 5); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
    scene.add(sun);
    var world = new T3.Group(); scene.add(world);
    // Los colores se escriben tal como se ven en pantalla (sRGB).
    function M(c, o) { return new T3.MeshStandardMaterial(Object.assign({ color: new T3.Color(c).convertSRGBToLinear(), roughness: 0.55, metalness: 0.05 }, o || {})); }

    var disc = new T3.Mesh(new T3.CylinderGeometry(3.1, 3.15, 0.22, 72), M(0xf4f6f1, { roughness: 0.95 }));
    disc.position.y = -0.11; disc.receiveShadow = true; world.add(disc);

    function strawberry(s) {
      var g = new T3.Group();
      var geo = new T3.SphereGeometry(1, 22, 16), p = geo.attributes.position;
      for (var i = 0; i < p.count; i++) {
        var y = p.getY(i), kk = y < 0 ? 1 + y * 0.55 : 1 - y * y * 0.12;
        p.setX(i, p.getX(i) * kk); p.setZ(i, p.getZ(i) * kk); p.setY(i, y * 1.1);
      }
      geo.computeVertexNormals();
      var body = new T3.Mesh(geo, M(0xd92b3a, { roughness: 0.35 })); body.castShadow = true; g.add(body);
      var seedM = M(0xf5d36a, { roughness: 0.6 }), seedG = new T3.SphereGeometry(0.055, 6, 4);
      for (var j = 0; j < 26; j++) {
        var v = Math.acos(1 - 1.7 * ((j + 0.5) / 26)), u = j * 2.4;
        var x = Math.sin(v) * Math.cos(u), yy = Math.cos(v), z = Math.sin(v) * Math.sin(u);
        var k2 = yy < 0 ? 1 + yy * 0.55 : 1 - yy * yy * 0.12;
        var sd = new T3.Mesh(seedG, seedM); sd.position.set(x * k2 * 1.01, yy * 1.1 * 1.01, z * k2 * 1.01); g.add(sd);
      }
      var leafM = M(0x3f8a3a, { roughness: 0.6 }), leafG = new T3.ConeGeometry(0.28, 0.75, 4);
      for (j = 0; j < 5; j++) {
        var l = new T3.Mesh(leafG, leafM), aa = j / 5 * Math.PI * 2;
        l.position.set(Math.cos(aa) * 0.3, 1.0, Math.sin(aa) * 0.3); l.scale.set(1, 1, 0.35);
        l.lookAt(Math.cos(aa) * 2, 0.6, Math.sin(aa) * 2); l.rotateX(Math.PI / 2); g.add(l);
      }
      var stem = new T3.Mesh(new T3.CylinderGeometry(0.05, 0.07, 0.35, 8), leafM); stem.position.y = 1.2; g.add(stem);
      g.scale.setScalar(s); return g;
    }
    [[2.45, 0.4, 0.16], [2.2, 2.6, 0.12], [2.55, 4.3, 0.14], [2.3, 5.6, 0.11]].forEach(function (q) {
      var f = strawberry(q[2]); f.position.set(Math.cos(q[1]) * q[0], q[2] * 0.9, Math.sin(q[1]) * q[0]);
      f.rotation.z = 0.5; f.rotation.y = q[1]; world.add(f);
    });

    /* ---------- las 3 formas ---------- */
    var LC = [0xff4d5e, 0xffd34d, 0x5aa8ff, 0xff8ad1, 0xfff6d8];
    var OC = [0xd8a94a, 0xf0ede4, 0x9db59a, 0xd9876f, 0xc9b38a];
    var bulbGeo = new T3.SphereGeometry(0.032, 8, 6), ballG = new T3.SphereGeometry(1, 18, 14);
    var arbol = null, lights = [], swingers = [], top = null;
    function luz(g, x, y, z, i) {
      var b = new T3.Mesh(bulbGeo, new T3.MeshStandardMaterial({ color: LC[i % 5], emissive: LC[i % 5], emissiveIntensity: 0.8 }));
      b.position.set(x, y, z); g.add(b); lights.push(b);
    }
    function adorno(g, x, y, z, i, tam, ang) {
      var o;
      if (i % 2 === 0) { o = strawberry(tam * 1.05); o.rotation.y = -ang; }
      else { o = new T3.Mesh(ballG, M(OC[i % 5], { metalness: 0.35, roughness: 0.3 })); o.scale.setScalar(tam); o.castShadow = true; }
      o.position.set(x, y, z); o.userData.ph = Math.random() * 6; g.add(o); swingers.push(o);
    }
    function tronco(g, alto) {
      var t = new T3.Mesh(new T3.CylinderGeometry(0.17, 0.2, alto, 20), M(0x4a2f22));
      t.position.y = alto / 2; t.castShadow = true; g.add(t);
    }
    var FORMAS = {
      clasico: function (g) {
        tronco(g, 0.55);
        var N = 7, Y0 = 0.62, STEP = 0.34, H = 0.42, verde = M(0x2b5a42, { roughness: 0.45 }), rim = [], i, k;
        function R(i) { return 1.35 * (1 - i / (N + 0.7)); }
        for (i = 0; i < N; i++) {
          var r = R(i), y = Y0 + i * STEP;
          var t = new T3.Mesh(new T3.CylinderGeometry(r * 0.6, r, H, 56), verde); t.position.y = y; t.castShadow = true; g.add(t);
          var lip = new T3.Mesh(new T3.TorusGeometry(r - 0.02, 0.045, 10, 56), verde); lip.rotation.x = Math.PI / 2; lip.position.y = y - H / 2 + 0.03; g.add(lip);
          rim.push(y - H / 2 + 0.03);
        }
        for (i = 0; i < N; i++) {
          var rr = R(i) + 0.04, n = Math.round(14 + rr * 16);
          for (k = 0; k < n; k++) { var a = i * 0.7 + k / n * Math.PI * 2; luz(g, Math.cos(a) * rr, rim[i] - 0.02 - Math.abs(Math.sin(a * 3)) * 0.05, Math.sin(a) * rr, k); }
        }
        for (i = 0; i < N - 1; i++) {
          var r3 = R(i), nn = Math.max(3, Math.round(r3 * 6));
          for (k = 0; k < nn; k++) { var a3 = i * 1.3 + k / nn * Math.PI * 2 + 0.35; adorno(g, Math.cos(a3) * (r3 + 0.06), rim[i] - 0.1, Math.sin(a3) * (r3 + 0.06), k + i, 0.07 + r3 * 0.025, a3); }
        }
        return Y0 + (N - 1) * STEP + H / 2 + 0.2;
      },
      pino: function (g) {
        tronco(g, 0.6);
        var N = 6, verde = M(0x1f4d36, { roughness: 0.7, flatShading: true }), base = [], i, k;
        function R(i) { return 1.5 * (1 - i / (N + 0.4)); }
        for (i = 0; i < N; i++) {
          var r = R(i), h = 1.05 - i * 0.06, b = 0.45 + i * 0.4;
          var c = new T3.Mesh(new T3.ConeGeometry(r, h, 11, 1), verde); c.position.y = b + h / 2; c.castShadow = true; c.rotation.y = i * 0.5; g.add(c);
          base.push([b, r, h]);
        }
        for (i = 0; i < N; i++) {
          var rr = base[i][1] * 0.97, n = Math.round(12 + rr * 14);
          for (k = 0; k < n; k++) { var a = i * 0.9 + k / n * Math.PI * 2; luz(g, Math.cos(a) * rr, base[i][0] + 0.06, Math.sin(a) * rr, k + i); }
          var nn = Math.max(3, Math.round(rr * 5));
          for (k = 0; k < nn; k++) { var a3 = i * 1.1 + k / nn * Math.PI * 2 + 0.3; adorno(g, Math.cos(a3) * (rr + 0.03), base[i][0] - 0.05, Math.sin(a3) * (rr + 0.03), k + i, 0.07 + rr * 0.025, a3); }
        }
        var u = base[N - 1];
        return u[0] + u[2] + 0.12;
      },
      espiral: function (g) {
        var poste = new T3.Mesh(new T3.CylinderGeometry(0.05, 0.08, 2.9, 12), M(0x6b4a2f)); poste.position.y = 1.45; poste.castShadow = true; g.add(poste);
        var vueltas = 5.5, i;
        function P(t) { var a = t * vueltas * Math.PI * 2, r = 1.35 * (1 - t) + 0.07; return new T3.Vector3(Math.cos(a) * r, 0.4 + t * 2.5, Math.sin(a) * r); }
        var curva = new T3.CatmullRomCurve3(Array.from({ length: 241 }, function (_, k) { return P(k / 240); }));
        var tubo = new T3.Mesh(new T3.TubeGeometry(curva, 420, 0.11, 12, false), M(0x2f6b4b, { roughness: 0.45 }));
        tubo.castShadow = true; g.add(tubo);
        for (i = 0; i < 150; i++) {
          var t = i / 150, p = P(t), a = t * vueltas * Math.PI * 2, rr = Math.hypot(p.x, p.z) + 0.12;
          luz(g, Math.cos(a) * rr, p.y + 0.06, Math.sin(a) * rr, i);
        }
        for (i = 0; i < 22; i++) {
          var t2 = 0.03 + i / 24 * 0.9, p2 = P(t2), a2 = t2 * vueltas * Math.PI * 2, r2 = Math.hypot(p2.x, p2.z) + 0.05;
          adorno(g, Math.cos(a2) * r2, p2.y - 0.16, Math.sin(a2) * r2, i, 0.06 + (1 - t2) * 0.05, a2);
        }
        return 3.05;
      }
    };
    function setForma(forma) {
      if (!FORMAS[forma]) forma = "clasico";
      if (arbol) world.remove(arbol);
      lights = []; swingers = [];
      arbol = new T3.Group();
      var alto = FORMAS[forma](arbol);
      top = strawberry(0.2); top.position.y = alto; arbol.add(top);
      world.add(arbol);
    }
    setForma(op.forma);

    /* ---------- regalos ---------- */
    var texturas = {};
    function textura(env) {
      if (texturas[env]) return texturas[env];
      var e = Envolturas.leer(env), cv = document.createElement("canvas"); cv.width = cv.height = 256;
      Envolturas.dibujar(cv.getContext("2d"), 256, e.papel, e.patron, e.cinta);
      var tx = new T3.CanvasTexture(cv); tx.encoding = T3.sRGBEncoding; tx.anisotropy = 4;
      return (texturas[env] = tx);
    }
    var giftMeshes = [], abiertos = false;
    function makeGift(g, i) {
      var e = Envolturas.leer(g.color), grp = new T3.Group();
      var s = 0.3 + ((i * 37) % 5) * 0.035, hgt = s * (0.75 + ((i * 13) % 3) * 0.15);
      var paper = M(0xffffff, { roughness: 0.6, map: textura(g.color) }), rib = M(e.cinta, { roughness: 0.35, metalness: 0.25 });
      var box = new T3.Mesh(new T3.BoxGeometry(s, hgt, s), paper); box.position.y = hgt / 2; box.castShadow = true; grp.add(box);
      var rb1 = new T3.Mesh(new T3.BoxGeometry(s * 1.01, hgt * 1.01, s * 0.16), rib); rb1.position.y = hgt / 2; grp.add(rb1);
      var rb2 = rb1.clone(); rb2.rotation.y = Math.PI / 2; grp.add(rb2);
      var lid = new T3.Group(); lid.position.y = hgt;
      var lm = new T3.Mesh(new T3.BoxGeometry(s * 1.1, s * 0.16, s * 1.1), paper); lm.position.y = s * 0.08; lm.castShadow = true; lid.add(lm);
      var l1 = new T3.Mesh(new T3.BoxGeometry(s * 1.12, s * 0.17, s * 0.16), rib); l1.position.y = s * 0.08; lid.add(l1);
      var l2 = l1.clone(); l2.rotation.y = Math.PI / 2; lid.add(l2);
      var bow = new T3.Mesh(new T3.TorusKnotGeometry(s * 0.12, s * 0.04, 40, 6, 2, 3), rib); bow.position.y = s * 0.24; lid.add(bow);
      grp.add(lid);
      var pop = strawberry(s * 0.22); pop.position.y = hgt * 0.4; pop.visible = false; grp.add(pop);
      var ring = Math.floor(i / 12), a = i * 2.399 + 0.6, r = Math.min(1.7 + (i % 3) * 0.34 + ring * 0.1, 2.85);
      grp.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); grp.rotation.y = a * 1.7;
      grp.userData = { g: g, lid: lid, pop: pop, hgt: hgt, t: -1, drop: 1 };
      [box, rb1, rb2, lm, l1, l2, bow].forEach(function (m) { m.userData.gift = grp; });
      world.add(grp); giftMeshes.push(grp);
      return grp;
    }
    var MAX3D = 60;
    function ponerRegalos(lista) {
      var ids = {}; lista.slice(0, MAX3D).forEach(function (g) { ids[g.id] = g; });
      for (var i = giftMeshes.length - 1; i >= 0; i--) {
        var gm = giftMeshes[i], nuevo = ids[gm.userData.g.id];
        if (!nuevo || nuevo.color !== gm.userData.g.color) { world.remove(gm); giftMeshes.splice(i, 1); }
        else { gm.userData.g = nuevo; delete ids[nuevo.id]; }
      }
      lista.slice(0, MAX3D).forEach(function (g) {
        if (ids[g.id]) { var m = makeGift(g, giftMeshes.length); if (abiertos) m.userData.t = 0.3; }
      });
    }
    function abrir() {
      if (abiertos) return;
      abiertos = true;
      giftMeshes.forEach(function (m, i) { if (m.userData.t < 0) m.userData.t = -i * 0.2; });
    }

    /* ---------- interacción ---------- */
    var rotY = 0, vel = 0.0025, drag = null, moved = 0, cv = renderer.domElement;
    cv.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, r: rotY }; moved = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", function (e) { if (!drag) return; var dx = e.clientX - drag.x; moved = Math.max(moved, Math.abs(dx)); rotY = drag.r + dx * 0.01; vel = 0; });
    cv.addEventListener("pointerup", function (e) { if (drag && moved < 6) pick(e); drag = null; setTimeout(function () { vel = 0.0025; }, 2500); });
    var ray = new T3.Raycaster(), mv = new T3.Vector2();
    function pick(e) {
      var b = cv.getBoundingClientRect();
      mv.set((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1);
      ray.setFromCamera(mv, camera);
      var hits = ray.intersectObjects(giftMeshes, true);
      for (var i = 0; i < hits.length; i++) if (hits[i].object.userData.gift) { if (op.alTocarRegalo) op.alTocarRegalo(hits[i].object.userData.gift.userData.g); return; }
    }

    /* ---------- nieve ---------- */
    var SN = 260, sp = new Float32Array(SN * 3), snowG = new T3.BufferGeometry();
    for (var i = 0; i < SN; i++) { sp[i * 3] = (Math.random() - 0.5) * 9; sp[i * 3 + 1] = Math.random() * 6; sp[i * 3 + 2] = (Math.random() - 0.5) * 6; }
    snowG.setAttribute("position", new T3.BufferAttribute(sp, 3));
    scene.add(new T3.Points(snowG, new T3.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.85 })));

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function encuadre(w, h) {
      camera.aspect = w / h;
      camera.position.set(0, 3.4, w / h < 0.8 ? 11.5 : 9.2); camera.lookAt(0, 1.45, 0);
      camera.updateProjectionMatrix();
    }
    function resize() {
      var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); encuadre(w, h);
    }
    var ro = new ResizeObserver(resize); ro.observe(stage); resize();

    // Foto del árbol, a la medida pedida.
    function captura(w, h) {
      var pr = renderer.getPixelRatio();
      renderer.setPixelRatio(1); renderer.setSize(w, h, false); encuadre(w, h);
      renderer.render(scene, camera);
      var out = document.createElement("canvas"); out.width = w; out.height = h;
      out.getContext("2d").drawImage(renderer.domElement, 0, 0, w, h);
      renderer.setPixelRatio(pr); resize();
      return out;
    }

    var last = performance.now(), TT = 0;
    function loop(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now; TT += dt;
      if (!reduce) {
        rotY += vel;
        swingers.forEach(function (o) { o.rotation.z = Math.sin(TT * 1.6 + o.userData.ph) * 0.12; });
        lights.forEach(function (l, i) { l.material.emissiveIntensity = 0.5 + 0.5 * Math.max(0, Math.sin(TT * 2 + i * 1.7)); });
        for (var i = 0; i < SN; i++) { sp[i * 3 + 1] -= dt * 0.35; sp[i * 3] += Math.sin(TT + i) * dt * 0.05; if (sp[i * 3 + 1] < 0) sp[i * 3 + 1] = 6; }
        snowG.attributes.position.needsUpdate = true;
        if (top) top.rotation.y += dt * 0.6;
      }
      world.rotation.y = rotY;
      giftMeshes.forEach(function (m) {
        var u = m.userData;
        if (u.drop > 0) { u.drop = reduce ? 0 : Math.max(0, u.drop - dt * 2.2); m.position.y = u.drop * u.drop * 2.5; }
        if (abiertos) {
          u.t += dt; var k = reduce ? 1 : Math.min(1, Math.max(0, u.t) / 1.1);
          if (k > 0) {
            u.lid.position.y = u.hgt + k * 0.7; u.lid.rotation.x = k * 1.1; u.lid.rotation.z = k * 0.4; u.lid.position.x = k * 0.25;
            u.pop.visible = true; u.pop.position.y = u.hgt * 0.4 + k * u.hgt * 0.85; u.pop.rotation.y = TT * 1.5;
          }
        }
      });
      renderer.render(scene, camera);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
    return { ponerRegalos: ponerRegalos, abrir: abrir, setForma: setForma, captura: captura };
  };
})();
