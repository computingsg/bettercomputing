// Interactives for the fourth turn of G0: judging a trained model. Loaded before js/g0.js.

/* ---------- Mark what a voice tool heard, then group the mistakes in different ways.
   d: { items: [[name, heard, ...group of each kind]], groups: [title, ..], q, o, why, hint, end } ---------- */
USE.tally = (root, d, done) => {
  const mark = d.items.map(() => null);
  const fb = feedback();
  const list = h('div', { class: 'heard' });
  const table = h('div', { class: 'gap' });
  const pick = h('div', { class: 'seg', role: 'group', 'aria-label': 'Group the names by', hidden: true });
  const last = h('div', {});
  const seen = new Set();
  const ok = (x) => x[0] === x[1];
  const draw = () => {
    list.replaceChildren(...d.items.map((x, i) => h('div', { class: mark[i] === null ? '' : 'set' }, h('span', {}, h('b', {}, x[0]), h('small', {}, `It wrote: ${x[1]}`)), ...['Right', 'Wrong'].map((t, k) => h('button', { type: 'button', class: 'chip', 'aria-label': `${x[0]}: ${t}`, 'aria-pressed': String(mark[i] === (k === 0)), onclick: () => { mark[i] = k === 0; draw(); list.children[i].querySelectorAll('button')[k].focus(); } }, t)))));
  };
  const show = (g) => {
    seen.add(g);
    [...pick.children].forEach((b, k) => b.setAttribute('aria-pressed', String(k === g)));
    const V = [...new Set(d.items.map((x) => x[2 + g]))];
    table.replaceChildren(h('table', { class: 'plain' }, h('thead', {}, h('tr', {}, ...[d.groups[g], 'Names', 'Mistakes'].map((t) => h('th', { scope: 'col' }, t)))), h('tbody', {}, ...V.map((v) => { const L = d.items.filter((x) => x[2 + g] === v); return h('tr', {}, h('td', {}, v), h('td', {}, String(L.length)), h('td', {}, String(L.filter((x) => !ok(x)).length))); }))));
    if (seen.size === d.groups.length && !last.children.length) last.append(questions([{ q: d.q, o: d.o, why: d.why, hint: d.hint }], done, d.end));
  };
  const check = btn('Count the mistakes', () => {
    if (mark.includes(null)) return fb.hmm(`${mark.filter((x) => x === null).length} names are not marked yet.`);
    const bad = d.items.findIndex((x, i) => mark[i] !== ok(x));
    if (bad >= 0) return fb.hmm(`Look again at ${d.items[bad][0]}. The tool wrote "${d.items[bad][1]}".`);
    fb.good(`${d.items.filter((x) => !ok(x)).length} mistakes in ${d.items.length} names. But are they spread evenly? Group the names in all ${d.groups.length} ways.`);
    check.hidden = true;
    pick.hidden = false;
    show(0);
  }, 'go');
  pick.append(...d.groups.map((t, k) => h('button', { type: 'button', onclick: () => show(k) }, t)));
  draw();
  root.append(list, h('p', { class: 'row' }, check), fb, pick, table, last);
};

