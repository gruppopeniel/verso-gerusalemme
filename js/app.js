(function () {
'use strict';
const $ = s => document.querySelector(s), G = window.Game, BANK = window.BANK;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Salvataggio nel browser ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('incammino.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('incammino.' + k, JSON.stringify(v)); } catch { /* memoria non disponibile: si gioca lo stesso */ } },
  del(k) { try { localStorage.removeItem('incammino.' + k); } catch { /* idem */ } }
};
const EMBLEMS = [['Stella', 'star', '#a8660a'], ['Lampada', 'lamp', '#c8402f'], ['Ulivo', 'leaf', '#2f7d4f'], ['Ancora', 'anchor', '#1d5f9a'], ['Barca', 'boat', '#8a4fa0'], ['Pesce', 'fish', '#46565e']];
const prefs = Object.assign({ sound: true, motion: true, timer: 30, mode: 'completa', count: 4, names: [] }, store.get('prefs', {}));
let game = loadGame(), screen = 'home', ui = {}, clock = null, prevPos = null;

function loadGame() {
  const g = store.get('game', null);
  try {
    if (!g || g.version !== 1 || g.phase === 'end' || !(g.teams.length >= 2)) return null;
    if (['question', 'reveal'].includes(g.phase)) G.question(g);
    return g;
  } catch { return null; }
}
const savePrefs = () => store.set('prefs', prefs);
function saveGame() { store.set('game', game); store.set('seen', game.seen); }

// ---------- Icone ----------
const P = {
  star: '<path d="M12 2l3 6.6 7 .8-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.8z"/>',
  lamp: '<path d="M2 13h20c-1 5-4 7-7 7v2H9v-2c-3 0-6-2-7-7zM12 0c5 5 4 9.500 0 11.500C8 9.500 7 5 12 0z"/>',
  leaf: '<path d="M4 20C2 9 9 3 21 3c0 12-6 18-14 16l8-9-11 10z"/>',
  anchor: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M12 8v13M7.500 11.500h9M4 14c.5 5 4 7 8 7s7.500-2 8-7"/><circle cx="12" cy="5" r="2.500" fill="none" stroke="currentColor" stroke-width="2.400"/>',
  boat: '<path d="M2 15h20l-3.500 6h-13zM11.500 2v11H4zM13.500 5l6 8h-6z"/>',
  fish: '<path d="M1 12c5-8 12-7 16-1.500L23 6v12l-6-4.500C13 19 6 20 1 12z"/>',
  tree: '<path d="M12 1a6 6 0 0 1 5.800 7.500A5 5 0 0 1 16 18h-2.500v5h-3v-5H8A5 5 0 0 1 6.200 8.500 6 6 0 0 1 12 1z"/>',
  scroll: '<path fill-rule="evenodd" d="M5 2h14a3 3 0 0 1 0 6v8a3 3 0 0 1 0 6H5a3 3 0 0 1 0-6V8a3 3 0 0 1 0-6zm3 8v1.800h8V10zm0 3.600v1.800h6v-1.800z"/>',
  flame: '<path d="M13 1c1 5 7 7 7 13a8 8 0 0 1-16 0c0-4 3-5 4-9 2 1 3 3 3 5 2-2 3-5 2-9z"/>',
  people: '<circle cx="8" cy="7" r="4"/><circle cx="17" cy="8.500" r="3"/><path d="M1 21c0-6 3-8.500 7-8.500s7 2.500 7 8.500zM16.500 21c0-3.500-.8-6-2-7.700C19 12 23 14.500 23 21z"/>',
  mount: '<path d="M1 21L9 5l5 9 2.500-4L23 21z"/>',
  city: '<path fill-rule="evenodd" d="M2 22V9l3-3 3 3v3h1V6l3-5 3 5v6h1V9l3-3 3 3v13h-7v-5a3 3 0 0 0-6 0v5z"/>',
  crown: '<path d="M2 6l5 5 5-8 5 8 5-5-2 14H4z"/>',
  book: '<path d="M11 5C8 3 5 3 2 3.500V20c3-.5 6-.5 9 1.500zM13 5c3-2 6-2 9-1.500V20c-3-.5-6-.5-9 1.500z"/>',
  sound: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 8c2 2 2 6 0 8M19 5c4 4 4 10 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  mute: '<path d="M3 9v6h4l6 5V4L7 9z"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
  full: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  gear: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M3 7h9M18 7h3M3 17h3M12 17h9"/><circle cx="15" cy="7" r="3"/><circle cx="9" cy="17" r="3"/>',
  home: '<path d="M12 2L1 12h3v9h6v-6h4v6h6v-9h3z"/>'
};
const icon = (n, attr = 'class="i"') => `<svg ${attr} viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const LICON = { semplice: 'leaf', intermedio: 'flame', esperto: 'crown' };
const token = (e, n = 0) => `<span class="token" style="--t:${EMBLEMS[e][2]};--n:${n}">${icon(EMBLEMS[e][1])}</span>`;
const listing = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} e ${a.at(-1)}` : a[0];
const pts = n => n.toLocaleString('it-IT');

// ---------- Suoni ----------
let ac;
function tone(notes, type = 'triangle', len = .16, gap = .11) {
  if (!prefs.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    notes.forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * gap;
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.16, t); g.gain.exponentialRampToValueAtTime(.001, t + len);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
    });
  } catch { /* audio non disponibile */ }
}
const sfx = { tap: () => tone([440], 'sine', .07), go: () => tone([392, 523]), tick: () => tone([880], 'sine', .05), cards: () => tone([523, 659, 784]), right: () => tone([523, 659, 784, 1047], 'triangle', .3), none: () => tone([330, 294], 'sine', .3, .18), win: () => tone([523, 523, 659, 784, 659, 784, 1047], 'triangle', .4, .15) };

