// Working models, part one: kopitiam, lift, tiles, phone.
// Each is SIMS.name(root, done, stationId). Call done() when the goal is reached.
const SIMS = {};

function picker(name, options, value, onchange) {
  const row = h('div', { class: 'seg', role: 'group', 'aria-label': name });
  const set = (v) => row.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === String(v)));
  options.forEach(([v, label]) => {
    const b = btn(label, () => { set(v); onchange(v); });
    b.dataset.v = v;
    row.append(b);
  });
  set(value);
  row.set = set;
  return h('div', { class: 'ctl' }, h('span', {}, name), row);
}

/* ---------- Kopitiam: a tiny language that makes drinks ---------- */
SIMS.kopi = (root, done, sid) => {
  const o = { base: 'Kopi', milk: '', sugar: '', body: '', ice: '' };
  const jobs = [
    ['Mdm Devi wants coffee, black, no sugar at all, with ice.', { base: 'Kopi', milk: 'O', sugar: 'kosong', body: '', ice: 'peng' }],
    ['Uncle Rahim wants tea with evaporated milk, and less sugar than usual.', { base: 'Teh', milk: 'C', sugar: 'siew dai', body: '', ice: '' }],
    ['Ms Pereira marked scripts all night. Extra strong coffee with condensed milk, hot.', { base: 'Kopi', milk: '', sugar: '', body: 'gao', ice: '' }],
  ];
  let job = 0;
  const fb = feedback();
  const cup = h('div', { class: 'cup' });
  const name = h('output', { class: 'order' });
  const steps = h('ol', { class: 'steps-out' });
  const ask = h('p', { class: 'ask' });

  const words = () => [o.base + (o.milk ? '-' + o.milk : ''), o.body, o.sugar, o.ice].filter(Boolean).join(' ');
  const clash = () => !o.milk && o.sugar === 'kosong';
  const draw = () => {
    name.textContent = words();
    const tea = o.base === 'Teh';
    const dark = { gao: tea ? '#8a3d12' : '#1d0f08', po: tea ? '#c98545' : '#6b4026', '': tea ? '#a9571f' : '#352016' }[o.body];
    const mix = { '': tea ? '#d9965a' : '#a8703f', O: dark, C: tea ? '#e2ad74' : '#b98252' }[o.milk];
    const top = o.milk === 'O' ? dark : mix;
    const ice = o.ice ? [[62, 62, 12], [92, 56, -8], [76, 84, 24]].map(([x, y, r]) => `<rect x="${x}" y="${y}" width="24" height="24" rx="5" fill="#e9fbff" opacity=".78" stroke="#fff" transform="rotate(${r} ${x + 12} ${y + 12})"/>`).join('') : '';
    const steam = o.ice ? '' : '<path d="M70 32q-8-9 0-17M92 30q-8-10 0-19M114 32q-8-9 0-17" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".35"/>';
    const milkLayer = o.milk === '' ? '<path d="M59 150 L62 172 Q62 180 70 180 H114 Q122 180 122 172 L125 150Z" fill="#fff3d6"/>' : '';
    const sugar = { '': 3, 'siew dai': 1, 'gah dai': 5, kosong: 0 }[o.sugar];
    const dots = o.milk === '' ? '' : Array.from({ length: sugar }, (_, i) => `<rect x="${70 + i * 9}" y="${168 - (i % 2) * 7}" width="7" height="7" fill="#fff" opacity=".85"/>`).join('');
    cup.innerHTML = `<svg viewBox="0 0 184 200" role="img" aria-label="A glass of ${words()}">${steam}
      <path d="M46 44 H138 L126 176 Q125 188 112 188 H72 Q59 188 58 176Z" fill="#cfeef3" opacity=".45"/>
      <path d="M50 58 H134 L122 172 Q122 180 114 180 H70 Q62 180 62 172Z" fill="${top}"/>${milkLayer}${dots}${ice}
      <path d="M46 44 H138 L126 176 Q125 188 112 188 H72 Q59 188 58 176Z" fill="none" stroke="#10302d" stroke-width="4"/>
      <path d="M56 56 L65 168" stroke="#fff" stroke-width="5" opacity=".5" stroke-linecap="round"/></svg>`;
    const list = [
      `Fill the ${tea ? 'tea' : 'coffee'} sock and pour a ${o.body === 'gao' ? 'thick' : o.body === 'po' ? 'thin' : 'normal'} brew.`,
      { '': 'Add condensed milk. It is already sweet.', O: 'No milk.', C: 'Add evaporated milk.' }[o.milk],
      { '': o.milk ? 'Add the usual sugar.' : 'Add nothing more: the milk brings the sugar.', 'siew dai': 'Make it less sweet.', 'gah dai': 'Make it sweeter.', kosong: 'No sugar.' }[o.sugar],
      o.ice ? 'Pour over ice.' : 'Serve hot.',
    ];
    steps.replaceChildren(...list.map((t) => h('li', {}, t)));
    if (clash()) fb.hmm('Uncle raises one eyebrow. "Condensed milk already sweet, how to kosong? Choose O or C." The language has **rules**, and he checks your order against them. Programmers call that **validation**.');
    else fb.clear();
  };
  const set = (k) => (v) => { o[k] = v; draw(); };
  const showJob = () => { ask.replaceChildren(h('b', {}, `Customer ${job + 1} of ${jobs.length}. `), jobs[job][0]); };
  const serve = btn('Serve it', () => {
    if (clash()) return;
    const want = jobs[job][1];
    const wrong = Object.keys(want).filter((k) => want[k] !== o[k]);
    if (wrong.length) {
      const what = { base: 'coffee or tea', milk: 'the milk word', sugar: 'the sugar word', body: 'the strength word', ice: 'hot or iced' };
      fb.hmm(`Nearly. Check **${what[wrong[0]]}**. One wrong word gives a different drink.`);
      gem(sid, 'Instructions must be exact: one wrong word gives a different result.');
      return;
    }
    job++;
    if (job === jobs.length) {
      ask.replaceChildren(h('b', {}, 'All served. '), 'Uncle nods. High praise.');
      fb.good('You used only **10 words**, yet they can make **132 sensible drinks**: 2 bases, 11 milk and sugar mixes, 3 strengths, hot or iced. Small parts that combine are how every programming language works.');
      serve.disabled = true;
      done();
    } else {
      showJob();
      fb.good('Exactly right. Next customer.');
    }
  }, 'go');
  root.append(h('div', { class: 'two' },
    h('div', { class: 'stage' }, name, cup),
    h('div', {}, ask,
      picker('Base', [['Kopi', 'Kopi'], ['Teh', 'Teh']], 'Kopi', set('base')),
      picker('Milk', [['', 'Condensed'], ['O', 'O (none)'], ['C', 'C (evaporated)']], '', set('milk')),
      picker('Sugar', [['', 'Usual'], ['siew dai', 'Siew dai'], ['gah dai', 'Gah dai'], ['kosong', 'Kosong']], '', set('sugar')),
      picker('Strength', [['', 'Usual'], ['gao', 'Gao'], ['po', 'Po']], '', set('body')),
      picker('Hot or iced', [['', 'Hot'], ['peng', 'Peng']], '', set('ice')),
      h('p', { class: 'row' }, serve))), 
    h('div', { class: 'readout' }, h('b', {}, 'What uncle actually does'), steps), fb);
  showJob();
  draw();
};

