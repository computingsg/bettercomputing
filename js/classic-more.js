// More Classic interactives: lookups, Goal Seek, charts, project milestones and the timed practice paper.

// A small working spreadsheet. entered(cell, contents) runs after each entry; copy: the last row that Copy down fills.
function sheetUI(cells, o, entered) {
  let sel = o.start;
  const table = h('table', { class: 'sheet' });
  const bar = h('input', { id: o.id, type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Contents of the selected cell' });
  const tag = h('label', { for: o.id });
  const L = o.cols.split('');
  const draw = () => {
    const get = calcAll(cells);
    table.replaceChildren(h('thead', {}, h('tr', {}, h('th', {}), ...L.map((c) => h('th', { scope: 'col' }, c)))), h('tbody', {}, ...Array.from({ length: o.rows }, (_, k) => k + 1).map((n) => h('tr', {}, h('th', { scope: 'row' }, n), ...L.map((c) => {
      const k = c + n;
      let v;
      try { v = get(k); } catch (e) { v = 'Error'; }
      if (typeof v === 'number') v = Number.isFinite(v) ? Math.round(v * 100) / 100 : 'Error';
      return h('td', { class: (k === sel ? 'sel ' : '') + (o.head(c, n) ? 'hd' : '') }, h('button', { type: 'button', 'aria-label': `${k}: ${v === '' ? 'empty' : v}`, onclick: () => choose(k) }, String(v)));
    })))));
    tag.textContent = sel;
  };
  const choose = (k) => { sel = k; bar.value = cells[k] || ''; draw(); };
  const enter = () => {
    cells[sel] = bar.value.trim().replace(/[\u201c\u201d]/g, '"');
    draw();
    entered(sel, cells[sel]);
  };
  const copy = () => {
    const r = +sel.slice(1);
    const src = cells[sel] || '';
    if (src[0] !== '=' || r >= o.copy) return;
    for (let n = r + 1; n <= o.copy; n++) cells[sel[0] + n] = src.replace(/(\$?[A-Za-z])(\$?)(\d+)/g, (m, a, d, x) => a + d + (d ? x : +x + n - r));
    draw();
    entered(sel, src);
  };
  bar.addEventListener('keydown', (e) => { if (e.key === 'Enter') enter(); });
  const el = h('div', {}, h('div', { class: 'fx' }, tag, bar, btn('Enter', enter, 'go'), o.copy ? btn('Copy down', copy, 'chip') : ''), h('div', { class: 'scroll' }, table));
  el.choose = choose;
  choose(sel);
  return el;
}

/* ---------- Lookup sheet ---------- */
USE.lookup = (root, d, done) => {
  const cells = {
    A1: 'Night', B1: 'Thu', C1: 'Fri', D1: 'Sat',
    A2: 'Price', B2: '8', C2: '10', D2: '12',
    A3: 'Seats sold', B3: '96', C3: '140', D3: '151',
    A5: 'Helper', B5: 'Job', C5: 'Locker',
    A6: 'Mei', B6: 'Lighting', C6: '14', A7: 'Arjun', B7: 'Sound', C7: '22', A8: 'Hana', B8: 'Costumes', C8: '9',
    A10: 'Fri', A11: '22',
  };
  const T = (over, k) => { try { return calcAll({ ...cells, ...over })(k); } catch (e) { return NaN; } };
  const goals = [
    ['B10', 'The nights run **across** row 1. In **B10**, find the price for the night in A10: `=HLOOKUP(A10,B1:D3,2,FALSE)`.', () => T({}, 'B10') === 10 && T({ A10: 'Sat' }, 'B10') === 12, 'HLOOKUP searches the first row, then moves down. The 2 means the second row of the table.', 'Copy the example exactly. B1:D3 is the table, and 2 is the row to read.'],
    ['C10', 'In **C10**, find the seats sold on the same night. Only one number needs to change.', () => T({}, 'C10') === 140 && T({ A10: 'Thu' }, 'C10') === 96, 'Seats sold is in the third row of the table.', 'Use the same formula with row 3 in place of row 2.'],
    ['B11', 'Someone found the key to the locker in A11. In **B11**, find its position in the locker list: `=MATCH(A11,C6:C8,0)`.', () => T({}, 'B11') === 2 && T({ A11: '9' }, 'B11') === 3, 'MATCH returns a position, not a value. Locker 22 is the 2nd in the list.', 'MATCH needs the value, the list and 0 for an exact match.'],
    ['C11', 'In **C11**, use that position to find the helper\'s name: `=INDEX(A6:A8,B11)`.', () => T({}, 'C11') === 'Arjun' && T({ A11: '14' }, 'C11') === 'Mei', 'The key belongs to Arjun. VLOOKUP could not do this, because the names are to the left of the locker numbers.', 'INDEX needs the list of names, then the position.'],
    ['D11', 'In **D11**, do the same in one formula: put the MATCH inside the INDEX, without using B11.', () => T({ B11: '1' }, 'D11') === 'Arjun' && T({ A11: '9', B11: '1' }, 'D11') === 'Hana', 'One formula finds the row and reads the name.', 'Replace B11 in your last formula with `MATCH(A11,C6:C8,0)`.'],
  ];
  let g = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const sheet = sheetUI(cells, { cols: 'ABCD', rows: 11, start: 'B10', id: 'lx', head: (c, n) => n === 1 || n === 5 || (n < 4 && c === 'A') }, (sel, v) => {
    fb.clear();
    if (v[0] === '=') { try { calcAll(cells)(sel); } catch (e) { fb.hmm(e.message.replace(/</g, '&lt;') + '.'); return; } }
    if (!step() && g < goals.length && sel === goals[g][0]) fb.hmm(v[0] === '=' ? goals[g][4] : 'Start with `=` so that the cell calculates.');
  });
  const step = () => {
    let last = '';
    while (g < goals.length && goals[g][2]()) { last = goals[g][3]; g++; }
    if (g === goals.length) { ask.innerHTML = rich('**All five found.** Change A10 to Sat or A11 to 14, and watch every answer follow.'); done(); } else ask.innerHTML = rich(`**Task ${g + 1} of ${goals.length}.** ` + goals[g][1]);
    if (last) { fb.good(last); if (g < goals.length) sheet.choose(goals[g][0]); }
    return last;
  };
  root.append(ask, sheet, h('p', { class: 'row' }, btn('Give me a hint', () => { if (g < goals.length) fb.hmm(goals[g][4]); }, 'quiet')), fb);
  step();
};

/* ---------- Goal Seek ---------- */
USE.seek = (root, d, done) => {
  const profit = (p) => 120 * p - 280;
  const tries = [];
  const fb = feedback();
  const inp = h('input', { type: 'number', id: 'price', step: '0.1', min: '0', max: '20', inputmode: 'decimal' });
  const list = h('tbody');
  const box = h('div', { class: 'scroll', hidden: true }, h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...['Try', 'Price', 'Profit', 'Target $500'].map((x) => h('th', { scope: 'col' }, x)))), list));
  const row = (p, who) => {
    const v = Math.round(profit(p) * 100) / 100;
    tries.push(p);
    box.hidden = false;
    list.append(h('tr', {}, h('td', {}, who || tries.length), h('td', {}, '$' + p.toFixed(2)), h('td', {}, (v < 0 ? '−$' : '$') + Math.abs(v)), h('td', {}, Math.abs(v - 500) < 0.01 ? 'Reached' : v < 500 ? 'Too low' : 'Too high')));
    return v;
  };
  const go = () => {
    if (inp.value.trim() === '' || !(+inp.value >= 0 && +inp.value <= 20)) return fb.hmm('Enter a price from 0 to 20.');
    const v = row(+inp.value);
    if (Math.abs(v - 500) < 0.01) { fb.good(`Found in ${tries.length} ${tries.length === 1 ? 'try' : 'tries'}. Now let Goal Seek find it.`); } else fb.hmm(v < 500 ? 'Too low. Try a higher price, and use your last two results to judge how far to go.' : 'Too high. Try a lower price.');
  };
  const seek = () => {
    if (!tries.length) return fb.hmm('Try at least one price yourself first, so that you can see what Goal Seek is saving you.');
    let lo = 0;
    let hi = 20;
    let n = 0;
    let mid;
    do { mid = (lo + hi) / 2; n++; if (profit(mid) < 500) lo = mid; else hi = mid; } while (Math.abs(profit(mid) - 500) > 0.005);
    row(Math.round(mid * 100) / 100, 'Goal Seek');
    fb.good(`This model halved the gap ${n} times and settled on **$6.50**. It changed one input, the price, until the profit formula gave 500. Check it: 120 × 6.50 − 280 = 500.`);
    done();
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  root.append(h('pre', { class: 'answer' }, 'Profit  =120*Price-280'), h('p', { class: 'row' }, h('label', { for: 'price' }, 'Ticket price ($)'), inp, btn('Try this price', go, 'go'), btn('Run Goal Seek', seek, 'chip')), box, fb);
};

