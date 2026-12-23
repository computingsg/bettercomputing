// Interactives for the second story of G0, "Anything But the Stage". Loaded after js/g0-story.js.

/* ---------- The first page: a lighting desk with three lamps. ---------- */
function deskToy(likes) {
  const v = [255, 60, 0];
  const c = h('canvas', { width: 800, height: 300, role: 'img', 'aria-label': 'A dark stage with three dancers and three lamps: red, green and blue' });
  const g = c.getContext('2d');
  const RGB = ['Red', 'Green', 'Blue'];
  const outs = RGB.map(() => h('output', {}));
  const draw = () => {
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#0d0a0c'; g.fillRect(0, 0, 800, 300);
    g.globalCompositeOperation = 'lighter';
    [280, 520, 400].forEach((x, k) => {
      const paint = (a) => `rgba(${k === 0 ? v[0] : 0},${k === 1 ? v[1] : 0},${k === 2 ? v[2] : 0},${a})`;
      const beam = g.createLinearGradient(0, 0, 0, 260);
      beam.addColorStop(0, paint(0.5)); beam.addColorStop(1, paint(0.12));
      g.fillStyle = beam;
      g.beginPath(); g.moveTo(x - 8, 0); g.lineTo(x + 8, 0); g.lineTo(x + 190, 250); g.lineTo(x - 190, 250); g.fill();
      g.fillStyle = paint(1);
      g.beginPath(); g.ellipse(x, 250, 200, 38, 0, 0, 7); g.fill();
    });
    g.globalCompositeOperation = 'source-over';
    g.fillStyle = '#0d0a0c'; g.strokeStyle = '#0d0a0c'; g.lineCap = 'round'; g.lineWidth = 13;
    for (const [x, lift] of [[330, 26], [400, -30], [470, 26]]) {
      g.beginPath(); g.arc(x, 128, 13, 0, 7); g.fill();
      g.beginPath(); g.moveTo(x, 150); g.lineTo(x, 196); g.lineTo(x - 17, 250); g.moveTo(x, 196); g.lineTo(x + 17, 250); g.moveTo(x - 32, 156 + lift); g.lineTo(x, 156); g.lineTo(x + 32, 156 + lift); g.stroke();
    }
    outs.forEach((o, k) => { o.textContent = v[k]; });
  };
  const bars = RGB.map((n, k) => h('input', { type: 'range', min: 0, max: 255, value: v[k], id: 'desk-' + k, oninput: (e) => { v[k] = +e.target.value; draw(); } }));
  draw();
  return band('sg-likes', h('h2', {}, 'Light the stage'), para('You are at the lighting desk. Three lamps, and three numbers from 0 to 255. Can you make white? And yellow?'),
    h('div', { class: 'stage pxl hall' }, c), h('div', { class: 'desk' }, ...bars.map((b, k) => h('label', { for: b.id }, h('b', {}, RGB[k] + ' '), outs[k], b))), ...likes);
}

/* ---------- Find the part that adds a hum. d: { parts: [[name, what it does]], goals: [{ q, bad, max, hint, why }], end } ---------- */
USE.humline = (root, d, done) => {
  let heard = {};
  let pick = -1;
  let n = 0;
  const now = () => d.goals[t.n()];
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => pick === g.bad })), done, d.end);
  const wave = (bad) => {
    const y = (x) => 20 + 9 * Math.sin(x / 7) + (bad ? 7 * Math.sin(x * 1.3) : 0);
    return `<svg viewBox="0 0 120 40" aria-hidden="true"><path d="M0 ${y(0).toFixed(1)}${Array.from({ length: 60 }, (_, i) => `L${i * 2} ${y(i * 2).toFixed(1)}`).join('')}" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`;
  };
  const list = h('ol', { class: 'humline' });
  const count = h('p', { class: 'small', role: 'status' });
  const again = btn('Forget what I heard, and start again', () => { heard = {}; n = 0; t.fb.clear(); draw(); }, 'quiet');
  const listen = (k) => { if (heard[k] === undefined) { heard[k] = k >= now().bad; n++; } t.fb.clear(); draw(); list.children[k].querySelector('button').focus({ preventScroll: true }); };
  const blame = (k) => {
    const g = now();
    pick = k;
    if (k === g.bad && !(heard[k] === true && (k === 0 || heard[k - 1] === false))) return t.fb.hmm('How do you know? Listen in two places: just **before** this part, where it should be clean, and just **after** it, where it should hum.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'));
    if (k === g.bad && g.max && n > g.max) return t.fb.hmm(`That is the part, but you listened ${n} times. Start again, and try it with ${g.max}. Where should the first listen be?`);
    if (k !== g.bad) return t.fb.hmm(heard[k] === false ? 'After this part, the sound is still clean. So this one does not add the hum.' : heard[k - 1] ? 'The hum is already there **before** this part. It only passes it on.'.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>') : 'What did you hear just before this part, and just after it?');
    if (t.check()) { heard = {}; n = 0; draw(); }
    return null;
  };
  const draw = () => {
    const over = t.n() >= d.goals.length;
    count.textContent = over ? '' : `Listens so far: ${n}${now().max ? ` of ${now().max}` : ''}.`;
    list.replaceChildren(...d.parts.map(([name, job], k) => h('li', { class: heard[k] === undefined ? '' : heard[k] ? 'hums' : 'clean' },
      h('div', {}, h('b', {}, name), h('small', {}, job)),
      h('button', { type: 'button', class: 'ear', disabled: over, onclick: () => listen(k) }, heard[k] === undefined ? 'Listen after it' : h('span', { html: wave(heard[k]) + `<em>${heard[k] ? 'Hum' : 'Clean'}</em>` })),
      h('button', { type: 'button', class: 'quiet', disabled: over, 'aria-label': `The ${name.toLowerCase()} adds the hum`, onclick: () => blame(k) }, 'It is this one'))));
  };
  draw();
  root.append(t.ask, count, list, h('p', { class: 'row' }, t.hint, again), t.fb);
};

