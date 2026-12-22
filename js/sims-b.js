// Working models, part two: hawker centre, library, trains, messages, canal, durian.

/* ---------- Hawker centre: a real little spreadsheet ---------- */
function sheetEval(src, get) {
  // Grammar: compare > add > multiply > unary > atom. Supports + - * / comparisons, ranges and six functions.
  const tok = src.toUpperCase().match(/\s*(?:[A-Z]+\d+|[A-Z]+|\d+\.?\d*|"[^"]*"|<=|>=|<>|[-+*/(),:<>=])/g);
  if (!tok || tok.join('').replace(/\s/g, '') !== src.toUpperCase().replace(/\s/g, '')) throw new Error('I cannot read that formula');
  const raw = (src.match(/"[^"]*"/g) || []);
  let r = 0;
  const t = tok.map((x) => x.trim());
  let i = 0;
  const eat = (x) => { if (t[i] !== x) throw new Error('Expected ' + x); i++; };
  const num = (x) => {
    if (typeof x === 'number') return x;
    if (x === '' || x == null) return 0;
    if (!isNaN(+x)) return +x;
    throw new Error('That cell holds words, not a number');
  };
  const args = () => {
    const out = [];
    eat('(');
    while (t[i] !== ')') {
      if (/^[A-Z]+\d+$/.test(t[i]) && t[i + 1] === ':') {
        const [a, b] = [t[i], t[i + 2]];
        i += 3;
        for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) for (let n = +a.slice(1); n <= +b.slice(1); n++) out.push(get(String.fromCharCode(c) + n));
      } else out.push(cmp());
      if (t[i] === ',') i++;
      else if (t[i] !== ')') throw new Error('Check the brackets');
    }
    eat(')');
    return out;
  };
  const F = {
    SUM: (a) => a.filter((x) => typeof x === 'number').reduce((x, y) => x + y, 0),
    COUNT: (a) => a.filter((x) => typeof x === 'number').length,
    AVERAGE: (a) => F.SUM(a) / F.COUNT(a),
    MIN: (a) => Math.min(...a.filter((x) => typeof x === 'number')),
    MAX: (a) => Math.max(...a.filter((x) => typeof x === 'number')),
    IF: (a) => (a[0] ? a[1] : a[2]),
  };
  const atom = () => {
    const x = t[i];
    if (x === undefined) throw new Error('The formula stops too early');
    if (x === '(') { i++; const v = cmp(); eat(')'); return v; }
    if (x === '-') { i++; return -num(atom()); }
    if (x[0] === '"') { i++; return raw[r++].slice(1, -1); }
    if (/^\d/.test(x)) { i++; return +x; }
    if (/^[A-Z]+\d+$/.test(x)) { i++; return get(x); }
    if (F[x]) { i++; return F[x](args()); }
    throw new Error('I do not know ' + x);
  };
  const mul = () => { let a = atom(); while (t[i] === '*' || t[i] === '/') { const o = t[i++]; const b = num(atom()); a = o === '*' ? num(a) * b : num(a) / b; } return a; };
  const add = () => { let a = mul(); while (t[i] === '+' || t[i] === '-') { const o = t[i++]; const b = num(mul()); a = o === '+' ? num(a) + b : num(a) - b; } return a; };
  const cmp = () => {
    const a = add();
    const o = t[i];
    if (!['<', '>', '<=', '>=', '=', '<>'].includes(o)) return a;
    i++;
    const b = add();
    return { '<': a < b, '>': a > b, '<=': a <= b, '>=': a >= b, '=': a === b, '<>': a !== b }[o];
  };
  const v = cmp();
  if (i < t.length) throw new Error('Something extra at the end');
  return v;
}
function sheetValues(cells) {
  const get = (seen) => (k) => {
    const c = cells[k];
    if (c == null || c === '') return '';
    if (typeof c === 'string' && c[0] === '=') {
      if (seen.includes(k)) throw new Error('This cell depends on itself');
      return sheetEval(c.slice(1), get([...seen, k]));
    }
    return c !== '' && !isNaN(+c) ? +c : c;
  };
  return get([]);
}
SIMS.sheet = (root, done, sid) => {
  const cells = {
    A1: 'Stall', B1: 'Price $', C1: 'People', D1: 'Min each', E1: 'Wait', F1: 'Advice',
    A2: 'Chicken rice', B2: '4.5', C2: '18', D2: '1',
    A3: 'Nasi lemak', B3: '4', C3: '8', D3: '1.5',
    A4: 'Thosai', B4: '3.5', C4: '3', D4: '3',
    A5: 'Fish soup', B5: '6', C5: '6', D5: '4',
    A6: 'Rojak', B6: '5', C6: '4', D6: '2.5',
    A7: 'Average',
  };
  const goals = [
    ['E2', 'Click cell **E2** and work out the wait at chicken rice: people times minutes each. Type `=C2*D2`.', (test) => test({ C2: '10', D2: '3' }, 'E2') === 30 && test({ C2: '7', D2: '2' }, 'E2') === 14, 'It works, and if the queue changes, the answer changes too.'],
    ['E6', 'Now the other stalls. Select E2 and press **Copy down**. Watch how the formula adjusts itself.', (test) => [3, 4, 5, 6].every((n) => test({ ['C' + n]: '10', ['D' + n]: '3' }, 'E' + n) === 30), 'Each row now points to its own people and minutes. That is a **relative reference**.'],
    ['E7', 'In **E7**, find the average wait with `=AVERAGE(E2:E6)`.', (test) => { const v = [2, 3, 4, 5, 6].reduce((a, n) => a + test({}, 'E' + n), 0) / 5; return Math.abs(test({}, 'E7') - v) < 0.01 && test({ C2: '100' }, 'E7') !== test({}, 'E7'); }, 'One number for the whole hawker centre. Useful, and a little dangerous: nobody waits the average.'],
    ['F2', 'You have a 15 minute break. In **F2**, make the sheet decide: `=IF(E2<=15,"Go","Skip")`. Then copy it down.', (test) => [2, 3, 4, 5, 6].every((n) => test({ ['C' + n]: '1', ['D' + n]: '1' }, 'F' + n) !== test({ ['C' + n]: '99', ['D' + n]: '1' }, 'F' + n)), 'Your sheet now gives advice. Change any queue in column C and it changes its mind.'],
  ];
  let g = 0;
  let sel = 'E2';
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const table = h('table', { class: 'sheet' });
  const bar = h('input', { id: 'fx', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Contents of the selected cell' });
  const tag = h('label', { for: 'fx' });
  const test = (over, k) => { try { return sheetValues(Object.assign({}, cells, over))(k); } catch (e) { return NaN; } };
  const fmt = (v) => (typeof v === 'number' ? (Number.isInteger(v) ? String(v) : v.toFixed(1)) : typeof v === 'boolean' ? String(v).toUpperCase() : v);
  const draw = () => {
    const get = sheetValues(cells);
    table.replaceChildren(h('thead', {}, h('tr', {}, h('th', {}), ...'ABCDEF'.split('').map((c) => h('th', { scope: 'col' }, c)))),
      h('tbody', {}, ...[1, 2, 3, 4, 5, 6, 7].map((n) => h('tr', {}, h('th', { scope: 'row' }, n), ...'ABCDEF'.split('').map((c) => {
        const k = c + n;
        let v;
        try { v = fmt(get(k)); } catch (e) { v = 'Error'; }
        return h('td', { class: (k === sel ? 'sel ' : '') + (n === 1 ? 'hd ' : '') + (v === 'Go' ? 'yes' : v === 'Skip' ? 'no' : '') }, h('button', { type: 'button', 'aria-label': `${k}: ${v || 'empty'}`, onclick: () => pick(k) }, v));
      })))));
    tag.textContent = sel;
  };
  const pick = (k) => { sel = k; bar.value = cells[k] || ''; draw(); };
  const enter = () => {
    const v = bar.value.trim().replace(/[\u201c\u201d]/g, '"');
    cells[sel] = v;
    draw();
    if (v[0] === '=') {
      try { sheetValues(cells)(sel); } catch (e) { fb.hmm(e.message.replace(/</g, '') + '. Compare it with the example, letter by letter.'); return; }
    }
    check(v);
  };
  const check = (v) => {
    if (g >= goals.length) return;
    let moved = false;
    while (g < goals.length && goals[g][2](test)) {
      fb.good(goals[g][3]);
      g++;
      moved = true;
    }
    if (g === goals.length) {
      ask.textContent = 'Sheet complete. Now change the queues and watch it think.';
      done();
    } else {
      ask.innerHTML = rich(`**Step ${g + 1} of 4.** ` + goals[g][1]);
      if (!moved && sel === goals[g][0] && v && v[0] !== '=') {
        fb.hmm('That number is right only for today. Use a formula that starts with `=` so the sheet can recalculate.');
        gem(sid, 'Store the rule, and the answer can update itself when the data changes.');
      }
    }
  };
  const copy = () => {
    const c = sel[0];
    const from = +sel.slice(1);
    const src = cells[sel] || '';
    if (src[0] !== '=' || from < 2 || from > 5) return fb.hmm('Select a cell with a formula in rows 2 to 5 first, then copy it down.');
    for (let n = from + 1; n <= 6; n++) cells[c + n] = src.replace(/([A-Fa-f])(\d+)/g, (m, a, b) => a + (+b + n - from));
    draw();
    check(src);
  };
  bar.addEventListener('keydown', (e) => { if (e.key === 'Enter') enter(); });
  root.append(ask, h('div', { class: 'fx' }, tag, bar, btn('Enter', enter, 'go'), btn('Copy down', copy, 'chip')), h('div', { class: 'scroll' }, table), h('p', { class: 'small' }, 'Queue figures are made up for this exercise. Tap any cell to change it.'), fb);
  pick('E2');
  check('');
};

/* ---------- Hawker centre: who did you ask? ---------- */
SIMS.survey = (root, done, sid) => {
  const dishes = ['Chicken rice', 'Nasi lemak', 'Thosai', 'Fish soup'];
  const truth = [34, 28, 22, 16];
  const spots = [
    ['Beside the chicken rice queue', [82, 8, 5, 5]],
    ['At the vegetarian tables', [2, 4, 78, 16]],
    ['Every 5th person who walks in', truth],
  ];
  const seen = new Set();
  const fb = feedback();
  const chart = h('div', { class: 'bars' });
  const ask = (i, n) => {
    const tally = [0, 0, 0, 0];
    for (let k = 0; k < n; k++) {
      let r = Math.random() * 100;
      let j = 0;
      while (r > spots[i][1][j] && j < 3) r -= spots[i][1][j++];
      tally[j]++;
    }
    chart.replaceChildren(...dishes.map((d, j) => {
      const p = Math.round(tally[j] / n * 100);
      return h('div', {}, h('span', {}, d), h('div', {}, h('i', { style: `width:${p}%` }), h('u', { style: `left:${truth[j]}%` })), h('b', {}, p + '%'));
    }));
    seen.add(i);
    if (seen.size < 3) fb.hmm(i === 2 ? 'Close to the black markers, which show what everyone really likes. Now try the other spots.' : 'Far from the black markers, which show what everyone really likes. You asked real people and still got a wrong picture. Try another spot.');
    else {
      fb.good('More answers do not repair a one-sided sample. **Where you stand decides who gets counted.** Ask this about every survey, every app rating and, at a later stop, every AI.');
      done();
    }
  };
  root.append(para('Kaya wants to know the favourite dish of the whole hawker centre. She can ask 40 people. **Where should she stand?**'),
    h('div', { class: 'stackbtn' }, ...spots.map((s, i) => btn(s[0], () => ask(i, 40), 'chip'))), chart, h('p', { class: 'small' }, 'Coloured bar: your 40 answers. Black marker: the made-up truth for all 2,000 diners.'), fb);
};

/* ---------- Library: halve it ---------- */
SIMS.halve = (root, done, sid) => {
  let N = 1000;
  let secret;
  let lo;
  let hi;
  let n;
  let won = false;
  let slid = false;
  const fb = feedback();
  const shelf = h('div', { class: 'shelf' }, h('i'), h('b'));
  const inp = h('input', { id: 'guess', type: 'number', inputmode: 'numeric', min: 1, max: 1000 });
  const info = h('p', { class: 'ask', role: 'status' });
  const start = () => {
    secret = 1 + Math.floor(Math.random() * N);
    lo = 1;
    hi = N;
    n = 0;
    draw();
  };
  const draw = () => {
    shelf.children[0].style.cssText = `left:${(lo - 1) / N * 100}%;width:${Math.max((hi - lo + 1) / N * 100, 0.6)}%`;
    info.innerHTML = rich(`The book is somewhere from **${lo}** to **${hi}**. That leaves **${hi - lo + 1}** to check. Guesses so far: ${n}.`);
  };
  const go = () => {
    const x = Math.round(+inp.value);
    if (!(x >= lo && x <= hi)) return fb.hmm(`Pick a number from ${lo} to ${hi}. You already ruled out the rest.`);
    n++;
    shelf.children[1].style.left = (x - 0.5) / N * 100 + '%';
    if (x === secret) {
      won = true;
      lo = hi = x;
      draw();
      fb.good(`Found it in **${n}** ${n === 1 ? 'guess. Lucky!' : 'guesses.'} Always guessing the middle never needs more than **10** for 1,000 books. Otah, checking one by one, might need 1,000. Now move the slider below.`);
      if (slid) done();
      return;
    }
    const before = hi - lo + 1;
    if (x < secret) lo = x + 1;
    else hi = x - 1;
    const cut = Math.round((1 - (hi - lo + 1) / before) * 100);
    draw();
    fb.hmm(`${x < secret ? 'Go **higher**.' : 'Go **lower**.'} That guess threw away ${cut}% of the shelf.${cut < 35 ? ' Which guess always throws away half?' : ''}`);
    if (cut < 20) gem(sid, 'A guess in the middle always removes half of what is left.');
    inp.value = '';
    inp.focus();
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
  const size = [10, 100, 1000, 10000, 100000, 1000000, 10000000];
  const race = h('div', { class: 'race' });
  const range = h('input', { id: 'size', type: 'range', min: 0, max: 6, value: 2, oninput: () => { compare(); slid = true; if (won) done(); } });
  const compare = () => {
    const s = size[+range.value];
    const b = Math.ceil(Math.log2(s + 1));
    race.replaceChildren(...[['One by one', s], ['Halving', b]].map(([k, v]) => h('div', {}, h('b', {}, v.toLocaleString('en-SG')), h('span', {}, k + ', worst case'))),
      para(`With ${s.toLocaleString('en-SG')} books, looking at one book per second takes Otah up to **${dur(s)}**. Kaya needs **${b} seconds**.`));
  };
  const dur = (s) => (s < 120 ? s + ' seconds' : s < 7200 ? Math.round(s / 60) + ' minutes' : s < 172800 ? Math.round(s / 3600) + ' hours' : Math.round(s / 86400) + ' days');
  root.append(info, shelf, h('p', { class: 'row' }, h('label', { for: 'guess' }, 'Open book number'), inp, btn('Look', go, 'go'), btn('Hide a new book', () => { fb.clear(); start(); }, 'quiet')), fb,
    h('div', { class: 'ctl wide' }, h('label', { for: 'size' }, 'Size of the library'), range), race);
  start();
  compare();
};

/* ---------- Library: sort by neighbours ---------- */
SIMS.sorting = (root, done, sid) => {
  const books = { 5.13: 'Computer programs', 305.8: 'Peoples of Singapore', 398.2: 'Folk tales', 551.6: 'Weather', 641.59: 'Hawker cooking', 746.6: 'Batik' };
  const order0 = [641.59, 305.8, 746.6, 5.13, 551.6, 398.2];
  let a = order0.slice();
  let swaps = 0;
  let finished = false;
  const inv = (x) => x.reduce((s, v, i) => s + x.slice(i + 1).filter((w) => w < v).length, 0);
  const best = inv(order0);
  const fb = feedback();
  const row = h('ol', { class: 'books' });
  const count = h('p', { class: 'ask', role: 'status' });
  const draw = () => {
    row.replaceChildren(...a.map((v, i) => h('li', { style: `--h:${Math.round(v / 746 * 300)}` }, h('b', {}, v.toFixed(2).padStart(6, '0')), h('span', {}, books[v]),
      i < a.length - 1 ? btn('Swap', () => swap(i), 'mini') : null)));
    row.querySelectorAll('.mini').forEach((b, i) => b.setAttribute('aria-label', `Swap ${books[a[i]]} with ${books[a[i + 1]]}`));
    count.textContent = `Swaps: ${swaps}. Pairs still out of order: ${inv(a)}.`;
  };
  const swap = (i) => {
    const good = a[i] > a[i + 1];
    [a[i], a[i + 1]] = [a[i + 1], a[i]];
    swaps++;
    draw();
    if (!inv(a)) {
      finished = true;
      fb.good(swaps === best
        ? `Sorted in **${best} swaps**, the fewest possible with neighbour swaps. Each useful swap fixes exactly one wrong pair, so counting wrong pairs told you the answer before you began.`
        : `Sorted in ${swaps} swaps. It can be done in **${best}**: swap only when the left number is bigger. That rule, repeated, is **bubble sort**.`);
      done();
    } else if (!good) {
      fb.hmm('That pair was already in order, so the count of wrong pairs went up. Compare first, then swap.');
      gem(sid, 'Compare before you swap: a swap that fixes nothing costs you twice.');
    } else fb.clear();
  };
  root.append(para('Library books are shelved by number. You may only swap **neighbours**. Put the smallest on the left.'), count, h('div', { class: 'scroll' }, row), h('p', { class: 'row' }, btn('Start again', () => { a = order0.slice(); swaps = 0; fb.clear(); draw(); }, 'quiet')), fb);
  draw();
};

/* ---------- Trains: routes on a graph ---------- */
const NET = {
  at: { Home: [70, 80], Market: [210, 80], School: [350, 80], Library: [490, 80], Hospital: [210, 210], Stadium: [350, 210], Harbour: [490, 210], Beach: [630, 210], Museum: [350, 330], Garden: [560, 330] },
  edges: [
    ['Home', 'Market', 3, 'r'], ['Market', 'School', 3, 'r'], ['School', 'Library', 4, 'r'], ['Library', 'Beach', 6, 'r'],
    ['Market', 'Hospital', 2, 'b'], ['Hospital', 'Stadium', 3, 'b'], ['Stadium', 'Harbour', 3, 'b'], ['Harbour', 'Beach', 3, 'b'],
    ['School', 'Stadium', 2, 'y'], ['Stadium', 'Museum', 2, 'y'], ['Museum', 'Garden', 8, 'y'], ['Harbour', 'Garden', 2, 'y'],
  ],
  names: { r: 'Coral line', b: 'Teal line', y: 'Mango line' },
  color: { r: '#e5472f', b: '#0e8578', y: '#d99100' },
};
function bestRoute(from, to, change, closed) {
  // Dijkstra over (station, line) pairs so that changing trains costs time.
  const dist = { [from + '|']: 0 };
  const prev = {};
  const open = new Set([from + '|']);
  while (open.size) {
    const u = [...open].reduce((a, b) => (dist[a] <= dist[b] ? a : b));
    open.delete(u);
    const [s, l] = u.split('|');
    if (s === to) {
      const path = [];
      for (let k = u; k; k = prev[k]) path.unshift(k.split('|')[0]);
      return { min: dist[u], path };
    }
    for (const [a, b, m, line] of NET.edges) {
      if (a !== s && b !== s) continue;
      const v = a === s ? b : a;
      if (v === closed || s === closed) continue;
      const k = v + '|' + line;
      const d = dist[u] + m + (l && l !== line ? change : 0);
      if (dist[k] == null || d < dist[k]) {
        dist[k] = d;
        prev[k] = u;
        open.add(k);
      }
    }
  }
  return null;
}
function routeCost(path, change) {
  let min = 0;
  let ch = 0;
  let line = null;
  for (let i = 1; i < path.length; i++) {
    const e = NET.edges.find(([a, b]) => (a === path[i - 1] && b === path[i]) || (b === path[i - 1] && a === path[i]));
    min += e[2];
    if (line && e[3] !== line) ch++;
    line = e[3];
  }
  return { min: min + ch * change, ch };
}
SIMS.route = (root, done, sid) => {
  const trips = [
    ['Home', 'Garden', 4, null, 'Get Kaya from **Home** to the **Garden**. Each change of line costs 4 extra minutes.'],
    ['Home', 'Garden', 4, 'Harbour', '**Harbour** has just closed for repairs. Find the best way now.'],
    ['Home', 'Garden', 9, null, 'Harbour is open again. Today Kaya travels with Mr Lim, who uses a wheelchair. Lifts are at the far end of the platforms, so each change costs **9** minutes.'],
  ];
  let t = 0;
  let path = ['Home'];
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const sum = h('p', { class: 'note', role: 'status' });
  const box = h('div', { class: 'net' });
  const draw = () => {
    const [, , change, closed] = trips[t];
    const on = (a, b) => path.some((p, i) => i && ((path[i - 1] === a && p === b) || (path[i - 1] === b && p === a)));
    box.innerHTML = `<svg viewBox="0 0 700 390" role="group" aria-label="Train map">${NET.edges.map(([a, b, m, l]) => {
      const [x1, y1] = NET.at[a];
      const [x2, y2] = NET.at[b];
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on(a, b) ? 'var(--ink)' : 'transparent'}" stroke-width="20" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${NET.color[l]}" stroke-width="10" stroke-linecap="round"/><circle cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="15" fill="var(--bg)"/><text x="${(x1 + x2) / 2}" y="${(y1 + y2) / 2 + 6}" text-anchor="middle" class="m">${m}</text>`;
    }).join('')}${Object.entries(NET.at).map(([n, [x, y]]) => `<g class="st${path.includes(n) ? ' on' : ''}${n === closed ? ' shut' : ''}" data-n="${n}" tabindex="0" role="button" aria-label="${n}${n === closed ? ', closed' : ''}"><circle cx="${x}" cy="${y}" r="34" fill="transparent"/><circle class="dot" cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y - 27}" text-anchor="middle">${n}</text></g>`).join('')}</svg>`;
    const c = routeCost(path, change);
    sum.innerHTML = rich(path.length > 1 ? `${path.join(', ')}. **${c.min} minutes** with ${c.ch} change${c.ch === 1 ? '' : 's'}.` : 'Tap the next station along a line. Tap an earlier one to go back.');
  };
  const tap = (n) => {
    const [, to, change, closed] = trips[t];
    if (path.includes(n)) {
      path = path.slice(0, path.indexOf(n) + 1);
      return draw();
    }
    const last = path[path.length - 1];
    if (n === closed) return fb.hmm(n + ' is closed. Trains do not pass through.');
    if (!NET.edges.some(([a, b]) => (a === last && b === n) || (b === last && a === n))) return fb.hmm(`No direct track from ${last} to ${n}. Go one station at a time.`);
    path.push(n);
    fb.clear();
    draw();
    if (n !== to) return;
    const mine = routeCost(path, change);
    const best = bestRoute('Home', to, change, closed);
    if (mine.min > best.min) {
      fb.hmm(`You arrived in ${mine.min} minutes. A ${best.min} minute route exists. Tap an earlier station to go back and try another way.`);
      gem(sid, 'The first route that works is rarely the best one. Keep it, then look for a better one.');
      return;
    }
    if (t < trips.length - 1) {
      t++;
      path = ['Home'];
      ask.innerHTML = rich(`**Trip ${t + 1} of 3.** ` + trips[t][4]);
      fb.good(`${best.min} minutes. Nothing beats that. Now things change...`);
      draw();
    } else {
      fb.good(`${best.min} minutes, and the best route is different for Mr Lim. The map never changed. **What we chose to count** changed. Map apps use this same idea on graphs with millions of points.`);
      done();
    }
  };
  box.addEventListener('click', (e) => { const g = e.target.closest('[data-n]'); if (g) tap(g.dataset.n); });
  box.addEventListener('keydown', (e) => {
    const g = e.target.closest('[data-n]');
    if (g && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      const n = g.dataset.n;
      tap(n);
      box.querySelector(`[data-n="${n}"]`).focus();
    }
  });
  ask.innerHTML = rich('**Trip 1 of 3.** ' + trips[0][4]);
  root.append(ask, box, sum, h('p', { class: 'row' }, btn('Start this trip again', () => { path = ['Home']; fb.clear(); draw(); }, 'quiet')), h('p', { class: 'small' }, 'An invented network, simplified for this puzzle. Numbers are minutes.'), fb);
  draw();
};

/* ---------- Message: packets get lost and arrive late ---------- */
SIMS.packets = (root, done, sid) => {
  const fb = feedback();
  const inp = h('input', { id: 'msg', type: 'text', maxlength: 40, value: 'Ah Ma, we are bringing kaya cake at 6!' });
  const sea = h('div', { class: 'sea' });
  const slots = h('div', { class: 'slots' });
  const read = h('output', { class: 'order' });
  let parts = [];
  let got = {};
  let lost = 0;
  let held = null;
  const draw = () => {
    slots.replaceChildren(...parts.map((_, i) => h('button', { type: 'button', class: got[i] != null ? 'full' : '', onclick: () => drop(i) }, h('small', {}, 'Slot ' + (i + 1)), h('b', {}, got[i] != null ? got[i] : '?'))));
    read.textContent = parts.map((p, i) => (got[i] != null ? got[i] : '_'.repeat(p.length))).join('');
  };
  const parcel = (i) => {
    const b = btn('', () => {
      sea.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      held = { i, b };
    }, 'parcel');
    b.setAttribute('aria-pressed', 'false');
    b.append(h('small', {}, `No. ${i + 1} of ${parts.length}`), h('b', {}, parts[i]));
    return b;
  };
  const drop = (i) => {
    if (!held) return fb.hmm('Tap a parcel first, then the slot it belongs in.');
    if (held.i !== i) {
      gem(sid, 'Packets carry a number because they may arrive in any order.');
      return fb.hmm('Look at the number on the parcel. It tells you the slot.');
    }
    got[i] = parts[i];
    held.b.remove();
    held = null;
    draw();
    const missing = parts.map((_, k) => k).filter((k) => got[k] == null);
    if (!missing.length) {
      fb.good('Message complete, and Ah Ma never noticed the trouble. **Numbers** fix the order, and **asking again** fixes the loss. The network itself makes no promises. The rules at both ends, called **protocols**, create the trust.');
      done();
    } else if (missing.length === 1 && missing[0] === lost && !sea.children.length) {
      fb.hmm(`One slot is empty and no more parcels are coming. What should Ah Ma's tablet do?`);
      sea.append(btn(`Ask Kaya's phone to resend no. ${lost + 1}`, () => { sea.replaceChildren(parcel(lost)); fb.good('Only the missing parcel travels again, not the whole message.'); }, 'go'),
        btn('Guess the missing letters', () => { gem(sid, 'A computer should ask again rather than guess missing data.'); fb.hmm('Risky. What if it guesses "at 8" and dinner is cold? Computers ask again.'); }, 'chip'));
    } else fb.clear();
  };
  const send = () => {
    const text = [...inp.value.trim()].join('') || 'Hello Ah Ma!';
    const size = Math.max(4, Math.ceil(text.length / 6));
    parts = [];
    for (let i = 0; i < text.length; i += size) parts.push(text.slice(i, i + size));
    got = {};
    held = null;
    lost = Math.floor(Math.random() * parts.length);
    let mix = shuffle(parts.map((_, i) => i).filter((i) => i !== lost));
    if (mix.length > 1 && mix.every((v, i) => !i || v > mix[i - 1])) mix.reverse();
    sea.replaceChildren(...mix.map(parcel));
    draw();
    fb.hmm(`Your message was cut into ${parts.length} parcels. They took different cables, arrived out of order, and something is missing. Rebuild it.`);
  };
  root.append(h('p', { class: 'row' }, h('label', { for: 'msg' }, 'Message'), inp, btn('Send across the sea', send, 'go')),
    h('b', {}, 'Arriving at Ah Ma\'s tablet'), sea, slots, read, fb);
  send();
};