/* ---------- Choose a chart ---------- */
const CHARTS = {
  Column: (D) => {
    const top = Math.max(...D.map((x) => x[1]));
    const w = 540 / D.length;
    return `<path d="M50 220H600" class="hair"/>` + D.map(([n, v], i) => { const x = 60 + i * w + w / 2; const t = 160 * v / top; return `<path d="M${x - 12} 220v${-t + 4}q0 -4 4 -4h16q4 0 4 4v${t - 4}z" class="mk"><title>${n}: ${v}</title></path><text x="${x}" y="${210 - t}" class="mid b">${v}</text><text x="${x}" y="246" class="mid s">${n}</text>`; }).join('');
  },
  Line: (D) => {
    const top = Math.max(...D.map((x) => x[1]));
    const P = D.map(([n, v], i) => [70 + i * 510 / (D.length - 1), 220 - 160 * v / top, n, v]);
    return `<path d="M50 220H600" class="hair"/><path d="M${P.map((p) => p[0] + ' ' + p[1]).join('L')}" class="tr"/>` + P.map(([x, y, n, v], i) => `<circle cx="${x}" cy="${y}" r="5" class="mk ring"><title>${n}: ${v}</title></circle>${i === 0 || i === P.length - 1 ? `<text x="${x}" y="${y - 14}" class="mid b">${v}</text>` : ''}<text x="${x}" y="246" class="mid s">${n}</text>`).join('');
  },
  Pie: (D) => {
    const all = D.reduce((n, x) => n + x[1], 0);
    let a = -Math.PI / 2;
    return D.map(([n, v]) => {
      const b = a + 2 * Math.PI * v / all;
      const at = (t, r) => `${(320 + r * Math.cos(t)).toFixed(1)} ${(135 + r * Math.sin(t)).toFixed(1)}`;
      const m = (a + b) / 2;
      const s = `<path d="M320 135L${at(a, 88)}A88 88 0 ${b - a > Math.PI ? 1 : 0} 1 ${at(b, 88)}z" class="mk cut"><title>${n}: ${v}</title></path><text x="${320 + 104 * Math.cos(m)}" y="${140 + 104 * Math.sin(m)}" class="s" text-anchor="${Math.cos(m) < -0.1 ? 'end' : Math.cos(m) > 0.1 ? 'start' : 'middle'}">${n} ${Math.round(100 * v / all)}%</text>`;
      a = b;
      return s;
    }).join('');
  },
};
USE.chart = (root, d, done) => {
  const sets = d && d.sets ? d.sets : [
    { q: 'The club wants to compare how many tickets each class bought.', data: [['3A', 28], ['3B', 41], ['3C', 35], ['3D', 12]], ok: 'Column', why: 'Column heights are easy to compare, and the classes are separate groups.', no: { Line: 'The line suggests that 3A turns into 3B. Classes have no order or in-between values.', Pie: 'The slices for 28 and 35 look almost alike. Heights are easier to compare than angles.' } },
    { q: 'The treasurer wants to see whether weekly sales are speeding up.', data: [['Wk 1', 9], ['Wk 2', 14], ['Wk 3', 16], ['Wk 4', 30], ['Wk 5', 47]], ok: 'Line', why: 'Time runs along the axis, so the slope shows the change. It gets steeper from week 3.', no: { Column: 'This is readable, but the question is about change over time. A line shows the slope directly.', Pie: 'A pie hides the order of the weeks, so the trend disappears.' } },
    { q: 'The principal asks: "What share of the budget goes on costumes?"', data: [['Costumes', 250], ['Hall', 150], ['Lights', 100]], ok: 'Pie', why: 'Costumes fill half the circle. A pie suits a few parts of one whole.', no: { Column: 'You can see that costumes cost the most, but not that they are half of the total.', Line: 'Budget items are not steps in time, so joining them means nothing.' } },
  ];
  let i = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const pic = h('div', { class: 'stage fig' });
  const row = h('p', { class: 'row' });
  const show = () => {
    const s = sets[i];
    ask.innerHTML = rich(`**Question ${i + 1} of 3.** ${s.q}`);
    pic.replaceChildren(h('div', { class: 'scroll' }, h('table', { class: 'plain' }, h('tbody', {}, h('tr', {}, ...s.data.map((x) => h('th', { scope: 'col' }, x[0]))), h('tr', {}, ...s.data.map((x) => h('td', {}, x[1])))))));
    row.replaceChildren(...Object.keys(CHARTS).map((k) => btn(k, () => {
      pic.innerHTML = `<svg viewBox="0 0 640 270" role="img" aria-label="${k} chart: ${s.data.map((x) => x.join(' ')).join(', ')}">${CHARTS[k](s.data)}</svg>`;
      if (k !== s.ok) return fb.hmm(`${s.no[k]} Try another.`);
      fb.good(`**${k} chart.** ${s.why}`);
      if (i === 2) { done(); row.replaceChildren(btn('Start again', () => { i = 0; fb.clear(); show(); }, 'quiet')); } else row.replaceChildren(btn('Next question', () => { i++; fb.clear(); show(); }, 'go'));
    }, 'chip')));
  };
  root.append(ask, pic, row, fb);
  show();
};

