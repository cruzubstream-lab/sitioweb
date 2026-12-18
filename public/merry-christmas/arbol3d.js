/* Árbol de Navidad 3D con fresas y regalos (Three.js r128).
   Uso: const a = Arbol3D(contenedor, { alTocarRegalo(regalo) {} });
        a.ponerRegalos(lista); a.abrir(); */
(function () {
  "use strict";
  window.Arbol3D = function (stage, op) {
    op = op || {};
    var T3 = window.THREE;
    var renderer = new T3.WebGLRenderer({ antialias: true, alpha: true });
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
    function M(c, o) { return new T3.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.55, metalness: 0.05 }, o || {})); }

    var disc = new T3.Mesh(new T3.CylinderGeometry(3.1, 3.15, 0.22, 72), M(0xeef0ea, { roughness: 0.95 }));
    disc.position.y = -0.11; disc.receiveShadow = true; world.add(disc);
    var trunk = new T3.Mesh(new T3.CylinderGeometry(0.17, 0.2, 0.55, 20), M(0x4a2f22));
    trunk.position.y = 0.27; trunk.castShadow = true; world.add(trunk);

    var N = 7, Y0 = 0.62, STEP = 0.34, H = 0.42;
    function tierR(i) { return 1.35 * (1 - i / (N + 0.7)); }
    var green = M(0x2b5a42, { roughness: 0.45 });
    var rimY = [];
    for (var i = 0; i < N; i++) {
      var r = tierR(i), y = Y0 + i * STEP;
      var t = new T3.Mesh(new T3.CylinderGeometry(r * 0.6, r, H, 56), green);
      t.position.y = y; t.castShadow = true; world.add(t);
      var lip = new T3.Mesh(new T3.TorusGeometry(r - 0.02, 0.045, 10, 56), green);
      lip.rotation.x = Math.PI / 2; lip.position.y = y - H / 2 + 0.03; world.add(lip);
      rimY.push(y - H / 2 + 0.03);
    }

    var LC = [0xff4d5e, 0xffd34d, 0x5aa8ff, 0xff8ad1, 0xfff6d8];
    var lights = [], bulbGeo = new T3.SphereGeometry(0.032, 8, 6);
    for (i = 0; i < N; i++) {
      var rr = tierR(i) + 0.04, n = Math.round(14 + rr * 16), off = i * 0.7;
      for (var k = 0; k < n; k++) {
        var a = off + k / n * Math.PI * 2;
        var b = new T3.Mesh(bulbGeo, new T3.MeshStandardMaterial({ color: LC[k % 5], emissive: LC[k % 5], emissiveIntensity: 0.8 }));
        b.position.set(Math.cos(a) * rr, rimY[i] - 0.02 - Math.abs(Math.sin(a * 3)) * 0.05, Math.sin(a) * rr);
        world.add(b); lights.push(b);
      }
    }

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

    var OC = [0xd8a94a, 0xf0ede4, 0x9db59a, 0xd9876f, 0xc9b38a];
    var ballG = new T3.SphereGeometry(1, 18, 14), swingers = [];
    for (i = 0; i < N - 1; i++) {
      var r3 = tierR(i), nn = Math.max(3, Math.round(r3 * 6));
      for (k = 0; k < nn; k++) {
        var a3 = i * 1.3 + k / nn * Math.PI * 2 + 0.35, o;
        if ((k + i) % 2 === 0) { o = strawberry(0.075 + r3 * 0.03); o.rotation.y = -a3; }
        else { o = new T3.Mesh(ballG, M(OC[(k + i) % 5], { metalness: 0.35, roughness: 0.3 })); o.scale.setScalar(0.07 + r3 * 0.02); o.castShadow = true; }
        o.position.set(Math.cos(a3) * (r3 + 0.06), rimY[i] - 0.1, Math.sin(a3) * (r3 + 0.06));
        o.userData.ph = Math.random() * 6; world.add(o); swingers.push(o);
      }
    }
    var top = strawberry(0.2); top.position.y = Y0 + (N - 1) * STEP + H / 2 + 0.2; world.add(top);
    [[2.45, 0.4, 0.16], [2.2, 2.6, 0.12], [2.55, 4.3, 0.14], [2.3, 5.6, 0.11]].forEach(function (q) {
      var f = strawberry(q[2]); f.position.set(Math.cos(q[1]) * q[0], q[2] * 0.9, Math.sin(q[1]) * q[0]);
      f.rotation.z = 0.5; f.rotation.y = q[1]; world.add(f);
    });

    /* regalos */
    var giftMeshes = [], abiertos = false;
    function colorOk(c) { return /^#[0-9a-f]{6}$/i.test(c) ? c : "#e0344a"; }
    function makeGift(g, i) {
      var grp = new T3.Group();
      var s = 0.3 + ((i * 37) % 5) * 0.035, hgt = s * (0.75 + ((i * 13) % 3) * 0.15);
      var paper = M(new T3.Color(colorOk(g.color)), { roughness: 0.6 }), rib = M(0xf6f1e6, { roughness: 0.4, metalness: 0.2 });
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
      var ring = Math.floor(i / 12), a = i * 2.399 + 0.6, r = Math.min(1.55 + (i % 3) * 0.36 + ring * 0.12, 2.85);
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
        var gm = giftMeshes[i];
        if (!ids[gm.userData.g.id]) { world.remove(gm); giftMeshes.splice(i, 1); }
        else { gm.userData.g = ids[gm.userData.g.id]; delete ids[gm.userData.g.id]; }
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

    /* interacción */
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

    /* nieve */
    var SN = 260, sp = new Float32Array(SN * 3), snowG = new T3.BufferGeometry();
    for (i = 0; i < SN; i++) { sp[i * 3] = (Math.random() - 0.5) * 9; sp[i * 3 + 1] = Math.random() * 6; sp[i * 3 + 2] = (Math.random() - 0.5) * 6; }
    snowG.setAttribute("position", new T3.BufferAttribute(sp, 3));
    scene.add(new T3.Points(snowG, new T3.PointsMaterial({ color: 0xffffff, size: 0.045, transparent: true, opacity: 0.85 })));

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    function resize() {
      var w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.position.set(0, 3.4, w / h < 0.8 ? 11.5 : 9.2); camera.lookAt(0, 1.45, 0);
      camera.updateProjectionMatrix();
    }
    var ro = new ResizeObserver(resize); ro.observe(stage); resize();
    var last = performance.now(), TT = 0;
    function loop(now) {
      var dt = Math.min(0.05, (now - last) / 1000); last = now; TT += dt;
      if (!reduce) {
        rotY += vel;
        swingers.forEach(function (o) { o.rotation.z = Math.sin(TT * 1.6 + o.userData.ph) * 0.12; });
        lights.forEach(function (l, i) { l.material.emissiveIntensity = 0.5 + 0.5 * Math.max(0, Math.sin(TT * 2 + i * 1.7)); });
        for (var i = 0; i < SN; i++) { sp[i * 3 + 1] -= dt * 0.35; sp[i * 3] += Math.sin(TT + i) * dt * 0.05; if (sp[i * 3 + 1] < 0) sp[i * 3 + 1] = 6; }
        snowG.attributes.position.needsUpdate = true;
        top.rotation.y += dt * 0.6;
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
    return { ponerRegalos: ponerRegalos, abrir: abrir };
  };
})();