/* ---------- Kopitiam: the breakfast schedule ---------- */
SIMS.breakfast = (root, done, sid) => {
  const T = {
    toast: { n: 'Toast the bread', m: 2, need: [], hands: true },
    spread: { n: 'Spread kaya and butter', m: 1, need: ['toast'], hands: true },
    boil: { n: 'Boil water (on its own)', m: 3, need: [], hands: false },
    eggs: { n: 'Soak eggs in hot water (on its own)', m: 6, need: ['boil'], hands: false },
    kopi: { n: 'Pull the kopi', m: 2, need: ['boil'], hands: true },
  };
  let order = ['toast', 'spread', 'boil', 'kopi', 'eggs'];
  const fb = feedback();
  const list = h('ol', { class: 'sorter' });
  const chart = h('div', { class: 'gantt' });
  const plan = () => {
    const end = {};
    const out = [];
    let hands = 0; // when your two hands are next free
    for (const k of order) {
      const t = T[k];
      if (t.need.some((n) => end[n] == null)) return { bad: k };
      const s = Math.max(hands, ...t.need.map((n) => end[n]));
      end[k] = s + t.m;
      hands = t.hands ? end[k] : s;
      out.push({ k, s, e: end[k] });
    }
    return { out, total: Math.max(...Object.values(end)) };
  };
  const draw = () => {
    list.replaceChildren(...order.map((k, i) => h('li', {},
      h('span', {}, T[k].n, h('small', {}, ' ' + T[k].m + ' min')),
      btn('Up', () => move(i, -1), 'mini'), btn('Down', () => move(i, 1), 'mini'))));
  };
  const move = (i, d) => {
    const j = i + d;
    if (j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j], order[i]];
    draw();
    list.children[j].querySelectorAll('button')[d < 0 ? 0 : 1].focus();
  };
  const go = (quiet) => {
    const p = plan();
    if (p.bad) {
      chart.replaceChildren();
      fb.hmm(`**${T[p.bad].n}** cannot start yet: it needs ${T[p.bad].need.map((n) => T[n].n.toLowerCase()).join(', ')} first. That is a **dependency**.`);
      gem(sid, 'Some steps depend on others. Find the dependencies before you choose an order.');
      return;
    }
    chart.replaceChildren(...p.out.map((r) => h('div', { class: 'g' }, h('span', {}, T[r.k].n.replace(' (on its own)', ''), h('small', {}, ` ${r.s} to ${r.e}`)),
      h('div', {}, h('i', { class: T[r.k].hands ? '' : 'auto', style: `left:${r.s / 14 * 100}%;width:${(r.e - r.s) / 14 * 100}%` })))));
    if (quiet === true) return;
    if (p.total <= 9) {
      fb.good(`Breakfast in **${p.total} minutes**, the fastest possible. Water and eggs look after themselves, so starting them early frees your hands. Computers do the same: they start a slow download, then get on with something else.`);
      done();
    } else {
      fb.hmm(`It works, and it takes **${p.total} minutes**. Someone can do it in 9. Which jobs do not need your hands?`);
    }
  };
  draw();
  root.append(h('div', { class: 'two' }, h('div', {}, list, h('p', { class: 'row' }, btn('Cook in this order', () => go(), 'go'))), h('div', { class: 'stage wide' }, h('b', {}, 'Minutes from the start'), chart)), fb);
  go(true);
};

