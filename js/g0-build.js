// Interactives for the third turn of G0: story maps, next words and cases. Loaded before js/g0.js.

/* ---------- Cases, one after another. Every choice has its own reply, and the right one is first.
   d: { cases: [{ p, fig, q, o: [[choice, reply], ..] }], end } ---------- */
USE.cases = (root, d, done) => {
  let i = 0;
  const slot = h('div', {});
  const fb = feedback();
  const draw = () => {
    const x = d.cases[i];
    if (!x) { slot.replaceChildren(para('**All done.** ' + d.end)); return done(); }
    const next = btn(i === d.cases.length - 1 ? 'Finish' : 'Next', () => { i++; fb.clear(); draw(); }, 'go');
    next.hidden = true;
    const box = h('div', { class: 'choices' }, ...shuffle(x.o).map((o) => h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', onclick: (e) => {
      box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      const ok = o === x.o[0];
      fb[ok ? 'good' : 'hmm'](o[1]);
      if (ok) next.hidden = false;
    } }, h('span', { html: rich(o[0]) }))));
    slot.replaceChildren(para(`**${i + 1} of ${d.cases.length}.** ${x.p}`), figOf(x.fig) || '', para('**' + x.q + '**', 'ask'), box, h('p', { class: 'row' }, next));
  };
  draw();
  root.append(slot, fb);
};

/* ---------- Grow a story map from yes-or-no questions. A place is a path such as "YN".
   d: { asks: { path: question }, ends: { path: ending }, goals: [{ q, test({ ends, asks, paths }), why }, { q, a, hint, why }] } ---------- */
USE.storymap = (root, d, done) => {
  let asked = new Set(['']);
  let g = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const count = h('p', { class: 'mark', role: 'status' });
  const map = h('div', { class: 'storymap' });
  const inp = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Your answer', onkeydown: (e) => { if (e.key === 'Enter') check(); } });
  const num = h('p', { class: 'row short' }, inp, btn('Check', () => check(), 'go'));
  const endsOf = (p) => (asked.has(p) ? [...endsOf(p + 'Y'), ...endsOf(p + 'N')] : [p]);
  const press = (p, on) => {
    if (on) asked.add(p); else asked = new Set([...asked].filter((x) => !x.startsWith(p)));
    draw();
    const x = d.goals[g];
    if (x && x.test && x.test({ ends: endsOf(''), asks: asked.size })) { fb.good(x.why); g++; say_(); } else fb.clear();
    const b = map.querySelector(`[data-p="${p}"]`);
    if (b) b.focus({ preventScroll: true });
  };
  const check = () => {
    const x = d.goals[g];
    if (!inp.value.trim()) return fb.hmm('Type a number first.');
    if (+inp.value !== x.a) return fb.hmm(x.hint);
    fb.good(x.why); inp.value = ''; g++; say_();
  };
  const node = (p) => {
    if (!asked.has(p)) {
      const b = p in d.asks ? btn('Ask a question here', () => press(p, true), 'chip') : null;
      if (b) b.dataset.p = p;
      return h('div', { class: 'sm-end' }, h('b', {}, 'Ending'), h('span', {}, d.ends[p]), b);
    }
    const cut = p ? btn('Remove', () => press(p, false), 'quiet') : null;
    if (cut) cut.dataset.p = p;
    return h('div', { class: 'sm-ask' }, h('div', { class: 'sm-q' }, h('span', {}, d.asks[p]), cut), h('ul', {}, ...['Y', 'N'].map((k) => h('li', {}, h('i', {}, k === 'Y' ? 'Yes' : 'No'), node(p + k)))));
  };
  const draw = () => { map.replaceChildren(node('')); count.textContent = `Questions: ${asked.size}. Endings: ${endsOf('').length}.`; };
  const say_ = () => {
    const x = d.goals[g];
    ask.innerHTML = rich(x ? `**Task ${g + 1} of ${d.goals.length}.** ${x.q}` : `**All done.** ${d.end}`);
    num.hidden = !x || x.a === undefined;
    if (!x) done();
  };
  draw();
  say_();
  root.append(ask, num, fb, count, map);
};

