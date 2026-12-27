(function () {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], G = window.Game, BANK = window.BANK, SC = window.Scene;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Salvataggio nel browser ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('versogerusalemme.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('versogerusalemme.' + k, JSON.stringify(v)); } catch { /* memoria non disponibile: si gioca lo stesso */ } },
  del(k) { try { localStorage.removeItem('versogerusalemme.' + k); } catch { /* idem */ } }
};
const EMBLEMS = [['Stella di Davide', 'magen', '#255f94'], ['Menorà', 'menora', '#a8620c'], ['Melograno', 'melograno', '#b3382c'], ['Shofar', 'shofar', '#2d6b3f'], ['Arpa di Davide', 'arpa', '#7a4391'], ['Tavole della legge', 'tavole', '#3d5058']];
const prefs = Object.assign({ sound: true, music: .5, vol: .5, motion: true, timer: 45, mode: 'media', surprises: 1, missions: true, count: 4, names: [] }, store.get('prefs', {}));
if (prefs.music) prefs.vol = prefs.music;
const load = () => { const g = store.get('game', null);
  try { if (!g || g.version !== 4 || g.phase === 'end' || !(g.teams.length >= 2)) return null; if (g.item) G.trial(g); if (g.event) G.content(g); return g; } catch { return null; } };
let game = load(), saved = null, screen = 'home', ui = {}, clock = null, moving = false;
const demo = () => !!(game && game.demo);
const savePrefs = () => store.set('prefs', prefs);
function save() { if (demo()) return; store.set('game', game); store.set('seen', game.seen); }

// ---------- Icone ----------
const P = {
  magen: '<path fill="none" stroke="currentColor" stroke-width="2.300" stroke-linejoin="miter" d="M12 1.800L20.800 17H3.200zM12 22.200L3.200 7h17.600z"/>',
  menora: '<path fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" d="M12 5v16M2.500 5.500a9.500 9.500 0 0 0 19 0M5.700 5.500a6.300 6.300 0 0 0 12.600 0M8.900 5.500a3.100 3.100 0 0 0 6.200 0M7 21.800h10"/><path d="M2.500.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM5.700.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM8.900.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM12 .3q1.800 2.200 0 4-1.800-1.800 0-4zM15.100.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM18.300.8q1.700 2 0 3.500-1.700-1.500 0-3.500zM21.500.8q1.700 2 0 3.500-1.700-1.500 0-3.500z"/>',
  melograno: '<path fill-rule="evenodd" d="M7.500.8l2.300 1.700L12 .3l2.200 2.200L16.500.8l-1.300 5.400A8.600 8.600 0 1 1 8.800 6.200zM12 9.200a5.200 5.200 0 0 0-5 5.600c.3 2.800 2.400 4.900 5 4.900s4.700-2.100 5-4.900a5.200 5.200 0 0 0-5-5.600z"/><circle cx="12" cy="11.600" r="1.300"/><circle cx="9.500" cy="14" r="1.300"/><circle cx="14.500" cy="14" r="1.300"/><circle cx="12" cy="14.800" r="1.300"/><circle cx="10.600" cy="17.400" r="1.200"/><circle cx="13.600" cy="17.400" r="1.200"/>',
  shofar: '<path d="M.8 17.800C7 18.300 10.800 15.500 12.200 10.500 13.200 7 13.800 3.800 15.800 1l7.500 4.200c-2.300 3-2 5.800-3.600 9.300C17 20.300 9 22.800.8 20.300z"/>',
  arpa: '<path fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round" d="M5 2C.5 9 3 19 8.500 21.500h7C21 19 23.500 9 19 2M3.200 6.500h17.600"/><path fill="none" stroke="currentColor" stroke-width="1.300" d="M8 6.500v14M10.700 6.500v14M13.300 6.500v14M16 6.500v14"/>',
  tavole: '<path fill-rule="evenodd" d="M1.500 22V8a5 5 0 0 1 10 0v14zM12.500 22V8a5 5 0 0 1 10 0v14zM4 8.500v1.500h5V8.500zM4 12v1.500h5V12zM4 15.500V17h5v-1.500zM15 8.500v1.500h5V8.500zM15 12v1.500h5V12zM15 15.500V17h5v-1.500z"/>',
  note: '<path d="M9 3l12-2v15.500a3.500 3 0 1 1-2.500-2.900V6l-7 1.200v11.300A3.500 3 0 1 1 9 15.600z"/>',
  help: '<path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M7 8c0-7 10.500-6.500 10.500-.5 0 4-5.500 4-5.500 8"/><circle cx="12" cy="21" r="2"/>',
  boat: '<path d="M2 15h20l-3.500 6h-13zM11.500 2v11H4zM13.500 5l6 8h-6z"/>',
  tree: '<path d="M12 1a6 6 0 0 1 5.800 7.500A5 5 0 0 1 16 18h-2.500v5h-3v-5H8A5 5 0 0 1 6.200 8.500 6 6 0 0 1 12 1z"/>',
  scroll: '<path fill-rule="evenodd" d="M5 2h14a3 3 0 0 1 0 6v8a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6V8a3 3 0 0 1 0-6zm3 8v1.800h8V10zm0 3.600v1.800h6v-1.800z"/>',
  flame: '<path d="M13 1c1 5 7 7 7 13a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-2 3-5 2-9z"/>',
  people: '<circle cx="8" cy="7" r="4"/><circle cx="17" cy="8.500" r="3"/><path d="M1 21c0-6 3-8.500 7-8.500s7 2.500 7 8.500zM16.500 21c0-3.500-.800-6-2-7.700C19 12 23 14.500 23 21z"/>',
  mount: '<path d="M1 21L9 5l5 9 2.500-4L23 21z"/>',
  city: '<path fill-rule="evenodd" d="M2 22V9l3-3 3 3v3h1V6l3-5 3 5v6h1V9l3-3 3 3v13h-7v-5a3 3 0 0 0-6 0v5z"/>',
  book: '<path d="M11 5C8 3 5 3 2 3.500V20c3-.500 6-.500 9 1.500zM13 5c3-2 6-2 9-1.500V20c-3-.500-6-.500-9 1.500z"/>',
  sound: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  mute: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  full: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  gear: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="3"/><circle cx="9" cy="17" r="3"/>',
  horn: '<path d="M2 9c8 1 12-1 18-7l2 14c-5-3-9-4-13-2l1 6H6l-1-6-3-1z"/>',
  mask: '<path fill-rule="evenodd" d="M3 3c6 2 12 2 18 0 1 10-2 17-9 19C5 20 2 13 3 3zm3 6c1.500-1.500 3.500-1.500 5 0-1.500 1-3.500 1-5 0zm7 0c1.500-1.500 3.500-1.500 5 0-1.500 1-3.500 1-5 0zm-5 5c2 3 6 3 8 0-2.500 1-5.500 1-8 0z"/>',
  chain: '<g fill="none" stroke="currentColor" stroke-width="2.600"><rect x="1.500" y="8" width="12" height="8" rx="4"/><rect x="10.500" y="8" width="12" height="8" rx="4"/></g>',
  gift: '<path fill-rule="evenodd" d="M3 4h18v16H3zm2.500 2L12 11.500 18.500 6zM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',
  storm: '<path d="M7 14a5 5 0 0 1 .5-10A6 6 0 0 1 19 6a4 4 0 0 1 0 8z"/><path d="M8 16l-2 5M13 16l-2 6M18 16l-2 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  robber: '<path d="M2 1l13 11 2-2 2 2-2.500 2.500 5 5-2 2-5-5L12 19l-2-2 2-2L1 3z"/>',
  waters: '<path d="M1 3c5 1 8 4 8 9s-2 8-5 10H1zM23 3c-5 1-8 4-8 9s2 8 5 10h3z"/><path d="M12 6v15" stroke="currentColor" stroke-width="2" stroke-dasharray="2 2.500"/>',
  star: '<path d="M12 0l2 9 7 2-7 2-2 11-2-11-7-2 7-2z"/>',
  walls: '<path d="M1 22v-9h8v9zM10 22v-5h7v5zM18 22v-9h5v9zM3 11l5-3 2 5-3 0zM12 14l1-6 6 2-2 5z"/>',
  bread: '<path d="M2 14c0-6 5-9 10-9s10 3 10 9c0 3-2 5-4 5H6c-2 0-4-2-4-5zm5-4l2 4M11.500 8.500l1 5M16 10l0 4" fill-rule="evenodd"/>',
  eye: '<path fill-rule="evenodd" d="M12 5c6 0 10 7 10 7s-4 7-10 7S2 12 2 12s4-7 10-7zm0 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"/>',
  home: '<path d="M12 2L1 12h3v9h6v-6h4v6h6v-9h3z"/>'
};
const icon = (n, attr = 'class="i"') => `<svg ${attr} viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const tk = e => `<span class="tk" style="--t:${EMBLEMS[e][2]}">${icon(EMBLEMS[e][1])}</span>`;
const seal = (area, on = true) => `<span class="seal ${on ? '' : 'no'}" title="${BANK.areas[area].name}">${icon(BANK.areas[area].icon)}</span>`;
const pts = n => n.toLocaleString('it-IT');
const listing = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a.at(-1)}` : a[0];
const calm = () => !prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Suoni ----------
let ac;
function tone(notes, type = 'triangle', len = .16, gap = .11) {
  if (!prefs.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    notes.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + len); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len); });
  } catch { /* audio non disponibile */ }
}
const sfx = { halve: () => tone([440, 220, 165], 'square', .12, .09), tap: () => tone([330], 'sine', .07), go: () => tone([294, 392]), foot: n => tone([n % 2 ? 196 : 220], 'sine', .08), land: () => tone([294, 440, 587], 'triangle', .3, .07), key: n => { tone([110, 82], 'square', .14, .04); tone([523 * 1.122 ** n], 'triangle', .6); }, rumble: () => tone([48, 55, 44, 52, 46, 41], 'sawtooth', .6, .2), tick: () => tone([700], 'sine', .05), time: () => tone([392, 330, 262], 'triangle', .3, .2), others: () => tone([440, 554]), right: () => tone([392, 494, 587, 784], 'triangle', .35), wrong: () => tone([262, 233], 'sine', .35, .2), stamp: () => tone([98, 82], 'square', .12, .05), horn: () => tone([196, 294, 392, 392], 'sawtooth', .28, .17), storm: () => tone([70, 62, 55, 66, 50], 'sawtooth', .5, .16), star: () => tone([784, 988, 1175, 1568, 1175], 'sine', .7, .14), gates: () => tone([147, 196, 220, 294, 294, 392], 'sawtooth', .5, .24), win: () => tone([392, 392, 494, 587, 494, 587, 784], 'triangle', .45, .16) };

// ---------- Musica ----------
// Suoni d'ambiente degli imprevisti: si sentono prima di vedere la scena e finiscono quando si riparte.
// Ogni strato è rumore filtrato: [filtro, frequenza, volume, ondeggiamento al secondo]
const AIR = { tempesta: [['highpass', 1800, .12, .13], ['bandpass', 420, .4, .09]], briganti: [['bandpass', 520, .4, .16]], acque: [['lowpass', 500, .45, .22]], stella: [['bandpass', 900, .12, .1]], mura: [['lowpass', 110, .9, .5]], manna: [['bandpass', 700, .25, .12]] };
let air = null, noise;
function thunder(delay) {
  const t = ac.currentTime + delay, n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); n.buffer = noise; f.type = 'lowpass'; f.frequency.setValueAtTime(260, t); f.frequency.exponentialRampToValueAtTime(60, t + 2.4);
  g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.8, t + .09); g.gain.exponentialRampToValueAtTime(.0001, t + 2.8); n.connect(f).connect(g).connect(air.out); n.start(t); n.stop(t + 3);
}
function ambience() {
  const type = screen === 'play' && fresh() && !demo() && prefs.sound ? game.omen.type : '';
  if (air && air.type !== type) { const a = air; air = null; clearInterval(a.timer); a.out.gain.setTargetAtTime(0, ac.currentTime, .5); a.nodes.forEach(n => n.stop(ac.currentTime + 3)); }
  if (!type) return delete document.documentElement.dataset.air;
  try {
    if (!air) {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!document.hidden) ac.resume();
      if (!noise) { noise = ac.createBuffer(1, ac.sampleRate * 4, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      air = { type, out: ac.createGain(), nodes: [] }; air.out.gain.value = 0; air.out.connect(ac.destination);
      AIR[type].forEach(([kind, freq, vol, rate], i) => {
        const n = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(), l = ac.createOscillator(), depth = ac.createGain();
        n.buffer = noise; n.loop = true; f.type = kind; f.frequency.value = freq; g.gain.value = vol; l.frequency.value = rate; depth.gain.value = vol * .5;
        l.connect(depth).connect(g.gain); n.connect(f).connect(g).connect(air.out); n.start(0, i); l.start(); air.nodes.push(n, l);
      });
      if (type === 'tempesta') { thunder(2.5); air.timer = setInterval(() => { if (air && !document.hidden) thunder(0); }, 9000); }
    }
    air.out.gain.setTargetAtTime(ui.omen ? 1 : .5, ac.currentTime, .8); document.documentElement.dataset.air = type;
  } catch { air = null; }
}
// I due brani (viaggio e arrivo) si calcolano una volta sola, fuori dalla pagina principale; si parte dal primo tocco (lo chiedono i browser)
const RATE = 24000, tunes = {}; let song = null, songGain, songName = '';
const wanted = () => screen === 'play' && game && !demo() && (['final', 'end'].includes(game.phase) || (game.phase === 'trial' && game.final)) ? 'arrivo' : 'viaggio';
function music() {
  const name = wanted();
  if (!prefs.music && !song) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (!document.hidden) ac.resume();
    if (song && songName === name) return songGain.gain.setTargetAtTime(prefs.music * (fresh() && !demo() && prefs.sound ? .07 : .22), ac.currentTime, .4);
    if (tunes[name] === 'wait') return;
    if (tunes[name]) {
      if (song) { const old = song; songGain.gain.setTargetAtTime(0, ac.currentTime, .3); old.stop(ac.currentTime + 1.5); }
      song = ac.createBufferSource(); song.buffer = tunes[name]; song.loop = true; songGain = ac.createGain(); songGain.gain.value = 0; songName = name;
      song.connect(songGain).connect(ac.destination); song.start(); document.documentElement.dataset.music = 'on'; document.documentElement.dataset.tune = name; return music();
    }
    tunes[name] = 'wait';
    const play = data => { const buf = ac.createBuffer(1, data.length, RATE); buf.copyToChannel(data, 0); tunes[name] = buf; music(); };
    const here = () => setTimeout(() => play(window.Music.render(RATE, name)), 50);
    try {
      const url = URL.createObjectURL(new Blob([`const M=(${window.Music.source})();const x=M.render(${RATE},'${name}');postMessage(x,[x.buffer])`], { type: 'text/javascript' })), w = new Worker(url);
      w.onmessage = e => { w.terminate(); URL.revokeObjectURL(url); play(e.data); }; w.onerror = e => { e.preventDefault(); w.terminate(); here(); };
    } catch { here(); }
  } catch { /* audio non disponibile */ }
}
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });

