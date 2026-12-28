// Interactives for spreadsheets, documents, graphics and media. Content comes from each level's topics.js.

// One task after another. goals: { q, hint, why, ok() }. Returns { check, hint, n }.
function tasks(root, goals, done, end) {
  let g = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const show = () => { ask.innerHTML = rich(g < goals.length ? `**Task ${g + 1} of ${goals.length}.** ${goals[g].q}` : `**All tasks complete.** ${end || ''}`); };
  show();
  return { ask, fb, n: () => g, hint: btn('Give me a hint', () => { if (g < goals.length) fb.hmm(goals[g].hint); }, 'quiet'), check(quiet) {
    if (g >= goals.length) return false;
    if (goals[g].ok()) { fb.good(goals[g].why); g++; show(); if (g === goals.length) done(); return true; }
    if (!quiet) fb.hmm(goals[g].hint);
    return false;
  } };
}

/* ---------- Put in order. d: { items (in the right order), hint, why } ---------- */
USE.order = (root, d, done) => {
  let L;
  do L = shuffle(d.items); while (L.every((x, i) => x === d.items[i]));
  const fb = feedback();
  const ol = h('ol', { class: 'order' });
  const move = (i, by) => { const j = i + by; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; fb.clear(); draw(); ol.children[j].querySelector(by < 0 ? 'button' : 'button:last-of-type').focus(); };
  const draw = () => ol.replaceChildren(...L.map((t, i) => h('li', {}, h('span', { html: rich(t) }), h('button', { type: 'button', class: 'mini', 'aria-label': `Move up: ${t}`, onclick: () => move(i, -1) }, '↑'), h('button', { type: 'button', class: 'mini', 'aria-label': `Move down: ${t}`, onclick: () => move(i, 1) }, '↓'))));
  root.append(ol, h('p', { class: 'row' }, btn('Check the order', () => {
    const n = L.findIndex((x, i) => x !== d.items[i]);
    if (n < 0) { fb.good(d.why); done(); } else fb.hmm(`${n ? `The first ${n === 1 ? 'step is' : n + ' steps are'} right. ` : ''}${d.hint}`);
  }, 'go')), fb);
  draw();
};

/* ---------- Spreadsheet tasks. d: { cells, cols, rows, copy, heads, goals: [[cell, question, [[changes, answer], ...], why, hint, must?]] } ---------- */
USE.sheet = (root, d, done, id) => {
  const cells = { ...d.cells };
  const T = (over, k) => { try { return calcAll({ ...cells, ...over })(k); } catch (e) { return NaN; } };
  const near = (a, b) => (typeof a === 'number' && typeof b === 'number' ? Math.abs(a - b) < 0.005 : a === b);
  let sheet;
  const G = d.goals.map(([cell, q, tests, why, hint, must]) => ({ q, hint, why, cell, ok: () => String(cells[cell] || '')[0] === '=' && tests.every(([over, want, at]) => near(T(over, at || cell), want)) && (!must || must.test(cells[cell])) }));
  const t = tasks(root, G, done, d.end || 'Change any value and watch the results follow.');
  sheet = sheetUI(cells, { cols: d.cols, rows: d.rows, copy: d.copy, start: d.goals[0][0], id: `s-${id}-${d.id}`, head: (c, n) => d.heads.includes(c) || d.heads.includes(String(n)) || d.heads.includes(c + n) }, (sel, v) => {
    t.fb.clear();
    if (v[0] === '=') { try { calcAll(cells)(sel); } catch (e) { return t.fb.hmm(e.message.replace(/</g, '&lt;') + '.'); } }
    const g = G[t.n()];
    if (!g) return;
    if (t.check(true)) { const next = G[t.n()]; if (next) sheet.choose(next.cell); } else if (sel[0] === g.cell[0]) t.fb.hmm(v[0] === '=' ? g.hint : 'Start with `=` so that the cell calculates.');
  });
  root.append(t.ask, sheet, h('p', { class: 'row' }, t.hint), t.fb);
};

