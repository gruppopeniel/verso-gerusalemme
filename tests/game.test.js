const test = require('node:test'), assert = require('node:assert/strict');
const G = require('../js/game.js'), BANK = require('../js/questions.js');
const teams = n => Array.from({ length: n }, (_, i) => ({ name: 'S' + i, emblem: i }));
const only = (s, type) => { Object.values(s.cities).forEach(c => { c.type = type; }); return s; };
const start = (type, n = 3, level = 'semplice') => { const s = only(G.create({ teams: teams(n) }), type); G.travel(s, 'Gerico'); G.chooseLevel(s, level); return s; };
const wrong = l => G.LETTERS.find(x => x !== l);

test('contenuti: quantità, forma e nessun doppione', () => {
  const all = Object.values(G.byId), n = t => all.filter(q => q.type === t).length;
  assert.deepEqual(['diretta', 'chi', 'ordine', 'intruso'].map(n), [180, 36, 36, 36]);
  assert.equal(new Set(all.filter(q => q.type === 'diretta').map(q => q.question)).size, 180);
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
test('simulazione: ogni partita finisce, senza ripetizioni, anche dopo il salvataggio', () => {
  for (const mode of Object.keys(G.MODES)) for (const n of [2, 4, 6]) { let turns = 0, fin = 0; const N = 60;
    for (let k = 0; k < N; k++) {
      let s = G.create({ teams: teams(n), mode });
      while (s.phase !== 'end') {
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