/* ---------- Sounds as points: how long (milliseconds) and how high (0 to 10). Invented numbers. ---------- */
const SND = [['clap', 62, 5], ['clap', 55, 4.5], ['clap', 70, 5.5], ['clap', 58, 6], ['clap', 66, 4], ['clap', 44, 3.6], ['tap', 30, 2], ['tap', 25, 1.5], ['tap', 35, 2.5], ['tap', 28, 3], ['tap', 40, 1.8], ['tap', 33, 1.2], ['click', 18, 8], ['click', 22, 7.5], ['click', 15, 9], ['click', 25, 8.5], ['click', 20, 6.8], ['click', 28, 7.8]];
const sndFar = (a, b) => Math.hypot((a[1] - b[1]) / 10, a[2] - b[2]);
const sndNear = (E, x, k = 1) => [...E].sort((a, b) => sndFar(a, x) - sndFar(b, x)).slice(0, k);
const sndSays = (E, x) => sndNear(E, x)[0][0];
function sndPlot(E, extra = [], lines = []) {
  const X = (v) => 48 + v * 4.1;
  const Y = (v) => 300 - v * 27;
  const mark = ([l, a, b], dim) => {
    const [x, y] = [X(a), Y(b)];
    const s = dim ? 'fill="none" stroke-dasharray="3 3" stroke-width="2"' : 'stroke-width="1.5"';
    return l === 'clap' ? `<circle cx="${x}" cy="${y}" r="8" ${s} class="s-clap"/>` : l === 'tap' ? `<rect x="${x - 7}" y="${y - 7}" width="14" height="14" ${s} class="s-tap"/>` : `<path d="M${x} ${y - 9}l9 16h-18z" ${s} class="s-click"/>`;
  };
  return `<svg viewBox="0 0 470 350" role="img" aria-label="Chart of sounds. Claps are long and in the middle. Taps are short and low. Clicks are very short and high."><path d="M48 20V300H462" fill="none" stroke="var(--ink)" stroke-width="2"/>${[0, 20, 40, 60, 80, 100].map((v) => `<text x="${X(v)}" y="318" text-anchor="middle">${v}</text>`).join('')}${[0, 2, 4, 6, 8, 10].map((v) => `<text x="40" y="${Y(v) + 5}" text-anchor="end">${v}</text>`).join('')}<text x="255" y="342" text-anchor="middle">How long (milliseconds)</text><text transform="translate(14 160) rotate(-90)" text-anchor="middle">How high</text>${lines.map(([a, b]) => `<path d="M${X(a[1])} ${Y(a[2])}L${X(b[1])} ${Y(b[2])}" stroke="var(--ink)" stroke-width="2"/>`).join('')}${E.map((e) => mark(e)).join('')}${extra.map((e) => (e[0] === '?' ? `<circle cx="${X(e[1])}" cy="${Y(e[2])}" r="13" fill="#fff" stroke="#14233b" stroke-width="3"/><text x="${X(e[1])}" y="${Y(e[2]) + 6}" text-anchor="middle" font-weight="800" style="fill:#14233b">?</text>` : mark(e, true))).join('')}</svg>`;
}
const sndKey = () => h('p', { class: 'sndkey', html: ['clap', 'tap', 'click'].map((l) => `<span><svg viewBox="0 0 24 24" aria-hidden="true">${l === 'clap' ? '<circle cx="12" cy="12" r="8" class="s-clap"/>' : l === 'tap' ? '<rect x="5" y="5" width="14" height="14" class="s-tap"/>' : '<path d="M12 3l9 16H3z" class="s-click"/>'}</svg>${l}</span>`).join('') });

/* ---------- Label new sounds, then let the three nearest neighbours vote. d: { news: [[what it is, long, high, why]], end } ---------- */
USE.sounds = (root, d, done) => {
  let i = 0;
  let voted = false;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const fig = h('div', { class: 'fig sndfig' });
  const pick = h('p', { class: 'row' });
  const next = btn('Next sound', () => { i++; voted = false; fb.clear(); draw(); }, 'go');
  const draw = () => {
    const x = d.news[i];
    next.hidden = !voted;
    pick.hidden = voted || !x;
    if (!x) { ask.innerHTML = rich('**All done.** ' + d.end); fig.innerHTML = sndPlot(SND); return done(); }
    const N = sndNear(SND, x, 3);
    fig.innerHTML = sndPlot(SND, [['?', x[1], x[2]]], voted ? N.map((n) => [x, n]) : []);
    ask.innerHTML = rich(`**Sound ${i + 1} of ${d.news.length}.** It lasts ${x[1]} milliseconds, and its height is ${x[2]}. Look at the three nearest points. Which label will the model choose?`);
  };
  pick.append(...['clap', 'tap', 'click'].map((l) => btn(l, () => {
    const x = d.news[i];
    const N = sndNear(SND, x, 3).map((n) => n[0]);
    const win = ['clap', 'tap', 'click'].sort((a, b) => N.filter((n) => n === b).length - N.filter((n) => n === a).length)[0];
    voted = true;
    draw();
    fb[l === win ? 'good' : 'hmm'](`${l === win ? 'Yes.' : 'Not this time.'} Its three nearest neighbours are ${N[0]}, ${N[1]} and ${N[2]}, so the model says **${win}**. ${x[3]}`);
  }, 'chip')));
  draw();
  root.append(ask, fig, sndKey(), pick, fb, h('p', { class: 'row' }, next));
};