/* ---------- Conditional formatting and data validation. d: { mode, label, items, goals: [{ q, want, why, hint }] } ---------- */
const RULES = { 'greater than': (v, a) => v > a, 'less than': (v, a) => v < a, 'equal to': (v, a) => v === a, 'between': (v, a, b) => v >= a && v <= b, 'not between': (v, a, b) => v < a || v > b };
USE.rule = (root, d, done, id) => {
  id += '-' + (d.mode || 'mark'); // one topic can have both kinds
  const valid = d.mode === 'valid';
  const op = h('select', { id: `ru-${id}`, onchange: () => { two.hidden = !op.value.includes('between'); } }, ...Object.keys(RULES).map((k) => h('option', { value: k }, k)));
  const a = h('input', { type: 'number', 'aria-label': 'Value' });
  const b = h('input', { type: 'number', 'aria-label': 'Second value' });
  const two = h('span', { class: 'row', hidden: true }, 'and', b);
  const grid = h('div', { class: 'rule' });
  const hit = (v) => op.value.includes('between') ? a.value !== '' && b.value !== '' && RULES[op.value](v, +a.value, +b.value) : a.value !== '' && RULES[op.value](v, +a.value);
  const draw = (on) => grid.replaceChildren(...d.items.map(([n, v]) => { const y = on && hit(v); return h('div', { class: on ? (valid ? (y ? 'yes' : 'no') : y ? 'hot' : '') : '' }, h('span', {}, n), h('b', {}, v), on && valid ? h('small', {}, y ? 'Accepted' : 'Rejected') : on && y ? h('small', {}, 'Highlighted') : ''); }));
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => d.items.every(([, v]) => hit(v) === g.want(v)) && (g.extra || []).every((v) => hit(v) === g.want(v)) })), done, d.end);
  draw(false);
  root.append(t.ask, h('p', { class: 'row' }, h('label', { for: `ru-${id}` }, valid ? `Accept ${d.label} if it is` : `Highlight ${d.label} if it is`), op, a, two), h('p', { class: 'row' }, btn('Apply the rule', () => { draw(true); t.check(); }, 'go'), t.hint), grid, t.fb);
};

/* ---------- Sort and filter. d: { heads, rows, goals: [{ q, a, why, hint }] } ---------- */
USE.sift = (root, d, done, id) => {
  let sort = null;
  const F = d.heads.map(() => '');
  const table = h('div', { class: 'scroll' });
  const draw = () => {
    let R = d.rows.filter((r) => r.every((v, i) => { const f = F[i]; if (!f) return true; const m = f.match(/^([<>])(.*)$/); return m ? (m[1] === '<' ? v < +m[2] : v > +m[2]) : String(v) === f; }));
    if (sort) R = R.slice().sort((x, y) => (x[sort[0]] < y[sort[0]] ? -1 : x[sort[0]] > y[sort[0]] ? 1 : 0) * sort[1]);
    table.replaceChildren(h('table', { class: 'plain sift' }, h('thead', {}, h('tr', {}, ...d.heads.map((n, i) => h('th', { scope: 'col', 'aria-sort': sort && sort[0] === i ? (sort[1] > 0 ? 'ascending' : 'descending') : 'none' }, h('button', { type: 'button', onclick: () => { sort = [i, sort && sort[0] === i ? -sort[1] : 1]; draw(); } }, n + (sort && sort[0] === i ? (sort[1] > 0 ? ' ▲' : ' ▼') : ''))))),
      h('tr', {}, ...d.heads.map((n, i) => h('td', {}, h('select', { 'aria-label': `Filter ${n}`, onchange: (e) => { F[i] = e.target.value; draw(); } }, h('option', { value: '' }, 'All'), ...(d.limits && d.limits[i] ? d.limits[i] : [...new Set(d.rows.map((r) => String(r[i])))].sort()).map((v) => h('option', { value: v, selected: F[i] === v }, v))))))),
    h('tbody', {}, ...R.map((r) => h('tr', {}, ...r.map((v) => h('td', {}, v)))))), h('p', { class: 'small', role: 'status' }, `Showing ${R.length} of ${d.rows.length} rows.`));
  };
  const inp = h('input', { type: 'text', id: 'sf-' + id, autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') t.check() && (inp.value = ''); } });
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => norm(inp.value) === norm(g.a) })), done, d.end);
  draw();
  root.append(t.ask, table, h('p', { class: 'row' }, h('label', { for: 'sf-' + id }, 'Answer'), inp, btn('Check', () => { if (t.check()) inp.value = ''; }, 'go'), t.hint), t.fb);
};

