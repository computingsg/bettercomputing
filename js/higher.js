// Interactives for the H2 course: call stacks, stacks and queues, linked lists, trees, hashing, sorting, growth, web pages, injection and clustering.

/* ---------- The call stack. d: { steps: [['call', text, note] | ['ret', value, hint]], end } ---------- */
USE.calls = (root, d, done) => {
  let i = 0;
  let S = [];
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const view = h('ol', { class: 'frames', 'aria-label': 'Call stack, newest call first' });
  const inp = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Return value' });
  const row = h('p', { class: 'row' });
  const draw = () => {
    const s = d.steps[i];
    view.replaceChildren(...S.slice().reverse().map((f, k) => h('li', { class: k ? '' : 'top-f' }, h('code', {}, f[1]), h('span', {}, f[3] || f[2]))));
    if (!S.length) view.append(h('li', { class: 'none' }, 'The stack is empty.'));
    if (!s) { ask.innerHTML = rich(`**Finished.** ${d.end}`); row.replaceChildren(btn('Start again', () => { i = 0; S = []; fb.clear(); draw(); }, 'quiet')); done(); return; }
    if (s[0] === 'call') { ask.innerHTML = rich(S.length ? `\`${S.at(-1)[1]}\` cannot finish yet. It calls \`${s[1]}\`.` : `The program calls \`${s[1]}\`.`); row.replaceChildren(btn('Push the call', () => { S.push(s); i++; fb.clear(); draw(); }, 'go')); return; }
    ask.innerHTML = rich(`Every call that \`${S.at(-1)[1]}\` was waiting for has finished. What does it **return**?`);
    inp.value = '';
    row.replaceChildren(inp, btn('Return', answer, 'go'));
  };
  const answer = () => {
    const s = d.steps[i];
    if (inp.value.trim() !== String(s[1])) return fb.hmm(s[2]);
    const f = S.pop();
    if (S.length) { const p = S.at(-1); p[3] = `${p[3] || p[2]}; received ${s[1]}`; }
    fb.good(`\`${f[1]}\` returned **${s[1]}**, and its frame was removed from the stack.`);
    d.steps.forEach((x) => { if (x === f) x.length = 3; });
    i++;
    draw();
  };
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') answer(); });
  root.append(ask, row, view, fb);
  draw();
};

/* ---------- Slots: tap the index that an operation uses.
   d: { kind: 'stack' | 'queue' | 'hash', size, ops: ['push A', 'pop', 'add 23', ...], end } ---------- */