/* ---------- Lift: which call next? ---------- */
function liftRun(calls, rule) {
  // One tick moves one floor or opens the doors once.
  let f = 5;
  let dir = 1;
  let t = 0;
  let moved = 0;
  let q = [];
  let next = 0;
  const log = [{ t, f, q: [] }];
  const waits = [];
  while ((next < calls.length || q.length) && t < 200) {
    while (next < calls.length && calls[next].t <= t) q.push(calls[next++]);
    if (q.some((c) => c.f === f)) {
      q.filter((c) => c.f === f).forEach((c) => waits.push({ f: c.f, w: t - c.t }));
      q = q.filter((c) => c.f !== f);
    } else if (q.length) {
      let goal;
      if (rule === 'first') goal = q[0].f;
      else if (rule === 'near') goal = q.slice().sort((a, b) => Math.abs(a.f - f) - Math.abs(b.f - f) || a.t - b.t)[0].f;
      else {
        if (!q.some((c) => (c.f - f) * dir > 0)) dir = -dir;
        goal = f + dir;
      }
      f += Math.sign(goal - f);
      moved++;
    }
    t++;
    log.push({ t, f, q: q.map((c) => c.f) });
  }
  const worst = waits.reduce((a, b) => (b.w > a.w ? b : a));
  return { log, moved, worst, avg: waits.reduce((a, b) => a + b.w, 0) / waits.length };
}
SIMS.lift = (root, done, sid) => {
  const base = [{ t: 0, f: 10 }, { t: 0, f: 3 }, { t: 4, f: 3 }, { t: 7, f: 2 }, { t: 9, f: 4 }, { t: 13, f: 5 }, { t: 15, f: 1 }, { t: 18, f: 6 }];
  const rules = [['first', 'First to call, first served'], ['near', 'Nearest floor next'], ['sweep', 'Sweep one way, then turn']];
  const seen = {};
  let calls = base;
  let run = 0;
  const fb = feedback();
  const shaft = h('div', { class: 'shaft' });
  for (let f = 10; f >= 1; f--) shaft.append(h('div', { class: 'floor', 'data-f': f }, h('b', {}, f), h('span', {}), h('i', {})));
  const car = h('div', { class: 'car', 'aria-hidden': 'true' }, h('img', { src: '../img/otah.webp', alt: '' }));
  shaft.append(car);
  const rows = h('tbody');
  const place = (f) => { car.style.bottom = (f - 1) * 10 + '%'; };
  place(5);
  const table = () => rows.replaceChildren(...rules.map(([k, n]) => h('tr', {}, h('th', { scope: 'row' }, n),
    ...(seen[k] ? [h('td', {}, seen[k].moved), h('td', {}, seen[k].avg.toFixed(1)), h('td', {}, seen[k].worst.w + ' (floor ' + seen[k].worst.f + ')')] : [h('td', {}, '?'), h('td', {}, '?'), h('td', {}, '?')]))));
  const play = async (k) => {
    const me = ++run;
    const r = liftRun(calls, k);
    fb.clear();
    for (const s of r.log) {
      if (me !== run || !root.isConnected) return;
      place(s.f);
      shaft.querySelectorAll('.floor').forEach((x) => x.classList.toggle('call', s.q.includes(+x.dataset.f)));
      await wait(170);
    }
    seen[k] = r;
    table();
    const n = Object.keys(seen).length;
    if (n < 3) fb.good(`The person on floor **${r.worst.f}** waited longest: ${r.worst.w} ticks. Now try another rule on the same calls.`);
    else {
      const near = seen.near;
      const sweep = seen.sweep;
      fb.good(calls === base
        ? `Compare the last column. **Nearest next** has the best average, but floor ${near.worst.f} waited ${near.worst.w} ticks because closer people kept calling. An average can hide a person. **Sweep** cut the longest wait to ${sweep.worst.w}. Real lifts build on the sweep idea, and so did many hard disks.`
        : `New crowd, new numbers. Nearest next had a longest wait of ${near.worst.w}; sweep had ${sweep.worst.w}. One test is never enough to judge a rule.`);
      done();
    }
  };
  table();
  root.append(h('div', { class: 'two lift' }, shaft, h('div', {},
    para('Eight neighbours call the lift at different moments. You choose the **rule**. Run all three and compare what is fair with what is fast.'),
    h('div', { class: 'stackbtn' }, ...rules.map(([k, n]) => btn(n, () => play(k), 'chip'))),
    h('div', { class: 'scroll' }, h('table', {}, h('thead', {}, h('tr', {}, ...['Rule', 'Floors moved', 'Average wait', 'Longest wait'].map((t) => h('th', { scope: 'col' }, t)))), rows)),
    btn('Try a different crowd', () => {
      run++;
      calls = Array.from({ length: 8 }, (_, i) => ({ t: i * 2 + Math.floor(Math.random() * 2), f: 1 + Math.floor(Math.random() * 10) }));
      for (const k in seen) delete seen[k];
      place(5);
      table();
      fb.good('New calls loaded. Run the three rules again. Does the same one still win?');
    }, 'quiet'))), fb);
};