/* ---------- Vector drawing. d: { goals: [{ q, test(shapes), why, hint }] } ---------- */
const SHAPES = { circle: (o) => `<ellipse rx="${o.w / 2}" ry="${o.h / 2}"/>`, rectangle: (o) => `<rect x="${-o.w / 2}" y="${-o.h / 2}" width="${o.w}" height="${o.h}"/>`, triangle: (o) => `<path d="M0 ${-o.h / 2}L${o.w / 2} ${o.h / 2}H${-o.w / 2}z"/>`, star: (o) => `<path d="M${Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.2 : 0.5; const t = Math.PI * i / 5; return `${(o.w * r * Math.sin(t)).toFixed(1)} ${(-o.h * r * Math.cos(t)).toFixed(1)}`; }).join('L')}z"/>` };
let vecId = 0;
function vecShape(o, sel) {
  const place = `translate(${o.x} ${o.y}) rotate(${o.a || 0}) scale(${o.flip ? -1 : 1} 1)`;
  if (!o.of) return `<g transform="${place}" fill="${o.fill}" fill-opacity="${o.op ?? 1}" stroke="${sel ? '#14233b' : 'none'}" stroke-width="2.5" stroke-dasharray="6 5">${SHAPES[o.kind](o)}</g>`;
  const solid = (x, c) => vecShape({ ...x, fill: c, op: 1 });
  const [a, b] = o.of;
  const i = 'vm' + ++vecId;
  const M = { unite: solid(a, '#fff') + solid(b, '#fff'), subtract: solid(a, '#fff') + solid(b, '#000'), intersect: '' }[o.merge];
  const mask = o.merge === 'intersect' ? `<mask id="${i}b" maskUnits="userSpaceOnUse" x="-400" y="-400" width="1200" height="1100">${solid(b, '#fff')}</mask><mask id="${i}" maskUnits="userSpaceOnUse" x="-400" y="-400" width="1200" height="1100"><g mask="url(#${i}b)">${solid(a, '#fff')}</g></mask>` : `<mask id="${i}" maskUnits="userSpaceOnUse" x="-400" y="-400" width="1200" height="1100">${M}</mask>`;
  return `<g transform="translate(${o.x} ${o.y})" ${sel ? 'opacity=".75"' : ''}>${mask}<rect x="-400" y="-400" width="1200" height="1100" fill="${o.fill}" mask="url(#${i})"/></g>`;
}
USE.vector = (root, d, done) => {
  // d.work and d.save: a practical paper keeps the drawing and gives no feedback.
  let L = d.work ? d.work.L : [];
  let sel = [];
  let n = d.work ? d.work.n : 0;
  const pic = h('div', { class: 'stage vec' });
  if (d.back) pic.style.background = d.back;
  const layers = h('ol', { class: 'layers', 'aria-label': 'Objects, front first' });
  const props = h('div', { class: 'props' });
  const one = () => (sel.length === 1 ? L.find((o) => o.id === sel[0]) : null);
  const draw = () => {
    pic.innerHTML = `<svg viewBox="0 0 400 300" role="img" aria-label="Drawing with ${L.length} objects">${L.map((o) => `<g data-o="${o.id}">${vecShape(o, sel.includes(o.id))}</g>`).join('')}</svg>`;
    layers.replaceChildren(...L.slice().reverse().map((o) => h('li', {}, h('button', { type: 'button', 'aria-pressed': String(sel.includes(o.id)), onclick: () => toggle(o.id) }, h('i', { style: `background:${o.fill}` }), o.name))));
    if (d.work) { Object.assign(d.work, { L, n }); d.save(); }
  };
  const range = (o, label, k, lo, hi) => h('label', { class: 'dial' }, label, h('input', { type: 'range', min: lo, max: hi, value: o[k] ?? 0, oninput: (e) => { o[k] = +e.target.value; draw(); } }));
  const panel = () => {
    const o = one();
    props.replaceChildren(...(!L.length ? [h('p', { class: 'small' }, 'Add a shape to begin.')] : !sel.length ? [h('p', { class: 'small' }, 'Select an object in the list, or tap it in the picture.')] : sel.length === 2 ? [h('p', { class: 'row' }, h('b', {}, 'Merge the two shapes:'), ...['unite', 'subtract', 'intersect'].map((m) => btn(m[0].toUpperCase() + m.slice(1), () => {
      const two = L.filter((x) => sel.includes(x.id));
      const back = two[0];
      const at = L.indexOf(back);
      L = L.filter((x) => !two.includes(x));
      const w = { id: ++n, name: `${m} ${n}`, merge: m, of: two, fill: back.fill, x: 0, y: 0 };
      L.splice(at, 0, w);
      sel = [w.id];
      draw();
      panel();
    }, 'chip'))), h('p', { class: 'small' }, 'Subtract cuts the front shape out of the back shape.')] : o ? [
      h('div', { class: 'swatches', role: 'group', 'aria-label': 'Fill colour' }, ...[['red', '#d8452f'], ['yellow', '#ffc02e'], ['green', '#2f8f5b'], ['blue', '#1f5fae'], ['white', '#ffffff'], ['navy', '#14233b']].map(([c, v]) => h('button', { type: 'button', 'aria-label': c, 'aria-pressed': String(o.fill === v), style: `background:${v}`, onclick: () => { o.fill = v; draw(); panel(); } }))),
      range(o, 'Left and right', 'x', o.of ? -200 : 0, o.of ? 200 : 400), range(o, 'Up and down', 'y', o.of ? -150 : 0, o.of ? 150 : 300), ...(o.of ? [] : [range(o, 'Width', 'w', 10, 300), range(o, 'Height', 'h', 10, 300), range(o, 'Rotate', 'a', 0, 359)]),
      h('label', { class: 'dial' }, 'See-through', h('input', { type: 'range', min: 0, max: 90, value: Math.round(100 - 100 * (o.op ?? 1)), oninput: (e) => { o.op = 1 - e.target.value / 100; draw(); } })),
      h('p', { class: 'row' }, btn('Bring forward', () => shift(1), 'chip'), btn('Send backward', () => shift(-1), 'chip'), btn('Duplicate', () => { const c = { ...o, id: ++n, x: o.x + 24, y: o.y + 18, name: `${o.kind || o.merge} ${n}` }; L.push(c); sel = [c.id]; draw(); panel(); }, 'chip'), btn('Delete', () => { L = L.filter((x) => x !== o); sel = []; draw(); panel(); }, 'chip')),
    ] : [h('p', { class: 'small' }, 'Select two objects at most.')]));
  };
  const shift = (by) => { const i = L.indexOf(one()); const j = i + by; if (j < 0 || j >= L.length) return; [L[i], L[j]] = [L[j], L[i]]; draw(); };
  const toggle = (id) => { sel = sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id].slice(-2); draw(); panel(); };
  pic.addEventListener('click', (e) => { const g = e.target.closest('[data-o]'); if (g) toggle(+g.dataset.o); else { sel = []; draw(); panel(); } });
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(L) })), done, d.end || 'Now design one of your own.');
  root.append(d.work ? '' : t.ask, h('p', { class: 'row' }, h('span', {}, 'Add'), ...Object.keys(SHAPES).map((k) => btn(k, () => { L.push({ id: ++n, kind: k, name: `${k} ${n}`, x: 200, y: 150, w: 100, h: 100, a: 0, fill: '#1f5fae' }); sel = [n]; draw(); panel(); }, 'chip'))), h('div', { class: 'vecs' }, pic, h('div', {}, h('p', { class: 'small' }, 'Front'), layers, h('p', { class: 'small' }, 'Back'))), props, ...(d.work ? [] : [h('p', { class: 'row' }, btn('Check my drawing', () => t.check(), 'go'), t.hint), t.fb]));
  root.vec = { put: (x) => { L = x.map((o) => ({ id: ++n, name: 'x', a: 0, ...o })); sel = []; draw(); panel(); } };
  draw();
  panel();
};

