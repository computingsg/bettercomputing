// Interactives for the Story edition of G0, "Players Online: 2". Loaded after js/saga.js and js/g0-judge.js.

const seeded = (s) => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const pickBox = (id, label, L, now, set) => h('label', { for: id }, h('b', {}, label), h('select', { id, onchange: (e) => set(+e.target.value) }, ...L.map((t, i) => h('option', { value: i, selected: i === now }, t))));
const meterRow = (L) => h('dl', { class: 'gauges' }, ...L.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, String(b)))));

/* ---------- Switch off one part of a system, and see what the player sees.
   d: { parts: [[id, name, job, what the screen shows without it]], fine, goals: [{ q, a: id, hint, why }], end } ---------- */
USE.chain = (root, d, done) => {
  let off = null;
  const row = h('div', { class: 'chainrow', role: 'group', 'aria-label': 'The parts, from the player to the makers' });
  const scr = h('div', { class: 'gamescreen', role: 'status' });
  const about = h('p', { class: 'mark' });
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => off === g.a })), done, d.end);
  const draw = () => {
    row.replaceChildren(...d.parts.map((p) => h('button', { type: 'button', class: 'linkpart', 'aria-pressed': String(off === p[0]), onclick: () => { off = off === p[0] ? null : p[0]; t.fb.clear(); draw(); row.querySelectorAll('button')[d.parts.indexOf(p)].focus({ preventScroll: true }); } }, h('b', {}, p[1]), h('span', {}, off === p[0] ? 'Off' : 'On'))));
    const p = d.parts.find((x) => x[0] === off);
    scr.textContent = p ? p[3] : d.fine;
    scr.classList.toggle('sick', !!p);
    about.innerHTML = p ? rich(`**${p[1]}.** ${p[2]}`) : 'Tap a part to switch it off. Tap it again to switch it on.';
  };
  draw();
  root.append(t.ask, row, h('p', { class: 'small' }, 'What the player sees:'), scr, about, h('p', { class: 'row' }, btn('This part is the cause', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- Forty people, a wall with one gap, and up to three rules. ---------- */
const CROWD = ['If there is a wall ahead, walk towards the gap', 'If somebody is very close, take a small step apart', 'If somebody is near you, stop and wait'];
function crowdSim([gap, apart, wait]) {
  const r = seeded(11);
  const P = Array.from({ length: 40 }, () => ({ x: 20 + r() * 250, y: 20 + r() * 260, in: false }));
  const S = { P, t: 0, home: 0, squash: 0 };
  S.step = () => {
    S.t++;
    let close = 0;
    for (const p of P) {
      if (p.in) continue;
      let [tx, ty] = [700, p.y];
      if (gap && p.x < 352) { const lane = Math.abs(p.y - 150) < 22; [tx, ty] = lane ? [420, p.y] : [Math.max(p.x + 20, 338), 150]; }
      let [dx, dy] = [tx - p.x, ty - p.y];
      const n = Math.hypot(dx, dy) || 1;
      dx /= n; dy /= n;
      let [ax, ay] = [0, 0];
      let near = false;
      for (const q of P) {
        if (q === p || q.in) continue;
        const [ex, ey] = [p.x - q.x, p.y - q.y];
        const e = Math.hypot(ex, ey) || 0.01;
        if (e < 8) close++;
        if (e < 30) near = true;
        if (e < 19) { ax += (ex / e) * (19 - e) / 9; ay += (ey / e) * (19 - e) / 9; }
      }
      if (wait && near) continue;
      if (apart) { dx += ax; dy += ay; const m = Math.hypot(dx, dy); if (m > 1.5) { dx *= 1.5 / m; dy *= 1.5 / m; } }
      let x = p.x + dx * 1.4;
      const y = Math.max(8, Math.min(292, p.y + dy * 1.4));
      const open = Math.abs(y - 150) < 34;
      if (!open && p.x <= 352 && x > 352) x = 352;
      if (!open && p.x >= 368 && x < 368) x = 368;
      p.x = Math.max(8, x);
      p.y = p.x > 352 && p.x < 368 ? Math.max(118, Math.min(182, y)) : y;
      if (p.x > 600) { p.in = true; S.home++; }
    }
    if (S.t > 60) S.squash = Math.max(S.squash, close / 2);
  };
  return S;
}
USE.crowd = (root, d, done) => {
  const on = [false, false, false];
  let last = null;
  let raf = 0;
  const c = h('canvas', { width: 640, height: 300, role: 'img', 'aria-label': 'Forty villagers on the left, a wall with a gap in the middle, and a bus stop on the right' });
  const g = c.getContext('2d');
  const out = h('div', { role: 'status' });
  const show = (S) => {
    g.fillStyle = '#141a3f'; g.fillRect(0, 0, 640, 300);
    g.fillStyle = '#20295c'; for (let y = 10; y < 300; y += 28) g.fillRect(0, y, 640, 2);
    g.fillStyle = '#ffc857'; g.fillRect(604, 90, 8, 120); g.fillStyle = '#ffe9b0'; g.fillRect(612, 90, 28, 120);
    g.fillStyle = '#ff5d8f'; g.fillRect(356, 0, 10, 114); g.fillRect(356, 186, 10, 114);
    S.P.forEach((p, i) => { if (p.in) return; g.fillStyle = ['#4be3d0', '#ffc857', '#ff8fb1', '#b9a5ff'][i % 4]; g.beginPath(); g.arc(p.x, p.y, 7, 0, 7); g.fill(); g.fillStyle = '#141a3f'; g.fillRect(p.x + 1, p.y - 3, 4, 2); });
  };
  const t = tasks(root, [
    { q: 'Run the city as you found it, with **no extra rule**. Every villager has one instruction: walk east.', ok: () => last && !on.some(Boolean), hint: 'Leave all three boxes empty and press "Let them walk".', why: 'Only the few who happened to stand opposite the gap arrive. Nobody is broken: all forty follow the rule exactly. The rule says nothing about walls, so the others walk into one for ever.' },
    { q: 'Add **one** rule, so that all 40 reach the bus stop.', ok: () => last && last.home === 40, hint: 'What does the wall have that they do not know about?', why: 'All 40 arrive. Now look at the second number. They walk **through** one another, like ghosts.' },
    { q: 'Players complain that the villagers melt together. Get all 40 there, with no more than **8** squashed pairs at the worst moment.', ok: () => last && last.home === 40 && last.squash <= 8, hint: 'Keep the rule that you have. One of the other two rules changes how close they get.', why: 'Nobody planned this crowd. There is no leader, and no rule about queues. The queue at the gap **comes from** forty people following two small rules.' },
    { q: 'Now try the polite rule: also tell them to **stop and wait** when somebody is near. Predict first: will it be calmer, or worse?', ok: () => last && on[2] && last.home < 40, hint: 'Tick the third box too, and run it.', why: 'Everybody waits for everybody else, so hardly anybody moves. Programmers call this a **deadlock**. It is polite, and it is a bug.' },
  ], done, 'You changed three short sentences and got four different cities.');
  const run = () => {
    cancelAnimationFrame(raf);
    last = null;
    const S = crowdSim(on);
    const tick = () => {
      if (!c.isConnected) return;
      for (let i = 0; i < 4; i++) S.step();
      show(S);
      if (S.t < 1500 && S.home < 40) { raf = requestAnimationFrame(tick); return; }
      last = S;
      out.replaceChildren(meterRow([['Reached the bus stop', `${S.home} of 40`], ['Squashed pairs at the worst moment', S.squash]]));
      t.check();
    };
    t.fb.clear();
    out.replaceChildren();
    tick();
  };
  show(crowdSim(on));
  root.append(t.ask, h('div', { class: 'stage pxl' }, c), h('div', { class: 'ticks' }, h('label', {}, h('input', { type: 'checkbox', checked: true, disabled: true }), ' Walk east, where the bus stop is'), ...CROWD.map((x, i) => h('label', {}, h('input', { type: 'checkbox', onchange: (e) => { on[i] = e.target.checked; last = null; } }), ' ' + x))), h('p', { class: 'row' }, btn('Let them walk', run, 'go'), t.hint), out, t.fb);
};

/* ---------- A hall of lights. Each one works out for itself when to shine. ---------- */
USE.ocean = (root, d, done, id) => {
  const S = { num: 0, n: 0, bps: 0 };
  const [COLS, ROWS] = [32, 14];
  const NUM = [['the same number, 0', () => 0], ['its seat number', (s) => s], ['its row number', (s, r) => r], ['its seat number + its row number', (s, r) => s + r]];
  const N = [2, 3, 4, 6];
  const B = [1, 2, 4, 8];
  const c = h('canvas', { width: 640, height: 300, role: 'img', 'aria-label': 'A dark hall with 448 lights in 14 rows' });
  const g = c.getContext('2d');
  const info = h('div', { role: 'status' });
  let beat = 0;
  const flashes = () => B[S.bps] / N[S.n];
  const draw = () => {
    g.fillStyle = '#0c1030'; g.fillRect(0, 0, 640, 300);
    for (let r = 0; r < ROWS; r++) for (let s = 0; s < COLS; s++) {
      const lit = (NUM[S.num][1](s, r) + beat) % N[S.n] === 0;
      g.fillStyle = lit ? '#ffcf5c' : '#2a3270';
      g.beginPath(); g.arc(18 + s * 19.5, 20 + r * 20, lit ? 7 : 4, 0, 7); g.fill();
    }
  };
  const say = () => info.replaceChildren(meterRow([['Each light flashes', `${+flashes().toFixed(1)} times a second`]]), para(flashes() > 2 ? 'The preview below runs in slow motion, because fast flashing can make some people ill.' : 'The preview runs at the real speed.', 'small'));
  let timer = 0;
  const play = () => {
    clearInterval(timer);
    const every = 1000 / Math.min(B[S.bps], 2 * N[S.n]);
    timer = setInterval(() => { if (!c.isConnected) return clearInterval(timer); beat++; draw(); }, every);
  };
  const set = (k) => (v) => { S[k] = v; t.fb.clear(); say(); draw(); if (timer) play(); };
  const t = tasks(root, [
    { q: 'For the first beat of the song, the whole hall must light up **together**.', ok: () => S.num === 0, hint: 'If all lights should do the same thing at the same time, what must be the same in all of them?', why: 'Every light has the same number, so every light makes the same decision.' },
    { q: 'Now make a **wave** that travels sideways, from seat to seat. Every row must look the same.', ok: () => S.num === 1 && S.n > 0, hint: 'Neighbours in a row must have different numbers. Then choose a gap that is wide enough to see: more than 2.', why: 'Nobody sends the wave. Each light only knows its own seat number and the beat. The wave is something that **we** see.' },
    { q: 'The song gets louder. Make the wave run **diagonally**, across seats and rows at once.', ok: () => S.num === 3 && S.n > 0, hint: 'The number must change when you move one seat, and also when you move one row.', why: 'One plus sign turned a wave into a diagonal wave.' },
    { q: 'The drummer plays **8** beats a second. Keep that speed, but no light may flash more than **3** times a second, so that nobody in the hall is put at risk.', ok: () => B[S.bps] === 8 && flashes() <= 3, hint: 'The beats are fixed. Let each light rest for more beats between two flashes.', why: 'For some people with epilepsy, fast flashing can start a seizure. Designers use a limit of three flashes a second. This rule belongs in the program from the first day.' },
  ], done, 'Four shows, and in each one all 448 lights run the same short program.');
  say();
  draw();
  root.append(t.ask, h('div', { class: 'kit' }, pickBox(`oc-${id}-n`, 'Each light uses', NUM.map((x) => x[0]), 0, set('num')), pickBox(`oc-${id}-e`, 'It shines once in every', N.map((x) => `${x} beats`), 0, set('n')), pickBox(`oc-${id}-b`, 'Speed of the song', B.map((x) => `${x} ${x === 1 ? 'beat' : 'beats'} a second`), 0, set('bps'))), info, h('div', { class: 'stage pxl' }, c), h('p', { class: 'row' }, btn('Play', play, 'chip'), btn('Pause', () => { clearInterval(timer); timer = 0; }, 'chip'), btn('Check the show', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- A feed that learns from what you watch. d: { end } ---------- */
const CLIPS = {
  Otters: ['#2f8f8b', ['An otter family crosses the road', 'Baby otter meets a leaf', 'Otters, but in slow motion'], '<ellipse cx="60" cy="66" rx="34" ry="24" fill="#7a4a2b"/><circle cx="60" cy="40" r="20" fill="#8d5a37"/><ellipse cx="60" cy="47" rx="11" ry="8" fill="#f3dfc3"/><circle cx="53" cy="36" r="2.6"/><circle cx="67" cy="36" r="2.6"/><circle cx="60" cy="43" r="3"/>'],
  Football: ['#2c7a45', ['Goal from the halfway line', 'The save of the season', 'She nutmegs three players'], '<circle cx="60" cy="55" r="30" fill="#fff" stroke="#14233b" stroke-width="3"/><path d="M60 40l14 10-5 17H51l-5-17z" fill="#14233b"/>'],
  Dance: ['#b0367c', ['Six Past Nine dance practice', 'Learn this in 30 seconds', 'Dancing on the MRT platform'], '<circle cx="62" cy="24" r="10" fill="#ffd9b8"/><path d="M62 36v28M62 44L38 32M62 44l26-14M62 64L42 92M62 64l24 20" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none"/>'],
  Noodles: ['#b4541a', ['One bowl, forty minutes of queue', 'He pulls noodles by hand', 'The spiciest bowl in Yishun'], '<path d="M24 54h72q-4 36-36 36T24 54z" fill="#fff"/><path d="M34 52q8-20 14 0t14 0 14 0 12 0" fill="none" stroke="#ffd15c" stroke-width="5"/><path d="M76 46L98 16M84 48L108 22" stroke="#5b2a10" stroke-width="4"/>'],
  Drawing: ['#5a48b8', ['Draw eyes that look alive', 'From sketch to colour', 'I drew my whole class'], '<path d="M30 84l8-24 44-44 16 16-44 44z" fill="#ffc857" stroke="#14233b" stroke-width="3"/><path d="M30 84l8-24 16 16z" fill="#ffe3c0" stroke="#14233b" stroke-width="3"/>'],
  Trains: ['#23577a', ['The last train of the night', 'Inside a depot', 'How train doors know'], '<rect x="28" y="18" width="64" height="62" rx="14" fill="#fff"/><rect x="36" y="28" width="48" height="24" rx="5" fill="#7cc4e8"/><circle cx="42" cy="66" r="5" fill="#e4572e"/><circle cx="78" cy="66" r="5" fill="#e4572e"/><path d="M40 94l8-14M80 94l-8-14" stroke="#fff" stroke-width="6"/>'],
};
USE.feed = (root, d, done) => {
  const T = Object.keys(CLIPS);
  let score = Object.fromEntries(T.map((x) => [x, 2]));
  let seen = [];
  let now = T[0];
  const card = h('div', { class: 'clip', role: 'status' });
  const book = h('div', { class: 'feedbook' });
  const next = () => {
    const w = T.map((x) => score[x] ** 2);
    let r = Math.random() * w.reduce((a, b) => a + b, 0);
    now = T.find((x, i) => (r -= w[i]) < 0) || T[0];
    const [col, titles, art] = CLIPS[now];
    card.style.background = col;
    card.innerHTML = `<svg viewBox="0 0 120 110" aria-hidden="true">${art}</svg><b>${titles[seen.length % 3]}</b><span>${now}</span>`;
  };
  const tail = () => seen.slice(-6);
  const t = tasks(root, [
    { q: 'Use the feed as you would on a normal evening, for **12 clips**. Watch what you like, and swipe away the rest.', ok: () => seen.length >= 12, hint: 'Keep going until 12.', why: 'You never told it what you like. Look below: it wrote something down after every clip, even when you swiped.' },
    { q: 'Now you know its secret. **Teach it to love trains.** Do this until at least 4 of the last 6 clips are about trains.', ok: () => tail().filter((x) => x === 'Trains').length >= 4, hint: 'Watch every train to the end, and swipe everything else away. It learns from both.', why: 'It does not know what a train is. It only knows that this number is now the largest. And once it shows only trains, trains are nearly all that you can choose.' },
    { q: 'You are stuck in a tunnel of trains. **Get out**, until the last 6 clips hold at least 4 different topics.', ok: () => new Set(tail()).size >= 4, hint: 'Swipe away whatever you have just seen, not only trains, or you will land in the next tunnel. Or use the button that makes it forget.', why: 'Getting in was easy, and getting out took effort. Knowing about the numbers gave you a way to do it.' },
  ], done, d.end);
  const draw = () => {
    const max = Math.max(...T.map((x) => score[x]));
    book.replaceChildren(h('b', {}, `What the feed wrote down after ${seen.length} ${seen.length === 1 ? 'clip' : 'clips'}`), ...T.map((x) => h('div', { class: 'fbar' }, h('span', {}, x), h('i', { style: `width:${score[x] / max * 55}%` }), h('small', {}, score[x].toFixed(1)))));
    book.hidden = seen.length < 12 && !t.n();
  };
  const act = (f) => () => { seen.push(now); score[now] = f(score[now]); next(); t.fb.clear(); t.check(true); draw(); };
  next();
  draw();
  root.append(t.ask, h('div', { class: 'feedwrap' }, h('div', {}, card, h('p', { class: 'row' }, btn('Watch to the end', act((x) => Math.min(24, x + 2)), 'go'), btn('Swipe away', act((x) => Math.max(0.5, x * 0.6)), 'chip'))), h('div', {}, book, h('p', { class: 'row' }, btn('Forget what I watched', () => { score = Object.fromEntries(T.map((x) => [x, 2])); next(); draw(); }, 'quiet'), t.hint))), t.fb);
};

/* ---------- A patch of 64 squares, with four paints made of red, green and blue. Saved for the last episode. ---------- */
const PATCH0 = { pal: [[30, 34, 80], [255, 120, 90], [90, 200, 190], [240, 240, 240]], px: '0'.repeat(64) };
const rgb = (c) => `rgb(${c.join(',')})`;
const patchPic = (v) => h('span', { class: 'patch', role: 'img', 'aria-label': 'The patch that you drew' }, ...[...v.px].map((k) => h('i', { style: `background:${rgb(v.pal[+k])}` })));
USE.jacket = (root, d, done, id) => {
  const v = store.s.notes.jacket || JSON.parse(JSON.stringify(PATCH0));
  let p = 1;
  const keep = () => { store.s.notes.jacket = v; store.save(); };
  const paints = h('div', { class: 'paints', role: 'group', 'aria-label': 'Paints' });
  const grid = h('div', { class: 'patch big', role: 'group', 'aria-label': 'Patch of 8 by 8 squares' });
  const cells = Array.from({ length: 64 }, (_, i) => h('button', { type: 'button', 'aria-label': `Row ${1 + (i >> 3)}, square ${1 + i % 8}`, onclick: () => put(i) }));
  const put = (i) => { v.px = v.px.slice(0, i) + p + v.px.slice(i + 1); keep(); draw(); };
  grid.append(...cells);
  grid.addEventListener('pointermove', (e) => { if (!e.buttons || e.pointerType === 'touch') return; const i = cells.indexOf(document.elementFromPoint(e.clientX, e.clientY)); if (i >= 0 && v.px[i] !== String(p)) put(i); });
  const S = ['Red', 'Green', 'Blue'].map((n, k) => { const o = h('output', {}); const el = h('input', { type: 'range', min: 0, max: 255, id: `jk-${id}-${k}`, oninput: (e) => { v.pal[p][k] = +e.target.value; keep(); draw(); } }); return { el, o, box: h('label', { for: el.id }, h('b', {}, n), el, o) }; });
  const draw = () => {
    cells.forEach((c, i) => { c.style.background = rgb(v.pal[+v.px[i]]); });
    paints.replaceChildren(...v.pal.map((c, k) => h('button', { type: 'button', 'aria-pressed': String(k === p), 'aria-label': `Paint ${k + 1}: red ${c[0]}, green ${c[1]}, blue ${c[2]}`, style: `background:${rgb(c)}`, onclick: () => { p = k; draw(); } }, h('span', {}, String(k + 1)))));
    S.forEach((s, k) => { s.el.value = v.pal[p][k]; s.o.textContent = v.pal[p][k]; });
  };
  const c = () => v.pal[p];
  const t = tasks(root, [
    { q: 'Mix a clean, bright **yellow** in one of the paints. There is no yellow slider. Which of the three lights will you need?', ok: () => c()[0] > 225 && c()[1] > 205 && c()[2] < 90, hint: 'This is light, and not paint from a tube. Turn red and green fully up. What should blue do?', why: 'Red light and green light together look yellow. If you mixed those two paints on paper, you would get brown.' },
    { q: 'Mix a **grey** in another paint: not black, and not white.', ok: () => Math.max(...c()) - Math.min(...c()) <= 12 && c()[0] > 50 && c()[0] < 215, hint: 'When no light is stronger than the others, there is no colour left. Set all three to nearly the same number.', why: 'Equal amounts of all three lights give grey. All at 0 is black, and all at 255 is white.' },
    { q: 'Now draw **your own patch**. Use at least 3 paints and fill at least 20 squares. It will come back in the last episode.', ok: () => new Set(v.px).size >= 3 && [...v.px].filter((x) => x !== '0').length >= 20, hint: 'Choose a paint, then tap squares, or draw across them with a mouse. Begin with one simple shape.', why: 'Kept. There is only one like it.' },
  ], done, d.end);
  draw();
  root.append(t.ask, h('div', { class: 'jacket' }, grid, h('div', {}, paints, h('div', { class: 'mix' }, ...S.map((s) => s.box)), h('p', { class: 'row' }, btn('Check', () => t.check(), 'go'), t.hint))), t.fb);
};

/* ---------- Open mystery boxes. Six figures are equally likely, and one is rare: 1 in 48. ---------- */
USE.boxes = (root, d, done) => {
  const N = ['Teh Tarik', 'Pigeon', 'Slipper', 'Durian', 'Kettle', 'Umbrella', 'Golden Wok (rare)'];
  let n = N.map(() => 0);
  let dry = 0;
  let long = 0;
  const all = () => n.reduce((a, b) => a + b, 0);
  const fig = h('div', { class: 'boxbars', role: 'status' });
  const t = tasks(root, [
    { q: 'All six ordinary figures are equally likely. Open **10** boxes. Do you expect about the same number of each?', ok: () => all() >= 10, hint: 'Press "Open 10".', why: 'Equal chances, and still uneven bars. With only 10 boxes, this is normal. It does not show that the game cheats.' },
    { q: 'Open many more, until you have at least **500**. Watch the six ordinary bars.', ok: () => all() >= 500, hint: 'Press "Open 100" a few times.', why: 'The bars have become more even. A pattern in a few boxes is luck. A pattern in hundreds is evidence. Look at the money, too.' },
  ], done, d.end);
  const draw = () => {
    const max = Math.max(1, ...n);
    fig.replaceChildren(...N.map((x, i) => h('div', { class: 'fbar' }, h('span', {}, x), h('i', { style: `width:${n[i] / max * 50}%` }), h('small', {}, String(n[i])))),
      meterRow([['Boxes', all()], ['Cost, at $15 a box', `$${(all() * 15).toLocaleString('en')}`], ['Longest wait for the Golden Wok', `${Math.max(long, dry)} boxes`]]));
  };
  const open = (k) => () => { for (let i = 0; i < k; i++) { const r = Math.random() < 1 / 48 ? 6 : Math.floor(Math.random() * 6); n[r]++; if (r === 6) { long = Math.max(long, dry); dry = 0; } else dry++; } draw(); t.check(true); };
  draw();
  root.append(t.ask, h('p', { class: 'row' }, ...[1, 10, 100].map((k) => btn(`Open ${k}`, open(k), k === 10 ? 'go' : 'chip')), btn('Start again', () => { n = N.map(() => 0); dry = long = 0; draw(); }, 'quiet')), fig, t.fb);
};

/* ---------- A goalkeeper with three rules. ---------- */
USE.keeper = (root, d, done, id) => {
  const DO = ['take one step left', 'take one step right', 'stand still'];
  const R = [1, 0, 0]; // ball to the right, ball to the left, otherwise
  const BALL = [4, 5, 6, 6, 6, 6, 5, 4, 3, 3, 3, 3, 2, 2, 2, 2, 3, 4, 4, 4, 4, 5, 5, 5];
  let last = null;
  let timer = 0;
  const pic = h('div', { class: 'stage fig' });
  const out = h('div', { role: 'status' });
  const draw = (k, b, moved) => { const X = (x) => 40 + x * 80; pic.innerHTML = `<svg viewBox="0 0 640 230" role="img" aria-label="Keeper in lane ${k}, ball in lane ${b}"><rect width="640" height="230" fill="#1c6b43"/><path d="M80 150V24H560V150" fill="none" stroke="#fff" stroke-width="8"/>${[1, 2, 3, 4, 5, 6, 7].map((i) => `<text x="${X(i)}" y="218" text-anchor="middle" fill="#fff" font-size="20">${i}</text>`).join('')}<g transform="translate(${X(k)} 96)"><circle cy="-34" r="16" fill="#e8b98d"/><path d="M-16-36a16 16 0 0 1 32 0z" fill="#14233b"/><rect x="-20" y="-18" width="40" height="44" rx="9" fill="${moved ? '#ff8a5c' : '#ffc857'}"/><path d="M-20-8L-34-26M20-8L34-26M-9 26v26M9 26v26" stroke="#14233b" stroke-width="9" stroke-linecap="round"/></g><circle cx="${X(b)}" cy="178" r="14" fill="#fff" stroke="#14233b" stroke-width="3"/></svg>`; };
  const t = tasks(root, [
    { q: 'Run the keeper **as it is**. Watch its feet when the ball stays in one lane.', ok: () => last && R.join() === '1,0,0', hint: 'Press "Send 24 balls" before you change anything.', why: 'It twitches. When the ball is straight in front, the ball is **not** to the right, so the rule for "otherwise" sends it left. Then the ball is to the right again.' },
    { q: 'Change one rule so that it **never twitches**.', ok: () => last && !last.twitch, hint: 'There are three cases: right, left, and neither. What should it do when it is already in the right place?', why: 'Two cases had been written, and there were three. Many bugs live in the case that nobody thought about.' },
  ], done, d.end);
  const run = () => {
    clearInterval(timer);
    let [k, i, tw, near] = [4, 0, 0, 0];
    t.fb.clear();
    const mv = (b) => { const a = R[b > k ? 0 : b < k ? 1 : 2]; const was = k; k = Math.max(1, Math.min(7, k + [-1, 1, 0][a])); if (b === was && k !== was) tw++; if (Math.abs(b - k) <= 0) near++; return k !== was; };
    last = null;
    timer = setInterval(() => {
      if (!pic.isConnected) return clearInterval(timer);
      const m = mv(BALL[i]);
      draw(k, BALL[i], m);
      if (++i < BALL.length) return;
      clearInterval(timer);
      last = { twitch: tw, near };
      out.replaceChildren(meterRow([['In front of the ball', `${near} of 24`], ['Steps away from a ball that it already had', tw]]));
      t.check();
    }, 170);
  };
  const set = (k) => (v) => { R[k] = v; last = null; t.fb.clear(); };
  draw(4, 4);
  root.append(t.ask, pic, h('div', { class: 'kit' }, pickBox(`kp-${id}-0`, 'If the ball is to the right', DO, 1, set(0)), pickBox(`kp-${id}-1`, 'If the ball is to the left', DO, 0, set(1)), pickBox(`kp-${id}-2`, 'Otherwise', DO, 0, set(2))), h('p', { class: 'row' }, btn('Send 24 balls', run, 'go'), t.hint), out, t.fb);
};

/* ---------- A pet that copies the most similar example. ---------- */
const PETF = ['running', 'waving', 'in a poncho', 'shouting'];
const PETEX = [['1010', 0], ['0111', 0], ['0010', 0], ['0100', 1], ['0000', 1], ['0110', 1], ['1100', 1], ['1001', 0], ['1011', 0]]; // 0 growl, 1 greet
const PETT = [['Ilyas waves from the boardwalk', '0100', 1], ['A thief runs at the pet and shouts', '1001', 0], ['`lampu` stands quietly in a green poncho', '0010', 1], ['Meera runs up and waves', '1100', 1], ['Somebody in a poncho runs and shouts', '1011', 0], ['An old man in a poncho waves', '0110', 1]];
const petSay = (on, x) => { let b = null; for (const i of on) { const e = PETEX[i]; const f = [...e[0]].filter((c, k) => c !== x[k]).length; if (!b || f <= b.f) b = { f, i, y: e[1] }; } return b; };
const petWords = (x) => { const w = PETF.filter((_, k) => x[k] === '1'); return w.length ? w.join(', ') : 'standing quietly'; };
USE.pet = (root, d, done, id) => {
  const on = new Set([0, 1, 2, 3, 4]);
  let last = -1;
  const log = h('ol', { class: 'nightlog', role: 'status' });
  const same = () => [...on].sort().join() === '0,1,2,3,4';
  const t = tasks(root, [
    { q: 'Test Kerupuk with the five examples that its first owner used. Whom does it treat badly?', ok: () => last >= 0 && same(), hint: 'Do not change the examples yet. Press "Six visitors arrive".', why: 'It growls at a quiet person in a poncho, and it **greets the thief**. Look at the examples: every poncho was a growl, and nobody who ran and shouted was among them. It did not learn "danger". It learned "**poncho**".' },
    { q: 'Teach it better, until all **6** visitors are treated well. You may use at most 6 examples.', ok: () => last === 6 && on.size <= 6, hint: 'Take away the example that teaches it to growl at a quiet poncho. Then show it what it **should** growl at: somebody who runs and shouts.', why: 'The program is exactly the same as before. Only the examples have changed.' },
  ], done, d.end);
  const test = () => {
    if (on.size < 2) return t.fb.hmm('Give it at least two examples.');
    last = 0;
    log.replaceChildren(...PETT.map(([w, x, y]) => { const b = petSay([...on].sort(), x); const ok = b.y === y; if (ok) last++; return h('li', { class: ok ? 'ok' : 'bad' }, h('b', {}, b.y ? 'Greets' : 'Growls'), h('span', { html: rich(`${w}. The closest example: ${petWords(PETEX[b.i][0])}.`) })); }));
    t.check();
  };
  root.append(t.ask, h('div', { class: 'ticks two' }, ...PETEX.map((e, i) => h('label', {}, h('input', { type: 'checkbox', id: `pt-${id}-${i}`, checked: on.has(i), onchange: (ev) => { on[ev.target.checked ? 'add' : 'delete'](i); last = -1; t.fb.clear(); } }), h('span', {}, ' ' + petWords(e[0]) + ': ', h('b', {}, e[1] ? 'greet' : 'growl'))))), h('p', { class: 'row' }, btn('Six visitors arrive', test, 'go'), t.hint), log, t.fb);
};

/* ---------- Who pressed first? Your own reaction, and two different delays. ---------- */
USE.duel = (root, d, done, id) => {
  const OFF = [-70, 40, -110, -30, 60];
  const [MINE, HERS] = [40, 220];
  const L = [];
  let at = 0;
  let wait = 0;
  let rule = 0;
  const RULES = ['whoever arrives at the server first', 'whoever says that they pressed first', 'the arrival time, minus the delay that the server measured'];
  const lamp = h('button', { type: 'button', class: 'lampbtn' }, 'Start a round');
  const tab = h('div', { class: 'scroll', role: 'status' });
  const t = tasks(root, [
    { q: 'Play **3 rounds** against Meera. Press the big button to start. When it turns yellow, press again as fast as you can.', ok: () => L.length >= 3, hint: 'Wait for yellow. A press before that does not count.', why: 'Look at the rounds that she lost. Did she press later than you?' },
    { q: 'The server must decide who wins. Which rule is **fair to a player with a slow connection**, and hard to cheat?', ok: () => rule === 2, hint: 'Rule 1 punishes the slow connection. Rule 2 trusts whatever a player\'s own computer claims. A cheat would claim 0.', why: 'The server measures how long a message takes, and takes that time away again. It does not have to trust anyone\'s own clock.' },
  ], done, d.end);
  const draw = () => tab.replaceChildren(L.length ? h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...['Round', 'You pressed after', 'Meera pressed after', 'Your message arrived', 'Hers arrived', 'Pressed first', 'Arrived first'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...L.map(([a, b], i) => h('tr', {}, ...[i + 1, `${a} ms`, `${b} ms`, `${a + MINE} ms`, `${b + HERS} ms`, a < b ? 'You' : 'Meera', a + MINE < b + HERS ? 'You' : 'Meera'].map((x) => h('td', {}, String(x))))))) : '');
  const idle = (s) => { lamp.className = 'lampbtn'; lamp.textContent = s; wait = 0; at = 0; };
  lamp.addEventListener('click', () => {
    if (at) {
      const ms = Math.round(performance.now() - at);
      L.push([ms, Math.max(90, ms + OFF[L.length % OFF.length])]);
      if (L.length > 5) L.shift();
      idle('Next round');
      draw();
      return t.check(true);
    }
    if (wait) { clearTimeout(wait); idle('Too early. Try again'); return undefined; }
    lamp.textContent = 'Wait for it...';
    lamp.className = 'lampbtn set';
    wait = setTimeout(() => { at = performance.now(); lamp.className = 'lampbtn on'; lamp.textContent = 'Now!'; }, 900 + Math.random() * 1600);
    return undefined;
  });
  root.append(t.ask, h('p', {}, lamp), h('p', { class: 'small' }, `ms means milliseconds. There are 1,000 in one second. Your messages need ${MINE} ms to reach the server. Meera is on the ferry, and hers need ${HERS} ms. Her presses are worked out from yours, so that every round is close.`), tab, h('div', { class: 'kit' }, pickBox(`du-${id}`, 'The winner is decided by', RULES, 0, (v) => { rule = v; t.fb.clear(); })), h('p', { class: 'row' }, btn('Use this rule', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- Match players in a lobby. ---------- */
const LOBBY = [77, 66, 18, 84, 61, 52, 33, 25, 39, 90, 95, 8, 58, 47, 12, 70];
function lobbySim(gap, widen) {
  let W = [];
  const M = [];
  for (let s = 0; s <= 300 && (W.length || s <= 80); s += 5) {
    if (s / 5 < LOBBY.length) W.push([LOBBY[s / 5], s]);
    for (;;) {
      let best = null;
      for (let i = 0; i < W.length; i++) for (let j = i + 1; j < W.length; j++) { const g = Math.abs(W[i][0] - W[j][0]); const lim = gap + (widen ? (s - Math.min(W[i][1], W[j][1])) / 3 : 0); if (g <= lim && (!best || g < best[0])) best = [g, i, j]; }
      if (!best) break;
      M.push([best[0], s - W[best[1]][1], s - W[best[2]][1]]);
      W = W.filter((_, k) => k !== best[1] && k !== best[2]);
    }
  }
  return { games: M.length, left: W.length, gap: Math.max(0, ...M.map((x) => x[0])), wait: Math.max(0, ...M.flatMap((x) => x.slice(1))) };
}
USE.lobby = (root, d, done, id) => {
  let gap = 60;
  let widen = false;
  const out = h('div', { role: 'status' });
  const o = h('output', {});
  const R = () => lobbySim(gap, widen);
  const t = tasks(root, [
    { q: 'Method 1: **take the next two people.** With a gap of 60 allowed, almost anybody can meet anybody. Check what it does.', ok: () => gap === 60 && !widen, hint: 'Leave the slider at 60 and press Check.', why: 'It is quick, and everybody plays. But in one game, the players are 58 points apart. One of them is bored, and the other gives up.' },
    { q: 'Method 2: **only fair games.** Allow a gap of at most **5** points. Look at who is left over.', ok: () => gap <= 5 && !widen, hint: 'Move the slider to 5 or lower.', why: 'The games are perfectly fair, for the few who get one. The others look at a waiting screen. A strict rule is not automatically a good one.' },
    { q: 'Method 3: start strict, and **become more flexible** for those who have waited. Find a setting in which **nobody is left over**, no gap is above **25** points and nobody waits more than **60** seconds.', ok: () => { const r = R(); return widen && !r.left && r.gap <= 25 && r.wait <= 60; }, hint: 'Tick the box first. Then move the slider slowly, and read all three numbers.', why: 'The best method was neither of the first two. It changes its mind as time passes, and it serves the strongest and the weakest players too.' },
  ], done, d.end);
  const draw = () => { const r = R(); o.textContent = gap; out.replaceChildren(meterRow([['Players without a game', r.left], ['Largest gap in points', r.gap], ['Longest wait', `${r.wait} seconds`]])); };
  draw();
  root.append(t.ask, h('p', { class: 'small' }, `Sixteen players arrive, one every five seconds. Their skill points are: ${LOBBY.join(', ')}.`), h('div', { class: 'mix' }, h('label', { for: `lb-${id}` }, h('b', {}, 'Gap allowed'), h('input', { type: 'range', min: 0, max: 60, value: gap, id: `lb-${id}`, oninput: (e) => { gap = +e.target.value; t.fb.clear(); draw(); } }), o)), h('div', { class: 'ticks' }, h('label', {}, h('input', { type: 'checkbox', onchange: (e) => { widen = e.target.checked; t.fb.clear(); draw(); } }), ' Allow 1 more point for every 3 seconds that somebody has waited')), out, h('p', { class: 'row' }, btn('Check', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- Where should the line be? Each player: [robot score, really a cheat?, old phone?] ---------- */
const SUSPECTS = [[8, 0, 0], [12, 0, 0], [15, 0, 0], [19, 0, 0], [22, 0, 1], [26, 0, 0], [30, 0, 0], [33, 0, 0], [38, 0, 0], [41, 0, 1], [45, 0, 0], [58, 1, 0], [61, 0, 1], [66, 0, 1], [69, 1, 0], [73, 0, 1], [78, 1, 0], [84, 1, 0], [91, 1, 0], [95, 1, 0]];
USE.flagged = (root, d, done, id) => {
  let line = 90;
  let shown = false;
  const o = h('output', {});
  const pic = h('div', { class: 'stage fig' });
  const out = h('div', { role: 'status' });
  const R = () => ({ missed: SUSPECTS.filter((x) => x[1] && x[0] < line).length, wrong: SUSPECTS.filter((x) => !x[1] && x[0] >= line).length });
  const t = tasks(root, [
    { q: 'Move the line until **no cheat is missed**.', ok: () => !R().missed, hint: 'Cheats are the diamonds. Every diamond must be to the right of the line.', why: 'All six cheats are out. So are three people who did nothing wrong. This is a **false alarm**.' },
    { q: 'Now move it until **nobody is banned by mistake**.', ok: () => !R().wrong, hint: 'Every circle must be to the left of the line.', why: 'No innocent player is banned, and two cheats play on. No line gets both right. Moving it only decides **who** pays for the mistakes.' },
    { q: 'Go back to a line that catches every cheat. Then press "Show old phones". What do the people banned by mistake have in common?', ok: () => shown && !R().missed, hint: 'Set the line to 58 or lower, and press the button.', why: 'All three play on old phones. An old phone sends its moves in even bursts, and that looks like a machine. The program was trained on players with new phones, so **it had never met them**.' },
  ], done, d.end);
  const draw = () => {
    const X = (v) => 20 + v * 6;
    o.textContent = line;
    pic.innerHTML = `<svg viewBox="0 0 640 190" role="img" aria-label="Twenty players by robot score, with a line at ${line}"><rect width="640" height="190" fill="#141a3f"/><rect x="${X(line)}" width="${640 - X(line)}" height="150" fill="#ff5d8f" opacity=".25"/><path d="M20 150H620M${X(line)} 8V150" stroke="#fff" stroke-width="3"/>${SUSPECTS.map(([s, c, p], i) => { const y = 36 + (i * 37) % 100; return (c ? `<path d="M${X(s)} ${y - 11}l11 11-11 11-11-11z" fill="#ffc857"/>` : `<circle cx="${X(s)}" cy="${y}" r="9" fill="#4be3d0"/>`) + (shown && p ? `<circle cx="${X(s)}" cy="${y}" r="15" fill="none" stroke="#fff" stroke-width="4"/>` : ''); }).join('')}<g fill="#fff" font-size="17"><text x="20" y="176">0: moves like a person</text><text x="620" y="176" text-anchor="end">100: moves like a machine</text></g></svg>`;
    const r = R();
    out.replaceChildren(h('p', { class: 'small' }, `Circles are honest players, and diamonds are cheats.${shown ? ' A white ring marks an old phone.' : ''} Everyone to the right of the line is banned.`), meterRow([['Cheats missed', `${r.missed} of 6`], ['Honest players banned', `${r.wrong} of 14`]]));
  };
  draw();
  root.append(t.ask, pic, h('div', { class: 'mix' }, h('label', { for: `fl-${id}` }, h('b', {}, 'Ban from'), h('input', { type: 'range', min: 0, max: 100, value: line, id: `fl-${id}`, oninput: (e) => { line = +e.target.value; t.fb.clear(); draw(); } }), o)), out, h('p', { class: 'row' }, btn('Check the line', () => t.check(), 'go'), btn('Show old phones', () => { shown = !shown; draw(); }, 'chip'), t.hint), t.fb);
};

/* ---------- Read a program, line by line. d: { code, steps: [{ n: [line numbers], q, o: [[right, reply], ..] }], end } ---------- */
const markedCode = (code, on = []) => h('pre', { class: 'answer readme' }, ...code.split('\n').map((l, i) => h('span', { class: 'ln' + (on.includes(i + 1) ? ' here' : ''), html: paintPython(l).replace(/\n$/, '') || ' ' })));
USE.readcode = (root, d, done) => {
  let i = 0;
  const pic = h('div', {});
  const slot = h('div', {});
  const fb = feedback();
  const draw = () => {
    const s = d.steps[i];
    pic.replaceChildren(markedCode(d.code, s ? s.n : []));
    if (!s) { slot.replaceChildren(para(d.end)); return done(); }
    const next = btn(i === d.steps.length - 1 ? 'Finish' : 'Next', () => { i++; fb.clear(); draw(); }, 'go');
    next.hidden = true;
    const box = h('div', { class: 'choices' }, ...shuffle(s.o).map((o) => h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', onclick: (e) => { box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); fb[o === s.o[0] ? 'good' : 'hmm'](o[1]); if (o === s.o[0]) next.hidden = false; } }, h('span', { html: rich(o[0]) }))));
    slot.replaceChildren(para(`**${i + 1} of ${d.steps.length}.** ${s.q}`, 'ask'), box, h('p', { class: 'row' }, next));
    return undefined;
  };
  draw();
  root.append(h('div', { class: 'readwrap' }, pic, h('div', {}, slot, fb)));
};

/* ---------- Opening night: the learner's own patch, on the last picture of the city. ---------- */
USE.opening = (root, d, done) => {
  const v = store.s.notes.jacket;
  const out = h('div', { class: 'opening', role: 'status' });
  root.append(h('p', { class: 'row' }, btn('Open the gates', () => {
    let n = 2;
    const end = 2316;
    const num = h('b', { class: 'counter' }, 'Players online: 2');
    out.replaceChildren(num, h('div', { class: 'crew' }, v ? patchPic(v) : null, para(v ? 'Kaya wears the jacket with **your** patch on the back.' : 'Kaya\'s jacket has an empty space on the back. Draw a patch for it in the episode "The jacket".')));
    const iv = setInterval(() => { if (!num.isConnected) return clearInterval(iv); n = Math.min(end, Math.ceil(n * 1.35 + 1)); num.textContent = `Players online: ${n.toLocaleString('en')}`; if (n === end) { clearInterval(iv); out.append(para(d.end)); done(); } return undefined; }, 110);
  }, 'go')), out);
};

/* ---------- The way in by interest, with a hall of lights to tap. ---------- */
function likesBand() {
  const [COLS, ROWS] = [40, 12];
  const c = h('canvas', { width: 800, height: 240, role: 'img', 'aria-label': 'A dark hall with 480 lights. A tap sends a ring of light through it.' });
  const g = c.getContext('2d');
  let taps = [];
  let raf = 0;
  const PAINT = ['#ffcf5c', '#ff7ab8', '#6fe3d2'];
  const at = (n, k) => 10 + n * k;
  const draw = (now) => {
    g.fillStyle = '#0c1030'; g.fillRect(0, 0, 800, 240);
    for (let r = 0; r < ROWS; r++) for (let s = 0; s < COLS; s++) {
      const [x, y] = [at(s, 20), at(r, 20)];
      // The rule of every light: how far away was the tap? Wait that long, then shine.
      const hit = taps.find((t) => { const late = (now - t.at) * 0.3 - Math.hypot(x - t.x, y - t.y); return still() ? Math.hypot(x - t.x, y - t.y) % 120 < 24 : late > 0 && late < 60; });
      g.fillStyle = hit ? hit.paint : '#2a3270';
      g.beginPath(); g.arc(x, y, hit ? 7.5 : 3.5, 0, 7); g.fill();
    }
  };
  const run = () => {
    const now = performance.now();
    taps = still() ? taps.slice(-1) : taps.filter((t) => now - t.at < 3400);
    draw(now);
    raf = taps.length && !still() && c.isConnected ? requestAnimationFrame(run) : 0;
  };
  let n = 0;
  const tap = (x, y) => { taps = [...taps.slice(-2), { x, y, at: performance.now(), paint: PAINT[n++ % 3] }]; if (!raf) run(); };
  c.addEventListener('pointerdown', (e) => { const b = c.getBoundingClientRect(); tap((e.clientX - b.left) * 800 / b.width, (e.clientY - b.top) * 240 / b.height); });
  draw(0);
  if (SAGA.toy) return SAGA.toy(likesList());
  return band('sg-likes', h('h2', {}, 'Tap the hall'),
    para('Nobody steers these lights. Each one asks only: **how far away was the tap?** It waits that long, and then it shines.'),
    h('div', { class: 'stage pxl hall' }, c), h('p', { class: 'row' }, btn('Send a ring from the middle', () => tap(400, 120), 'quiet')),
    ...likesList());
}
const likesList = () => [h('h2', {}, 'What are you into?'), para(SAGA.likesText),
  h('ul', { class: 'likes' }, ...SAGA.likes.filter((x) => epById(x[1])).map(([a, id, q, py]) => h('li', {}, h('a', { href: '#ep-' + id }, h('b', {}, a), h('span', {}, q), py ? h('small', {}, 'With Python') : null))))];

/* ---------- What a learner's program does in Errand Road. The words come from the program, so they are only ever set as text. ---------- */
const showOrders = (el, text) => {
  const L = [...text.matchAll(/^Bring (.+?) to (.+)$/gm)].slice(0, 8);
  el.hidden = !L.length;
  el.replaceChildren(h('p', { class: 'small' }, 'Your quest in the city:'), h('ol', { class: 'road' }, ...L.map(([, what, who], i) => h('li', { style: `--i:${i}` }, h('span', { class: 'carry' }, what), h('i', { 'aria-hidden': 'true' }), h('span', { class: 'giveto' }, who)))));
};
const showCups = (el, text) => {
  const L = [...text.matchAll(/^(\d+) (.+)$/gm)].slice(0, 8);
  el.hidden = !L.length;
  el.replaceChildren(h('p', { class: 'small' }, 'Auntie Rokiah at her window:'), h('ul', { class: 'cups' }, ...L.map(([, m, say]) => h('li', { class: /hot/i.test(say) ? 'hot' : /warm/i.test(say) ? 'warm' : 'cold' }, h('b', {}, `${m} min`), h('span', {}, say)))));
};