/* ---------- Lift: door logic from gates ---------- */
SIMS.gates = (root, done, sid) => {
  const G = {
    AND: (a, b) => a && b, OR: (a, b) => a || b, XOR: (a, b) => a !== b,
    NAND: (a, b) => !(a && b), NOR: (a, b) => !(a || b),
  };
  const v = { b: true, x: false, w: false };
  let g1 = 'OR';
  let g2 = 'OR';
  const fb = feedback();
  const wire = h('div', { class: 'wire' });
  const body = h('tbody');
  const opt = (id, val, on) => {
    const s = h('select', { id, onchange: () => on(s.value) }, ...Object.keys(G).map((k) => h('option', { value: k }, k)));
    s.value = val;
    return s;
  };
  const out = (b, x, w) => G[g2](b, G[g1](x, w));
  const want = (b, x, w) => b && !x && !w;
  const sw = (k, label) => {
    const b = btn(label, () => { v[k] = !v[k]; b.setAttribute('aria-pressed', v[k]); draw(); }, 'switch');
    b.setAttribute('aria-pressed', v[k]);
    return b;
  };
  const door = h('div', { class: 'door' }, h('i'), h('i'));
  const draw = () => {
    door.classList.toggle('shut', out(v.b, v.x, v.w));
    wire.textContent = `${v.b ? 1 : 0} ${g2} ( ${v.x ? 1 : 0} ${g1} ${v.w ? 1 : 0} ) = ${out(v.b, v.x, v.w) ? '1, doors close' : '0, doors stay open'}`;
    let ok = 0;
    body.replaceChildren(...[0, 1, 2, 3, 4, 5, 6, 7].map((n) => {
      const [b, x, w] = [n & 4, n & 2, n & 1].map(Boolean);
      const y = out(b, x, w);
      const z = want(b, x, w);
      if (y === z) ok++;
      const now = b === v.b && x === v.x && w === v.w;
      return h('tr', { class: (y === z ? 'same' : 'diff') + (now ? ' now' : '') }, ...[b, x, w, y, z].map((q) => h('td', {}, q ? 1 : 0)), h('td', {}, y === z ? 'match' : 'differs'));
    }));
    if (ok === 8) {
      fb.good('All 8 rows match. **NOR** is 1 only when nothing is blocking and nobody is overloading. **AND** then waits for the button. You just designed safety hardware.');
      done();
    } else fb.hmm(`${ok} of 8 rows match. Find a row that differs and ask: would you want to be standing in that doorway?`);
  };
  root.append(h('div', { class: 'two' },
    h('div', {}, para('**The rule in words:** close the doors when the button is pressed, and nothing is blocking, and the lift is not overloaded.'),
      h('div', { class: 'stackbtn' }, sw('b', 'Button pressed'), sw('x', 'Something blocking'), sw('w', 'Overloaded')),
      h('div', { class: 'circuit' },
        h('label', { for: 'g1' }, 'Gate 1 joins blocking and overloaded'), opt('g1', g1, (x) => { g1 = x; draw(); }),
        h('label', { for: 'g2' }, 'Gate 2 joins the button and gate 1'), opt('g2', g2, (x) => { g2 = x; draw(); })),
      wire, door),
    h('div', { class: 'scroll' }, h('table', { class: 'truth' }, h('thead', {}, h('tr', {}, ...['Button', 'Block', 'Heavy', 'Yours', 'Wanted', ''].map((t) => h('th', { scope: 'col' }, t)))), body))), fb);
  draw();
};

