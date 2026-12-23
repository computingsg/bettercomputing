// Pages for Python from zero. A lesson has seven short steps, and each one opens when the step before it is done.
const main = document.getElementById('main');
const LIST = ZERO.units.flatMap((u, i) => u.lessons.map(([title, line]) => ({ title, line, unit: i })));
const state = (n) => { const z = store.s.zero || (store.s.zero = {}); return z[n] || (z[n] = { step: 0 }); };
const codeBox = (t) => h('pre', { class: 'answer z-code', html: codeLines(t, true) });

// Mr Rahim's cart. Its sign shows what a program printed.
function cart(text, label = 'The sign on the cart') {
  const sign = h('pre', { class: 'z-sign', role: 'status', 'aria-label': label });
  const el = h('div', { class: 'z-cart' });
  el.innerHTML = `<svg viewBox="0 0 320 250" aria-hidden="true">
    <path d="M160 14 V116" stroke="#8a5a2b" stroke-width="7"/>
    <path d="M30 78 Q160 -34 290 78 Z" fill="#fff4d6"/>
    <path d="M30 78 Q62 24 126 13 Q90 44 82 78 Z M134 78 Q136 38 160 12 Q184 38 186 78 Z M290 78 Q258 24 194 13 Q230 44 238 78 Z" fill="#d8452f"/>
    <path d="M30 78 Q56 92 82 78 Q108 92 134 78 Q160 92 186 78 Q212 92 238 78 Q264 92 290 78" fill="none" stroke="#a83220" stroke-width="3"/>
    <rect x="22" y="108" width="276" height="112" rx="12" fill="#2b7a86"/>
    <path d="M298 128 h16 v26" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>
    <g fill="#23303f"><circle cx="82" cy="222" r="23"/><circle cx="238" cy="222" r="23"/></g>
    <g fill="#c9d4de"><circle cx="82" cy="222" r="9"/><circle cx="238" cy="222" r="9"/></g></svg>`;
  el.append(sign);
  const show = (t) => { sign.textContent = t; sign.classList.toggle('off', !t); };
  show(text || '');
  return { el, show };
}

// Runs a program one line at a time. With `blind`, the sign is left for the learner to work out.
function walker(d, { blind, done } = {}) {
  const rows = d.code.split('\n').map((l) => h('li', { html: codeLines(l) }));
  const names = h('div', { class: 'z-names' });
  const c = cart('');
  const said = h('div', { class: 'z-said', role: 'status' }, para('Nothing has run yet.'));
  let at = 0;
  const shown = [];
  const paint = () => {
    const s = d.steps[at - 1];
    rows.forEach((r, i) => { r.classList.toggle('now', !!s && s.line === i + 1); s && s.line === i + 1 ? r.setAttribute('aria-current', 'step') : r.removeAttribute('aria-current'); });
    const list = Object.entries(s ? s.names : {});
    names.replaceChildren(h('b', {}, 'What Python has stored'), list.length ? h('p', {}, ...list.flatMap(([k, v]) => [h('span', { class: 'z-name' }, k), h('span', { class: 'z-val' }, v)])) : h('p', { class: 'small' }, 'Nothing yet'));
    if (s) said.replaceChildren(...s.say.map((x) => para(x)));
  };
  const next = btn('Run line 1', () => {
    at++;
    const s = d.steps[at - 1];
    if (s.out) { shown.push(s.out); if (!blind) c.show(shown.join('\n')); }
    paint();
    if (at < d.steps.length) next.textContent = 'Run line ' + d.steps[at].line;
    else { next.hidden = true; again.hidden = false; if (done) done(); }
  }, 'go');
  const again = btn('Go through it again', () => { at = 0; shown.length = 0; c.show(''); said.replaceChildren(para('Nothing has run yet.')); paint(); next.hidden = false; again.hidden = true; next.textContent = 'Run line 1'; next.focus(); }, 'quiet');
  again.hidden = true;
  paint();
  return h('div', { class: 'z-walk' + (blind ? ' blind' : '') },
    h('div', {}, h('ol', { class: 'z-prog' }, ...rows), names), blind ? null : c.el, h('div', { class: 'z-tell' }, said, h('p', { class: 'row' }, next, again)));
}

