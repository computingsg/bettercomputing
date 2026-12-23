// Interactives for Act 2 of "Anything But the Stage". Loaded after js/g0-stage.js.

/* ---------- Take a reading: where, when, and what is going on? Levels run from 0 to 255, as on a micro:bit. ---------- */
const WALK = {
  place: ['On the stage', 'On the road between them', 'At a window in Block 41'],
  time: ['5 pm', '9 pm'], band: ['The band is playing', 'The band is silent'], open: ['Hall windows open', 'Hall windows shut'],
};
const walkLevel = ([p, t, b, o]) => {
  const around = [[40, 40], [140, 70], [84, 34]][p][t];
  const band = b ? 0 : [[231, 231], [150, 75], [92, 43]][p][o];
  return Math.max(around, band);
};
USE.soundwalk = (root, d, done, id) => {
  const S = [0, 0, 0, 0];
  let log = [];
  const pic = h('div', { class: 'fig' });
  const list = h('ol', { class: 'nightlog', role: 'status' });
  const draw = () => {
    const x = [150, 350, 545][S[0]];
    const night = S[1] === 1;
    pic.innerHTML = `<svg viewBox="0 0 640 220" role="img" aria-label="The school hall on the left, a road in the middle, and Block 41 on the right. The micro:bit is ${WALK.place[S[0]].toLowerCase()}."><rect width="640" height="220" fill="${night ? '#1c2547' : '#bfe0f2'}"/><rect y="180" width="640" height="40" fill="${night ? '#2d3142' : '#8f959c'}"/><path d="M280 200H420" stroke="#fff" stroke-width="4" stroke-dasharray="18 14"/><path d="M40 180V90L150 46 260 90V180z" fill="#a8483a"/>${[62, 112, 162, 212].map((k) => `<rect x="${k}" y="104" width="28" height="30" fill="${S[3] ? '#5b2a22' : '#ffd27a'}"/>`).join('')}<rect x="480" y="20" width="130" height="160" fill="#d9c7a8"/>${[0, 1, 2, 3].map((r) => [0, 1, 2].map((c) => `<rect x="${494 + c * 40}" y="${32 + r * 36}" width="24" height="20" fill="${night ? '#ffe39a' : '#7fa6bd'}"/>`).join('')).join('')}${S[2] ? '' : '<g fill="none" stroke="#ffc857" stroke-width="4"><path d="M262 118q12 14 0 28"/><path d="M276 106q22 26 0 52"/></g>'}<g transform="translate(${x} ${S[0] === 1 ? 160 : 150})"><rect x="-20" y="-16" width="40" height="32" rx="6" fill="#14233b" stroke="#fff" stroke-width="2.5"/><g fill="#ff5b4a">${[-8, 0, 8].map((a) => [-6, 1, 8].map((b) => `<circle cx="${a}" cy="${b - 1}" r="2.4"/>`).join('')).join('')}</g></g></svg>`;
  };
  const has = (f) => log.some((r) => f(r.s));
  const t = tasks(root, [
    { q: 'Mdm Goh writes: "Your band is too loud **in my flat, at nine in the evening**." Take one reading that checks what she says.', ok: () => has((s) => s[0] === 2 && s[1] === 1 && !s[2] && !s[3]), hint: 'Choose the place and the time from her letter, with the band playing. Leave the hall windows open, as they usually are.', why: 'The reading in her flat is 92. It is 231 on the stage, but that does not tell you what she hears. **Measure in the place that you want to know about.**' },
    { q: 'Is it the band that is loud, or the road? Change **only one** thing, and measure again.', ok: () => has((s) => s[0] === 2 && s[1] === 1 && s[2]), hint: 'Stay in her flat, at 9 pm, with the windows as they are. Turn off the thing that you want to test.', why: 'It is 34 without the band, and 92 with it. So the band makes the difference, and Mdm Goh is right. At 5 pm, the road alone would give 84.' },
    { q: 'The band wants to go on playing at 9 pm. Find a way to bring her flat **below 50**.', ok: () => has((s) => s[0] === 2 && s[1] === 1 && !s[2] && s[3]), hint: 'The band still plays, and it is still 9 pm. What can you change in the hall?', why: 'The reading is now 43, so she hears much less of the band. But with the windows closed, the hall gets hot.' },
  ], done, d.end);
  const box = (k, label, L) => pickBox(`sw-${id}-${k}`, label, L, S[k], (v) => { S[k] = v; t.fb.clear(); draw(); });
  const go = () => {
    const v = walkLevel(S);
    log = [{ s: S.slice(), v }, ...log].slice(0, 6);
    list.replaceChildren(...log.map((r) => h('li', {}, h('b', {}, String(r.v)), h('span', {}, `${WALK.place[r.s[0]]}, ${WALK.time[r.s[1]]}. ${WALK.band[r.s[2]]}. ${WALK.open[r.s[3]]}.`))));
    t.check();
    log = t.n() ? log : log.slice(0, 6);
  };
  draw();
  root.append(t.ask, pic, h('div', { class: 'kit' }, box(0, 'Where is the micro:bit?', WALK.place), box(1, 'When?', WALK.time), box(2, 'The band', WALK.band), box(3, 'The hall', WALK.open)), h('p', { class: 'row' }, btn('Take a reading', go, 'go'), t.hint), t.fb, list);
};