// Nella ricerca del versetto il tempo c'è sempre, anche se per le altre prove è spento
const searching = () => !!game && game.phase === 'trial' && game.step === 'think' && G.trial(game).type === 'verso';
const trialTime = () => searching() ? G.SEARCH[game.level] : prefs.timer;
function stopClock() { clearInterval(clock); clock = null; }
function startClock(sec) {
  stopClock(); ui.time = ui.span = sec; if (!sec) return;
  const end = Date.now() + sec * 1000;
  clock = setInterval(() => {
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), n = $('.clock'); if (s === ui.time) return;
    ui.time = s; if (n) { n.textContent = s || 'Tempo!'; n.classList.toggle('low', s <= 5); }
    const sand = $('.sand i'); if (sand) sand.style.transform = `scaleX(${s / ui.span})`;
    if (!s) { stopClock(); sfx.time(); if (searching()) render(); } else if (s <= 5) sfx.tick();
  }, 100);
}

// ---------- Mappa ----------
const POS = { Damasco: [784, 119], Tiro: [482, 168], Capernaum: [576, 281], Carmelo: [430, 363], Nazaret: [523, 385], Cesarea: [390, 449], Samaria: [482, 508], Ioppe: [353, 577], Gerico: [622, 602], Gerusalemme: [470, 655], Nebo: [712, 716], Ebron: [430, 769], 'Beer-Sceba': [333, 851] };
const roadD = ([a, b], i) => { const p = POS[a], q = POS[b], k = i % 2 ? .12 : -.12; return `M${p}Q${(p[0] + q[0]) / 2 + (q[1] - p[1]) * k} ${(p[1] + q[1]) / 2 - (q[0] - p[0]) * k} ${q}`; };
$('#map').innerHTML = `<svg viewBox="0 0 1000 900" preserveAspectRatio="xMinYMid meet"><g id="cam"><image href="img/mappa.webp" x="-300" y="-200" width="2050" height="1300"/><rect id="tint" x="-300" y="-200" width="2050" height="1300"/><g id="stars">${Array.from({ length: 26 }, (_, i) => `<circle class="star" cx="${(i * 97) % 330 - 60}" cy="${(i * 53) % 330 - 60}" r="${1 + i % 3 * .6}" fill="#fff6d8" style="--n:${i % 7}"/>`).join('')}</g><defs><radialGradient id="halo"><stop offset="0" stop-color="#fff3b8"/><stop offset=".4" stop-color="#ffd35e" stop-opacity=".55"/><stop offset="1" stop-color="#ffc23c" stop-opacity="0"/></radialGradient></defs>
  <g transform="translate(150 430)"><g class="ship"><g stroke="#4a2c17" stroke-width="2.4" stroke-linejoin="round"><path d="M-46 0H50L34 24H-32z" fill="#a8743f"/><path d="M2 0V-72" fill="none"/><path d="M-32-62Q4-52 36-62 30-34 38-10 2-20-34-10-24-36-32-62z" fill="#f4e4ba"/><path d="M-30 9H44M2-72l16 5-16 5" fill="#a32a1c"/><path d="M-66 30q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0" fill="none"/></g></g></g><g transform="translate(196 575)"><g class="fish"><g stroke="#4a2c17" stroke-width="2.4" fill="#6f8d86" stroke-linejoin="round"><path d="M-50 8C-46-24 10-34 36-4 46-6 50-20 62-24 58-8 60 2 66 14 52 14 44 10 38 8z"/><circle cx="-26" cy="-8" r="2.6" fill="#4a2c17"/><path d="M-48 4q14 6 26 0" fill="none"/><path d="M-14-24q-4-14-14-14m14 14q2-16 12-16" fill="none"/><path d="M-66 12q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0" fill="none"/></g></g></g>
  <g class="birds" fill="none" stroke="#4a2c17" stroke-width="2.4" stroke-linecap="round"><path d="M0 0q8-9 14 0q6-9 14 0"/><path d="M34 16q7-8 12 0q5-8 12 0"/><path d="M-18 24q6-7 11 0q5-7 11 0"/></g>
  ${G.ROADS.map((r, i) => `<path class="road" d="${roadD(r, i)}"/>`).join('')}
  <circle class="halo" cx="470" cy="640" r="120" fill="url(#halo)"/><g id="omen"></g>
  ${Object.entries(POS).map(([n, [x, y]]) => `<g class="city ${n === G.HUB ? 'hub' : ''}" data-city="${n}" transform="translate(${x} ${y})"><circle r="60" fill="transparent"/><ellipse class="ring" rx="42" ry="17" cy="9"/><ellipse class="base" rx="${n === G.HUB ? 60 : 37}" ry="${n === G.HUB ? 19 : 13}" cy="9"/>${SC.city(n)}<g class="flags"></g><text y="${n === G.HUB ? 42 : 39}">${n}</text></g>`).join('')}<g id="trail"></g><g id="pawns"></g><g class="clouds" fill="#fffaf0">${[0, 1, 2].map(i => `<g style="--n:${i}"><ellipse cx="0" cy="${120 + i * 270}" rx="120" ry="26"/><ellipse cx="52" cy="${100 + i * 270}" rx="66" ry="30"/><ellipse cx="-46" cy="${106 + i * 270}" rx="52" ry="22"/></g>`).join('')}</g></g></svg>`;
const roads = $$('.road');
const pawnSVG = e => `<ellipse cx="9" cy="2" rx="21" ry="7" fill="#0005"/><path d="M-15 0C-15-14-6-16-6-32H6C6-16 15-14 15 0A15 6 0 0 1-15 0z" fill="${EMBLEMS[e][2]}" stroke="#2a1709" stroke-width="1.600"/><circle cy="-40" r="14" fill="${EMBLEMS[e][2]}" stroke="#2a1709" stroke-width="1.600"/>${icon(EMBLEMS[e][1], 'x="-9" y="-49" width="18" height="18" fill="#fff" color="#fff"')}`;
function pawnXY(i) {
  const c = game.teams[i].city, here = game.teams.map((t, k) => k).filter(k => game.teams[k].city === c), n = here.indexOf(i), [x, y] = POS[c];
  return here.length === 1 ? [x + 30, y + 4] : [x + [30, -32, 60, -62, 45, -47][n], y + (n > 3 ? -24 : 4)];
}
const place = (el, [x, y]) => el.setAttribute('transform', `translate(${x} ${y})`);
const fresh = () => !!(game && game.omen && game.omen.fresh);
// Il giorno passa con il viaggio: alba alla partenza, tramonto e luci accese verso la fine
function daytime() {
  if (!game || screen !== 'play') return 3;
  if (game.phase === 'end') return 4;
  return Math.round(4 * Math.max((game.round - 1) / game.rounds, Math.max(...game.teams.map(t => t.seals.length)) / game.goal * .75));
}
// Segni degli imprevisti sulla mappa
function drawOmen() {
  const o = game && screen === 'play' && !fresh() && game.omen, el = $('#omen'), key = o ? o.type + (o.city || '') : '';
  $('#map').dataset.omen = o ? o.type : ''; if (el.dataset.k === key) return; el.dataset.k = key;
  if (!o) return void (el.innerHTML = '');
  if (o.type === 'stella') { const [x, y] = POS[o.city]; el.innerHTML = `<g class="lodestar"><circle cx="${x}" cy="${y - 30}" r="95" fill="url(#halo)"/><path transform="translate(${x} ${y - 64})" d="M0-34l6 25 22 8-22 8-6 50-6-50-22-8 22-8z" fill="#fff8d8" stroke="#c98a1c" stroke-width="1.500"/></g>`; }
  if (o.type === 'tempesta') el.innerHTML = `<g class="squall" fill="#33444d">${[[150, 90], [260, 200], [90, 330], [230, 480], [110, 640], [220, 760]].map(([x, y], i) => `<g style="--n:${i}"><ellipse cx="${x}" cy="${y}" rx="92" ry="28"/><ellipse cx="${x + 30}" cy="${y - 20}" rx="50" ry="28"/><path d="M${x - 50} ${y + 34}l-9 26M${x - 12} ${y + 34}l-9 26M${x + 26} ${y + 34}l-9 26M${x + 60} ${y + 34}l-9 26" stroke="#e4f1f4" stroke-width="3" stroke-linecap="round"/></g>`).join('')}</g>`;
  if (o.type === 'briganti') { const k = roadIndex(...G.AMBUSH), p = roads[k].getPointAtLength(roads[k].getTotalLength() / 2); el.innerHTML = `<g transform="translate(${p.x} ${p.y})"><circle r="21" fill="#3a2212"/>${icon('robber', 'x="-13" y="-14" width="26" height="26" fill="#f4c653"')}</g>`; }
}
function drawMap() {
  $('#map').dataset.time = daytime(); drawOmen();
  const on = game && screen === 'play', D = on && game.phase === 'map' && !moving && !game.event && !fresh() && !G.ready(game) ? G.destinations(game) : [];
  const step = {}; // strade da evidenziare
  if (D.length) { const r = G.ways(game, G.team(game).city); D.slice().sort((a, b) => b.steps - a.steps).forEach(d => r[d.city].path.slice(1).forEach((c, i) => { const k = roadIndex(r[d.city].path[i], c); step[k] = Math.min(step[k] || 9, d.steps); })); }
  roads.forEach((el, i) => el.setAttribute('class', 'road ' + (on && G.omen(game, 'briganti') && G.AMBUSH.every(c => G.ROADS[i].includes(c)) ? 'cut' : step[i] === 1 ? 'on' : step[i] === 2 ? 'far' : '')));
  $$('.city').forEach(el => { const c = el.dataset.city, d = D.find(x => x.city === c);
    el.setAttribute('class', `city ${c === G.HUB ? 'hub' : ''} ${on && G.shut(game, c) ? 'shut' : ''} ${d && allowed(c) ? 'go' : ''} ${d && d.steps === 2 ? 'far' : ''} ${d && !d.has && allowed(c) ? 'need' : ''}`);
    const w = on && game.cities[c] ? game.cities[c].won : 0;
    const crowd = on && game.teams.filter(t => t.city === c).length > 1; // la bandierina sta a sinistra, libera dalla pedina; con più squadre si alza sopra le teste
    el.querySelector('.flags').innerHTML = w ? `<path class="flag" d="${crowd ? 'M-24 6v-82l20 8-20 8' : 'M-24 6v-44l-20 8 20 8'}" fill="${w > 1 ? '#a32a1c' : '#e3b04b'}" ${ui.planted === c ? 'data-new' : ''}/>` : ''; });
  $('#pawns').innerHTML = !on ? WALKERS : game.teams.map((t, i) => i).sort((a, b) => pawnXY(a)[1] - pawnXY(b)[1]).map(i => `<g data-i="${i}" transform="translate(${pawnXY(i)})"><g class="pawn ${i === game.turn && game.phase !== 'end' ? 'now' : ''}">${pawnSVG(game.teams[i].emblem)}</g></g>`).join('');
}
// Pellegrini che attraversano la mappa nella schermata iniziale
const tour = list => `M${POS[list[0]]}` + list.slice(1).map((c, i) => { const a = POS[list[i]], b = POS[c]; return `Q${(a[0] + b[0]) / 2 + 14} ${(a[1] + b[1]) / 2 - 10} ${b}`; }).join('');
const WALKERS = [['Beer-Sceba', 'Ebron', G.HUB], ['Damasco', 'Capernaum', 'Nazaret', 'Samaria', G.HUB], ['Tiro', 'Carmelo', 'Cesarea', 'Ioppe', G.HUB]].map((l, i) => `<g class="walker" style="offset-path:path('${tour(l)}');--n:${i}"><g class="pawn now">${pawnSVG(i)}</g></g>`).join('');
// L'inquadratura si avvicina alla città raggiunta, senza mai uscire dallo sfondo; durante il viaggio segue la pedina
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const frameOn = (x, y, k) => k === 1 ? '' : `translate(${clamp(500 - x * k, 1650 - 1750 * k, 300 * k)}px,${clamp(450 - y * k, 1050 - 1100 * k, 200 * k - 150)}px) scale(${k})`;
function camera() {
  if (moving) return;
  const near = game && screen === 'play' && ['level', 'final', 'trial'].includes(game.phase), [x, y] = near ? POS[G.team(game).city] : [500, 450], cam = $('#cam');
  document.body.classList.remove('moving'); cam.style.transition = ''; cam.style.transform = frameOn(x, y, near ? 1.35 : 1);
}
const roadIndex = (a, b) => G.ROADS.findIndex(r => r.includes(a) && r.includes(b));
// Un'orma: suola e tallone, girata nel verso del cammino, un passo a destra e uno a sinistra della strada
const PACE = 13;
function footprint(p, q, n) {
  const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, side = n % 2 ? 6.5 : -6.5;
  return `<g transform="translate(${p.x - dy / d * side} ${p.y + dx / d * side}) rotate(${Math.atan2(dy, dx) * 180 / Math.PI + 90})"><path class="foot" d="M0-6.5c2.4 0 3.200 2.200 2.800 4.300C2.500-.7 1.900.2 1.700 1h-3.400c-.2-.8-.8-1.700-1.100-3.200C-3.200-4.300-2.400-6.500 0-6.500zM-1.700 2.100h3.400c.6 4.200-4 4.200-3.400 0z"/></g>`;
}
// Il viaggio: la pedina parte da dov'era, la ripresa le si avvicina con calma, la segue e si ferma sulla città d'arrivo
const ZOOM = 2.5, READY = 1100, REST = 900;
function journey(from, done) {
  const to = G.team(game).city, path = G.ways(game, from)[to].path, el = () => $(`#pawns [data-i="${game.turn}"]`);
  if (calm() || path.length < 2) return done();
  const end = pawnXY(game.turn); G.team(game).city = from; const start = pawnXY(game.turn); moving = true; $('#trail').innerHTML = ''; $('#trail').classList.remove('gone');
  drawMap(); G.team(game).city = to; const pawns = $('#pawns').innerHTML; render(); $('#pawns').innerHTML = pawns; document.body.classList.add('moving'); $('#cam').style.transition = 'none';
  const legs = path.slice(1).map((c, i) => { const k = roadIndex(path[i], c); return { road: roads[k], len: roads[k].getTotalLength(), back: G.ROADS[k][0] !== path[i] }; });
  const total = legs.reduce((s, l) => s + l.len, 0), hops = Math.max(3, Math.round(total / 38)), ms = 1300 + total * 3.2, me = game;
  const at = d => { let l = legs[0]; for (l of legs) { if (d <= l.len) break; if (l !== legs.at(-1)) d -= l.len; } return l.road.getPointAtLength(l.back ? l.len - d : d); };
  const cam = { x: start[0], y: start[1] }, smooth = k => k * k * (3 - 2 * k), mix = (a, b, k) => a + (b - a) * k; let t0 = 0, last = 0, hop = 0, steps = 0, landed = false;
  requestAnimationFrame(function step(t) {
    if (screen !== 'play' || game !== me) { moving = false; camera(); return; }
    t0 = t0 || t; const dt = Math.min(60, t - (last || t)) / 1000, now = t - t0 - READY; last = t;
    const k = clamp(now / ms, 0, 1), way = k * k * (3 - 2 * k), p = at(total * way), next = at(total * Math.min(1, way + 30 / total)), e = el();
    // la pedina salta, si piega in avanti e si schiaccia quando tocca terra
    const beat = way * hops, up = k > 0 && k < 1 ? Math.abs(Math.sin(beat * Math.PI)) : 0, squash = k > 0 && k < 1 ? 1 - .2 * (1 - Math.min(1, up * 2.5)) : 1 - .22 * Math.max(0, Math.sin(clamp((now < 0 ? now + 300 : now - ms) / 300, 0, 1) * Math.PI));
    const lean = up * clamp((next.x - p.x) * .4, -13, 13), walked = total * way, off = smooth(clamp(1 - walked / 40, 0, 1)), on = smooth(clamp(1 - (total - walked) / 40, 0, 1)), first = at(0), goal = at(total);
    const x = p.x + (start[0] - first.x) * off + (end[0] - goal.x) * on, y = p.y + (start[1] - first.y) * off + (end[1] - goal.y) * on;
    if (e) e.setAttribute('transform', `translate(${x} ${y - up * 17}) rotate(${lean}) scale(${(2 - squash) * 1.12} ${squash * 1.12})`);
    if (Math.floor(beat) > hop && k < 1) { hop = Math.floor(beat); sfx.foot(hop); $('#trail').insertAdjacentHTML('beforeend', [-1, 0, 1].map(n => `<circle class="puff" cx="${x + n * 7}" cy="${y}" r="${6 - Math.abs(n)}" style="--x:${n * 13}px"/>`).join('')); }
    while ((steps + 1) * PACE < walked) { steps++; const d = steps * PACE; $('#trail').insertAdjacentHTML('beforeend', footprint(at(d), at(Math.min(total, d + 2)), steps)); }
    // la ripresa si avvicina con calma alla pedina ancora ferma, poi la accompagna per tutto il cammino
    const a = 1 - Math.exp(-dt * 5), near = smooth(clamp((t - t0) / 1700, 0, 1));
    cam.x = mix(cam.x, mix(x, next.x, .35), a); cam.y = mix(cam.y, mix(y, next.y, .35) - 14, a); $('#cam').style.transform = frameOn(mix(500, cam.x, near), mix(450, cam.y, near), mix(1, ZOOM, near));
    if (k === 1 && !landed) { landed = true; arrival(to); }
    if (now < ms + REST) return requestAnimationFrame(step);
    moving = false; done(); $('#trail').classList.add('gone'); setTimeout(() => { if (!moving) $('#trail').innerHTML = ''; }, 2400);
  });
}
// La città accoglie chi arriva: rimbalzo, onda di luce e scintille
function arrival(to) {
  const city = $(`.city[data-city="${to}"]`), pop = (q, f) => city.querySelector(q).animate(f.map(s => ({ transform: `scale(${s})` })), { duration: 750, easing: 'ease-out' }), [x, y] = POS[to];
  pop('.art', [1, 1.3, .92, 1.1, 1]); pop('text', [1, 1.2, 1]); sfx.land(); sparkle(city.querySelector('.base'), 40);
  $('#trail').insertAdjacentHTML('beforeend', [0, 1].map(n => `<ellipse class="wave" style="--n:${n}" cx="${x}" cy="${y + 9}" rx="42" ry="17"/>`).join(''));
}