/* ---------- Project ---------- */
USE.lab = (root, d, done, id) => codeLab(root, d, done, `t-${id}-${d.id}`);
USE.plan = (root, d, done) => {
  const mine = store.s.plan;
  const paint = () => { if (d.prompts.every((_, i) => (mine[i] || '').trim().length > 4)) done(); };
  root.append(...d.prompts.map(([q, tip], i) => {
    const ta = h('textarea', { rows: 3, id: 'plan' + i, oninput: () => { mine[i] = ta.value; store.save(); paint(); } });
    ta.value = mine[i] || '';
    return h('div', { class: 'plan' }, h('label', { for: 'plan' + i }, q), para(tip, 'small'), ta);
  }), h('p', { class: 'small' }, 'Your plan is saved in this browser only. Print the topic to keep a copy.'));
  paint();
};

/* ---------- Timed practice paper ---------- */
// A question with o has four options, the correct one first. It is worth one mark and is marked for the learner.
// A question with m has rows of [prompt, answer], and may have x with extra options. Each row is worth one mark and is marked for the learner.
// A question may show code, a table, blocks, or a flowchart: { n: { id: [column, row, kind, text] }, e: [[from, to, label, route]] }.
const rowsOf = (t) => { try { return t ? JSON.parse(t) : []; } catch (e) { return []; } };
const matchOpts = (x) => [...new Set([...x.m.map((r) => r[1]), ...(x.x || [])])].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const flowKinds = { end: (w) => `<rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="20"/>`, box: (w) => `<rect x="${-w / 2}" y="-22" width="${w}" height="44"/>`, io: (w) => `<path d="M${-w / 2 + 14}-22H${w / 2}L${w / 2 - 14} 22H${-w / 2}z"/>`, ask: (w) => `<path d="M0-34 ${w / 2} 0 0 34 ${-w / 2} 0z"/>` };
function flowView(f) {
  const [W, H, B] = [190, 88, 164];
  const at = Object.fromEntries(Object.entries(f.n).map(([k, [c, r, kind, t]]) => [k, { x: 130 + c * W, y: 34 + r * H, hh: kind === 'ask' ? 34 : kind === 'end' ? 20 : 22, kind, t }]));
  const w = 60 + W * (1 + Math.max(...Object.values(f.n).map((v) => v[0]))) + (f.e.some((e) => e[3] === 'right') ? 30 : 0);
  const tall = 68 + H * Math.max(...Object.values(f.n).map((v) => v[1]));
  const lines = f.e.map(([a, b, label, way]) => {
    const [p, q] = [at[a], at[b]];
    let d;
    let l = [p.x + 8, p.y + p.hh + 16];
    if (way === 'left') { d = `M${p.x - B / 2} ${p.y}H26V${q.y}H${q.x - B / 2}`; l = [32, p.y - 10]; } else if (way === 'right') d = `M${p.x + B / 2} ${p.y}H${w - 18}V${q.y}H${q.x + B / 2}`; else if (p.y === q.y) { d = `M${p.x + B / 2} ${p.y}H${q.x - B / 2}`; l = [p.x + B / 2 - 6, p.y - 10]; } else d = `M${p.x} ${p.y + p.hh}V${q.y - q.hh}`;
    return `<path d="${d}" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#fa)"/>${label ? `<text x="${l[0]}" y="${l[1]}" font-size="15" fill="currentColor">${label}</text>` : ''}`;
  }).join('');
  const box = Object.values(at).map((n) => { const T = n.t.split('\n'); return `<g transform="translate(${n.x} ${n.y})"><g fill="var(--soft)" stroke="currentColor" stroke-width="2">${flowKinds[n.kind](B)}</g>${T.map((t, i) => `<text y="${5 + (i - (T.length - 1) / 2) * 17}" text-anchor="middle" font-size="15" fill="currentColor">${t.replace(/</g, '&lt;')}</text>`).join('')}</g>`; }).join('');
  return h('div', { class: 'flowpic', html: `<svg viewBox="0 0 ${w} ${tall}" style="max-width:${w}px" role="img" aria-label="${f.alt}"><defs><marker id="fa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 10 5 0 10z" fill="currentColor"/></marker></defs>${lines}${box}</svg>` });
}
const paperItems = (k) => k.map(([t, i]) => (t === 'full' ? { ...PAPER[i], s: PAPER[i].o ? [`${PAPER[i].o[0]}. ${PAPER[i].why}`] : PAPER[i].m ? PAPER[i].m.map((r) => r.join(': ')) : PAPER[i].s } : { ...topicById(t).exam[i], t }));
const hasPaper = typeof PAPER !== 'undefined';
const paperMins = (LV.paper && LV.paper.mins) || 120;
// The options are shuffled for each sitting, and stay in the same places when the page is opened again.
// Answers are saved as text, not as positions, so a new order never changes a mark.
const newSeed = () => 1 + Math.floor(Math.random() * 2 ** 31);
function mixed(list, seed, name) {
  let a = seed >>> 0;
  for (const c of String(name)) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) >>> 0;
  const next = () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32; };
  const b = list.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(next() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
// Numbered questions under their section headings.
const paperList = (its, item) => {
  const out = [];
  its.forEach((x, i) => {
    if (x.sec) out.push(h('h2', { class: 'gap' }, x.sec));
    if (!i || x.sec) out.push(h('ol', { class: 'exam', start: i + 1 }));
    out.at(-1).append(item(x, i));
  });
  return out;
};
const paperMarks = (its) => its.reduce((n, x) => n + x.s.length, 0);
let paperClock;
classicPages.paper = () => {
  clearInterval(paperClock);
  if (store.s.paper && store.s.paper.keys[0][0] === 'full' && store.s.paper.v !== (LV.paper || {}).v) store.s.paper = null; // the questions have changed since
  const P = store.s.paper;
  if (P) return P.end ? paperResult(P) : paperSit(P);
  const all = hasPaper ? PAPER.map((_, i) => ['full', i]) : [];
  const full = paperMarks(paperItems(all));
  const begin = (keys, mins) => () => {
    store.s.paper = { v: (LV.paper || {}).v, keys, mins: timed.checked ? mins : 0, start: Date.now(), seed: newSeed(), ans: {}, got: {}, end: 0 };
    store.save();
    route();
  };
  const quick = () => {
    const bag = shuffle(TOPICS.flatMap((t) => t.exam.map((x, i) => [t.id, i, x.s.length])));
    const keys = [];
    const seen = new Set();
    let n = 0;
    for (const [t, i, m] of bag) if (!seen.has(t) && n + m <= 20) { keys.push([t, i]); seen.add(t); n += m; }
    return keys.sort((a, b) => TOPICS.indexOf(topicById(a[0])) - TOPICS.indexOf(topicById(b[0])));
  };
  const timed = h('input', { type: 'checkbox', id: 'timed', checked: true });
  return [band('', h('h1', {}, 'Practice papers'), para('Answer first, then mark your own work with the mark scheme. Your answers stay in this browser.'),
    h('p', { class: 'row' }, timed, h('label', { for: 'timed' }, 'Use a timer')),
    h('div', { class: 'cols' },
      hasPaper ? h('section', { class: 'lab-box' }, h('h2', {}, 'Full paper'), para(`${LV.paper ? LV.paper.about + ' ' : ''}${PAPER.length} questions, ${full} marks, ${LV.paper ? LV.paper.time : '2 hours'}. The questions appear nowhere else on this site.`), btn('Start the full paper', begin(all, paperMins), 'go')) : '',
      h('section', { class: 'lab-box' }, h('h2', {}, 'Short paper'), para('Up to 20 marks in 30 minutes, drawn from different topics. You get a new mix each time.'), btn('Start a short paper', (e) => begin(quick(), 30)(e), 'go')),
      typeof PRACTICAL === 'undefined' ? '' : h('section', { class: 'lab-box' }, h('h2', {}, LV.root ? 'Practical paper' : 'Short practical paper'), para(LV.root ? `${PRACTICAL.about} ${examTotal(examParts())} marks in ${PRACTICAL.mins} minutes, marked for you.` : `One spreadsheet task and three Python tasks. ${pracTotal()} marks in ${PRACTICAL.mins} minutes, marked for you.`), h('a', { class: 'go', href: '#practical' }, store.s.prac ? 'Return to the practical' : 'Open the practical paper')),
      typeof FULL === 'undefined' ? '' : h('section', { class: 'lab-box' }, h('h2', {}, 'Full-length practical'), para(`${FULL.about} ${examTotal(examParts(FULL))} marks in 2 hours 30 minutes, marked for you. You can work in Excel and JupyterLab, and open your files here.`), h('a', { class: 'go', href: '#full-practical' }, store.s.full ? 'Return to the full practical' : 'Open the full practical'))),
    para('These papers were written for this site. They are not from an exam board, and a real paper may look different.', 'small'))];
};
function paperQuestion(x, i, ...rest) {
  return h('li', {}, h('p', { html: rich(x.q).replace(/\n/g, '<br>') + ` <span class="pts">[${x.s.length}]</span>` }), x.code ? h('pre', { class: 'answer', html: codeLines(x.code, true) }) : '', x.blocks ? blockView(x.blocks) : '', x.flow ? flowView(x.flow) : '', x.table ? block({ table: x.table, plain: 1 }) : '', ...rest);
}
function paperTimer(P) {
  const clock = h('b', { role: 'timer' });
  const over = h('p', { class: 'fb hmm', role: 'status', hidden: true }, 'Time is up. Finish now, or carry on without the timer.');
  const tick = () => {
    if (!clock.isConnected) return clearInterval(paperClock);
    const s = P.mins * 60 - Math.floor((Date.now() - P.start) / 1000);
    clock.textContent = !P.mins ? 'No timer' : s > 0 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} left` : 'Time is up';
    if (P.mins && s <= 0) { over.hidden = false; clearInterval(paperClock); }
  };
  return [clock, over, () => { clearInterval(paperClock); paperClock = P.mins ? setInterval(tick, 1000) : 0; setTimeout(tick); }];
}
function paperSit(P) {
  if (!P.seed) { P.seed = newSeed(); store.save(); } // a sitting that began before the options were shuffled
  const its = paperItems(P.keys);
  const [clock, over, start] = paperTimer(P);
  const finish = btn('Finish and mark', () => {
    const blank = its.filter((_, i) => !(P.ans[i] || '').trim()).length;
    if (blank && !finish.sure) { finish.sure = true; finish.textContent = `${blank} not answered. Press again to finish`; return; }
    its.forEach((x, i) => { if (x.o) P.got[i] = P.ans[i] === x.o[0] ? [0] : []; if (x.m) { const v = rowsOf(P.ans[i]); P.got[i] = x.m.flatMap((r, k) => (v[k] === r[1] ? [k] : [])); } });
    P.end = Date.now();
    store.save();
    route();
  }, 'go');
  start();
  return [band('', h('h1', {}, P.keys[0][0] === 'full' ? 'Full paper' : 'Short paper'), h('p', { class: 'timer' }, clock, ` ${paperMarks(its)} marks`), over,
    ...paperList(its, (x, i) => {
      if (x.o) return paperQuestion(x, i, h('fieldset', { class: 'pick' }, h('legend', { class: 'sr' }, `Options for question ${i + 1}`), ...mixed(x.o, P.seed, i).map((o) => h('label', {}, h('input', { type: 'radio', name: 'pq' + i, checked: P.ans[i] === o, onchange: () => { P.ans[i] = o; store.save(); } }), h('span', { html: rich(o) })))));
      if (x.m) {
        const v = rowsOf(P.ans[i]);
        return paperQuestion(x, i, h('table', { class: 'plain match' }, h('tbody', {}, ...x.m.map(([t], k) => h('tr', {}, h('th', { scope: 'row', id: `pm${i}-${k}`, html: rich(t) }), h('td', {}, h('select', { 'aria-labelledby': `pm${i}-${k}`, onchange: (e) => { v[k] = e.target.value; P.ans[i] = v.some(Boolean) ? JSON.stringify(x.m.map((_, j) => v[j] || '')) : ''; store.save(); } }, h('option', { value: '' }, 'Choose'), ...matchOpts(x).map((o) => h('option', { value: o, selected: v[k] === o }, o)))))))));
      }
      const ta = h('textarea', { rows: Math.min(9, x.s.length + 2), spellcheck: 'false', 'aria-label': `Your answer to question ${i + 1}`, oninput: () => { P.ans[i] = ta.value; store.save(); } });
      ta.value = P.ans[i] || '';
      return paperQuestion(x, i, ta);
    }), h('p', { class: 'row' }, finish))];
}
function paperResult(P) {
  const its = paperItems(P.keys);
  const all = paperMarks(its);
  const sum = h('p', { class: 'mark', role: 'status' });
  const tips = h('div');
  const show = () => {
    const by = {};
    its.forEach((x, i) => { const b = by[x.t] ||= [0, 0]; b[0] += (P.got[i] || []).length; b[1] += x.s.length; });
    const n = Object.values(by).reduce((a, b) => a + b[0], 0);
    const m = Math.max(1, Math.round((P.end - P.start) / 60000));
    sum.textContent = `${n} out of ${all} marks. You took ${m} ${m === 1 ? 'minute' : 'minutes'}.`;
    tips.replaceChildren(h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...['Topic', 'Marks'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...Object.entries(by).map(([t, [a, b]]) => h('tr', {}, h('td', {}, h('a', { href: '#topic-' + t }, topicById(t).title)), h('td', { class: a >= b / 2 ? '' : 'low' }, `${a} of ${b}` + (a >= b / 2 ? '' : ' (revise)')))))));
  };
  const again = btn('Start another paper', () => {
    if (!again.sure) { again.sure = true; again.textContent = 'This clears your answers. Press again'; return; }
    store.s.paper = null;
    store.save();
    route();
  }, 'chip');
  show();
  return [band('', h('h1', {}, 'Mark your paper'), para((its.some((x) => x.o || x.m) ? 'Questions with options are marked for you. For the rest, tick' : 'Tick') + ' each point your answer makes. Be as strict as an examiner would be.'),
    ...paperList(its, (x, i) => x.m ? paperQuestion(x, i, h('table', { class: 'plain match' }, h('tbody', {}, ...x.m.map(([t, a], k) => { const v = rowsOf(P.ans[i])[k]; return h('tr', {}, h('th', { scope: 'row', html: rich(t) }), h('td', { class: v === a ? '' : 'low' }, v === a ? `${a} (correct)` : `${v || 'No answer'}. The answer is: ${a}`)); })))) : paperQuestion(x, i, x.o && P.ans[i] ? h('p', { class: 'mine', html: rich(P.ans[i]) }) : h('p', { class: 'mine' }, (P.ans[i] || '').trim() || 'No answer'),
      x.o ? h('p', { class: 'fb ' + (P.ans[i] === x.o[0] ? 'good' : 'hmm'), html: rich(P.ans[i] === x.o[0] ? `**Correct.** ${x.why}` : `**The answer is ${x.o[0]}.** ${x.why}`) }) :
      h('div', { class: 'scheme' }, ...x.s.map((t, k) => h('label', {}, h('input', { type: 'checkbox', checked: (P.got[i] || []).includes(k), onchange: (e) => {
        const g = new Set(P.got[i] || []);
        g[e.target.checked ? 'add' : 'delete'](k);
        P.got[i] = [...g];
        store.save();
        show();
      } }), h('span', { html: rich(t) })))))), h('h2', {}, 'Your result'), sum, tips, h('p', { class: 'row' }, again, btn('Print', () => window.print(), 'quiet')))];
}

/* ---------- Practical paper ---------- */
const sheetMarks = (cells) => {
  const T = (over, k) => { try { return calcAll({ ...cells, ...over })(k); } catch (e) { return NaN; } };
  const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 0.006;
  const rows = [4, 5, 6, 7, 8, 9];
  const big = { B7: '500' }; // makes Maze the best stall
  const sum = (over) => rows.reduce((n, r) => n + +(over['B' + r] || cells['B' + r]) * +(over['C' + r] || cells['C' + r]), 0);
  const hit = (over, goal) => rows.filter((r) => +(over['B' + r] || cells['B' + r]) * +(over['C' + r] || cells['C' + r]) >= goal).length;
  return [
    ['D4 multiplies tickets by price', 1, near(T({ B4: '7', C4: '3' }, 'D4'), 21)],
    ['The formula is copied to every stall', 1, rows.every((r) => near(T({ ['B' + r]: '7', ['C' + r]: '3' }, 'D' + r), 21))],
    ['E4 shows the correct award, including exactly on target', 2, T({ B4: '100' }, 'E4') === 'Star' && T({ B4: '99' }, 'E4') === 'Good'],
    ['Column E still compares with B1 after copying', 1, rows.every((r) => T({ B1: '1' }, 'E' + r) === 'Star' && T({ B1: '99999' }, 'E' + r) === 'Good')],
    ['B11 gives the total takings', 1, near(T({}, 'B11'), sum({})) && near(T(big, 'B11'), sum(big))],
    ['B12 counts the stalls that reached the target', 2, T({}, 'B12') === hit({}, 200) && T({ B1: '250' }, 'B12') === hit({}, 250)],
    ['B13 names the best stall, even when the data changes', 2, T({}, 'B13') === 'Popcorn' && T(big, 'B13') === 'Maze'],
  ];
};
const pracTotal = () => sheetMarks(PRACTICAL.sheet.cells).reduce((n, m) => n + m[1], 0) + PRACTICAL.tasks.reduce((n, t) => n + t.marks.reduce((a, m) => a + m[1], 0), 0);
const pracCheck = (t) => 'def _t(f):\n    try:\n        return bool(f())\n    except Exception:\n        return False\n_r = [' + t.marks.map((m) => `_t(lambda: ${m[2]})`).join(', ') + ']\nassert False, "R" + "".join("1" if x else "0" for x in _r)\n';
classicPages.practical = () => {
  clearInterval(paperClock);
  const P = store.s.prac;
  const S = PRACTICAL.sheet;
  const head = h('h1', {}, 'Practical paper');
  if (!P) {
    const timed = h('input', { type: 'checkbox', id: 'timed', checked: true });
    return [band('', head, para(`One spreadsheet task and three Python tasks: ${pracTotal()} marks in ${PRACTICAL.mins} minutes. You can run your code as often as you like, but nobody tells you whether it is right until you finish.`), para('This is a **short** practical. The real G3 Paper 2 has 70 marks in 2 hours 30 minutes, and you save your work in files. For a full rehearsal, use the full-length practical on the Papers page.'), para('The tests mark what your work does, not how it is written. A teacher may also give marks for a good method. This paper was written for this site and is not from an exam board.', 'small'), h('p', { class: 'row' }, timed, h('label', { for: 'timed' }, 'Use a timer')), h('p', { class: 'row' }, btn('Start the practical', () => {
      PRACTICAL.tasks.forEach((t) => { delete store.s.code['prac-' + t.id]; });
      store.s.prac = { mins: timed.checked ? PRACTICAL.mins : 0, start: Date.now(), end: 0, cells: { ...S.cells }, res: null };
      store.save();
      route();
    }, 'go'), h('a', { class: 'chip', href: '#paper' }, 'Written papers')))];
  }
  if (P.end) {
    const parts = [[S.title, P.res[0], h('ul', { class: 'pts-list' }, ...S.answers.map((x) => h('li', {}, h('code', {}, x)))), ''], ...PRACTICAL.tasks.map((t, i) => [t.title, P.res[i + 1], h('pre', { class: 'answer', html: codeLines(t.solution, true) }), P.note[i]])];
    const sum = (r) => r.reduce((n, m) => n + (m[2] ? m[1] : 0), 0);
    const m = Math.max(1, Math.round((P.end - P.start) / 60000));
    const again = btn('Clear and start again', () => {
      if (!again.sure) { again.sure = true; again.textContent = 'This clears your work. Press again'; return; }
      store.s.prac = null;
      store.save();
      route();
    }, 'chip');
    return [band('', h('h1', {}, 'Practical paper: your result'), h('p', { class: 'mark' }, `${parts.reduce((n, p) => n + sum(p[1]), 0)} out of ${pracTotal()} marks. You took ${m} ${m === 1 ? 'minute' : 'minutes'}.`),
      ...parts.map(([name, r, ans, note]) => h('section', { class: 'lab-box' }, h('h2', {}, `${name}: ${sum(r)} of ${r.reduce((n, x) => n + x[1], 0)}`), note ? para(note, 'keypt') : '',
        h('table', { class: 'plain' }, h('tbody', {}, ...r.map((x) => h('tr', {}, h('td', { html: rich(x[0]) }), h('td', { class: x[2] ? '' : 'low' }, `${x[2] ? x[1] : 0} of ${x[1]}`))))), h('details', {}, h('summary', {}, 'Show one correct answer'), ans))),
      h('p', { class: 'row' }, again, h('a', { class: 'chip', href: '#paper' }, 'Written papers')))];
  }
  const [clock, over, start] = paperTimer(P);
  const fb = feedback();
  const finish = btn('Finish and mark', async () => {
    if (!finish.sure) { finish.sure = true; finish.textContent = 'Finish now? Press again to mark'; return; }
    finish.disabled = true;
    fb.hmm('Marking. The first time needs a download, so this can take a little while.');
    const res = [sheetMarks(P.cells)];
    const note = [];
    for (const t of PRACTICAL.tasks) {
      const r = await PY.run(store.s.code['prac-' + t.id] || t.starter, pracCheck(t), () => {});
      if (r.fail) { finish.disabled = false; return fb.hmm('Python did not load, so nothing was marked. Your work is saved. Check your connection and press the button again.'); }
      const bits = /^R[01]+$/.test(r.msg || '') ? r.msg.slice(1) : '';
      res.push(t.marks.map((m, i) => [m[0], m[1], bits[i] === '1']));
      note.push(r.loop ? 'The program did not finish within 6 seconds, so it could not be marked. Look for a loop that never ends.' : r.err ? `The program stopped with an error, so it could not be marked: \`${r.err}\`` : '');
    }
    Object.assign(P, { res, note, end: Date.now() });
    store.save();
    if (location.hash === '#practical') route();
  }, 'go');
  start();
  return [band('', head, h('p', { class: 'timer' }, clock, ` ${pracTotal()} marks`), over,
    h('section', { class: 'lab-box' }, h('h2', {}, S.title), para(S.intro), h('ol', { class: 'pts-list' }, ...S.todo.map((x) => h('li', { html: rich(x) }))),
      sheetUI(P.cells, { cols: 'ABCDE', rows: 13, start: 'D4', id: 'px', copy: 9, head: (c, n) => n === 3 || c === 'A' }, () => store.save())),
    ...PRACTICAL.tasks.map((t) => {
      const box = h('div', { class: 'act' });
      codeLab(box, { exam: true, starter: t.starter, solution: '', task: '' }, () => {}, 'prac-' + t.id);
      return h('section', { class: 'lab-box' }, h('h2', {}, t.title), h('p', { html: rich(t.intro).replace(/\n/g, '<br>') }), box);
    }), h('p', { class: 'row' }, finish), fb)];
};