/* ---------- One evening of readings: leave out what is no measurement. ---------- */
const EVENING = [['8:00', 41], ['8:05', 88], ['8:10', 92], ['8:15', 0], ['8:20', 95], ['8:25', 90], ['8:30', 255], ['8:35', 89], ['8:40', 93], ['8:45', 131], ['8:50', 90], ['8:55', 38]];
USE.tidy = (root, d, done) => {
  const out = new Set();
  const chart = h('div', { class: 'tidy', role: 'group', 'aria-label': 'Twelve readings. Press one to leave it out.' });
  const avg = h('p', { class: 'mark', role: 'status' });
  const is = (...L) => out.size === L.length && L.every((i) => out.has(i));
  const t = tasks(root, [
    { q: 'Leave out every reading that **does not measure the sound** in the flat. Keep the others.', ok: () => is(3, 6), hint: 'Read the notes. With a flat battery, or when it falls, the meter does not measure the sound in the flat. A loud drum is a real sound.', why: 'The 0 and the 255 were not sounds in the flat, so you can leave them out. The 131 was a real sound, so it stays. **A reading is not wrong only because it looks strange.**' },
    { q: 'How loud is it in the flat **without** the band? Keep only the readings that can tell you.', ok: () => is(1, 2, 3, 4, 5, 6, 7, 8, 9, 10), hint: 'The band played from 8:05 to 8:50. Which readings lie outside that time?', why: 'Two readings are left, and their average is 39.5. With the band, the average is 96. Two readings are not many, so it would be better to start measuring earlier next time.' },
  ], done, d.end);
  const draw = () => {
    chart.replaceChildren(...EVENING.map(([c, v], i) => h('button', { type: 'button', 'aria-pressed': String(!out.has(i)), 'aria-label': `${c}: ${v}, ${out.has(i) ? 'left out' : 'kept'}`, onclick: () => { out[out.has(i) ? 'delete' : 'add'](i); t.fb.clear(); draw(); chart.children[i].focus({ preventScroll: true }); } }, h('b', {}, String(v)), h('i', { style: `height:${Math.max(2, v / 255 * 130)}px` }), h('small', {}, c))));
    const L = EVENING.filter((_, i) => !out.has(i)).map((x) => x[1]);
    avg.textContent = L.length ? `Kept: ${L.length} of 12. Average: ${+(L.reduce((a, b) => a + b, 0) / L.length).toFixed(1)}.` : 'You have left out all the readings. Put some back.';
  };
  draw();
  root.append(t.ask, chart, avg, h('p', { class: 'row' }, btn('Check my readings', () => t.check(), 'go'), t.hint, btn('Keep all of them again', () => { out.clear(); t.fb.clear(); draw(); }, 'quiet')), t.fb);
};