function slotSteps(d) {
  const A = Array(d.size).fill('');
  const out = [];
  let top = -1;
  let head = 0;
  let tail = -1;
  let n = 0;
  for (const op of d.ops) {
    const [w, x] = op.split(' ');
    let a;
    let why;
    let hint;
    let ask;
    if (d.kind === 'stack') {
      if (w === 'push') {
        ask = `**push("${x}")**. Which index will hold ${x}?`;
        if (top === d.size - 1) { a = 'full'; why = 'There is no space, so the push is refused. This is **stack overflow**.'; hint = 'Look for an empty slot above the top.'; } else { a = ++top; A[a] = x; why = `\`top\` goes up to ${a}, and ${x} is stored there.`; hint = 'Add 1 to top, then store the item.'; }
      } else {
        ask = '**pop()**. Which index does the item come from?';
        if (top < 0) { a = 'empty'; why = 'There is nothing to remove. This is **stack underflow**.'; hint = 'Is there anything in the stack?'; } else { a = top; why = `${A[top]} was the last in, so it is the first out. \`top\` goes down to ${top - 1}.`; A[top] = ''; top--; hint = 'The last item in is the first out. Look at top.'; }
      }
    } else if (d.kind === 'queue') {
      if (w === 'enqueue') {
        ask = `**enqueue("${x}")**. Which index will hold ${x}?`;
        if (n === d.size) { a = 'full'; why = `The count is ${n}, which is the size of the array. The queue refuses ${x} and does not overwrite the item at the front.`; hint = 'Count the items.'; } else { tail = (tail + 1) % d.size; a = tail; A[a] = x; n++; why = a === 0 && out.length ? `(${d.size - 1} + 1) MOD ${d.size} = 0, so \`tail\` **wraps around** to the space at the start.` : `\`tail\` moves to ${a}.`; hint = `Work out (tail + 1) MOD ${d.size}.`; }
      } else {
        ask = '**dequeue()**. Which index does the item leave from?';
        if (!n) { a = 'empty'; why = 'The count is 0, so there is nothing to remove.'; hint = 'Count the items.'; } else { a = head; why = `${A[head]} waited the longest. \`head\` moves to ${(head + 1) % d.size}.`; A[head] = ''; head = (head + 1) % d.size; n--; hint = 'The first item in is the first out. Look at head.'; }
      }
    } else {
      const k = +x;
      const home = k % d.size;
      let j = home;
      const seen = [];
      if (w === 'add') {
        while (A[j] !== '' && seen.length < d.size) { seen.push(j); j = (j + 1) % d.size; }
        a = j;
        A[j] = x;
        ask = `**Insert ${x}.** The hash function is key MOD ${d.size}. Which slot will it use?`;
        why = seen.length ? `${x} MOD ${d.size} = ${home}, which is taken. This is a **collision**. Moving on one slot at a time leads to ${j}.` : `${x} MOD ${d.size} = ${home}, and the slot is free.`;
        hint = `Divide ${x} by ${d.size} and take the remainder. If that slot is full, try the next one, and go back to 0 after ${d.size - 1}.`;
      } else {
        while (A[j] !== '' && A[j] !== x && seen.length < d.size) { seen.push(j); j = (j + 1) % d.size; }
        a = j;
        ask = `**Search for ${x}.** At which slot does the search stop?`;
        why = A[j] === x ? `It is found after ${seen.length + 1} ${seen.length ? 'checks' : 'check'}, and not after looking at every slot.` : `Slot ${j} is empty. If ${x} were in the table, it would have been placed here or earlier. So it is **not in the table**, after ${seen.length + 1} ${seen.length ? 'checks' : 'check'}.`;
        hint = 'Begin at the slot given by the hash function. Move on until you find the key, or reach an empty slot.';
      }
    }
    out.push({ ask, a, why, hint, A: A.slice(), marks: d.kind === 'stack' ? { top } : d.kind === 'queue' ? { head, tail, count: n } : {} });
  }
  return out;
}
USE.slots = (root, d, done) => {
  const steps = slotSteps(d);
  let i = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const view = h('div', { class: 'slots', role: 'group', 'aria-label': 'Array' });
  const vars = h('p', { class: 'mark', role: 'status' });
  const first = d.kind === 'stack' ? { top: -1 } : d.kind === 'queue' ? { head: 0, tail: -1, count: 0 } : {};
  const pickSlot = (k) => {
    const s = steps[i];
    if (!s) return;
    if (k !== s.a) return fb.hmm(s.hint);
    fb.good(s.why);
    i++;
    draw();
  };
  const draw = () => {
    const now = i ? steps[i - 1] : { A: Array(d.size).fill(''), marks: first };
    const s = steps[i];
    ask.innerHTML = rich(s ? `${i + 1} of ${steps.length}. ${s.ask}` : `**All done.** ${d.end}`);
    view.replaceChildren(...now.A.map((x, k) => h('button', { type: 'button', class: x === '' ? '' : 'has', disabled: !s, 'aria-label': `Index ${k}, ${x === '' ? 'empty' : x}`, onclick: () => pickSlot(k) }, h('small', {}, k), h('b', {}, x === '' ? '\u00a0' : x), h('i', {}, Object.entries(now.marks).filter(([m, v]) => m !== 'count' && v === k).map(([m]) => m).join(', ')))));
    vars.textContent = Object.entries(now.marks).map(([m, v]) => `${m} = ${v}`).join('   ');
    extra.replaceChildren(...(d.kind === 'hash' || !s ? [] : [btn('It is full', () => pickSlot('full'), 'chip'), btn('It is empty', () => pickSlot('empty'), 'chip')]), ...(s ? [] : [btn('Start again', () => { i = 0; fb.clear(); draw(); }, 'quiet')]));
    if (!s) done();
  };
  const extra = h('p', { class: 'row' });
  root.append(ask, view, vars, extra, fb);
  draw();
};