const parts = {
  problem: (d, done) => [...d.p.map((x) => para(x)), h('div', { class: 'z-two' }, codeBox(d.code), cart('Flavour of the day:\ndurian\nFree taste today:\ndurian').el), para(d.then), h('p', { class: 'row' }, btn('Show me how', done, 'go'))],

  walk(d, done) {
    const end = h('div', { hidden: true }, h('ul', { class: 'z-key' }, ...d.key.map((x) => h('li', { html: rich(x) }))), h('p', {}, h('b', {}, 'New word: ' + d.word[0] + '. '), h('span', { html: rich(d.word[1]) })));
    return [para(d.p), walker(d, { done: () => { end.hidden = false; done(); } }), end];
  },

  predict(d, done) {
    let pick = null;
    const fb = feedback();
    const real = h('div', { hidden: true });
    const help = h('div', { hidden: true }, para('Go through the program one line at a time. The sign is left out, so that you can work it out.'), walker(d, { blind: 1 }), para('Now choose what the sign will show.'));
    const opts = shuffle(d.options).map((o) => {
      const b = h('button', { type: 'button', class: 'z-opt', 'aria-pressed': 'false', onclick: () => {
        pick = o;
        opts.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        run.disabled = false;
      } }, h('pre', {}, o.out));
      return b;
    });
    const run = btn('Run it and compare', async () => {
      run.disabled = true;
      fb.clear();
      real.hidden = false;
      real.replaceChildren(para('Waking up Python. The first time needs a download and can take a little while...'));
      const r = await PY.run(d.code, '', () => {});
      const right = d.options.find((o) => o.ok);
      const text = r.text ? r.text.trimEnd() : right.out;
      real.replaceChildren(h('p', {}, h('b', {}, r.text ? 'Python shows:' : 'Python did not load here. This is what it shows:')), cart(text).el);
      if (pick.ok) fb.good('**You chose the same.** ' + pick.say);
      else fb.hmm('**This is different from your choice.** ' + pick.say);
      opts.forEach((x) => { x.disabled = true; if (x.textContent === right.out) x.classList.add('right'); });
      run.hidden = unsure.hidden = true;
      done();
    }, 'go');
    run.disabled = true;
    const unsure = btn('I am not sure yet. Go through it with me', () => { help.hidden = false; unsure.hidden = true; }, 'quiet');
    return [para(d.p), codeBox(d.code), h('p', {}, h('b', {}, d.q)), help, h('div', { class: 'z-opts' }, ...opts), h('p', { class: 'row' }, run, unsure), real, fb];
  },

  change(d, done, sid) { const box = h('div', { class: 'act' }); codeLab(box, d, done, sid); return [box]; },
  write(d, done, sid) { return parts.change(d, done, sid); },

  order(d, done) {
    let mine = [];
    const fb = feedback();
    const bank = h('div', { class: 'z-bank' });
    const prog = h('ol', { class: 'z-prog z-mine', 'aria-label': 'Your program' });
    const c = cart('', 'Your sign');
    const move = (l, to) => { mine = to ? [...mine, l] : mine.filter((x) => x !== l); fb.clear(); c.show(''); paint(); };
    const line = (l, to) => h('button', { type: 'button', class: 'z-line', 'aria-label': (to ? 'Add: ' : 'Take out: ') + l, html: codeLines(l), onclick: () => move(l, to) });
    const paint = () => {
      const left = d.lines.filter((l) => !mine.includes(l));
      bank.replaceChildren(...left.map((l) => line(l, true)));
      prog.replaceChildren(...(mine.length ? mine.map((l) => h('li', {}, line(l, false))) : [h('li', { class: 'z-none' }, 'Your program is empty.')]));
    };
    const run = btn('Run', async () => {
      if (!mine.length) return fb.hmm(d.fb.empty);
      run.disabled = true;
      fb.clear();
      const code = mine.join('\n');
      const r = await PY.run(code, '', () => {});
      run.disabled = false;
      if (code !== mine.join('\n')) return; // the lines were moved while Python was running
      if (r.fail || r.loop) return fb.hmm('Python did not load. Check your connection and press Run again.');
      const text = (r.text || '').trimEnd();
      c.show(text + (r.err ? (text ? '\n' : '') + 'Line ' + r.line + '. ' + r.err : ''));
      if (r.err) return fb.hmm(mine.includes(d.store) ? d.fb.late : d.fb.none);
      if (mine.includes(d.extra)) return fb.hmm(d.fb.extra);
      if (text === d.goal) { fb.good(d.fb.good); return done(); }
      fb.hmm(mine.includes(d.use) && mine.includes(d.first) ? d.fb.swap : d.fb.short);
    }, 'go');
    paint();
    return [para(d.p), h('div', { class: 'z-goal' }, cart(d.goal, 'The sign that he wants').el), h('p', {}, h('b', {}, d.q)),
      h('div', { class: 'z-two' }, h('div', {}, h('p', { class: 'z-lab' }, 'Lines to choose from'), bank, h('p', { class: 'z-lab' }, 'Your program (tap a line to take it out)'), prog,
        h('p', { class: 'row' }, run, btn('Start again', () => { mine = []; fb.clear(); c.show(''); paint(); }, 'quiet'))), h('div', {}, h('p', { class: 'z-lab' }, 'Your sign'), c.el)), fb];
  },

  check(d, done) {
    let left = d.qs.length;
    let right = 0;
    const end = h('div', { role: 'status' });
    const one = (x) => {
      const fb = feedback();
      const close = (b) => {
        opts.forEach((y) => { y.disabled = true; if (y.textContent === x.opts[0]) y.classList.add('right'); });
        unsure.hidden = true;
        const i = b ? x.opts.indexOf(b.textContent) : -1;
        if (i === 0) { right++; fb.good('**Correct.** ' + x.say); } else fb.hmm(i > 0 ? x.wrong[i - 1] + ' ' + x.say : x.say);
        if (--left) return;
        end.replaceChildren(para(right === d.qs.length ? '**All three are right.** You are ready for the next lesson.' : `**${right} of ${d.qs.length} right.** Go through "Meet the new line" once more before you go on. It takes about a minute.`));
        done();
      };
      const opts = shuffle(x.opts).map((o) => { const b = h('button', { type: 'button', class: 'z-opt' + (x.mono ? ' mono' : ''), onclick: () => close(b) }, o); return b; });
      const unsure = btn('I am not sure. Show me why', () => close(null), 'quiet');
      return h('li', {}, para(x.q), x.code ? codeBox(x.code) : null, h('div', { class: 'z-opts' }, ...opts), h('p', { class: 'row' }, unsure), fb);
    };
    return [para(d.p), h('ol', { class: 'z-qs' }, ...d.qs.map(one)), end];
  },
};
const ORDER = ['problem', 'walk', 'predict', 'change', 'order', 'write', 'check'];