// ---------- Conto alla rovescia ----------
function stopClock() { clearInterval(clock); clock = null; }
function startClock(sec) {
  stopClock(); ui.total = sec; ui.end = Date.now() + sec * 1000; ui.last = sec;
  clock = setInterval(() => {
    const ms = Math.max(0, ui.end - Date.now()), s = Math.ceil(ms / 1000), n = $('.clock'), b = $('.bar i');
    if (n) { n.textContent = s; n.classList.toggle('low', s <= 5); }
    if (b) b.style.transform = `scaleX(${ms / (ui.total * 1000)})`;
    if (s !== ui.last && s <= 5 && s > 0) sfx.tick();
    ui.last = s;
    if (!ms) collect();
  }, 100);
}
function collect() { stopClock(); ui.step = 'collect'; sfx.cards(); render(); }

// ---------- Mappa ----------
function mapHTML() {
  const n = game.stages.length, xs = Array.from({ length: n + 2 }, (_, i) => 60 + i * 1480 / (n + 1)), ys = xs.map((_, i) => i === n + 1 ? 120 : i % 2 ? 125 : 205);
  const seg = i => `C${(xs[i - 1] + xs[i]) / 2} ${ys[i - 1]} ${(xs[i - 1] + xs[i]) / 2} ${ys[i]} ${xs[i]} ${ys[i]}`;
  ui.paths = xs.map((_, i) => `M${xs[0]} ${ys[0]}` + Array.from({ length: i }, (_, k) => seg(k + 1)).join(''));
  const d = ui.paths[n + 1];
  const stops = game.stages.concat('city').map((s, k) => {
    const i = k + 1, st = s === 'city' ? { name: 'La meta', icon: 'city' } : BANK.stages[s];
    const cur = game.round === 'turn' ? game.stage + 1 : n + 1, w = st.name.length * 12.500 + 30;
    return `<g class="stop ${i < cur ? 'done' : i === cur ? 'on' : ''}" transform="translate(${xs[i]} ${ys[i]})"><g><circle r="36"/>${icon(st.icon, 'x="-20" y="-20" width="40" height="40"')}</g><g class="lab" transform="translate(0 66)"><rect x="${-w / 2}" y="-18" width="${w}" height="36" rx="18"/><text y="8">${st.name}</text></g></g>`;
  }).join('');
  const toks = game.teams.map((t, i) => `<g class="tok" data-i="${i}"><circle r="21" fill="${EMBLEMS[t.emblem][2]}"/>${icon(EMBLEMS[t.emblem][1], 'x="-13" y="-13" width="26" height="26"')}</g>`).join('');
  return `<svg class="map" viewBox="0 0 1600 310" role="img" aria-label="Mappa del viaggio"><path class="road" d="${d}"/><path class="dash" d="${d}"/>${stops}${toks}</svg>`;
}
const positions = () => { const n = game.stages.length;
  return game.teams.map((t, i) => game.phase === 'end' ? n + 1 : game.round !== 'turn' ? n : game.stage + (i < game.turn ? 1 : 0)); };