/* ---------- Tiles: pixels, symmetry and bits ---------- */
SIMS.tile = (root, done, sid) => {
  const pal = ['#fff6dd', '#e8537f', '#138a7c', '#f3b229'];
  const names = ['cream', 'pink', 'jade', 'yellow'];
  const start = ['00000002', '00000022', '00110221', '00111211', '00011133', '02221333', '22113333', '21113331'];
  let cells = start.map((r) => r.split('').map(Number));
  let paint = 1;
  let sym = 'mirror';
  let down = false;
  let touched = 0;
  let modes = new Set();
  const fb = feedback();
  const grid = h('div', { class: 'pix', role: 'grid', 'aria-label': 'Tile corner, 8 by 8' });
  const cv = h('canvas', { width: 256, height: 256, class: 'wall', role: 'img', 'aria-label': 'Your tile repeated across a wall' });
  const bits = h('pre', { class: 'bits' });
  const at = (x, y) => {
    if (sym === 'mirror') return cells[y < 8 ? y : 15 - y][x < 8 ? x : 15 - x];
    if (sym === 'turn') {
      if (x < 8 && y < 8) return cells[y][x];
      if (x >= 8 && y < 8) return cells[15 - x][y];
      if (x >= 8) return cells[15 - y][15 - x];
      return cells[x][15 - y];
    }
    return cells[y % 8][x % 8];
  };
  const draw = () => {
    [...grid.children].forEach((b, i) => {
      const c = cells[Math.floor(i / 8)][i % 8];
      b.style.background = pal[c];
      b.setAttribute('aria-label', `row ${Math.floor(i / 8) + 1} column ${i % 8 + 1}, ${names[c]}`);
    });
    const g = cv.getContext('2d');
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      g.fillStyle = pal[at(x % 16, y % 16)];
      g.fillRect(x * 4, y * 4, 4, 4);
    }
    g.strokeStyle = 'rgba(16,48,45,.25)';
    for (let i = 1; i < 4; i++) {
      g.strokeRect(i * 64, -1, 0.01, 260);
      g.strokeRect(-1, i * 64, 260, 0.01);
    }
    bits.textContent = cells.map((r) => r.map((c) => c.toString(2).padStart(2, '0')).join(' ')).join('\n');
  };
  const put = (i) => {
    const y = Math.floor(i / 8);
    if (cells[y][i % 8] === paint) return;
    cells[y][i % 8] = paint;
    touched++;
    draw();
    check();
  };
  const check = () => {
    if (touched >= 6 && modes.size >= 2) {
      fb.good('Your corner is 64 pixels, 2 bits each: **128 bits**. The full tile has 256 pixels, which would need **512 bits**. By storing one corner and a rule, you kept a quarter of the data and lost nothing. That is **compression**, and tile makers knew the trick first.');
      done();
    } else if (touched >= 6) fb.hmm('Lovely. Now switch the **symmetry** and watch the same 128 bits make a different wall.');
  };
  for (let i = 0; i < 64; i++) {
    const b = h('button', { type: 'button', 'data-i': i, onclick: () => put(i) });
    grid.append(b);
  }
  grid.addEventListener('pointerdown', (e) => { down = true; if (e.target.dataset.i) { if (e.target.hasPointerCapture && e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId); put(+e.target.dataset.i); } });
  grid.addEventListener('pointermove', (e) => {
    if (!down) return;
    const t = document.elementFromPoint(e.clientX, e.clientY);
    if (t && t.parentNode === grid) put(+t.dataset.i);
  });
  for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) grid.addEventListener(ev, () => { down = false; });
  const pots = h('div', { class: 'pots', role: 'group', 'aria-label': 'Glaze' });
  pal.forEach((c, i) => {
    const b = h('button', { type: 'button', style: `background:${c}`, 'aria-pressed': i === paint, onclick: () => {
      paint = i;
      [...pots.children].forEach((x, j) => x.setAttribute('aria-pressed', j === i));
    } }, i.toString(2).padStart(2, '0'));
    b.setAttribute('aria-label', names[i] + ', code ' + i.toString(2).padStart(2, '0'));
    pots.append(b);
  });
  root.append(h('div', { class: 'three' },
    h('div', {}, h('b', {}, 'Paint one corner'), pots, grid, h('p', { class: 'row' },
      btn('Clear', () => { cells = cells.map((r) => r.map(() => 0)); draw(); }, 'quiet'),
      btn('Kaya\'s pattern', () => { cells = start.map((r) => r.split('').map(Number)); draw(); }, 'quiet'))),
    h('div', {}, h('b', {}, 'The wall it makes'), cv, picker('Symmetry', [['mirror', 'Mirror'], ['turn', 'Turn'], ['repeat', 'Repeat']], 'mirror', (x) => { sym = x; modes.add(x); draw(); check(); })),
    h('div', {}, h('b', {}, 'What the computer stores'), bits)), fb);
  draw();
};