/* ---------- Edit nodes: drag points until the path matches the dotted outline. d: { want, start, names } ---------- */
USE.nodes = (root, d, done) => {
  const P = d.start.map((p) => p.slice());
  const fb = feedback();
  const pic = h('div', { class: 'stage vec' });
  const path = (p) => `M${p[0]}C${p[1]} ${p[2]} ${p[3]}C${p[4]} ${p[5]} ${p[0]}z`;
  const off = () => P.map((p, i) => Math.hypot(p[0] - d.want[i][0], p[1] - d.want[i][1]));
  const draw = () => {
    svg.querySelector('.now').setAttribute('d', path(P));
    svg.querySelector('.arms').setAttribute('d', `M${P[0]}L${P[1]}M${P[3]}L${P[2]}M${P[3]}L${P[4]}M${P[0]}L${P[5]}`);
    svg.querySelectorAll('circle').forEach((c, i) => { c.setAttribute('cx', P[i][0]); c.setAttribute('cy', P[i][1]); });
    if (off().every((x) => x < 14)) { fb.good(d.why); done(); }
  };
  pic.innerHTML = `<svg viewBox="0 0 400 300"><path d="${path(d.want)}" fill="none" stroke="#d8452f" stroke-width="3" stroke-dasharray="7 7"/><path class="now" fill="#2f8f5b" fill-opacity=".55" stroke="#14233b" stroke-width="2.5"/><path class="arms" stroke="#1f5fae" stroke-width="2"/>${P.map((_, i) => `<circle r="${i % 3 ? 11 : 13}" fill="${i % 3 ? '#fff' : '#ffc02e'}" stroke="#14233b" stroke-width="3" tabindex="0" role="button" aria-label="${i % 3 ? 'Handle' : 'Node'} ${i + 1}. Use the arrow keys to move it"/>`).join('')}</svg>`;
  const svg = pic.firstChild;
  svg.querySelectorAll('circle').forEach((c, i) => {
    c.addEventListener('pointerdown', (e) => { c.setPointerCapture(e.pointerId); e.preventDefault(); });
    c.addEventListener('pointermove', (e) => { if (!c.hasPointerCapture(e.pointerId)) return; const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()); P[i] = [Math.max(8, Math.min(392, q.x)), Math.max(8, Math.min(292, q.y))]; draw(); });
    c.addEventListener('keydown', (e) => { const m = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key]; if (m) { e.preventDefault(); P[i] = [P[i][0] + m[0], P[i][1] + m[1]]; draw(); } });
  });
  draw();
  root.append(pic, h('p', { class: 'row' }, btn('Show how close I am', () => { const o = off(); const w = o.indexOf(Math.max(...o)); fb.hmm(`${o.filter((x) => x < 14).length} of 6 points are in place. The furthest is ${w % 3 ? 'a white handle' : 'a yellow node'}: move it ${d.want[w][0] > P[w][0] + 10 ? 'right' : d.want[w][0] < P[w][0] - 10 ? 'left' : ''} ${d.want[w][1] > P[w][1] + 10 ? 'down' : d.want[w][1] < P[w][1] - 10 ? 'up' : ''}.`); }, 'chip')), fb);
  root.nodes = P;
};