/* ---------- Twelve dancers in a ring, and one sentence. ---------- */
const DANCE = [
  ['Which way?', ['Step to the right', 'Step towards the windows']],
  ['How far?', ['a bit', 'two tiles']],
  ['When?', ['when you are ready', 'on count 1']],
];
USE.dance12 = (root, d, done, id) => {
  const S = [0, 0, 0];
  let ran = '';
  let raf = 0;
  const r = seeded(23);
  const P = Array.from({ length: 12 }, (_, i) => ({ x: 235 + (i % 4) * 56, y: 92 + Math.floor(i / 4) * 62, look: ((i * 5) % 8) * 45, some: 0.35 + r() * 1.7, late: r() * 1.3 }));
  const c = h('canvas', { width: 640, height: 320, role: 'img', 'aria-label': 'Twelve dancers seen from above. The mirrors are on the left, and the windows are on the right.' });
  const g = c.getContext('2d');
  const info = h('div', { role: 'status' });
  const goes = (p) => { const a = S[0] ? 0 : (p.look + 90) * Math.PI / 180; const m = 38 * (S[1] ? 2 : p.some); return [Math.cos(a) * m, Math.sin(a) * m]; };
  const draw = (time) => {
    g.fillStyle = '#e9d3b0'; g.fillRect(0, 0, 640, 320);
    g.strokeStyle = '#d4b98f'; g.lineWidth = 1;
    for (let x = 32; x < 640; x += 38) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 320); g.stroke(); }
    for (let y = 6; y < 320; y += 38) { g.beginPath(); g.moveTo(0, y); g.lineTo(640, y); g.stroke(); }
    g.fillStyle = '#8fb4c9'; g.fillRect(0, 0, 14, 320);
    g.fillStyle = '#ffd86b'; g.fillRect(626, 0, 14, 320);
    g.fillStyle = '#3a2417'; g.font = '700 16px Figtree, sans-serif'; g.fillText('Mirrors', 24, 24); g.textAlign = 'right'; g.fillText('Windows', 616, 24); g.textAlign = 'left';
    P.forEach((p, i) => {
      const k = Math.max(0, Math.min(1, time - (S[2] ? 0 : p.late)));
      const [dx, dy] = goes(p);
      const [x, y] = [p.x + dx * k, p.y + dy * k];
      if (k > 0) { g.strokeStyle = '#9c2443'; g.lineWidth = 3; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(x, y); g.stroke(); }
      const a = p.look * Math.PI / 180;
      g.fillStyle = '#7b1b35'; g.beginPath(); g.arc(x + Math.cos(a) * 15, y + Math.sin(a) * 15, 5, 0, 7); g.fill();
      g.fillStyle = i % 2 ? '#1f7a72' : '#c2572b'; g.beginPath(); g.arc(x, y, 14, 0, 7); g.fill();
    });
  };
  const say_ = () => {
    const W = P.map(goes);
    const ways = new Set(W.map(([x, y]) => Math.round(Math.atan2(y, x) * 4 / Math.PI))).size;
    const far = new Set(W.map(([x, y]) => Math.round(Math.hypot(x, y)))).size;
    info.replaceChildren(meterRow([['Different directions', ways], ['Different distances', far], ['Different moments', S[2] ? 1 : 12]]));
  };
  const t = tasks(root, [
    { q: 'Keep the words that Inez used: "Step to the right, a bit, when you are ready." Press the button, and watch.', ok: () => ran === '000', hint: 'Set all three back to the first choice, and press the button.', why: 'Everybody followed the instruction, but they understood it differently. "Right", "a bit" and "when you are ready" can mean different things to different people.' },
    { q: 'Now all twelve should move in the **same direction**. Change **only one** of the three.', ok: () => ran === '100', hint: 'Two people who face each other have their right hands on different sides. Which words mean the same for everybody in the room?', why: 'The windows are in the same place for everybody. But the dancers still move by different distances, and at different times.' },
    { q: 'Now make all three parts exact, so that all twelve move **together**.', ok: () => ran === '111', hint: 'Look at the numbers under the picture. Every one of them should be 1.', why: 'Now everybody knows the direction, the distance and the time, so they all do the same.' },
  ], done, d.end);
  const go = () => {
    cancelAnimationFrame(raf);
    say_();
    ran = S.join('');
    const end = () => { if (!t.check(true) && t.n() < 3) t.fb.hmm(t.n() === 1 && ran !== '000' ? 'Look at "Different directions". It should be 1, and you may change only one of the three.' : t.n() === 2 ? 'They do not move together yet. Which number below the picture is larger than 1?' : 'This task needs the words as Inez said them.'); };
    if (still()) { draw(3); return end(); }
    const t0 = performance.now();
    const step = (now) => { if (!c.isConnected) return; const s = (now - t0) / 700; draw(s); if (s < 2.5) raf = requestAnimationFrame(step); else end(); };
    raf = requestAnimationFrame(step);
    return null;
  };
  draw(0);
  root.append(t.ask, h('div', { class: 'stage pxl' }, c), h('div', { class: 'mix' }, ...DANCE.map(([l, L], k) => pickBox(`dn-${id}-${k}`, l, L, 0, (v) => { S[k] = v; cancelAnimationFrame(raf); t.fb.clear(); info.replaceChildren(); draw(0); }))), h('p', { class: 'row' }, btn('Five, six, seven, eight!', go, 'go'), t.hint), info, t.fb);
};