/* ---------- Linked list. d: { data: [..], next: [..], start, goals: [{ q, want: [..], why, hint }] } ---------- */
USE.linked = (root, d, done, id) => {
  let start = d.start;
  let next = d.next.slice();
  const walk = () => { const seen = []; let p = start; while (p >= 0 && p < d.data.length && !seen.includes(p)) { seen.push(p); p = next[p]; } return { seen, loop: p >= 0 }; };
  const view = h('p', { class: 'chain', role: 'status' });
  const table = h('div', { class: 'scroll' });
  const sel = (label, now, set) => h('select', { 'aria-label': label, onchange: (e) => { set(+e.target.value); draw(); } }, ...[-1, ...d.data.keys()].map((k) => h('option', { value: k, selected: k === now }, k < 0 ? '−1 (end)' : String(k))));
  const draw = () => {
    const { seen, loop } = walk();
    view.replaceChildren(h('b', {}, 'start'), ...seen.flatMap((k) => [h('i', {}, '→'), h('span', {}, d.data[k])]), h('i', {}, '→'), h('b', {}, loop ? 'back to an earlier node!' : 'end'));
    table.replaceChildren(h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...['Index', 'Data', 'Next', 'Reached?'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...d.data.map((x, k) => h('tr', {}, h('td', {}, k), h('td', {}, x), h('td', {}, sel(`Next pointer of ${x}`, next[k], (v) => { next[k] = v; })), h('td', {}, seen.includes(k) ? 'Yes' : 'No'))))), h('p', { class: 'row' }, h('span', {}, 'start = '), sel('Start pointer', start, (v) => { start = v; })));
  };
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => { const w = walk(); return !w.loop && w.seen.map((k) => d.data[k]).join() === g.want.join(); } })), done, d.end);
  draw();
  root.append(t.ask, view, table, h('p', { class: 'row' }, btn('Check the list', () => t.check(), 'go'), btn('Start again', () => { start = d.start; next = d.next.slice(); draw(); }, 'quiet'), t.hint), t.fb);
  root.linked = { next: () => next, set: (k, v) => { if (k === 'start') start = v; else next[k] = v; draw(); } };
};

/* ---------- Binary search tree. d: { keys: [..], orders: ['in', 'pre', 'post', 'level'], end } ---------- */
const treeInsert = (T, v) => { if (!T) return { v, l: null, r: null }; if (v < T.v) T.l = treeInsert(T.l, v); else T.r = treeInsert(T.r, v); return T; };
const treeOrder = (T, o) => {
  if (o === 'level') { const q = T ? [T] : []; const out = []; while (q.length) { const n = q.shift(); out.push(n.v); for (const c of [n.l, n.r]) if (c) q.push(c); } return out; }
  if (!T) return [];
  const [l, r] = [treeOrder(T.l, o), treeOrder(T.r, o)];
  return o === 'in' ? [...l, T.v, ...r] : o === 'pre' ? [T.v, ...l, ...r] : [...l, ...r, T.v];
};
const ORDER_TXT = {
  in: ['In-order', 'left subtree, node, right subtree', 'In-order traversal of a binary search tree gives the values in **sorted order**.'],
  pre: ['Pre-order', 'node, left subtree, right subtree', 'Insert the values into an empty tree in this order, and you get the same tree back. It is a good way to save a tree.'],
  post: ['Post-order', 'left subtree, right subtree, node', 'Every child comes before its parent. It suits jobs such as deleting a tree safely, or adding up the sizes of folders.'],
  level: ['Breadth-first', 'level by level, from left to right', 'It uses a **queue**. The other three are depth-first, and use a **stack** or recursion.'],
};
USE.tree = (root, d, done) => {
  let T = null;
  let k = 0;
  let o = 0;
  let got = [];
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const pic = h('div', { class: 'stage tree' });
  const line = h('p', { class: 'mark', role: 'status' });
  const depth = 5;
  const draw = () => {
    const parts = [];
    const lines = [];
    const spot = (x, y, text, cls, label, f) => parts.push([x, y, text, cls, label, f]);
    const rec = (n, x, y, w, path) => {
      if (!n) { if (k < d.keys.length && y <= 46 + 62 * (depth - 1)) spot(x, y, '+', 'gap-n', `Empty place ${path || 'root'}`, () => put(path)); return; }
      for (const [c, s, p] of [[n.l, -1, 'left'], [n.r, 1, 'right']]) if (c || (k < d.keys.length && y < 46 + 62 * (depth - 1))) { lines.push(`<path d="M${x} ${y}L${x + s * w} ${y + 62}" stroke="var(--line)" stroke-width="3"${c ? '' : ' stroke-dasharray="4 5"'}/>`); rec(c, x + s * w, y + 62, w / 2, `${path} ${p}`.trim()); }
      spot(x, y, n.v, got.includes(n.v) ? 'seen-n' : 'node-n', `Node ${n.v}`, () => visit(n.v));
    };
    rec(T, 320, 34, 156, '');
    pic.innerHTML = `<svg viewBox="0 0 640 ${46 + 62 * (depth - 1)}" role="group" aria-label="Binary search tree">${lines.join('')}</svg>`;
    const svg = pic.firstChild;
    for (const [x, y, text, cls, label, f] of parts) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = `<circle cx="${x}" cy="${y}" r="${cls === 'gap-n' ? 14 : 20}"/><text x="${x}" y="${y + 6}" text-anchor="middle">${text}</text>`;
      g.setAttribute('class', cls);
      if (cls === 'gap-n' || k >= d.keys.length) { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', label); g.addEventListener('click', f); g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); }
      svg.append(g);
    }
    if (k < d.keys.length) { ask.innerHTML = rich(`**Insert ${d.keys[k]}** (${k + 1} of ${d.keys.length}). Smaller values go left and larger values go right. Tap the empty place where it belongs.`); line.textContent = ''; } else if (o < d.orders.length) { const x = ORDER_TXT[d.orders[o]]; ask.innerHTML = rich(`**${x[0]} traversal:** ${x[1]}. Tap the nodes in the order that they are visited.`); line.textContent = `Visited: ${got.join(', ') || 'none yet'}`; } else { ask.innerHTML = rich(`**All done.** ${d.end}`); line.textContent = ''; done(); }
  };
  const put = (path) => {
    const v = d.keys[k];
    let n = T;
    const want = [];
    while (n) { const s = v < n.v ? 'left' : 'right'; want.push([n.v, s]); n = s === 'left' ? n.l : n.r; }
    const ok = want.map((x) => x[1]).join(' ') === path;
    if (!ok) { const w = want.find((x, i) => path.split(' ')[i] !== x[1]) || want.at(-1); return fb.hmm(`Begin at the root and compare at each node. At ${w[0]}, ${v} is ${w[1] === 'left' ? 'smaller, so go left' : 'larger, so go right'}.`); }
    T = treeInsert(T, v);
    k++;
    fb.good(want.length ? `${want.length} ${want.length === 1 ? 'comparison' : 'comparisons'}: ${want.map((x) => `${x[1]} at ${x[0]}`).join(', ')}.` : `${v} is the first value, so it becomes the **root**.`);
    draw();
  };
  const visit = (v) => {
    if (k < d.keys.length || o >= d.orders.length) return;
    const L = treeOrder(T, d.orders[o]);
    if (got.includes(v)) return;
    if (v !== L[got.length]) return fb.hmm({ in: 'Go as far left as you can before you visit a node.', pre: 'Visit the node first, then all of its left subtree, and then its right subtree.', post: 'Visit a node only after both of its subtrees are finished.', level: 'Finish one level, from left to right, before you go down to the next.' }[d.orders[o]]);
    got.push(v);
    fb.clear();
    if (got.length === L.length) { fb.good(`${L.join(', ')}. ${ORDER_TXT[d.orders[o]][2]}`); got = []; o++; }
    draw();
  };
  root.append(ask, pic, line, fb);
  draw();
  requestAnimationFrame(() => { pic.scrollLeft = (pic.scrollWidth - pic.clientWidth) / 2; });
};