/* ---------- Message: the inbox ---------- */
SIMS.inbox = (root, done, sid) => {
  const mail = [
    ['Unknown number', 'Hi Grandma, I dropped my phone, this is my new number. Can you PayNow $300 for the repair? Urgent, don\'t tell Mum.', 1, 'New number, money, hurry and a secret: four warning signs together. Call the old number, or ask something only the real person knows.'],
    ['Class chat', 'Reminder: bring your art apron tomorrow. Ms Tan says the pot painting is in the hall.', 0, 'It asks for nothing risky, comes from a chat you know, and is easy to check with a classmate.'],
    ['Parcel service', 'Your parcel is held. Pay $1.20 within 2 hours: sg-post-redelivery.example/pay', 1, 'A tiny fee, a countdown and a strange web address. The small amount is bait to collect card details. Open the real app yourself instead of the link.'],
    ['Your bank app', 'You have a new e-statement. Open the app to view it.', 0, 'No link and no demand. It sends you to a place you already trust and can open yourself.'],
    ['Recruiter Amy', 'Earn $200 a day liking videos! Just use your own bank account to receive and pass on payments.', 1, 'Easy money for lending a bank account makes you part of moving stolen money. That can be a crime, even if you did not know.'],
  ];
  let i = 0;
  let ok = 0;
  const fb = feedback();
  const card = h('div', { class: 'mail' });
  const row = h('div', { class: 'row' });
  const show = () => {
    if (i === mail.length) {
      card.replaceChildren(h('b', {}, `${ok} of ${mail.length} judged well on the first look`), para('Being fooled is not being foolish. In 2025 police recorded **41,974** scam and cybercrime cases here, with about **$913 million** lost, so sharing what you know protects people. When unsure, call the ScamShield helpline at **1799**.'));
      row.replaceChildren(btn('Go again', () => { i = 0; ok = 0; fb.clear(); show(); }, 'quiet'));
      done();
      return;
    }
    card.replaceChildren(h('small', {}, `Message ${i + 1} of ${mail.length}`), h('b', {}, mail[i][0]), h('p', {}, mail[i][1]));
    row.replaceChildren(btn('Looks fine', () => judge(0), 'chip'), btn('Stop, warning signs', () => judge(1), 'chip'));
  };
  const judge = (v) => {
    const right = v === mail[i][2];
    if (right) { ok++; fb.good(mail[i][3]); } else { fb.hmm(mail[i][3]); gem(sid, 'Hurry, secrecy, money and a new channel: when they come together, stop and check another way.'); }
    row.replaceChildren(btn('Next', () => { i++; fb.clear(); show(); }, 'go'));
  };
  root.append(card, row, fb);
  show();
};