/* ---------- Signal lamps, seen by two people, and then with a broken lamp. ---------- */
const CUES = ['Nothing yet', 'Get ready', 'Go'];
USE.cuecode = (root, d, done) => {
  let his = false;
  let seen = false;
  let same = null;
  const code = [[0, 0], [0, 1], [0, 1]];
  let tested = false;
  const eq = (a, b) => a[0] === b[0] && a[1] === b[1];
  const clash = () => [[0, 1], [0, 2], [1, 2]].find(([a, b]) => eq(code[a], code[b]));
  const dead = (m, k) => code[m].map((x, i) => (i === k ? 0 : x));
  const danger = () => { for (const m of [0, 1]) for (const k of [0, 1]) if (!eq(code[m], code[2]) && eq(dead(m, k), code[2])) return [m, k]; return null; };
  const box = h('div', { class: 'cuebox' });
  const acts = h('p', { class: 'row' });
  const out = h('div', { role: 'status' });
  const t = tasks(root, [
    { q: 'This is the old box, with one colour for each message. Look at it as **Jun Kai** sees it. Which two messages look the same to him?', ok: () => seen && same === 2, hint: 'Press "See it as Jun Kai does", and compare the three boxes.', why: '"Get ready" and "go" both look dull yellow to him. So he cannot tell if he should wait or walk on.' },
    { q: 'Mr Tay puts in **two white lamps**. Tap the lamps to choose a pattern for each message, so that no two messages look the same.', ok: () => tested && !clash(), hint: 'You have four patterns: both off, only the left, only the right, and both on.', why: 'Now each message has its own **pattern**, so nobody has to see the colours.' },
    { q: 'A lamp can break during the show. Then somebody might read "go" when Kaya means something else. Choose the patterns so that one broken lamp can **never** turn another message into "go".', ok: () => tested && !clash() && !danger(), hint: 'A broken lamp is always **off**. Which pattern can you see only when both lamps work?', why: 'If a lamp breaks now, somebody may wait too long, but nobody walks on too early. Engineers call this **fail-safe**: when something breaks, people are still safe.' },
  ], done, d.end);
  const lamp = (cls, on, m, k) => (m === undefined ? h('i', { class: 'siglamp ' + cls }) : h('button', { type: 'button', class: 'siglamp white' + (on ? ' on' : ''), 'aria-pressed': String(!!on), 'aria-label': `${CUES[m]}: ${k ? 'right' : 'left'} lamp`, disabled: t.n() > 2, onclick: () => { code[m][k] = on ? 0 : 1; tested = false; t.fb.clear(); out.replaceChildren(); draw(); box.children[m].querySelectorAll('button')[k].focus({ preventScroll: true }); } }));
  const word = (x) => (x[0] && x[1] ? 'both on' : x[0] ? 'only left' : x[1] ? 'only right' : 'both off');
  const test = () => {
    tested = true;
    const G = code[2];
    out.replaceChildren(t.n() === 2 ? h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...['Message', 'Both lamps work', 'Left is broken', 'Right is broken'].map((x) => h('th', { scope: 'col' }, x)))),
      h('tbody', {}, ...CUES.map((n, m) => h('tr', {}, h('th', { scope: 'row' }, n), ...[code[m], dead(m, 0), dead(m, 1)].map((x) => h('td', {}, word(x), m < 2 && eq(x, G) ? h('strong', {}, ' looks like "go"!') : '')))))) : '');
    const c = clash();
    if (c) return t.fb.hmm(`"${CUES[c[0]]}" and "${CUES[c[1]]}" have the same pattern. How should Jun Kai tell them apart?`);
    const x = danger();
    if (t.n() === 2 && x) return t.fb.hmm(`Kaya signals "${CUES[x[0]].toLowerCase()}", and the ${x[1] ? 'right' : 'left'} lamp is broken. Jun Kai sees "${word(code[2])}", which means "go". He walks into the middle of a scene.`);
    t.check();
    draw();
    return null;
  };
  const draw = () => {
    const old = t.n() === 0;
    box.replaceChildren(...CUES.map((n, m) => h('div', {}, h('div', { class: 'cuecase' }, ...(old ? [lamp(m === 1 ? (his ? 'h1' : 'red') : ''), lamp(m === 2 ? (his ? 'h2' : 'green') : '')].slice(m === 1 ? 0 : m === 2 ? 1 : 0, m === 1 ? 1 : m === 2 ? 2 : 1) : [0, 1].map((k) => lamp('white', code[m][k], m, k)))), h('b', {}, n))));
    acts.replaceChildren(...(old ? [btn(his ? 'See it as Kaya does' : 'See it as Jun Kai does', () => { his = !his; seen = true; draw(); }, 'chip'), ...[['Nothing yet and get ready', 0], ['Nothing yet and go', 1], ['Get ready and go', 2]].map(([x, k]) => btn(x, () => { same = k; if (!seen) return t.fb.hmm('First, look at the boxes as Jun Kai sees them.'); t.check(); draw(); return null; }, 'quiet'))] : [btn(t.n() === 2 ? 'Break the lamps, and test' : 'Test the box', test, 'go')]), t.hint);
  };
  draw();
  root.append(t.ask, box, acts, out, t.fb);
};