/* ---------- Pixels and print size. d: { px, name, goals: [{ q, test(cm), why, hint }] } ---------- */
USE.pixels = (root, d, done, id) => {
  const o = h('p', { class: 'mark', role: 'status' });
  const pic = h('div', { class: 'stage pxl' });
  const r = h('input', { type: 'range', min: 2, max: 60, value: 10, id: 'px-' + id, oninput: () => draw() });
  // The same picture, sampled into squares. Fewer dots per inch means bigger squares.
  const draw = () => {
    const cm = +r.value;
    const dpi = Math.round(d.px / (cm / 2.54));
    const k = Math.max(1, Math.min(30, 300 / dpi));
    const c = h('canvas', { width: 320, height: 210 });
    const g = c.getContext('2d');
    const s = h('canvas', { width: Math.round(320 / k), height: Math.round(210 / k) });
    const q = s.getContext('2d');
    q.scale(1 / k, 1 / k);
    q.fillStyle = '#cfe5f3'; q.fillRect(0, 0, 320, 210);
    q.fillStyle = '#d9a779'; q.beginPath(); q.arc(160, 92, 50, 0, 7); q.fill();
    q.fillStyle = '#3a2c26'; q.beginPath(); q.arc(160, 78, 53, Math.PI, 0); q.fill();
    q.fillStyle = '#17325c'; q.beginPath(); q.ellipse(160, 210, 92, 66, 0, Math.PI, 0); q.fill();
    q.strokeStyle = '#1b1b1b'; q.lineWidth = 3.5; for (const x of [138, 182]) { q.beginPath(); q.arc(x, 94, 15, 0, 7); q.stroke(); } q.beginPath(); q.moveTo(153, 94); q.lineTo(167, 94); q.stroke();
    q.fillStyle = '#1b1b1b'; for (const x of [138, 182]) { q.beginPath(); q.arc(x, 95, 3.6, 0, 7); q.fill(); }
    q.strokeStyle = '#8a3b2e'; q.lineWidth = 3; q.beginPath(); q.arc(160, 110, 17, 0.35, 2.8); q.stroke();
    g.imageSmoothingEnabled = false;
    g.drawImage(s, 0, 0, 320, 210);
    pic.replaceChildren(c);
    o.textContent = `${cm} cm wide: ${dpi} dpi`;
  };
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(+r.value, d.px / (+r.value / 2.54)) })), done, d.end);
  draw();
  root.append(t.ask, h('p', {}, `The photo is **${d.px} pixels** wide.`.replace(/\*\*/g, '')), pic, h('label', { class: 'dial', for: r.id }, 'Printed width', r), o, h('p', { class: 'row' }, btn('Check this size', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- Frame rate. d: { goals: [{ q, a, why, hint }] } ---------- */
USE.frames = (root, d, done) => {
  let fps = 5;
  const pic = h('div', { class: 'stage' });
  const o = h('p', { class: 'mark', role: 'status' });
  pic.innerHTML = '<svg viewBox="0 0 400 130" role="img" aria-label="A shuttle crossing the screen"><path d="M0 0h400v130h-400z" fill="#dbe8f5"/><path d="M0 105h400" stroke="#8495ad" stroke-width="4"/><g class="mv"><path d="M-8-14h18l8 14-8 14h-18z" fill="#fff" stroke="#14233b" stroke-width="2.5"/><circle cx="17" r="7" fill="#d8452f"/></g></svg>';
  const mv = pic.querySelector('.mv');
  const t0 = performance.now();
  const loop = () => { if (!pic.isConnected && loop.on) return; loop.on = pic.isConnected; const t = Math.floor((performance.now() - t0) / 1000 * fps) / fps; const p = (t % 2.4) / 2.4; mv.setAttribute('transform', `translate(${20 + 360 * p} ${95 - 280 * p * (1 - p)}) rotate(${-40 + 80 * p})`); requestAnimationFrame(loop); };
  if (still()) mv.setAttribute('transform', 'translate(200 30)'); else setTimeout(loop);
  const show = () => { o.textContent = `${fps} frames per second. One minute holds ${fps * 60} frames, about ${Math.round(fps * 60 * 0.02)} MB in this model.`; };
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.a.includes(fps) })), done);
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Frame rate' }, ...[5, 12, 25, 60].map((f) => h('button', { type: 'button', 'aria-pressed': String(f === fps), onclick: (e) => { fps = f; seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); show(); } }, `${f} fps`)));
  show();
  root.append(t.ask, seg, pic, still() ? h('p', { class: 'small' }, 'The movement is paused because your device asks for less motion.') : '', o, h('p', { class: 'row' }, btn('Choose this rate', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- Document layout. d: { title, paras: [text], goals: [{ q, test(state), why, hint }] } ---------- */
USE.doc = (root, d, done) => {
  const S = (d.work && d.work.paras) || d.paras.map((p) => ({ left: 0, first: 0, tab: 0, brk: '', cols: 1, wide: false, ...p }));
  S.head = (d.work && d.work.head) || '';
  S.num = (d.work && d.work.num) || 0;
  let at = 0;
  const pages = h('div', { class: 'pages' });
  const tools = h('div', { class: 'props' });
  const draw = () => {
    const out = [];
    let page;
    const open = (wide) => { page = h('div', { class: 'pg' + (wide ? ' wide' : '') }, h('p', { class: 'pgh' }, S.head)); out.push(page); };
    let box = null;
    S.forEach((p, i) => {
      if (!page || p.brk) { open(p.brk === 'section' ? p.wide : page ? page.classList.contains('wide') : p.wide); box = null; }
      const el = h('button', { type: 'button', class: 'pgp' + (p.big ? ' big' : '') + (i === at ? ' on' : ''), 'aria-pressed': String(i === at), style: `padding-left:${8 + (p.left + Math.max(0, p.first < 0 ? 0 : 0)) * 14}px;text-indent:${p.first * 14}px`, onclick: () => { at = i; draw(); } }, ...String(p.t).split('\n').flatMap((line, k) => { const [a, b] = line.split('\t'); return [k ? h('br') : '', b === undefined ? a : h('span', { class: 'tabbed', style: p.tab ? `grid-template-columns:${p.tab * 14}px auto` : 'display:inline' }, h('span', {}, a), p.tab ? '' : ' ', h('span', {}, b))]; }));
      if (p.cols > 1) { if (!box) { box = h('div', { class: 'pgc' }); page.append(box); } box.append(el); } else { box = null; page.append(el); }
    });
    out.forEach((p, i) => p.append(h('p', { class: 'pgf' }, S.num ? String(S.num + i) : '')));
    pages.replaceChildren(...out);
    if (d.work) { Object.assign(d.work, { paras: S, head: S.head, num: S.num }); d.save(); }
    const p = S[at];
    const step = (label, k, lo, hi, unit) => h('span', { class: 'stepper' }, `${label} `, h('button', { type: 'button', class: 'mini', 'aria-label': `${label} less`, onclick: () => { p[k] = Math.max(lo, p[k] - 1); draw(); } }, '−'), h('output', {}, `${p[k]}${unit}`), h('button', { type: 'button', class: 'mini', 'aria-label': `${label} more`, onclick: () => { p[k] = Math.min(hi, p[k] + 1); draw(); } }, '+'));
    const flip = (label, on, f) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(on), onclick: () => { f(); draw(); } }, label);
    tools.replaceChildren(h('p', { class: 'small' }, `Selected: "${String(p.t).split(/[\n\t]/)[0].slice(0, 40)}"`), h('p', { class: 'row' }, step('Left indent', 'left', 0, 8, ''), step('First line', 'first', -4, 4, ''), step('Tab stop', 'tab', 0, 14, '')),
      h('p', { class: 'row' }, flip('Two columns', p.cols === 2, () => { p.cols = p.cols === 2 ? 1 : 2; }), flip('Page break before', p.brk === 'page', () => { p.brk = p.brk === 'page' ? '' : 'page'; }), flip('Section break before, landscape', p.brk === 'section' && p.wide, () => { const y = p.brk === 'section'; p.brk = y ? '' : 'section'; p.wide = !y; })),
      h('p', { class: 'row' }, flip('Header', !!S.head, () => { S.head = S.head ? '' : d.title; }), h('span', { class: 'stepper' }, 'Page numbers from ', h('button', { type: 'button', class: 'mini', 'aria-label': 'Page number less', onclick: () => { S.num = Math.max(0, S.num - 1); draw(); } }, '−'), h('output', {}, S.num || 'off'), h('button', { type: 'button', class: 'mini', 'aria-label': 'Page number more', onclick: () => { S.num++; draw(); } }, '+'))));
  };
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(S) })), done, d.end);
  draw();
  root.append(...(d.work ? [tools, pages] : [t.ask, tools, pages, h('p', { class: 'row' }, btn('Check the layout', () => t.check(), 'go'), t.hint), t.fb]));
  root.doc = { S, draw };
};