function placeTokens() {
  const toks = [...document.querySelectorAll('.tok')], road = $('.road'); if (!toks.length) return;
  const len = ui.paths.map(d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); return p.getTotalLength(); });
  const to = positions(), from = prevPos && prevPos.length === to.length ? prevPos : to; prevPos = to;
  const put = k => toks.forEach((el, i) => {
    const p = road.getPointAtLength(len[from[i]] + (len[to[i]] - len[from[i]]) * k), c = toks.length;
    el.setAttribute('transform', `translate(${Math.max(24, p.x + (i % 3 - (Math.min(c, 3) - 1) / 2) * 44)} ${p.y - 60 - Math.floor(i / 3) * 44 - Math.sin(k * Math.PI) * 18})`);
  });
  if (calm() || from.every((f, i) => f === to[i])) return put(1);
  const t0 = performance.now(); put(0);
  requestAnimationFrame(function step(t) { const k = Math.min(1, Math.max(0, t - t0) / 1100); put(k * k * (3 - 2 * k)); if (k < 1 && toks[0].isConnected) requestAnimationFrame(step); });
}
const calm = () => !prefs.motion || matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Schermate ----------
const HOW = [
  ['Formate le squadre', 'Da 2 a 6 squadre, piccoli e grandi insieme. Un animatore guida il gioco.', () => EMBLEMS.map((_, i) => token(i, i)).join('')],
  ['Scegliete il livello', 'Quando tocca a voi, decidete la difficoltà: più è alta, più punti vale.', () => Object.entries(G.LEVELS).map(([id, l], i) => `<div class="lv l-${id}" style="--n:${i}"><b>×${l.mult}</b>${l.name}</div>`).join('')],
  ['Alzate il cartello', 'A ogni domanda rispondono tutte le squadre: A, B, C o D, tutte insieme.', () => G.LETTERS.map((l, i) => `<div class="card" style="--n:${i}"><span class="letter ${l}">${l}</span></div>`).join('')],
  ['Guadagnate punti', 'La squadra di turno prende 100, 200 o 300 punti; le altre 50. Chi sbaglia non perde nulla.', () => [[0, 200], [1, 50], [2, 50]].map(([e, p], i) => `<div class="pt" style="--n:${i}"><span>+${p}</span>${token(e, i)}</div>`).join('')],
  ['Arrivate alla meta', 'La domanda finale vale 300 punti per tutti. E una volta a partita potete aprire la Bibbia per 60 secondi!', () => `<svg class="trip" viewBox="0 0 760 180" aria-hidden="true"><path d="M60 120C200 20 300 170 440 90S620 60 700 70" fill="none" stroke="#fff" stroke-width="16" stroke-linecap="round"/><path d="M60 120C200 20 300 170 440 90S620 60 700 70" fill="none" stroke="#d08b33" stroke-width="4" stroke-dasharray="3 14" stroke-linecap="round"/><circle cx="700" cy="70" r="42" fill="#ffc145"/>${icon('city', 'x="676" y="44" width="48" height="48" fill="#12303a"')}<g class="mv"><circle r="24" fill="#c8402f" stroke="#fff" stroke-width="4"/>${icon('lamp', 'x="-14" y="-14" width="28" height="28" fill="#fff"')}</g></svg>`]
];
const TRIAL = { question: 'Quanti sono i Vangeli nel Nuovo Testamento?', options: ['Due', 'Tre', 'Quattro', 'Dodici'], correct: 'C', note: 'Matteo, Marco, Luca e Giovanni. Visto? È facile!' };

const seg = (key, items) => `<div class="seg">${items.map(([v, l]) => `<button type="button" data-act="pref" data-k="${key}" data-v='${JSON.stringify(v)}' aria-pressed="${prefs[key] === v}">${l}</button>`).join('')}</div>`;
const TIMERS = [[0, 'Senza tempo'], [20, '20 s'], [30, '30 s'], [45, '45 s'], [60, '60 s']];
const optsHTML = (q, shown) => `<ul class="opts">${q.options.map((o, i) => { const l = G.LETTERS[i]; return `<li class="${shown ? (l === q.correct ? 'yes' : 'no') : ''}"><span class="letter ${l}">${l}</span>${esc(o)}</li>`; }).join('')}</ul>`;