// ---------- Partita guidata ----------
const DEMO_ITEM = { id: 'demo', type: 'intruso', area: 0, level: 'semplice', options: ['Mosè', 'Matteo', 'Marco', 'Luca'], ref: 'I quattro Vangeli', note: 'Gli altri hanno scritto un Vangelo. Questa era solo per provare!' };
G.byId.demo = DEMO_ITEM;
function startDemo(then) {
  saved = game; const g = G.create({ teams: [{ name: 'Voi', emblem: 0 }, { name: 'Altra squadra', emblem: 1 }], mode: 'media' });
  g.demo = true; g.cities.Gerico.type = 'intruso'; game = g; ui = { then }; screen = 'play'; render();
}
const allowed = c => !demo() || c === 'Gerico';
const COACH = {
  map: '<b>1. Scegliete la strada.</b> Ogni città offre una prova e il sigillo di un\'area della Bibbia. Andate a <b>Gerico</b>!',
  level: '<b>2. Scegliete il livello.</b> Più è difficile, più punti vale. Se altri hanno già conquistato la città, per il sigillo serve un livello più alto.',
  think: '<b>3. Ragionate insieme.</b> Tre elementi sono legati, uno no. Toccate l\'intruso, poi date la vostra risposta.',
  others: '<b>4. Tocca anche agli altri!</b> Le altre squadre alzano il cartello: se voi sbagliate, chi ha ragione guadagna punti.',
  verdict: '<b>5. Il sigillo è vostro!</b> Con la risposta giusta conquistate punti e sigillo.'
};
const coach = k => demo() ? `<div class="coach">${COACH[k]}</div>` : '';

// ---------- Viste ----------
// Che cosa si sente: musica di sottofondo (prefs.music è il volume, 0 = spenta) e suoni di gioco (prefs.sound)
const AUDIO = [['Musica e suoni', 1, 1], ['Solo suoni', 0, 1], ['Solo musica', 1, 0], ['Silenzio', 0, 0]];
const heard = () => !!prefs.music || prefs.sound;
const audioIs = ([, m, s]) => !!prefs.music === !!m && prefs.sound === !!s;
function setAudio(m, s) { if (heard()) prefs.last = [prefs.music ? 1 : 0, prefs.sound ? 1 : 0]; prefs.music = m ? prefs.vol : 0; prefs.sound = !!s; savePrefs(); }
const audioHTML = () => `<fieldset><legend>Che cosa volete sentire?</legend><div class="seg">${AUDIO.map((a, i) => `<button type="button" data-act="audio" data-v="${i}" aria-pressed="${audioIs(a)}">${a[0]}</button>`).join('')}</div><small>I suoni sono tuoni, pioggia, passi, trombe e risposte.</small></fieldset>`;
const seg = (key, list) => `<div class="seg">${list.map(([v, l]) => `<button type="button" data-act="pref" data-k="${key}" data-v='${JSON.stringify(v)}' aria-pressed="${prefs[key] === v}">${l}</button>`).join('')}</div>`;
const TIMERS = [[0, 'Senza tempo'], [30, '30 s'], [45, '45 s'], [60, '60 s'], [90, '90 s']];
const MODE_NAMES = { breve: 'Breve', media: 'Media', completa: 'Completa' };
const teamsHTML = () => `<div class="teams">${game.teams.map((t, i) => `<div class="team ${i === game.turn ? 'now' : ''}">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="p">${pts(t.score)}</span><span class="s">${BANK.areas.map((_, a) => seal(a, t.seals.includes(a))).join('')}<small>${t.finished ? 'arrivati' : `${t.seals.length}/${game.goal}`}</small></span></div>`).join('')}</div>`;
const missing = t => { const n = game.goal - t.seals.length; return n > 1 ? `vi mancano ${n} sigilli` : n === 1 ? 'vi manca 1 sigillo' : 'manca solo la prova finale'; };
const head = (title, small) => { const t = G.team(game); return `<div class="head">${tk(t.emblem)}<div><small>${small || (demo() ? 'Partita di prova' : `Giro ${game.round} di ${game.rounds} · ${missing(t)}`)}</small><h1>${title(esc(t.name))}</h1></div></div>`; };
const NEED = ['', 'sigillo da Intermedio', 'sigillo solo a Esperto'];

const side = {
  map: () => {
    if (moving) return head(n => `${n} in viaggio…`) + teamsHTML();
    if (game.event) return `<div class="head"><div><small>Prima che tocchi a ${esc(G.team(game).name)}</small><h1>C'è una sorpresa!</h1></div></div><button class="parcel" data-act="ev-open" data-primary><span class="wax">${icon('gift')}</span><b>Aprite la sorpresa</b><span>Coinvolge tutte le squadre e vale ${G.PRIZE} punti</span></button>` + teamsHTML();
    if (fresh()) return `<div class="head"><div><small>Comincia il giro ${game.round} di ${game.rounds}</small><h1>Qualcosa accade lungo la strada…</h1></div></div><button class="parcel omen" data-act="omen-open" data-primary><span class="wax">${icon('eye')}</span><b>${prefs.sound ? 'Tendete l\'orecchio…' : 'Alzate lo sguardo'}</b><span>Un imprevisto cambia il viaggio per tutte le squadre</span></button>` + teamsHTML();
    if (G.ready(game)) return head(n => `${n}, la strada è aperta!`) + `<p class="what">Avete i sigilli necessari. Vi aspetta la prova finale a Gerusalemme: chi la supera vince, a giro completato.</p><button class="btn" data-act="gofinal" data-primary>Andate a Gerusalemme</button>` + teamsHTML();
    const D = G.destinations(game), li = d => `<li><button data-act="travel" data-city="${d.city}" ${allowed(d.city) ? '' : 'disabled style="opacity:.4"'}>${seal(d.area, !d.has)}<div><b>${d.city}</b> <span>${G.TYPES[d.type]}</span></div><em>${d.has ? 'solo punti' : NEED[d.sealLevel] || (d.steps === 1 ? 'sigillo libero' : '')}</em></button></li>`;
    const far = D.filter(d => d.steps === 2);
    return coach('map') + head(n => `${n}, dove andate?`) + (game.omen ? `<p class="omen-bar">${icon(OMEN[game.omen.type].icon)}<span>${OMEN[game.omen.type].bar()}</span></p>` : '') + `<p class="sub">Una tappa</p><ul class="dest">${D.filter(d => d.steps === 1).map(li).join('')}</ul>${far.length && !demo() ? `<p class="sub">${G.omen(game, 'acque') ? 'Più lontano: a qualsiasi livello' : 'Marcia lunga: livello minimo Intermedio'}</p><ul class="dest two">${far.map(li).join('')}</ul>` : ''}` + teamsHTML();
  },
  level: () => {
    const c = G.team(game).city, st = game.cities[c], type = st.type, b = { chi: 'fino a 500', ordine: 200, intruso: 300, verso: 400, diretta: 400 }[type];
    return coach('level') + head(() => c, `${esc(G.team(game).name)}, siete a`) + `<div class="head">${seal(G.CITIES[c])}<div><b>${G.TYPES[type]}</b><br>${BANK.areas[G.CITIES[c]].topic}</div></div><p class="what">${G.starred(game) ? `<b>La stella vi ha guidati qui: +${G.STAR} punti se superate la prova.</b> ` : ''}${HELP[type]}</p>
      <div class="lev">${G.LEVEL_IDS.map(id => { const l = G.LEVELS[id], ok = G.canLevel(game, id); return `<button data-act="level" data-v="${id}" ${ok ? '' : 'disabled'}><span class="x">×${l.mult}</span><b>${l.name}</b><span class="v">${type === 'chi' ? `max ${pts(500 * l.mult)}` : pts(b * l.mult)}</span><span>${!ok ? 'Non disponibile dopo una marcia lunga' : G.givesSeal(game, game.turn, id) ? 'Punti e sigillo' : 'Solo punti'}</span></button>`; }).join('')}</div>` + teamsHTML();
  },
  final: () => head(n => `Prova finale per ${n}`) + `<p class="what">Le altre squadre si consultano e scelgono l'argomento della domanda. Non ci sono opzioni: serve la risposta esatta.</p><div class="areas">${BANK.areas.map((a, i) => `<button data-act="area" data-v="${i}">${seal(i)}${a.name}</button>`).join('')}</div>` + teamsHTML()
};
const HELP = {
  chi: 'Cinque indizi, dal più oscuro al più chiaro. Ogni indizio in più toglie 100 punti di base. Scrivete la risposta su un foglio: le opzioni compaiono dopo, solo per le altre squadre.',
  ordine: 'Quattro elementi da rimettere nella giusta sequenza.',
  intruso: 'Tre elementi sono legati, uno no. Se spiegate anche il perché, 100 punti in più.',
  verso: `Il gioco racconta un versetto con parole sue: cercatelo nella Bibbia e scrivete libro, capitolo e versetto. Avete ${G.SEARCH.semplice} secondi se conoscete il capitolo (Semplice), ${G.SEARCH.intermedio} se conoscete il libro (Intermedio), ${G.SEARCH.esperto} se sapete solo la zona della Bibbia (Esperto).`,
  diretta: 'Scrivete la risposta su un foglio, senza vedere le opzioni: quelle compaiono dopo, solo per le altre squadre.'
};