/* ---------- Mix the light for a scene with three numbers. ---------- */
USE.moonlight = (root, d, done, id) => {
  const v = [255, 255, 255];
  let moon = [60, 90, 180];
  const c = h('canvas', { width: 800, height: 340, role: 'img', 'aria-label': 'A stage with a wooden boat, two actors and a painted moon, in the light that you mix' });
  const g = c.getContext('2d');
  const outs = v.map(() => h('output', {}));
  const words = h('p', { class: 'mark', role: 'status' });
  const lit = (r, gg, b) => `rgb(${Math.round(r * v[0] / 255)},${Math.round(gg * v[1] / 255)},${Math.round(b * v[2] / 255)})`;
  const draw = () => {
    g.fillStyle = lit(150, 160, 175); g.fillRect(0, 0, 800, 340);
    g.fillStyle = lit(255, 250, 225); g.beginPath(); g.arc(620, 78, 44, 0, 7); g.fill();
    g.fillStyle = lit(95, 125, 105); g.beginPath(); g.moveTo(0, 210); g.quadraticCurveTo(160, 110, 330, 205); g.quadraticCurveTo(520, 140, 800, 215); g.lineTo(800, 270); g.lineTo(0, 270); g.fill();
    g.fillStyle = lit(170, 125, 80); g.fillRect(0, 262, 800, 78);
    g.strokeStyle = lit(110, 75, 45); g.lineWidth = 3;
    for (let x = -60; x < 860; x += 80) { g.beginPath(); g.moveTo(x + 40, 262); g.lineTo(x, 340); g.stroke(); }
    g.fillStyle = lit(190, 80, 50); g.beginPath(); g.moveTo(230, 226); g.lineTo(520, 226); g.lineTo(480, 290); g.lineTo(272, 290); g.fill();
    for (const [x, col] of [[320, [240, 200, 70]], [420, [230, 235, 240]]]) {
      g.fillStyle = lit(...col); g.beginPath(); g.roundRect(x - 22, 158, 44, 72, 14); g.fill();
      g.fillStyle = lit(205, 155, 115); g.beginPath(); g.arc(x, 134, 22, 0, 7); g.fill();
      g.fillStyle = lit(45, 35, 40); g.beginPath(); g.arc(x, 129, 23, Math.PI, 0); g.fill();
    }
    outs.forEach((o, k) => { o.textContent = v[k]; });
    words.textContent = `Red ${v[0]}, green ${v[1]}, blue ${v[2]}.`;
  };
  const isMoon = () => v[2] >= 120 && v[2] > v[1] + 15 && v[1] >= v[0] && v[0] <= 110;
  const t = tasks(root, [
    { q: 'All three lamps are on full, so the stage is bright white. Change it to **moonlight**: darker, and more blue than red.', ok: () => { if (!isMoon()) return false; moon = v.slice(); return true; }, hint: 'Moonlight on a stage is mostly blue, with some green, and very little red. Keep blue above 120, and red below 110.', why: 'Real moonlight is not blue. But many shows and films use dim blue light for night scenes, so people understand it.' },
    { q: 'A cloud passes. Make it **half as bright**, without changing the colour.', ok: () => v.every((x, k) => Math.abs(x - moon[k] / 2) <= 8), hint: () => '', why: 'Each number is half of what it was. If you take the same amount away from all three, the colour changes.' },
    { q: 'Now the sun comes up behind the boat. Make the light **yellow or orange**. There is no yellow lamp.', ok: () => v[0] >= 200 && v[1] >= 90 && v[1] <= v[0] && v[2] <= 90, hint: 'Yellow is red light and green light together. For orange, use less green. Blue stays low.', why: 'Red light and green light together look yellow. Screens mix light in this way too. Paint mixes differently.' },
  ], done, d.end);
  const check = () => { if (t.n() === 1 && !v.every((x, k) => Math.abs(x - moon[k] / 2) <= 8)) return t.fb.hmm(`Your moon was ${moon.join(', ')}. Halve each of the three numbers. About right is good enough.`); return t.check(); };
  const bars = ['Red', 'Green', 'Blue'].map((n, k) => h('label', { for: `mn-${id}-${k}` }, h('b', {}, n + ' '), outs[k], h('input', { type: 'range', min: 0, max: 255, value: v[k], id: `mn-${id}-${k}`, oninput: (e) => { v[k] = +e.target.value; t.fb.clear(); draw(); } })));
  draw();
  root.append(t.ask, h('div', { class: 'stage pxl hall' }, c), h('div', { class: 'desk' }, ...bars), words, h('p', { class: 'row' }, btn('Show it to Inez', check, 'go'), btn('Give me a hint', () => (t.n() === 1 ? check() : t.hint.click()), 'quiet')), t.fb);
};