/* ---------- Write a sentence by counting which word comes next. d: { lines: ['Badang caught the spirit.'], first } ---------- */
USE.nextword = (root, d, done) => {
  const toks = (s) => s.toLowerCase().replace(/\./g, ' .').split(/\s+/);
  const after = {};
  d.lines.map(toks).forEach((t) => t.slice(0, -1).forEach((w, i) => { (after[w] = after[w] || {})[t[i + 1]] = (after[w][t[i + 1]] || 0) + 1; }));
  const top = (w) => Object.entries(after[w]).sort((a, b) => b[1] - a[1]);
  const nice = (t) => { const s = t.join(' ').replace(/ \./, '.').replace(/badang/g, 'Badang').replace(/singapore river/g, 'Singapore River'); return s[0].toUpperCase() + s.slice(1); };
  const first = d.first.toLowerCase();
  let made = [first];
  let free = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const line = h('p', { class: 'nextline', role: 'status' });
  const opts = h('div', { class: 'turns' });
  const log = h('ol', { class: 'nightlog' });
  const src = h('ol', { class: 'pts-list srclines' });
  const mark = (w) => src.replaceChildren(...d.lines.map((l) => { const t = toks(l); const p = l.replace('.', ' .').split(' '); return h('li', {}, ...p.flatMap((x, i) => (i && t[i - 1] === w ? [i ? (x === '.' ? '' : ' ') : '', h('mark', {}, x)] : (i && x !== '.' ? ' ' : '') + x))); }));
  const same = (s) => d.lines.includes(s);
  const step = () => {
    const w = made.at(-1);
    line.textContent = nice(made) + (w === '.' ? '' : ' ...');
    if (w === '.') {
      mark('');
      fb.good(d.after);
      ask.innerHTML = rich('**The machine wrote a sentence.** Look for it in the source sentences. Now let it choose at random instead, with common words more likely. Do this three times.');
      return opts.replaceChildren(btn('Write another sentence', another, 'go'));
    }
    mark(w);
    ask.innerHTML = rich(`**The last word is "${w === 'badang' ? 'Badang' : w}".** In the source sentences, which word follows it most often?`);
    const T = top(w);
    opts.replaceChildren(...shuffle(T).map(([x, n]) => btn(x === '.' ? 'full stop' : x, () => {
      if (n < T[0][1]) return fb.hmm(`"${x === '.' ? 'full stop' : x}" follows it ${n === 1 ? 'once' : n + ' times'}. Another word follows it more often. Count the marked words again.`);
      fb.good(`Yes. It follows ${n} times.`);
      made.push(x);
      step();
    }, 'chip')));
  };
  const another = () => {
    let t;
    for (let k = 0; k < 60; k++) {
      t = [first];
      while (t.at(-1) !== '.' && t.length < 14) { const L = top(t.at(-1)); let r = Math.random() * L.reduce((s, x) => s + x[1], 0); t.push(L.find((x) => (r -= x[1]) < 0)[0]); }
      if (t.at(-1) === '.' && t.length > 4 && ![...log.children].some((x) => x.dataset.t === nice(t))) break;
    }
    const s = nice(t);
    log.append(h('li', { class: same(s) ? 'ok' : 'bad', 'data-t': s }, h('b', {}, s), h('span', {}, same(s) ? 'This is one of the source sentences, by chance.' : 'No source sentence says this. The machine did not check, and it cannot tell you.')));
    if (++free === 3) { fb.good(d.end); done(); }
  };
  step();
  root.append(h('b', {}, 'Source sentences'), src, ask, line, opts, fb, log);
};

/* ---------- Check a text claim by claim. d: { text, table: sources, bins, items, end } ---------- */
USE.claims = (root, d, done, id) => {
  root.append(h('blockquote', { class: 'msg' }, h('b', {}, 'The answer'), d.text), h('div', { class: 'gap' }, block({ table: d.table })));
  const box = h('div', { class: 'gap' });
  root.append(box);
  USE.bins(box, d, done, id);
};