// Punti in palio: a ogni cambio il valore di prima si spezza in due e resta la metà
function worthHTML(s) {
  const n = s.halved || 0, full = G.worth(s), old = Array.from({ length: n }, (_, i) => pts(G.halve(s, full, i)));
  return `<span class="worth ${ui.split ? 'split' : ''}">${old.map((o, i) => `<s ${i === n - 1 ? 'class="last"' : ''}>${o}${i === n - 1 && ui.split ? `<i aria-hidden="true">${o}</i><i aria-hidden="true">${o}</i>` : ''}</s>`).join('')}<b>${pts(G.value(s))}</b> punti${n ? `<em>${n === 1 ? 'dimezzati' : `dimezzati ${n} volte`}</em>` : ''}</span>`;
}
function swapHTML(s) {
  const left = G.swapsLeft(s), dots = `<span class="pips" aria-hidden="true">${Array.from({ length: G.SWAPS }, (_, i) => `<i class="${i < left ? 'on' : i === left && ui.split ? 'gone' : ''}"></i>`).join('')}</span>`;
  return left ? `<button class="btn alt swap" data-act="redraw"><span>Cambia prova<small>da ${pts(G.value(s))} a ${pts(G.halve(s, G.worth(s), (s.halved || 0) + 1))} punti</small></span><span class="sr">, cambi rimasti: ${left}</span>${dots}</button>` : `<span class="swap none">Cambi finiti${dots}</span>`;
}
function trialHTML() {
  const s = game, q = G.trial(s), step = s.step, t = G.team(s), done = step === 'verdict', o = G.outcome(s), verse = q.type === 'verso', free = q.type === 'diretta' || q.type === 'chi' || verse;
  const title = q.type === 'chi' && q.area === 5 ? 'Che cosa sono?' : G.TYPES[q.type];
  const pick = q.type === 'intruso' || q.type === 'ordine', showOpts = pick || step === 'others';
  let h = `<section class="page ${step} ${ui.still ? '' : 'enter'} ${ui.hit ? 'thud' : ''} ${ui.shown ? 'shown' : ''}">${coach(step)}<div class="top"><span class="k">${s.final ? 'Prova finale' : title}</span>${tk(t.emblem)}<b>${esc(t.name)}</b>${s.ally !== null ? `<span>con</span>${tk(s.teams[s.ally].emblem)}<b>${esc(s.teams[s.ally].name)}</b>` : ''}<span>${s.final ? '' : `${G.LEVELS[s.level].name} ×${G.LEVELS[s.level].mult}, `}${worthHTML(s)}</span>${ui.bible && step === 'think' ? '<b>Bibbia aperta</b>' : ''}${step === 'think' && ui.time !== undefined && (prefs.timer || ui.bible || verse) ? `<span class="clock ${ui.time <= 5 ? 'low' : ''}" role="timer">${ui.time || 'Tempo!'}</span>` : ''}</div>`;
  if (q.type === 'chi') h += `<ol class="clues">${q.clues.map((c, i) => i < s.clues || done ? `<li class="${i === s.clues - 1 && ui.fresh ? 'new' : ''}">${esc(c)}</li>` : step === 'think' ? '<li class="hid">…</li>' : '').join('')}</ol>`;
  else if (verse) h += `<div class="riddle">${icon('book')}<div><small>${done ? 'Il versetto raccontato' : 'Quale versetto racconta questo?'}</small><h2>${esc(q.question)}</h2>${step === 'think' ? `<p class="where">Cercate qui: <b>${esc(q.where)}</b></p>` : ''}</div></div>${step === 'think' ? `<div class="sand"><i style="transform:scaleX(${ui.span ? (ui.time ?? 0) / ui.span : 1})"></i></div>` : ''}`;
  else h += `<h2>${q.type === 'intruso' ? 'Qual è l\'intruso, e perché?' : esc(q.question)}</h2>`;
  if (q.type === 'ordine' && step === 'think') h += '<p class="lead">Toccate gli elementi nell\'ordine giusto. Le altre squadre scrivono la loro sequenza su un foglio.</p>';
  if (showOpts) h += `<ul class="opts ${ui.deal ? 'deal' : ''}">${q.options.map((x, i) => { const l = G.LETTERS[i], pos = done && q.type === 'ordine' ? q.sequence.indexOf(l) : s.seq.indexOf(l), tag = pick && step === 'think' ? 'button' : 'div';
    const cls = done && q.type !== 'ordine' ? (l === q.right ? 'yes' : 'no' + (l === s.pick ? ' miss' : '')) : s.pick === l || (!done && pos >= 0) ? 'sel' : '';
    return `<li><${tag} class="opt ${cls}" ${tag === 'button' ? `data-act="choose" data-v="${l}" aria-pressed="${cls === 'sel'}"` : ''}><span class="L ${l}">${l}</span>${esc(x)}${q.type === 'ordine' && pos >= 0 ? `<span class="pos">${pos + 1}°</span>` : ''}</${tag}></li>`; }).join('')}</ul>`;
  if (step === 'think') {
    if (verse && !ui.pal) h += ui.time === 0 ? `<p class="tip over"><b>Tempo scaduto: chiudete le Bibbie.</b> ${esc(t.name)}, scrivete il riferimento che vi sembra giusto.</p>` : `<p class="tip"><b>Bibbie aperte, telefoni in tasca!</b> Cercano tutti. ${esc(t.name)}, scrivete sul foglio libro, capitolo e versetto. Vale anche il versetto subito prima o subito dopo.</p>`;
    else if (free && !ui.pal) h += `<p class="tip"><b>${esc(t.name)}, scrivete la risposta sul foglio, coperta.</b> Le opzioni compaiono dopo, solo per gli altri.</p>`;
    if (s.ally !== null) h += `<p class="tip"><b>${esc(t.name)} e ${esc(s.teams[s.ally].name)} giocano insieme:</b> una sola risposta, decisa in due.</p>`;
    if (ui.pal) h += `<div class="box"><h3>Barnaba: con quale squadra vi alleate?</h3><p class="lead">Ragionate insieme e date una sola risposta. Se è giusta, entrambe prendete i punti pieni e il sigillo, se vi manca. L'alleata non alza il cartello in questa prova. Si usa una volta a partita.</p><div class="pal">${s.teams.map((m, i) => i === s.turn ? '' : `<button data-act="ally" data-v="${i}">${tk(m.emblem)}${esc(m.name)}</button>`).join('')}</div><div class="row"><button class="btn link" data-act="pal">Annulla</button></div></div>`;
    else h += `<div class="row">${q.type === 'chi' && s.clues < 5 ? '<button class="btn alt" data-act="clue">Altro indizio</button>' : ''}${!demo() && G.canBible(s) ? `<button class="btn alt" data-act="bible">${icon('book')}Apri la Bibbia</button>` : ''}${!demo() && G.canBarnaba(s) ? `<button class="btn alt" data-act="pal">${icon('people')}Barnaba: chiedi aiuto</button>` : ''}
      <button class="btn" data-act="lock" ${G.complete(s) ? '' : 'disabled'} ${pick ? '' : 'data-primary'}>${verse ? 'Riferimento scritto' : free ? 'Risposta scritta' : 'Confermiamo'}</button>${demo() ? '' : swapHTML(s)}</div>`;
  }
  if (step === 'others') {
    const R = G.rivals(s);
    h += `<div class="box">${free ? `<p class="lead"><b>${esc(t.name)} ha già scritto la risposta e non può più cambiarla.</b> Le opzioni sono solo per le altre squadre.</p>` : ''}${!R.length ? '' : q.type === 'ordine' ? '<h3>Le altre squadre alzano il foglio con la loro sequenza.</h3>' : `<h3>Su i cartelli! Che cosa dicono le altre squadre?</h3><div class="votes">${R.map(i => voteRow(i, G.LETTERS.map(l => `<button class="${l}" data-act="vote" data-i="${i}" data-v="${l}" aria-pressed="${s.others[i] === l}">${l}</button>`).join(''))).join('')}</div>`}
      <div class="row"><button class="btn link" data-act="back">Torna alla prova</button><button class="btn" data-act="reveal" data-primary>Mostra la risposta</button></div></div>`;
  }
  if (done) {
    h += `<div class="answer">${free ? `<div class="big"><span class="L ${q.right}">${q.right}</span>${esc(q.options[G.LETTERS.indexOf(q.right)])}</div>` : q.type === 'ordine' ? `<div class="big">${q.sequence.join(' – ')}</div>` : ''}${q.note ? esc(q.note) + ' ' : ''}<b>${verse ? 'Vale anche il versetto subito prima o subito dopo.' : esc(q.ref)}</b></div>`;
    if (free) h += `<div class="row"><b>${esc(t.name)}, mostrate il foglio: la risposta è giusta?</b><div class="seg"><button class="good" data-act="ok" data-v="1" aria-pressed="${s.ok === true}">Giusto</button><button class="bad" data-act="ok" data-v="0" aria-pressed="${s.ok === false}">Sbagliato</button></div></div>`;
    if (q.type === 'intruso' && s.ok && !demo()) h += `<div class="row"><div class="seg"><button class="good" data-act="why" aria-pressed="${s.why}">Hanno spiegato il perché: +${G.why(s)}</button></div></div>`;
    if (q.type === 'ordine' && s.ok === false) h += `<div class="box"><h3>Quali altre squadre avevano la sequenza giusta?</h3><div class="votes">${G.rivals(s).map(i => voteRow(i, `<button class="tick" data-act="vote" data-i="${i}" data-v="ok" aria-pressed="${s.others[i] === 'ok'}">Giusta</button>`)).join('')}</div></div>`;
    if (s.ok !== null) h += `<div class="gain ${ui.hit || ui.shown ? 'pop' : ''}" role="status">${s.ok ? '' : `<span>${free ? '' : 'Risposta sbagliata. '}${s.final ? 'Potrete riprovare al prossimo turno.' : ''}</span>`}${o.gains.map((g, i) => g ? `<span>${o.seals.includes(i) ? seal(q.area) : ''}${tk(s.teams[i].emblem)}<b>${esc(s.teams[i].name)} +${pts(g)}</b>${o.seals.includes(i) ? 'e il sigillo!' : ''}${s.final && s.ok ? 'Prova superata!' : ''}</span>` : '').join('')}</div>`;
    h += `<div class="row">${demo() ? '' : '<button class="btn link" data-act="back">Correggi</button>'}<button class="btn" data-act="next" ${s.ok === null ? 'disabled' : 'data-primary'}>${s.final && s.ok ? 'Aprite le porte!' : 'Avanti'}</button></div>`;
  }
  if (!demo() && !done) h += `<div class="mini">${s.teams.map(m => `<div>${tk(m.emblem)}${esc(m.name)}: ${pts(m.score)}</div>`).join('')}</div>`;
  return h + '</section>';
}
// ---------- Imprevisti ----------
const OMEN = {
  tempesta: { icon: 'storm', ref: 'Atti 27:14', how: () => `Il vento agita il mare, come nel viaggio di Paolo verso Roma. <b>Per questo giro nessuno può andare a ${listing(G.SEA)}.</b> Chi è già lì può ripartire.`, bar: () => 'Tempesta: le città sul mare sono chiuse' },
  briganti: { icon: 'robber', ref: 'Luca 10:30', how: () => '<b>Per questo giro la strada tra Gerusalemme e Gerico è chiusa</b>, come se vi aspettassero i briganti della parabola. Per arrivarci bisogna fare il giro lungo.', bar: () => 'Briganti: chiusa la strada Gerusalemme–Gerico' },
  acque: { icon: 'waters', ref: 'Esodo 14:21-22', how: () => 'La strada si apre, come il mare davanti a Israele. <b>Per questo giro potete raggiungere qualsiasi città</b> e scegliere qualsiasi livello.', bar: () => 'Le acque aperte: tutte le città sono raggiungibili' },
  stella: { icon: 'star', ref: 'Matteo 2:9-10', how: () => `Una stella si ferma su <b>${game.omen.city}</b>. Per questo giro, chi va lì e supera la prova guadagna <b>${G.STAR} punti in più</b>.`, bar: () => `La stella è su ${game.omen.city}: +${G.STAR} punti` },
  mura: { icon: 'walls', ref: 'Giosuè 6:20', how: () => 'Le mura crollano, come a Gerico. <b>Per questo giro i sigilli si conquistano a qualsiasi livello</b>, anche dove altre squadre hanno già vinto.', bar: () => 'Mura cadute: sigilli a qualsiasi livello' },
  manna: { icon: 'bread', ref: 'Esodo 16:14-15', how: () => { const N = G.needy(game), one = N.length === 1; return `Un dono per chi è rimasto indietro: <b>${listing(N.map(i => esc(game.teams[i].name)))}</b> ${one ? 'può' : 'possono'} usare di nuovo gli aiuti già spesi. Chi li ha ancora tutti riceve ${G.MANNA} punti.`; }, bar: () => '' }
};
const omenHTML = () => { const o = game.omen, E = OMEN[o.type]; return `<section class="tableau enter ${o.type}">${SC.omen(o.type)}<div class="caption"><p class="lead">${icon(E.icon)} Imprevisto di viaggio</p><h2>${G.OMENS[o.type]}</h2><p class="how">${E.how()} <span class="ref">${E.ref}</span></p><button class="btn" data-act="omen-ok" data-primary>Riprendiamo il viaggio</button></div></section>`; };