/* ---------- Canal: a control loop with memory ---------- */
function canalRun(openAt, closeAt, storm) {
  let water = 25;
  let tank = 0;
  let gate = false;
  let flips = 0;
  let flood = 0;
  const log = [];
  for (let t = 0; t < 120; t++) {
    const rain = storm(t);
    water += rain - 1.1;
    if (!gate && water >= openAt) { gate = true; flips++; }
    else if (gate && water <= closeAt) { gate = false; flips++; }
    if (gate && tank < 100) {
      const f = Math.min(2.5, 100 - tank, Math.max(0, water - 5));
      water -= f;
      tank += f;
    }
    water = Math.max(5, water);
    if (water > 100) flood++;
    log.push({ water: Math.min(water, 120), gate, tank });
  }
  return { log, flips, flood, tank };
}
const storm1 = (t) => (t < 15 ? 0.8 : t < 45 ? 2.2 : t < 60 ? 1.2 : t < 85 ? 6 : t < 100 ? 1 : 0.2);
SIMS.canal = (root, done, sid) => {
  let a = 40;
  let b = 40;
  let me = 0;
  const fb = feedback();
  const box = h('div', { class: 'chart' });
  const nums = h('div', { class: 'numbers' });
  const la = h('b');
  const lb = h('b');
  const draw = (r, upto) => {
    const X = (t) => 44 + t * 5.4;
    const Y = (v) => 210 - v * 1.6;
    const L = r ? r.log.slice(0, upto) : [];
    const gates = [];
    L.forEach((p, t) => { if (p.gate) gates.push(`<rect x="${X(t)}" y="222" width="5.6" height="14" fill="#e5472f"/>`); });
    box.innerHTML = `<svg viewBox="0 0 700 262" role="img" aria-label="Water level over two hours of rain">
      <rect x="44" y="18" width="648" height="32" fill="#e5472f" opacity=".16"/>
      <line x1="44" x2="692" y1="50" y2="50" stroke="#e5472f" stroke-width="2"/><text x="52" y="40">Flooding above here</text>
      <line x1="44" x2="692" y1="${Y(a)}" y2="${Y(a)}" stroke="currentColor" stroke-dasharray="8 6" opacity=".6"/><text x="690" y="${Y(a) - 6}" text-anchor="end">open at ${a}%</text>
      <line x1="44" x2="692" y1="${Y(b)}" y2="${Y(b)}" stroke="currentColor" stroke-dasharray="3 5" opacity=".6"/><text x="690" y="${Y(b) + 17}" text-anchor="end">close at ${b}%</text>
      ${L.length ? `<polyline fill="none" stroke="#1592b5" stroke-width="4" points="${L.map((p, t) => X(t) + ',' + Y(p.water)).join(' ')}"/>` : ''}
      ${gates.join('')}<text x="44" y="256">Red blocks: gate open</text><text x="692" y="256" text-anchor="end">2 hours</text>
      <text x="38" y="${Y(100) + 5}" text-anchor="end">100</text><text x="38" y="${Y(0) + 5}" text-anchor="end">0</text></svg>`;
  };
  const run = async () => {
    const id = ++me;
    const r = canalRun(a, b, storm1);
    for (let t = 0; t <= 120; t += 4) {
      if (id !== me || !root.isConnected) return;
      draw(r, t);
      await wait(35);
    }
    nums.replaceChildren(...[['Minutes of flooding', r.flood], ['Times the gate moved', r.flips], ['Tank used', Math.round(r.tank) + '%']].map(([k, v]) => h('div', {}, h('b', {}, v), h('span', {}, k))));
    if (r.flood === 0 && r.flips <= 4) {
      fb.good('Dry streets and a calm gate. You found two ideas engineers rely on. **Act before the peak**: open while there is still room to spare. **Leave a gap** between open and close so the gate does not flutter. The gap is called **hysteresis**, and your air conditioner has one too.');
      done();
    } else if (r.flood > 0 && a >= 55) {
      fb.hmm(`${r.flood} minutes of flooding. The gate opened too late to catch up with the heavy burst. Try opening earlier.`);
      gem(sid, 'A control system must act before the limit, because its action takes time to work.');
    } else if (r.flood > 0) fb.hmm(`${r.flood} minutes of flooding, so close. The gate shut while the canal was still fairly full, leaving no room for the next burst. Try closing at a lower level.`);
    else {
      fb.hmm(`No flood, but the gate moved ${r.flips} times and its motor will wear out. What if the closing level were much lower than the opening level?`);
      gem(sid, 'One threshold makes a system flutter. Two thresholds with a gap make it calm.');
    }
  };
  const slider = (id, label, val, out, on) => {
    const s = h('input', { id, type: 'range', min: 10, max: 95, step: 5, value: val, oninput: () => { on(+s.value); out.textContent = s.value + '%'; me++; draw(); } });
    out.textContent = val + '%';
    return h('div', { class: 'ctl wide' }, h('label', { for: id }, label, ' ', out), s);
  };
  const sb = slider('closeAt', 'Close the gate at', b, lb, (v) => { b = Math.min(v, a); if (v > a) { sb.querySelector('input').value = a; setTimeout(() => { lb.textContent = a + '%'; }); } });
  root.append(slider('openAt', 'Open the gate at', a, la, (v) => { a = v; if (b > a) { b = a; sb.querySelector('input').value = b; lb.textContent = b + '%'; } }), sb,
    h('p', { class: 'row' }, btn('Let it rain', run, 'go')), box, nums, h('p', { class: 'small' }, 'A simplified model with an invented storm. Real drainage systems use many sensors and forecasts.'), fb);
  draw();
};