const views = {
  home: () => `<section class="home enter"><h1>In cammino</h1><p>Il quiz biblico a squadre per tutta la chiesa, dalla Creazione alla nuova Gerusalemme.</p>
    <div class="row">${game ? '<button class="btn" data-act="resume" data-primary>Riprendi la partita</button><button class="btn alt" data-act="setup">Nuova partita</button>' : '<button class="btn" data-act="setup" data-primary>Nuova partita</button>'}</div>
    <div class="row links"><button data-act="how">Come si gioca</button><a href="cartelli.html" target="_blank" rel="noopener">Stampa i cartelli A B C D</a></div></section>`,

  setup: () => `<form class="panel setup enter" data-form="setup"><h2>Prepariamo il viaggio</h2>
    <fieldset style="margin-top:0"><legend>Quante squadre?</legend>${seg('count', [2, 3, 4, 5, 6].map(n => [n, n]))}</fieldset>
    <fieldset><legend>Nomi delle squadre</legend><div class="names">${EMBLEMS.slice(0, prefs.count).map((e, i) => `<label>${token(i)}<span class="sr">Squadra ${i + 1}</span><input name="t${i}" maxlength="20" placeholder="${e[0]}" value="${esc(prefs.names[i] || '')}" autocomplete="off"></label>`).join('')}</div></fieldset>
    <fieldset><legend>Durata</legend>${seg('mode', [['breve', `Breve: 3 tappe, ${prefs.count * 3 + 1} domande`], ['completa', `Completa: 6 tappe, ${prefs.count * 6 + 1} domande`]])}</fieldset>
    <fieldset><legend>Tempo per rispondere</legend>${seg('timer', TIMERS)}</fieldset>
    ${game ? '<p style="margin-top:1rem">Iniziando, la partita in sospeso verrà sostituita.</p>' : ''}
    <div class="row"><button class="btn alt" type="button" data-act="home">Indietro</button><button class="btn" type="submit" data-primary>Partiamo</button></div></form>`,

  how: () => {
    const i = ui.slide, last = ui.then === 'play' ? 'Iniziamo a giocare' : 'Ho capito';
    if (i === HOW.length) return `<section class="panel q enter"><div class="meta"><span class="tag">Domanda di prova, senza punti</span></div><h2>${TRIAL.question}</h2>${optsHTML(TRIAL, ui.trial)}
      ${ui.trial ? `<p class="note" role="status">${TRIAL.note}</p>` : ''}<div class="row">${ui.trial ? `<button class="btn" data-act="how-end" data-primary>${last}</button>` : '<button class="btn" data-act="trial" data-primary>Mostra la risposta</button>'}</div></section>`;
    const [t, p, demo] = HOW[i];
    return `<section class="panel how enter"><div class="demo" aria-hidden="true">${demo()}</div><h2>${i + 1}. ${t}</h2><p>${p}</p>
      <div class="dots" aria-hidden="true">${HOW.concat(0).map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <div class="row"><button class="btn quiet" data-act="how-end">Salta la spiegazione</button>${i ? '<button class="btn alt" data-act="how-prev">Indietro</button>' : ''}<button class="btn" data-act="how-next" data-primary>${i === HOW.length - 1 ? 'Proviamo!' : 'Avanti'}</button></div></section>`;
  },

  stage: () => { const s = BANK.stages[game.stages[game.stage]];
    return `${mapHTML()}<section class="panel stage enter"><div class="ico">${icon(s.icon)}</div><h2>${s.name}</h2><p>Tappa ${game.stage + 1} di ${game.stages.length}: ${s.topic}</p><div class="row"><button class="btn" data-act="to-level" data-primary>Partiamo</button></div></section>`; },

  level: () => { const t = game.teams[game.turn];
    return `${mapHTML()}<section class="panel enter"><div class="turn">${token(t.emblem)}<h2>Tocca a ${esc(t.name)}: che livello scegliete?</h2></div>
      <div class="levels">${Object.entries(G.LEVELS).map(([id, l]) => `<button class="level l-${id}" data-act="level" data-v="${id}">${icon(LICON[id])}<span class="num">${l.name}</span><span class="mult">×${l.mult}</span><span>${G.BASE * l.mult} punti</span></button>`).join('')}</div></section>`; },

  question: () => {
    const q = G.question(game), t = game.teams[game.turn], turn = game.round === 'turn', shown = game.phase === 'reveal', col = ui.step === 'collect' && !shown, timed = !!clock;
    const head = turn ? `<span class="tag l-${game.level}">${icon(LICON[game.level])}${G.LEVELS[game.level].name} ×${G.LEVELS[game.level].mult}</span><span class="who">${token(t.emblem)}${esc(t.name)}</span>`
      : `<span class="tag">${game.round === 'final' ? 'Domanda finale: 300 punti per tutti' : 'Spareggio'}</span>`;
    const lucky = shown && game.gains.some(Boolean);
    return `<section class="panel q ${col ? 'col' : ''} ${ui.still ? '' : 'enter'}"><div class="meta">${head}${ui.bible && timed ? `<span class="tag">${icon('book')}Bibbia aperta</span>` : ''}${timed ? `<span class="clock" role="timer">${ui.last}</span>` : ''}</div>
      ${timed ? '<div class="bar"><i></i></div>' : ''}<h2>${esc(q.question)}</h2>${optsHTML(q, shown)}
      ${shown ? `<p class="note">${esc(q.note)}<b>${esc(q.ref)}</b></p><div class="row"><button class="btn quiet" data-act="undo">Correggi le risposte</button><button class="btn" data-act="next" data-primary>${lucky ? 'Avanti' : 'Andiamo avanti'}</button></div>` : ''}
      ${col ? `<div class="collect"><h3>Su i cartelli! Che cosa ha risposto ogni squadra?</h3><div class="votes">${game.eligible.map(i => { const m = game.teams[i];
        return `<div class="vote" role="group" aria-label="${esc(m.name)}">${token(m.emblem)}<span class="n">${esc(m.name)}</span>${G.LETTERS.map(l => `<button class="${l}" data-act="vote" data-i="${i}" data-v="${l}" aria-pressed="${game.answers[i] === l}">${l}</button>`).join('')}</div>`; }).join('')}</div>
        <div class="row"><button class="btn" data-act="reveal" data-primary>Mostra la risposta</button></div></div>` : ''}
      ${!shown && !col ? `<div class="row"><button class="btn quiet" data-act="redraw">Cambia domanda</button>${turn && t.bible ? `<button class="btn alt" data-act="bible">${icon('book')}Apri la Bibbia</button>` : ''}<button class="btn" data-act="collect" data-primary>Su i cartelli!</button></div>` : ''}</section>`;
  },

  final: () => `${mapHTML()}<section class="panel stage enter"><div class="ico">${icon('city')}</div><h2>La domanda finale</h2><p>Una sola domanda per tutti: chi risponde bene guadagna 300 punti.</p><div class="row"><button class="btn" data-act="common" data-primary>Siamo pronti</button></div></section>`,

  tie: () => `<section class="panel stage enter"><div class="turn">${game.eligible.map(i => token(game.teams[i].emblem)).join('')}</div><h2>Parità in testa!</h2><p>${listing(game.eligible.map(i => esc(game.teams[i].name)))} hanno lo stesso punteggio.</p><div class="row"><button class="btn alt" data-act="share">Vittoria condivisa</button><button class="btn" data-act="common" data-primary>Spareggio</button></div></section>`,

  end: () => { const top = G.leaders(game), names = top.map(i => esc(game.teams[i].name)), list = game.teams.map((t, i) => ({ ...t, i })).sort((a, b) => b.score - a.score);
    return `<section class="panel end enter"><h2>${names.length > 1 ? `Vincono insieme ${listing(names)}!` : `Vince ${names[0]}!`}</h2>
      <ol class="rank">${list.map((t, n) => `<li class="${top.includes(t.i) ? 'top' : ''}" style="--n:${n}">${token(t.emblem)}<span class="n">${esc(t.name)}</span><span class="num">${pts(t.score)}</span></li>`).join('')}</ol>
      <p>Siamo arrivati tutti alla meta. Grazie per aver camminato insieme!</p><div class="row"><button class="btn alt" data-act="home">Schermata iniziale</button><button class="btn" data-act="setup" data-primary>Nuova partita</button></div></section>`; }
};