/* ---------- Seven photos, sorted into piles by how close their numbers are. [who, x, y, look] ---------- */
const FACES = [['Inez', 20, 30, ''], ['Inez', 28, 36, 'dim'], ['Inez', 46, 50, 'paint'], ['Iris', 38, 44, ''], ['Iris', 44, 38, 'dim'], ['Zul', 80, 75, ''], ['Zul', 88, 70, 'dim']];
const facePiles = (near) => {
  const pile = FACES.map((_, i) => i);
  for (let again = true; again;) {
    again = false;
    for (let a = 0; a < 7; a++) for (let b = 0; b < a; b++) if (pile[a] !== pile[b] && Math.hypot(FACES[a][1] - FACES[b][1], FACES[a][2] - FACES[b][2]) <= near) { const [x, y] = [Math.max(pile[a], pile[b]), Math.min(pile[a], pile[b])]; pile.forEach((p, i) => { if (p === x) pile[i] = y; }); again = true; }
  }
  return [...new Set(pile)].map((p) => FACES.map((_, i) => i).filter((i) => pile[i] === p));
};
const facePic = ([who, , , look], i) => {
  const boy = who === 'Zul';
  return h('figure', { class: 'facecard' }, h('span', { html: `<svg viewBox="0 0 80 80" role="img" aria-label="Photo ${i + 1}: ${who}${look === 'paint' ? ' in stage make-up' : look ? ' in dim light' : ''}"><rect width="80" height="80" rx="8" fill="${look === 'dim' ? '#4a5270' : look ? '#7b1b35' : '#ffe2a8'}"/>${boy ? '' : '<circle cx="40" cy="15" r="9" fill="#1d1420"/>'}<path d="M18 42q0-28 22-28t22 28v${boy ? 0 : 6}h-44z" fill="#1d1420"/><circle cx="40" cy="44" r="19" fill="${boy ? '#b9794a' : '#d79a68'}"/><path d="M21 38q19-14 38 0v-6q-19-16-38 0z" fill="#1d1420"/>${look === 'paint' ? '<path d="M26 40h11M43 40h11" stroke="#dfe7f2" stroke-width="7"/><circle cx="28" cy="51" r="5" fill="#e23b4e"/><circle cx="52" cy="51" r="5" fill="#e23b4e"/>' : ''}<circle cx="32" cy="43" r="2.6" fill="#1d1420"/><circle cx="48" cy="43" r="2.6" fill="#1d1420"/><path d="M33 53q7 6 14 0" fill="none" stroke="#6b2a22" stroke-width="2.4" stroke-linecap="round"/>${boy ? '<path d="M20 44a20 20 0 0 1 40 0" fill="none" stroke="#2fa39a" stroke-width="5"/>' : ''}${look === 'dim' ? '<rect width="80" height="80" rx="8" fill="#10183a" opacity=".42"/>' : ''}</svg>` }), h('figcaption', {}, who));
};
USE.facepiles = (root, d, done, id) => {
  let near = 11;
  let ask = false;
  const board = h('div', { class: 'piles' });
  const out = h('p', { class: 'small', role: 'status' });
  const show = h('output', {});
  const piles = () => (ask && near <= 9 ? [[0, 1, 2], [3, 4], [5, 6]] : facePiles(near));
  const who = (p) => new Set(p.map((i) => FACES[i][0]));
  const mixed = () => piles().some((p) => who(p).size > 1);
  const whole = () => piles().some((p) => [0, 1, 2].every((i) => p.includes(i)));
  const asker = h('input', { type: 'checkbox', id: `fp-${id}-ask`, onchange: (e) => { ask = e.target.checked; t.fb.clear(); draw(); } });
  const askRow = h('p', { hidden: true }, h('label', { for: asker.id }, asker, ' Ask a person: "Are these the same person?"'));
  const t = tasks(root, [
    { q: 'All **three** photos of Inez should be in one pile, including the one with stage make-up. Move the slider until they are.', ok: () => whole(), hint: 'Move the slider to the right. Then photos that are further apart still count as the same person.', why: 'All the photos of Inez are together now. But her sister Iris is in the same pile.' },
    { q: 'Now no pile may **mix** two people.', ok: () => !mixed(), hint: 'Move the slider to the left. Then only very similar photos go into the same pile.', why: 'No pile mixes two people now. But the photos of Inez are in three different piles.' },
    { q: 'Can you find a setting where every person has exactly **one** pile, and nobody is mixed in? If there is none, let the album ask a person.', ok: () => piles().length === 3 && !mixed(), hint: 'Tick the box, so that the album may ask. Then move the slider to the left, so that it does not mix people by itself.', why: 'The photo with make-up looks more like Iris than like Inez to the program. No setting can solve this, but somebody who knows them can.' },
  ], done, d.end);
  const draw = () => {
    show.textContent = near;
    askRow.hidden = t.n() < 2;
    const L = piles();
    board.replaceChildren(...L.map((p) => h('div', { class: who(p).size > 1 ? 'mixed' : '' }, ...p.map((i) => facePic(FACES[i], i)), h('b', {}, who(p).size > 1 ? 'Two people in one pile' : `${p.length} ${p.length === 1 ? 'photo' : 'photos'}`))));
    out.textContent = `Piles: ${L.length}. People: 3.`;
  };
  draw();
  root.append(t.ask, h('div', { class: 'faceset' }, h('label', { for: `fp-${id}` }, h('b', {}, 'Same person if the distance is at most '), show, h('input', { type: 'range', min: 5, max: 30, value: near, id: `fp-${id}`, oninput: (e) => { near = +e.target.value; t.fb.clear(); draw(); } })), h('span', { class: 'ends' }, 'Left is strict. Right is generous.')), askRow, board, out, h('p', { class: 'row' }, btn('Check the piles', () => { t.check(); draw(); }, 'go'), t.hint), t.fb);
};