/* ---------- Durian: k nearest neighbours ---------- */
const DUR = [
  [2.1, 2.4, 0], [3, 1.6, 0], [1.4, 3.6, 0], [3.8, 3, 0], [2.6, 4.3, 0], [4.4, 1.9, 0], [5.6, 6.3, 0],
  [7.2, 7.6, 1], [8.3, 6.8, 1], [6.5, 8.4, 1], [8.8, 8.3, 1], [7.7, 9, 1], [6.1, 7, 1], [4.6, 5.9, 1],
];
const GREENRIPE = [[7.6, 2.2, 1], [8.4, 3.1, 1], [7.1, 3.4, 1], [8.9, 1.8, 1], [8, 4.2, 1]]; // ripe although green
const GREENTEST = [[7.9, 2.7, 1], [8.6, 2.3, 1], [7.4, 2.9, 1], [8.2, 3.6, 1]];
function knn(train, x, y, k) {
  const near = train.map((p) => ({ p, d: Math.hypot(p[0] - x, p[1] - y) })).sort((a, b) => a.d - b.d).slice(0, k);
  const yes = near.filter((n) => n.p[2]).length;
  return { near, ripe: yes * 2 > k, yes };
}
SIMS.durian = (root, done, sid) => {
  let k = 1;
  let me = [5.3, 6.4];
  let more = false;
  let tested = false;
  let phase = 0;
  const fb = feedback();
  const box = h('div', { class: 'chart plot' });
  const note = h('p', { class: 'note', role: 'status' });
  const ask = h('p', { class: 'ask' });
  const X = (v) => 56 + v * 52;
  const Y = (v) => 392 - v * 36;
  const train = () => (more ? DUR.concat(GREENRIPE) : DUR);
  const asks = [
    '**Part 1.** Tap the chart to drop a mystery durian. Find a spot where asking **1** neighbour and asking **5** neighbours give different answers.',
    '**Part 2.** A farmer brings a variety that stays **green even when ripe**. Press the test button.',
    '**Part 3.** The machine was wrong without any sign of doubt. Teach it, then test again.',
  ];
  const draw = () => {
    const r = knn(train(), me[0], me[1], k);
    const du = (x, y, ripe, cls) => (ripe
      ? `<circle cx="${X(x)}" cy="${Y(y)}" r="10" class="ripe ${cls || ''}"/>`
      : `<rect x="${X(x) - 9}" y="${Y(y) - 9}" width="18" height="18" rx="3" class="raw ${cls || ''}"/>`);
    box.innerHTML = `<svg viewBox="0 0 600 440" role="img" aria-label="Durians plotted by smell and colour"><rect x="56" y="32" width="520" height="360" fill="var(--soft)"/>
      ${r.near.map((n) => `<line x1="${X(me[0])}" y1="${Y(me[1])}" x2="${X(n.p[0])}" y2="${Y(n.p[1])}" stroke="var(--ink)" stroke-width="3"/>`).join('')}
      ${train().map((p) => du(...p)).join('')}${tested ? GREENTEST.map((p) => { const ok = knn(train(), p[0], p[1], k).ripe; return `<text x="${X(p[0])}" y="${Y(p[1]) + 8}" text-anchor="middle" class="${ok ? 'tick' : 'cross'}">${ok ? 'ok' : 'x'}</text>`; }).join('') : ''}
      <circle cx="${X(me[0])}" cy="${Y(me[1])}" r="14" fill="var(--bg)" stroke="var(--ink)" stroke-width="4"/><text x="${X(me[0])}" y="${Y(me[1]) + 6}" text-anchor="middle">?</text>
      <text x="316" y="424" text-anchor="middle">Smell: faint to strong</text><text x="24" y="212" text-anchor="middle" transform="rotate(-90 24 212)">Colour: green to gold</text></svg>`;
    note.innerHTML = rich(`Asking the nearest **${k}**: ${r.yes} say ripe, ${k - r.yes} say unripe. The machine answers **${r.ripe ? 'ripe' : 'unripe'}**.`);
    if (phase === 0 && knn(train(), me[0], me[1], 1).ripe !== knn(train(), me[0], me[1], 5).ripe && usedK.size > 1) {
      phase = 1;
      ask.innerHTML = rich(asks[1]);
      fb.good('Found one. With 1 neighbour, a single odd durian decides. With 5, the crowd smooths it out. The machine has **no idea what a durian is**. It only measures distance to past examples.');
    }
  };
  const usedK = new Set([1]);
  const test = () => {
    tested = true;
    const n = GREENTEST.filter((p) => knn(train(), p[0], p[1], k).ripe).length;
    draw();
    if (!more) {
      phase = Math.max(phase, 2);
      ask.innerHTML = rich(asks[2]);
      teach.hidden = false;
      fb.hmm(`The four new durians are all ripe. The machine got **${n} of 4** right. It learnt that ripe means golden because golden ones were all it ever saw. This is **bias from data**: no one meant harm, and someone still loses out.`);
    } else {
      fb.good(`**${n} of 4** right after adding five examples of the new variety. The rule did not change; the examples did. Before trusting any AI, ask **who and what was missing from its examples**.`);
      if (n === 4) done();
      else fb.hmm(`${n} of 4 right. Try a different number of neighbours and test again.`);
    }
  };
  const teach = btn('Add 5 examples of the new variety', () => { more = true; tested = false; teach.disabled = true; draw(); fb.good('Added. Test again.'); }, 'chip');
  teach.hidden = true;
  box.addEventListener('click', (e) => {
    const s = box.querySelector('svg').getBoundingClientRect();
    const x = ((e.clientX - s.left) / s.width * 600 - 56) / 52;
    const y = (392 - (e.clientY - s.top) / s.height * 440) / 36;
    me = [Math.min(10, Math.max(0, x)), Math.min(10, Math.max(0, y))];
    draw();
  });
  const nudge = (dx, dy) => () => { me = [Math.min(10, Math.max(0, me[0] + dx)), Math.min(10, Math.max(0, me[1] + dy))]; draw(); };
  ask.innerHTML = rich(asks[0]);
  root.append(ask, h('div', { class: 'two' }, box, h('div', {},
    picker('Neighbours to ask (k)', [[1, '1'], [3, '3'], [5, '5']], 1, (v) => { k = +v; usedK.add(k); draw(); }), note,
    h('div', { class: 'row pad', role: 'group', 'aria-label': 'Move the mystery durian' }, btn('Less smell', nudge(-0.5, 0), 'mini'), btn('More smell', nudge(0.5, 0), 'mini'), btn('Greener', nudge(0, -0.5), 'mini'), btn('More golden', nudge(0, 0.5), 'mini')),
    h('p', { class: 'key' }, h('i', { class: 'r' }), 'ripe', h('i', { class: 'u' }), 'unripe'),
    h('div', { class: 'stackbtn' }, btn('Test the green-when-ripe variety', test, 'go'), teach))), h('p', { class: 'small' }, 'Invented measurements on a 0 to 10 scale.'), fb);
  draw();
};