function render() {
  const phase = screen === 'play' ? (game.phase === 'reveal' ? 'question' : game.phase) : screen;
  $('#app').innerHTML = views[phase]();
  const inGame = screen === 'play';
  document.body.dataset.sky = !inGame ? 0 : game.round !== 'turn' ? 6 : Math.round(game.stage * 5 / (game.stages.length - 1));
  document.documentElement.classList.toggle('calm', calm());
  const fs = document.documentElement.requestFullscreen;
  $('#tools').innerHTML = (inGame && phase === 'question' && game.round === 'turn' ? `<span class="where">${BANK.stages[game.stages[game.stage]].name}</span>` : '') +
    (screen !== 'home' ? `<button class="tool" data-act="home" aria-label="Schermata iniziale" title="Schermata iniziale">${icon('home')}</button>` : '') +
    `<button class="tool" data-act="mute" aria-label="${prefs.sound ? 'Disattiva' : 'Attiva'} i suoni" title="Suoni">${icon(prefs.sound ? 'sound' : 'mute')}</button>` +
    (fs ? `<button class="tool" data-act="full" aria-label="Schermo intero" title="Schermo intero">${icon('full')}</button>` : '') +
    `<button class="tool" data-act="settings" aria-label="Impostazioni" title="Impostazioni">${icon('gear')}</button>`;
  renderScores(inGame && phase !== 'end');
  if (inGame) placeTokens();
  const p = $('[data-primary]'); if (p) p.focus({ preventScroll: true });
}
function renderScores(show) {
  $('#scores').innerHTML = !show ? '' : game.teams.map((t, i) => `<div class="sc ${game.round === 'turn' && i === game.turn ? 'now' : ''}">${token(t.emblem)}<span class="n">${esc(t.name)}</span><span class="num" data-i="${i}">${pts(t.score)}</span>${game.phase === 'reveal' && game.gains[i] ? `<span class="gain">+${game.gains[i]}</span>` : ''}</div>`).join('');
}
function countUp() {
  if (calm()) return;
  const t0 = performance.now(), els = [...document.querySelectorAll('#scores .num')], gains = game.gains.slice(), to = game.teams.map(t => t.score);
  requestAnimationFrame(function step(t) { const k = Math.min(1, Math.max(0, t - t0) / 900); els.forEach((e, i) => { e.textContent = pts(Math.round(to[i] - gains[i] * (1 - k))); }); if (k < 1 && els[0].isConnected) requestAnimationFrame(step); });
}
function openQuestion() { ui = { step: 'think' }; if (prefs.timer) startClock(prefs.timer); saveGame(); sfx.go(); render(); }

