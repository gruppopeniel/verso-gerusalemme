// Regole del gioco: nessun accesso alla pagina, solo lo stato della partita.
(function (root, factory) {
  if (typeof module !== 'undefined') module.exports = factory(require('./questions.js'));
  else root.Game = factory(root.BANK);
})(typeof window !== 'undefined' ? window : globalThis, function (BANK) {
  const HUB = 'Gerusalemme', LETTERS = ['A', 'B', 'C', 'D'], LEVEL_IDS = ['semplice', 'intermedio', 'esperto'];
  const LEVELS = { semplice: { name: 'Semplice', mult: 1 }, intermedio: { name: 'Intermedio', mult: 2 }, esperto: { name: 'Esperto', mult: 3 } };
  const TYPES = { chi: 'Chi sono?', ordine: 'Metti in ordine', intruso: 'L\'intruso', diretta: 'Risposta diretta' };
  const BASE = { ordine: 200, intruso: 300, diretta: 400 }, OTHERS = 100, FINAL = 500, WHY = 100;
  // Sigilli necessari e numero massimo di giri
  const MODES = { breve: { goal: 3, rounds: 6 }, media: { goal: 4, rounds: 8 }, completa: { goal: 6, rounds: 12 } };
  // Ogni area della Bibbia ha due città
  const CITIES = { Ebron: 0, Gerico: 0, Carmelo: 1, Ioppe: 1, Nazaret: 2, Capernaum: 2, Damasco: 3, Cesarea: 3, Samaria: 4, 'Beer-Sceba': 4, Tiro: 5, Nebo: 5 };
  const ROADS = [['Beer-Sceba', 'Ebron'], ['Ebron', HUB], [HUB, 'Gerico'], [HUB, 'Ioppe'], ['Ioppe', 'Cesarea'], [HUB, 'Samaria'], ['Samaria', 'Nazaret'], ['Cesarea', 'Carmelo'], ['Carmelo', 'Tiro'], ['Nazaret', 'Capernaum'], ['Gerico', 'Capernaum'], ['Capernaum', 'Damasco'], ['Nazaret', 'Carmelo'], ['Tiro', 'Capernaum'], ['Gerico', 'Nebo'], ['Nebo', 'Damasco'], ['Beer-Sceba', 'Ioppe']];
  // Sorprese: arrivano a caso tra un turno e l'altro e coinvolgono sempre tutte le squadre.
  // Per ogni frequenza: quante in media per giro e dopo quanti giri senza sorprese ne arriva una di sicuro
  const EVENTS = { tutti: 'Rispondono tutti', corsa: 'Corsa alla Bibbia', mimo: 'Senza parole', catena: 'La catena', coro: 'Tutta la sala' }, PRIZE = 200, CHANCE = { 1: [.7, 2.5], 2: [.35, 5] };
  const near = {};
  ROADS.forEach(([a, b]) => { (near[a] = near[a] || []).push(b); (near[b] = near[b] || []).push(a); });
  const byId = {};
  Object.values(BANK.items).forEach(areas => areas.forEach(levels => Object.values(levels).flat().forEach(q => { byId[q.id] = q; })));

  // Strada più breve da una città a tutte le altre. Passare da Gerusalemme non costa una tappa.
  function routes(from) {
    const best = { [from]: { steps: 0, path: [from] } }, queue = [from];
    while (queue.length) {
      queue.sort((a, b) => best[a].steps - best[b].steps || best[a].path.length - best[b].path.length);
      const c = queue.shift();
      near[c].forEach(n => {
        const steps = best[c].steps + (n === HUB ? 0 : 1), path = best[c].path.concat(n);
        if (!best[n] || steps < best[n].steps || (steps === best[n].steps && path.length < best[n].path.length)) { best[n] = { steps, path }; queue.push(n); }
      });
    }
    return best;
  }
  function shuffle(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function create({ teams, mode = 'media', surprises = 0, lots = false, seen = [], rng = Math.random }) {
    if (teams.length < 2 || teams.length > 6) throw new Error('Servono da 2 a 6 squadre');
    const s = { version: 3, phase: lots ? 'lots' : 'map', drawn: false, ...MODES[mode], round: 1, turn: 0, seen: seen.slice(), used: [], cities: {}, surprises, quiet: 0, deck: [], event: null, told: [],
      teams: teams.map(t => ({ name: t.name, emblem: t.emblem, score: 0, seals: [], city: HUB, bible: true, barnaba: true, finished: false })) };
    Object.keys(CITIES).forEach(c => { s.cities[c] = { type: null, won: 0 }; });
    Object.keys(CITIES).forEach(c => assign(s, c, rng));
    return s;
  }
  // Sorteggio: chi esce comincia, le altre squadre seguono nell'ordine in cui sono state scritte
  function castLots(s, rng = Math.random) {
    if (s.phase !== 'lots' || s.drawn) return false;
    const n = Math.floor(rng() * s.teams.length); s.teams = s.teams.slice(n).concat(s.teams.slice(0, n)); s.drawn = true; return true;
  }
  function begin(s) { if (s.phase !== 'lots' || !s.drawn) return false; s.phase = 'map'; return true; }
  const left = (s, type, area, level) => BANK.items[type][area][level].filter(q => !s.used.includes(q.id));
  const stocked = (s, type, area) => LEVEL_IDS.every(l => left(s, type, area, l).length);
  // La prova di una città cambia dopo ogni visita ed è diversa da quella della città gemella
  function assign(s, city, rng) {
    const area = CITIES[city], twin = Object.keys(CITIES).find(c => c !== city && CITIES[c] === area), was = s.cities[city].type;
    const ok = Object.keys(TYPES).filter(t => t !== s.cities[twin].type && stocked(s, t, area)), fresh = ok.filter(t => t !== was);
    const list = fresh.length ? fresh : ok.length ? ok : ['diretta'];
    s.cities[city].type = list[Math.floor(rng() * list.length)];
  }

  const team = s => s.teams[s.turn];
  const ready = s => team(s).seals.length >= s.goal;
  function destinations(s) {
    const r = routes(team(s).city);
    return Object.keys(CITIES).filter(c => c !== team(s).city && r[c].steps <= 2)
      .map(c => ({ city: c, steps: r[c].steps, area: CITIES[c], type: s.cities[c].type, won: s.cities[c].won, sealLevel: Math.min(2, s.cities[c].won), has: team(s).seals.includes(CITIES[c]) }))
      .sort((a, b) => a.steps - b.steps || a.has - b.has || a.city.localeCompare(b.city));
  }
  function travel(s, city) {
    const d = destinations(s).find(x => x.city === city);
    if (s.phase !== 'map' || s.event || ready(s) || !d) return false;
    s.from = team(s).city; s.march = d.steps === 2; team(s).city = city; s.phase = 'level'; return true;
  }
  function goFinal(s) { if (s.phase !== 'map' || s.event || !ready(s)) return false; s.from = team(s).city; team(s).city = HUB; s.phase = 'final'; return true; }

  function draw(s, type, area, level, rng) {
    // Se una casella è esaurita si passa a un'altra prova della stessa area e dello stesso livello
    const pool = left(s, type, area, level).length ? BANK.items[type][area][level] : Object.keys(TYPES).flatMap(t => BANK.items[t][area][level]);
    const free = pool.filter(q => !s.used.includes(q.id)), list = free.length ? free : pool, fresh = list.filter(q => !s.seen.includes(q.id));
    const q = fresh.length ? fresh[Math.floor(rng() * fresh.length)] : list.slice().sort((a, b) => s.seen.indexOf(a.id) - s.seen.indexOf(b.id))[0];
    s.seen = s.seen.filter(id => id !== q.id).concat(q.id); s.used.push(q.id);
    let order; do order = shuffle([0, 1, 2, 3], rng); while (q.type === 'ordine' && order.every((v, i) => v === i));
    Object.assign(s, { phase: 'trial', step: 'think', item: { id: q.id, order }, clues: 1, pick: null, seq: [], others: s.teams.map(() => null), ok: null, why: false });
  }
  const canLevel = (s, level) => !s.march || level !== 'semplice';
  const givesSeal = (s, i, level) => { const c = s.teams[s.turn].city; return !s.teams[i].seals.includes(CITIES[c]) && LEVEL_IDS.indexOf(level) >= Math.min(2, s.cities[c].won); };
  function chooseLevel(s, level, rng = Math.random) {
    if (s.phase !== 'level' || !canLevel(s, level)) return false;
    const c = team(s).city; s.level = level; s.final = false; s.ally = null;
    draw(s, s.cities[c].type, CITIES[c], level, rng); return true;
  }
  function startFinal(s, area, rng = Math.random) { s.level = 'intermedio'; s.final = true; s.ally = null; s.finalArea = area; draw(s, 'diretta', area, 'intermedio', rng); }
  function redraw(s, rng = Math.random) { const q = byId[s.item.id]; draw(s, q.type, q.area, q.level, rng); }

  const trial = s => resolve(s.item);
  function resolve(item) {
    const q = byId[item.id], order = item.order;
    return { ...q, options: order.map(i => q.options[i]), right: LETTERS[order.indexOf(0)], sequence: [0, 1, 2, 3].map(i => LETTERS[order.indexOf(i)]) };
  }
  function useBible(s) { if (s.phase !== 'trial' || s.step !== 'think' || !team(s).bible) return false; team(s).bible = false; return true; }
  // Con due squadre l'alleata sarebbe sempre l'unica avversaria: l'aiuto non avrebbe effetto
  const canBarnaba = s => s.teams.length > 2 && s.phase === 'trial' && s.step === 'think' && !s.final && s.ally === null && team(s).barnaba;
  function useBarnaba(s, i) {
    if (!canBarnaba(s) || i === s.turn || !s.teams[i]) return false;
    team(s).barnaba = false; s.ally = i; return true;
  }
  function nextClue(s) { if (s.clues < 5) s.clues++; }
  function choose(s, letter) { // risposta della squadra di turno per intruso e ordine
    if (trial(s).type === 'ordine') s.seq = s.seq.includes(letter) ? s.seq.slice(0, s.seq.indexOf(letter)) : s.seq.concat(letter);
    else s.pick = s.pick === letter ? null : letter;
  }
  const complete = s => { const t = trial(s).type; return t === 'ordine' ? s.seq.length === 4 : t === 'intruso' ? !!s.pick : true; };
  const rivals = s => s.teams.map((t, i) => i).filter(i => i !== s.turn && i !== s.ally);
  function answer(s, i, letter) { s.others[i] = s.others[i] === letter ? null : letter; }
  function reveal(s) {
    const t = trial(s); s.step = 'verdict';
    if (t.type === 'ordine') s.ok = t.sequence.every((l, i) => l === s.seq[i]);
    if (t.type === 'intruso') s.ok = s.pick === t.right;
  }
  function back(s) { s.step = 'think'; s.ok = null; s.why = false; s.others = s.teams.map(() => null); }
  function value(s) {
    if (s.final) return FINAL;
    const type = byId[s.item.id].type;
    return (type === 'chi' ? 600 - s.clues * 100 : BASE[type]) * LEVELS[s.level].mult;
  }
  // Effetto della prova, calcolato ma non ancora applicato: l'animatore può ancora correggere
  function outcome(s) {
    const gains = s.teams.map(() => 0), seals = [];
    if (s.ok) [s.turn, s.ally].filter(i => i !== null).forEach(i => {
      gains[i] = value(s) + (s.why ? WHY : 0);
      if (!s.final && givesSeal(s, i, s.level)) seals.push(i);
    });
    else if (s.ok === false) { const t = trial(s); rivals(s).forEach(i => { if (t.type === 'ordine' ? s.others[i] === 'ok' : s.others[i] === t.right) gains[i] = OTHERS * LEVELS[s.level].mult; }); }
    return { gains, seals };
  }
  function next(s, rng = Math.random) {
    if (s.phase !== 'trial' || s.step !== 'verdict' || s.ok === null) return false;
    const { gains, seals } = outcome(s), city = team(s).city;
    s.teams.forEach((t, i) => { t.score += gains[i]; });
    if (s.final) { if (s.ok) team(s).finished = true; }
    else {
      seals.forEach(i => s.teams[i].seals.push(CITIES[city]));
      if (seals.length) s.cities[city].won++;
      assign(s, city, rng);
      restock(s, rng);
    }
    s.item = null; s.phase = 'map';
    if (++s.turn === s.teams.length) {
      s.turn = 0;
      if (s.teams.some(t => t.finished) || s.round === s.rounds) s.phase = 'end';
      else s.round++;
    }
    if (s.phase === 'map' && surprise(s, rng)) prepareEvent(s, rng);
    return true;
  }
  const restock = (s, rng) => Object.keys(CITIES).forEach(c => { if (!stocked(s, s.cities[c].type, CITIES[c])) assign(s, c, rng); });

  // ---------- Sorprese ----------
  // Mai in due turni di fila; il caso non dipende dal numero di squadre, ma solo dai giri
  function surprise(s, rng) {
    s.quiet++;
    if (!s.surprises || s.quiet < 2) return false;
    const [perRound, limit] = CHANCE[s.surprises], n = s.teams.length;
    return s.quiet >= Math.ceil(limit * n) || rng() < perRound / n;
  }
  // La sorpresa resta sigillata (step 'closed') sulla mappa finché l'animatore non la apre
  function prepareEvent(s, rng = Math.random, type) {
    if (!s.deck.length) s.deck = s.told.length ? shuffle(Object.keys(EVENTS), rng) : ['tutti', ...shuffle(Object.keys(EVENTS).slice(1), rng)];
    if (s.deck[0] === s.lastEvent) s.deck.push(s.deck.shift());
    type = type || s.deck.shift(); s.lastEvent = type;
    const ev = { type, step: 'closed', win: null, votes: s.teams.map(() => null), out: [], found: [], turn: ranking(s).at(-1) };
    if (type === 'tutti') {
      const pool = Object.values(BANK.items.diretta).flatMap(a => a.semplice.concat(a.intermedio)), free = pool.filter(q => !s.used.includes(q.id)), list = free.length ? free : pool, fresh = list.filter(q => !s.seen.includes(q.id));
      const from = fresh.length ? fresh : list, q = from[Math.floor(rng() * from.length)];
      ev.item = { id: q.id, order: shuffle([0, 1, 2, 3], rng) };
      s.seen = s.seen.filter(id => id !== q.id).concat(q.id); s.used.push(q.id); s.told.push(q.id); restock(s, rng);
    } else {
      const all = BANK.events[type].map((_, i) => i), free = all.filter(i => !s.told.includes(type + i)), list = free.length ? free : all;
      ev.n = list[Math.floor(rng() * list.length)]; s.told.push(type + ev.n);
    }
    s.event = ev; s.quiet = 0;
  }
  function openEvent(s) { if (!s.event || s.phase !== 'map') return false; s.phase = 'event'; s.event.step = 'intro'; return true; }
  const content = s => s.event.type === 'tutti' ? resolve(s.event.item) : BANK.events[s.event.type][s.event.n];
  const coroGoal = s => Math.max(5, content(s).items.length - 2);
  const alive = s => s.teams.map((t, i) => i).filter(i => !s.event.out.includes(i));
  function pass(s) { const n = s.teams.length; do s.event.turn = (s.event.turn + 1) % n; while (s.event.out.includes(s.event.turn)); }
  function knockOut(s) { s.event.out.push(s.event.turn); pass(s); if (alive(s).length === 1) s.event.step = 'done'; }
  function reopenEvent(s) { if (s.event.type === 'catena') s.event.turn = s.event.out.pop(); s.event.step = 'play'; }
  function eventWinners(s) {
    const ev = s.event, all = s.teams.map((t, i) => i);
    if (ev.step !== 'done') return [];
    if (ev.type === 'tutti') { const r = content(s).right; return all.filter(i => ev.votes[i] === r); }
    if (ev.type === 'coro') return ev.found.length >= coroGoal(s) ? all : [];
    if (ev.type === 'catena') return alive(s);
    if (ev.win === null) return [];
    return ev.type === 'mimo' ? all.filter(i => i === ev.win || i === ev.turn) : [ev.win];
  }
  // Premio: punti e, se era già stato usato, di nuovo l'aiuto della Bibbia
  function closeEvent(s) {
    if (s.phase !== 'event') return false;
    eventWinners(s).forEach(i => { s.teams[i].score += PRIZE; s.teams[i].bible = true; });
    s.event = null; s.phase = 'map'; return true;
  }

  // Prima chi ha superato la prova finale, poi i sigilli, poi i punti
  const cmp = (a, b) => b.finished - a.finished || (a.finished ? 0 : b.seals.length - a.seals.length) || b.score - a.score;
  const ranking = s => s.teams.map((t, i) => i).sort((a, b) => cmp(s.teams[a], s.teams[b]));
  const winners = s => { const r = ranking(s); return r.filter(i => cmp(s.teams[i], s.teams[r[0]]) === 0); };

  return { HUB, LETTERS, LEVELS, LEVEL_IDS, TYPES, MODES, CITIES, ROADS, OTHERS, FINAL, WHY, byId, routes, create, castLots, begin, team, ready, destinations, travel, goFinal, canLevel, givesSeal, chooseLevel, startFinal, redraw, trial, useBible, canBarnaba, useBarnaba, nextClue, choose, complete, rivals, answer, reveal, back, value, outcome, next, ranking, winners, EVENTS, PRIZE, prepareEvent, openEvent, content, coroGoal, alive, pass, knockOut, reopenEvent, eventWinners, closeEvent };
});
