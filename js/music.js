// Musica di sottofondo originale, nel modo «ahava rabbah» tipico della tradizione ebraica (re, mi♭, fa♯, sol, la, si♭, do).
// Non usa registrazioni: cetra, flauto, basso e tamburello sono calcolati nota per nota.
(function (root, factory) { if (typeof module !== 'undefined') module.exports = factory(); else { root.Music = factory(); root.Music.source = factory.toString(); } })(typeof window !== 'undefined' ? window : globalThis, function () {
  const NOTE = { C: 0, D: 2, Eb: 3, F: 5, 'F#': 6, G: 7, A: 9, Bb: 10 };
  const hz = n => { const m = n.match(/^([A-G][b#]?)(\d)$/); return 440 * 2 ** ((NOTE[m[1]] + 12 * (m[2] - 4) - 9) / 12); };
  // nota:durata in ottavi; ogni riga dura quattro battute
  const A = `D4:1 Eb4:1 F#4:1 G4:1 A4:2 A4:2 Bb4:1 A4:1 G4:1 F#4:1 A4:4 G4:1 A4:1 Bb4:1 A4:1 G4:1 F#4:1 Eb4:1 F#4:1 D4:2 F#4:2 D4:4
D4:1 Eb4:1 F#4:1 G4:1 A4:2 D5:2 C5:1 Bb4:1 A4:1 G4:1 Bb4:4 A4:1 G4:1 F#4:1 Eb4:1 F#4:1 G4:1 F#4:1 Eb4:1 D4:6 -:2`;
  const B = `D5:2 D5:1 C5:1 Bb4:1 C5:1 D5:2 Eb5:1 D5:1 C5:1 Bb4:1 C5:4 C5:2 C5:1 Bb4:1 A4:1 Bb4:1 C5:2 D5:1 C5:1 Bb4:1 A4:1 Bb4:4
Bb4:1 A4:1 G4:1 A4:1 Bb4:1 C5:1 D5:2 C5:1 Bb4:1 A4:1 G4:1 A4:4 G4:1 A4:1 Bb4:1 A4:1 G4:1 F#4:1 Eb4:1 F#4:1 D4:6 -:2`;
  const CHORD = { D: ['D3', 'A3', 'D4', 'F#4'], Gm: ['G2', 'D3', 'G3', 'Bb3'], Cm: ['C3', 'G3', 'C4', 'Eb4'], F: ['F2', 'C3', 'A3', 'C4'], Bb: ['Bb2', 'F3', 'Bb3', 'D4'] };
  const HA = 'D D Gm D D Gm Cm D'.split(' '), HB = 'Gm Cm F Bb Gm D Cm D'.split(' ');
  // Forma: melodia sola, con flauto, seconda parte al flauto, ripresa
  const FORM = [[A, HA, 'cetra'], [A, HA, 'insieme'], [B, HB, 'flauto'], [A, HA, 'insieme']];
  const BPM = 92, EIGHTH = 30 / BPM, LENGTH = FORM.length * 64 * EIGHTH;

  function render(rate = 24000) {
    const N = Math.round(LENGTH * rate), out = new Float32Array(N);
    let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 1073741823.5 - 1;
    const add = (i, v) => { out[i % N] += v; }; // le code finali rientrano all'inizio: il giro non ha stacchi
    function pluck(t, f, vol, len) { // corda pizzicata
      // la lunghezza tiene conto del ritardo del filtro, altrimenti la corda cala
      const p = rate / f - .3 / .7, n = Math.ceil(p), frac = n - p, line = new Float32Array(n), at = Math.round(t * rate), L = Math.round(len * rate); let last = 0;
      for (let i = 0; i < n; i++) { last = last * .55 + rnd() * .45; line[i] = last; }
      let k = 0, low = 0;
      for (let i = 0; i < L; i++) {
        const a = line[k], b = line[(k + 1) % n], v = a * (1 - frac) + b * frac;
        low = low * .3 + v * .7; line[k] = low * .995; k = (k + 1) % n;
        add(at + i, v * vol * Math.min(1, i / 40) * Math.min(1, (L - i) / 1500));
      }
    }
    function flute(t, f, vol, len) {
      const at = Math.round(t * rate), L = Math.round((len + .08) * rate); let ph = 0, air = 0;
      for (let i = 0; i < L; i++) {
        const s = i / rate, vib = 1 + .006 * Math.min(1, s * 3) * Math.sin(2 * Math.PI * 5.2 * s), env = Math.min(1, s / .06) * Math.min(1, (L - i) / (.09 * rate));
        ph += 2 * Math.PI * f * vib / rate; air = air * .8 + rnd() * .2;
        add(at + i, (Math.sin(ph) + .22 * Math.sin(2 * ph) + .06 * Math.sin(3 * ph) + air * .06) * vol * env);
      }
    }
    function drum(t, deep, vol) {
      const at = Math.round(t * rate), L = Math.round((deep ? .3 : .09) * rate); let ph = 0, n = 0;
      for (let i = 0; i < L; i++) { const s = i / rate; ph += 2 * Math.PI * (deep ? 72 + 50 * Math.exp(-s * 40) : 330) / rate; n = n * .4 + rnd() * .6;
        add(at + i, (Math.sin(ph) * (deep ? 1 : .35) + n * (deep ? .05 : .55)) * vol * Math.exp(-s * (deep ? 14 : 45)) * Math.min(1, i / 20)); }
    }
    FORM.forEach(([melody, harmony, who], part) => {
      const start = part * 64 * EIGHTH; let t = start;
      melody.split(/\s+/).forEach(x => { const [n, d] = x.split(':'), len = d * EIGHTH;
        if (n !== '-') {
          if (who !== 'flauto') pluck(t, hz(n), .5, Math.max(len, .5) + .5);
          if (who !== 'cetra') flute(t, hz(n) * (who === 'insieme' && part === 1 ? 2 : 1), who === 'flauto' ? .2 : .07, len * .94);
        }
        t += len; });
      harmony.forEach((c, bar) => { const b = start + bar * 8 * EIGHTH, [r, x, y, z] = CHORD[c].map(hz);
        pluck(b, r, .5, 2); pluck(b + 4 * EIGHTH, x, .32, 1.2);
        [y, z, x, z, y, z].forEach((f, i) => pluck(b + [1, 2, 3, 5, 6, 7][i] * EIGHTH, f, who === 'flauto' ? .2 : .1, .8));
        if (part) { drum(b, true, .3); drum(b + 3 * EIGHTH, false, .1); drum(b + 4 * EIGHTH, true, .2); drum(b + 6 * EIGHTH, false, .12); drum(b + 7 * EIGHTH, false, .06); } });
    });
    // Riverbero leggero, circolare come il brano
    const wet = new Float32Array(N);
    [[.0297, .62], [.0371, .58], [.0437, .54]].forEach(([d, g]) => { const D = Math.round(d * rate), line = new Float32Array(D); let k = 0, lp = 0;
      for (let i = -Math.round(rate * 1.5); i < N; i++) { const y = line[k]; lp = lp * .4 + y * .6; line[k] = out[(i + N) % N] + lp * g; k = (k + 1) % D; if (i >= 0) wet[i] += y; } });
    let peak = 0; for (let i = 0; i < N; i++) { out[i] = out[i] + wet[i] * .13; peak = Math.max(peak, Math.abs(out[i])); }
    for (let i = 0; i < N; i++) out[i] = Math.tanh(out[i] / peak * 2) * .9;
    return out;
  }
  return { source: null, render, LENGTH, BPM, FORM };
});