function confetti() {
  if (calm()) return;
  const c = $('#confetti'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, cols = EMBLEMS.map(e => e[2]).concat('#ffc145', '#fff');
  const bits = Array.from({ length: 110 }, () => ({ x: Math.random() * W, y: -Math.random() * H, v: H / 4 + Math.random() * H / 4, s: W / 180 + Math.random() * 6, a: Math.random() * 6, c: cols[Math.floor(Math.random() * cols.length)] }));
  const t0 = performance.now(); let last = t0;
  requestAnimationFrame(function step(t) {
    const dt = Math.max(0, t - last) / 1000; last = t; x.clearRect(0, 0, W, H);
    if (t - t0 > 7000 || screen !== 'play') return;
    bits.forEach(b => { b.y += b.v * dt; b.a += dt * 4; x.save(); x.translate(b.x + Math.sin(b.a) * 18, b.y); x.rotate(b.a); x.fillStyle = b.c; x.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); x.restore(); });
    requestAnimationFrame(step);
  });
}

function settings() {
  $('#settings').innerHTML = `<h2 id="set-title">Impostazioni</h2>
    <fieldset><legend>Suoni</legend>${seg('sound', [[true, 'Attivi'], [false, 'Spenti']])}</fieldset>
    <fieldset><legend>Animazioni</legend>${seg('motion', [[true, 'Attive'], [false, 'Ridotte']])}</fieldset>
    <fieldset><legend>Tempo per rispondere</legend>${seg('timer', TIMERS)}<small>Vale dalla prossima domanda.</small></fieldset>
    <fieldset><legend>Domande già uscite: ${store.get('seen', []).length} su ${Object.keys(G.byId).length}</legend><button class="btn alt" data-act="reset-seen">Rimetti in gioco tutte le domande</button><small>Le domande nuove escono sempre per prime. Tutto resta salvato solo in questo browser.</small></fieldset>
    <div class="row"><button class="btn" data-act="close">Fatto</button></div>`;
}