/* ---------- What does the list look like next? d: { rounds: [{ how, q, list, at, wrong: [[..], ..], why, hint }] } ---------- */
const PASS = {
  bubble: (L) => { const A = L.slice(); for (let i = 0; i < A.length - 1; i++) if (A[i] > A[i + 1]) [A[i], A[i + 1]] = [A[i + 1], A[i]]; return A; },
  insertion: (L, at) => { const A = L.slice(); const v = A[at]; let j = at; while (j > 0 && A[j - 1] > v) { A[j] = A[j - 1]; j--; } A[j] = v; return A; },
  merge: (L, w) => { const out = []; for (let i = 0; i < L.length; i += 2 * w) out.push(...L.slice(i, i + 2 * w).sort((a, b) => a - b)); return out; },
  quick: (L) => [...L.slice(1).filter((x) => x < L[0]), L[0], ...L.slice(1).filter((x) => x >= L[0])],
};
USE.passes = (root, d, done) => {
  let i = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const now = h('p', { class: 'listline' });
  const row = h('div', { class: 'choices', role: 'group', 'aria-label': 'Choose the next list' });
  const show = (L) => L.join('  ');
  const draw = () => {
    const r = d.rounds[i];
    if (!r) { ask.innerHTML = rich(`**All done.** ${d.end}`); now.textContent = ''; row.replaceChildren(btn('Start again', () => { i = 0; fb.clear(); draw(); }, 'quiet')); done(); return; }
    ask.innerHTML = rich(`**${i + 1} of ${d.rounds.length}.** ${r.q}`);
    now.textContent = show(r.list);
    const a = PASS[r.how](r.list, r.at);
    row.replaceChildren(...shuffle([a, ...r.wrong]).map((L) => btn(show(L), () => { if (L !== a) return fb.hmm(r.hint); fb.good(r.why); i++; draw(); }, 'chip')));
  };
  root.append(ask, now, row, fb);
  draw();
};