// ---------- Missioni segrete ----------
const missionsHTML = () => { const m = ui.peek !== undefined && G.MISSIONS[game.teams[ui.peek].mission];
  if (m) return `<section class="page missions mid"><p class="lead">Occhi chiusi! Guarda solo ${esc(game.teams[ui.peek].name)}.</p><div class="secret"><small>Carta ${game.teams[ui.peek].mission + 1}</small><b>${m.name}</b><p>${m.task}</p><small>${m.ref}</small></div></section>`;
  return `<section class="page missions mid ${ui.still ? '' : 'enter'}"><h2>Una missione segreta per ogni squadra</h2><p class="lead">Leggetela in silenzio e non ditela a nessuno. Chi la compie riceve <b>${G.MISSION} punti</b>: si scopre solo all'arrivo.</p>
    <div class="cards">${game.teams.map((t, i) => `<div class="card" style="--n:${i};--t:${EMBLEMS[t.emblem][2]}">${tk(t.emblem)}<b>${esc(t.name)}</b><span class="num">Carta ${t.mission + 1}</span><button class="btn alt" data-act="peek" data-v="${i}">${icon('eye')}Mostra qui</button></div>`).join('')}</div>
    <p class="tip">Con le carte stampate, date a ogni squadra quella con il suo numero. Senza carte, toccate «Mostra qui» mentre tutti gli altri chiudono gli occhi: la missione resta visibile 7 secondi.</p>
    <div class="row mid"><button class="btn" data-act="embark" data-primary>Tutti sanno la propria missione</button><a class="btn link" href="missioni.html" target="_blank" rel="noopener">Stampa le carte</a></div></section>`; };

// ---------- Sorprese lungo la strada ----------
const EVENT = {
  tutti: { icon: 'horn', how: 'Una sola domanda per tutte le squadre. Al segnale alzate insieme il cartello: chi ha ragione vince.' },
  corsa: { icon: 'book', how: 'Bibbie chiuse e sollevate in alto, telefoni in tasca. Compare un passo: vince la prima squadra che lo trova e lo legge ad alta voce.' },
  mimo: { icon: 'mask', how: n => `Una persona di ${n}, ultima in classifica, mima una scena biblica senza parlare. Tutti possono indovinare. Vincono chi indovina e la squadra di chi mima.` },
  catena: { icon: 'chain', how: 'A turno ogni squadra dice una parola della categoria, senza ripetizioni e in 10 secondi. Chi sbaglia o si blocca esce. Vince l\'ultima rimasta.' },
  coro: { icon: 'people', how: 'Per una volta giocate tutti insieme. Completate l\'elenco in 60 secondi: se la sala raggiunge l\'obiettivo, vincono tutte le squadre.' }
};
const eventTime = t => ({ tutti: prefs.timer, coro: 60, catena: 10 }[t] || 0);
const teamPick = (act, on) => game.teams.map((t, i) => `<button data-act="${act}" data-v="${i}" aria-pressed="${on === i}">${tk(t.emblem)}${esc(t.name)}</button>`).join('');
function eventHTML() {
  const s = game, ev = s.event, E = EVENT[ev.type], c = G.content(s), done = ev.step === 'done', actor = s.teams[ev.turn];
  let h = `<section class="page event ${ev.type} ${ev.step} ${ui.still ? '' : 'enter'} ${ui.shown ? 'shown' : ''}">`;
  if (ev.step === 'intro') return h + `<div class="mid"><span class="wax">${icon(E.icon)}</span><p class="lead">Sorpresa lungo la strada</p><h2>${G.EVENTS[ev.type]}</h2><p class="how">${typeof E.how === 'function' ? E.how(`<b>${esc(actor.name)}</b>`) : E.how}</p><p class="prize">Premio: ${G.PRIZE} punti. Chi vince e ha già usato «Apri la Bibbia» può usarla di nuovo.</p><div class="row mid"><button class="btn" data-act="ev-start" data-primary>Cominciamo</button><button class="btn link" data-act="ev-skip">Salta</button></div></div></section>`;
  h += `<div class="top"><span class="k">${G.EVENTS[ev.type]}</span><span>${G.PRIZE} punti</span>${!done && ui.time !== undefined ? `<span class="clock ${ui.time <= 5 ? 'low' : ''}" role="timer">${ui.time || 'Tempo!'}</span>` : ''}</div>`;
  const end = (label, off) => `<button class="btn" data-act="ev-done" ${off ? 'disabled' : ''}>${label}</button>`;
  if (ev.type === 'tutti') {
    h += `<h2>${esc(c.question)}</h2><ul class="opts ${ui.deal ? 'deal' : ''}">${c.options.map((x, i) => { const l = G.LETTERS[i]; return `<li><div class="opt ${done ? l === c.right ? 'yes' : 'no' : ''}"><span class="L ${l}">${l}</span>${esc(x)}</div></li>`; }).join('')}</ul>`;
    if (done) h += `<div class="answer">${esc(c.note)} <b>${esc(c.ref)}</b></div>`;
    else h += `<div class="box"><h3>Tre, due, uno: su i cartelli!</h3><div class="votes">${s.teams.map((t, i) => voteRow(i, G.LETTERS.map(l => `<button class="${l}" data-act="ev-vote" data-i="${i}" data-v="${l}" aria-pressed="${ev.votes[i] === l}">${l}</button>`).join(''))).join('')}</div></div><div class="row">${end('Mostra la risposta')}</div>`;
  }
  if (ev.type === 'corsa') {
    if (ev.open) h += `<p class="verse">${esc(c)}</p>`;
    else h += ui.count ? `<p class="verse count">${ui.count}</p>` : `<p class="verse small">Bibbie in alto!</p><div class="row mid"><button class="btn" data-act="ev-go" data-primary>Mostra il passo</button></div>`;
    if (ev.open && !done) h += `<div class="box"><h3>Chi lo ha letto per primo?</h3><div class="pal">${teamPick('ev-win', ev.win)}</div></div><div class="row">${end('Assegna il premio', ev.win === null)}<button class="btn link" data-act="ev-none">Nessuno lo ha trovato</button></div>`;
  }
  if (ev.type === 'mimo') {
    if (done) h += `<p class="verse small">${esc(c)}</p>`;
    else if (ui.secret) h += `<p class="lead mid">Occhi chiusi! Guarda solo chi mima.</p><p class="verse">${esc(c)}</p>`;
    else if (!ev.open) h += `<p class="verse small">Chiudete tutti gli occhi!</p><p class="lead mid">Deve guardare solo chi mima per ${esc(actor.name)}. La scena resta visibile 6 secondi, poi sparisce.</p><div class="row mid"><button class="btn" data-act="ev-secret" data-primary>Occhi chiusi, mostra la scena</button></div>`;
    else h += `<p class="verse small">Aprite gli occhi: che scena è?</p><div class="box"><h3>Chi ha indovinato per primo?</h3><div class="pal">${teamPick('ev-win', ev.win)}</div></div><div class="row">${end('Mostra la scena e assegna il premio', ev.win === null)}<button class="btn link" data-act="ev-none">Nessuno ha indovinato</button><button class="btn link" data-act="ev-secret">Rivedi la scena, a occhi chiusi</button></div>`;
  }
  if (ev.type === 'catena') {
    h += `<p class="verse small">${esc(c)}</p><div class="ring-teams">${s.teams.map((t, i) => `<div class="link ${ev.out.includes(i) ? 'out' : i === ev.turn ? 'cur' : ''}">${tk(t.emblem)}<b>${esc(t.name)}</b><span>${ev.out.includes(i) ? 'fuori' : done ? 'vince!' : i === ev.turn ? 'tocca a voi' : 'in gioco'}</span></div>`).join('')}</div>`;
    if (!done) h += `<div class="row mid"><button class="btn" data-act="ev-pass" data-primary>Valida, avanti</button><button class="btn alt" data-act="ev-out">Fuori: errore, ripetizione o tempo</button></div>`;
  }
  if (ev.type === 'coro') {
    const goal = G.coroGoal(s), n = ev.found.length;
    h += `<h2>${esc(c.title)}</h2><p class="lead">${done ? `<b>${esc(c.ref)}</b>` : `Obiettivo: ${goal} su ${c.items.length}. L'animatore tocca le risposte che sente; la sala vede solo l'iniziale.`}</p><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${goal}" aria-valuenow="${Math.min(n, goal)}"><i style="transform:scaleX(${Math.min(1, n / goal)})"></i></div>
      <div class="tiles">${c.items.map((x, i) => { const f = ev.found.includes(i); return `<button data-act="ev-tile" data-v="${i}" class="${f ? 'found' : done ? 'missed' : ''} ${ui.tile === i ? 'flip' : ''}" ${done ? 'disabled' : ''} aria-pressed="${f}">${f || done ? esc(x) : `${esc(x[0])}…`}</button>`; }).join('')}</div>`;
    if (!done) h += `<div class="row"><b>${n >= goal ? 'Obiettivo raggiunto!' : `Trovate ${n} di ${goal}`}</b>${end(n >= goal ? 'Premio a tutti!' : 'Concludi')}</div>`;
  }
  if (done) {
    const w = G.eventWinners(s);
    h += `<div class="gain ${ui.shown ? 'pop' : ''}" role="status">${w.length ? w.map(i => `<span>${tk(s.teams[i].emblem)}<b>${esc(s.teams[i].name)} +${G.PRIZE}</b>${s.teams[i].bible ? '' : `e di nuovo ${icon('book')} Apri la Bibbia`}</span>`).join('') : '<span>Questa volta il premio resta sulla strada. Si riparte!</span>'}</div><div class="row"><button class="btn link" data-act="ev-back">Correggi</button><button class="btn" data-act="ev-close" data-primary>Riprendiamo il viaggio</button></div>`;
  }
  return h + '</section>';
}
const voteRow = (i, buttons) => `<div class="vote" role="group" aria-label="${esc(game.teams[i].name)}">${tk(game.teams[i].emblem)}<span class="n">${esc(game.teams[i].name)}</span>${buttons}</div>`;