/* ---------- Durian: the next-word machine ---------- */
SIMS.nextword = (root, done, sid) => {
  const seed = 'Kaya likes kaya toast.\nKaya likes the library.\nThe otter likes fish.\nThe otter likes the river.\nThe uncle makes good kopi.\nThe uncle likes the otter.\nGood kopi makes the uncle happy.';
  const fb = feedback();
  const src = h('textarea', { id: 'corpus', rows: 7, spellcheck: 'false' }, seed);
  src.value = seed;
  const line = h('output', { class: 'order' });
  const opts = h('div', { class: 'bars pickbars' });
  let words = [];
  let made = 0;
  const table = () => {
    const m = {};
    src.value.split(/[\n.!?]+/).forEach((s) => {
      const w = ['^', ...(s.toLowerCase().match(/[\p{L}\p{N}'-]+/gu) || []), '$'];
      if (w.length < 3) return;
      for (let i = 0; i < w.length - 1; i++) {
        const row = Object.prototype.hasOwnProperty.call(m, w[i]) ? m[w[i]] : (m[w[i]] = Object.create(null));
        row[w[i + 1]] = (row[w[i + 1]] || 0) + 1;
      }
    });
    return m;
  };
  const show = () => {
    const m = table();
    const last = words.length ? words[words.length - 1] : '^';
    const next = Object.prototype.hasOwnProperty.call(m, last) ? Object.entries(m[last]) : [];
    const sum = next.reduce((a, [, c]) => a + c, 0);
    line.textContent = words.length ? words.join(' ') + '...' : 'Pick a first word';
    if (!next.length) { opts.replaceChildren(h('p', {}, 'It has never seen a word follow this one, so it is stuck. Start again or give it more text.')); return; }
    opts.replaceChildren(...next.sort((a, b) => b[1] - a[1]).slice(0, 6).map(([w, c]) => {
      const p = Math.round(c / sum * 100);
      return h('button', { type: 'button', onclick: () => add(w) }, h('span', {}, w === '$' ? '(full stop)' : w), h('div', {}, h('i', { style: `width:${p}%` })), h('b', {}, p + '%'));
    }));
  };
  const add = (w) => {
    if (w === '$' || words.length > 14) {
      const s = words.join(' ');
      const known = src.value.toLowerCase().split(/[\n.!?]+/).map((x) => x.trim()).includes(s);
      made++;
      line.textContent = s + '.';
      if (known) fb.hmm('That sentence was in its examples, word for word. Can you steer it to a sentence **nobody wrote**?');
      else {
        fb.good(`"${s.replace(/[<&*\x60[\]]/g, '')}" was never in the examples. It sounds fluent. **Is it true?** The machine cannot tell: it only knows which word often comes next. Chatbots use far bigger models that weigh much more context, and they too can produce smooth sentences that are false.`);
        done();
      }
      words = [];
      opts.replaceChildren(btn('Start another sentence', show, 'chip'));
      return;
    }
    words.push(w);
    show();
  };
  src.addEventListener('input', () => { words = []; show(); });
  root.append(h('div', { class: 'two' }, h('div', {}, h('label', { for: 'corpus' }, 'Everything this machine has ever read'), src), h('div', {}, line, opts, h('p', { class: 'row' }, btn('Start again', () => { words = []; fb.clear(); show(); }, 'quiet')))), fb);
  show();
};