/* ---------- Growth. d: { goals: [{ q, test(n, t), why, hint }] }, where t holds the seconds for each kind of algorithm ---------- */
USE.growth = (root, d, done, id) => {
  const NS = [10, 50, 100, 500, 1000, 5000, 10000, 50000, 100000, 500000, 1000000];
  const SPEED = 1e7;
  const K = [['O(log n)', 'binary search', (n) => Math.ceil(Math.log2(n))], ['O(n)', 'linear search', (n) => n], ['O(n log n)', 'merge sort', (n) => Math.round(n * Math.log2(n))], ['O(n²)', 'insertion sort', (n) => n * n]];
  const say = (s) => (s < 0.001 ? 'under 1 ms' : s < 1 ? `${Math.round(s * 1000)} ms` : s < 90 ? `${s.toFixed(1)} s` : s < 5400 ? `${Math.round(s / 60)} minutes` : `${(s / 3600).toFixed(1)} hours`);
  const box = h('div', { class: 'grow' });
  const o = h('p', { class: 'mark', role: 'status' });
  const r = h('input', { type: 'range', min: 0, max: NS.length - 1, value: 2, id: 'gr-' + id, oninput: () => draw() });
  const n = () => NS[+r.value];
  const draw = () => {
    o.textContent = `n = ${n().toLocaleString('en')} items`;
    const max = Math.log10(1e12);
    box.replaceChildren(...K.map(([k, e, f]) => h('div', {}, h('span', {}, h('b', {}, k), ` ${e}`), h('div', { class: 'gbar' }, h('i', { style: `width:${Math.max(1, 100 * Math.log10(f(n())) / max)}%` })), h('span', {}, `${f(n()).toLocaleString('en')} steps, ${say(f(n()) / SPEED)}`))));
  };
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(n(), Object.fromEntries(K.map(([k, , f]) => [k, f(n()) / SPEED]))) })), done, d.end);
  draw();
  root.append(t.ask, h('label', { class: 'dial', for: r.id }, 'Number of items', r), o, box, h('p', { class: 'small' }, 'The model assumes 10 million steps a second. Each bar grows by the same amount every time the number of steps is multiplied by 10.'), h('p', { class: 'row' }, btn('Check this n', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- Write a page. d: { id, rows, start, goals: [{ q, a, test(doc, source), why, hint }] } ---------- */
USE.web = (root, d, done, id) => {
  const key = `w-${id}-${d.id}`;
  const box = h('textarea', { class: 'code-in', rows: d.rows || 14, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'HTML and CSS' });
  const frame = h('iframe', { class: 'preview', title: 'Preview of your page', sandbox: '' });
  // d.work and d.save: a practical paper keeps the page and gives no feedback.
  box.value = (d.work ? d.work.src : store.s.code[key]) || d.start;
  let timer = 0;
  const show = () => { frame.srcdoc = `<meta name="viewport" content="width=device-width"><style>body{font:16px system-ui;margin:16px;color:#14233b;background:#fff}</style>${box.value}`; };
  box.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(show, 300); if (d.work) { d.work.src = box.value; d.save(); return; } store.s.code[key] = box.value; store.save(); });
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(new DOMParser().parseFromString(box.value, 'text/html'), box.value.toLowerCase().replace(/\s+/g, ' ')) })), done, d.end);
  show();
  if (d.work) return root.append(h('div', { class: 'webs' }, box, frame));
  root.append(t.ask, h('div', { class: 'webs' }, box, frame), h('p', { class: 'row' }, btn('Check the page', () => t.check(), 'go'), t.hint, btn('Show a model answer', () => { const g = d.goals[Math.min(t.n(), d.goals.length - 1)]; box.value = g.a; show(); }, 'quiet'), btn('Start again', () => { box.value = d.start; show(); }, 'quiet')), t.fb);
};

