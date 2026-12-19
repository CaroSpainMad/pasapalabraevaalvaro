'use strict';
/* PASAPALABRA · EVA Y ÁLVARO  —  lógica del juego */
(() => {
  const LETRAS = 'ABCDEFGHIJLMNÑOPQRSTUVXYZ'.split('');
  const NOMBRE_LETRA = { A: 'a', B: 'be', C: 'ce', D: 'de', E: 'e', F: 'efe', G: 'ge', H: 'hache', I: 'i', J: 'jota', L: 'ele', M: 'eme', N: 'ene', 'Ñ': 'eñe', O: 'o', P: 'pe', Q: 'cu', R: 'erre', S: 'ese', T: 'te', U: 'u', V: 'uve', X: 'equis', Y: 'ye', Z: 'zeta' };
  const VERSION = '1.0';
  const $app = document.getElementById('app');

  /* ids estables (según el contenido) para que el "ya visto" no se rompa al actualizar el banco */
  const hash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = ((h << 5) + h + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
  const idBanco = b => 'b' + hash(b.l + '|' + b.q);
  const prepararBanco = () => BANCO.forEach(b => { b.id = idBanco(b); });
  const bancoFirma = items => hash(JSON.stringify(items.map(b => [b.l, b.c || '', b.t, b.n, b.q, b.a, b.alt || []])));
  let bancoVersion = typeof BANCO_VERSION !== 'undefined' ? BANCO_VERSION : 1;
  function validarBanco(items) {
    if (!Array.isArray(items) || items.length < 100) return false;
    const bien = items.every(b => b && LETRAS.includes(b.l) && ['e', 'c'].includes(b.t) && [1, 2].includes(b.n) && typeof b.q === 'string' && b.q.length > 5 && typeof b.a === 'string' && b.a);
    return bien && LETRAS.every(L => items.filter(b => b.l === L && b.n === 1).length >= 2);
  }

  /* ---------- almacenamiento (con tolerancia a fallos) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('pp_' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('pp_' + k, JSON.stringify(v)); } catch (e) { /* sin almacenamiento */ } }
  };
  // temas del rosco: cole = cole y cultura general · dep = deportes · cine = cine y series · mus = música
  // jue = videojuegos · mat = cálculo · ing = inglés · fra = francés · cuerpo = cuerpo y salud · geo = geografía · manga = manga y anime · nav = Navidad y Reyes Magos
  const TEMAS = [['cole', '📚', 'Cole y cultura'], ['dep', '⚽', 'Deportes'], ['cine', '🎬', 'Cine y series'], ['mus', '🎵', 'Música'],
    ['jue', '🎮', 'Videojuegos'], ['mat', '➗', 'Cálculo'], ['ing', '🇬🇧', 'Inglés'], ['fra', '🇫🇷', 'Francés'],
    ['cuerpo', '🫀', 'Cuerpo y salud'], ['geo', '🌍', 'Geografía'], ['manga', '🎌', 'Manga y anime'], ['nav', '🎄', 'Navidad y Reyes']];
  const TEMA_IDS = TEMAS.map(t => t[0]);
  const DEFAULTS = { names: ['Eva', 'Álvaro'], levels: [2, 1], time: 180, first: 'random', sound: true, voice: true,
    temas: [TEMA_IDS.filter(t => t !== 'manga'), TEMA_IDS.filter(t => t !== 'fra' && t !== 'cuerpo')] };
  let cfg = Object.assign({}, DEFAULTS, store.get('cfg', {}));
  const MAXJ = 6;
  const defTemas = p => (DEFAULTS.temas[p] ? DEFAULTS.temas[p].slice() : TEMA_IDS.filter(t => t !== 'fra' && t !== 'cuerpo'));
  if (!Array.isArray(cfg.names) || cfg.names.length < 2 || cfg.names.length > MAXJ) cfg.names = DEFAULTS.names.slice();
  cfg.names = cfg.names.map(n => String(n == null ? '' : n).slice(0, 12));
  cfg.levels = cfg.names.map((_, p) => (Array.isArray(cfg.levels) && (cfg.levels[p] === 1 || cfg.levels[p] === 2)) ? cfg.levels[p] : (DEFAULTS.levels[p] || 1));
  cfg.temas = cfg.names.map((_, p) => {
    const a = Array.isArray(cfg.temas) && Array.isArray(cfg.temas[p]) ? cfg.temas[p].filter(t => TEMA_IDS.includes(t)) : [];
    return a.length ? a : defTemas(p);
  });
  const bancoGuardado = store.get('bank', null);
  if (bancoGuardado && bancoGuardado.v > bancoVersion && validarBanco(bancoGuardado.items)) {
    BANCO.splice(0, BANCO.length, ...bancoGuardado.items);
    bancoVersion = bancoGuardado.v;
  }
  prepararBanco();
  let custom = store.get('custom', []);
  let seen = store.get('seen', {});
  let wins = store.get('wins', {});
  let fallos = store.get('fallos', {});   // preguntas falladas o pasadas, por jugador (para repasar)
  let stats = store.get('stats', {});     // estadísticas por jugador
  if (!fallos || typeof fallos !== 'object') fallos = {};
  if (!stats || typeof stats !== 'object') stats = {};
  const saveCfg = () => store.set('cfg', cfg);
  // temas nuevos (cuerpo, geografía, manga): se activan una sola vez en los ajustes ya guardados; después cada uno los cambia como quiera
  if (store.get('temasVer', 0) < 2) {
    const nuevos = [['cuerpo', 'geo'], ['geo', 'manga']];
    cfg.temas = cfg.temas.map((a, p) => TEMA_IDS.filter(x => a.includes(x) || (nuevos[p] || []).includes(x)));
    store.set('temasVer', 2); saveCfg();
  }
  // tema Navidad y Reyes (v3): se activa una sola vez para todos los jugadores; después cada uno lo cambia como quiera
  if (store.get('temasVer', 0) < 3) {
    cfg.temas = cfg.temas.map(a => TEMA_IDS.filter(x => a.includes(x) || x === 'nav'));
    store.set('temasVer', 3); saveCfg();
  }

  /* ---------- utilidades ---------- */
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // minúsculas, sin tildes (pero conservando la ñ), solo letras/números/espacios
  const fold = s => String(s == null ? '' : s).toLowerCase().replace(/ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'ñ').replace(/[^a-zñ0-9]+/g, ' ').trim();
  const key = s => fold(s).replace(/^(el|la|los|las|un|una|le|les|l|des|une|the|an|a)\s+/, '').replace(/\s+/g, '');
  const fmt = sec => { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); };

  function lev(a, b) {
    const m = a.length, n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[n];
  }

  function checkAnswer(q, input) {
    const k = key(input);
    if (!k) return false;
    const list = [q.a].concat(q.alt || []).map(key);
    if (list.includes(k)) return true;
    // respuestas numéricas (cálculo): sin tolerancia, porque «sesenta» y «setenta» difieren en una sola letra
    if (list.some(x => /^\d+$/.test(x))) return false;
    // pequeña tolerancia a una errata en palabras largas
    if (k.length >= 7) return list.some(x => x.length >= 7 && Math.abs(x.length - k.length) <= 1 && lev(x, k) <= 1);
    return false;
  }

  /* ---------- selección de preguntas ---------- */
  function candidates(L, level, used) {
    const list = [];
    for (const b of BANCO) if (b.l === L && b.n <= level) list.push({ q: b, w: level === 2 ? (b.n === 2 ? 2 : 1) : 1 });
    for (const c of custom) if (c.l === L && (c.n || 1) <= level) list.push({ q: c, w: 6 });
    return list.filter(x => !used.has(x.q.id));
  }

  function pickOne(list) {
    let pool = list.filter(x => !seen[x.q.id]);
    if (!pool.length) { list.forEach(x => delete seen[x.q.id]); pool = list; }
    let r = Math.random() * pool.reduce((s, x) => s + x.w, 0);
    for (const x of pool) { r -= x.w; if (r <= 0) return x.q; }
    return pool[pool.length - 1].q;
  }

  function mentions(q, other) {
    const text = ' ' + fold(q.q) + ' ';
    const answers = [[other.a, 3]].concat((other.alt || []).map(a => [a, 5]));
    return answers.some(([a, min]) => { const f = fold(a); return f.length >= min && text.includes(' ' + f + ' '); });
  }
  const conflict = (a, b) => mentions(a, b) || mentions(b, a);

  /* ---------- temas: el rosco reparte las preguntas de forma equilibrada ---------- */
  // cole = cole y cultura general · dep = deportes · cine = cine y series · mus = música
  // jue = videojuegos · mat = cálculo · ing = inglés · fra = francés
  const temaDe = q => (/^c/.test(q.id) ? 'propia' : (q.c || 'cole'));
  // reparto de las 25 letras entre los temas activos (cole pesa un poco más)
  function cuotas(activos) {
    const w = t => (t === 'cole' ? 4 / 3 : 1), tot = activos.reduce((n, t) => n + w(t), 0);
    const raw = activos.map(t => LETRAS.length * w(t) / tot);
    const q = {}; activos.forEach((t, i) => { q[t] = Math.floor(raw[i] + 1e-9); });
    let falta = LETRAS.length - activos.reduce((n, t) => n + q[t], 0);
    activos.map((t, i) => [t, raw[i] - Math.floor(raw[i] + 1e-9)]).sort((x, y) => y[1] - x[1]).forEach(([t]) => { if (falta > 0) { q[t]++; falta--; } });
    return q;
  }

  function buildRosco(level, used, temas) {
    const activos = (temas && temas.length ? temas : TEMA_IDS).filter(t => TEMA_IDS.includes(t));
    const todos = LETRAS.map(L => candidates(L, level, used));
    // solo los temas activos (las preguntas propias entran siempre); si una letra se queda sin nada, se usan todos
    const cands = todos.map(c => {
      const f = c.filter(x => temaDe(x.q) === 'propia' || activos.includes(temaDe(x.q)));
      return f.some(x => temaDe(x.q) !== 'propia') ? f : c;
    });
    const porTema = cands.map(c => { const m = {}; c.forEach(x => { (m[temaDe(x.q)] = m[temaDe(x.q)] || []).push(x); }); return m; });
    const picks = new Array(LETRAS.length).fill(null);
    // 1) las preguntas propias entran con prioridad (fuera de las cuotas)
    porTema.forEach((m, i) => { if (m.propia && Math.random() < 0.6) picks[i] = pickOne(m.propia); });
    // 2) el resto se reparte por cuotas: primero las letras con menos temas disponibles
    const cuota = cuotas(activos);
    const resto = LETRAS.map((_, i) => i).filter(i => !picks[i])
      .map(i => ({ i, n: Object.keys(porTema[i]).filter(t => t !== 'propia').length, r: Math.random() }))
      .sort((x, y) => x.n - y.n || x.r - y.r);
    for (const { i } of resto) {
      const temas2 = Object.keys(porTema[i]).filter(t => t !== 'propia' || !Object.keys(porTema[i]).some(u => u !== 'propia'));
      let mejor = null, mejorP = -1e9;
      for (const t of temas2) { const p = (cuota[t] === undefined ? 0 : cuota[t]) + Math.random() * 0.5; if (p > mejorP) { mejorP = p; mejor = t; } }
      picks[i] = pickOne(porTema[i][mejor]);
      if (cuota[mejor] !== undefined) cuota[mejor]--;
    }
    // 3) si la definición de una letra revela la respuesta de otra, se cambia por otra pregunta (mejor del mismo tema)
    for (let pass = 0; pass < 8; pass++) {
      let changed = false;
      for (let i = 0; i < picks.length; i++) {
        const bad = picks.some((p, j) => j !== i && conflict(picks[i], p));
        if (!bad) continue;
        const libres = cands[i].filter(x => x.q.id !== picks[i].id && !picks.some((p, j) => j !== i && conflict(x.q, p)));
        const mismo = libres.filter(x => temaDe(x.q) === temaDe(picks[i]));
        const alt = mismo.length ? mismo : libres;
        if (alt.length) { picks[i] = alt[Math.floor(Math.random() * alt.length)].q; changed = true; }
      }
      if (!changed) break;
    }
    picks.forEach(q => { seen[q.id] = true; });
    store.set('seen', seen);
    return picks.map((q, i) => ({ L: LETRAS[i], q, st: 'pend' }));
  }

  /* ---------- sonido y voz ---------- */
  let actx = null;
  function audioUnlock() {
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
    } catch (e) { actx = null; }
    try { if (window.speechSynthesis) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) { /* nada */ }
  }
  function tone(freq, dur, type = 'sine', vol = 0.18, delay = 0, slideTo = null) {
    if (!cfg.sound || !actx) return;
    try {
      const t0 = actx.currentTime + delay;
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + dur + 0.05);
    } catch (e) { /* nada */ }
  }
  const sfx = {
    ok() { tone(660, .12, 'triangle', .2); tone(880, .12, 'triangle', .2, .1); tone(1175, .22, 'triangle', .2, .2); },
    ko() { tone(220, .35, 'sawtooth', .13, 0, 90); },
    pass() { tone(520, .09, 'triangle', .15); tone(390, .09, 'triangle', .15, .08); },
    tick() { tone(1000, .04, 'square', .05); },
    end() { [523, 440, 349, 262].forEach((f, i) => tone(f, .22, 'triangle', .2, i * .18)); },
    win() { [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, .2, 'triangle', .2, i * .13)); }
  };

  let voz = null;
  function elegirVoz() {
    try {
      const vs = speechSynthesis.getVoices();
      voz = vs.find(v => /^es[-_]ES/i.test(v.lang)) || vs.find(v => /^es/i.test(v.lang)) || null;
    } catch (e) { voz = null; }
  }
  try { if (window.speechSynthesis) { elegirVoz(); speechSynthesis.addEventListener('voiceschanged', elegirVoz); } } catch (e) { /* nada */ }
  function vozDe(idioma) {
    try { return speechSynthesis.getVoices().find(v => new RegExp('^' + idioma, 'i').test(v.lang)) || null; } catch (e) { return null; }
  }
  function speak(text, force) {
    if (!window.speechSynthesis || (!cfg.voice && !force)) return;
    try {
      speechSynthesis.cancel();
      // preguntas de traducción: la palabra extranjera se lee con la voz de su idioma
      const m = text.match(/^([\s\S]*Del (inglés|francés) al castellano: )«([^»]+)»([\s\S]*)$/);
      const partes = m
        ? [[m[1], null], [m[3], m[2] === 'inglés' ? 'en' : 'fr'], [m[4], null]]
        : [[text, null]];
      partes.forEach(([t, idioma]) => {
        if (!t || !t.trim()) return;
        const u = new SpeechSynthesisUtterance(t);
        const v = idioma ? vozDe(idioma) : voz;
        u.lang = v ? v.lang : (idioma === 'en' ? 'en-GB' : idioma === 'fr' ? 'fr-FR' : 'es-ES'); if (v) u.voice = v;
        u.rate = 0.95; u.pitch = 1.05;
        speechSynthesis.speak(u);
      });
    } catch (e) { /* nada */ }
  }
  const stopSpeech = () => { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) { /* nada */ } };

  function confetti() {
    const wrap = document.createElement('div');
    wrap.className = 'confetti';
    const cols = ['#ff4fa3', '#ffd93d', '#31d7ff', '#2ee66b', '#9a5cff', '#ff8a3d'];
    for (let i = 0; i < 80; i++) {
      const s = document.createElement('i');
      s.style.left = Math.random() * 100 + '%';
      s.style.background = cols[i % cols.length];
      s.style.animationDelay = Math.random() * 1.2 + 's';
      s.style.animationDuration = 2.4 + Math.random() * 2 + 's';
      s.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
    setTimeout(() => wrap.remove(), 6000);
  }

  let wakeLock = null;
  async function keepAwake(on) {
    try {
      if (on && navigator.wakeLock) wakeLock = await navigator.wakeLock.request('screen');
      else if (!on && wakeLock) { await wakeLock.release(); wakeLock = null; }
    } catch (e) { wakeLock = null; }
  }

  /* ---------- tamaño del rosco / altura útil (teclado) ---------- */
  const KB_RESERVA = 262;   // alto que ocupan el resto de elementos del juego (modo compacto, con teclado)
  let vhMax = 0, vwPrev = 0;
  function fit() {
    const vw = window.innerWidth;
    const vh = window.visualViewport ? window.visualViewport.height : window.innerHeight;
    const root = document.documentElement;
    root.style.setProperty('--vh', vh / 100 + 'px');
    const land = vw > vh * 1.15;
    // teclado abierto en vertical: la altura visible cae mucho respecto a la máxima vista con este ancho
    if (vw !== vwPrev) { vwPrev = vw; vhMax = 0; }
    if (!land) vhMax = Math.max(vhMax, vh);
    const kb = !land && vhMax > 0 && vh < vhMax * 0.8;
    let s = land ? Math.min(vh - 130, vw * 0.48 - 30) : Math.min(vw - 20, vh - (kb ? KB_RESERVA : 350));
    s = Math.max(130, Math.min(s, 620));
    document.body.classList.toggle('land', land);
    document.body.classList.toggle('kb', kb);
    if (kb) {   // el rosco ocupa justo el alto que sobra, según lo que mida la pregunta
      const st = document.querySelector('.stage'), pa = document.querySelector('.stage .panel');
      if (st && pa && !land) {
        const cs = getComputedStyle(st);
        const libre = st.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (parseFloat(cs.rowGap) || 0) - pa.offsetHeight;
        if (libre > 0) s = Math.min(vw - 20, libre);
      }
      s = Math.max(130, Math.min(s, 620));
    }
    root.style.setProperty('--rs', s + 'px');
  }
  window.addEventListener('resize', fit);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { fit(); if (cur === 'game') window.scrollTo(0, 0); });
  fit();

  /* ---------- pantallas ---------- */
  let cur = 'home';
  let G = null;   // partida
  let T = null;   // turno en curso
  let deferredInstall = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; if (cur === 'home') renderHome(); });
  window.addEventListener('appinstalled', () => { deferredInstall = null; if (cur === 'home') renderHome(); });

  function setScreen(name, html) {
    cur = name;
    document.querySelectorAll('.confetti').forEach(c => c.remove());
    $app.innerHTML = html;
    window.scrollTo(0, 0);
  }

  const nameOf = p => cfg.names[p] || ('Jugador ' + (p + 1));
  const PL = () => cfg.names.map((_, p) => p);   // índices de todos los jugadores
  const nextP = p => { const o = G.order, i = o.indexOf(p); for (let k = 1; k < o.length; k++) { const q = o[(i + k) % o.length]; if (!G.pl[q].done) return q; } return null; };   // siguiente jugador que aún no ha terminado

  /* ---------- fotos de los jugadores (se guardan solo en este dispositivo) ---------- */
  let photos = store.get('photos', {});
  if (!photos || typeof photos !== 'object') photos = {};
  const foto = p => (typeof photos[p] === 'string' && photos[p].startsWith('data:image/')) ? photos[p] : null;
  // con foto: círculo con la imagen; sin foto: solo en «Preparar el duelo» se muestra el nombre completo (en el resto ya aparece escrito al lado)
  const avatarHTML = (p, size) => foto(p)
    ? `<span class="avatar ${size || ''}"><img src="${foto(p)}" alt=""></span>`
    : (size === 'lg' ? `<span class="avatar lg nofoto">${esc(nameOf(p))}</span>` : '');
  function procesarFoto(file, p) {
    if (!file || !/^image\//.test(file.type)) return;
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        const lado = Math.min(img.width, img.height), c = document.createElement('canvas');
        c.width = c.height = 256;
        c.getContext('2d').drawImage(img, (img.width - lado) / 2, (img.height - lado) / 2, lado, lado, 0, 0, 256, 256);
        photos[p] = c.toDataURL('image/jpeg', 0.82);
        store.set('photos', photos);
        if (cur === 'setup') renderSetup();
      };
      img.src = fr.result;
    };
    fr.readAsDataURL(file);
  }

  function ringHTML(cls) {
    return LETRAS.map((L, i) => {
      const a = (-90 + i * 360 / LETRAS.length) * Math.PI / 180;
      return `<span class="mini ${cls || ''} c${i % 6}" style="left:${(50 + 45 * Math.cos(a)).toFixed(2)}%;top:${(50 + 45 * Math.sin(a)).toFixed(2)}%;animation-delay:${(i * 0.07).toFixed(2)}s">${L}</span>`;
    }).join('');
  }

  function renderHome() {
    stopAll();
    const marcador = PL().some(p => wins[nameOf(p)]) ? `<p class="record">🏆 Victorias: ${PL().map(p => `<b>${esc(nameOf(p))}</b> ${wins[nameOf(p)] || 0}`).join(' · ')}</p>` : '';
    const multi = cfg.names.length > 2;
    let instalar = '';
    if (!isStandalone) {
      if (deferredInstall) instalar = `<button class="btn small" data-act="install">📲 Instalar en este dispositivo</button>`;
      else if (isIOS) instalar = `<p class="hint">📲 Para instalarla: toca <b>Compartir</b> y luego <b>Añadir a pantalla de inicio</b>.</p>`;
    }
    setScreen('home', `
      <main class="screen home">
        <div class="logo-ring">${ringHTML()}<div class="logo-center"><h1>PASA<br>PALABRA</h1><p>para campeones</p></div></div>
        ${multi ? `<p class="vs multi">${PL().map(p => `<b>${esc(nameOf(p))}</b>`).join('<span>VS</span>')}</p>`
          : `<p class="vs">${foto(0) ? avatarHTML(0, 'md') : ''}<b>${esc(nameOf(0))}</b><span>VS</span><b>${esc(nameOf(1))}</b>${foto(1) ? avatarHTML(1, 'md') : ''}</p>`}
        ${marcador}
        <button class="btn big primary" data-act="setup">¡JUGAR!</button>
        <div class="row">
          <button class="btn" data-act="editor">✏️ Mis preguntas${custom.length ? ' (' + custom.length + ')' : ''}</button>
          <button class="btn" data-act="help">❓ Cómo se juega / Cómo se instala</button>
        </div>
        <div class="row">
          <button class="btn" data-act="stats">📊 Estadísticas</button>
          <button class="btn" data-act="base">🗂️ Base de datos preguntas</button>
        </div>
        ${nFallos() ? `<div class="row"><button class="btn" data-act="hub">🔁 Repasar fallos (${nFallos()})</button></div>` : ''}
        <div class="row">
          <button class="btn small" data-act="toggleSound">${cfg.sound ? '🔊 Sonidos: sí' : '🔇 Sonidos: no'}</button>
          <button class="btn small" data-act="toggleVoice">${cfg.voice ? '🗣️ Voz: sí' : '🤐 Voz: no'}</button>
        </div>
        <div class="update">
          <button class="btn small" data-act="updateBank">🔄 Actualizar preguntas</button>
          <p class="msg" id="upMsg" role="status"></p>
        </div>
        ${instalar}
        <p class="foot" id="bankInfo">Pasapalabra en familia¡¡¡ - versión ${bancoVersion} - ${BANCO.length} preguntas</p>
      </main>`);
  }

  function seg(items, selected, act, extra) {
    return `<div class="seg">${items.map(([v, label]) => `<button type="button" class="${String(v) === String(selected) ? 'on' : ''}" data-act="${act}" data-v="${esc(v)}" ${extra || ''}>${label}</button>`).join('')}</div>`;
  }

  function renderSetup() {
    const n = cfg.names.length;
    const lvl = [[1, 'Nivel 1<small>10-11 años</small>'], [2, 'Nivel 2<small>12-13 años</small>']];
    const card = p => `
      <section class="card">
        <label class="lbl" for="nm${p}">Jugador ${p + 1}</label>
        <input id="nm${p}" class="txt" data-name="${p}" maxlength="12" value="${esc(cfg.names[p])}" autocomplete="off">
        <div class="fotorow">
          ${avatarHTML(p, 'lg')}
          <div class="fotobtns">
            <label class="btn small" for="pc${p}">📷 Hacer foto</label>
            <label class="btn small" for="ph${p}">🖼️ Galería</label>
            ${foto(p) ? `<button type="button" class="btn small" data-act="quitarFoto" data-p="${p}">Quitar</button>` : ''}
          </div>
          <input id="pc${p}" type="file" accept="image/*" capture="user" data-foto="${p}" class="vh">
          <input id="ph${p}" type="file" accept="image/*" data-foto="${p}" class="vh">
        </div>
        ${seg(lvl, cfg.levels[p], 'level', `data-p="${p}"`)}
        <span class="lbl">Temas de su rosco <small>(${cfg.temas[p].length} de ${TEMAS.length})</small></span>
        <div class="chips">${TEMAS.map(([id, ic, nom]) => `<button type="button" class="chip ${cfg.temas[p].includes(id) ? 'on' : ''}" data-act="tema" data-p="${p}" data-v="${id}">${ic} ${nom}</button>`).join('')}</div>
        ${p === n - 1 && n > 2 ? `<button type="button" class="btn tiny danger" data-act="quitarJugador">🗑️ Quitar a ${esc(nameOf(p))}</button>` : ''}
      </section>`;
    setScreen('setup', `
      <main class="screen setup">
        <h2>${n > 2 ? 'Preparar la partida' : 'Preparar el duelo'}</h2>
        ${PL().map(card).join('')}
        ${n < MAXJ ? '<button type="button" class="btn addj" data-act="addJugador">➕ Añadir jugador</button>' : ''}
        <section class="card">
          <span class="lbl">Tiempo para cada rosco</span>
          ${seg([[150, '2:30'], [180, '3:00'], [240, '4:00']], cfg.time, 'time')}
          <span class="lbl">¿Quién empieza?</span>
          ${seg([['random', '🎲 Al azar']].concat(PL().map(p => [p, esc(nameOf(p))])), cfg.first, 'first')}
        </section>
        <div class="row">
          <button class="btn" data-act="home">← Volver</button>
          <button class="btn big primary" data-act="start">¡A JUGAR!</button>
        </div>
      </main>`);
  }

  function renderHelp() {
    setScreen('help', `
      <main class="screen help">
        <h2>Cómo se juega</h2>
        <section class="card text">
          <p>🎯 Cada jugador tiene su <b>rosco de 25 letras</b> y su <b>propio reloj</b>, que solo corre mientras juega.</p>
          <p>🗣️ Se lee una definición. Escribe la palabra que <b>empieza por</b> esa letra (o la que la <b>contiene</b>, cuando lo diga). No hace falta poner tildes.</p>
          <p>✅ Si aciertas, la letra se pone <b style="color:var(--green)">verde</b>. ❌ Si fallas, se pone <b style="color:var(--red)">roja</b>, no se puede repetir y <b>el turno pasa al siguiente jugador</b>.</p>
          <p>⏭️ ¿No lo sabes? Pulsa <b>PASAPALABRA</b> (o escribe «pasapalabra»): la letra queda para más tarde y <b>el turno pasa al siguiente jugador, que continúa donde lo dejó</b>.</p>
          <p>⏱️ Si a uno se le acaba el tiempo o completa su rosco, los demás siguen hasta terminar el suyo.</p>
          <p>🏆 Gana quien tenga <b>más aciertos</b>. Si empatan, gana quien tenga menos fallos.</p>
          <p>➕ Podéis jugar de <b>2 a 6 personas</b>: en <b>Preparar el duelo</b> pulsa <b>Añadir jugador</b>. Los turnos van en círculo.</p>
          <p>🔄 En la pantalla de inicio, <b>Actualizar preguntas</b> descarga las preguntas nuevas cuando se hayan añadido (hace falta internet).</p>
          <p>📷 En <b>Preparar el duelo</b> cada jugador puede poner su <b>foto</b> (de la galería o con la cámara). Se queda solo en este dispositivo.</p>
          <p>✏️ En <b>Mis preguntas</b> podéis inventar vuestras propias definiciones: aparecerán en el rosco con preferencia.</p>
        </section>
        <section class="card text">
          <p>📲 <b>Instalarla como una app</b>${isStandalone ? ' (¡ya la tenéis instalada!)' : ''}: así se abre a pantalla completa y funciona también sin internet.</p>
          <details open><summary><b>🍎 iPhone o iPad</b> (hay que usar <b>Safari</b>)</summary>
            <ol>
              <li>Abre la dirección de la app en <b>Safari</b> (el navegador azul con la brújula).</li>
              <li>Toca el botón <b>Compartir</b>: el cuadrado con una flecha hacia arriba (abajo en el iPhone, arriba en el iPad).</li>
              <li>Desliza hacia abajo en el menú y toca <b>Añadir a pantalla de inicio</b>.</li>
              <li>Toca <b>Añadir</b> (arriba a la derecha). Aparecerá el icono en tu pantalla de inicio.</li>
            </ol>
          </details>
          <details open><summary><b>🤖 Android</b> (con <b>Chrome</b>)</summary>
            <ol>
              <li>Abre la dirección de la app en <b>Chrome</b>.</li>
              <li>Toca los <b>tres puntos ⋮</b> de arriba a la derecha.</li>
              <li>Elige <b>Instalar aplicación</b> (en algunos móviles pone <b>Añadir a pantalla de inicio</b>).</li>
              <li>Confirma con <b>Instalar</b>. El icono aparecerá en tu pantalla de inicio y en el cajón de aplicaciones.</li>
            </ol>
          </details>
          <p class="hint">Si no ves la opción, recarga la página y espera unos segundos; en el ordenador, Chrome y Edge muestran un icono de instalar en la barra de direcciones.</p>
        </section>
        <button class="btn primary" data-act="home">¡Entendido!</button>
      </main>`);
  }

  /* ---------- editor de preguntas propias ---------- */
  let edMsg = '';
  let edOk = false;
  function renderEditor(keepForm) {
    const form = keepForm ? {
      l: document.getElementById('edL')?.value, t: document.getElementById('edT')?.value, n: document.getElementById('edN')?.value,
      q: document.getElementById('edQ')?.value, a: document.getElementById('edA')?.value, alt: document.getElementById('edAlt')?.value
    } : {};
    const opt = (vals, sel) => vals.map(([v, l]) => `<option value="${esc(v)}" ${String(v) === String(sel) ? 'selected' : ''}>${l}</option>`).join('');
    const sorted = custom.slice().sort((x, y) => LETRAS.indexOf(x.l) - LETRAS.indexOf(y.l));
    const lista = sorted.length ? sorted.map(c => `
      <li>
        <span class="badge">${esc(c.l)}</span>
        <div class="li-body"><p>${c.t === 'c' ? '<i>Contiene la ' + esc(c.l) + ':</i> ' : ''}${esc(c.q)}</p><p class="ans">➜ ${esc(c.a)} <small>· ${c.n === 2 ? 'Nivel 2' : 'Nivel 1'}</small></p></div>
        <button class="btn tiny danger" data-act="del" data-id="${esc(c.id)}" aria-label="Borrar">🗑️</button>
      </li>`).join('') : '<li class="empty">Todavía no hay preguntas propias. ¡Inventad la primera!</li>';
    setScreen('editor', `
      <main class="screen editor">
        <h2>Mis preguntas</h2>
        <p class="hint">Las preguntas que añadas aquí tienen preferencia sobre las del banco (${BANCO.length} preguntas de serie).</p>
        <form class="card" id="edForm" autocomplete="off">
          <div class="grid2">
            <label class="lbl">Letra<select id="edL" class="txt">${opt(LETRAS.map(L => [L, L]), form.l || 'A')}</select></label>
            <label class="lbl">Tipo<select id="edT" class="txt">${opt([['e', 'Empieza por'], ['c', 'Contiene la']], form.t || 'e')}</select></label>
          </div>
          <label class="lbl">Dificultad<select id="edN" class="txt">${opt([[1, 'Fácil · para los dos'], [2, 'Difícil · solo nivel 2']], form.n || 1)}</select></label>
          <label class="lbl">Definición (sin decir la respuesta)<textarea id="edQ" class="txt" rows="3" maxlength="220">${esc(form.q || '')}</textarea></label>
          <label class="lbl">Respuesta<input id="edA" class="txt" maxlength="40" value="${esc(form.a || '')}"></label>
          <label class="lbl">Otras formas válidas (opcional, separadas por comas)<input id="edAlt" class="txt" maxlength="120" value="${esc(form.alt || '')}"></label>
          <p class="msg ${edOk ? 'good' : 'bad'}" id="edMsg">${esc(edMsg)}</p>
          <button class="btn primary" type="submit">Guardar pregunta</button>
        </form>
        <h3>Vuestras preguntas (${custom.length})</h3>
        <ul class="qlist">${lista}</ul>
        <details class="card">
          <summary>Copia de seguridad</summary>
          <p class="hint">Copia este texto para guardar tus preguntas o pasarlas a otro dispositivo. Para importar, pega aquí una copia y pulsa Importar.</p>
          <textarea id="edBackup" class="txt mono" rows="4">${esc(custom.length ? JSON.stringify(custom) : '')}</textarea>
          <div class="row"><button class="btn small" type="button" data-act="copyBackup">Copiar</button><button class="btn small" type="button" data-act="importBackup">Importar</button></div>
          <p class="msg" id="edBkMsg"></p>
        </details>
        <button class="btn" data-act="home">← Volver</button>
      </main>`);
    edMsg = ''; edOk = false;
  }

  function guardarPregunta() {
    const L = document.getElementById('edL').value, t = document.getElementById('edT').value;
    const n = parseInt(document.getElementById('edN').value, 10) === 2 ? 2 : 1;
    const q = document.getElementById('edQ').value.trim().replace(/\s+/g, ' ');
    const a = document.getElementById('edA').value.trim().replace(/\s+/g, ' ');
    const alt = document.getElementById('edAlt').value.split(',').map(s => s.trim()).filter(Boolean);
    const fail = m => { edMsg = m; edOk = false; renderEditor(true); };
    if (q.length < 8) return fail('La definición es demasiado corta.');
    if (!a) return fail('Falta la respuesta.');
    const fa = fold(a).replace(/ /g, ''), fl = L.toLowerCase();
    if (t === 'e' && !fa.startsWith(fl)) return fail(`La respuesta tiene que empezar por la ${L}.`);
    if (t === 'c' && !fa.includes(fl)) return fail(`La respuesta tiene que contener la ${L}.`);
    if (fold(q).split(' ').includes(fold(a))) return fail('La definición no puede contener la respuesta.');
    custom.push({ id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), l: L, t, n, q, a, alt });
    store.set('custom', custom);
    edMsg = '¡Pregunta guardada! ✅'; edOk = true;
    renderEditor(false);
    document.getElementById('edMsg').textContent = '¡Pregunta guardada! ✅';
    document.getElementById('edMsg').className = 'msg good';
  }

  /* ---------- partida ---------- */
  function stopAll() {
    if (T) { clearInterval(T.iv); T.to.forEach(clearTimeout); }
    T = null;
    stopSpeech();
    keepAwake(false);
  }

  function startGame() {
    cfg.names = cfg.names.map((n, i) => (n || '').trim() || ('Jugador ' + (i + 1)));
    cfg.names.forEach((n, i) => { if (cfg.names.slice(0, i).some(m => key(m) === key(n))) cfg.names[i] = n + ' ' + (i + 1); });
    saveCfg();
    audioUnlock();
    const n = cfg.names.length;
    let order = PL();
    const f = cfg.first === 'random' ? -1 : +cfg.first;
    if (f >= 0 && f < n) order = order.map((_, k) => (f + k) % n);
    else for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    const used = new Set();
    const roscos = [];
    order.forEach(p => { roscos[p] = buildRosco(cfg.levels[p], used, cfg.temas[p]); roscos[p].forEach(x => used.add(x.q.id)); });
    G = { order, active: order[0], pl: PL().map(p => ({ R: roscos[p], idx: -1, left: cfg.time, done: false, reason: null })) };
    renderIntro();
  }

  function renderIntro() {
    const p = G.active;
    setScreen('intro', `
      <main class="screen intro">
        <p class="kicker">${G.pl.length > 2 ? 'Empieza la partida' : 'Empieza el duelo'}</p>
        ${avatarHTML(p, 'xl')}
        <div class="bigname">${esc(nameOf(p))}</div>
        <section class="card text center">
          <p>Cada uno tiene su rosco de <b>25 letras</b> y su propio reloj de <b>${fmt(cfg.time)}</b>, que solo corre mientras juega.</p>
          <p>Cuando uno pulse <b>PASAPALABRA</b> o falle, el turno pasa ${G.pl.length > 2 ? 'al siguiente jugador' : 'al otro'}, que sigue donde lo dejó.</p>
          ${G.pl.length > 2 ? `<p>Orden de turnos: <b>${G.order.map(q => esc(nameOf(q))).join(' → ')}</b></p>` : ''}
          <p class="hint">Dale el dispositivo a ${esc(nameOf(p))}. ¡${G.pl.length > 2 ? 'Que los demás no miren' : 'Que el otro no mire'}!</p>
        </section>
        <button class="btn big primary" data-act="go">¡EMPEZAR!</button>
      </main>`);
  }

  function miniBoard() {
    return PL().map(p => {
      const S = G.pl[p];
      const ok = S.R.filter(x => x.st === 'ok').length, ko = S.R.filter(x => x.st === 'ko').length;
      const rest = S.R.length - ok - ko;
      return `<div class="mb ${G.active === p ? 'act' : ''}">${foto(p) ? avatarHTML(p, 'md') : ''}<b>${esc(nameOf(p))}</b><span>✓ ${ok} · ✗ ${ko}</span><span>⏱ ${fmt(S.left)}</span><small>${S.done ? 'ha terminado' : rest + ' letras por jugar'}</small></div>`;
    }).join('');
  }

  function renderRelay(msg) {
    const p = G.active, S = G.pl[p];
    const sub = nextP(p) === null ? 'Sigue solo con su reloj' : (S.idx < 0 ? 'Empieza su rosco' : 'Continúa donde lo dejó');
    setScreen('relay', `
      <main class="screen intro relay">
        <p class="kicker">${esc(msg)}</p>
        ${avatarHTML(p, 'xl')}
        <div class="bigname">${esc(nameOf(p))}</div>
        <p class="vs-small">${sub}</p>
        <div class="miniboard ${G.pl.length > 2 ? 'multi' : ''}">${miniBoard()}</div>
        <p class="hint">Pásale el dispositivo a ${esc(nameOf(p))}.</p>
        <button class="btn big primary" data-act="go">¡LISTO!</button>
      </main>`);
  }

  function oppLine() {
    const cuenta = o => { const S = G.pl[o]; return { ok: S.R.filter(x => x.st === 'ok').length, ko: S.R.filter(x => x.st === 'ko').length, S }; };
    if (G.pl.length > 2) {
      return PL().filter(o => o !== T.p).map(o => { const c = cuenta(o); return `<span class="oo">${esc(nameOf(o))} <b class="s-ok">✓${c.ok}</b> <b class="s-ko">✗${c.ko}</b> ⏱${fmt(c.S.left)}${c.S.done ? ' ✔' : ''}</span>`; }).join(' · ');
    }
    const o = 1 - T.p, c = cuenta(o), S = c.S;
    return `${foto(o) ? avatarHTML(o, 'sm') + ' ' : ''}${esc(nameOf(o))}: <b class="s-ok">✓ ${c.ok}</b> <b class="s-ko">✗ ${c.ko}</b> · ⏱ ${fmt(S.left)}${S.done ? ' · terminado' : ''}`;
  }

  function renderGame() {
    const p = T.p;
    const letters = T.R.map((it, i) => {
      const a = (-90 + i * 360 / LETRAS.length) * Math.PI / 180;
      return `<span class="letra ${it.st}" id="l${i}" style="left:${(50 + 45 * Math.cos(a)).toFixed(2)}%;top:${(50 + 45 * Math.sin(a)).toFixed(2)}%">${it.L}</span>`;
    }).join('');
    setScreen('game', `
      <main class="screen game">
        <header class="hud">
          <div class="who">${avatarHTML(p, 'hud')}<b>${esc(nameOf(p))}</b></div>
          <div class="time ${T.left <= 30 ? 'low' : ''}" id="time">${fmt(T.left)}</div>
          <div class="tools">
            <button type="button" data-act="speak" aria-label="Repetir la pregunta en voz alta">🔊</button>
            <button type="button" data-act="mute" id="btnMute" aria-label="Silenciar">${cfg.sound || cfg.voice ? '🔔' : '🔕'}</button>
            <button type="button" data-act="pause" aria-label="Pausa">⏸️</button>
          </div>
        </header>
        <div class="bar"><i id="bar" style="transform:scaleX(${(T.left / cfg.time).toFixed(3)})"></i></div>
        <div class="opp ${G.pl.length > 2 ? 'multi' : ''}">${oppLine()}</div>
        <section class="stage">
          <div class="rosco" id="rosco">${letters}
            <div class="rcenter"><div class="cl" id="cl"></div><div class="ct" id="ct"></div><div class="cs"><span class="s-ok">✓ <i id="nOk">0</i></span><span class="s-ko">✗ <i id="nKo">0</i></span></div></div>
          </div>
          <div class="panel">
            <div class="qcard" id="qcard"><div class="qtag" id="qtag"></div><p id="qtext"></p></div>
            <form id="af" autocomplete="off">
              <input id="ans" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Tu respuesta" placeholder="Escribe tu respuesta…">
              <button class="btn primary" type="submit">Responder</button>
            </form>
            <button class="btn pasa" type="button" data-act="pasa">⏭️ PASAPALABRA</button>
          </div>
        </section>
        <div class="overlay hidden" id="pauseOv"><div class="card center"><h2>⏸️ Pausa</h2><p>El tiempo está parado.</p><button class="btn big primary" data-act="resume">Seguir jugando</button></div></div>
      </main>`);
    fit();
    updateScore();
    document.getElementById('af').addEventListener('submit', e => { e.preventDefault(); submitAnswer(); });
  }

  const later = (fn, ms) => { const id = setTimeout(fn, ms); T.to.push(id); return id; };

  function playTurn() {
    const p = G.active, S = G.pl[p];
    audioUnlock();
    T = { p, R: S.R, idx: S.idx, busy: false, paused: false, left: S.left, endAt: 0, iv: null, lastSec: null, to: [] };
    renderGame();
    keepAwake(true);
    clockStart();
    nextLetter();
  }

  function clockStart() {
    T.endAt = performance.now() + T.left * 1000;
    clearInterval(T.iv);
    T.iv = setInterval(clockTick, 100);
  }
  function clockPause() { if (!T) return; T.left = Math.max(0, (T.endAt - performance.now()) / 1000); clearInterval(T.iv); }
  function clockResume() { if (!T) return; clockStart(); }
  function clockTick() {
    if (!T) return;
    T.left = Math.max(0, (T.endAt - performance.now()) / 1000);
    const el = document.getElementById('time');
    if (!el) return;
    el.textContent = fmt(T.left);
    el.classList.toggle('low', T.left <= 30);
    const bar = document.getElementById('bar');
    bar.style.transform = 'scaleX(' + Math.max(0, T.left / cfg.time) + ')';
    bar.classList.toggle('low', T.left <= 30);
    const s = Math.ceil(T.left);
    if (T.left <= 10 && s !== T.lastSec && T.left > 0) { T.lastSec = s; sfx.tick(); }
    if (T.left <= 0) endSegment('time');
  }

  function paint(i) {
    const el = document.getElementById('l' + i);
    if (!el) return;
    const st = T.R[i].st;
    el.className = 'letra ' + st + (i === T.idx && !T.busy ? ' cur' : '') + (i === T.idx && T.busy ? ' cur-busy' : '');
  }
  function updateScore() {
    const ok = T.R.filter(x => x.st === 'ok').length, ko = T.R.filter(x => x.st === 'ko').length;
    document.getElementById('nOk').textContent = ok;
    document.getElementById('nKo').textContent = ko;
  }

  function nextLetter() {
    if (!T) return;
    const n = T.R.length;
    const prev = T.idx;
    let found = -1;
    for (let k = 1; k <= n; k++) {
      const i = (prev + k + n) % n;
      if (T.R[i].st === 'pend' || T.R[i].st === 'pass') { found = i; break; }
    }
    if (found < 0) return endSegment('done');
    T.idx = found;
    T.busy = false;
    if (prev >= 0) paint(prev);
    paint(found);
    const it = T.R[found];
    const tag = it.q.t === 'c' ? `Contiene la ${it.L}` : `Con la ${it.L}`;
    document.getElementById('cl').textContent = it.L;
    document.getElementById('ct').textContent = it.q.t === 'c' ? 'Contiene la' : 'Empieza por';
    document.getElementById('qtag').textContent = tag;
    document.getElementById('qtext').textContent = it.q.q;
    document.getElementById('qcard').className = 'qcard';
    fit();   // con el teclado abierto, el rosco se ajusta al alto de esta pregunta
    const ans = document.getElementById('ans');
    ans.value = ''; ans.readOnly = false;
    if (!T.paused) ans.focus({ preventScroll: true });
    speak((it.q.t === 'c' ? 'Contiene la ' : 'Con la ') + NOMBRE_LETRA[it.L] + '. ' + it.q.q);
  }

  function submitAnswer() {
    if (!T || T.busy || T.paused) return;
    const ans = document.getElementById('ans');
    const v = ans.value;
    if (!v.trim()) { ans.classList.add('shake'); setTimeout(() => ans.classList.remove('shake'), 400); return; }
    if (['pasapalabra', 'pasa', 'pp'].includes(key(v))) return doPass();
    const it = T.R[T.idx];
    const ok = checkAnswer(it.q, v);
    it.st = ok ? 'ok' : 'ko';
    T.busy = true;
    ans.readOnly = true;
    clockPause();
    stopSpeech();
    paint(T.idx); updateScore();
    const card = document.getElementById('qcard');
    if (ok) {
      sfx.ok();
      card.className = 'qcard good';
      document.getElementById('qtag').textContent = '¡Correcto! 🎉';
      document.getElementById('qtext').textContent = it.q.a;
      later(() => { if (!T) return; clockResume(); nextLetter(); }, 1200);   // el reloj sigue parado: no resta tiempo
    } else {
      sfx.ko();
      card.className = 'qcard bad';
      document.getElementById('qtag').textContent = 'Era… 😅';
      document.getElementById('qtext').textContent = it.q.a;
      later(() => {
        if (!T) return;
        clockResume();
        const quedan = T.R.some(x => x.st === 'pend' || x.st === 'pass');
        // al fallar, el turno pasa al otro jugador (si el otro aún juega y quedan letras)
        if (quedan && nextP(T.p) !== null) return endSegment('fail');
        nextLetter();
      }, 2300);
    }
  }

  function doPass() {
    if (!T || T.busy || T.paused) return;
    const it = T.R[T.idx];
    it.st = 'pass';
    sfx.pass();
    paint(T.idx);
    if (nextP(T.p) !== null) return endSegment('pass');
    nextLetter();
  }

  function doPause() {
    if (!T || T.busy || T.paused) return;
    T.paused = true; clockPause(); stopSpeech();
    document.getElementById('pauseOv').classList.remove('hidden');
  }
  function doResume() {
    if (!T || !T.paused) return;
    T.paused = false;
    document.getElementById('pauseOv').classList.add('hidden');
    clockResume();
    const ans = document.getElementById('ans');
    if (ans) ans.focus({ preventScroll: true });
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur === 'game') doPause(); });

  function endSegment(reason) {
    if (!T) return;
    clearInterval(T.iv); T.to.forEach(clearTimeout);
    stopSpeech(); keepAwake(false);
    const p = T.p, S = G.pl[p], o = nextP(p);
    S.idx = T.idx;
    S.left = reason === 'time' ? 0 : Math.max(0, (T.endAt - performance.now()) / 1000);
    T = null;
    if (reason === 'pass' || reason === 'fail') {
      G.active = o;
      return renderRelay(reason === 'fail' ? nameOf(p) + ' ha fallado' : nameOf(p) + ' dice «pasapalabra»');
    }
    S.done = true; S.reason = reason;
    const perfect = S.R.every(x => x.st === 'ok');
    if (o === null) return renderFinal();
    G.active = o;
    renderRelay(reason === 'time' ? '¡Se acabó el tiempo de ' + nameOf(p) + '!' : (perfect ? '¡' + nameOf(p) + ' ha hecho el rosco perfecto!' : nameOf(p) + ' ha completado su rosco'));
    if (reason === 'time') sfx.end(); else if (perfect) { sfx.win(); confetti(); } else sfx.ok();
  }

  function resumen(p) {
    const S = G.pl[p];
    const ok = S.R.filter(x => x.st === 'ok').length, ko = S.R.filter(x => x.st === 'ko').length;
    return { ok, ko, rest: S.R.length - ok - ko, left: S.reason === 'done' ? Math.ceil(S.left) : 0 };
  }

  function registrarPartida(win, tie) {
    PL().forEach(p => {
      const n = nameOf(p), S = G.pl[p];
      const st = stats[n] = stats[n] || { g: 0, w: 0, e: 0, ok: 0, ko: 0, best: 0, racha: 0, mejorRacha: 0, temas: {}, letras: {}, hist: [] };
      const ok = S.R.filter(x => x.st === 'ok').length, ko = S.R.filter(x => x.st === 'ko').length;
      st.g++; st.ok += ok; st.ko += ko; st.best = Math.max(st.best, ok);
      if (win === p) { st.w++; st.racha++; st.mejorRacha = Math.max(st.mejorRacha, st.racha); }
      else if (win < 0 && tie.includes(p)) st.e++;
      else st.racha = 0;
      S.R.forEach(x => {
        if (x.st !== 'ok' && x.st !== 'ko') return;
        const t = temaDe(x.q), i = x.st === 'ok' ? 0 : 1;
        (st.temas[t] = st.temas[t] || [0, 0])[i]++;
        (st.letras[x.L] = st.letras[x.L] || [0, 0])[i]++;
      });
      st.hist.push({ n: cfg.levels[p], ok, ko }); st.hist = st.hist.slice(-8);
      // lista de fallos para repasar: entran las falladas y las pasadas sin responder; salen las acertadas
      let lista = (fallos[n] || []).slice();
      S.R.forEach(x => {
        if (x.st === 'ok') lista = lista.filter(id => id !== x.q.id);
        else if ((x.st === 'ko' || x.st === 'pass') && !lista.includes(x.q.id)) lista.unshift(x.q.id);
      });
      fallos[n] = lista.slice(0, 120);
    });
    store.set('stats', stats); store.set('fallos', fallos);
  }

  // sugerencia (nunca automática) de cambiar de nivel, según las últimas partidas
  function sugNivel(p) {
    const st = stats[nameOf(p)], lvl = cfg.levels[p];
    if (!st) return null;
    const ult = st.hist.filter(h => h.n === lvl).slice(-3);
    if (ult.length < 3) return null;
    const media = ult.reduce((n, h) => n + h.ok, 0) / 3;
    if (lvl === 1 && media >= 20) return { a: 2, txt: `💡 ${nameOf(p)} está acertando mucho (media de ${media.toFixed(0)} de 25). ¿Probar el Nivel 2?` };
    if (lvl === 2 && media <= 8) return { a: 1, txt: `💡 A ${nameOf(p)} le está costando (media de ${media.toFixed(0)} de 25). ¿Volver al Nivel 1?` };
    return null;
  }

  function renderFinal() {
    stopSpeech();
    const n = G.pl.length, res = PL().map(resumen);
    // clasificación: más aciertos y, a igualdad, menos fallos
    const rank = PL().sort((x, y) => (res[y].ok - res[x].ok) || (res[x].ko - res[y].ko));
    const tie = rank.filter(p => res[p].ok === res[rank[0]].ok && res[p].ko === res[rank[0]].ko);
    const win = tie.length === 1 ? rank[0] : -1;
    const listaTie = tie.map(nameOf);
    const titulo = win >= 0 ? '¡Gana ' + nameOf(win) + '!' : (tie.length === n ? '¡Empate!' : '¡Empatan ' + listaTie.slice(0, -1).join(', ') + ' y ' + listaTie[listaTie.length - 1] + '!');
    const orden = n === 2 ? [0, 1] : rank;
    const primera = !G.registrada;
    if (primera) {
      G.registrada = true;
      if (win >= 0) { wins[nameOf(win)] = (wins[nameOf(win)] || 0) + 1; store.set('wins', wins); }
      registrarPartida(win, tie);
      const url = location.origin + location.pathname.replace(/index\.html$/, '');
      G.texto = `🏆 PASAPALABRA · ${titulo}\n` + orden.map(p => `${nameOf(p)}: ${res[p].ok} ✅ · ${res[p].ko} ❌`).join('\n') + `\n¿Os atrevéis a jugar? ${url}`;
    }
    const col = p => {
      const r = res[p];
      const det = G.pl[p].R.map(x => `<li class="${x.st}"><b>${x.L}</b><span class="ra">${x.st === 'ok' ? '✅' : x.st === 'ko' ? '❌' : '⏳'} ${esc(x.q.a)}</span><small class="rq">${esc(x.q.q)}</small></li>`).join('');
      const malas = G.pl[p].R.filter(x => x.st === 'ko' || x.st === 'pass').length;
      return `
        <section class="res ${win === p || (tie.length < n && tie.includes(p)) ? 'winner' : ''}">
          ${win === p ? '<div class="crown">👑</div>' : ''}
          ${avatarHTML(p, 'md')}
          <h3>${esc(nameOf(p))}</h3>
          <div class="big-n">${r.ok}</div><div class="lab">aciertos</div>
          <div class="sub">❌ ${r.ko} fallos${r.rest ? ' · ⏳ ' + r.rest : ''}${r.left ? ' · ⏱️ ' + fmt(r.left) : ''}</div>
          <details><summary>Ver preguntas y respuestas</summary><ul class="det">${det}</ul></details>
          ${malas ? `<button class="btn small" data-act="repasoPartida" data-p="${p}">🔁 Repasar fallos (${malas})</button>` : ''}
        </section>`;
    };
    const sugs = PL().map(p => ({ p, s: sugNivel(p) })).filter(x => x.s).map(({ p, s: sg }) =>
      `<div class="sug"><p>${esc(sg.txt)}</p><button class="btn small" data-act="subirNivel" data-p="${p}" data-v="${sg.a}">Pasar al Nivel ${sg.a}</button></div>`).join('');
    setScreen('final', `
      <main class="screen final">
        <div class="emoji">${win >= 0 ? '🏆' : '🤝'}</div>
        <h2>${esc(titulo)}</h2>
        <div class="duel ${n > 2 ? 'multi' : ''}">${orden.map(col).join('')}</div>
        ${sugs}
        <button class="btn whats" data-act="whatsapp">💬 Enviar resultado por WhatsApp</button>
        <div class="row">
          <button class="btn primary" data-act="rematch">🔁 Revancha</button>
          <button class="btn" data-act="home">🏠 Inicio</button>
        </div>
      </main>`);
    if (primera) { sfx.win(); confetti(); }
  }

  /* ---------- repaso de fallos ---------- */
  let RV = null;
  const buscarQ = id => BANCO.find(b => b.id === id) || custom.find(c => c.id === id) || null;
  const fallosDe = n => (fallos[n] || []).map(buscarQ).filter(Boolean).map(q => ({ L: q.l, q }));
  const nFallos = () => PL().reduce((t, p) => t + fallosDe(nameOf(p)).length, 0);
  function quitarFallo(n, id) { fallos[n] = (fallos[n] || []).filter(x => x !== id); store.set('fallos', fallos); }

  function renderHub() {
    stopSpeech();
    const fila = p => { const n = fallosDe(nameOf(p)).length; return `
      <section class="card center">
        ${avatarHTML(p, 'md')}<h3>${esc(nameOf(p))}</h3>
        <p>${n ? `${n} pregunta${n === 1 ? '' : 's'} para repasar` : '¡Sin fallos pendientes! 🎉'}</p>
        ${n ? `<button class="btn primary" data-act="repasoLista" data-p="${p}">🔁 Repasar</button>` : ''}
      </section>`; };
    setScreen('hub', `
      <main class="screen">
        <h2>Repasar fallos</h2>
        <p class="hint">Aquí están las preguntas que falló o pasó cada uno. Sin reloj y sin prisa: cuando aciertes una a la primera, sale de la lista.</p>
        ${PL().map(fila).join('')}
        <button class="btn" data-act="home">🏠 Volver</button>
      </main>`);
  }

  function iniciarRepaso(nombre, items, volver) {
    if (!items.length) return;
    RV = { nombre, volver, total: items.length, queue: items.map(x => ({ L: x.L, q: x.q, reps: 0 })).sort(() => Math.random() - .5), bien: 0, quedan: [], busy: false, to: 0 };
    renderRepaso();
  }

  function renderRepaso() {
    const p = cfg.names.findIndex(n => n === RV.nombre);
    setScreen('repaso', `
      <main class="screen game repaso">
        <header class="hud">
          <div class="who">${p >= 0 ? avatarHTML(p, 'hud') : ''}<b>Repaso · ${esc(RV.nombre)}</b></div>
          <div class="time" id="rcount">1/${RV.total}</div>
          <div class="tools"><button type="button" data-act="rspeak" aria-label="Repetir la pregunta en voz alta">🔊</button></div>
        </header>
        <div class="bar"><i id="rbar" style="transform:scaleX(0)"></i></div>
        <section class="stage">
          <div class="rletra" id="rl"></div>
          <div class="panel">
            <div class="qcard" id="rqcard"><div class="qtag" id="rtag"></div><p id="rtext"></p></div>
            <form id="rf" autocomplete="off">
              <input id="rin" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="send" aria-label="Tu respuesta" placeholder="Escribe tu respuesta…">
              <button class="btn primary" type="submit">Comprobar</button>
            </form>
            <button class="btn pasa" type="button" data-act="rver">👀 Ver la respuesta</button>
            <button class="btn small" type="button" data-act="rsalir">⬅ Salir del repaso</button>
          </div>
        </section>
      </main>`);
    document.getElementById('rf').addEventListener('submit', e => { e.preventDefault(); responderRepaso(); });
    siguienteRepaso();
  }

  function siguienteRepaso() {
    if (!RV) return;
    const it = RV.queue[0];
    if (!it) return renderRepasoFin();
    RV.busy = false;
    const res = RV.bien + RV.quedan.length;
    document.getElementById('rcount').textContent = Math.min(res + 1, RV.total) + '/' + RV.total;
    document.getElementById('rbar').style.transform = 'scaleX(' + (res / RV.total) + ')';
    document.getElementById('rl').textContent = it.L;
    document.getElementById('rtag').textContent = (it.q.t === 'c' ? 'Contiene la ' : 'Con la ') + it.L + (it.reps ? ' · segundo intento' : '');
    document.getElementById('rtext').textContent = it.q.q;
    document.getElementById('rqcard').className = 'qcard';
    const inp = document.getElementById('rin'); inp.value = ''; inp.readOnly = false; inp.focus({ preventScroll: true });
    speak((it.q.t === 'c' ? 'Contiene la ' : 'Con la ') + NOMBRE_LETRA[it.L] + '. ' + it.q.q);
  }

  function resolverRepaso(ok) {
    const it = RV.queue.shift();
    RV.busy = true;
    stopSpeech();
    const card = document.getElementById('rqcard');
    document.getElementById('rin').readOnly = true;
    document.getElementById('rtext').textContent = it.q.a;
    if (ok) {
      sfx.ok(); card.className = 'qcard good'; document.getElementById('rtag').textContent = it.reps ? '¡Correcto! (se queda para otro repaso)' : '¡Correcto! 🎉';
      if (it.reps === 0) { RV.bien++; quitarFallo(RV.nombre, it.q.id); } else RV.quedan.push(it);
    } else {
      sfx.ko(); card.className = 'qcard bad'; document.getElementById('rtag').textContent = 'Era… 😅';
      it.reps++;
      if (it.reps < 2) RV.queue.push(it); else RV.quedan.push(it);
    }
    const rv = RV;
    rv.to = setTimeout(() => { if (RV === rv && cur === 'repaso') siguienteRepaso(); }, ok ? 900 : 2600);
  }

  function responderRepaso() {
    if (!RV || RV.busy) return;
    const inp = document.getElementById('rin'), v = inp.value;
    if (!v.trim()) { inp.classList.add('shake'); setTimeout(() => inp.classList.remove('shake'), 400); return; }
    if (['pasapalabra', 'pasa', 'pp'].includes(key(v))) return resolverRepaso(false);
    resolverRepaso(checkAnswer(RV.queue[0].q, v));
  }

  function renderRepasoFin() {
    stopSpeech();
    const rv = RV, m = rv.quedan.length;
    const todo = m === 0;
    setScreen('repasofin', `
      <main class="screen final">
        <div class="emoji">${todo ? '🎓' : '💪'}</div>
        <h2>${todo ? '¡Repaso perfecto!' : 'Repaso terminado'}</h2>
        <section class="card center">
          <p>Acertadas a la primera: <b class="s-ok">${rv.bien}</b> de ${rv.total}</p>
          ${m ? `<p>Se quedan para otro repaso: <b>${m}</b></p>` : '<p>Ya no queda ninguna pendiente de este repaso.</p>'}
          <p class="hint">Las que aciertas a la primera salen de la lista de fallos.</p>
        </section>
        ${m ? '<button class="btn primary" data-act="rrepetir">🔁 Repasar las que faltan</button>' : ''}
        <button class="btn" data-act="rsalir">⬅ Volver</button>
      </main>`);
    if (todo) { sfx.win(); confetti(); } else sfx.ok();
  }

  /* ---------- estadísticas ---------- */
  function renderStats() {
    stopSpeech();
    const nomTema = t => t === 'propia' ? '✏️ Propias' : ((TEMAS.find(x => x[0] === t) || [])[1] + ' ' + (TEMAS.find(x => x[0] === t) || [])[2]);
    const bloque = p => {
      const n = nameOf(p), st = stats[n];
      if (!st || !st.g) return `<section class="card center">${avatarHTML(p, 'md')}<h3>${esc(n)}</h3><p>Todavía no hay partidas jugadas.</p></section>`;
      const prec = st.ok + st.ko ? Math.round(st.ok / (st.ok + st.ko) * 100) : 0;
      const temas = Object.entries(st.temas).filter(([, v]) => v[0] + v[1] > 0).sort((x, y) => (y[1][0] / (y[1][0] + y[1][1])) - (x[1][0] / (x[1][0] + x[1][1])))
        .map(([t, v]) => { const pc = Math.round(v[0] / (v[0] + v[1]) * 100); return `<div class="srow"><span>${esc(nomTema(t))}</span><div class="sbar"><i style="width:${pc}%"></i></div><b>${pc}%</b></div>`; }).join('');
      const letras = Object.entries(st.letras).filter(([, v]) => v[1] > 0).sort((x, y) => y[1][1] - x[1][1]).slice(0, 5)
        .map(([L, v]) => `<span class="chip on lf">${L} <small>×${v[1]}</small></span>`).join('');
      return `
        <section class="card">
          <div class="shead">${avatarHTML(p, 'md')}<h3>${esc(n)}</h3></div>
          <div class="sgrid">
            <div><b>${st.g}</b><small>partidas</small></div>
            <div><b>${st.w}</b><small>victorias</small></div>
            <div><b>${st.best}</b><small>mejor rosco</small></div>
            <div><b>${prec}%</b><small>de acierto</small></div>
            <div><b>${st.racha}</b><small>racha actual</small></div>
            <div><b>${st.mejorRacha}</b><small>mejor racha</small></div>
          </div>
          ${temas ? `<span class="lbl">Acierto por tema</span>${temas}` : ''}
          ${letras ? `<span class="lbl">Letras que más se le atragantan</span><div class="chips">${letras}</div>` : ''}
          <button class="btn tiny danger" data-act="borrarStats" data-p="${p}">Borrar estadísticas de ${esc(n)}</button>
        </section>`;
    };
    setScreen('stats', `
      <main class="screen">
        <h2>📊 Estadísticas</h2>
        ${PL().map(bloque).join('')}
        <button class="btn" data-act="home">🏠 Volver</button>
      </main>`);
  }

  /* ---------- base de datos de preguntas ---------- */
  function renderBase() {
    stopSpeech();
    const cuenta = {};
    BANCO.forEach(b => { const t = b.c || 'cole'; (cuenta[t] = cuenta[t] || [0, 0, 0])[0]++; cuenta[t][b.n === 2 ? 2 : 1]++; });
    const total = BANCO.length + custom.length;
    const filas = TEMAS.map(([id, ic, nom]) => ({ nom: ic + ' ' + nom, n: (cuenta[id] || [0])[0], n1: (cuenta[id] || [0, 0])[1], n2: (cuenta[id] || [0, 0, 0])[2] }));
    if (custom.length) filas.push({ nom: '✏️ Propias', n: custom.length, n1: custom.filter(c => c.n !== 2).length, n2: custom.filter(c => c.n === 2).length });
    filas.sort((a, b) => b.n - a.n);
    const max = Math.max(1, ...filas.map(f => f.n));
    const pct = n => total ? (n / total * 100).toFixed(1).replace('.', ',') : '0';
    setScreen('base', `
      <main class="screen">
        <h2>🗂️ Base de datos de preguntas</h2>
        <section class="card center">
          <div class="big-n">${total}</div><div class="lab">preguntas en total</div>
          <p class="hint">Banco v${bancoVersion}: ${BANCO.length}${custom.length ? ' · propias: ' + custom.length : ''}</p>
        </section>
        <section class="card">
          ${filas.map(f => `<div class="srow brow"><span>${esc(f.nom)}</span><div class="sbar"><i style="width:${(f.n / max * 100).toFixed(1)}%"></i></div><b>${f.n} · ${pct(f.n)}%</b></div>
            <small class="bniv">Nivel 1: ${f.n1} · Nivel 2: ${f.n2}</small>`).join('')}
        </section>
        <button class="btn" data-act="home">🏠 Volver</button>
      </main>`);
  }

  /* ---------- acciones (delegación de eventos) ---------- */
  async function actualizarBanco() {
    const out = document.getElementById('upMsg');
    const say = (t, cls) => { if (out) { out.textContent = t; out.className = 'msg ' + (cls || ''); } };
    if (navigator.onLine === false) return say('Sin conexión: conéctate a internet y vuelve a probar.', 'bad');
    say('Buscando preguntas nuevas…');
    try {
      const res = await fetch('preguntas.js?v=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) throw new Error('http ' + res.status);
      const txt = await res.text();
      const remoto = new Function(txt + '\n;return { items: BANCO, v: typeof BANCO_VERSION !== "undefined" ? BANCO_VERSION : 1 };')();
      if (!validarBanco(remoto.items)) throw new Error('formato');
      const antes = new Set(BANCO.map(idBanco));
      const nuevas = remoto.items.filter(b => !antes.has(idBanco(b))).length;
      if (remoto.v <= bancoVersion && bancoFirma(remoto.items) === bancoFirma(BANCO)) {
        say(`Ya tienes las últimas: ${BANCO.length} preguntas ✅`, 'good');
      } else {
        BANCO.splice(0, BANCO.length, ...remoto.items);
        prepararBanco();
        bancoVersion = remoto.v;
        store.set('bank', { v: bancoVersion, items: remoto.items.map(b => ({ l: b.l, c: b.c, t: b.t, n: b.n, q: b.q, a: b.a, alt: b.alt || [] })) });
        say(nuevas ? `¡Actualizado! ${nuevas} preguntas nuevas (ahora ${BANCO.length}) ✅` : `¡Actualizado! Ahora hay ${BANCO.length} preguntas ✅`, 'good');
      }
      const info = document.getElementById('bankInfo');
      if (info) info.textContent = `Pasapalabra en familia¡¡¡ - versión ${bancoVersion} - ${BANCO.length} preguntas`;
      try { const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration(); if (reg) reg.update(); } catch (e) { /* nada */ }
    } catch (e) {
      say('No se pudo actualizar. Inténtalo de nuevo con internet.', 'bad');
    }
  }

  let delTimer = null;
  const actions = {
    home() { renderHome(); },
    setup() { renderSetup(); },
    tema(t) {
      syncNames();
      const p = +t.dataset.p, v = t.dataset.v, a = cfg.temas[p];
      if (a.includes(v)) { if (a.length > 1) cfg.temas[p] = a.filter(x => x !== v); }
      else cfg.temas[p] = TEMA_IDS.filter(x => x === v || a.includes(x));
      saveCfg(); renderSetup();
    },
    addJugador() {
      syncNames();
      const n = cfg.names.length; if (n >= MAXJ) return;
      cfg.names.push('Jugador ' + (n + 1)); cfg.levels.push(1); cfg.temas.push(defTemas(n));
      saveCfg(); renderSetup();
      window.scrollTo(0, document.body.scrollHeight);
    },
    quitarJugador() {
      syncNames();
      const n = cfg.names.length; if (n <= 2) return;
      if (!window.confirm('¿Quitar a ' + nameOf(n - 1) + ' de la partida?')) return;
      cfg.names.pop(); cfg.levels.pop(); cfg.temas.pop();
      delete photos[n - 1]; store.set('photos', photos);
      if (cfg.first !== 'random' && +cfg.first >= cfg.names.length) cfg.first = 'random';
      saveCfg(); renderSetup();
    },
    quitarFoto(t) { syncNames(); delete photos[+t.dataset.p]; store.set('photos', photos); renderSetup(); },
    help() { renderHelp(); },
    editor() { edMsg = ''; renderEditor(false); },
    updateBank() { actualizarBanco(); },
    install() { if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.finally(() => { deferredInstall = null; renderHome(); }); } },
    toggleSound() { audioUnlock(); cfg.sound = !cfg.sound; saveCfg(); if (cfg.sound) sfx.ok(); renderHome(); },
    toggleVoice() { audioUnlock(); cfg.voice = !cfg.voice; saveCfg(); if (cfg.voice) speak('Hola, ¡vamos a jugar!'); else stopSpeech(); renderHome(); },
    level(t) { cfg.levels[+t.dataset.p] = +t.dataset.v; saveCfg(); syncNames(); renderSetup(); },
    time(t) { cfg.time = +t.dataset.v; saveCfg(); syncNames(); renderSetup(); },
    first(t) { cfg.first = t.dataset.v === 'random' ? 'random' : +t.dataset.v; saveCfg(); syncNames(); renderSetup(); },
    start() { syncNames(); startGame(); },
    go() { playTurn(); },
    rematch() { cfg.first = 'random'; saveCfg(); startGame(); },
    whatsapp() {
      if (!G || !G.texto) return;
      const url = 'https://wa.me/?text=' + encodeURIComponent(G.texto);
      const w = window.open(url, '_blank', 'noopener');
      if (!w) location.href = url;
    },
    subirNivel(t) { cfg.levels[+t.dataset.p] = +t.dataset.v; saveCfg(); renderFinal(); },
    stats() { renderStats(); },
    base() { renderBase(); },
    borrarStats(t) {
      const n = nameOf(+t.dataset.p);
      if (!window.confirm('¿Borrar las estadísticas de ' + n + '?')) return;
      delete stats[n]; store.set('stats', stats); renderStats();
    },
    hub() { renderHub(); },
    repasoLista(t) { const n = nameOf(+t.dataset.p); iniciarRepaso(n, fallosDe(n), 'hub'); },
    repasoPartida(t) {
      const p = +t.dataset.p;
      iniciarRepaso(nameOf(p), G.pl[p].R.filter(x => x.st === 'ko' || x.st === 'pass').map(x => ({ L: x.L, q: x.q })), 'final');
    },
    rspeak() { if (RV && RV.queue[0]) { const it = RV.queue[0]; speak((it.q.t === 'c' ? 'Contiene la ' : 'Con la ') + NOMBRE_LETRA[it.L] + '. ' + it.q.q, true); } },
    rver() { if (RV && !RV.busy && RV.queue[0]) resolverRepaso(false); },
    rrepetir() { const rv = RV; iniciarRepaso(rv.nombre, rv.quedan.map(x => ({ L: x.L, q: x.q })), rv.volver); },
    rsalir() {
      const v = RV && RV.volver; if (RV) clearTimeout(RV.to); stopSpeech(); RV = null;
      if (v === 'final' && G) renderFinal(); else if (v === 'hub') renderHub(); else renderHome();
    },
    pasa() { doPass(); },
    pause() { doPause(); },
    resume() { doResume(); },
    speak() { if (T && !T.busy && !T.paused) { audioUnlock(); const it = T.R[T.idx]; speak((it.q.t === 'c' ? 'Contiene la ' : 'Con la ') + NOMBRE_LETRA[it.L] + '. ' + it.q.q, true); } },
    mute() {
      const on = cfg.sound || cfg.voice;
      cfg.sound = !on; cfg.voice = !on; saveCfg();
      if (on) stopSpeech();
      const b = document.getElementById('btnMute'); if (b) b.textContent = on ? '🔕' : '🔔';
      if (!on) { audioUnlock(); sfx.pass(); }
    },
    del(t) {
      if (t.dataset.armed) {
        custom = custom.filter(c => c.id !== t.dataset.id); store.set('custom', custom); clearTimeout(delTimer); edMsg = 'Pregunta borrada.'; edOk = true; renderEditor(false);
        const m = document.getElementById('edMsg'); if (m) { m.textContent = 'Pregunta borrada.'; m.className = 'msg good'; }
      } else {
        t.dataset.armed = '1'; t.textContent = '¿Seguro?'; t.classList.add('armed');
        clearTimeout(delTimer); delTimer = setTimeout(() => { t.dataset.armed = ''; t.textContent = '🗑️'; t.classList.remove('armed'); }, 3000);
      }
    },
    copyBackup() {
      const ta = document.getElementById('edBackup'), m = document.getElementById('edBkMsg');
      ta.select();
      const done = ok => { m.textContent = ok ? 'Copiado ✅' : 'Selecciona el texto y cópialo a mano.'; m.className = 'msg ' + (ok ? 'good' : 'bad'); };
      try { navigator.clipboard.writeText(ta.value).then(() => done(true), () => done(false)); } catch (e) { done(false); }
    },
    importBackup() {
      const ta = document.getElementById('edBackup'), m = document.getElementById('edBkMsg');
      try {
        const arr = JSON.parse(ta.value);
        if (!Array.isArray(arr)) throw new Error('formato');
        let n = 0;
        for (const c of arr) {
          if (!c || !LETRAS.includes(c.l) || !c.q || !c.a || !['e', 'c'].includes(c.t)) continue;
          if (custom.some(x => x.q === c.q && x.a === c.a)) continue;
          custom.push({ id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), l: c.l, t: c.t, n: c.n === 2 ? 2 : 1, q: String(c.q).slice(0, 220), a: String(c.a).slice(0, 40), alt: Array.isArray(c.alt) ? c.alt.map(String).slice(0, 10) : [] });
          n++;
        }
        store.set('custom', custom);
        edMsg = n ? `Importadas ${n} preguntas ✅` : 'No había preguntas nuevas.'; edOk = n > 0;
        renderEditor(false);
        const mm = document.getElementById('edMsg'); mm.textContent = edMsg; mm.className = 'msg ' + (edOk ? 'good' : 'bad');
      } catch (e) { m.textContent = 'Ese texto no es una copia válida.'; m.className = 'msg bad'; }
    }
  };

  function syncNames() {
    document.querySelectorAll('[data-name]').forEach(inp => { cfg.names[+inp.dataset.name] = inp.value.slice(0, 12); });
    saveCfg();
  }

  $app.addEventListener('click', e => {
    const t = e.target.closest('[data-act]');
    if (!t || !actions[t.dataset.act]) return;
    actions[t.dataset.act](t, e);
  });
  $app.addEventListener('input', e => {
    if (e.target.matches('[data-name]')) { cfg.names[+e.target.dataset.name] = e.target.value.slice(0, 12); saveCfg(); }
  });
  $app.addEventListener('change', e => {
    if (e.target.matches('[data-foto]')) { syncNames(); procesarFoto(e.target.files && e.target.files[0], +e.target.dataset.foto); }
  });
  $app.addEventListener('submit', e => {
    if (e.target.id === 'edForm') { e.preventDefault(); guardarPregunta(); }
  });

  /* ---------- instalación / modo sin conexión ---------- */
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => { try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch (e) { /* nada */ } });
  }

  // utilidades expuestas para pruebas
  window.PP = { actualizarBanco, bancoVersion: () => bancoVersion, checkAnswer, buildRosco, key, fold, LETRAS, conflict, get custom() { return custom; } };

  renderHome();
})();
