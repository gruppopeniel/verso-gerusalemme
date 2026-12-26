const test = require('node:test'), assert = require('node:assert/strict');
const G = require('../js/game.js'), BANK = require('../js/questions.js');
const teams = n => Array.from({ length: n }, (_, i) => ({ name: 'S' + i, emblem: i }));
const right = s => G.question(s).correct, wrong = s => G.LETTERS.find(l => l !== right(s));

test('180 domande, 10 per livello di ogni tappa, tutte ben formate', () => {
  assert.equal(BANK.stages.length, 6);
  BANK.stages.forEach(s => Object.values(s.questions).forEach(l => assert.equal(l.length, 10, s.name)));
  const all = Object.values(G.byId);
  assert.equal(all.length, 192);
  assert.equal(new Set(all.map(q => q.question)).size, 192);
  all.forEach(q => {
    assert.equal(new Set(q.options).size, 4, q.question);
    assert.ok(q.options.every(Boolean) && q.ref && q.note, q.question);
    assert.ok(!q.note.includes('|') && q.question.endsWith('?'), q.question);
  });
});
test('moltiplicatori, punti delle altre squadre e correzione', () => {
  for (const [level, pts] of [['semplice', 100], ['intermedio', 200], ['esperto', 300]]) {
    const s = G.create({ teams: teams(3) }); G.chooseLevel(s, level);
    G.answer(s, 0, right(s)); G.answer(s, 1, right(s)); G.answer(s, 2, wrong(s));
    G.reveal(s); G.reveal(s);
    assert.deepEqual(s.teams.map(t => t.score), [pts, 50, 0]);
    G.undoReveal(s);
    assert.deepEqual(s.teams.map(t => t.score), [0, 0, 0]);
  }
});
test('la risposta giusta segue sempre il testo mescolato', () => {
  const s = G.create({ teams: teams(2) });
  for (let i = 0; i < 50; i++) { G.chooseLevel(s, 'esperto'); const q = G.question(s);
    assert.equal(q.options[G.LETTERS.indexOf(q.correct)], G.byId[s.q.id].options[0]); }
});
test('Apri la Bibbia vale una volta a squadra', () => {
  const s = G.create({ teams: teams(2) }); G.chooseLevel(s, 'semplice');
  assert.equal(G.useBible(s), true); assert.equal(G.useBible(s), false);
});
test('partita completa: 6 squadre sullo stesso livello, nessuna ripetizione, finale', () => {
  const s = G.create({ teams: teams(6) }); let n = 0;
  while (s.phase !== 'final') { G.chooseLevel(s, 'esperto'); n++; G.reveal(s); G.next(s); }
  assert.equal(n, 36); assert.equal(new Set(s.used).size, 36);
  G.startCommon(s); G.answer(s, 2, right(s)); G.reveal(s); G.next(s);
  assert.equal(s.phase, 'end'); assert.deepEqual(G.leaders(s), [2]); assert.equal(s.teams[2].score, 300);
});
test('parità: spareggio solo tra le squadre in testa', () => {
  const s = G.create({ teams: teams(3), mode: 'breve' });
  s.round = 'final'; G.startCommon(s); G.answer(s, 0, right(s)); G.answer(s, 1, right(s)); G.reveal(s); G.next(s);
  assert.equal(s.phase, 'tie'); assert.deepEqual(s.eligible, [0, 1]);
  G.startCommon(s); G.answer(s, 2, right(s)); G.answer(s, 1, right(s)); G.reveal(s); G.next(s);
  assert.equal(s.phase, 'end'); assert.equal(s.teams[2].score, 0); assert.deepEqual(G.leaders(s), [1]);
});
test('domande esaurite: riparte senza ripetere nella stessa partita', () => {
  const seen = Object.keys(G.byId), s = G.create({ teams: teams(6), seen });
  for (let i = 0; i < 10; i++) G.chooseLevel(s, 'semplice');
  assert.equal(new Set(s.used).size, 10);
});
test('lo stato sopravvive al salvataggio', () => {
  const s = G.create({ teams: teams(2) }); G.chooseLevel(s, 'semplice');
  const r = JSON.parse(JSON.stringify(s)); assert.deepEqual(G.question(r), G.question(s));
});