/* ---------- SQL injection, in a pretend members table ---------- */
USE.inject = (root, d, done, id) => {
  const DB = () => ({ members: { cols: ['id', 'name', 'phone'], rows: [[1, 'Mei', '9000 0001'], [2, 'Ravi', '9000 0002'], [3, 'Farah', '9000 0003'], [4, 'Joel', '9000 0004']] } });
  let safe = false;
  let last = null;
  const inp = h('input', { type: 'text', id: 'inj-' + id, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', value: 'Mei' });
  const code = h('pre', { class: 'answer' });
  const out = h('div', { class: 'scroll', role: 'status' });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'How the query is built' }, ...[['Join the text', false], ['Use a parameter', true]].map(([l, v]) => h('button', { type: 'button', 'aria-pressed': String(v === safe), onclick: (e) => { safe = v; seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); draw(); } }, l)));
  const draw = () => { code.textContent = safe ? `Query: SELECT name, phone FROM members WHERE name = ?\nValue: ${inp.value}` : `Query: SELECT name, phone FROM members WHERE name = '${inp.value}'`; };
  inp.addEventListener('input', draw);
  const run = () => {
    let rows;
    let err = '';
    if (safe) rows = DB().members.rows.filter((r) => r[1].toLowerCase() === inp.value.toLowerCase()).map((r) => r.slice(1));
    else try { rows = runSQL(DB(), `SELECT name, phone FROM members WHERE name = '${inp.value}'`).rows; } catch (e) { rows = []; err = e.message; }
    last = { safe, text: inp.value, n: rows.length, err };
    out.replaceChildren(err ? h('p', {}, `The database reports an error: ${err}.`) : rows.length ? h('table', { class: 'plain db' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'name'), h('th', { scope: 'col' }, 'phone'))), h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((v) => h('td', {}, v)))))) : h('p', {}, 'No members found.'));
    t.check();
  };
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(last) })), done, d.end);
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') run(); });
  draw();
  root.append(t.ask, seg, h('p', { class: 'row' }, h('label', { for: inp.id }, 'Member name'), inp, btn('Search', run, 'go')), code, out, h('p', { class: 'row' }, t.hint), t.fb);
};

/* ---------- k-means. d: { points: [[x, y], ..] in 0 to 100, k, x, y, goals: [{ q, test(state), why, hint }] } ---------- */
USE.cluster = (root, d, done) => {
  const COL = ['#1f5fae', '#d8452f', '#2f8f5b', '#8a4fb0'];
  const MARKS = [(x, y) => `<circle cx="${x}" cy="${y}" r="8"/>`, (x, y) => `<path d="M${x} ${y - 10}l10 17h-20z"/>`, (x, y) => `<rect x="${x - 7.5}" y="${y - 7.5}" width="15" height="15"/>`, (x, y) => `<path d="M${x} ${y - 10}l10 10-10 10-10-10z"/>`];
  const X = (v) => 46 + v * 5.4;
  const Y = (v) => 330 - v * 3;
  let C = [];
  let G = d.points.map(() => -1);
  let S = { rounds: 0, stable: false, spread: null };
  let stage = 'place';
  const fb = feedback();
  const pic = h('div', { class: 'stage clus' });
  const o = h('p', { class: 'mark', role: 'status' });
  const near = (p) => C.map((c, i) => [Math.hypot(c[0] - p[0], c[1] - p[1]), i]).sort((a, b) => a[0] - b[0])[0];
  const draw = () => {
    pic.innerHTML = `<svg viewBox="0 0 600 372" role="img" aria-label="${d.points.length} points and ${C.length} centres"><path d="M46 20V330H590" fill="none" stroke="var(--line)" stroke-width="3"/><text x="318" y="362" text-anchor="middle">${d.x}</text><text x="18" y="176" text-anchor="middle" transform="rotate(-90 18 176)">${d.y}</text>${d.points.map((p, i) => `<g fill="${G[i] < 0 ? '#8495ad' : COL[G[i]]}">${MARKS[Math.max(0, G[i])](X(p[0]), Y(p[1]))}</g>`).join('')}${C.map((c, i) => `<g transform="translate(${X(c[0])} ${Y(c[1])})"><path d="M-13-13 13 13M13-13-13 13" stroke="var(--ink)" stroke-width="9"/><path d="M-13-13 13 13M13-13-13 13" stroke="${COL[i]}" stroke-width="5"/></g>`).join('')}</svg>`;
    o.textContent = stage === 'place' ? `Place ${d.k - C.length} more ${d.k - C.length === 1 ? 'centre' : 'centres'}: tap the chart.` : `Rounds: ${S.rounds}. ${S.spread === null ? '' : `Average distance to a centre: ${S.spread.toFixed(1)}. `}${S.stable ? 'Nothing changed, so the method has finished.' : ''}`;
    row.replaceChildren(...(stage === 'place' ? [btn('Place them at random', () => { const P = shuffle(d.points); C = P.slice(0, d.k).map((p) => p.slice()); stage = 'assign'; draw(); }, 'chip')] : [btn('Assign the points', assign, stage === 'assign' && !S.stable ? 'go' : 'chip'), btn('Move the centres', move, stage === 'move' ? 'go' : 'chip')]), btn('Start again', reset, 'quiet'), t.hint);
  };
  const reset = () => { t.fb.clear(); C = []; G = d.points.map(() => -1); S = { rounds: 0, stable: false, spread: null }; stage = 'place'; fb.clear(); draw(); };
  const assign = () => {
    if (stage !== 'assign') return fb.hmm('The points already belong to their nearest centres. Move the centres next.');
    t.fb.clear();
    fb.clear();
    const N = d.points.map((p) => near(p)[1]);
    S.stable = N.join() === G.join();
    G = N;
    S.rounds += S.stable ? 0 : 1;
    S.spread = d.points.reduce((a, p) => a + near(p)[0], 0) / d.points.length;
    stage = S.stable ? 'assign' : 'move';
    if (!t.check(true)) { if (S.stable) fb.hmm('The method has finished, but these groups do not meet the task. Start again with other centres.'); else fb.good('Each point has joined its **nearest** centre.'); }
    draw();
  };
  const move = () => {
    if (stage !== 'move') return fb.hmm('Assign the points to their nearest centres first.');
    t.fb.clear();
    C = C.map((c, i) => { const P = d.points.filter((p, j) => G[j] === i); return P.length ? [0, 1].map((k) => P.reduce((a, p) => a + p[k], 0) / P.length) : c; });
    stage = 'assign';
    fb.good('Each centre has moved to the **mean** of its points. Assign the points again: some may change sides.');
    draw();
  };
  pic.addEventListener('click', (e) => {
    if (stage !== 'place') return;
    const b = pic.firstChild.getBoundingClientRect();
    C.push([((e.clientX - b.left) / b.width * 600 - 46) / 5.4, (330 - (e.clientY - b.top) / b.height * 372) / 3].map((v) => Math.max(0, Math.min(100, v))));
    if (C.length === d.k) stage = 'assign';
    draw();
  });
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(S) })), done, d.end);
  const row = h('p', { class: 'row' });
  root.append(t.ask, pic, o, row, t.fb, fb);
  draw();
};

