(function () {
'use strict';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], G = window.Game, BANK = window.BANK;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- Salvataggio nel browser ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('versogerusalemme.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('versogerusalemme.' + k, JSON.stringify(v)); } catch { /* memoria non disponibile: si gioca lo stesso */ } },
  del(k) { try { localStorage.removeItem('versogerusalemme.' + k); } catch { /* idem */ } }
};
const EMBLEMS = [['Lampada', 'lamp', '#b3382c'], ['Ulivo', 'leaf', '#2d6b3f'], ['Ancora', 'anchor', '#255f94'], ['Stella', 'star', '#7a4391'], ['Barca', 'boat', '#a8620c'], ['Pesce', 'fish', '#3d5058']];
const prefs = Object.assign({ sound: true, motion: true, timer: 45, mode: 'media', count: 4, names: [] }, store.get('prefs', {}));
const load = () => { const g = store.get('game', null);
  try { if (!g || g.version !== 2 || g.phase === 'end' || !(g.teams.length >= 2)) return null; if (g.item) G.trial(g); return g; } catch { return null; } };
let game = load(), saved = null, screen = 'home', ui = {}, clock = null, moving = false;
const demo = () => !!(game && game.demo);
const savePrefs = () => store.set('prefs', prefs);
function save() { if (demo()) return; store.set('game', game); store.set('seen', game.seen); }

// ---------- Icone ----------
const P = {
  star: '<path d="M12 2l3 6.600 7 .800-5.200 4.800 1.400 7L12 17.700 5.800 21.200l1.400-7L2 9.400l7-.800z"/>',
  lamp: '<path d="M2 13h20c-1 5-4 7-7 7v2H9v-2c-3 0-6-2-7-7zM12 0c5 5 4 9.500 0 11.500C8 9.500 7 5 12 0z"/>',
  leaf: '<path d="M4 20C2 9 9 3 21 3c0 12-6 18-14 16l8-9-11 10z"/>',
  anchor: '<path fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" d="M12 8v13M7.500 11.500h9M4 14c.500 5 4 7 8 7s7.500-2 8-7"/><circle cx="12" cy="5" r="2.500" fill="none" stroke="currentColor" stroke-width="2.400"/>',
  boat: '<path d="M2 15h20l-3.500 6h-13zM11.500 2v11H4zM13.500 5l6 8h-6z"/>',
  fish: '<path d="M1 12c5-8 12-7 16-1.500L23 6v12l-6-4.500C13 19 6 20 1 12z"/>',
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
const sfx = { tap: () => tone([330], 'sine', .07), go: () => tone([294, 392]), step: () => tone([196, 220, 196, 220], 'sine', .08, .2), tick: () => tone([700], 'sine', .05), time: () => tone([392, 330, 262], 'triangle', .3, .2), others: () => tone([440, 554]), right: () => tone([392, 494, 587, 784], 'triangle', .35), wrong: () => tone([262, 233], 'sine', .35, .2), stamp: () => tone([98, 82], 'square', .12, .05), win: () => tone([392, 392, 494, 587, 494, 587, 784], 'triangle', .45, .16) };

function stopClock() { clearInterval(clock); clock = null; }
function startClock(sec) {
  stopClock(); ui.time = sec; if (!sec) return;
  const end = Date.now() + sec * 1000;
  clock = setInterval(() => {
    const s = Math.max(0, Math.ceil((end - Date.now()) / 1000)), n = $('.clock'); if (s === ui.time) return;
    ui.time = s; if (n) { n.textContent = s || 'Tempo!'; n.classList.toggle('low', s <= 5); }
    if (!s) { stopClock(); sfx.time(); } else if (s <= 5) sfx.tick();
  }, 100);
}

// ---------- Mappa ----------
const POS = { Damasco: [784, 119], Tiro: [482, 168], Cafarnao: [576, 281], Carmelo: [430, 363], Nazaret: [523, 385], Cesarea: [390, 449], Samaria: [482, 508], Ioppe: [353, 577], Gerico: [622, 602], Gerusalemme: [470, 655], Nebo: [712, 716], Ebron: [430, 769], 'Beer-Seba': [333, 851] };
const roadD = ([a, b], i) => { const p = POS[a], q = POS[b], k = i % 2 ? .12 : -.12; return `M${p}Q${(p[0] + q[0]) / 2 + (q[1] - p[1]) * k} ${(p[1] + q[1]) / 2 - (q[0] - p[0]) * k} ${q}`; };
const WALL = 'M-19 9V-7h7v-8h7v8h3v-15h8v15h3v-8h7v8h5V9z';
$('#map').innerHTML = `<svg viewBox="0 0 1000 900" preserveAspectRatio="xMinYMid meet"><g id="cam"><image href="img/mappa.webp" x="-300" y="-200" width="2050" height="1300"/>
  <g transform="translate(150 430)"><g class="ship"><g stroke="#4a2c17" stroke-width="2.4" stroke-linejoin="round"><path d="M-46 0H50L34 24H-32z" fill="#a8743f"/><path d="M2 0V-72" fill="none"/><path d="M-32-62Q4-52 36-62 30-34 38-10 2-20-34-10-24-36-32-62z" fill="#f4e4ba"/><path d="M-30 9H44M2-72l16 5-16 5" fill="#a32a1c"/><path d="M-66 30q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0" fill="none"/></g></g></g><g transform="translate(196 575)"><g class="fish"><g stroke="#4a2c17" stroke-width="2.4" fill="#6f8d86" stroke-linejoin="round"><path d="M-50 8C-46-24 10-34 36-4 46-6 50-20 62-24 58-8 60 2 66 14 52 14 44 10 38 8z"/><circle cx="-26" cy="-8" r="2.6" fill="#4a2c17"/><path d="M-48 4q14 6 26 0" fill="none"/><path d="M-14-24q-4-14-14-14m14 14q2-16 12-16" fill="none"/><path d="M-66 12q9-9 18 0t18 0 18 0 18 0 18 0 18 0 18 0" fill="none"/></g></g></g>
  <g class="birds" fill="none" stroke="#4a2c17" stroke-width="2.4" stroke-linecap="round"><path d="M0 0q8-9 14 0q6-9 14 0"/><path d="M34 16q7-8 12 0q5-8 12 0"/><path d="M-18 24q6-7 11 0q5-7 11 0"/></g>
  ${G.ROADS.map((r, i) => `<path class="road" d="${roadD(r, i)}"/>`).join('')}
  ${Object.entries(POS).map(([n, [x, y]]) => `<g class="city" data-city="${n}" transform="translate(${x} ${y})"><circle r="60" fill="transparent"/><circle class="ring" r="34" cy="-4"/><path class="wall" d="${WALL}" ${n === G.HUB ? 'transform="scale(1.5)"' : ''}/><g class="flags"></g><text y="${n === G.HUB ? 38 : 32}">${n}</text></g>`).join('')}<g id="trail"></g><g id="pawns"></g></g></svg>`;
const roads = $$('.road');
const pawnSVG = e => `<ellipse cx="9" cy="2" rx="21" ry="7" fill="#0005"/><path d="M-15 0C-15-14-6-16-6-32H6C6-16 15-14 15 0A15 6 0 0 1-15 0z" fill="${EMBLEMS[e][2]}" stroke="#2a1709" stroke-width="1.600"/><circle cy="-40" r="14" fill="${EMBLEMS[e][2]}" stroke="#2a1709" stroke-width="1.600"/>${icon(EMBLEMS[e][1], 'x="-9" y="-49" width="18" height="18" fill="#fff" color="#fff"')}`;
function pawnXY(i) {
  const c = game.teams[i].city, here = game.teams.map((t, k) => k).filter(k => game.teams[k].city === c), n = here.indexOf(i), [x, y] = POS[c];
  return here.length === 1 ? [x + 30, y + 4] : [x + [30, -32, 60, -62, 45, -47][n], y + (n > 3 ? -24 : 4)];
}
const place = (el, [x, y]) => el.setAttribute('transform', `translate(${x} ${y})`);
function drawMap() {
  const on = game && screen === 'play', D = on && game.phase === 'map' && !moving && !G.ready(game) ? G.destinations(game) : [];
  const step = {}; // strade da evidenziare
  if (D.length) { const r = G.routes(G.team(game).city); D.slice().sort((a, b) => b.steps - a.steps).forEach(d => r[d.city].path.slice(1).forEach((c, i) => { const k = roadIndex(r[d.city].path[i], c); step[k] = Math.min(step[k] || 9, d.steps); })); }
  roads.forEach((el, i) => el.setAttribute('class', 'road ' + (step[i] === 1 ? 'on' : step[i] === 2 ? 'far' : '')));
  $$('.city').forEach(el => { const c = el.dataset.city, d = D.find(x => x.city === c);
    el.setAttribute('class', `city ${d && allowed(c) ? 'go' : ''} ${d && d.steps === 2 ? 'far' : ''} ${d && !d.has && allowed(c) ? 'need' : ''}`);
    const w = on && game.cities[c] ? game.cities[c].won : 0;
    el.querySelector('.flags').innerHTML = w ? `<path class="flag" d="M2-22v-24l18 7-18 7" fill="${w > 1 ? '#a32a1c' : '#e3b04b'}" ${ui.planted === c ? 'data-new' : ''}/>` : ''; });
  $('#pawns').innerHTML = !on ? WALKERS : game.teams.map((t, i) => i).sort((a, b) => pawnXY(a)[1] - pawnXY(b)[1]).map(i => `<g data-i="${i}" transform="translate(${pawnXY(i)})"><g class="pawn ${i === game.turn && game.phase !== 'end' ? 'now' : ''}">${pawnSVG(game.teams[i].emblem)}</g></g>`).join('');
}
// Pellegrini che attraversano la mappa nella schermata iniziale
const tour = list => `M${POS[list[0]]}` + list.slice(1).map((c, i) => { const a = POS[list[i]], b = POS[c]; return `Q${(a[0] + b[0]) / 2 + 14} ${(a[1] + b[1]) / 2 - 10} ${b}`; }).join('');
const WALKERS = [['Beer-Seba', 'Ebron', G.HUB], ['Damasco', 'Cafarnao', 'Nazaret', 'Samaria', G.HUB], ['Tiro', 'Carmelo', 'Cesarea', 'Ioppe', G.HUB]].map((l, i) => `<g class="walker" style="offset-path:path('${tour(l)}');--n:${i}"><g class="pawn now">${pawnSVG(i)}</g></g>`).join('');
// L'inquadratura si avvicina alla città raggiunta, senza mai uscire dallo sfondo
function camera() {
  const near = game && screen === 'play' && !moving && ['level', 'final', 'trial'].includes(game.phase), k = near ? 1.35 : 1, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const [x, y] = near ? POS[G.team(game).city] : [0, 0];
  $('#cam').style.transform = near ? `translate(${clamp(500 - x * k, 1650 - 1750 * k, 300 * k)}px,${clamp(450 - y * k, 1050 - 1100 * k, 200 * k - 150)}px) scale(${k})` : '';
}
const roadIndex = (a, b) => G.ROADS.findIndex(r => r.includes(a) && r.includes(b));
function journey(from, done) {
  const to = G.team(game).city, path = G.routes(from)[to].path, el = () => $(`#pawns [data-i="${game.turn}"]`);
  if (calm() || path.length < 2) return done();
  moving = true; render(); sfx.step();
  const legs = path.slice(1).map((c, i) => { const k = roadIndex(path[i], c); return { road: roads[k], len: roads[k].getTotalLength(), back: G.ROADS[k][0] !== path[i] }; });
  const total = legs.reduce((s, l) => s + l.len, 0), t0 = performance.now(), ms = 900 + total * 1.8; let mark = 0;
  requestAnimationFrame(function step(t) {
    const k = Math.min(1, Math.max(0, t - t0) / ms); let d = total * k * k * (3 - 2 * k), l = legs[0];
    for (l of legs) { if (d <= l.len) break; if (l !== legs.at(-1)) d -= l.len; }
    const p = l.road.getPointAtLength(l.back ? l.len - d : d), e = el();
    if (screen !== 'play') { moving = false; return; }
    if (e) place(e, [p.x, p.y - Math.abs(Math.sin(total * k * Math.PI / 34)) * 9 * Math.min(1, (1 - k) * 8)]);
    if (total * k - mark > 17) { mark = total * k; $('#trail').insertAdjacentHTML('beforeend', `<ellipse class="foot" cx="${p.x + (Math.round(mark / 17) % 2 ? 4 : -4)}" cy="${p.y + 3}" rx="3.200" ry="2"/>`); }
    if (k < 1) requestAnimationFrame(step); else { moving = false; done(); setTimeout(() => { if (!moving) $('#trail').innerHTML = ''; }, 1600); }
  });
}

// ---------- Partita guidata ----------
const DEMO_ITEM = { id: 'demo', type: 'intruso', area: 0, level: 'semplice', options: ['Mosè', 'Matteo', 'Marco', 'Luca'], ref: 'I quattro Vangeli', note: 'Gli altri hanno scritto un Vangelo. Questa era solo per provare!' };
G.byId.demo = DEMO_ITEM;
function startDemo(then) {
  saved = game; const g = G.create({ teams: [{ name: 'Voi', emblem: 1 }, { name: 'Altra squadra', emblem: 0 }], mode: 'media' });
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
const seg = (key, list) => `<div class="seg">${list.map(([v, l]) => `<button type="button" data-act="pref" data-k="${key}" data-v='${JSON.stringify(v)}' aria-pressed="${prefs[key] === v}">${l}</button>`).join('')}</div>`;
const TIMERS = [[0, 'Senza tempo'], [30, '30 s'], [45, '45 s'], [60, '60 s'], [90, '90 s']];
const MODE_NAMES = { breve: 'Breve', media: 'Media', completa: 'Completa' };
const teamsHTML = () => `<div class="teams">${game.teams.map((t, i) => `<div class="team ${i === game.turn ? 'now' : ''}">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="p">${pts(t.score)}</span><span class="s">${BANK.areas.map((_, a) => seal(a, t.seals.includes(a))).join('')}<small>${t.finished ? 'arrivati' : `${t.seals.length}/${game.goal}`}</small></span></div>`).join('')}</div>`;
const head = (title, small) => { const t = G.team(game); return `<div class="head">${tk(t.emblem)}<div><small>${small || (demo() ? 'Partita di prova' : `Giro ${game.round} di ${game.rounds}`)}</small><h1>${title(esc(t.name))}</h1></div></div>`; };
const NEED = ['', 'sigillo da Intermedio', 'sigillo solo a Esperto'];

const side = {
  map: () => {
    if (moving) return head(n => `${n} in viaggio…`) + teamsHTML();
    if (G.ready(game)) return head(n => `${n}, la strada è aperta!`) + `<p class="what">Avete i sigilli necessari. Vi aspetta la prova finale a Gerusalemme: chi la supera vince, a giro completato.</p><button class="btn" data-act="gofinal" data-primary>Andate a Gerusalemme</button>` + teamsHTML();
    const D = G.destinations(game), li = d => `<li><button data-act="travel" data-city="${d.city}" ${allowed(d.city) ? '' : 'disabled style="opacity:.4"'}>${seal(d.area, !d.has)}<div><b>${d.city}</b> <span>${G.TYPES[d.type]}</span></div><em>${d.has ? 'solo punti' : NEED[d.sealLevel] || (d.steps === 1 ? 'sigillo libero' : '')}</em></button></li>`;
    const far = D.filter(d => d.steps === 2);
    return coach('map') + head(n => `${n}, dove andate?`) + `<p class="sub">Una tappa</p><ul class="dest">${D.filter(d => d.steps === 1).map(li).join('')}</ul>${far.length && !demo() ? `<p class="sub">Marcia lunga: livello minimo Intermedio</p><ul class="dest two">${far.map(li).join('')}</ul>` : ''}` + teamsHTML();
  },
  level: () => {
    const c = G.team(game).city, st = game.cities[c], type = st.type, b = { chi: 'fino a 500', ordine: 200, intruso: 300, diretta: 400 }[type];
    return coach('level') + head(() => c, `${esc(G.team(game).name)}, siete a`) + `<div class="head">${seal(G.CITIES[c])}<div><b>${G.TYPES[type]}</b><br>${BANK.areas[G.CITIES[c]].topic}</div></div><p class="what">${HELP[type]}</p>
      <div class="lev">${G.LEVEL_IDS.map(id => { const l = G.LEVELS[id], ok = G.canLevel(game, id); return `<button data-act="level" data-v="${id}" ${ok ? '' : 'disabled'}><span class="x">×${l.mult}</span><b>${l.name}</b><span class="v">${type === 'chi' ? `max ${pts(500 * l.mult)}` : pts(b * l.mult)}</span><span>${!ok ? 'Non disponibile dopo una marcia lunga' : G.givesSeal(game, game.turn, id) ? 'Punti e sigillo' : 'Solo punti'}</span></button>`; }).join('')}</div>` + teamsHTML();
  },
  final: () => head(n => `Prova finale per ${n}`) + `<p class="what">Le altre squadre si consultano e scelgono l'argomento della domanda. Non ci sono opzioni: serve la risposta esatta.</p><div class="areas">${BANK.areas.map((a, i) => `<button data-act="area" data-v="${i}">${seal(i)}${a.name}</button>`).join('')}</div>` + teamsHTML()
};
const HELP = {
  chi: 'Cinque indizi, dal più oscuro al più chiaro. Ogni indizio in più toglie 100 punti di base. Scrivete la risposta su un foglio: le opzioni compaiono dopo, solo per le altre squadre.',
  ordine: 'Quattro elementi da rimettere nella giusta sequenza.',
  intruso: 'Tre elementi sono legati, uno no. Se spiegate anche il perché, 100 punti in più.',
  diretta: 'Scrivete la risposta su un foglio, senza vedere le opzioni: quelle compaiono dopo, solo per le altre squadre.'
};

function trialHTML() {
  const s = game, q = G.trial(s), step = s.step, t = G.team(s), done = step === 'verdict', o = G.outcome(s), free = q.type === 'diretta' || q.type === 'chi';
  const v = pts(G.value(s)), title = q.type === 'chi' && q.area === 5 ? 'Che cosa sono?' : G.TYPES[q.type];
  const pick = q.type === 'intruso' || q.type === 'ordine', showOpts = pick || step === 'others';
  let h = `<section class="page ${step} ${ui.still ? '' : 'enter'} ${ui.hit ? 'thud' : ''} ${ui.shown ? 'shown' : ''}">${coach(step)}<div class="top"><span class="k">${s.final ? 'Prova finale' : title}</span>${tk(t.emblem)}<b>${esc(t.name)}</b>${s.ally !== null ? `<span>con</span>${tk(s.teams[s.ally].emblem)}<b>${esc(s.teams[s.ally].name)}</b>` : ''}<span>${s.final ? '' : `${G.LEVELS[s.level].name} ×${G.LEVELS[s.level].mult}, `}${v} punti</span>${ui.bible && step === 'think' ? '<b>Bibbia aperta</b>' : ''}${step === 'think' && ui.time !== undefined && prefs.timer | ui.bible ? `<span class="clock ${ui.time <= 5 ? 'low' : ''}" role="timer">${ui.time || 'Tempo!'}</span>` : ''}</div>`;
  if (q.type === 'chi') h += `<ol class="clues">${q.clues.map((c, i) => i < s.clues || done ? `<li class="${i === s.clues - 1 && ui.fresh ? 'new' : ''}">${esc(c)}</li>` : step === 'think' ? '<li class="hid">…</li>' : '').join('')}</ol>`;
  else h += `<h2>${q.type === 'intruso' ? 'Qual è l\'intruso, e perché?' : esc(q.question)}</h2>`;
  if (q.type === 'ordine' && step === 'think') h += '<p class="lead">Toccate gli elementi nell\'ordine giusto. Le altre squadre scrivono la loro sequenza su un foglio.</p>';
  if (showOpts) h += `<ul class="opts ${ui.deal ? 'deal' : ''}">${q.options.map((x, i) => { const l = G.LETTERS[i], pos = done && q.type === 'ordine' ? q.sequence.indexOf(l) : s.seq.indexOf(l), tag = pick && step === 'think' ? 'button' : 'div';
    const cls = done && q.type !== 'ordine' ? (l === q.right ? 'yes' : 'no' + (l === s.pick ? ' miss' : '')) : s.pick === l || (!done && pos >= 0) ? 'sel' : '';
    return `<li><${tag} class="opt ${cls}" ${tag === 'button' ? `data-act="choose" data-v="${l}" aria-pressed="${cls === 'sel'}"` : ''}><span class="L ${l}">${l}</span>${esc(x)}${q.type === 'ordine' && pos >= 0 ? `<span class="pos">${pos + 1}°</span>` : ''}</${tag}></li>`; }).join('')}</ul>`;
  if (step === 'think') {
    if (free && !ui.pal) h += `<p class="tip"><b>${esc(t.name)}, scrivete la risposta sul foglio, coperta.</b> Le opzioni compaiono dopo, solo per gli altri.</p>`;
    if (s.ally !== null) h += `<p class="tip"><b>${esc(t.name)} e ${esc(s.teams[s.ally].name)} giocano insieme:</b> una sola risposta, decisa in due.</p>`;
    if (ui.pal) h += `<div class="box"><h3>Barnaba: con quale squadra vi alleate?</h3><p class="lead">Ragionate insieme e date una sola risposta. Se è giusta, entrambe prendete i punti pieni e il sigillo, se vi manca. L'alleata non alza il cartello in questa prova. Si usa una volta a partita.</p><div class="pal">${s.teams.map((m, i) => i === s.turn ? '' : `<button data-act="ally" data-v="${i}">${tk(m.emblem)}${esc(m.name)}</button>`).join('')}</div><div class="row"><button class="btn link" data-act="pal">Annulla</button></div></div>`;
    else h += `<div class="row">${q.type === 'chi' && s.clues < 5 ? '<button class="btn alt" data-act="clue">Altro indizio</button>' : ''}${!demo() && t.bible ? `<button class="btn alt" data-act="bible">${icon('book')}Apri la Bibbia</button>` : ''}${!demo() && G.canBarnaba(s) ? `<button class="btn alt" data-act="pal">${icon('people')}Barnaba: chiedi aiuto</button>` : ''}
      <button class="btn" data-act="lock" ${G.complete(s) ? '' : 'disabled'} ${pick ? '' : 'data-primary'}>${free ? 'Risposta scritta' : 'Confermiamo'}</button>${demo() ? '' : '<button class="btn link" data-act="redraw">Cambia prova</button>'}</div>`;
  }
  if (step === 'others') {
    const R = G.rivals(s);
    h += `<div class="box">${free ? `<p class="lead"><b>${esc(t.name)} ha già scritto la risposta e non può più cambiarla.</b> Le opzioni sono solo per le altre squadre.</p>` : ''}${!R.length ? '' : q.type === 'ordine' ? '<h3>Le altre squadre alzano il foglio con la loro sequenza.</h3>' : `<h3>Su i cartelli! Che cosa dicono le altre squadre?</h3><div class="votes">${R.map(i => voteRow(i, G.LETTERS.map(l => `<button class="${l}" data-act="vote" data-i="${i}" data-v="${l}" aria-pressed="${s.others[i] === l}">${l}</button>`).join(''))).join('')}</div>`}
      <div class="row"><button class="btn link" data-act="back">Torna alla prova</button><button class="btn" data-act="reveal" data-primary>Mostra la risposta</button></div></div>`;
  }
  if (done) {
    h += `<div class="answer">${free ? `<div class="big"><span class="L ${q.right}">${q.right}</span>${esc(q.options[G.LETTERS.indexOf(q.right)])}</div>` : q.type === 'ordine' ? `<div class="big">${q.sequence.join(' – ')}</div>` : ''}${q.note ? esc(q.note) + ' ' : ''}<b>${esc(q.ref)}</b></div>`;
    if (free) h += `<div class="row"><b>${esc(t.name)}, mostrate il foglio: la risposta è giusta?</b><div class="seg"><button class="good" data-act="ok" data-v="1" aria-pressed="${s.ok === true}">Giusto</button><button class="bad" data-act="ok" data-v="0" aria-pressed="${s.ok === false}">Sbagliato</button></div></div>`;
    if (q.type === 'intruso' && s.ok && !demo()) h += `<div class="row"><div class="seg"><button class="good" data-act="why" aria-pressed="${s.why}">Hanno spiegato il perché: +${G.WHY}</button></div></div>`;
    if (q.type === 'ordine' && s.ok === false) h += `<div class="box"><h3>Quali altre squadre avevano la sequenza giusta?</h3><div class="votes">${G.rivals(s).map(i => voteRow(i, `<button class="tick" data-act="vote" data-i="${i}" data-v="ok" aria-pressed="${s.others[i] === 'ok'}">Giusta</button>`)).join('')}</div></div>`;
    if (s.ok !== null) h += `<div class="gain ${ui.hit || ui.shown ? 'pop' : ''}" role="status">${s.ok ? '' : `<span>${free ? '' : 'Risposta sbagliata. '}${s.final ? 'Potrete riprovare al prossimo turno.' : ''}</span>`}${o.gains.map((g, i) => g ? `<span>${o.seals.includes(i) ? seal(q.area) : ''}${tk(s.teams[i].emblem)}<b>${esc(s.teams[i].name)} +${pts(g)}</b>${o.seals.includes(i) ? 'e il sigillo!' : ''}${s.final && s.ok ? 'Prova superata!' : ''}</span>` : '').join('')}</div>`;
    h += `<div class="row">${demo() ? '' : '<button class="btn link" data-act="back">Correggi</button>'}<button class="btn" data-act="next" ${s.ok === null ? 'disabled' : 'data-primary'}>Avanti</button></div>`;
  }
  if (!demo() && !done) h += `<div class="mini">${s.teams.map(m => `<div>${tk(m.emblem)}${esc(m.name)}: ${pts(m.score)}</div>`).join('')}</div>`;
  return h + '</section>';
}
const voteRow = (i, buttons) => `<div class="vote" role="group" aria-label="${esc(game.teams[i].name)}">${tk(game.teams[i].emblem)}<span class="n">${esc(game.teams[i].name)}</span>${buttons}</div>`;

const RULES = [['mount', 'Viaggiate', 'A ogni turno scegliete una città. Con la marcia lunga arrivate più lontano, ma la prova è più difficile.'], ['scroll', 'Superate la prova', 'Chi è di turno risponde senza opzioni a Chi sono? e Risposta diretta. Poi gli altri alzano i cartelli.'], ['tree', 'Raccogliete i sigilli', 'Uno per area della Bibbia. Il numero necessario dipende dalla durata scelta.'], ['city', 'Tornate a Gerusalemme', 'Chi supera la prova finale vince. Se nessuno arriva in tempo, contano sigilli e punti.'], ['book', 'Apri la Bibbia', 'Una volta a partita: 60 secondi per cercare la risposta nel testo.'], ['people', 'Barnaba', 'Con almeno tre squadre, una volta a partita vi alleate con un\'altra squadra: una sola risposta, decisa insieme. Se è giusta, guadagnate entrambe.']];
const sheets = {
  home: () => `<section class="home enter"><h1>Verso Gerusalemme</h1><p>Un viaggio a squadre sulle strade della Bibbia, da giocare insieme.</p><div class="row">${game ? '<button class="btn" data-act="resume" data-primary>Riprendi la partita</button><button class="btn alt" data-act="setup">Nuova partita</button>' : '<button class="btn" data-act="setup" data-primary>Nuova partita</button>'}<button class="btn alt" data-act="demo">Impara giocando</button><a class="btn link" href="cartelli.html" target="_blank" rel="noopener">Stampa i cartelli A B C D</a></div></section>`,
  setup: () => `<form class="page setup enter" data-form="setup"><h2>Prepariamo il viaggio</h2>
    <fieldset><legend>Quante squadre?</legend>${seg('count', [2, 3, 4, 5, 6].map(n => [n, n]))}</fieldset>
    <fieldset><legend>Nomi delle squadre</legend><div class="names">${EMBLEMS.slice(0, prefs.count).map((e, i) => `<label>${tk(i)}<span class="sr">Squadra ${i + 1}</span><input maxlength="20" placeholder="${e[0]}" value="${esc(prefs.names[i] || '')}" autocomplete="off"></label>`).join('')}</div></fieldset>
    <fieldset><legend>Durata</legend>${seg('mode', Object.entries(G.MODES).map(([k, m]) => [k, `${MODE_NAMES[k]}: ${m.goal} sigilli, massimo ${m.rounds} giri`]))}</fieldset>
    <fieldset><legend>Tempo per ragionare</legend>${seg('timer', TIMERS)}</fieldset>
    ${game ? '<p style="margin-top:.8rem">Iniziando, la partita in sospeso verrà sostituita.</p>' : ''}
    <div class="row"><button class="btn alt" type="button" data-act="home">Indietro</button><button class="btn" type="submit" data-v="play" data-primary>Partiamo</button><button class="btn alt" type="submit" data-v="demo">Prima la spiegazione giocata</button></div></form>`,
  rules: () => `<section class="page enter"><h2>Ora sapete come si gioca. In breve:</h2><ul class="rules">${RULES.map(([i, t, d]) => `<li><span class="ic">${icon(i)}</span><div><b>${t}</b>${d}</div></li>`).join('')}</ul><div class="row"><button class="btn" data-act="rules-end" data-primary>${ui.then === 'play' ? 'Iniziamo il viaggio' : 'Ho capito'}</button></div></section>`,
  end: () => { const w = G.winners(game), R = G.ranking(game), names = w.map(i => esc(game.teams[i].name));
    return `<section class="page end enter"><h2>${names.length > 1 ? `Vincono insieme ${listing(names)}!` : `Vince ${names[0]}!`}</h2><p class="lead mid">${game.teams.some(t => t.finished) ? 'La prova finale a Gerusalemme è superata.' : 'Il tempo del viaggio è finito: contano i sigilli, poi i punti.'}</p>
      <ol class="rank">${R.map((i, n) => { const t = game.teams[i]; return `<li class="${w.includes(i) ? 'top' : ''}" style="--n:${R.length - 1 - n}">${tk(t.emblem)}<span class="n">${esc(t.name)}</span><span class="s">${t.seals.map(a => seal(a)).join('')}</span><span class="p">${pts(t.score)}</span></li>`; }).join('')}</ol>
      <div class="row mid"><button class="btn alt" data-act="home">Schermata iniziale</button><button class="btn" data-act="setup" data-primary>Nuova partita</button></div></section>`; }
};

function render() {
  const play = screen === 'play', ph = play ? game.phase : null;
  document.documentElement.classList.toggle('calm', calm());
  document.body.classList.toggle('home-on', !play);
  $('#side').innerHTML = play && ['map', 'level', 'final'].includes(ph) ? (moving ? side.map() : side[ph]()) : '';
  const sheet = $('#sheet'); sheet.className = screen === 'home' ? 'clear' : '';
  sheet.innerHTML = !play ? sheets[screen]() : ph === 'trial' ? trialHTML() : ph === 'end' ? sheets.end() : '';
  $('#tools').innerHTML = (screen !== 'home' ? `<button class="tool" data-act="home" aria-label="Schermata iniziale" title="Schermata iniziale">${icon('home')}</button>` : '') +
    `<button class="tool" data-act="mute" aria-label="${prefs.sound ? 'Disattiva' : 'Attiva'} i suoni" title="Suoni">${icon(prefs.sound ? 'sound' : 'mute')}</button>` +
    (document.documentElement.requestFullscreen ? `<button class="tool" data-act="full" aria-label="Schermo intero" title="Schermo intero">${icon('full')}</button>` : '') +
    `<button class="tool" data-act="settings" aria-label="Impostazioni" title="Impostazioni">${icon('gear')}</button>`;
  drawMap();
  camera();
  ui.still = ph === 'trial'; ui.fresh = ui.deal = ui.hit = ui.shown = false; ui.planted = null;
  const p = $('[data-primary]'); if (p) p.focus({ preventScroll: true });
}

function confetti() {
  if (calm()) return;
  const c = $('#confetti'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight, cols = EMBLEMS.map(e => e[2]).concat('#e3b04b', '#f8ebca');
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
    <fieldset><legend>Tempo per ragionare</legend>${seg('timer', TIMERS)}<small>Vale dalla prossima prova.</small></fieldset>
    <fieldset><legend>Prove già uscite: ${store.get('seen', []).length} su ${Object.keys(G.byId).length - 1}</legend><button class="btn alt" data-act="reset-seen">Rimetti in gioco tutte le prove</button><small>Le prove nuove escono sempre per prime. Tutto resta salvato solo in questo browser.</small></fieldset>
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
    const done = () => { fly.remove(); goal.style.opacity = ''; goal.classList.add('got'); };
    const a = fly.animate([{ transform: `translate(${dx}px,${dy}px) scale(5) rotate(-20deg)`, opacity: 0 }, { transform: `translate(${dx}px,${dy}px) scale(5)`, opacity: 1, offset: .25 }, { transform: `translate(${dx * .45}px,${dy * .8 - 60}px) scale(3)`, opacity: 1, offset: .65 }, { transform: 'none', opacity: 1 }], { duration: 1100, delay: n * 180, easing: 'ease-in-out', fill: 'both' });
    a.onfinish = done; a.oncancel = done;
  });
}
const readNames = () => { $$('.names input').forEach((el, i) => { prefs.names[i] = el.value.trim(); }); };
function openTrial() { ui = { then: ui.then, deal: true }; startClock(demo() ? 0 : prefs.timer); if (demo()) delete ui.time; save(); sfx.go(); render(); scrollTo(0, 0); }
function endDemo() { game = saved; saved = null; stopClock(); moving = false; }
const acts = {
  home() { stopClock(); moving = false; if (screen === 'setup') { readNames(); savePrefs(); } if (demo()) endDemo(); if (game && game.phase === 'end') game = null; screen = 'home'; ui = {}; render(); },
  setup() { if (game && game.phase === 'end') game = null; screen = 'setup'; ui = {}; render(); },
  resume() { screen = 'play'; ui = {}; if (game.phase === 'trial' && game.step === 'think') startClock(prefs.timer); render(); },
  demo() { startDemo('home'); },
  'rules-end'() { screen = ui.then === 'play' ? 'play' : 'home'; ui = {}; sfx.go(); render(); },
  travel(el) { if (moving || !allowed(el.dataset.city)) return; if (G.travel(game, el.dataset.city)) { save(); journey(game.from, () => { sfx.tap(); render(); scrollTo(0, 0); }); if (!moving) render(); } },
  gofinal() { if (G.goFinal(game)) { save(); journey(game.from, () => { sfx.others(); render(); }); } },
  area(el) { G.startFinal(game, +el.dataset.v); openTrial(); },
  level(el) {
    if (!G.chooseLevel(game, el.dataset.v)) return;
    if (demo()) { game.item = { id: 'demo', order: [2, 0, 1, 3] }; }
    openTrial();
  },
  redraw() { G.redraw(game); openTrial(); },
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
  next() {
    const won = G.outcome(game), city = G.team(game).city, before = game.teams.map(t => t.score);
    if (!G.next(game)) return; stopClock(); ui = { then: ui.then, planted: won.seals.length ? city : null };
    if (demo()) { const then = ui.then; endDemo(); screen = 'rules'; ui = { then }; return render(); }
    if (game.phase === 'end') { store.set('seen', game.seen); store.del('game'); sfx.win(); render(); confetti(); } else { save(); render(); reward(won, G.CITIES[city], before); }
    scrollTo(0, 0);
  },
  mute() { prefs.sound = !prefs.sound; savePrefs(); render(); },
  full() { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}); },
  settings() { settings(); $('#settings').showModal(); },
  close() { $('#settings').close(); },
  'reset-seen'() { store.del('seen'); if (game && !demo()) { game.seen = game.used.slice(); save(); } settings(); },
  pref(el) {
    const box = el.closest('dialog') ? '#settings' : '#sheet'; if (box === '#sheet') readNames();
    prefs[el.dataset.k] = JSON.parse(el.dataset.v); savePrefs();
    if (box === '#settings') { settings(); document.documentElement.classList.toggle('calm', calm()); } else { render(); $('.page').classList.remove('enter'); }
    const again = $(`${box} [data-k="${el.dataset.k}"][data-v='${el.dataset.v}']`); if (again) again.focus();
  }
};
function verdict() { ui.shown = true; if (!game.ok) return sfx.wrong(); sfx.right(); ui.hit = G.outcome(game).seals.length > 0; if (G.outcome(game).seals.length) setTimeout(sfx.stamp, 350); }

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'), city = e.target.closest('.city.go');
  if (el && !el.disabled) acts[el.dataset.act](el); else if (city) acts.travel(city);
});
const hover = e => { const el = e.target.closest('.dest button'); $$('.city.hot').forEach(c => c.classList.remove('hot')); if (el) $(`.city[data-city="${el.dataset.city}"]`).classList.add('hot'); };
document.addEventListener('mouseover', hover); document.addEventListener('focusin', hover);
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-form=setup]')) return;
  e.preventDefault(); readNames(); savePrefs();
  game = G.create({ mode: prefs.mode, seen: store.get('seen', []), teams: EMBLEMS.slice(0, prefs.count).map((em, i) => ({ name: prefs.names[i] || em[0], emblem: i })) });
  save(); ui = {};
  if (e.submitter && e.submitter.dataset.v === 'demo') startDemo('play'); else { screen = 'play'; sfx.go(); render(); }
});
render();
})();