/* ---------- Which examples does it learn from, and which are kept back for the test? ---------- */
USE.trainer = (root, d, done) => {
  const learn = SND.map(() => true);
  let last = null;
  const kinds = ['clap', 'tap', 'click'];
  const back = (l) => SND.filter((s, i) => s[0] === l && !learn[i]).length;
  const G = [
    { q: 'Let it learn from **all 18** sounds, and then test it on the same 18.', ok: () => last && last.same, hint: 'Keep every sound on "Learn", and press "Train and test".', why: '18 out of 18! But every sound found **itself** in the examples. It is like a test in which the answers were given out before. The score tells you nothing about new sounds.' },
    { q: 'Now keep **two of each kind** back for the test, and train it again.', ok: () => last && !last.same && kinds.every((l) => back(l) === 2), hint: 'Press two claps, two taps and two clicks, so that they say "Test". Then train it.', why: () => `${last.good} out of 6, on sounds that it had never met. This score means something.` },
    { q: 'Keep **all six claps** back, so that it never learns what a clap is. Let it learn all the others.', ok: () => last && !last.same && back('clap') === 6 && back('tap') === 0 && back('click') === 0, hint: 'All six claps say "Test". All taps and clicks say "Learn".', why: '0 out of 6. It never said, "I don\'t know this." It called every clap a tap or a click, because it knows no other words.' },
  ];
  const goals = G.map((g) => ({ ...g }));
  const t = tasks(root, goals, done, 'Could it ever say "clap" if nobody had shown it one?');
  const cards = h('div', { class: 'sndcards' });
  const fig = h('div', { class: 'fig sndfig' });
  const out = h('p', { class: 'mark', role: 'status' }, 'Not trained yet.');
  const draw = () => {
    cards.replaceChildren(...SND.map((s, i) => {
      const r = last && !learn[i] ? last.says[i] : null;
      return h('button', { type: 'button', 'aria-pressed': String(!learn[i]), 'aria-label': `${s[0]}, ${s[1]} milliseconds, height ${s[2]}: ${learn[i] ? 'learn' : 'test'}`, onclick: () => { learn[i] = !learn[i]; last = null; out.textContent = 'Changed. Train it again.'; t.fb.clear(); draw(); cards.children[i].focus(); } }, h('b', {}, s[0]), h('small', {}, `${s[1]} ms, ${s[2]}`), h('i', {}, learn[i] ? 'Learn' : r ? `Test: ${r === s[0] ? '✓' : '✕'} ${r}` : 'Test'));
    }));
    fig.innerHTML = sndPlot(SND.filter((s, i) => learn[i]), SND.filter((s, i) => !learn[i]));
  };
  const go = btn('Train and test', () => {
    const E = SND.filter((s, i) => learn[i]);
    if (!E.length) return t.fb.hmm('It has nothing to learn from.');
    const same = E.length === SND.length;
    const T = same ? SND : SND.filter((s, i) => !learn[i]);
    const says = SND.map((s) => sndSays(E, s));
    last = { same, says, good: T.filter((s) => sndSays(E, s) === s[0]).length };
    out.textContent = `Learned from ${E.length}. Right on ${last.good} of ${T.length} test sounds.`;
    draw();
    G.forEach((g, k) => { if (typeof G[k].why === 'function') goals[k].why = G[k].why(); });
    if (t.n() < G.length) t.check();
  }, 'go');
  draw();
  root.append(t.ask, h('p', { class: 'small' }, 'Press a sound to change it from "Learn" to "Test". Sounds for the test are drawn with a dotted line.'), cards, h('p', { class: 'row' }, go, t.hint), out, t.fb, fig, sndKey());
};