/* ---------- Tiles: eight tiles, 256 numbers ---------- */
SIMS.bulbs = (root, done, sid) => {
  const on = Array(8).fill(false);
  const goals = [[5, 'Make **5**. Which two values add up to it?'], [42, 'Make **42**. Start with the biggest value that fits.'], [75, 'Make **75**, the number that stands for the letter K, for Kaya.']];
  let g = 0;
  const fb = feedback();
  const row = h('div', { class: 'bulbs' });
  const read = h('div', { class: 'numbers', role: 'status' });
  const ask = h('p', { class: 'ask' });
  const show = () => {
    const n = on.reduce((a, b, i) => a + (b ? 2 ** (7 - i) : 0), 0);
    [...row.children].forEach((b, i) => { b.setAttribute('aria-pressed', on[i]); b.lastChild.textContent = on[i] ? '1' : '0'; });
    const ch = n > 32 && n < 127 ? String.fromCharCode(n) : 'none';
    read.replaceChildren(...[['Everyday number', n], ['Hexadecimal', n.toString(16).toUpperCase().padStart(2, '0')], ['As a character', ch]].map(([a, b]) => h('div', {}, h('b', {}, b), h('span', {}, a))));
    if (g < goals.length && n === goals[g][0]) {
      g++;
      if (g === goals.length) {
        ask.textContent = 'All three made. Keep playing: what is the biggest number you can make?';
        fb.good('Each tile is worth double the one on its right. Eight tiles give 256 patterns, 0 to 255. The same pattern can be a number, a letter or a colour. **Meaning comes from the agreement**, and that agreement is called an encoding.');
        done();
      } else {
        ask.innerHTML = rich(goals[g][1]);
        fb.good('Got it.');
      }
    }
  };
  for (let i = 0; i < 8; i++) row.append(h('button', { type: 'button', 'aria-label': 'Tile worth ' + 2 ** (7 - i), onclick: () => { on[i] = !on[i]; show(); } }, h('small', {}, 2 ** (7 - i)), h('b', {}, '0')));
  ask.innerHTML = rich(goals[0][1]);
  root.append(ask, row, read, fb);
  show();
};

