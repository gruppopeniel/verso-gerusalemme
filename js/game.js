// Regole del gioco: nessun accesso alla pagina, solo lo stato della partita.
(function (root, factory) {
  if (typeof module !== 'undefined') module.exports = factory(require('./questions.js'));
  else root.Game = factory(root.BANK);
})(typeof window !== 'undefined' ? window : globalThis, function (BANK) {
  const BASE = 100, OTHERS = 50, FINAL = 300, TIE = 100;
  const LEVELS = { semplice: { name: 'Semplice', mult: 1 }, intermedio: { name: 'Intermedio', mult: 2 }, esperto: { name: 'Esperto', mult: 3 } };
  const MODES = { breve: [0, 2, 3], completa: [0, 1, 2, 3, 4, 5] };
  const LETTERS = ['A', 'B', 'C', 'D'];

  const byId = {};
  BANK.stages.forEach(s => Object.values(s.questions).flat().forEach(q => { byId[q.id] = q; }));
  BANK.final.forEach(q => { byId[q.id] = q; });

  function shuffle(list, rng) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  function create({ teams, mode = 'completa', seen = [] }) {
    if (teams.length < 2 || teams.length > 6) throw new Error('Servono da 2 a 6 squadre');
    return { version: 1, phase: 'stage', round: 'turn', stages: MODES[mode].slice(), stage: 0, turn: 0,
      teams: teams.map(t => ({ name: t.name, emblem: t.emblem, score: 0, bible: true })),
      seen: seen.slice(), used: [], level: null, q: null, answers: [], gains: [], eligible: teams.map((_, i) => i) };
  }

  // Prima le domande mai uscite; se sono finite, quelle uscite da più tempo, mai due volte nella stessa partita.
  function draw(s, pool, rng) {
    const fresh = pool.filter(q => !s.seen.includes(q.id));
    let q;
    if (fresh.length) q = fresh[Math.floor(rng() * fresh.length)];
    else {
      const old = pool.filter(p => !s.used.includes(p.id));
      q = (old.length ? old : pool).slice().sort((a, b) => s.seen.indexOf(a.id) - s.seen.indexOf(b.id))[0];
    }
    s.seen = s.seen.filter(id => id !== q.id).concat(q.id);
    s.used.push(q.id);
    s.q = { id: q.id, order: shuffle([0, 1, 2, 3], rng) };
    s.answers = s.teams.map(() => null);
    s.gains = [];
    s.phase = 'question';
  }
  const pool = s => s.round === 'turn' ? BANK.stages[s.stages[s.stage]].questions[s.level] : BANK.final;

  function chooseLevel(s, level, rng = Math.random) { s.level = level; draw(s, pool(s), rng); }
  function startCommon(s, rng = Math.random) { draw(s, pool(s), rng); }
  function redraw(s, rng = Math.random) { draw(s, pool(s), rng); }
  function question(s) {
    const q = byId[s.q.id];
    return { question: q.question, ref: q.ref, note: q.note, options: s.q.order.map(i => q.options[i]), correct: LETTERS[s.q.order.indexOf(0)] };
  }
  function answer(s, team, letter) { if (s.eligible.includes(team)) s.answers[team] = s.answers[team] === letter ? null : letter; }
  function useBible(s) {
    if (s.round !== 'turn' || !s.teams[s.turn].bible) return false;
    s.teams[s.turn].bible = false; return true;
  }
  function value(s, team) {
    if (s.round === 'final') return FINAL;
    if (s.round === 'tie') return TIE;
    return team === s.turn ? BASE * LEVELS[s.level].mult : OTHERS;
  }
  function reveal(s) {
    if (s.phase !== 'question') return;
    const right = question(s).correct;
    s.gains = s.teams.map((t, i) => s.eligible.includes(i) && s.answers[i] === right ? value(s, i) : 0);
    s.teams.forEach((t, i) => { t.score += s.gains[i]; });
    s.phase = 'reveal';
  }
  function undoReveal(s) {
    if (s.phase !== 'reveal') return;
    s.teams.forEach((t, i) => { t.score -= s.gains[i]; });
    s.gains = []; s.phase = 'question';
  }
  function leaders(s) {
    const top = Math.max(...s.teams.map(t => t.score));
    return s.teams.map((t, i) => i).filter(i => s.teams[i].score === top);
  }
  function next(s) {
    if (s.phase !== 'reveal') return;
    s.q = null;
    if (s.round !== 'turn') {
      const top = leaders(s);
      if (top.length > 1) { s.round = 'tie'; s.eligible = top; s.phase = 'tie'; } else s.phase = 'end';
    } else if (s.turn < s.teams.length - 1) { s.turn++; s.phase = 'level'; }
    else if (s.stage < s.stages.length - 1) { s.turn = 0; s.stage++; s.phase = 'stage'; }
    else { s.round = 'final'; s.phase = 'final'; }
  }
  return { LEVELS, MODES, LETTERS, BASE, OTHERS, FINAL, TIE, byId, create, chooseLevel, startCommon, redraw, question, answer, useBible, value, reveal, undoReveal, leaders, next };
});