/* ---------- Eight switches make one number. d: { goals: [{ q, want, hint, why }], end } ---------- */
USE.eight = (root, d, done) => {
  const W8 = [128, 64, 32, 16, 8, 4, 2, 1];
  const on = W8.map(() => false);
  const sum = () => W8.reduce((a, w, i) => a + (on[i] ? w : 0), 0);
  const row = h('div', { class: 'eight', role: 'group', 'aria-label': 'Eight switches' });
  const lamp = h('div', { class: 'eightlamp', 'aria-hidden': 'true' });
  const read = h('p', { class: 'mark', role: 'status' });
  const t = tasks(root, d.goals.map((x) => ({ ...x, ok: () => sum() === x.want })), done, d.end);
  const draw = () => {
    row.replaceChildren(...W8.map((w, i) => h('button', { type: 'button', role: 'switch', 'aria-checked': String(on[i]), 'aria-label': `Switch worth ${w}`, onclick: () => { on[i] = !on[i]; t.fb.clear(); draw(); row.children[i].focus({ preventScroll: true }); } }, h('small', {}, String(w)), h('i', {}), h('b', {}, on[i] ? '1' : '0'))));
    lamp.style.setProperty('--on', sum() / 255);
    read.textContent = `${on.map(Number).join('')} is ${sum()}`;
  };
  draw();
  root.append(t.ask, h('div', { class: 'eightbox' }, row, lamp), read, h('p', { class: 'row' }, btn('Check the switches', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- 300 hungry people, 15 minutes. One oven tray holds 60, and a new tray is ready every 5 minutes. ---------- */
const serve = (counters, ready) => {
  let stock = 60 * ready;
  let served = 0;
  let idle = 0;
  const line = [];
  for (let m = 1; m <= 15; m++) {
    const n = Math.min(counters * 10, stock, 300 - served);
    if (n < counters * 10 && served + n < 300) idle++;
    stock -= n;
    served += n;
    if (m % 5 === 0) stock += 60;
    line.push(served);
  }
  return { served, idle, line, left: stock };
};
USE.interval = (root, d, done, id) => {
  const S = [1, 1];
  let r = null;
  const out = h('div', { role: 'status' });
  const fig = h('div', { class: 'fig' });
  const t = tasks(root, [
    { q: 'Jun Kai\'s first plan has **one** counter, and **one** tray that is ready when the bell rings. Test it.', ok: () => r && S[0] === 1 && S[1] === 1, hint: 'Leave both at 1, and press "Ring the bell".', why: 'Half of the people get nothing. At first there were enough puffs, but one **counter** could not serve everybody in time.' },
    { q: 'Now try **three** counters, and do not change anything else.', ok: () => r && S[0] === 3 && S[1] === 1, hint: 'Three counters, one tray ready.', why: 'There are three times as many counters, but only 30 more people get a puff. Now the counters have to wait for the **oven**.' },
    { q: 'Serve **all 300** in 15 minutes, with as few counters and as few trays as you can.', ok: () => r && r.served === 300 && S[0] === 2 && S[1] === 3, hint: () => '', why: 'Two counters and three trays are enough. If you change only one of them, the other one still slows everything down.' },
  ], done, d.end);
  const draw = () => {
    fig.innerHTML = `<svg viewBox="0 0 640 220" role="img" aria-label="People served, minute by minute. After 15 minutes: ${r ? r.served : 0} of 300."><path d="M50 20H620" stroke="var(--line)" stroke-dasharray="6 6"/><text x="56" y="16" font-size="15">300 people</text><path d="M50 190H620" stroke="var(--line)" stroke-width="2"/>${r ? r.line.map((v, i) => `<rect x="${56 + i * 37.6}" y="${190 - v / 300 * 170}" width="28" height="${v / 300 * 170}" rx="3" fill="${v === 300 ? '#2f8f5b' : '#c2572b'}"/>`).join('') : ''}<text x="56" y="212" font-size="15">Minute 1</text><text x="612" y="212" font-size="15" text-anchor="end">Minute 15</text></svg>`;
  };
  const go = () => {
    r = serve(...S);
    draw();
    out.replaceChildren(meterRow([['Served', `${r.served} of 300`], ['Minutes in which a counter had to wait for puffs', r.idle], ['Puffs left over', r.left]]));
    if (t.n() === 2 && !(S[0] === 2 && S[1] === 3)) return t.fb.hmm(r.served === 300 ? 'Everybody gets a puff. Could you do it with fewer counters or trays?' : r.idle ? 'The counters are waiting for puffs. What would help?' : 'There are enough puffs, but the counters are too slow. What would help?');
    return t.check();
  };
  const box = (k, label, L, from) => pickBox(`iv-${id}-${k}`, label, L, S[k] - from, (v) => { S[k] = v + from; r = null; t.fb.clear(); draw(); out.replaceChildren(); });
  draw();
  root.append(t.ask, h('div', { class: 'kit' }, box(0, 'Counters', ['1', '2', '3', '4'], 1), box(1, 'Trays ready when the bell rings', ['0', '1', '2', '3', '4'], 0)), h('p', { class: 'row' }, btn('Ring the bell', go, 'go'), btn('Give me a hint', () => (t.n() === 2 ? t.fb.hmm('One counter serves 10 people a minute. How many do you need for 300 people in 15 minutes? Then count the puffs: trays come out at minutes 5 and 10 in time.') : t.hint.click()), 'quiet')), fig, out, t.fb);
};

/* ---------- A spotlight that learned from photos of Inez. What all the photos share is what it looks for. ---------- */
const FJ = { r: ['red jacket', '#d8392b'], g: ['green shirt', '#2f8f5b'], w: ['white shirt', '#f3efe4'] };
const FP = { L: 'left', M: 'middle', R: 'right' };
// jacket, place, hair in a bun?, tall?
const FPHOTO = ['rM11', 'rM11', 'rM11', 'rM11', 'wL11', 'gR11', 'wM11', 'gL11'];
const FTEST = [
  [['Inez', 'rM11'], ['Dewi', 'wL10'], ['Ravi', 'gR01']], [['Inez', 'wL11'], ['Dewi', 'rM10'], ['Ravi', 'gR01']], [['Inez', 'gR11'], ['Dewi', 'rM10'], ['Ravi', 'wL01']],
  [['Inez', 'wM11'], ['Dewi', 'rL10'], ['Ravi', 'gR01']], [['Inez', 'gL11'], ['Dewi', 'wR10'], ['Ravi', 'rM01']],
];
const followScore = (on, f) => [...f].reduce((a, c, k) => a + on.filter((i) => FPHOTO[i][k] === c).length / on.length, 0);
const followPick = (on, T) => T.map(([n, f]) => [followScore(on, f), n]).sort((a, b) => b[0] - a[0])[0][1];
const dancer = (f, x, s = 1) => `<g transform="translate(${x} ${f[3] === '1' ? 0 : 14}) scale(${s})">${f[2] === '1' ? '<circle cy="-62" r="9" fill="#2a1c1a"/>' : ''}<circle cy="-42" r="15" fill="#d9a577"/><path d="M-16-44a16 16 0 0 1 32 0z" fill="#2a1c1a"/><rect x="-15" y="-26" width="30" height="36" rx="8" fill="${FJ[f[0]][1]}" stroke="#14233b" stroke-width="1.5"/><path d="M-7 10v${f[3] === '1' ? 34 : 20}M7 10v${f[3] === '1' ? 34 : 20}" stroke="#1b2a55" stroke-width="8" stroke-linecap="round"/></g>`;
USE.follow = (root, d, done, id) => {
  const on = new Set([0, 1, 2, 3]);
  let res = null;
  const show = h('div', { class: 'follows', role: 'status' });
  const shares = h('p', { class: 'mark' });
  const L = () => [...on].sort((a, b) => a - b);
  const good = () => (res ? res.filter((n) => n === 'Inez').length : 0);
  const t = tasks(root, [
    { q: 'Teach the spotlight with the four photos from the **first rehearsal**. Then test it on five moments of the dance.', ok: () => res && L().join() === '0,1,2,3', hint: 'Do not change the photos yet. Press "Teach it, and dance".', why: 'It should follow Inez, but it follows a dancer with a **red jacket in the middle**. In all four photos, Inez wore a red jacket and stood in the middle. The program learned that too.' },
    { q: 'Choose **four** photos that teach it better, so that it follows Inez in all **5** moments.', ok: () => res && on.size === 4 && good() === 5, hint: 'Choose photos in which Inez wears different clothes and stands in different places. Then only her own features stay the same.', why: 'In these photos, the jacket and the place are different each time. So the program uses what stays the same: her bun and her height. You changed the examples, and not the program.' },
  ], done, d.end);
  const draw = () => {
    const S = L();
    const same = S.length ? [['jacket or shirt', 0], ['place', 1], ['hair', 2], ['height', 3]].filter(([, k]) => S.every((i) => FPHOTO[i][k] === FPHOTO[S[0]][k])).map((x) => x[0]) : [];
    shares.textContent = `Photos chosen: ${S.length}. The same in all of them: ${same.join(', ') || 'nothing'}.`;
    show.replaceChildren(...FTEST.map((T, i) => {
      const n = res && res[i];
      const order = 'LMR';
      const lit = n ? T.find((x) => x[0] === n)[1][1] : '';
      const el = h('figure', { class: n ? (n === 'Inez' ? 'yes' : 'no') : '' });
      el.innerHTML = `<svg viewBox="0 0 240 130" role="img" aria-label="${T.map(([a, f]) => `${a}, ${FJ[f[0]][0]}, ${FP[f[1]]}`).join('; ')}"><rect width="240" height="130" fill="#1a1420"/><rect y="104" width="240" height="26" fill="#6b4425"/>${lit ? `<path d="M${40 + order.indexOf(lit) * 80} -30L${2 + order.indexOf(lit) * 80} 118h76z" fill="#ffe9a8" opacity=".5"/>` : ''}${T.map(([, f]) => `<g transform="translate(0 76) ">${dancer(f, 40 + order.indexOf(f[1]) * 80, 0.8)}</g>`).join('')}</svg><figcaption>${n ? `${n === 'Inez' ? '✓' : '✕'} It follows ${n}` : `Moment ${i + 1}`}</figcaption>`;
      return el;
    }));
  };
  const go = () => {
    if (on.size < 2) return t.fb.hmm('Give it at least two photos.');
    res = FTEST.map((T) => followPick(L(), T));
    draw();
    if (t.n() === 1 && on.size !== 4) return t.fb.hmm(`You chose ${on.size} photos. Use exactly four.`);
    return t.check();
  };
  draw();
  root.append(t.ask, h('div', { class: 'photos' }, ...FPHOTO.map((f, i) => h('label', {}, h('input', { type: 'checkbox', id: `fo-${id}-${i}`, checked: on.has(i), onchange: (e) => { on[e.target.checked ? 'add' : 'delete'](i); res = null; t.fb.clear(); draw(); } }), h('span', { html: `<svg viewBox="0 0 120 96" aria-hidden="true"><rect width="120" height="96" fill="#efe3cd"/><g transform="translate(0 66)">${dancer(f, { L: 24, M: 60, R: 96 }[f[1]], 0.62)}</g></svg>` }), h('small', {}, `${i < 4 ? 'First rehearsal' : 'Later'}: ${FJ[f[0]][0]}, ${FP[f[1]]}`)))), shares, h('p', { class: 'row' }, btn('Teach it, and dance', go, 'go'), t.hint), t.fb, show);
};