/* ---------- Build a form. d: { rows: [[what you need, right type, why, required?]] } ---------- */
USE.form = (root, d, done) => {
  const KINDS = ['Short answer', 'Paragraph', 'Multiple choice', 'Tick boxes', 'Date', 'Leave it out'];
  const fb = feedback();
  const pickd = d.rows.map(() => '');
  const list = h('div', { class: 'formy' }, ...d.rows.map(([q], i) => h('div', {}, h('label', { for: 'fk' + i, html: rich(q) }), h('select', { id: 'fk' + i, onchange: (e) => { pickd[i] = e.target.value; } }, h('option', { value: '' }, 'Choose a question type'), ...KINDS.map((k) => h('option', { value: k }, k))), h('p', { class: 'small', hidden: true }))));
  root.append(list, h('p', { class: 'row' }, btn('Check the form', () => {
    let n = 0;
    d.rows.forEach(([, a, why], i) => { const p = list.children[i].querySelector('.small'); const ok = pickd[i] === a; if (ok) n++; p.hidden = !pickd[i]; p.innerHTML = rich((ok ? '**Good choice.** ' : '**Think again.** ') + (ok ? why : d.nudge[a])); });
    if (n === d.rows.length) { fb.good(d.why); done(); } else fb.hmm(`${n} of ${d.rows.length} are right.`);
  }, 'go')), fb);
};
DRILLS.data = { n: 'Data units', f() {
  const U = ['bytes', 'kilobytes', 'megabytes', 'gigabytes', 'terabytes', 'petabytes'];
  const i = rand(1, 5);
  const n = rand(2, 9);
  return pick([
    () => ({ q: `How many ${U[i - 1]} are in ${n} ${U[i]}? Use 1000 for each step.`, a: n * 1000, how: `Each unit is 1000 times the one before: ${n} × 1000 = ${n * 1000}.` }),
    () => { const s = pick([4, 5, 8, 10]); return { q: `A photo is ${s} MB. How many photos fit on a ${n * 8} GB card? Use 1 GB = 1000 MB.`, a: n * 8000 / s, how: `${n * 8} GB is ${n * 8000} MB. ${n * 8000} ÷ ${s} = ${n * 8000 / s}.` }; },
    () => ({ q: `How many bits are in ${n} bytes?`, a: n * 8, how: `One byte is 8 bits: ${n} × 8 = ${n * 8}.` }),
  ])();
} };
DRILLS.sheetg = { n: 'Functions', f() {
  const V = Array.from({ length: 5 }, () => rand(1, 20));
  const list = `Cells A1 to A5 hold ${V.join(', ')}. `;
  const s = V.reduce((a, b) => a + b);
  return pick([
    { q: list + 'What is `=SUM(A1:A3)`?', a: V[0] + V[1] + V[2], how: 'Add the first three values only.' },
    { q: list + 'What is `=MAX(A1:A5)`?', a: Math.max(...V), how: 'MAX gives the largest value.' },
    { q: list + 'What is `=COUNTIF(A1:A5,">10")`?', a: V.filter((v) => v > 10).length, how: 'Count the values greater than 10. A value of exactly 10 does not count.' },
    { q: list + 'What is `=ROUND(AVERAGE(A1:A5),0)`?', a: Math.floor(s / 5 + 0.5), how: `The total is ${s}, and ${s} ÷ 5 = ${s / 5}. Then round to a whole number.` },
    { q: list + `What is \`=IF(A2>=10,"yes","no")\`?`, a: V[1] >= 10 ? 'yes' : 'no', how: `A2 holds ${V[1]}.` },
    { q: 'Cell B2 holds the text SG-4821-B. What is `=MID(B2,4,4)`?', a: '4821', how: 'MID starts at the 4th character and takes 4 characters.' },
    { q: 'Cell B2 holds the text kaya. What is `=LEN(B2)`?', a: 4, how: 'LEN counts the characters.' },
  ]);
} };
DRILLS.dpi = { n: 'Print size', f() {
  const inch = rand(2, 9);
  const dpi = pick([100, 150, 200, 300]);
  return Math.random() < 0.5 ? { q: `A picture must be printed ${inch} inches wide at ${dpi} dpi. How many pixels wide must it be?`, a: inch * dpi, how: `${inch} × ${dpi} = ${inch * dpi}.` } : { q: `A picture is ${inch * dpi} pixels wide and is printed ${inch} inches wide. What is its resolution in dpi?`, a: dpi, how: `${inch * dpi} ÷ ${inch} = ${dpi}.` };
} };
DRILLS.coords = { n: 'Coordinates', f() {
  const x = rand(-8, 8) * 20;
  const y = rand(-6, 6) * 20;
  const a = rand(1, 5) * 20;
  const b = rand(1, 4) * 20;
  return Math.random() < 0.5 ? { q: `A sprite is at (${x}, ${y}). Its x changes by ${a}, and then its y changes by ${-b}. What is its new y coordinate?`, a: y - b, how: `Only the second change affects y: ${y} − ${b} = ${y - b}.` } : { q: `A sprite is at (${x}, ${y}) and moves ${a} steps to the left. What is its new x coordinate?`, a: x - a, how: `Left makes x smaller: ${x} − ${a} = ${x - a}.` };
} };
DRILLS.fps = { n: 'Frames', f() {
  const f = pick([10, 12, 24, 25, 30]);
  const s = rand(3, 20);
  return { q: `A video runs at ${f} frames per second for ${s} seconds. How many frames does it hold?`, a: f * s, how: `${f} × ${s} = ${f * s}.` };
} };

