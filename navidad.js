/* =====================================================================
   NAVIDAD · capa decorativa de la app (nieve, luces, paisaje y la estrella fugaz
   que escribe "Feliz Navidad!!! Eva y Álvaro!!!!").
   Para quitarla del todo: borrar de index.html las líneas de navidad.css y navidad.js
   ===================================================================== */
(function () {
  'use strict';
  var rnd = Math.random, doc = document, root = doc.documentElement;
  var reduce = false;
  try { reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { /* sin matchMedia */ }
  root.classList.add('nv');

  var MSG1 = 'Feliz Navidad!!!', MSG2 = 'Eva y Álvaro!!!!';
  var dicho = false;          // el mensaje ya se escribió entero (en la portada o en el inicio)
  var T0 = Date.now();

  /* ---------------------------------------------------------------- utilidades */
  function el(tag, cls, css) { var e = doc.createElement(tag); if (cls) e.className = cls; if (css) e.style.cssText = css; return e; }
  function estrella(cx, cy, R, r) {
    var pts = [], i, a;
    for (i = 0; i < 10; i++) { a = -Math.PI / 2 + i * Math.PI / 5; pts.push((cx + Math.cos(a) * (i % 2 ? r : R)).toFixed(1) + ',' + (cy + Math.sin(a) * (i % 2 ? r : R)).toFixed(1)); }
    return pts.join(' ');
  }

  /* ---------------------------------------------------------------- paisaje nevado (SVG) */
  function arbol(cx, y, s, noche) {
    var P = function (a) { return a.map(function (p) { return (cx + p[0] * s).toFixed(1) + ',' + (y - p[1] * s).toFixed(1); }).join(' '); };
    var tiers = [[36, 6, 50, noche ? '#16613a' : '#1a8a4b'], [29, 32, 76, noche ? '#127a45' : '#168043'], [21, 58, 100, noche ? '#0f6a3a' : '#12703b']];
    var h = '<rect x="' + (cx - 5 * s) + '" y="' + (y - 7 * s) + '" width="' + (10 * s) + '" height="' + (11 * s) + '" fill="#6b3d1e"/>';
    tiers.forEach(function (t) {
      var w = t[0], b = t[1], tip = t[2], k = b + (tip - b) * 0.55, k2 = b + (tip - b) * 0.64, k3 = b + (tip - b) * 0.5;
      h += '<polygon points="' + P([[-w, b], [w, b], [0, tip]]) + '" fill="' + t[3] + '"/>';
      h += '<polygon points="' + P([[0, tip], [w, b], [0, b]]) + '" fill="rgba(0,0,0,.13)"/>';
      h += '<polygon points="' + P([[0, tip], [w * .45, k], [w * .2, k2], [0, k3], [-w * .2, k2], [-w * .45, k]]) + '" fill="' + (noche ? '#cfe4f7' : '#fff') + '"/>';
    });
    var bol = [[-14, 22, '#ff3b4e'], [12, 19, '#ffd23f'], [-4, 36, '#4aa8ff'], [-6, 46, '#ffd23f'], [15, 47, '#ff3b4e'], [0, 68, '#ff3b4e'], [-8, 63, '#4aa8ff'], [7, 60, '#ffd23f']];
    bol.forEach(function (b, i) {
      h += '<circle class="' + (i % 2 ? 'nv-luzarbol' : '') + '" cx="' + (cx + b[0] * s).toFixed(1) + '" cy="' + (y - b[1] * s).toFixed(1) + '" r="' + (3.3 * s).toFixed(1) + '" fill="' + b[2] + '"/>';
    });
    h += '<polygon class="nv-luzarbol" points="' + estrella(cx, y - 103 * s, 9 * s, 4 * s) + '" fill="#ffd23f"/>';
    return h;
  }
  function regalo(x, y, w, hh, c1, c2) {
    return '<rect x="' + x + '" y="' + (y - hh) + '" width="' + w + '" height="' + hh + '" rx="1.5" fill="' + c1 + '"/>' +
      '<rect x="' + (x + w / 2 - 2) + '" y="' + (y - hh) + '" width="4" height="' + hh + '" fill="' + c2 + '"/>' +
      '<rect x="' + x + '" y="' + (y - hh / 2 - 2) + '" width="' + w + '" height="4" fill="' + c2 + '"/>' +
      '<path d="M' + (x + w / 2) + ' ' + (y - hh) + ' q-9 -10 -10 -3 q4 4 10 3 q6 1 10 -3 q-1 -7 -10 3z" fill="' + c2 + '"/>';
  }
  function muneco(x, y, noche) {
    var b = noche ? '#e9f3fb' : '#fff';
    return '<circle cx="' + x + '" cy="' + (y - 14) + '" r="15" fill="' + b + '" stroke="rgba(90,140,190,.45)" stroke-width="1"/>' +
      '<circle cx="' + x + '" cy="' + (y - 36) + '" r="10.5" fill="' + b + '" stroke="rgba(90,140,190,.45)" stroke-width="1"/>' +
      '<rect x="' + (x - 11) + '" y="' + (y - 53) + '" width="22" height="4" rx="1" fill="#222"/><rect x="' + (x - 7) + '" y="' + (y - 64) + '" width="14" height="12" rx="1" fill="#222"/><rect x="' + (x - 7) + '" y="' + (y - 56) + '" width="14" height="3" fill="#c4122f"/>' +
      '<circle cx="' + (x - 3.5) + '" cy="' + (y - 38) + '" r="1.3" fill="#222"/><circle cx="' + (x + 3.5) + '" cy="' + (y - 38) + '" r="1.3" fill="#222"/>' +
      '<polygon points="' + x + ',' + (y - 36) + ' ' + (x + 11) + ',' + (y - 33.5) + ' ' + x + ',' + (y - 32) + '" fill="#ff8a1f"/>' +
      '<path d="M' + (x - 11) + ' ' + (y - 28) + ' q11 6 22 0 l1 5 q-12 6 -24 0z" fill="#c4122f"/><rect x="' + (x + 5) + '" y="' + (y - 25) + '" width="5" height="11" rx="1.5" fill="#c4122f"/>' +
      '<circle cx="' + x + '" cy="' + (y - 16) + '" r="1.6" fill="#222"/><circle cx="' + x + '" cy="' + (y - 9) + '" r="1.6" fill="#222"/>' +
      '<path d="M' + (x - 14) + ' ' + (y - 18) + ' l-14 -8 m6 4.5 l-1 -7 M' + (x + 14) + ' ' + (y - 18) + ' l14 -8 m-6 4.5 l1 -7" stroke="#6b3d1e" stroke-width="2" stroke-linecap="round" fill="none"/>';
  }
  function escena(noche, id, completa) {
    var h = '<svg viewBox="0 0 400 160" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<defs><linearGradient id="nvh' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (noche ? '#4a77a6' : '#ffffff') + '"/><stop offset="1" stop-color="' + (noche ? '#2f5886' : '#e1f0fb') + '"/></linearGradient></defs>' +
      '<path d="M0 112 Q 90 72 200 102 T 400 92 L400 160 L0 160Z" fill="' + (noche ? '#35618f' : '#e6f3fd') + '"/>';
    if (completa) {
      h += arbol(318, 126, .72, noche) + arbol(352, 118, .42, noche) +
        '<path d="M0 132 Q 110 96 232 124 T 400 114 L400 160 L0 160Z" fill="url(#nvh' + id + ')"/>' +
        arbol(92, 142, .95, noche) + muneco(214, 142, noche) +
        regalo(124, 148, 17, 13, '#c4122f', '#ffd23f') + regalo(142, 148, 13, 9, '#167a42', '#ff6a78') + regalo(54, 150, 15, 11, '#2b6fd6', '#fff');
    } else {
      /* versión de fondo: solo árboles en los laterales para no tapar los botones */
      h += arbol(372, 122, .62, noche) + arbol(30, 124, .7, noche) +
        '<path d="M0 134 Q 110 100 232 126 T 400 116 L400 160 L0 160Z" fill="url(#nvh' + id + ')"/>' +
        arbol(352, 144, .85, noche) + arbol(52, 146, .95, noche) + arbol(18, 140, .5, noche) +
        regalo(86, 152, 15, 11, '#c4122f', '#ffd23f') + regalo(300, 152, 15, 11, '#2b6fd6', '#fff');
    }
    return h + '</svg>';
  }

  /* ---------------------------------------------------------------- nieve que cae */
  function copos(cont, n, conGlifos) {
    var glifos = ['\u2746', '\u2745'], k, e, z;
    for (k = 0; k < n; k++) {
      e = doc.createElement('i');
      if (conGlifos && k % 3 === 0) { e.className = 'g'; e.setAttribute('data-g', glifos[k % 2] + '\uFE0E'); z = 14 + rnd() * 14; }
      else { e.className = 'n'; z = 3 + rnd() * 7; }
      e.style.cssText = 'left:' + (rnd() * 98) + '%;--z:' + z.toFixed(1) + 'px;--t:' + (11 + rnd() * 14).toFixed(1) + 's;--d:-' + (rnd() * 24).toFixed(1) + 's;--sw:' + ((rnd() - .5) * 120).toFixed(0) + 'px;--y:' + (rnd() * 100).toFixed(0) + '%';
      cont.appendChild(e);
    }
  }
  function nieve() {
    var f = doc.getElementById('fiesta'); if (!f) return;
    f.innerHTML = ''; copos(f, 34, true);
  }

  /* ---------------------------------------------------------------- guirnalda de luces */
  function guirnalda() {
    var g = doc.getElementById('nv-luces');
    if (!g) { g = el('div'); g.id = 'nv-luces'; g.setAttribute('aria-hidden', 'true'); doc.body.appendChild(g); }
    var n = Math.max(6, Math.round(window.innerWidth / 50)), h = '', k;
    for (k = 0; k < n; k++) h += '<b><i></i></b>';
    g.innerHTML = h;
  }

  /* ---------------------------------------------------------------- suelo nevado */
  function suelo() {
    var s = el('div'); s.id = 'nv-suelo'; s.setAttribute('aria-hidden', 'true'); s.innerHTML = escena(false, 'a');
    var fi = doc.getElementById('fiesta'); doc.body.insertBefore(s, fi ? fi.nextSibling : doc.body.firstChild);
  }

  /* ---------------------------------------------------------------- cometa que escribe el mensaje */
  var capa = null;
  function capaEl() { if (!capa) { capa = el('div'); capa.id = 'nv-capa'; capa.setAttribute('aria-hidden', 'true'); doc.body.appendChild(capa); } return capa; }
  var COL = ['#ffffff', '#ffe27a', '#ffc933', '#ffd1d8', '#bdf5cf', '#ffffff'];
  function chispa(x, y, dx, dy, z, dur, estr, col) {
    var c = el('i', 'nv-chispa' + (estr ? ' e' : ''));
    c.style.cssText = '--z:' + z.toFixed(1) + 'px;--c:' + (col || COL[(rnd() * COL.length) | 0]) + ';--u:' + dur + 'ms;--x0:' + x.toFixed(1) + 'px;--y0:' + y.toFixed(1) + 'px;--x1:' + (x + dx).toFixed(1) + 'px;--y1:' + (y + dy).toFixed(1) + 'px';
    capaEl().appendChild(c);
    setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, dur + 80);
  }
  function bezier(p0, p1, p2, p3, t) {
    var u = 1 - t, a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
    return [a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1]];
  }
  var ease = { out: function (t) { return 1 - Math.pow(1 - t, 3); }, io: function (t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }, lin: function (t) { return t; } };

  /* cfg: { l1, l2 (spans), k (factor de tiempo, 1 = normal), onEnd(ok) } */
  function escribir(cfg) {
    var W = window.innerWidth, H = window.innerHeight, k = cfg.k || 1, c = capaEl();
    var l1 = cfg.l1, l2 = cfg.l2, r1 = l1.getBoundingClientRect(), r2 = l2.getBoundingClientRect();
    function yc(r) { return r.top + r.height * 0.56; }
    var x1s = r1.left + r1.width * -0.02, x1e = r1.left + r1.width * 1.02, y1 = yc(r1);
    var x2s = r2.left + r2.width * -0.02, x2e = r2.left + r2.width * 1.02, y2 = yc(r2);
    var D = { fly: 1050 * k, w1: 1500 * k, hop: 560 * k, w2: 1450 * k };
    var tA = D.fly, tB = tA + D.w1, tC = tB + D.hop, tD = tC + D.w2;
    var cometa = el('div', 'nv-cometa'); cometa.innerHTML = '<i class="cola"></i><i class="halo"></i><i class="est"></i>';
    c.appendChild(cometa);
    var cola = cometa.firstChild, t0 = null, last = null, ang = 135, terminado = false, ultimo = 0;
    var P0 = [W + 50, -50], PA = [W * .62, H * .02], PB = [-W * .08, H * .28], P1 = [x1s - 14, y1];
    var Q0 = [x1e, y1], QA = [x1e + 70, y1 - 34], QB = [x2s - 80, y2 + 38], Q1 = [x2s - 14, y2];

    function limpiar(ok) {
      terminado = true;
      if (cometa.parentNode) cometa.parentNode.removeChild(cometa);
      if (ok) { l1.style.clipPath = ''; l2.style.clipPath = ''; }
      if (cfg.onEnd) cfg.onEnd(ok);
    }
    function revela(l, p) { l.style.clipPath = 'inset(-40% ' + (100 - (-2 + 104 * p)).toFixed(1) + '% -40% -10%)'; }
    function frame(ts) {
      if (terminado) return;
      if (!doc.body.contains(l1) || !doc.body.contains(l2)) { limpiar(false); return; }
      if (t0 === null) t0 = ts;
      var t = ts - t0, p, pos, p2;
      if (t < tA) { p = ease.out(t / D.fly); pos = bezier(P0, PA, PB, P1, p); }
      else if (t < tB) { p2 = (t - tA) / D.w1; p = ease.io(p2); pos = [x1s + (x1e - x1s) * p, y1 + Math.sin(p2 * Math.PI * 4) * 4.5]; revela(l1, p); }
      else if (t < tC) { p = ease.io((t - tB) / D.hop); pos = bezier(Q0, QA, QB, Q1, p); revela(l1, 1); }
      else if (t < tD) { p2 = (t - tC) / D.w2; p = ease.io(p2); pos = [x2s + (x2e - x2s) * p, y2 + Math.sin(p2 * Math.PI * 4) * 4.5]; revela(l2, p); }
      else {
        /* final: la estrella estalla sobre el último signo */
        var k2, a, d, col = ['#fff', '#ffe27a', '#ffc933', '#ff6a78', '#5cf28a', '#8fd0ff'];
        for (k2 = 0; k2 < 44; k2++) { a = rnd() * 6.283; d = 30 + rnd() * 90; chispa(x2e, y2, Math.cos(a) * d, Math.sin(a) * d + 26, 4 + rnd() * 8, 800 + rnd() * 900, k2 % 3 === 0, col[k2 % col.length]); }
        limpiar(true); return;
      }
      if (last) { var dx = pos[0] - last[0], dy = pos[1] - last[1]; if (dx * dx + dy * dy > 1) ang = Math.atan2(dy, dx) * 180 / Math.PI; }
      last = pos;
      cometa.style.transform = 'translate(' + pos[0].toFixed(1) + 'px,' + pos[1].toFixed(1) + 'px)';
      cola.style.transform = 'rotate(' + ang.toFixed(1) + 'deg)';
      if (ts - ultimo > 22) {
        ultimo = ts;
        chispa(pos[0] + (rnd() - .5) * 10, pos[1] + (rnd() - .5) * 10, (rnd() - .5) * 30 - Math.cos(ang * Math.PI / 180) * 18, 14 + rnd() * 28, 2.5 + rnd() * 5, 600 + rnd() * 500, rnd() < .3);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    return function cancelar() { if (!terminado) limpiar(false); };
  }

  function nuevoMensaje(extraClase, esperando) {
    var m = el('div', 'nv-msg ' + (extraClase || '') + (esperando ? ' esperando' : ''));
    m.innerHTML = '<span class="nv-l nv-l1"></span><span class="nv-l nv-l2"></span>';
    m.firstChild.textContent = MSG1; m.lastChild.textContent = MSG2;
    return m;
  }
  function conFuente(fn, maxMs) {
    var hecho = false;
    function ir() { if (hecho) return; hecho = true; fn(); }
    try { if (doc.fonts && doc.fonts.load) doc.fonts.load('40px Pacifico', 'Feliz Navidad!').then(ir, ir); } catch (e) { /* sigue */ }
    setTimeout(ir, maxMs || 1200);
  }

  /* ---------------------------------------------------------------- portada */
  var splash = doc.getElementById('splash'), msgSplash = null, cancelarSplash = null, splashViva = false;
  function portada() {
    if (!splash) return;
    splashViva = true;
    splash.classList.add('nv-sp');
    var nv = el('div', 'sp-snow'); splash.insertBefore(nv, splash.firstChild.nextSibling); copos(nv, 30, false);
    var su = el('div', 'nv-sp-suelo'); su.innerHTML = escena(true, 'b', true); splash.insertBefore(su, nv.nextSibling);
    msgSplash = nuevoMensaje('nv-sp-msg', true); splash.appendChild(msgSplash);
    window.PP_SPLASH_MS = 9400;
    if (reduce) { msgSplash.classList.remove('esperando'); dicho = true; return; }
    var espera = Math.max(0, 2300 - (Date.now() - T0));
    setTimeout(function () {
      conFuente(function () {
        if (!doc.getElementById('splash') || splash.classList.contains('out')) return;
        cancelarSplash = escribir({
          l1: msgSplash.querySelector('.nv-l1'), l2: msgSplash.querySelector('.nv-l2'), k: 1,
          onEnd: function (ok) { if (ok) { dicho = true; msgSplash.classList.remove('esperando'); } }
        });
      }, 900);
    }, espera);
  }
  /* la portada avisa al cerrarse (index.html) */
  window.PP_SPLASH_FIN = function () {
    splashViva = false;
    if (cancelarSplash) { cancelarSplash(); cancelarSplash = null; }
    if (!dicho) setTimeout(escribeInicio, 650);
  };

  /* ---------------------------------------------------------------- mensaje en el inicio */
  var app = doc.getElementById('app'), escribiendoInicio = false;
  function ponBanner() {
    if (!app) return;
    var h = app.querySelector('.home'); if (!h || h.querySelector('.nv-msg')) return;
    h.insertBefore(nuevoMensaje('', !dicho && !reduce), h.firstChild);
    if (!dicho && !splashViva) setTimeout(escribeInicio, 500);
  }
  function escribeInicio() {
    if (dicho || escribiendoInicio || splashViva || reduce) return;
    var m = app && app.querySelector('.home .nv-msg.esperando'); if (!m) return;
    escribiendoInicio = true;
    conFuente(function () {
      escribir({
        l1: m.querySelector('.nv-l1'), l2: m.querySelector('.nv-l2'), k: .82,
        onEnd: function (ok) { escribiendoInicio = false; if (ok) { dicho = true; m.classList.remove('esperando'); } else if (m.parentNode) { m.classList.remove('esperando'); } }
      });
    }, 900);
  }

  /* ---------------------------------------------------------------- estrellas fugaces sueltas */
  function fugaz() {
    if (doc.hidden || doc.getElementById('splash') || doc.querySelector('.game, .overlay')) return;
    var W = window.innerWidth, H = window.innerHeight, e = el('i', 'nv-fug');
    e.style.left = (W * (0.02 + rnd() * .45)).toFixed(0) + 'px'; e.style.top = (H * (0.03 + rnd() * .3)).toFixed(0) + 'px';
    e.style.setProperty('--len', (W * .6 + rnd() * 140).toFixed(0) + 'px'); e.style.setProperty('--u', (0.9 + rnd() * .5).toFixed(2) + 's');
    doc.body.appendChild(e); setTimeout(function () { if (e.parentNode) e.parentNode.removeChild(e); }, 2200);
  }
  function programa() { setTimeout(function () { try { fugaz(); } catch (e) { /* nada */ } programa(); }, 6500 + rnd() * 8000); }

  /* ---------------------------------------------------------------- arranque */
  function iniciar() {
    try { nieve(); guirnalda(); suelo(); portada(); } catch (e) { /* si algo falla, queda el tema de colores */ }
    try {
      if (app) { new MutationObserver(ponBanner).observe(app, { childList: true }); ponBanner(); }
    } catch (e2) { /* sin banner */ }
    if (!reduce) { setTimeout(programa, 4000); }
    var rz; window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(guirnalda, 250); });
  }
  if (doc.body) iniciar(); else doc.addEventListener('DOMContentLoaded', iniciar);
})();