// ---------- Guida illustrata ----------
const need = () => game && !demo() && screen === 'play' ? game.goal : G.MODES[prefs.mode].goal;
const opt = (l, x, c = '') => `<div class="opt ${c}"><span class="L ${l}">${l}</span>${x}</div>`;
const GUIDE = [
  () => ['Lo scopo del gioco', `<div class="g-flow"><div><span class="g-pic">${BANK.areas.map((_, a) => a).slice(0, need()).map(a => seal(a)).join('')}</span><b>1. Raccogliete ${need()} sigilli</b></div><i>➜</i><div><span class="g-pic big">${icon('city')}</span><b>2. Tornate a Gerusalemme</b></div><i>➜</i><div><span class="g-pic big">${icon('scroll')}</span><b>3. Superate la prova finale</b></div></div>`,
    'Siete pellegrini in viaggio nelle terre della Bibbia. <b>Vince la squadra che raccoglie i sigilli, torna a Gerusalemme e risponde bene alla domanda finale.</b>'],
  () => ['Il vostro turno, in tre mosse', `<div class="g-flow"><div><span class="g-pic big">${icon('mount')}</span><b>1. Scegliete una città</b><small>Vicina, oppure lontana con la marcia lunga: la prova sarà almeno Intermedia.</small></div><i>➜</i><div><span class="g-pic x3"><b>×1</b><b>×2</b><b>×3</b></span><b>2. Scegliete il livello</b><small>Più è difficile, più punti vale.</small></div><i>➜</i><div><span class="g-pic big">${icon('book')}</span><b>3. Rispondete</b><small>Consultatevi e date una sola risposta.</small></div></div>`,
    'Risposta giusta: <b>punti e sigillo</b>. Risposta sbagliata: non perdete nulla, ma tocca agli altri.'],
  () => ['I sigilli', `<div class="g-seals">${BANK.areas.map((a, i) => `<div>${seal(i)}<span><b>${a.name}</b><small>${Object.keys(G.CITIES).filter(c => G.CITIES[c] === i).join(' o ')}</small></span></div>`).join('')}</div>`,
    `I sigilli sono sei, uno per area della Bibbia, e ogni area ha due città. <b>Ve ne servono ${need()} diversi.</b> Dove un'altra squadra ha già vinto, per il sigillo serve un livello più alto: chi arriva prima è avvantaggiato.`],
  () => ['Le cinque prove', `<div class="g-types"><div><b>Chi sono?</b><small>Cinque indizi: meno ne usate, più punti fate.</small></div><div><b>Risposta diretta</b><small>Una domanda, senza opzioni.</small></div><div><b>Metti in ordine</b><small>Quattro elementi nella giusta sequenza.</small></div><div><b>L'intruso</b><small>Trovate quello che non c'entra, e dite perché.</small></div><div class="wide"><b>Indovina il verso</b><small>Il gioco racconta un versetto con parole sue: cercatelo nella Bibbia prima che finisca il tempo.</small></div></div>`,
    `In Chi sono?, Risposta diretta e Indovina il verso la squadra di turno <b>scrive la risposta su un foglio prima di vedere le opzioni</b>, che servono solo alle altre squadre. <b>Potete cambiare prova ${G.SWAPS} volte in tutta la partita</b>, ma ogni cambio dimezza i punti.`],
  () => ['Giocano sempre tutti', `<div class="g-flow"><div><span class="g-pic cards">${G.LETTERS.map(l => `<span class="L ${l}">${l}</span>`).join('')}</span><b>I cartelli</b><small>Se la squadra di turno sbaglia, guadagna punti chi ha alzato quello giusto.</small></div><div><span class="g-pic big">${icon('gift')}</span><b>Le sorprese</b><small>Ogni tanto, una sfida per tutte le squadre insieme.</small></div><div><span class="g-pic big">${icon('people')}</span><b>Gli aiuti</b><small>Una volta a partita: Apri la Bibbia per 60 secondi. Da tre squadre in su, Barnaba: rispondete con un'altra squadra.</small></div></div>`,
    'Anche quando non è il vostro turno, <b>pensate alla risposta e alzate il cartello</b>.'],
  () => ['Il viaggio riserva imprevisti', `<div class="g-flow"><div><span class="g-pic big">${icon('storm')}</span><b>Gli imprevisti</b><small>A volte, a inizio giro, la mappa cambia per tutti: una tempesta chiude il mare, una stella illumina una città…</small></div><div><span class="g-pic big">${icon('eye')}</span><b>La missione segreta</b><small>Ogni squadra ne riceve una e non la rivela. Si scopre all'arrivo e vale ${G.MISSION} punti.</small></div></div>`,
    'Gli imprevisti durano un giro e valgono allo stesso modo per tutte le squadre. <b>Tenete d\'occhio la mappa e la vostra missione</b>, ma i sigilli contano di più.'],
  () => ['Come si vince', `<ol class="g-win"><li><b>Prova finale superata.</b> Con ${need()} sigilli andate a Gerusalemme: le altre squadre scelgono l'argomento e voi rispondete senza opzioni. Se sbagliate, riprovate al turno dopo.</li><li><b>Più sigilli.</b> Se i giri finiscono e nessuno ha superato la prova finale, vince chi ha più sigilli.</li><li><b>Più punti.</b> I punti decidono solo in caso di parità.</li></ol>`,
    'Quando una squadra supera la prova finale si completa il giro, così tutte hanno giocato lo stesso numero di turni.']
];
function guide() {
  const n = ui.page || 0, [title, pic, text] = GUIDE[n](), last = n === GUIDE.length - 1, playing = screen === 'play' && !ui.then;
  $('#guide').innerHTML = `<div class="g-top"><small>Come si gioca, ${n + 1} di ${GUIDE.length}</small><button class="btn link" data-act="guide-end">${ui.then ? 'Salta la spiegazione' : 'Chiudi'}</button></div><h2 id="guide-title">${title}</h2><div class="g-body">${pic}<p>${text}</p></div>
    <div class="row"><button class="btn alt" data-act="guide-go" data-v="-1" ${n ? '' : 'disabled'}>Indietro</button>${last ? `${playing ? '' : '<button class="btn alt" data-act="guide-try">Proviamo un turno insieme</button>'}<button class="btn" data-act="guide-end">${ui.then ? 'Al sorteggio!' : 'Ho capito'}</button>` : '<button class="btn" data-act="guide-go" data-v="1">Avanti</button>'}<span class="dots">${GUIDE.map((_, i) => `<i class="${i === n ? 'on' : ''}"></i>`).join('')}</span></div>`;
  const b = $$('#guide .row .btn').at(-1); if (b) b.focus({ preventScroll: true }); $('#guide').scrollTop = 0;
}

// ---------- Sorteggio ----------
const lotsHTML = () => { const T = game.teams.slice().sort((a, b) => a.emblem - b.emblem), w = game.teams[0], shown = game.drawn && !ui.spin;
  return `<section class="page lots mid ${ui.still ? '' : 'enter'}"><h2>${shown ? `Comincia ${esc(w.name)}!` : 'Chi comincia?'}</h2><p class="lead">${shown ? `Poi, nell'ordine: ${listing(game.teams.slice(1).map(t => esc(t.name)))}.` : 'Si tira a sorte, come facevano gli Israeliti (Proverbi 16:33).'}</p>
    <div class="lot-row">${T.map(t => `<div class="lot ${shown ? t === w ? 'won' : 'dim' : ''}" data-e="${t.emblem}">${tk(t.emblem)}<b>${esc(t.name)}</b></div>`).join('')}</div>
    <div class="row mid">${shown ? '<button class="btn" data-act="begin" data-primary>Si parte!</button>' : `<button class="btn" data-act="lots" ${ui.spin ? 'disabled' : 'data-primary'}>Tirate a sorte</button>`}</div></section>`; };
const RULES = [['mount', 'Viaggiate', 'A ogni turno scegliete una città. Con la marcia lunga arrivate più lontano, ma la prova è più difficile.'], ['scroll', 'Superate la prova', 'Chi è di turno risponde senza opzioni a Chi sono?, Risposta diretta e Indovina il verso. Poi gli altri alzano i cartelli. Cambiare prova dimezza i punti: ogni squadra può farlo 5 volte in tutta la partita.'], ['tree', 'Raccogliete i sigilli', 'Uno per area della Bibbia. Il numero necessario dipende dalla durata scelta.'], ['gift', 'Aprite le sorprese', 'Arrivano a caso tra un turno e l\'altro: domande per tutti, corsa alla Bibbia, mimo e altre sfide con tutta la sala.'], ['storm', 'Attenti agli imprevisti', 'Durano un giro e cambiano la mappa per tutti: strade chiuse, città illuminate, vie aperte.'], ['eye', 'Compite la missione', `È segreta e si scopre solo all\'arrivo: vale ${G.MISSION} punti.`], ['city', 'Tornate a Gerusalemme', 'Chi supera la prova finale vince. Se nessuno arriva in tempo, contano sigilli e punti.'], ['book', 'Usate gli aiuti', 'Una volta a partita: 60 secondi con la Bibbia aperta oppure, con almeno tre squadre, Barnaba: vi alleate con un\'altra squadra e guadagnate entrambe.']];
const sheets = {
  home: () => `<section class="home enter"><h1>Verso Gerusalemme</h1><p>Un viaggio a squadre sulle strade della Bibbia, da giocare insieme.</p><div class="row">${game ? '<button class="btn" data-act="resume" data-primary>Riprendi la partita</button><button class="btn alt" data-act="setup">Nuova partita</button>' : '<button class="btn" data-act="setup" data-primary>Nuova partita</button>'}<button class="btn alt" data-act="guide">Come si gioca</button>${canInstall() ? '<button class="btn alt" data-act="install">Installa l\'app</button>' : ''}<a class="btn link" href="cartelli.html" target="_blank" rel="noopener">Stampa i cartelli A B C D</a><a class="btn link" href="missioni.html" target="_blank" rel="noopener">Stampa le missioni segrete</a></div></section>`,
  setup: () => `<form class="page setup enter" data-form="setup"><h2>Prepariamo il viaggio</h2>
    <fieldset><legend>Quante squadre?</legend>${seg('count', [2, 3, 4, 5, 6].map(n => [n, n]))}</fieldset>
    <fieldset><legend>Nomi delle squadre</legend><div class="names">${EMBLEMS.slice(0, prefs.count).map((e, i) => `<label>${tk(i)}<span class="sr">Squadra ${i + 1}</span><input maxlength="20" placeholder="${e[0]}" value="${esc(prefs.names[i] || '')}" autocomplete="off"></label>`).join('')}</div></fieldset>
    <fieldset><legend>Durata</legend>${seg('mode', Object.entries(G.MODES).map(([k, m]) => [k, `${MODE_NAMES[k]}: ${m.goal} sigilli, massimo ${m.rounds} giri`]))}</fieldset>
    <div class="pair"><fieldset><legend>Sorprese e imprevisti</legend>${seg('surprises', [[1, 'A caso'], [2, 'A caso, più rari'], [0, 'Senza']])}</fieldset>
    <fieldset><legend>Missione segreta per ogni squadra</legend>${seg('missions', [[true, 'Sì'], [false, 'No']])}</fieldset></div>
    <div class="pair"><fieldset><legend>Tempo per ragionare</legend>${seg('timer', TIMERS)}</fieldset>
    ${audioHTML()}</div>
    ${game ? '<p style="margin-top:.8rem">Iniziando, la partita in sospeso verrà sostituita.</p>' : ''}
    <div class="row"><button class="btn alt" type="button" data-act="home">Indietro</button><button class="btn" type="submit" data-v="play" data-primary>Partiamo</button><button class="btn alt" type="submit" data-v="demo">Prima la spiegazione</button></div></form>`,
  rules: () => `<section class="page enter"><h2>Ora sapete come si gioca. In breve:</h2><ul class="rules">${RULES.map(([i, t, d]) => `<li><span class="ic">${icon(i)}</span><div><b>${t}</b>${d}</div></li>`).join('')}</ul><div class="row"><button class="btn" data-act="rules-end" data-primary>${ui.then === 'play' ? 'Al sorteggio!' : 'Ho capito'}</button></div></section>`,
  end: () => FINALE[finSteps()[ui.fin || 0]]()
};