/* ---------- Practice questions ---------- */
DRILLS.hashes = { n: 'Hash slots', f() {
  const m = pick([7, 11, 13]);
  const k = rand(20, 99);
  const taken = Math.random() < 0.5;
  const s = k % m;
  return taken ? { q: `A hash table has ${m} slots, 0 to ${m - 1}, and uses key MOD ${m} with linear probing. Slot ${s} is full and the slot after it is free. Where is the key ${k} stored?`, a: (s + 1) % m, how: `${k} MOD ${m} = ${s}, which is full, so it goes in slot ${(s + 1) % m}.` } : { q: `A hash table has ${m} slots, 0 to ${m - 1}, and uses key MOD ${m}. Which slot does the key ${k} go to first?`, a: s, how: `${k} = ${Math.floor(k / m)} × ${m} + ${s}, so the remainder is ${s}.` };
} };
DRILLS.stackq = { n: 'Stacks and queues', f() {
  const L = shuffle([...'ABCDEFGH']);
  const ops = [];
  const S = [];
  const kind = pick(['stack', 'queue']);
  let out = '';
  for (let i = 0; ops.length < 6; i++) { if (S.length > 1 && Math.random() < 0.45) { out = kind === 'stack' ? S.pop() : S.shift(); ops.push(kind === 'stack' ? 'pop' : 'dequeue'); } else { const x = L.shift() || 'Z'; S.push(x); ops.push(`${kind === 'stack' ? 'push' : 'enqueue'} ${x}`); } }
  const a = kind === 'stack' ? S.at(-1) : S[0];
  return { q: `Starting with an empty ${kind}: ${ops.join(', ')}. Which item will be removed next?`, a, how: `From the ${kind === 'stack' ? 'bottom to the top' : 'front to the back'}, the ${kind} holds ${S.join(', ')}.` };
} };
DRILLS.halving = { n: 'Binary search', f() {
  const p = rand(4, 16);
  const n = 2 ** p - 1;
  return { q: `A sorted list has ${n.toLocaleString('en')} items. What is the largest number of items that binary search must examine?`, a: p, how: `Each comparison leaves less than half of the items. ${n} is 2^${p} − 1, so ${p} are enough.` };
} };
DRILLS.recur = { n: 'Trace a recursion', f() {
  const n = rand(3, 6);
  const c = rand(2, 5);
  const add = Math.random() < 0.5;
  const f = (k) => (k === 0 ? c : add ? k + f(k - 1) : 2 * f(k - 1));
  const m = add ? n : Math.min(n, 5);
  return { q: `f(0) returns ${c}. For any larger n, f(n) returns ${add ? 'n + f(n − 1)' : '2 × f(n − 1)'}. What does f(${m}) return?`, a: f(m), how: `Work up from the base case: ${Array.from({ length: m + 1 }, (_, k) => f(k)).join(', ')}.` };
} };
DRILLS.treewalk = { n: 'Tree traversal', f() {
  const K = shuffle([10, 20, 30, 40, 50, 60, 70]).slice(0, 5);
  const T = K.reduce((t, v) => treeInsert(t, v), null);
  const o = pick(['pre', 'post', 'level']);
  const L = treeOrder(T, o);
  const i = pick([0, L.length - 1]);
  return { q: `The values ${K.join(', ')} are inserted, in that order, into an empty binary search tree. Which value is visited **${i ? 'last' : 'first'}** in a **${ORDER_TXT[o][0].toLowerCase()}** traversal?`, a: L[i], how: `The full order is ${L.join(', ')}.` };
} };