/* ---------- A tiny language model ---------- */
const TINY = ['the show starts at seven', 'the show ends at nine', 'the choir sings first', 'the choir sings a folk song', 'the band plays last', 'the band plays a loud song'];
USE.nextword = (root, d, done) => {
  const next = {};
  for (const s of TINY) { const w = [...s.split(' '), '(end)']; w.slice(0, -1).forEach((x, i) => { (next[x] ||= []).push(w[i + 1]); }); }
  const odds = (w) => { const n = {}; for (const x of next[w]) n[x] = (n[x] || 0) + 1; return Object.entries(n).sort((a, b) => b[1] - a[1]); };
  let words;
  const fb = feedback();
  const line = h('p', { class: 'mark', role: 'status' });
  const bars = h('div', { class: 'odds' });
  const auto = btn('Let the model choose', () => add(pick(next[words.at(-1)])), 'go');
  const draw = () => {
    line.textContent = words.join(' ') + ' ...';
    const all = next[words.at(-1)].length;
    bars.replaceChildren(h('p', {}, `Words that followed "${words.at(-1)}" in the training text:`), ...odds(words.at(-1)).map(([w, n]) => h('button', { type: 'button', onclick: () => add(w) }, h('b', {}, w), h('i', {}, h('u', { style: `width:${100 * n / all}%` })), h('span', {}, Math.round(100 * n / all) + '%'))));
  };
  const add = (w) => {
    fb.clear();
    if (w !== '(end)') { words.push(w); return draw(); }
    const s = words.join(' ');
    line.textContent = s + '.';
    bars.replaceChildren();
    auto.disabled = true;
    if (TINY.includes(s)) fb.hmm(`"${s}" is copied from the training text. Start again, and take a different turning.`);
    else { fb.good(`**A new sentence.** Nobody wrote "${s}". Every step was likely, and it reads well. Is it true? ${/ at /.test(s) ? 'No: the training text gives a different time. The model has mixed two facts.' : /sings|plays/.test(s) ? 'The model cannot tell. It has never heard the concert.' : ''}`); done(); }
  };
  const start = () => { words = ['the']; auto.disabled = false; fb.clear(); draw(); };
  root.append(h('ul', { class: 'pts-list' }, ...TINY.map((s) => h('li', {}, s))), line, bars, h('p', { class: 'row' }, auto, btn('Start again', start, 'quiet')), fb);
  start();
};
DRILLS.nextword = { n: 'Next word', f() {
  const [w, ...opts] = pick([['red', 'bus', 'light', 'car'], ['ice', 'cream', 'water', 'cube'], ['school', 'hall', 'bag', 'bell'], ['night', 'market', 'sky', 'bus']]);
  const all = pick([10, 20, 50]);
  const a = rand(1, all - 3);
  const b = rand(1, all - a - 1);
  const n = [a, b, all - a - b];
  const i = rand(0, 2);
  return { q: `In a training text, "${w}" is followed by "${opts[0]}" ${n[0]}, "${opts[1]}" ${n[1]} and "${opts[2]}" ${n[2]} time(s). What percentage chance does a simple model give "${opts[i]}" after "${w}"? Type the number only.`, a: String(100 * n[i] / all), how: `There are ${n.join(' + ')} = ${all} examples, and ${n[i]} ÷ ${all} = ${100 * n[i] / all}%.` };
} };
