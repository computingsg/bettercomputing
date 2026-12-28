// Interactives for the second turn of G0: pictures, examples, data and sensors. Loaded before js/g0.js.
ART['white card'] = '<rect x="-60" y="-75" width="120" height="150" rx="8" fill="#fff" stroke="#14233b" stroke-width="3"/>';
ART['red card'] = '<rect x="-60" y="-75" width="120" height="150" rx="8" fill="#d8402b" stroke="#14233b" stroke-width="3"/>';

// A grid of square buttons. cell(i) returns { on, label, dim }.
function tileGrid(w, n, cell, press, cls) {
  const el = h('div', { class: 'tiles ' + (cls || ''), style: `--w:${w}`, role: 'group' }, ...Array.from({ length: n }, (_, i) => h('button', { type: 'button', onclick: () => press(i) })));
  el.draw = () => [...el.children].forEach((b, i) => { const c = cell(i); b.setAttribute('aria-pressed', String(!!c.on)); b.setAttribute('aria-label', c.label); b.disabled = !!c.dim; });
  el.draw();
  return el;
}
const at = (i, w) => `Row ${Math.floor(i / w) + 1}, seat ${i % w + 1}`;

// Questions, one after another: a number (a) or a choice (o, with the right one first).
function questions(goals, done, end) {
  let g = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const slot = h('div', {});
  const right = () => { fb.good(goals[g].why); g++; draw(); if (g === goals.length) done(); };
  const draw = () => {
    const x = goals[g];
    ask.innerHTML = rich(x ? `**Question ${g + 1} of ${goals.length}.** ${x.q}` : `**All answered.** ${end || ''}`);
    slot.replaceChildren();
    if (!x) return;
    if (x.o) return slot.append(h('div', { class: 'choices' }, ...shuffle(x.o).map((t) => btn(t, () => (t === x.o[0] ? right() : fb.hmm(x.hint)), 'choice'))));
    const inp = h('input', { type: 'text', inputmode: 'numeric', 'aria-label': 'Your answer', autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') check(); } });
    const check = () => { const v = inp.value.replace(/[, ]/g, ''); if (v === '') return fb.hmm('Type a number first.'); if (+v === x.a) right(); else fb.hmm(x.hint); };
    slot.append(h('p', { class: 'row short' }, inp, btn('Check', check, 'go')));
  };
  draw();
  return h('div', {}, ask, slot, fb);
}

/* ---------- Hold up the cards. d: { rows: ['0110..'], given: [rows already up], wrong: [row, seat] } ---------- */
USE.cards = (root, d, done) => {
  const w = d.rows[0].length;
  const want = d.rows.join('');
  let now = d.rows.map((r, k) => (d.given.includes(k) ? r : '0'.repeat(w))).join('');
  let step = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const list = h('ol', { class: 'cardlist' }, ...d.rows.map((r) => h('li', {}, ...[...r].map((b) => h('span', {}, b)))));
  const bad = d.wrong[0] * w + d.wrong[1];
  const grid = tileGrid(w, w * d.rows.length, (i) => ({ on: now[i] === '1', label: `${at(i, w)}: ${now[i] === '1' ? 'red' : 'white'}` }), (i) => {
    if (step === 1) {
      if (i !== bad) return fb.hmm(`${at(i, w)} is right. Compare each row with its numbers.`);
      flip(i);
      fb.good('Found. One wrong number changed one pixel, and nothing else.');
      step = 2;
      title();
      return done();
    }
    fb.clear();
    flip(i);
  }, 'red');
  const flip = (i) => { now = now.slice(0, i) + (now[i] === '1' ? '0' : '1') + now.slice(i + 1); grid.draw(); };
  const title = () => { ask.innerHTML = rich(['**Task 1 of 2.** Follow the numbers for the empty rows. Tap a seat to turn its card.', '**Task 2 of 2.** The class held up the cards again, but one person made a mistake. Find that seat.', '**Both tasks complete.** Step back from the screen, and look again.'][step]); };
  const go = btn('Check the picture', () => {
    if (step) return;
    const miss = d.rows.map((r, k) => (now.slice(k * w, k * w + w) === r ? 0 : k + 1)).filter(Boolean);
    if (miss.length) return fb.hmm(`Look again at row ${miss[0]}. Read its numbers from left to right.`);
    fb.good('It is a smile, made of 64 people who only knew their own number.');
    step = 1;
    go.hidden = true;
    now = want;
    flip(bad);
    title();
  }, 'go');
  root.append(ask, h('div', { class: 'cardshow' }, list, grid), h('p', { class: 'row' }, go), fb);
  title();
};

/* ---------- One byte, one shade. d: { goals: [{ q, ok(n), why, hint }] } ---------- */
USE.shade = (root, d, done) => {
  let n = 200;
  const row = h('div', { class: 'bitrow' });
  const box = h('div', { class: 'shade' });
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.ok(n) })), done, 'Two people read out any eight bits. Predict the shade before you make it.');
  const draw = () => {
    row.replaceChildren(...[128, 64, 32, 16, 8, 4, 2, 1].map((p, k) => h('button', { type: 'button', 'aria-pressed': n & p ? 'true' : 'false', 'aria-label': `Bit worth ${p}: ${n & p ? 1 : 0}`, onclick: () => { n ^= p; t.fb.clear(); draw(); row.children[k].focus(); } }, h('small', {}, p), ' ', h('b', {}, n & p ? 1 : 0))));
    box.replaceChildren(h('i', { style: `background:rgb(${n},${n},${n})` }), h('b', {}, String(n)), h('span', {}, n.toString(2).padStart(8, '0')));
  };
  draw();
  root.append(t.ask, row, box, h('p', { class: 'row' }, btn('Check this shade', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- The same picture on finer and finer grids. d: { goals } ---------- */
USE.detail = (root, d, done) => {
  const S = 256;
  const full = h('canvas', { width: S, height: S });
  const c = full.getContext('2d');
  c.fillStyle = '#e8e8e8'; c.fillRect(0, 0, S, S);
  c.fillStyle = '#888'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.fill();
  c.fillStyle = '#fff'; for (const x of [92, 164]) { c.beginPath(); c.arc(x, 100, 20, 0, 7); c.fill(); }
  c.fillStyle = '#111'; for (const x of [97, 169]) { c.beginPath(); c.arc(x, 102, 9, 0, 7); c.fill(); }
  c.strokeStyle = '#111'; c.lineWidth = 11; c.lineCap = 'round'; c.beginPath(); c.arc(128, 128, 60, 0.35, 2.8); c.stroke();
  const out = h('canvas', { width: S, height: S, role: 'img', class: 'detail' });
  const info = h('div', { class: 'numbers', role: 'status' });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Grid size' });
  const show = (w) => {
    const s = h('canvas', { width: w, height: w });
    const x = s.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(full, 0, 0, w, w);
    const o = out.getContext('2d');
    o.imageSmoothingEnabled = false;
    o.drawImage(s, 0, 0, S, S);
    out.setAttribute('aria-label', `A smiling face drawn with ${w} by ${w} squares`);
    seg.replaceChildren(...[8, 16, 32, 64, 128].map((k) => h('button', { type: 'button', 'aria-pressed': String(k === w), onclick: () => show(k) }, `${k} by ${k}`)));
    info.replaceChildren(h('div', {}, h('b', {}, `${w} rows`), h('span', {}, `of ${w} people`)));
  };
  show(8);
  root.append(seg, h('div', { class: 'split' }, h('div', {}, out, info), questions(d.goals, done)));
};

/* ---------- A table with gaps. d: { heads, rows: [[text or { a, o? }]], why, hint } ---------- */
USE.fill = (root, d, done, id) => {
  const F = [];
  const fb = feedback();
  const cell = (c, r, k) => {
    if (typeof c === 'string') return c;
    const name = `${d.heads[k]}, ${r[0]}`;
    const el = c.o ? h('select', { 'aria-label': name }, h('option', { value: '' }, 'Choose'), ...c.o.map((o) => h('option', { value: o }, o))) : h('input', { type: 'text', inputmode: 'numeric', 'aria-label': name, autocomplete: 'off', size: 5 });
    F.push([el, c.a, r[0]]);
    el.addEventListener('input', () => { el.removeAttribute('aria-invalid'); fb.clear(); });
    return el;
  };
  root.append(h('div', { class: 'scroll' }, h('table', { class: 'plain filltab' }, h('thead', {}, h('tr', {}, ...d.heads.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...d.rows.map((r) => h('tr', {}, ...r.map((c, k) => h('td', {}, cell(c, r, k)))))))),
    h('p', { class: 'row' }, btn('Check the table', () => {
      const bad = F.filter(([el, a]) => { const no = el.value.trim() !== a; if (no) el.setAttribute('aria-invalid', 'true'); return no; });
      if (bad.length) return fb.hmm(`${F.length - bad.length} of ${F.length} are right. Start with "${bad[0][2]}". ${d.hint}`);
      fb.good(d.why);
      done();
    }, 'go')), fb);
};

const mini5 = (bits) => h('span', { class: 'mini5', 'aria-hidden': 'true' }, ...[...bits].map((b) => h('i', { class: b === '1' ? 'on' : '' })));
/* ---------- The closest example decides. d: { ex: [[label, bits]], extra, tests } ---------- */
const farOf = (a, b) => [...a].filter((x, i) => x !== b[i]).length;
const nearestOf = (E, bits) => E.map((e) => [farOf(e[1], bits), e]).sort((a, b) => a[0] - b[0])[0];
USE.nearest = (root, d, done) => {
  const E = [...d.ex.map((e) => ({ e, on: true })), ...d.extra.map((e) => ({ e, on: false, late: true }))];
  let added = false;
  let mine = '0'.repeat(25);
  const pic = mini5;
  const live = () => E.filter((x) => x.on).map((x) => x.e);
  const score = () => d.tests.filter(([l, b]) => live().length && nearestOf(live(), b)[1][0] === l).length;
  let tested = false;
  const exBox = h('div', { class: 'exs' });
  const teBox = h('div', { class: 'exs' });
  const own = h('p', { role: 'status' });
  const G = [
    { q: 'Test the learner on four new drawings.', ok: () => tested && !added && score() === 4, hint: 'Press "Test it". Keep all four examples switched on.', why: 'It got 4 out of 4. The drawings are new, but each one is close to an example with the right label.' },
    { q: 'Somebody sends three more examples. Add them, then test it again.', ok: () => tested && added && E.every((x) => x.on), hint: 'Press "Add three examples", then "Test it".', why: 'It has more examples, and it is worse: 2 out of 4. More data is not always better data.' },
    { q: 'Look at the labels. Switch off **only** the examples that teach something wrong, then test it again.', ok: () => tested && added && score() === 4 && E.filter((x) => !x.on).length === 2 && E[6].on, hint: 'Does the label under each drawing match what you see? An unusual 7 is still a 7.', why: 'It is back to 4 out of 4. You kept the 7 with a line through it, because its label is right.' },
    { q: 'Draw something that is **not** a number, such as a face, and ask the learner.', ok: () => asked, hint: 'Tap the squares, then press "What is this?"', why: 'It gave an answer anyway. It has no way to say "I do not know", unless people build one.' },
  ];
  let asked = false;
  const t = tasks(root, G, done, 'Try to draw a 1 that it calls a 7.');
  const draw = (res) => {
    exBox.replaceChildren(...E.filter((x) => !x.late || added).map((x, i) => h('button', { type: 'button', 'aria-pressed': String(x.on), 'aria-label': `Example ${i + 1}, labelled ${x.e[0]}: ${x.on ? 'used' : 'not used'}`, onclick: () => { x.on = !x.on; tested = false; t.fb.clear(); draw(); exBox.children[i].focus(); } }, pic(x.e[1]), h('b', {}, `"${x.e[0]}"`), h('small', {}, x.on ? 'Used' : 'Off'))));
    teBox.replaceChildren(...d.tests.map(([l, b]) => { const r = res && live().length ? nearestOf(live(), b) : null; const ok = r && r[1][0] === l; return h('div', { class: r ? (ok ? 'yes' : 'no') : '' }, pic(b), h('b', {}, r ? `Says ${r[1][0]}` : '?'), h('small', {}, r ? `${ok ? '✓' : '✕'} It is a ${l}` : 'Not tested')); }));
  };
  const add = btn('Add three examples', () => { added = true; E.forEach((x) => { x.on = true; }); add.hidden = true; tested = false; draw(); t.fb.clear(); }, 'chip');
  const pad = tileGrid(5, 25, (i) => ({ on: mine[i] === '1', label: `${at(i, 5).replace('seat', 'square')}: ${mine[i] === '1' ? 'filled' : 'empty'}` }), (i) => { mine = mine.slice(0, i) + (mine[i] === '1' ? '0' : '1') + mine.slice(i + 1); own.textContent = ''; pad.draw(); }, 'five');
  draw();
  root.append(t.ask, h('p', {}, h('b', {}, 'Examples it learned from'), '. Tap one to switch it on or off.'), exBox, h('p', {}, h('b', {}, 'New drawings')), teBox,
    h('p', { class: 'row' }, btn('Test it', () => { tested = true; draw(true); if (!live().length) return t.fb.hmm('With no examples, it knows nothing at all.'); if (t.n() < 3) t.check(); }, 'go'), add, t.hint), t.fb,
    h('div', { class: 'padbox' }, h('div', {}, h('p', {}, h('b', {}, 'Your drawing')), pad), h('div', {}, btn('What is this?', () => {
      if (!mine.includes('1')) { own.textContent = 'Draw something first.'; return; }
      if (!live().length) { own.textContent = 'It has no examples to compare with.'; return; }
      const [n, e] = nearestOf(live(), mine);
      own.textContent = `It says ${e[0]}. The closest example differs in ${n} of 25 squares.`;
      asked = true;
      if (t.n() === 3) t.check();
    }, 'chip'), own)));
};

/* ---------- Which object was added to the photo? ---------- */
USE.spot = (root, d, done) => {
  const fb = feedback();
  const sh = (x, w, dir = 1) => `<path d="M${x - w} 250h${2 * w}l${dir * 74} 34h${-2 * w}z" fill="#2c4a22" opacity=".5"/>`;
  const T = { flag: ['The flagpole', 'Its shadow falls to the right, away from the sun.'], tent: ['The tent', ''], pupil: ['The pupil', 'The shadow is on the right, like the shadow of the flagpole.'], tree: ['The tree', 'Its shadow falls to the right as well. It is real.'] };
  const press = (k) => {
    if (k !== 'tent') return fb.hmm(`${T[k][1]} Look at the sun, then compare all four shadows.`);
    fb.good('The sun is on the left, so every shadow should fall to the right. The shadow of the tent falls to the left. Shadows, reflections and edges can give an edit away. But a careful edit may show nothing, so also ask **who sent it**, and **where it first appeared**.');
    done();
  };
  const fig = h('div', { class: 'fig spotfig', html: `<svg viewBox="0 0 640 320" role="img" aria-label="A school field. The sun is on the left. The shadows of the flagpole, the pupil and the tree fall to the right. The shadow of the tent falls to the left."><rect width="640" height="320" fill="#a9d8ef"/><circle cx="60" cy="52" r="28" fill="#ffd34d"/><rect y="205" width="640" height="115" fill="#6cae58"/>${sh(130, 4)}${sh(290, 48, -1)}${sh(420, 11)}${sh(530, 34)}<g data-k="flag"><rect x="126" y="80" width="8" height="172" fill="#eee" stroke="#14233b"/><path d="M134 84h62v38h-62z" fill="#d8402b" stroke="#14233b"/></g><g data-k="tent"><path d="M230 250l60-90 60 90z" fill="#ffc02e" stroke="#14233b" stroke-width="2"/><path d="M276 250l14-46 14 46z" fill="#14233b"/></g><g data-k="pupil"><circle cx="420" cy="184" r="13" fill="#c98f62" stroke="#14233b"/><path d="M407 198h26l3 32h-32z" fill="#13837a" stroke="#14233b"/><path d="M410 230h8v22h-8zM422 230h8v22h-8z" fill="#14233b"/></g><g data-k="tree"><rect x="522" y="176" width="16" height="76" fill="#7a4f2a"/><circle cx="530" cy="142" r="48" fill="#2f7d43" stroke="#14233b"/></g></svg>` });
  fig.addEventListener('click', (e) => { const g = e.target.closest('[data-k]'); if (g) press(g.dataset.k); });
  root.append(fig, h('p', { class: 'row' }, ...Object.entries(T).map(([k, [n]]) => btn(n, () => press(k), 'chip'))), fb);
};

/* ---------- Three frames of a card show, saved in the student's book ---------- */
const miniFrame = (bits) => h('span', { class: 'mini8', 'aria-hidden': 'true' }, ...[...bits].map((b) => h('i', { class: b === '1' ? 'on' : '' })));
USE.show3 = (root, d, done) => {
  const v = Object.assign({ f: ['', '', ''].map(() => '0'.repeat(64)), who: '', credit: '', said: '', change: '' }, store.s.notes.show);
  let k = 0;
  let timer = 0;
  const fb = feedback();
  const keep = () => { store.s.notes.show = v; store.save(); };
  const stop = () => { clearInterval(timer); timer = 0; play.textContent = 'Play the show'; };
  const grid = tileGrid(8, 64, (i) => ({ on: v.f[k][i] === '1', label: `Frame ${k + 1}, ${at(i, 8)}: ${v.f[k][i] === '1' ? 'red' : 'white'}` }), (i) => { stop(); const b = v.f[k]; v.f[k] = b.slice(0, i) + (b[i] === '1' ? '0' : '1') + b.slice(i + 1); keep(); grid.draw(); }, 'red');
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Frame' });
  const go = (n) => { k = n; grid.draw(); seg.replaceChildren(...[0, 1, 2].map((i) => h('button', { type: 'button', 'aria-pressed': String(i === k), onclick: () => { stop(); go(i); } }, `Frame ${i + 1}`))); };
  const play = btn('Play the show', () => { if (timer) return stop(); play.textContent = 'Stop'; go(0); timer = setInterval(() => { if (!grid.isConnected) return stop(); go((k + 1) % 3); }, 900); }, 'go');
  const field = (key, label, eg) => h('label', { for: `w-${key}` }, h('b', {}, label), h('input', { type: 'text', id: `w-${key}`, value: v[key], placeholder: eg, autocomplete: 'off', oninput: (e) => { v[key] = e.target.value; keep(); } }));
  go(0);
  root.append(seg, grid, h('p', { class: 'row' }, play, btn('Copy the frame before', () => { stop(); if (!k) return fb.hmm('Frame 1 has no frame before it.'); v.f[k] = v.f[k - 1]; keep(); grid.draw(); }, 'chip'), btn('Clear this frame', () => { stop(); v.f[k] = '0'.repeat(64); keep(); grid.draw(); }, 'quiet')),
    h('div', { class: 'kit' }, field('who', 'Who is it for?', 'For example, parents in the back row'), field('credit', 'Who helped, or whose idea did you use?', 'Names and sources, or "my own idea"'), field('said', 'What did a viewer say?', 'Their words, not yours'), field('change', 'What did you change because of it?', 'One thing')),
    h('p', { class: 'row' }, btn('Is the show finished?', () => {
      const few = v.f.findIndex((b) => b.split('1').length < 4);
      if (few >= 0) return fb.hmm(`Frame ${few + 1} is almost empty. Give it at least three red cards.`);
      if (new Set(v.f).size < 3) return fb.hmm('Two frames are the same. Something should change every time.');
      const miss = [['who', 'who it is for'], ['credit', 'who helped'], ['said', 'what a viewer said'], ['change', 'what you changed']].filter(([x]) => v[x].trim().length < 3).map((x) => x[1]);
      if (miss.length) return fb.hmm(`You still need to write ${miss.join(', ')}.`);
      fb.good('It has an audience, a credit, and a second version. It is saved in your ' + BOOK + '.');
      done();
    }, 'chip')), fb);
};

// Two bars on an axis that starts at s.
function barSvg([a, b], s, top = 10, unit = 'hours') {
  const y = (v) => 250 - ((v - s) / (top - s)) * 220;
  const ticks = Array.from({ length: 5 }, (_, i) => s + (i * (top - s)) / 4);
  return `<svg viewBox="0 0 420 300" class="axisfig" role="img" aria-label="Bar chart. The axis starts at ${s}. ${a[0]} ${a[1]}, ${b[0]} ${b[1]}.">${ticks.map((v) => `<path d="M50 ${y(v)}H400" stroke="var(--line)"/><text x="42" y="${y(v) + 5}" text-anchor="end">${+v.toFixed(1)}</text>`).join('')}${[a, b].map((x, i) => `<rect x="${95 + i * 160}" y="${y(x[1])}" width="90" height="${250 - y(x[1])}" fill="#1f5fae"/><text x="${140 + i * 160}" y="${y(x[1]) - 8}" text-anchor="middle" font-weight="800">${x[1]} ${unit}</text><text x="${140 + i * 160}" y="274" text-anchor="middle">${x[0]}</text>`).join('')}<path d="M50 250H400" stroke="var(--ink)" stroke-width="2"/></svg>`;
}
/* ---------- Where does the axis start? d: { bars: [[name, value]], goals: [{ q, ok(ratio, start), why, hint }] } ---------- */
USE.axis = (root, d, done, id) => {
  let s = 4;
  const top = 10;
  const fig = h('div', { class: 'fig' });
  const [a, b] = d.bars;
  const ratio = () => (b[1] - s) / (a[1] - s);
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.ok(ratio(), s) })), done, 'Which version would a newspaper choose? Which would you?');
  const read = h('p', { role: 'status' });
  const draw = () => {
    fig.innerHTML = barSvg(d.bars, s, top);
    read.innerHTML = rich(`The second bar looks **${ratio().toFixed(1)} times** as tall. The number is **${(b[1] / a[1]).toFixed(1)} times** as large.`);
  };
  const out = h('output', {}, String(s));
  draw();
  root.append(t.ask, h('div', { class: 'split' }, fig, h('div', {}, h('label', { for: 'ax-' + id }, 'The axis starts at ', out, h('input', { type: 'range', id: 'ax-' + id, min: 0, max: 6.8, step: 0.2, value: s, oninput: (e) => { s = Math.round(+e.target.value * 10) / 10; out.textContent = s; t.fb.clear(); draw(); } })), read, h('p', { class: 'row' }, btn('Check my chart', () => t.check(), 'go'), t.hint), t.fb)));
};