/* ---------- The same model on two groups of people ---------- */
const SND_A = [['clap', 60, 4.6], ['clap', 52, 5.4], ['clap', 68, 4.8], ['tap', 29, 2.4], ['tap', 36, 1.6], ['tap', 42, 2.9], ['click', 19, 7.2], ['click', 24, 8.1], ['click', 17, 8.6], ['clap', 43, 3.1]];
const SND_B = [['clap', 36, 7], ['clap', 32, 6.4], ['clap', 40, 7.4], ['clap', 38, 6.2], ['tap', 22, 4.9], ['tap', 26, 5.2], ['tap', 18, 4.4], ['click', 12, 9.4], ['click', 14, 9.8], ['click', 10, 8.9]];
const SND_X = [['clap', 35, 6.7], ['clap', 39, 7.1], ['clap', 33, 7.2], ['tap', 21, 4.6], ['tap', 24, 5.1], ['click', 11, 9.5]];
USE.twogroups = (root, d, done) => {
  let more = false;
  const E = () => (more ? [...SND, ...SND_X] : SND);
  const tab = h('div', { class: 'twotab' });
  const draw = () => tab.replaceChildren(...[[d.a, SND_A], [d.b, SND_B]].map(([n, G]) => h('table', { class: 'plain' }, h('caption', {}, n), h('thead', {}, h('tr', {}, ...['It was', 'The model says'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...G.map((s) => h('tr', {}, h('td', {}, s[0]), h('td', {}, sndSays(E(), s))))))));
  const step2 = h('div', { hidden: true });
  const add = btn('Add the six new examples, and train it again', () => {
    more = true;
    add.hidden = true;
    draw();
    step2.append(questions(d.after, done, d.end));
  }, 'go');
  step2.append(para(d.p2), h('p', { class: 'row' }, add));
  draw();
  root.append(tab, questions(d.goals, () => { step2.hidden = false; }, 'Now see if you can help the second group.'), step2);
};

/* ---------- A rule with two limits, moved by hand. The same 18 sounds as in SND. d: { end } ---------- */
USE.limits = (root, d, done, id) => {
  const v = { height: 3, length: 20 };
  const rule = ([, len, hi]) => (hi >= v.height ? 'click' : len >= v.length ? 'clap' : 'tap');
  const right = (l) => SND.filter((s) => (!l || s[0] === l) && rule(s) === s[0]).length;
  const lost = () => SND.filter((s) => s[0] !== 'click' && rule(s) === 'click').length;
  const t = tasks(root, [
    { q: 'Move the limit for the **height**, so that all six clicks are found, and no clap or tap is called a click.', ok: () => right('click') === 6 && !lost(), hint: 'Look at the chart. The highest clap has a height of 6, and the lowest click has 6.8. Put the line between them.', why: 'The clicks are now all above the line, and everything else is below it.' },
    { q: 'Now move the limit for the **length**, so that at least **16 of 18** sounds are right.', ok: () => right() >= 16, hint: 'Look only at the points below the first line. Claps are long, and taps are short. Put the second line between them.', why: 'At least 16 of the 18 sounds are right now. Two numbers are enough to sort most of them.' },
  ], done, d.end);
  const fig = h('div', { class: 'fig sndfig' });
  const words = h('ol', { class: 'inwords' });
  const say = h('p', { class: 'mark', role: 'status' });
  const X = (n) => 46 + n * 7.6;
  const Y = (n) => 262 - n * 25;
  const colour = { clap: '#11756f', tap: '#c2571a', click: '#5b4bb5' };
  const draw = () => {
    fig.innerHTML = `<svg viewBox="0 0 640 300" role="img" aria-label="18 sounds by length and height. The limit for the height is ${v.height}, and the limit for the length is ${v.length}."><rect width="640" height="300" fill="#fff"/><path d="M46 12V262H630" fill="none" stroke="#12324a" stroke-width="2"/><path d="M46 ${Y(v.height)}H630M${X(v.length)} ${Y(v.height)}V262" stroke="#12324a" stroke-width="3" stroke-dasharray="8 6"/>${SND.map((s) => { const x = X(s[1]); const y = Y(s[2]); const ok = rule(s) === s[0]; return `<text x="${x}" y="${y + 5}" text-anchor="middle" font-size="15" font-weight="700" style="fill:${colour[s[0]]}">${s[0]}</text>${ok ? '' : `<rect x="${x - 21}" y="${y - 12}" width="42" height="23" rx="6" fill="none" stroke="#c4262e" stroke-width="3"/>`}`; }).join('')}<g font-size="15"><text x="630" y="286" text-anchor="end" style="fill:#12324a">longer</text><text x="6" y="26" style="fill:#12324a">high</text></g></svg>`;
    words.replaceChildren(...[`If the height is ${v.height} or more, it is a click.`, `If not, and the length is ${v.length} or more, it is a clap.`, 'If not, it is a tap.'].map((x) => h('li', {}, x)));
    say.textContent = `${right()} of 18 are right. A red box marks a mistake.`;
  };
  const slide = (k, label, max, step) => {
    const o = h('output', {}, String(v[k]));
    return h('label', { for: `lim-${k}-${id}` }, h('b', {}, label), h('input', { type: 'range', id: `lim-${k}-${id}`, min: 1, max, step, value: v[k], oninput: (e) => { v[k] = +e.target.value; o.textContent = e.target.value; t.fb.clear(); draw(); } }), o);
  };
  draw();
  root.append(t.ask, fig, h('div', { class: 'mix' }, slide('height', 'Height', 10, 0.5), slide('length', 'Length', 75, 1)), h('p', {}, h('b', {}, 'Your rule now says:')), words, say, h('p', { class: 'row' }, btn('Check my rule', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- A fixed rule against a trained model, on the same days.
   d: { days: [[reading at 10, chance from the model in %, was it high at 11?]], rule, goals } ---------- */
USE.versus = (root, d, done, id) => {
  let cut = 50;
  let g = 0;
  const score = (f) => ({ miss: d.days.filter((x) => x[2] && !f(x)).length, fake: d.days.filter((x) => !x[2] && f(x)).length });
  const R = (x) => x[0] >= d.rule;
  const M = (x) => x[1] >= cut;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const slot = h('div', {});
  const say = h('p', { class: 'mark', role: 'status' });
  const show = h('output', {}, `${cut}%`);
  const slide = h('div', { class: 'keyrow', hidden: true }, h('label', { for: 'v-' + id }, 'Warn from ', show), btn('−', () => set(cut - 5), 'mini'), h('input', { type: 'range', id: 'v-' + id, min: 5, max: 100, step: 5, value: cut, oninput: (e) => set(+e.target.value) }), btn('+', () => set(cut + 5), 'mini'));
  const body = h('tbody', {});
  const cell = (warn, high) => h('td', { class: warn === high ? '' : 'off' }, warn ? 'Warns' : 'Quiet');
  const set = (v) => {
    cut = Math.max(5, Math.min(100, v));
    slide.querySelector('input').value = cut;
    show.textContent = `${cut}%`;
    draw();
    const x = d.goals[g];
    if (x && x.test) { if (x.test(score(M))) { fb.good(x.why(score(M))); g++; turn(); } else fb.clear(); }
  };
  const draw = () => {
    const late = slide.hidden;
    body.replaceChildren(...d.days.map((x, i) => h('tr', {}, h('th', { scope: 'row' }, String(i + 1)), h('td', {}, x[0].toFixed(1)), h('td', {}, x[2] ? h('b', {}, 'High') : 'Not high'), cell(R(x), x[2]), late ? h('td', {}, '...') : cell(M(x), x[2]), h('td', {}, late ? '...' : `${x[1]}%`))));
    const m = score(M);
    say.textContent = late ? '' : `The model, from ${cut}%: ${m.miss} missed, ${m.fake} false.`;
  };
  const turn = () => {
    const x = d.goals[g];
    ask.innerHTML = rich(x ? `**Task ${g + 1} of ${d.goals.length}.** ${x.q}` : `**All done.** ${d.end}`);
    slot.replaceChildren();
    if (!x) return done();
    if (x.model) { slide.hidden = false; draw(); }
    if (x.test) return;
    const right = () => { fb.good(x.why); g++; turn(); };
    if (x.o) return slot.append(h('div', { class: 'choices' }, ...shuffle(x.o).map((t) => btn(t, () => (t === x.o[0] ? right() : fb.hmm(x.hint)), 'choice'))));
    const inp = h('input', { type: 'text', inputmode: 'numeric', 'aria-label': 'Your answer', autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') check(); } });
    const check = () => { if (!inp.value.trim()) return fb.hmm('Type a number first.'); if (+inp.value === x.a) right(); else fb.hmm(x.hint); };
    slot.append(h('p', { class: 'row short' }, inp, btn('Check', check, 'go')));
  };
  draw();
  turn();
  root.append(ask, slot, slide, say, fb, h('div', { class: 'scroll' }, h('table', { class: 'plain daytab' }, h('thead', {}, h('tr', {}, ...['Day', '10 am', 'At 11 am', 'Rule', 'Model', 'Chance'].map((x) => h('th', { scope: 'col' }, x)))), body)), h('p', { class: 'small' }, 'A coloured box is a mistake.'));
};