/* ---------- Find the best path. d: { from, to, at: { name: [x, y, side] }, links: [[a, b, ms]], goals: [{ q, cut, why }] }. A place may add 'up' or 'left' for its label ---------- */
USE.mesh = (root, d, done) => {
  let links = d.links.slice();
  let g = 0;
  let path = [d.from];
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const pic = h('div', { class: 'stage mesh' });
  const o = h('p', { class: 'mark', role: 'status' });
  const same = (l, a, b) => (l[0] === a && l[1] === b) || (l[0] === b && l[1] === a);
  const cost = (p) => p.slice(1).reduce((s, x, i) => s + links.find((l) => same(l, p[i], x))[2], 0);
  // Every simple path is tried. The map is small.
  const best = () => { let m = Infinity; const go = (p) => { if (p.at(-1) === d.to) { m = Math.min(m, cost(p)); return; } for (const l of links) for (const [a, b] of [[l[0], l[1]], [l[1], l[0]]]) if (a === p.at(-1) && !p.includes(b)) go([...p, b]); }; go([d.from]); return m; };
  const draw = () => {
    const goal = d.goals[g];
    ask.innerHTML = rich(goal ? `**Task ${g + 1} of ${d.goals.length}.** ${goal.q}` : `**All tasks complete.** ${d.end}`);
    const on = (l) => path.some((x, i) => i && same(l, path[i - 1], x));
    pic.innerHTML = `<svg viewBox="0 0 640 360" role="group" aria-label="Map of links between cities">${d.links.map((l) => { const [[x, y], [u, v]] = [d.at[l[0]], d.at[l[1]]]; return `<path d="M${x} ${y}L${u} ${v}" class="${!links.includes(l) ? 'cut' : on(l) ? 'on' : ''}"/>`; }).join('')}${d.links.map((l) => { const [[x, y], [u, v]] = [d.at[l[0]], d.at[l[1]]]; return `<g transform="translate(${(x + u) / 2} ${(y + v) / 2})"><rect x="-22" y="-13" width="44" height="26" rx="8"/><text y="5" text-anchor="middle">${links.includes(l) ? l[2] : 'cut'}</text></g>`; }).join('')}</svg>`;
    for (const [name, [x, y, side]] of Object.entries(d.at)) {
      const n = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      n.innerHTML = `<circle cx="${x}" cy="${y}" r="13"/><text x="${side === 'left' ? x - 20 : x}" y="${side === 'up' ? y - 22 : side === 'left' ? y + 5 : y + 32}" text-anchor="${side === 'left' ? 'end' : 'middle'}">${name}</text>`;
      n.setAttribute('class', 'city' + (path.includes(name) ? ' on' : ''));
      n.setAttribute('role', 'button');
      n.setAttribute('tabindex', '0');
      n.setAttribute('aria-label', name);
      n.addEventListener('click', () => step(name));
      n.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); step(name); } });
      pic.firstChild.append(n);
    }
    o.textContent = `${path.join(' to ')}: ${cost(path)} ms`;
  };
  const step = (name) => {
    if (g >= d.goals.length || path.at(-1) === d.to) return;
    if (path.includes(name)) { path = path.slice(0, path.indexOf(name) + 1); fb.clear(); return draw(); }
    if (!links.some((l) => same(l, path.at(-1), name))) return fb.hmm(`There is no working link from ${path.at(-1)} to ${name}.`);
    path.push(name);
    fb.clear();
    draw();
    if (name !== d.to) return;
    const c = cost(path);
    if (c > best()) return fb.hmm(`The packet arrived, after ${c} ms. There is a faster path. Clear the path and try again.`);
    fb.good(d.goals[g].why);
    g++;
    path = [d.from];
    if (g === d.goals.length) done(); else if (d.goals[g].cut) links = links.filter((l) => !same(l, ...d.goals[g].cut));
    draw();
  };
  root.append(ask, pic, o, h('p', { class: 'row' }, btn('Clear the path', () => { path = [d.from]; fb.clear(); draw(); }, 'quiet')), fb);
  draw();
};