/* ---------- Brightness and contrast. d: { goals: [{ q, test({ b, c, face, white, black }), why, hint }], end } ---------- */
USE.tone = (root, d, done) => {
  const W = 240;
  const H = 150;
  // A camp fire at night, drawn dark on purpose.
  const src = h('canvas', { width: W, height: H });
  const g = src.getContext('2d', { willReadFrequently: true });
  const disc = (x, y, r, c) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.fillStyle = '#15182a'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#1c2433'; for (let x = -10; x < W; x += 34) { g.beginPath(); g.moveTo(x, 92); g.lineTo(x + 22, 18 + (x * 7) % 26); g.lineTo(x + 44, 92); g.fill(); }
  g.fillStyle = '#231d1c'; g.fillRect(0, 90, W, 60);
  const people = [[42, 74, '#4a3022', '#1d3a3a'], [82, 66, '#573a2a', '#3a2438'], [160, 66, '#3f281d', '#28344a'], [200, 74, '#5a3d2c', '#3a3420']];
  for (const [x, y, skin, coat] of people) { g.fillStyle = coat; g.beginPath(); g.ellipse(x, y + 40, 21, 28, 0, Math.PI, 0); g.fill(); g.fillRect(x - 21, y + 39, 42, 14); disc(x, y - 2, 14, '#120e10'); disc(x, y + 1, 12, skin); g.fillStyle = '#120e10'; g.fillRect(x - 5, y - 1, 2, 3); g.fillRect(x + 4, y - 1, 2, 3); g.strokeStyle = '#2a1512'; g.beginPath(); g.arc(x, y + 4, 4, 0.3, 2.8); g.stroke(); }
  g.fillStyle = '#b8481c'; g.beginPath(); g.moveTo(106, 128); g.quadraticCurveTo(102, 100, 121, 80); g.quadraticCurveTo(140, 104, 136, 128); g.fill();
  g.fillStyle = '#d58a2c'; g.beginPath(); g.moveTo(113, 128); g.quadraticCurveTo(112, 108, 121, 96); g.quadraticCurveTo(131, 110, 129, 128); g.fill();
  g.fillStyle = '#33211a'; g.fillRect(98, 126, 46, 7);
  const base = g.getImageData(0, 0, W, H);
  const out = h('canvas', { width: W, height: H, role: 'img', 'aria-label': 'Four friends around a camp fire at night' });
  const q = out.getContext('2d');
  const T = d.work || { b: 0, c: 0, face: 0, white: 0, black: 0 };
  const o = h('p', { class: 'mark', role: 'status' });
  const paint = () => {
    const im = q.createImageData(W, H);
    const k = 1 + T.c / 50;
    let white = 0;
    let black = 0;
    let face = 0;
    let n = 0;
    const f = (v) => Math.max(0, Math.min(255, (v + T.b - 128) * k + 128));
    for (let i = 0; i < base.data.length; i += 4) {
      const p = [0, 1, 2].map((j) => f(base.data[i + j]));
      im.data.set([...p, 255], i);
      if (Math.min(...p) >= 255) white++;
      if (Math.max(...p) <= 0) black++;
      const x = (i / 4) % W;
      const y = Math.floor(i / 4 / W);
      if (people.some(([a, b]) => Math.hypot(x - a, y - b - 1) < 11)) { face += (p[0] + p[1] + p[2]) / 3; n++; }
    }
    q.putImageData(im, 0, 0);
    T.face = Math.round(face / n);
    T.white = Math.round(1000 * white / (W * H)) / 10;
    T.black = Math.round(1000 * black / (W * H)) / 10;
    o.textContent = `Faces: ${T.face} out of 255. Lost to white: ${T.white}%. Lost to black: ${T.black}%.`;
  };
  const dial = (label, k, lo, hi) => { const v = h('output', {}, T[k] > 0 ? '+' + T[k] : T[k]); return h('label', { class: 'dial' }, h('span', {}, `${label} `, v), h('input', { type: 'range', min: lo, max: hi, value: T[k], oninput: (e) => { T[k] = +e.target.value; v.textContent = (T[k] > 0 ? '+' : '') + T[k]; paint(); if (d.work) d.save(); } })); };
  const t = tasks(root, d.goals.map((x) => ({ ...x, ok: () => x.test(T) })), done, d.end);
  paint();
  root.append(d.work ? '' : t.ask, h('div', { class: 'stage pxl' }, out), dial('Brightness', 'b', -50, 150), dial('Contrast', 'c', -30, 50), o, ...(d.work ? [] : [h('p', { class: 'row' }, btn('Check the photo', () => t.check(), 'go'), t.hint), t.fb]));
};