const readNames = () => { document.querySelectorAll('.names input').forEach((el, i) => { prefs.names[i] = el.value.trim(); }); };
const startHow = then => { ui = { slide: 0, then }; screen = 'how'; render(); };
const acts = {
  home() { stopClock(); if (screen === 'setup') { readNames(); savePrefs(); } if (game && game.phase === 'end') { game = null; } screen = 'home'; ui = {}; prevPos = null; render(); },
  setup() { if (game && game.phase === 'end') game = null; screen = 'setup'; prevPos = null; render(); },
  resume() { screen = 'play'; if (game.phase === 'question') openQuestion(); else render(); },
  how() { startHow('home'); },
  'how-next'() { ui.slide++; sfx.tap(); render(); },
  'how-prev'() { ui.slide--; render(); },
  trial() { ui.trial = true; sfx.right(); render(); },
  'how-end'() { if (ui.then === 'play') { screen = 'play'; sfx.go(); } else screen = 'home'; ui = {}; render(); },
  'to-level'() { game.phase = 'level'; saveGame(); sfx.tap(); render(); },
  level(el) { G.chooseLevel(game, el.dataset.v); openQuestion(); },
  common() { G.startCommon(game); openQuestion(); },
  redraw() { G.redraw(game); openQuestion(); },
  bible() { if (G.useBible(game)) { ui.bible = true; ui.still = true; startClock(60); saveGame(); sfx.go(); render(); } },
  collect() { ui.still = true; collect(); },
  vote(el) { G.answer(game, +el.dataset.i, el.dataset.v); saveGame(); sfx.tap();
    el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', game.answers[+el.dataset.i] === b.dataset.v)); },
  reveal() { G.reveal(game); ui.still = true; saveGame(); game.gains.some(Boolean) ? sfx.right() : sfx.none(); render(); countUp();
    const q = G.question(game); $('#live').textContent = `Risposta giusta: ${q.correct}, ${q.options[G.LETTERS.indexOf(q.correct)]}`; },
  undo() { G.undoReveal(game); ui.step = 'collect'; ui.still = true; saveGame(); render(); },
  next() { G.next(game); ui = {}; finish(); },
  share() { game.phase = 'end'; finish(); },
  mute() { prefs.sound = !prefs.sound; savePrefs(); render(); },
  full() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); },
  settings() { settings(); $('#settings').showModal(); },
  close() { $('#settings').close(); },
  'reset-seen'() { store.del('seen'); if (game) { game.seen = game.used.slice(); saveGame(); } settings(); },
  pref(el) {
    const inDialog = !!el.closest('dialog'); if (!inDialog) readNames();
    prefs[el.dataset.k] = JSON.parse(el.dataset.v); savePrefs();
    if (inDialog) { settings(); document.documentElement.classList.toggle('calm', calm()); } else render();
    const again = (inDialog ? $('#settings') : $('#app')).querySelector(`[data-k="${el.dataset.k}"][data-v='${el.dataset.v}']`); if (again) again.focus();
  }
};
function finish() {
  if (game.phase === 'end') { store.set('seen', game.seen); store.del('game'); sfx.win(); render(); confetti(); }
  else { saveGame(); if (game.phase === 'stage' || game.phase === 'final') sfx.go(); render(); }
  scrollTo(0, 0);
}
document.addEventListener('click', e => { const el = e.target.closest('[data-act]'); if (el) acts[el.dataset.act](el); });
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-form=setup]')) return;
  e.preventDefault(); readNames(); savePrefs();
  game = G.create({ mode: prefs.mode, seen: store.get('seen', []), teams: EMBLEMS.slice(0, prefs.count).map((em, i) => ({ name: prefs.names[i] || em[0], emblem: i })) });
  prevPos = null; saveGame(); startHow('play');
});
$('#settings').addEventListener('close', () => { if (screen !== 'setup' && !clock) { ui.still = true; render(); } });
render();
})();