/* ---------- Three lines on one chart, with questions. d: { t, lines: [[name, values]], goals } ---------- */
USE.loggers = (root, d, done) => {
  const lo = 28;
  const hi = 42;
  const X = (i) => 50 + i * 55;
  const Y = (v) => 250 - ((v - lo) / (hi - lo)) * 225;
  const C = [['#c8402b', ''], ['#2f8f5b', '9 5'], ['#2f80d0', '3 4']];
  const fig = h('div', { class: 'fig', html: `<svg viewBox="0 0 470 300" class="axisfig" role="img" aria-label="Line chart from 10:00 to 11:00. ${d.lines.map(([n, V]) => `${n}: ${V.join(', ')}`).join('. ')}.">${[28, 30, 32, 34, 36, 38, 40, 42].map((v) => `<path d="M50 ${Y(v)}H380" stroke="var(--line)"/><text x="42" y="${Y(v) + 5}" text-anchor="end">${v}</text>`).join('')}${d.t.map((x, i) => (i % 2 ? '' : `<text x="${X(i)}" y="274" text-anchor="middle">${x}</text>`)).join('')}${d.lines.map(([n, V], k) => `<path d="M${V.map((v, i) => `${X(i)} ${Y(v)}`).join('L')}" fill="none" stroke="${C[k][0]}" stroke-width="3" stroke-dasharray="${C[k][1]}"/>${V.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="4" fill="${C[k][0]}"/>`).join('')}<text x="390" y="${Y(V.at(-1)) + 5}" font-weight="800">${n}</text>`).join('')}<text x="50" y="16">°C</text></svg>` });
  root.append(fig, h('details', { class: 'ways' }, h('summary', {}, 'Show the readings as a table'), h('div', { class: 'scroll' }, h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...['Time', ...d.lines.map((l) => l[0])].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...d.t.map((x, i) => h('tr', {}, h('td', {}, x), ...d.lines.map((l) => h('td', {}, String(l[1][i]))))))))), questions(d.goals, done));
};

/* ---------- Write a short page, saved in the student's book. d: { key, fields: [[key, label, example, fewest words]], good } ---------- */
USE.page = (root, d, done, id) => {
  const v = store.s.notes[d.key] || {};
  const fb = feedback();
  root.append(...d.fields.map(([k, label, eg]) => h('label', { class: 'saybox', for: `p-${id}-${k}` }, h('b', {}, label), h('textarea', { id: `p-${id}-${k}`, rows: 2, placeholder: eg, oninput: (e) => { v[k] = e.target.value; store.s.notes[d.key] = v; store.save(); } }, v[k] || ''))),
    h('p', { class: 'row' }, btn('Check that nothing is missing', () => {
      const bad = d.fields.find(([k, , , n]) => (v[k] || '').trim().split(/\s+/).filter(Boolean).length < n);
      if (bad) return fb.hmm(`"${bad[1]}" needs a little more. Write at least ${bad[3]} words.`);
      fb.good(d.good);
      done();
    }, 'go')), fb);
};
