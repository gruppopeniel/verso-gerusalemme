// Disegni e spettacolo: città, cielo, porte di Gerusalemme e particelle. Nessuna regola di gioco qui dentro.
(function () {
  'use strict';
  const INK = '#3a2212', LIGHT = '#f6e4b8', MID = '#e3c48a', DARK = '#b98d55', ROOF = '#b4593a', ROOF_D = '#8a3f28';
  const box = (x, y, w, h, l = LIGHT, d = DARK) => `<path d="M${x} ${y}v${-h}h${w}v${h}z" fill="${l}"/><path d="M${x + w} ${y}v${-h}l${w * .28}-3v${h}z" fill="${d}"/>`;
  const win = (x, y, w = 3, h = 5) => `<path class="win" d="M${x} ${y}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}z"/>`;
  const cren = (x, y, w) => { const n = Math.max(2, Math.round(w / 6)), u = w / (n * 2 - 1); return `<path d="M${x} ${y}` + Array.from({ length: n }, (_, i) => `v-4h${u}v4${i < n - 1 ? `h${u}` : ''}`).join('') + 'z" fill="' + LIGHT + '"/>'; };
  const tower = (x, y, w, h) => box(x, y, w, h) + cren(x, y - h, w) + win(x + w / 2 - 1.5, y - h + 11);
  const house = (x, y, w, h) => box(x, y, w, h) + win(x + w / 2 - 1.5, y - h / 2 + 3);
  const dome = (x, y, r, f = '#5f8f93') => `<path d="M${x - r} ${y}a${r} ${r * 1.1} 0 0 1 ${2 * r} 0z" fill="${f}"/><path d="M${x} ${y - r * 1.1}v-4"/>`;
  const gable = (x, y, w, h) => `<path d="M${x} ${y}l${w / 2}-${h} ${w / 2} ${h}z" fill="${ROOF}"/><path d="M${x + w / 2} ${y - h}l${w * .28}-2 ${w / 2} ${h - 1}-${w * .28} 3z" fill="${ROOF_D}"/>`;
  const cols = (x, y, w, h, n) => Array.from({ length: n }, (_, i) => `<path d="M${x + i * (w - 3) / (n - 1)} ${y}h3v${-h}h-3z" fill="#fff3d4"/>`).join('');
  const palm = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0q3-10 0-20" fill="none" stroke-width="3"/><path d="M0-20q-9-7-14 1 7-3 14-1-3-10-10-10 7 1 10 10 3-10 10-10-7 1-10 10 9-7 14-1-7-3-14 1" fill="#4f7f45"/></g>`;
  const oak = (x, y, k = 1) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M-2 0v-10h4V0z" fill="#7a4f2b"/><path d="M-13-10a8 8 0 0 1 4-13 10 10 0 0 1 18 0 8 8 0 0 1 4 13z" fill="#5d8a4a"/></g>`;
  const mount = (x, y, w, h, c = '#a98a58') => `<path d="M${x} ${y}q${w * .3}-${h * .5} ${w / 2}-${h} ${w * .2} ${h * .5} ${w / 2} ${h}z" fill="${c}"/><path d="M${x + w / 2} ${y - h}q${w * .2} ${h * .5} ${w / 2} ${h}h${-w * .42}q0-${h * .5}-${w * .08}-${h}z" fill="#0002" stroke="none"/>`;
  const fire = (x, y) => `<path class="blaze" d="M${x} ${y}q-7-5-3-12 1 4 3 3-1-7 4-11 0 6 4 9 2 6-3 11z" fill="#f0a02c" stroke="#a3451c"/>`;
  // Ogni città ha un disegno riconoscibile, legato alla sua storia
  const CITY = {
    Damasco: house(-26, 8, 13, 13) + house(12, 8, 12, 12) + box(-13, 8, 24, 20) + dome(-1, -12, 10) + tower(-23, 8, 7, 28) + win(-7, 2) + win(2, 2),
    Tiro: box(-24, 8, 44, 11) + cren(-24, -3, 44) + tower(-22, 8, 10, 24) + tower(8, 8, 10, 31) + win(-6, 5) + '<path d="M-6 12h22l-5 7H-1z" fill="#a8743f"/><path d="M5 12V-1l9 10z" fill="#a32a1c"/>',
    Capernaum: house(-26, 8, 14, 12) + box(-9, 8, 24, 15) + gable(-11, -7, 28, 11) + cols(-8, 8, 22, 13, 4) + '<path d="M13 13h18l-4 6H17z" fill="#a8743f"/><path d="M21 13V2l7 8z" fill="#f4e4ba"/>',
    Carmelo: mount(-34, 10, 66, 40, '#7f9a5c') + box(-6, -20, 11, 6, '#cbb48a') + fire(-1, -26) + oak(-17, 6, .6) + oak(16, 6, .7),
    Nazaret: mount(-32, 6, 60, 22, '#b9a06a') + house(-23, 9, 13, 12) + house(-7, 5, 13, 15) + house(9, 10, 12, 11) + oak(25, 11, .5),
    Cesarea: '<path d="M-27 9h52v-4h-52z" fill="#f6e4b8"/>' + cols(-23, 5, 44, 17, 6) + box(-26, -12, 48, 5) + gable(-26, -17, 48, 11) + '<circle cx="-2" cy="-20" r="2.500" fill="#e3b04b"/>',
    Samaria: mount(-32, 10, 62, 20, '#a3985b') + box(-15, 0, 28, 13) + cren(-15, -13, 28) + tower(-19, 2, 9, 24) + tower(9, 2, 8, 20) + win(-3, -3),
    Ioppe: house(-24, 6, 13, 16) + house(-9, 2, 13, 19) + house(6, 6, 13, 14) + '<path d="M-28 10q8-5 15 0t15 0 15 0 14 0v7h-59z" fill="#6f9d98"/><path d="M-14 11H6l-4 6h-12z" fill="#a8743f"/>',
    Gerico: box(-25, 9, 46, 16) + cren(-25, -7, 46) + tower(-27, 9, 10, 25) + tower(12, 9, 10, 25) + '<path d="M-7 9V1a5 5 0 0 1 10 0v8z" fill="#5a3519"/>' + palm(-33, 12, 1) + palm(33, 12, .9),
    Nebo: mount(-38, 11, 52, 32, '#b38f5e') + mount(-16, 11, 54, 44, '#c29d68') + '<path d="M-1-35q-6-4 0-7 0-5 6-4 5-6 11 0 6 0 5 5 3 5-3 6z" fill="#fff8e2" opacity=".9"/>',
    Ebron: house(-26, 9, 13, 12) + box(-11, 9, 25, 17) + cren(-11, -8, 25) + win(-6, 3) + win(3, 3) + oak(24, 12, 1.15),
    'Beer-Sceba': '<path d="M-30 9l14-21 16 21z" fill="#8f5b3a"/><path d="M-16-12L0 9h7L-10-14z" fill="#5f3a24"/><path d="M-19 9l3-13 4 13z" fill="#3a2212"/><ellipse cx="17" cy="8" rx="11" ry="5" fill="#cbb48a"/><path d="M6 8v-7a11 5 0 0 1 22 0v7" fill="#e3cfa0"/><ellipse cx="17" cy="1" rx="11" ry="5" fill="#3f6f78"/><path d="M8 1v-15h18V1M17-14V0" fill="none"/>' + palm(-33, 11, .8),
    Gerusalemme: '<g transform="translate(-3 0)">' + box(-20, -8, 38, 16) + '<path d="M-10-24h16v-24h-16z" fill="#fff6dc"/><path d="M6-24v-24l6-3v24z" fill="#d8b26a"/><path d="M-13-48h22v-5h-22z" fill="#f0c04e"/><path d="M-5-24v-13h6v13z" fill="#e0a02c"/>' + cols(-18, -8, 34, 14, 6) + box(-46, 12, 88, 20) + cren(-46, -8, 88) + tower(-50, 13, 13, 33) + tower(34, 13, 13, 33) + tower(-24, 13, 9, 27) + tower(13, 13, 9, 27) + '<path d="M-9 12V1a7 8 0 0 1 14 0v11z" fill="#5a3519"/><path d="M-2 12V-7" stroke="#e3b04b"/>' + '</g>'
  };
  const city = n => `<g class="art" stroke="${INK}" stroke-width="1.300" stroke-linejoin="round" stroke-linecap="round">${CITY[n]}</g>`;

  // ---------- Particelle: un solo riquadro di disegno, fermo quando non serve ----------
  const cv = document.querySelector('#confetti'), x = cv.getContext('2d'); let bits = [], raf = 0, last = 0;
  const R = (a, b) => a + Math.random() * (b - a), GOLD = ['#ffe9a8', '#f4c653', '#e3a02c', '#fff6d8'];
  function run() {
    if (raf) return; cv.width = innerWidth; cv.height = innerHeight; last = performance.now();
    raf = requestAnimationFrame(function step(t) {
      const dt = Math.min(.05, Math.max(0, t - last) / 1000); last = t; x.clearRect(0, 0, cv.width, cv.height);
      bits = bits.filter(b => (b.t += dt) < b.life && b.y < cv.height + 60);
      for (const b of bits) {
        if (b.t < 0) continue; const k = b.t / b.life; b.vy += (b.g || 0) * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += (b.spin || 0) * dt;
        x.globalAlpha = Math.min(1, (1 - k) * 3) * (b.o || 1); x.fillStyle = x.strokeStyle = b.c;
        if (b.k === 'rain') { x.lineWidth = b.s; x.beginPath(); x.moveTo(b.x, b.y); x.lineTo(b.x - b.vx * .03, b.y - b.vy * .03); x.stroke(); }
        else if (b.k === 'paper') { x.save(); x.translate(b.x + Math.sin(b.a) * 18, b.y); x.rotate(b.a); x.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); x.restore(); }
        else { x.beginPath(); x.arc(b.x, b.y, b.s * (b.k === 'spark' ? 1 - k * .7 : 1), 0, 7); x.fill(); }
      }
      x.globalAlpha = 1;
      if (bits.length) raf = requestAnimationFrame(step); else { raf = 0; x.clearRect(0, 0, cv.width, cv.height); }
    });
  }
  const add = (n, f) => { bits = bits.concat(Array.from({ length: n }, (_, i) => Object.assign({ t: 0, a: R(0, 6), vx: 0, vy: 0 }, f(i)))).slice(-1000); run(); };
  const fx = {
    stop() { bits = []; },
    // scintille d'oro da un punto
    burst(px, py, n = 46) { const u = innerHeight / 900; add(n, () => { const a = R(0, 6.28), v = R(90, 430) * u; return { k: 'spark', x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90 * u, g: 420 * u, s: R(1.5, 4.5) * u, c: GOLD[Math.floor(R(0, 4))], life: R(.7, 1.5) }; }); },
    confetti(cols) { const W = innerWidth, H = innerHeight; add(130, () => ({ k: 'paper', x: R(0, W), y: R(-H, 0), vy: R(H / 4, H / 2), spin: 4, s: W / 180 + R(0, 6), c: cols[Math.floor(R(0, cols.length))], life: 7 })); },
    rain(sec = 6) { const W = innerWidth, H = innerHeight; add(sec * 100, () => ({ k: 'rain', x: R(0, W * 1.2), y: -40, vx: -H * .28, vy: H * R(1.1, 1.6), s: H / 700, c: '#dcecf0', o: .55, t: -R(0, sec), life: 1.2 })); },
    manna() { const W = innerWidth, H = innerHeight; add(150, () => ({ k: 'dot', x: R(0, W), y: -20, vx: R(-20, 20), vy: H * R(.13, .3), s: R(2, 5) * H / 900, c: '#fffaf0', o: .95, t: -R(0, 3.5), life: 7 })); },
    dust(px, py) { add(60, () => ({ k: 'dot', x: px + R(-innerWidth * .28, innerWidth * .28), y: py + R(-20, 20), vx: R(-70, 70), vy: R(-160, -20), g: 70, s: R(4, 14), c: '#d9b981', o: .5, life: R(1, 2.3) })); },
    fireflies() { const W = innerWidth, H = innerHeight; add(70, () => ({ k: 'dot', x: R(0, W), y: R(H * .4, H), vx: R(-14, 14), vy: -H * R(.03, .1), s: R(1.5, 3.500) * H / 900, c: GOLD[Math.floor(R(0, 4))], o: .85, t: -R(0, 6), life: R(4, 8) })); }
  };

  // ---------- Quadri a tutto schermo ----------
  const hill = (y, c, k) => `<path d="M0 ${y}Q${200 * k} ${y - 90} 420 ${y - 20}T900 ${y - 30} 1300 ${y - 50} 1600 ${y - 10}V900H0z" fill="${c}"/>`;
  const SKY = { sera: ['#4b2b55', '#c4553f', '#f7b955'], tempesta: ['#1f2b36', '#3d5560', '#7e989a'], notte: ['#0d1533', '#263b6b', '#7d6a8d'], giorno: ['#7fb2bd', '#cfd9b8', '#f7dfa0'], alba: ['#7a6a95', '#e39a7a', '#ffe0a0'] };
  let uid = 0;
  const frame = (sky, body) => { const id = 'sky' + ++uid; return `<svg class="pic" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="0" y2="1">${SKY[sky].map((c, i) => `<stop offset="${i * .42}" stop-color="${c}"/>`).join('')}</linearGradient><radialGradient id="glow${id}"><stop offset="0" stop-color="#fffbe0"/><stop offset=".35" stop-color="#ffe08a" stop-opacity=".75"/><stop offset="1" stop-color="#ffcf60" stop-opacity="0"/></radialGradient></defs><rect width="1600" height="900" fill="url(#${id})"/>${body(`url(#glow${id})`)}</svg>`; };
  const stars = Array.from({ length: 46 }, (_, i) => `<circle class="star" cx="${(i * 353) % 1600}" cy="${(i * 197) % 430}" r="${1.5 + i % 3}" fill="#fff6d8" style="--n:${i % 7}"/>`).join('');
  const waves = (y, c, n) => `<path class="sea" style="--n:${n}" d="M-200 ${y}q50-44 100 0${'t100 0'.repeat(19)}V900H-200z" fill="${c}"/>`;
  const rays = (cx, cy) => `<g class="rays" style="transform-origin:${cx}px ${cy}px" fill="#fff0b0" opacity=".22">${Array.from({ length: 14 }, (_, i) => `<path d="M${cx} ${cy}l-60-1300h120z" transform="rotate(${i * 360 / 14} ${cx} ${cy})"/>`).join('')}</g>`;
  const big = (inner, tx, ty, k) => `<g transform="translate(${tx} ${ty}) scale(${k})" stroke="${INK}" stroke-width="1.200" stroke-linejoin="round" stroke-linecap="round">${inner}</g>`;
  const shipArt = '<path d="M-46 0H50L34 24H-32z" fill="#7d5229"/><path d="M2 0V-72" fill="none" stroke-width="3"/><path d="M-32-62Q4-52 36-62 30-34 38-10 2-20-34-10-24-36-32-62z" fill="#f4e4ba"/><path d="M2-72l16 5-16 5" fill="#a32a1c"/>';
  const PIC = {
    tempesta: () => frame('tempesta', () => `<g class="cloudbank" fill="#17222c">${[0, 1, 2, 3, 4, 5, 6].map(i => `<ellipse cx="${i * 270}" cy="${120 + i % 2 * 50}" rx="260" ry="130" opacity=".85"/>`).join('')}</g><path class="bolt" d="M1120 120l-70 170h60l-80 200 170-240h-70l60-130z" fill="#fffbd0"/>${waves(610, '#3c5f69', 0)}<g transform="translate(520 600)"><g class="wreck">${big(shipArt, 0, 0, 3)}</g></g>${waves(690, '#2f4e58', 1)}${waves(780, '#203a43', 2)}`),
    briganti: () => frame('sera', g => `<circle cx="1220" cy="430" r="300" fill="${g}"/>${hill(560, '#8a4a3a', 1)}${hill(690, '#5c2f28', 1.6)}<path d="M700 900Q820 760 760 690T900 560" fill="none" stroke="#e8b878" stroke-width="42" opacity=".6"/><g fill="#1d0f0b"><path d="M0 900V430l150-60 110 130 90 60 90 340z"/><path d="M1600 900V350l-160-20-90 170-130 80-40 320z"/>${[[330, 540], [250, 470], [1290, 520], [1390, 440]].map(([a, b], i) => `<g class="lurk" style="--n:${i}"><circle cx="${a}" cy="${b - 62}" r="25"/><path d="M${a - 42} ${b + 80}q0-125 42-125t42 125zM${a + 36} ${b + 30}l12-135 9 2-9 135z"/></g>`).join('')}</g>`),
    acque: () => frame('alba', g => `<circle cx="800" cy="430" r="420" fill="${g}"/>${rays(800, 430)}${hill(520, '#a5795c', 1)}<path d="M690 520h220l330 380H360z" fill="#e6c488"/><path d="M790 540l-180 360M830 540l170 360" stroke="#c9a064" stroke-width="5"/><g class="wall-l"><path d="M690 520C560 380 420 330 200 300L0 270V900H360z" fill="#2f7480"/><path d="M690 520C600 470 470 480 300 470 180 460 90 480 0 470M600 610C480 580 280 600 0 610M480 760C340 730 160 760 0 750" fill="none" stroke="#a9dadb" stroke-width="9" stroke-linecap="round"/></g><g class="wall-r"><path d="M910 520C1040 380 1180 330 1400 300l200-30V900h-360z" fill="#2a6a76"/><path d="M910 520c90-50 220-40 390-50 120-10 210 10 300 0M1000 610c120-30 320-10 600 0M1120 760c140-30 320 0 480-10" fill="none" stroke="#a9dadb" stroke-width="9" stroke-linecap="round"/></g>`),
    stella: () => frame('notte', g => `${stars}<g transform="translate(0 125)"><g class="guide"><circle cx="1130" cy="220" r="250" fill="${g}"/><path d="M1130 40l22 150 128 30-128 30-22 330-22-330-128-30 128-30z" fill="#fff8d8"/></g></g>${hill(640, '#25284f', 1)}${hill(740, '#171935', 1.500)}<g fill="#0a0b1c">${[330, 500, 670].map((a, i) => `<g transform="translate(${a} ${690 - i * 8})"><g class="lurk" style="--n:${i}"><path d="M-70 60l6-62q4-32 32-34 10-34 34-8 20-4 26 6l22-44q6-14 26-6l14 8-4 10-20 2-12 48 4 82h-8l-10-52h-62l-10 50z"/><path d="M-22-34q-4-46 14-56l8-12 8 12q14 16 6 58z"/></g></g>`).join('')}</g>${big(CITY.Nazaret, 1160, 700, 3)}`),
    mura: () => frame('giorno', g => `<circle cx="800" cy="380" r="420" fill="${g}"/>${rays(800, 380)}${hill(640, '#c79a5c', 1)}<path d="M200 760V520h70v50h60v60h90v50h110v40h140v24h190v-30h120v-46h100v-60h80v-70h60v-44h80v346z" fill="#f0d9a4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M200 640h130M200 700h330M1130 640h170M1010 700h290" stroke="#b58a50" stroke-width="4"/><g class="fall">${Array.from({ length: 26 }, (_, i) => `<rect class="brick" style="--n:${i};--x:${(i * 97) % 260 - 130}px;--r:${(i * 71) % 240 - 120}deg" x="${330 + (i % 9) * 104}" y="${500 + Math.floor(i / 9) * 70}" width="98" height="64" fill="${i % 2 ? '#e8cc92' : '#d6b273'}" stroke="${INK}" stroke-width="4"/>`).join('')}</g>${hill(860, '#9c7440', 1.4)}`),
    manna: () => frame('alba', g => `<circle cx="1150" cy="520" r="380" fill="${g}"/>${hill(600, '#cf9f6a', 1)}${hill(720, '#dcb57c', 1.5)}${[[300, 730, 3], [560, 700, 2.200], [1010, 700, 2.300], [1300, 750, 3.200]].map(([a, b, k]) => big('<path d="M-30 9l14-21 16 21z" fill="#a86a45"/><path d="M-16-12L0 9h16L2-13z" fill="#7a4a30"/><path d="M-19 9l3-13 4 13z" fill="#3a2212"/>', a, b, k)).join('')}${Array.from({ length: 60 }, (_, i) => `<ellipse cx="${(i * 233) % 1600}" cy="${780 + (i * 61) % 110}" rx="7" ry="4" fill="#fffaf0"/>`).join('')}`)
  };
  // Le porte: due battenti che si aprono sulla luce, mentre le squadre salgono
  function gate(pawns, open) {
    const leaf = side => { const s = side === 'l' ? 1 : -1; return `<g class="leaf ${side}"><path d="M800 800H${800 - s * 150}V400Q${800 - s * 150} 262 800 250z" fill="#7d4a22" stroke="#2a1709" stroke-width="6"/>${[30, 65, 100].map(d => `<path d="M${800 - s * d} 800V${270 + d * .7}" stroke="#5a3215" stroke-width="5"/>`).join('')}${[430, 560, 700].map(y => `<path d="M${800 - s * 8} ${y}H${800 - s * 146}" stroke="#d9a441" stroke-width="13"/>${[30, 75, 120].map(d => `<circle cx="${800 - s * d}" cy="${y}" r="6" fill="#fff0b8"/>`).join('')}`).join('')}<circle cx="${800 - s * 24}" cy="630" r="15" fill="none" stroke="#f0c04e" stroke-width="7"/></g>`; };
    const stones = Array.from({ length: 9 }, (_, r) => Array.from({ length: 18 }, (_, c) => `<path d="M${c * 96 - (r % 2 ? 48 : 0)} ${340 + r * 58}h90" stroke="#b58a50" stroke-width="3" opacity="${(r * 7 + c * 5) % 3 ? .55 : .15}"/>`).join('')).join('');
    return `<div class="gates ${open ? 'open' : ''}">` + frame('sera', g => `${rays(800, 480)}<circle cx="800" cy="360" r="520" fill="${g}"/>
      <g stroke="${INK}" stroke-width="3" stroke-linejoin="round"><path d="M690 330V110h190v220z" fill="#fff3cf"/><path d="M880 330V110l50-14v234z" fill="#d8b26a"/><path d="M670 110h230V78H670z" fill="#f0c04e"/></g>
      <path d="M0 860V330h1600v530z" fill="#e2c386"/>${stones}
      <g fill="#ecd29a" stroke="${INK}" stroke-width="4">${Array.from({ length: 17 }, (_, i) => `<path d="M${i * 100 - 25} 332v-44h52v44z"/>`).join('')}<path d="M400 870V190h170v680zM1030 870V190h170v680z" fill="#f2dcaa"/>${[400, 1030].map(a => [0, 1, 2].map(i => `<path d="M${a - 8 + i * 68} 192v-50h50v50z"/>`).join('')).join('')}</g>
      <g class="win on" >${[485, 1115].map(a => `<path d="M${a - 14} 330v-40a14 14 0 0 1 28 0v40zM${a - 14} 480v-40a14 14 0 0 1 28 0v40z"/>`).join('')}</g>
      <path d="M622 810V400Q630 240 800 226 970 240 978 400V810z" fill="#c69a5c" stroke="${INK}" stroke-width="5"/>
      <path d="M650 800V400Q650 262 800 250 950 262 950 400V800z" fill="#fff6cf"/><circle class="flood" cx="800" cy="560" r="330" fill="${g}"/>
      ${leaf('l')}${leaf('r')}<path class="beam" d="M650 800h300l430 100H220z" fill="#ffeeb0"/><path d="M0 830h620l-160 70H0zM1600 830H980l160 70h460z" fill="#b98d55"/>
      ${pawns.map((p, i) => { const n = pawns.length, a = 800 + (i - (n - 1) / 2) * 118; return `<g class="pilgrim" style="--n:${i};--x:${(800 - a) * .72}px"><g transform="translate(${a} 872) scale(2.300)">${p}</g></g>`; }).join('')}`) + '</div>';
  }
  window.Scene = { city, fx, gate, omen: t => PIC[t](), rays };
})();