function lessonPage(n) {
  const L = ZERO.written[n];
  const s = state(n);
  const end = h('section', { class: 'z-end', hidden: s.step < ORDER.length }, h('h2', {}, 'You have finished lesson ' + n), para(`You can now ${L.after}.`), LIST[n] ? para(`Next is lesson ${n + 1}, **${LIST[n].title}**.` + (ZERO.written[n + 1] ? '' : ' It is not written yet.')) : null, h('p', { class: 'row' }, ZERO.written[n + 1] ? h('a', { class: 'go', href: '#lesson-' + (n + 1) }, 'Go to lesson ' + (n + 1)) : h('a', { class: 'chip', href: '#plan' }, 'See all the lessons')));
  const secs = [];
  const open = (i, go) => {
    const el = secs[i] || end;
    el.hidden = false;
    if (go) { el.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); el.focus({ preventScroll: true }); }
  };
  ORDER.forEach((k, i) => {
    const onward = i && i < ORDER.length - 1 ? h('p', { class: 'row', hidden: s.step <= i }, btn('Next: ' + L[ORDER[i + 1]].h, () => open(i + 1, true), 'go')) : null;
    const done = () => {
      if (s.step < i + 1) { s.step = i + 1; store.save(); }
      if (onward) onward.hidden = false;
      else open(i + 1, i === 0);
      mark();
    };
    secs.push(h('section', { class: 'z-step', id: 'step-' + k, tabindex: '-1', hidden: i > s.step }, h('h2', {}, h('span', { class: 'no' }, String(i + 1)), ' ' + L[k].h), ...parts[k](L[k], done, `t-zero${n}-${k}`), onward));
  });
  const bar = h('p', { class: 'z-bar' });
  const mark = () => { bar.textContent = s.step >= ORDER.length ? 'All 7 steps done' : `Step ${s.step + 1} of ${ORDER.length}`; };
  mark();
  const all = btn('Show all the steps', () => { secs.forEach((x) => { x.hidden = false; }); all.hidden = true; }, 'quiet');
  const over = btn('Start this lesson again', () => { delete store.s.zero[n]; for (const k of ['change', 'write']) delete store.s.code[`t-zero${n}-${k}`]; store.save(); route(); }, 'quiet');
  return [
    h('header', { class: 'c-head' }, h('div', { class: 'wrap' }, h('p', { class: 'crumb' }, h('a', { href: '#plan' }, 'All lessons'), ' / ' + ZERO.units[LIST[n - 1].unit].title), h('h1', {}, `${n}. ${L.title}`), para(L.know, 'lead'), h('div', { class: 'z-tools' }, bar, all, over))),
    h('div', { class: 'wrap z-lesson' }, ...secs, end),
  ];
}

function planPage() {
  let n = 0;
  return [
    h('header', { class: 'c-head' }, h('div', { class: 'wrap' }, h('h1', {}, 'Python from zero'), para(`For anyone who has never written Python. There are ${LIST.length} short lessons, and each one teaches one new idea. Every line of code is explained before you are asked about it.`, 'lead'), para('Lesson 3 is a sample. The others are planned and not written yet.'), h('p', { class: 'row' }, h('a', { class: 'go', href: '#lesson-3' }, 'Try lesson 3')))),
    h('div', { class: 'wrap z-plan' }, ...ZERO.units.map((u) => h('section', {}, h('h2', {}, u.title), h('p', { class: 'small' }, u.place), h('ol', { start: n + 1 }, ...u.lessons.map(([t, code]) => { n++; const w = ZERO.written[n]; return h('li', {}, w ? h('a', { href: '#lesson-' + n }, t) : h('span', {}, t), h('code', {}, code)); }))))),
  ];
}

function route() {
  const m = location.hash.match(/^#lesson-(\d+)$/);
  const n = m && ZERO.written[m[1]] ? +m[1] : 0;
  main.replaceChildren(...(n ? lessonPage(n) : planPage()));
  document.title = (n ? ZERO.written[n].title + ' | ' : '') + 'Python from zero';
  scrollTo({ top: 0, behavior: 'instant' });
  if (route.ran) main.focus({ preventScroll: true });
  route.ran = true;
}
addEventListener('hashchange', route);
route();