// Arrivo in quattro quadri: le porte, le missioni svelate, chi vince, i ricordi del viaggio
const finSteps = () => ['gate', ...(game.awards.some(a => a !== null) ? ['missions'] : []), 'winner', 'memories'];
// L'arrivo: si va alle porte, i sigilli le aprono, si entra nella luce e la città fa festa.
// «triumph» è la squadra che ha appena superato la prova finale; alla fine della partita entrano tutte.
const alone = () => !!ui.triumph, doneOnce = () => !alone() && game.teams.some(t => t.finished);
function arrivalHTML() {
  const T = alone() ? [G.team(game)] : game.teams, pawns = T.map(t => pawnSVG(t.emblem)), locks = alone() ? T[0].seals.map(a => icon(BANK.areas[a].icon, 'x="-23" y="-23" width="46" height="46" fill="#ffe9b8" color="#ffe9b8"')) : [];
  return `<section class="tableau arrival ${doneOnce() ? 'direct' : ''} ${ui.show ? 'now' : ''}" style="--open:${opening()}s"><div class="stage">${SC.inside(pawns)}${doneOnce() ? '' : SC.gate(pawns, locks)}<i class="flash"></i></div><div class="slot">${ui.show ? arrivalCaption() : '<button class="btn alt skip" data-act="skip">Salta</button>'}</div></section>`;
}
const opening = () => alone() ? 2.4 + G.team(game).seals.length * .5 : 2.2;
function arrivalCaption() {
  const more = alone() && game.turn < game.teams.length - 1, name = alone() ? esc(G.team(game).name) : '';
  const [h, p, act, label] = alone() ? [`${name}: siete a Gerusalemme!`, more ? 'La prova finale è superata. Ora si completa il giro: poi si scopre chi ha vinto.' : 'La prova finale è superata e il giro è completo.', 'next', more ? 'Completiamo il giro' : 'Avanti']
    : [doneOnce() ? 'Tutta la città è in festa!' : 'Il viaggio è finito: benvenuti a Gerusalemme!', 'Tutti i pellegrini sono arrivati.', 'fin', finSteps()[1] === 'missions' ? 'Sveliamo le missioni' : 'Chi ha vinto?'];
  return `<div class="caption"><h2>${h}</h2><p class="how">${p} <span class="ref">Salmo 122:1-2</span></p><button class="btn" data-act="${act}" data-primary>${label}</button></div>`;
}
const fitStage = () => document.documentElement.style.setProperty('--fit', Math.max(innerWidth / 1600, innerHeight / 900)); fitStage(); addEventListener('resize', fitStage);
function playArrival() {
  const mine = ui, o = doneOnce() ? -3.7 : opening(), live = () => ui === mine && !mine.show && screen === 'play', at = (sec, f) => setTimeout(() => { if (live()) f(); }, Math.max(0, sec * 1000));
  const festa = () => { sfx.win(); confetti(); [[.2, .3], [.8, .25], [.5, .18], [.33, .2], [.68, .34]].forEach(([x, y], i) => setTimeout(() => { if (ui === mine && !calm()) SC.fx.burst(innerWidth * x, innerHeight * y, 70); }, i * 420)); };
  mine.finish = () => { if (!live()) return; mine.show = true; const el = $('.arrival'); if (!mine.feast) el.classList.add('now'); else el.classList.add('over'); el.querySelector('.slot').innerHTML = arrivalCaption(); el.querySelector('[data-primary]').focus({ preventScroll: true }); if (!mine.feast) { SC.fx.stop(); festa(); } };
  if (calm()) return mine.finish();
  if (o > 0) {
    if (alone()) G.team(game).seals.forEach((a, i) => at(1.9 + i * .5, () => { sfx.key(i); sparkle($$('.lock')[i], 34); }));
    at(o - .25, sfx.rumble); at(o + .3, () => { sfx.gates(); SC.fx.dust(innerWidth / 2, innerHeight * .8); });
  }
  at(o + 3.9, () => { mine.feast = true; festa(); });
  at(o + 6.6, mine.finish);
}
const FINALE = {
  gate: () => arrivalHTML(),
  missions: () => `<section class="page missions end ${ui.still ? '' : 'enter'}"><h2>Le missioni segrete</h2><p class="lead mid">Chi l'ha compiuta riceve ${G.MISSION} punti.</p><ul class="reveal">${game.teams.map((t, i) => { const m = G.MISSIONS[t.mission], ok = game.awards[i]; return `<li class="${ok ? 'ok' : ''}" style="--n:${i}">${tk(t.emblem)}<div><b>${esc(t.name)}: ${m.name}</b><span>${m.task}</span></div><em>${ok ? `Compiuta! +${G.MISSION}` : 'Non compiuta'}</em></li>`; }).join('')}</ul><div class="row mid"><button class="btn" data-act="fin" data-primary>Chi ha vinto?</button></div></section>`,
  winner: () => { const w = G.winners(game), R = G.ranking(game), names = w.map(i => esc(game.teams[i].name));
    return `<section class="page end enter"><div class="hero"><svg viewBox="-200 -200 400 400" aria-hidden="true">${SC.rays(0, 0)}</svg>${w.map(i => tk(game.teams[i].emblem)).join('')}</div><h2>${names.length > 1 ? `Vincono insieme ${listing(names)}!` : `Vince ${names[0]}!`}</h2><p class="lead mid">${game.teams.some(t => t.finished) ? 'La prova finale a Gerusalemme è superata.' : 'Il tempo del viaggio è finito: contano i sigilli, poi i punti.'}</p>
      <ol class="rank">${R.map((i, n) => { const t = game.teams[i]; return `<li class="${w.includes(i) ? 'top' : ''}" style="--n:${R.length - 1 - n}">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="s">${t.seals.map(a => seal(a)).join('')}</span><span class="p">${pts(t.score)}</span></li>`; }).join('')}</ol>
      <div class="row mid"><button class="btn" data-act="fin" data-primary>I ricordi del viaggio</button></div></section>`; },
  memories: () => { const m = G.memories(game), who = i => `<span class="who">${tk(game.teams[i].emblem)}<b>${esc(game.teams[i].name)}</b></span>`, H = m.hardest, q = H && G.byId[H.id];
    const card = (ic, title, body, n) => `<div class="memo" style="--n:${n}"><span class="ic">${icon(ic)}</span><div><h3>${title}</h3>${body}</div></div>`;
    const cards = [H && card('mount', 'La prova più difficile', `<p>${who(H.team)}</p><p>${G.TYPES[H.type]}, livello ${G.LEVELS[H.level].name}: ${esc(H.type === 'diretta' || H.type === 'chi' ? q.options[0] : q.ref)}</p>`, 0),
      m.friends.length ? card('people', 'Cuore di Barnaba', `<p>${m.friends.slice(0, 2).map(([a, b]) => `${who(a)} con ${who(b)}`).join('<br>')}</p><p>Prova superata insieme</p>`, 1) : '',
      m.traveller && card('scroll', 'Chi ha viaggiato di più', `<p>${m.traveller.teams.map(who).join(' ')}</p><p>${m.traveller.n} ${m.traveller.n === 1 ? 'città visitata' : 'città visitate'}</p>`, 2),
      m.streak && m.streak.n > 1 ? card('flame', 'La serie più lunga', `<p>${m.streak.teams.map(who).join(' ')}</p><p>${m.streak.n} prove superate di fila</p>`, 3) : ''].filter(Boolean).join('');
    return `<section class="page end memories enter"><h2>I ricordi del viaggio</h2><div class="memos">${cards}</div>${m.reread.length ? `<div class="reread"><h3>Da rileggere a casa</h3><p>${m.reread.map(r => `<span>${esc(r)}</span>`).join('')}</p><small>Sono i passi delle prove non superate.</small></div>` : ''}<div class="row mid"><button class="btn link" data-act="fin-back">Torna alla classifica</button><button class="btn alt" data-act="home">Schermata iniziale</button><button class="btn" data-act="setup" data-primary>Nuova partita</button></div></section>`; }
};

let shownAt = '';
function render() {
  const play = screen === 'play', ph = play ? game.phase : null;
  // Cambiata schermata si riparte dall'alto, anche nei riquadri che scorrono da soli
  const now = [screen, ph, play && game.turn, ph === 'trial' && game.step, ph === 'event' && game.event.step].join(); if (now !== shownAt) { shownAt = now; $('#side').scrollTop = $('#sheet').scrollTop = 0; }
  document.documentElement.classList.toggle('calm', calm());
  document.body.classList.toggle('home-on', !play); document.body.classList.toggle('first', screen === 'home');
  $('#side').innerHTML = play && ['map', 'level', 'final'].includes(ph) ? (moving ? side.map() : side[ph]()) : '';
  const sheet = $('#sheet'); sheet.className = screen === 'home' ? 'clear' : ui.triumph || (ph === 'end' && !ui.fin) || (ph === 'map' && fresh() && ui.omen) ? 'full' : ph === 'end' ? 'dusk' : '';
  if (!(ui.finish && $('.arrival'))) sheet.innerHTML = !play ? sheets[screen]() : ui.triumph ? arrivalHTML() : ph === 'trial' ? trialHTML() : ph === 'event' ? eventHTML() : ph === 'lots' ? lotsHTML() : ph === 'missions' ? missionsHTML() : ph === 'map' && fresh() && ui.omen ? omenHTML() : ph === 'end' ? sheets.end() : '';
  $('#tools').innerHTML = (screen !== 'home' ? `<button class="tool" data-act="home" aria-label="Schermata iniziale" title="Schermata iniziale">${icon('home')}</button>` : '') +
    (screen !== 'home' && !demo() && ph !== 'end' ? `<button class="tool" data-act="guide" aria-label="Come si gioca" title="Come si gioca">${icon('help')}</button>` : '') +
    `<button class="tool ${prefs.music ? '' : 'off'}" data-act="tune" aria-label="${prefs.music ? 'Togli' : 'Metti'} la musica di sottofondo" title="${prefs.music ? 'Togli' : 'Metti'} la musica di sottofondo">${icon('note')}</button>` +
    `<button class="tool" data-act="mute" aria-label="${heard() ? 'Spegni' : 'Riaccendi'} tutto l'audio" title="${heard() ? 'Spegni' : 'Riaccendi'} tutto l'audio">${icon(heard() ? 'sound' : 'mute')}</button>` +
    (document.documentElement.requestFullscreen ? `<button class="tool" data-act="full" aria-label="Schermo intero" title="Schermo intero">${icon('full')}</button>` : '') +
    `<button class="tool" data-act="settings" aria-label="Impostazioni" title="Impostazioni">${icon('gear')}</button>`;
  drawMap();
  camera(); music(); ambience();
  ui.still = ['trial', 'event', 'lots', 'missions'].includes(ph); delete ui.tile; ui.fresh = ui.deal = ui.hit = ui.shown = false; ui.planted = null;
  const p = $('[data-primary]'); if (p) p.focus({ preventScroll: true });
}

const confetti = () => { if (!calm()) SC.fx.confetti(EMBLEMS.map(e => e[2]).concat('#e3b04b', '#f8ebca')); };
const sparkle = (el, n) => { if (calm() || !el) return; const b = el.getBoundingClientRect(); SC.fx.burst(b.left + b.width / 2, b.top + b.height / 2, n); };
function settings() {
  $('#settings').innerHTML = `<h2 id="set-title">Impostazioni</h2>
    ${audioHTML()}
    ${prefs.music ? `<fieldset><legend>Volume della musica</legend>${seg('music', [[.5, 'Bassa'], [1, 'Normale']])}</fieldset>` : ''}
    <fieldset><legend>Animazioni</legend>${seg('motion', [[true, 'Attive'], [false, 'Ridotte']])}</fieldset>
    <fieldset><legend>Tempo per ragionare</legend>${seg('timer', TIMERS)}<small>Vale dalla prossima prova.</small></fieldset>
    <fieldset><legend>Prove già uscite: ${store.get('seen', []).length} su ${Object.keys(G.byId).length - 1}</legend><button class="btn alt" data-act="reset-seen">Rimetti in gioco tutte le prove</button><small>Le prove nuove escono sempre per prime. Tutto resta salvato solo in questo browser.</small></fieldset>
    ${game && !demo() && screen === 'play' && game.phase !== 'end' && game.teams[0].mission !== undefined ? `<fieldset><legend>Rivedere una missione segreta</legend>${ui.recall !== undefined ? `<p class="tip"><b>${G.MISSIONS[game.teams[ui.recall].mission].name}.</b> ${G.MISSIONS[game.teams[ui.recall].mission].task}</p>` : `<div class="pal">${game.teams.map((t, i) => `<button data-act="recall" data-v="${i}">${tk(t.emblem)}${esc(t.name)}</button>`).join('')}</div>`}<small>Le altre squadre chiudono gli occhi: resta visibile 7 secondi.</small></fieldset>` : ''}
    <div class="row"><button class="btn" data-act="close">Fatto</button></div>`;
}

// Tornati alla mappa, i sigilli volano al loro posto e i punti salgono
function reward({ gains, seals }, area, before) {
  if (calm()) return;
  const cards = $$('#side .team'), t0 = performance.now(), to = game.teams.map(t => t.score);
  if (gains.some(Boolean)) requestAnimationFrame(function step(t) {
    if (!cards[0] || !cards[0].isConnected) return; const k = Math.min(1, Math.max(0, t - t0 - 500) / 800);
    cards.forEach((c, i) => { if (gains[i]) c.querySelector('.p').textContent = pts(Math.round(before[i] + (to[i] - before[i]) * k)); });
    if (k < 1) requestAnimationFrame(step);
  });
  seals.forEach((i, n) => {
    const goal = cards[i] && cards[i].querySelectorAll('.s .seal')[area]; if (!goal) return;
    const b = goal.getBoundingClientRect(), fly = goal.cloneNode(true), dx = innerWidth * .4 - b.left, dy = innerHeight * .45 - b.top;
    if (b.top > innerHeight) return; // fuori dallo schermo del telefono
    fly.className = 'seal fly'; Object.assign(fly.style, { left: b.left + 'px', top: b.top + 'px', width: b.width + 'px', height: b.height + 'px' });
    document.body.append(fly); goal.style.opacity = 0;
    const done = () => { fly.remove(); goal.style.opacity = ''; goal.classList.add('got'); if (goal.isConnected) sparkle(goal, 26); };
    const a = fly.animate([{ transform: `translate(${dx}px,${dy}px) scale(5) rotate(-20deg)`, opacity: 0 }, { transform: `translate(${dx}px,${dy}px) scale(5)`, opacity: 1, offset: .25 }, { transform: `translate(${dx * .45}px,${dy * .8 - 60}px) scale(3)`, opacity: 1, offset: .65 }, { transform: 'none', opacity: 1 }], { duration: 1100, delay: n * 180, easing: 'ease-in-out', fill: 'both' });
    a.onfinish = done; a.oncancel = done;
  });
}
const readNames = () => { $$('.names input').forEach((el, i) => { prefs.names[i] = el.value.trim(); }); };
function openTrial() { ui = { then: ui.then, deal: true }; startClock(demo() ? 0 : trialTime()); if (demo()) delete ui.time; save(); sfx.go(); render(); scrollTo(0, 0); }
function endDemo() { game = saved; saved = null; stopClock(); moving = false; }
// ---------- App installabile ----------
// Chrome, Edge e Android offrono l'installazione da soli; su iPhone e iPad si passa dal menu Condividi, quindi si spiega come fare
let installer = null;
const installed = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
const canInstall = () => !installed() && (!!installer || apple);
const homeAgain = () => { if (screen === 'home') render(); };
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installer = e; homeAgain(); });
addEventListener('appinstalled', () => { installer = null; homeAgain(); });
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