/* ---------- Phone: one instruction at a time ---------- */
SIMS.cpu = (root, done, sid) => {
  const ops = ['LOAD', 'ADD', 'SUB', 'STORE', 'REST', 'HALT'];
  const first = () => [['LOAD', 5], ['ADD', 6], ['REST', 0], ['STORE', 7], ['HALT', 0], 4, 2, 0];
  let mem = first();
  let pc = 0;
  let acc = 0;
  let phase = 0;
  let halted = false;
  let ran = false;
  let edited = false;
  let busy = false;
  const fb = feedback();
  const trays = h('div', { class: 'trays' });
  const chef = h('div', { class: 'chef' });
  const note = h('p', { class: 'note', role: 'status' });
  const word = (c) => (Array.isArray(c) ? c[0] + (c[0] === 'REST' || c[0] === 'HALT' ? '' : ' ' + c[1]) : String(c));
  const draw = (hot = -1) => {
    trays.replaceChildren(...mem.map((c, i) => {
      const kids = [h('small', {}, 'Tray ' + i)];
      if (Array.isArray(c)) {
        const s = h('select', { 'aria-label': `Tray ${i} instruction`, id: 'op' + i, onchange: () => { mem[i] = [s.value, c[1]]; edited = true; reset(); } }, ...ops.map((x) => h('option', { value: x }, x)));
        s.value = c[0];
        kids.push(s);
        if (!['REST', 'HALT'].includes(c[0])) {
          const n = h('select', { 'aria-label': `Tray ${i} address`, id: 'ad' + i, onchange: () => { mem[i] = [c[0], +n.value]; edited = true; reset(); } }, ...[5, 6, 7].map((x) => h('option', { value: x }, x)));
          n.value = c[1];
          kids.push(n);
        }
      } else kids.push(h('b', {}, '$' + c), h('small', {}, ['chicken rice', 'lime juice', 'answer'][i - 5]));
      return h('div', { class: (i === hot ? 'hot ' : '') + (i === pc && !halted ? 'pc' : '') + (Array.isArray(c) ? '' : ' data') }, ...kids);
    }));
    chef.replaceChildren(...[['Next tray (program counter)', pc], ['In the wok (accumulator)', '$' + acc]].map(([a, b]) => h('div', {}, h('b', {}, b), h('span', {}, a))));
  };
  const reset = () => { pc = 0; acc = 0; phase = 0; halted = false; mem[7] = 0; note.textContent = 'Ready. Press Step.'; draw(); };
  let cur = null;
  const step = () => {
    if (halted) return;
    if (phase === 0) {
      cur = mem[pc];
      if (!Array.isArray(cur)) {
        halted = true;
        fb.hmm('The chef reached tray ' + pc + ' and found a price where an instruction should be. Real processors crash this way too. Put HALT back.');
        return;
      }
      note.innerHTML = rich(`**Fetch.** The chef reads tray ${pc}: \`${word(cur)}\`.`);
      draw(pc);
      phase = 1;
    } else if (phase === 1) {
      const m = { LOAD: `take what is in tray ${cur[1]}`, ADD: `add tray ${cur[1]} to the wok`, SUB: `take tray ${cur[1]} away from the wok`, STORE: `put the wok's contents in tray ${cur[1]}`, REST: 'do nothing this turn', HALT: 'stop cooking' }[cur[0]];
      note.innerHTML = rich(`**Decode.** \`${word(cur)}\` means: ${m}.`);
      phase = 2;
    } else {
      const [op, a] = cur;
      if (op === 'LOAD') acc = mem[a];
      if (op === 'ADD') acc += mem[a];
      if (op === 'SUB') acc -= mem[a];
      if (op === 'STORE') mem[a] = acc;
      pc++;
      phase = 0;
      note.innerHTML = rich('**Execute.** Done. ' + (op === 'HALT' ? 'The kitchen stops.' : 'On to the next tray.'));
      if (op === 'HALT') {
        halted = true;
        pc--;
        finish();
      }
      draw(['LOAD', 'ADD', 'SUB', 'STORE'].includes(op) ? a : -1);
    }
  };
  const finish = () => {
    if (mem[7] === 8 && edited && mem[5] === 4 && mem[6] === 2) {
      fb.good('Tray 7 holds **$8**. You reprogrammed a processor. A phone does this same fetch, decode, execute loop billions of times a second, and every app you love is made of steps this small.');
      done();
    } else if (!ran) {
      ran = true;
      fb.good(`Tray 7 holds **$${mem[7]}**. **Your challenge:** Otah wants a lime juice too. Change one instruction so tray 7 ends with $8. Leave the prices alone.`);
    } else fb.hmm(`Tray 7 holds $${mem[7]}. You need $8. One tray is only resting.`);
  };
  const runAll = async () => {
    if (busy) return;
    busy = true;
    if (halted) reset();
    let n = 0;
    while (!halted && n++ < 40 && root.isConnected) {
      step();
      await wait(420);
    }
    busy = false;
  };
  root.append(h('div', { class: 'cpu' }, chef, trays), note, h('p', { class: 'row' }, btn('Step', () => { if (!busy) { if (halted) reset(); else step(); } }, 'go'), btn('Run all', runAll, 'chip'), btn('Start over', () => { if (busy) return; mem = first(); edited = false; reset(); fb.clear(); }, 'quiet')), fb);
  reset();
};
