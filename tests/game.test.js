const test = require('node:test'), assert = require('node:assert/strict');
const G = require('../js/game.js'), BANK = require('../js/questions.js');
const teams = n => Array.from({ length: n }, (_, i) => ({ name: 'S' + i, emblem: i }));
const only = (s, type) => { Object.values(s.cities).forEach(c => { c.type = type; }); return s; };
const start = (type, n = 3, level = 'semplice') => { const s = only(G.create({ teams: teams(n) }), type); G.travel(s, 'Gerico'); G.chooseLevel(s, level); return s; };
const wrong = l => G.LETTERS.find(x => x !== l);

test('contenuti: quantità, forma e nessun doppione', () => {
  const all = Object.values(G.byId), n = t => all.filter(q => q.type === t).length;
  assert.deepEqual(['diretta', 'chi', 'ordine', 'intruso'].map(n), [360, 72, 72, 72]);
  assert.equal(new Set(all.filter(q => q.type === 'diretta').map(q => q.question)).size, 360);
  all.forEach(q => {
    assert.equal(new Set(q.options).size, 4, q.id); assert.ok(q.ref && q.options.every(Boolean), q.id);
    if (q.type === 'chi') { assert.equal(q.clues.length, 5, q.id); assert.ok(q.clues.every(Boolean)); }
    if (q.type === 'diretta') assert.ok(q.question.endsWith('?') && q.note, q.id);
    if (q.type === 'intruso') assert.ok(q.note, q.id);
  });
  assert.ok(!all.some(q => /moglie di Adamo/.test(q.question || '')));
});
test('mappa: strade, passaggio libero da Gerusalemme, marcia lunga', () => {
  assert.equal(G.routes('Ebron').Gerico.steps, 1);
  assert.deepEqual(G.routes('Ebron').Gerico.path, ['Ebron', 'Gerusalemme', 'Gerico']);
  const s = G.create({ teams: teams(2) });
  assert.equal(G.travel(s, 'Damasco'), false);
  const far = G.destinations(s).find(d => d.steps === 2).city;
  assert.ok(G.travel(s, far)); assert.equal(G.chooseLevel(s, 'semplice'), false); assert.ok(G.chooseLevel(s, 'intermedio'));
});
test('punti per tipo di prova e livello', () => {
  assert.equal(G.value(start('diretta', 3, 'esperto')), 1200);
  assert.equal(G.value(start('ordine', 3, 'intermedio')), 400);
  const s = start('chi'); assert.equal(G.value(s), 500); G.nextClue(s); G.nextClue(s); assert.equal(G.value(s), 300);
  for (let i = 0; i < 9; i++) G.nextClue(s); assert.equal(G.value(s), 100);
});
test('ordine e intruso si correggono da soli; bonus per il perché', () => {
  let s = start('ordine'); G.trial(s).sequence.forEach(l => G.choose(s, l)); assert.ok(G.complete(s)); G.reveal(s); assert.equal(s.ok, true);
  s = start('intruso'); G.choose(s, G.trial(s).right); G.reveal(s); s.why = true; assert.equal(G.outcome(s).gains[0], 400);
});
test('le altre squadre guadagnano solo se chi è di turno sbaglia', () => {
  const s = start('diretta', 3, 'intermedio'), r = G.trial(s).right;
  G.answer(s, 1, r); G.answer(s, 2, wrong(r)); G.reveal(s);
  s.ok = true; assert.deepEqual(G.outcome(s).gains, [800, 0, 0]);
  s.ok = false; assert.deepEqual(G.outcome(s).gains, [0, 200, 0]);
});
test('sigilli: una città già conquistata richiede un livello più alto', () => {
  const s = start('diretta'); G.reveal(s); s.ok = true; G.next(s);
  assert.deepEqual(s.teams[0].seals, [0]); assert.equal(s.cities.Gerico.won, 1);
  G.travel(s, 'Gerico'); assert.equal(G.givesSeal(s, 1, 'semplice'), false); assert.equal(G.givesSeal(s, 1, 'intermedio'), true);
});
test('Barnaba: punti e sigillo a entrambe; aiuti una volta sola', () => {
  const s = start('diretta'); assert.ok(G.useBarnaba(s, 2)); assert.equal(G.useBarnaba(s, 1), false);
  assert.ok(G.useBible(s)); assert.equal(G.useBible(s), false);
  G.reveal(s); s.ok = true; G.next(s);
  assert.deepEqual(s.teams.map(t => t.seals.length), [1, 0, 1]); assert.deepEqual(s.teams.map(t => t.score), [400, 0, 400]);
});
test('Barnaba non esiste con due squadre', () => { const s = start('diretta', 2); assert.equal(G.canBarnaba(s), false); assert.equal(G.useBarnaba(s, 1), false); assert.ok(G.canBarnaba(start('diretta', 3))); });
test('non si avanza senza verdetto', () => { const s = start('diretta'); G.reveal(s); assert.equal(G.next(s), false); });
test('prova finale: vince chi la supera, a giro completato', () => {
  const s = G.create({ teams: teams(2) }); s.teams[0].seals = [0, 1, 2, 3]; s.teams[1].score = 9000;
  assert.ok(G.goFinal(s)); G.startFinal(s, 2); G.reveal(s); s.ok = true; G.next(s);
  assert.equal(s.phase, 'map');
  G.travel(s, 'Gerico'); G.chooseLevel(s, 'semplice'); G.reveal(s); s.ok = false; G.next(s);
  assert.equal(s.phase, 'end'); assert.deepEqual(G.winners(s), [0]);
});
test('sorteggio: ogni squadra può iniziare e l\'ordine del giro resta lo stesso', () => {
  const first = new Set();
  for (let k = 0; k < 4; k++) {
    const s = G.create({ teams: teams(4), lots: true }), names = s.teams.map(t => t.name);
    assert.equal(G.begin(s), false); assert.equal(G.travel(s, 'Gerico'), false);
    assert.ok(G.castLots(s, () => k / 4)); assert.equal(G.castLots(s), false);
    const at = names.indexOf(s.teams[0].name); first.add(at); assert.deepEqual(s.teams.map(t => t.name), names.slice(at).concat(names.slice(0, at)));
    assert.ok(G.begin(s)); assert.equal(s.turn, 0); assert.ok(G.travel(s, 'Gerico'));
  }
  assert.equal(first.size, 4);
});
test('musica: brano intero, senza stacchi né distorsioni', () => {
  const M = require('../js/music.js'); M.FORM.forEach(([m]) => assert.equal(m.split(/\s+/).reduce((n, x) => n + +x.split(':')[1], 0), 64));
  const x = M.render(8000); assert.equal(x.length, Math.round(M.LENGTH * 8000)); assert.ok(x.every(v => Math.abs(v) <= .9)); assert.ok(Math.abs(x[0] - x.at(-1)) < .05);
});
const withEvent = (type, n = 3) => { const s = G.create({ teams: teams(n) }); G.prepareEvent(s, Math.random, type); assert.equal(G.travel(s, 'Gerico'), false); assert.ok(G.openEvent(s)); s.event.step = 'play'; return s; };
test('sorprese: casuali, mai di fila, senza ripetizioni e prima quella con la domanda per tutti', () => {
  for (const n of [2, 4, 6]) for (const [freq, limit, min, max] of [[0, Infinity, 0, 0], [1, 2.5, .35, .9], [2, 5, .2, .5]]) {
    let count = 0, rounds = 0; const mid = new Set();
    for (let k = 0; k < 60; k++) {
      const s = G.create({ teams: teams(n), surprises: freq, mode: 'completa' }), types = []; let quiet = 0;
      while (s.phase !== 'end') {
        if (s.event) { count++; mid.add(s.turn); assert.ok(quiet >= 2); quiet = 0; types.push(s.event.type); assert.ok(G.content(s)); G.openEvent(s); assert.ok(G.closeEvent(s)); }
        else assert.ok(quiet < Math.ceil(limit * n));
        G.travel(s, G.destinations(s)[0].city); G.chooseLevel(s, 'esperto'); G.reveal(s); s.ok = false; G.next(s); quiet++;
      }
      rounds += s.rounds; assert.equal(s.event, null);
      if (types.length) assert.equal(types[0], 'tutti');
      assert.equal(new Set(types.slice(0, 5)).size, Math.min(5, types.length)); types.forEach((t, i) => assert.notEqual(t, types[i - 1]));
    }
    assert.ok(count / rounds >= min && count / rounds <= max, `${n} ${freq} ${count / rounds}`);
    assert.equal(mid.size, freq ? n : 0);
  }
});
test('sorprese: vincitori e premio', () => {
  let s = withEvent('tutti'); const r = G.content(s).right, w = G.LETTERS.find(l => l !== r); s.event.votes = [r, w, r]; s.teams[0].bible = false;
  assert.deepEqual(G.eventWinners(s), []); s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), [0, 2]);
  G.closeEvent(s); assert.deepEqual(s.teams.map(t => t.score), [200, 0, 200]); assert.ok(s.teams[0].bible); assert.equal(s.phase, 'map'); assert.equal(s.event, null);
  s = withEvent('corsa'); s.event.win = 1; s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), [1]);
  s = withEvent('mimo'); s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), []); s.event.win = s.event.turn; assert.equal(G.eventWinners(s).length, 1); s.event.win = (s.event.turn + 1) % 3; assert.equal(G.eventWinners(s).length, 2);
  s = withEvent('coro'); s.event.found = Array.from({ length: G.coroGoal(s) - 1 }, (_, i) => i); s.event.step = 'done'; assert.deepEqual(G.eventWinners(s), []); s.event.found.push(99); assert.deepEqual(G.eventWinners(s), [0, 1, 2]);
  s = withEvent('catena'); const first = s.event.turn; G.knockOut(s); assert.notEqual(s.event.turn, first); const second = s.event.turn; G.knockOut(s); assert.equal(s.event.step, 'done'); assert.equal(G.eventWinners(s).length, 1);
  G.reopenEvent(s); assert.equal(s.event.turn, second); assert.equal(G.alive(s).length, 2); G.pass(s); assert.ok(!s.event.out.includes(s.event.turn));
});
test('simulazione: ogni partita finisce, senza ripetizioni, anche dopo il salvataggio', () => {
  for (const mode of Object.keys(G.MODES)) for (const n of [2, 4, 6]) { let turns = 0, fin = 0; const N = 60;
    for (let k = 0; k < N; k++) {
      let s = G.create({ teams: teams(n), mode, surprises: 1 });
      while (s.phase !== 'end') {
        if (s.event) { G.openEvent(s); G.closeEvent(s); }
        s = JSON.parse(JSON.stringify(s));
        if (G.ready(s)) { G.goFinal(s); G.startFinal(s, Math.floor(Math.random() * 6)); }
        else { const d = G.destinations(s), good = d.filter(x => !x.has); const x = good[0] || d[0]; G.travel(s, x.city);
          const lv = G.LEVEL_IDS[Math.max(x.sealLevel, x.steps - 1)]; assert.ok(G.chooseLevel(s, lv)); }
        G.reveal(s); s.ok = Math.random() < [.7, .55, .4][G.LEVEL_IDS.indexOf(s.level)]; G.next(s); turns++;
      }
      s.used.forEach((id, i) => { if (s.used.indexOf(id) < i) { const { area, level } = G.byId[id]; // una prova torna solo se la casella è del tutto esaurita
        assert.ok(Object.values(BANK.items).flatMap(t => t[area][level]).every(q => s.used.slice(0, i).includes(q.id)), id); } }); if (s.teams.some(t => t.finished)) fin++;
    }
    console.log(`${mode} ${n} squadre: ${Math.round(turns / N)} turni, prova finale superata ${Math.round(fin / N * 100)}%`);
  }
});