// Sul telefono in verticale la mappa sta sopra le scelte: si torna su per vedere il viaggio
const toMap = () => scrollTo({ top: 0, behavior: calm() ? 'auto' : 'smooth' });
const acts = {
  home() { stopClock(); moving = false; SC.fx.stop(); if (screen === 'setup') { readNames(); savePrefs(); } if (demo()) endDemo(); if (game && game.phase === 'end') game = null; screen = 'home'; ui = {}; render(); },
  setup() { if (game && game.phase === 'end') game = null; screen = 'setup'; ui = {}; render(); },
  resume() { screen = 'play'; ui = {}; if (game.phase === 'trial' && game.step === 'think') startClock(trialTime()); if (game.phase === 'event' && game.event.step === 'play') eventClock(); render(); },
  guide() { ui.page = 0; $('#guide').showModal(); guide(); },
  'guide-go'(el) { ui.page = Math.min(GUIDE.length - 1, Math.max(0, (ui.page || 0) + +el.dataset.v)); sfx.tap(); guide(); },
  'guide-end'() { $('#guide').close(); },
  'guide-try'() { const then = ui.then || 'home'; $('#guide').close(); startDemo(then); },
  lots() {
    if (!G.castLots(game)) return; save(); if (calm()) { sfx.win(); return render(); }
    ui.spin = true; render(); const mine = game, T = $$('.lot'), goal = T.findIndex(e => +e.dataset.e === game.teams[0].emblem), steps = T.length * Math.ceil(16 / T.length) + goal; let i = 0;
    (function step() {
      if (game !== mine || !ui.spin || !T[0].isConnected) return;
      T.forEach((e, k) => e.classList.toggle('hot', k === i % T.length)); sfx.tick();
      if (i++ < steps) setTimeout(step, 70 + 330 * (i / steps) ** 3); else setTimeout(() => { if (game !== mine || !ui.spin) return; ui.spin = false; sfx.win(); render(); }, 700);
    })();
  },
  begin() { if (G.begin(game)) { ui = {}; save(); sfx.go(); render(); scrollTo(0, 0); } },
  embark() { if (G.embark(game)) { ui = {}; save(); sfx.horn(); render(); scrollTo(0, 0); } },
  peek(el) { const mine = ui = { still: true, peek: +el.dataset.v }; sfx.others(); render(); setTimeout(() => { if (ui !== mine || screen !== 'play') return; ui = { still: true }; sfx.horn(); render(); }, 7000); },
  recall(el) { const mine = ui; ui.recall = +el.dataset.v; settings(); setTimeout(() => { delete mine.recall; if ($('#settings').open) settings(); }, 7000); },
  'omen-open'() { if (!fresh()) return; ui = { omen: true }; const t = game.omen.type; ({ tempesta: () => air && thunder(.9), briganti: sfx.wrong, stella: sfx.star, manna: sfx.star, acque: sfx.gates, mura: sfx.horn })[t](); render(); scrollTo(0, 0);
    if (calm()) return; if (t === 'tempesta') setTimeout(() => { if (ui.omen) SC.fx.rain(10); }, 900); if (t === 'manna') SC.fx.manna(); if (t === 'stella') SC.fx.fireflies(); if (t === 'mura') setTimeout(() => { if (ui.omen) { SC.fx.dust(innerWidth / 2, innerHeight * .55); sfx.storm(); } }, 900); },
  'omen-ok'() { const before = game.teams.map(t => t.score), gains = G.acceptOmen(game); if (!gains) return; SC.fx.stop(); ui = {}; save(); sfx.go(); render(); reward({ gains, seals: [] }, 0, before); scrollTo(0, 0); },
  fin() { ui = { fin: (ui.fin || 0) + 1 }; SC.fx.stop(); render(); $('#sheet').scrollTo(0, 0); const st = finSteps()[ui.fin];
    if (st === 'missions') { sfx.others(); if (!calm()) $$('.reveal .ok').forEach(el => setTimeout(() => { if (el.isConnected) { sparkle(el.querySelector('em'), 34); sfx.right(); } }, 700 + 650 * +el.style.getPropertyValue('--n'))); }
    if (st === 'winner') { sfx.win(); confetti(); setTimeout(() => sparkle($('.hero .tk'), 80), 500); }
    if (st === 'memories') sfx.star(); },
  'fin-back'() { ui.fin--; render(); },
  tune() { setAudio(!prefs.music, prefs.sound); render(); },
  'rules-end'() { screen = ui.then === 'play' ? 'play' : 'home'; ui = {}; sfx.go(); render(); },
  travel(el) { if (moving || !allowed(el.dataset.city)) return; if (G.travel(game, el.dataset.city)) { save(); toMap(); journey(game.from, () => { sfx.tap(); render(); scrollTo(0, 0); }); if (!moving) render(); } },
  gofinal() { if (G.goFinal(game)) { save(); toMap(); journey(game.from, () => { sfx.others(); render(); }); } },
  area(el) { G.startFinal(game, +el.dataset.v); openTrial(); },
  level(el) {
    if (!G.chooseLevel(game, el.dataset.v)) return;
    if (demo()) { game.item = { id: 'demo', order: [2, 0, 1, 3] }; }
    openTrial();
  },
  redraw() { if (!G.redraw(game)) return; openTrial(); ui.split = true; sfx.halve(); render(); $('#sheet').scrollTo(0, 0); delete ui.split; },
  clue() { G.nextClue(game); ui.fresh = true; startClock(prefs.timer); save(); sfx.tap(); render(); },
  choose(el) { const v = el.dataset.v; G.choose(game, v); save(); sfx.tap(); render(); const b = $(`.opt[data-v="${v}"]`); if (b) b.focus({ preventScroll: true }); },
  bible() { if (G.useBible(game)) { ui.bible = true; startClock(60); save(); sfx.go(); render(); } },
  pal() { ui.pal = !ui.pal; render(); },
  ally(el) { if (G.useBarnaba(game, +el.dataset.v)) { ui.pal = false; save(); sfx.right(); render(); } },
  lock() { stopClock(); game.step = 'others'; ui.deal = true; save(); sfx.others(); render(); },
  back() { G.back(game); delete ui.time; save(); render(); },
  vote(el) { const i = +el.dataset.i; G.answer(game, i, el.dataset.v); save(); sfx.tap();
    if (game.step === 'verdict') return render();
    el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', game.others[i] === b.dataset.v)); },
  reveal() { G.reveal(game); ui.shown = true; save(); if (game.ok !== null) verdict(); else sfx.others(); render(); $('#sheet').scrollTo(0, 0); $('#live').textContent = $('.answer').textContent; },
  ok(el) { game.ok = el.dataset.v === '1'; save(); verdict(); render(); },
  why() { game.why = !game.why; save(); sfx.tap(); render(); },
  skip() { if (ui.finish) ui.finish(); },
  next() {
    if (game.final && game.ok && !demo() && !ui.triumph) { stopClock(); ui = { triumph: true }; render(); playArrival(); return scrollTo(0, 0); }
    SC.fx.stop();
    const won = G.outcome(game), city = G.team(game).city, before = game.teams.map(t => t.score);
    if (!G.next(game)) return; stopClock(); ui = { then: ui.then, planted: won.seals.length ? city : null };
    if (demo()) { const then = ui.then; endDemo(); screen = 'rules'; ui = { then }; return render(); }
    if (game.phase === 'end') { store.set('seen', game.seen); store.del('game'); render(); playArrival(); } else { save(); render(); reward(won, G.CITIES[city], before); }
    scrollTo(0, 0);
  },
  'ev-open'() { if (!G.openEvent(game)) return; save(); ui = {}; sfx.horn(); render(); scrollTo(0, 0); },
  'ev-start'() { game.event.step = 'play'; ui = { deal: true }; eventClock(); save(); sfx.go(); render(); },
  'ev-skip'() { G.closeEvent(game); stopClock(); ui = {}; save(); render(); },
  'ev-vote'(el) { const i = +el.dataset.i, v = game.event.votes; v[i] = v[i] === el.dataset.v ? null : el.dataset.v; save(); sfx.tap(); el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', v[i] === b.dataset.v)); },
  'ev-go'() { const mine = ui = { still: true }; let n = 3;
    (function step() { if (ui !== mine || screen !== 'play') return; if (n) { ui.count = n--; sfx.tick(); render(); setTimeout(step, 900); } else { delete ui.count; game.event.open = true; save(); sfx.horn(); render(); } })(); },
  'ev-secret'() { stopClock(); const mine = ui = { still: true, secret: true }; render();
    setTimeout(() => { if (ui !== mine || screen !== 'play') return; game.event.open = true; ui.secret = false; startClock(60); save(); sfx.horn(); render(); }, 6000); },
  'ev-win'(el) { const i = +el.dataset.v; game.event.win = game.event.win === i ? null : i; save(); sfx.tap(); render(); },
  'ev-none'() { game.event.win = null; endEvent(); },
  'ev-done'() { endEvent(); },
  'ev-pass'() { G.pass(game); startClock(10); save(); sfx.tap(); render(); },
  'ev-out'() { G.knockOut(game); if (game.event.step === 'done') endEvent(); else { startClock(10); save(); sfx.wrong(); render(); } },
  'ev-tile'(el) { const i = +el.dataset.v, f = game.event.found, at = f.indexOf(i); if (at < 0) { f.push(i); ui.tile = i; f.length === G.coroGoal(game) ? sfx.right() : sfx.tap(); } else f.splice(at, 1); save(); render(); const b = $(`.tiles [data-v="${i}"]`); if (b) b.focus({ preventScroll: true }); },
  'ev-back'() { G.reopenEvent(game); delete ui.time; save(); render(); },
  'ev-close'() { const w = G.eventWinners(game), gains = game.teams.map((t, i) => w.includes(i) ? G.PRIZE : 0), before = game.teams.map(t => t.score); if (!G.closeEvent(game)) return; ui = {}; save(); sfx.go(); render(); reward({ gains, seals: [] }, 0, before); scrollTo(0, 0); },
  mute() { setAudio(...(heard() ? [0, 0] : prefs.last || [1, 1])); render(); },
  audio(el) { inBox(el, () => { setAudio(...AUDIO[el.dataset.v].slice(1)); render(); sfx.go(); }); },
  full() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); },
  settings() { settings(); $('#settings').showModal(); },
  install() {
    if (installer) { const ask = installer; installer = null; ask.prompt(); ask.userChoice.finally(homeAgain); return; }
    $('#settings').innerHTML = `<h2 id="set-title">Installa l'app</h2><ol class="steps"><li>Aprite questa pagina con <b>Safari</b>.</li><li>Toccate <b>Condividi</b>, il quadrato con la freccia verso l'alto.</li><li>Scegliete <b>Aggiungi alla schermata Home</b> e poi <b>Aggiungi</b>.</li></ol><p>Il gioco avrà la sua icona e, dopo la prima apertura, funzionerà anche senza internet.</p><div class="row"><button class="btn" data-act="close">Ho capito</button></div>`;
    $('#settings').showModal();
  },
  close() { delete ui.recall; $('#settings').close(); },
  'reset-seen'() { store.del('seen'); if (game && !demo()) { game.seen = game.used.slice(); save(); } settings(); },
  pref(el) { inBox(el, () => { prefs[el.dataset.k] = JSON.parse(el.dataset.v); if (el.dataset.k === 'music') { prefs.vol = prefs.music; render(); } savePrefs(); }); }
};
// Una scelta può stare nelle impostazioni o nella preparazione: si ridisegna quella giusta e il cursore resta dov'era
function inBox(el, change) {
  const box = el.closest('dialog') ? '#settings' : '#sheet'; if (box === '#sheet') readNames();
  change();
  if (box === '#settings') { settings(); document.documentElement.classList.toggle('calm', calm()); } else { render(); $('.page').classList.remove('enter'); }
  const again = $(`${box} [data-act="${el.dataset.act}"]${el.dataset.k ? `[data-k="${el.dataset.k}"]` : ''}[data-v='${el.dataset.v}']`); if (again) again.focus();
}
function eventClock() { const t = eventTime(game.event.type); if (t) startClock(t); else { stopClock(); delete ui.time; } }
function endEvent() { stopClock(); delete ui.time; game.event.step = 'done'; ui.shown = true; save(); const w = G.eventWinners(game).length; w ? sfx.right() : sfx.wrong(); render(); $('#sheet').scrollTo(0, 0); if (w === game.teams.length) confetti(); }
function verdict() { ui.shown = true; ui.mood = game.ok ? 'good' : 'bad'; if (!game.ok) return sfx.wrong(); sfx.right(); ui.hit = G.outcome(game).seals.length > 0; if (G.outcome(game).seals.length) setTimeout(() => { sfx.stamp(); sparkle($('.gain .seal'), 60); }, 480); else setTimeout(() => sparkle($('.gain .tk'), 26), 200); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'), city = e.target.closest('.city.go');
  music();
  if (el && !el.disabled) acts[el.dataset.act](el); else if (city) acts.travel(city);
});
const hover = e => { const el = e.target.closest('.dest button'); $$('.city.hot').forEach(c => c.classList.remove('hot')); if (el) $(`.city[data-city="${el.dataset.city}"]`).classList.add('hot'); };
document.addEventListener('keydown', e => { if ($('#guide').open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) acts['guide-go']({ dataset: { v: e.key === 'ArrowRight' ? 1 : -1 } }); });
document.addEventListener('mouseover', hover); document.addEventListener('focusin', hover);
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-form=setup]')) return;
  e.preventDefault(); readNames(); savePrefs();
  game = G.create({ mode: prefs.mode, surprises: prefs.surprises, missions: prefs.missions, lots: true, seen: store.get('seen', []), teams: EMBLEMS.slice(0, prefs.count).map((em, i) => ({ name: prefs.names[i] || em[0], emblem: i })) });
  save(); ui = {};
  screen = 'play'; sfx.go(); render();
  if (e.submitter && e.submitter.dataset.v === 'demo') { ui.then = 'play'; acts.guide(); }
});
render();
})();
