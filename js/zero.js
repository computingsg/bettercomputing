// Pages for Python from zero. A lesson has seven short steps, and each one opens when the step before it is done.
const main = document.getElementById('main');
const LIST = ZERO.units.flatMap((u, i) => u.lessons.map(([title, line]) => ({ title, line, unit: i })));
const state = (n) => { const z = store.s.zero || (store.s.zero = {}); return z[n] || (z[n] = { step: 0 }); };
const codeBox = (t) => h('pre', { class: 'answer z-code', html: codeLines(t, true) });

const headings = { walk: 'Meet the new line', predict: 'Say what it will show', change: 'Change one line', order: 'Put the lines in order', write: 'Write your own', check: 'Check yourself' };

// Each unit has a picture with a screen or a sign on it, which shows what a program printed.
const WHEELS = '<g fill="#23303f"><circle cx="82" cy="222" r="23"/><circle cx="238" cy="222" r="23"/></g><g fill="#c9d4de"><circle cx="82" cy="222" r="9"/><circle cx="238" cy="222" r="9"/></g>';
const SCENES = {
  cart: `<path d="M160 14 V116" stroke="#8a5a2b" stroke-width="7"/>
    <path d="M30 78 Q160 -34 290 78 Z" fill="#fff4d6"/>
    <path d="M30 78 Q62 24 126 13 Q90 44 82 78 Z M134 78 Q136 38 160 12 Q184 38 186 78 Z M290 78 Q258 24 194 13 Q230 44 238 78 Z" fill="#d8452f"/>
    <path d="M30 78 Q56 92 82 78 Q108 92 134 78 Q160 92 186 78 Q212 92 238 78 Q264 92 290 78" fill="none" stroke="#a83220" stroke-width="3"/>
    <rect x="22" y="108" width="276" height="112" rx="12" fill="#2b7a86"/>
    <path d="M298 128 h16 v26" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/>${WHEELS}`,
  pot: `<g fill="none" stroke="#a9bfd0" stroke-width="5" stroke-linecap="round"><path d="M118 40 q-10 -12 0 -22 t0 -16"/><path d="M160 40 q-10 -12 0 -22 t0 -16"/><path d="M202 40 q-10 -12 0 -22 t0 -16"/></g>
    <path d="M72 58 H248 L236 96 H84 Z" fill="#b9c4cf"/><ellipse cx="160" cy="58" rx="88" ry="13" fill="#e9edf1"/><ellipse cx="160" cy="58" rx="76" ry="9" fill="#d8602f"/>
    <circle cx="128" cy="57" r="6" fill="#fff4d6"/><circle cx="176" cy="60" r="6" fill="#fff4d6"/><path d="M196 56 q10 -7 16 1" stroke="#3f8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M58 64 h16 M246 64 h16" stroke="#6b7885" stroke-width="8" stroke-linecap="round"/>
    <rect x="22" y="104" width="276" height="122" rx="14" fill="#34455a"/><rect x="0" y="228" width="320" height="14" rx="6" fill="#a8713c"/>`,
  cinema: `<path d="M18 92 L160 18 L302 92 Z" fill="#8d2436"/><rect x="18" y="88" width="284" height="14" fill="#6d1829"/>
    <g fill="#ffd75e"><circle cx="40" cy="95" r="4"/><circle cx="80" cy="95" r="4"/><circle cx="120" cy="95" r="4"/><circle cx="160" cy="95" r="4"/><circle cx="200" cy="95" r="4"/><circle cx="240" cy="95" r="4"/><circle cx="280" cy="95" r="4"/></g>
    <path d="M160 42 l6 13 14 2 -10 10 2 14 -12 -7 -12 7 2 -14 -10 -10 14 -2 Z" fill="#ffd75e"/>
    <rect x="22" y="102" width="276" height="124" fill="#54303a"/><rect x="0" y="226" width="320" height="14" rx="4" fill="#6d1829"/>`,
  park: `<circle cx="266" cy="34" r="20" fill="#ffc83d"/><g fill="#4c9a55"><circle cx="52" cy="56" r="34"/><circle cx="84" cy="72" r="24"/><circle cx="236" cy="80" r="22"/></g><path d="M56 80 V112" stroke="#7a5230" stroke-width="9"/>
    <g fill="none" stroke="#2b6cb0" stroke-width="7" stroke-linecap="round"><path d="M160 62 V84 M160 84 L146 104 M160 84 L174 104 M160 66 L140 48 M160 66 L180 48"/></g><circle cx="160" cy="48" r="10" fill="#c98a5b"/>
    <rect x="22" y="106" width="276" height="114" rx="8" fill="#8a5a2b"/><path d="M60 220 V244 M260 220 V244" stroke="#8a5a2b" stroke-width="12"/>`,
  track: `<path d="M0 100 Q160 34 320 100 V74 Q160 8 0 74 Z" fill="#c2543a"/><path d="M0 91 Q160 25 320 91 M0 83 Q160 17 320 83" fill="none" stroke="#fff" stroke-width="2.5"/>
    <g fill="none" stroke="#1d4f8c" stroke-width="7" stroke-linecap="round"><path d="M160 40 L154 60 L166 74 M154 60 L140 74 M160 44 L176 52 M160 44 L144 48"/></g><circle cx="164" cy="28" r="9" fill="#8a5a3c"/>
    <rect x="22" y="106" width="276" height="114" rx="8" fill="#2f4a3a"/><path d="M60 220 V244 M260 220 V244" stroke="#59646e" stroke-width="10"/>`,
  watch: `<path d="M92 0 H228 L240 84 H80 Z" fill="#2b7a86"/><path d="M80 234 H240 L236 250 H84 Z" fill="#2b7a86"/><rect x="14" y="76" width="292" height="164" rx="34" fill="#34455a"/><rect x="306" y="132" width="10" height="34" rx="4" fill="#59646e"/>
    <path d="M150 14 q14 4 10 24 q-3 12 -13 9 q-9 -4 -5 -17 z M172 34 q13 6 7 23 q-5 11 -13 6 q-8 -5 -3 -16 z" fill="#fff" opacity=".75"/>`,
};
let here = ZERO.units[0]; // the unit on the page
function scene(text, label) {
  const sign = h('pre', { class: 'z-sign', role: 'status', 'aria-label': label || 'The ' + here.noun });
  const el = h('div', { class: 'z-cart z-' + here.scene });
  el.innerHTML = `<svg viewBox="0 0 320 250" aria-hidden="true">${SCENES[here.scene]}</svg>`;
  el.append(sign);
  const show = (t) => { sign.textContent = t; };
  show(text || '');
  return { el, show };
}
// What a run showed, with its error if there was one.
const shownBy = (r) => { const t = (r.text || '').trimEnd(); return t + (r.err ? (t ? '\n' : '') + (r.line ? 'Line ' + r.line + '. ' : '') + r.err : ''); };
const kindOf = (v) => (typeof v === 'number' ? 'number' : typeof v === 'boolean' ? 'True or False' : Array.isArray(v) ? 'list' : 'text');
const inPython = (v) => (v === true ? 'True' : v === false ? 'False' : Array.isArray(v) ? '[' + v.map((x) => (typeof x === 'string' ? `"${x}"` : x)).join(', ') + ']' : String(v));

// Runs a program one line at a time. With `blind`, the sign is left for the learner to work out.
// A step: { line, names (what is stored after it), out (what it shows), err (it stops with this message), skip (lines that Python passes over), say }.
function walker(d, { blind, done } = {}) {
  const rows = d.code.split('\n').map((l) => h('li', { html: codeLines(l) }));
  const names = h('div', { class: 'z-names', hidden: !d.steps.some((s) => s.names) });
  const c = scene('');
  const said = h('div', { class: 'z-said', role: 'status' }, para('Nothing has run yet.'));
  const typed = Array.isArray(d.said) ? h('p', { class: 'z-typed' }, d.said.length > 1 ? 'The person will type: ' : 'The person will type ', ...d.said.flatMap((x, i) => [i ? ', then ' : '', h('kbd', {}, x)])) : null;
  let at = 0;
  const shown = [];
  const label = () => (d.steps[at].err ? 'Run the program' : 'Run line ' + d.steps[at].line);
  const paint = () => {
    const s = d.steps[at - 1];
    rows.forEach((r, i) => {
      const on = !!s && s.line === i + 1;
      r.classList.toggle('now', on);
      r.classList.toggle('passed', d.steps.slice(0, at).some((x) => (x.skip || []).includes(i + 1)));
      if (on) r.setAttribute('aria-current', 'step'); else r.removeAttribute('aria-current');
    });
    const list = Object.entries((s && s.names) || {});
    names.replaceChildren(h('b', {}, 'What Python has stored'), ...(list.length ? list.map(([k, v]) => h('p', {}, h('span', { class: 'z-name' }, k), h('span', { class: 'z-val' }, inPython(v)), here.kinds ? h('span', { class: 'z-kind' }, kindOf(v)) : null)) : [h('p', { class: 'small' }, 'Nothing yet')]));
    if (s) said.replaceChildren(...s.say.map((x) => para(x)));
  };
  const next = btn(label(), () => {
    at++;
    const s = d.steps[at - 1];
    if (s.out !== undefined || s.err) { shown.push(s.err || s.out); if (!blind) c.show(shown.join('\n')); }
    paint();
    if (at < d.steps.length) next.textContent = label();
    else { next.hidden = true; again.hidden = false; if (done) done(); }
  }, 'go');
  const again = btn('Go through it again', () => { at = 0; shown.length = 0; c.show(''); said.replaceChildren(para('Nothing has run yet.')); paint(); next.hidden = false; again.hidden = true; next.textContent = label(); next.focus(); }, 'quiet');
  again.hidden = true;
  paint();
  return h('div', { class: 'z-walk' + (blind ? ' blind' : '') },
    h('div', {}, typed, h('ol', { class: 'z-prog' }, ...rows), names), blind ? null : c.el, h('div', { class: 'z-tell' }, said, h('p', { class: 'row' }, next, again)));
}

const typedNote = (d) => (d.said ? para(`When Python asks, the person types ${d.said.map((x) => '`' + x + '`').join(', then ')}.`) : null);
const parts = {
  problem: (d, done, sid, end = 'Show me how') => [...d.p.map((x) => para(x)), h('div', { class: d.code ? 'z-two' : 'z-goal' }, d.code ? codeBox(d.code) : null, scene(d.sign).el), para(d.then), h('p', { class: 'row' }, btn(end, done, 'go'))],

  walk(d, done) {
    const end = h('div', { hidden: true }, h('ul', { class: 'z-key' }, ...d.key.map((x) => h('li', { html: rich(x) }))), d.word ? h('p', {}, h('b', {}, 'New word: ' + d.word[0] + '. '), h('span', { html: rich(d.word[1]) })) : null, d.scratch ? h('p', { class: 'z-scratch' }, h('b', {}, 'If you know Scratch: '), h('span', { html: rich(d.scratch) })) : null);
    const finish = () => { end.hidden = false; done(); };
    const more = d.then ? h('div', { hidden: true }, para(d.then.p), walker(d.then, { done: finish })) : null;
    return [para(d.p), walker(d, { done: () => { if (more) more.hidden = false; else finish(); } }), more, end];
  },

  // An option shows the output (`out`), or says something in words (`t`).
  predict(d, done) {
    let pick = null;
    const fb = feedback();
    const real = h('div', { hidden: true });
    const help = h('div', { hidden: true }, para(`Go through the program one line at a time. The ${here.noun} is left out, so that you can work it out.`), walker(d, { blind: 1 }), para('Now choose your answer.'));
    const opts = shuffle(d.options).map((o) => {
      const b = h('button', { type: 'button', class: 'z-opt', 'aria-pressed': 'false', onclick: () => {
        pick = o;
        opts.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        run.disabled = false;
      } }, o.t || h('pre', {}, o.out));
      b.o = o;
      return b;
    });
    const run = btn('Run it and compare', async () => {
      run.disabled = true;
      fb.clear();
      real.hidden = false;
      real.replaceChildren(para('Waking up Python. The first time needs a download and can take a little while...'));
      const r = await PY.run(d.code, '', () => {}, { said: d.said });
      const right = d.options.find((o) => o.ok);
      const text = shownBy(r);
      real.replaceChildren(...(text || right.out ? [h('p', {}, h('b', {}, text ? 'Python shows:' : 'Python did not load here. This is what it shows:')), scene(text || right.out).el] : [para('Python did not load here, but you can read the answer below.')]));
      if (pick.ok) fb.good('**You chose the same.** ' + pick.say);
      else fb.hmm('**This is different from your choice.** ' + pick.say);
      opts.forEach((x) => { x.disabled = true; if (x.o === right) x.classList.add('right'); });
      run.hidden = unsure.hidden = true;
      done();
    }, 'go');
    run.disabled = true;
    const unsure = btn('I am not sure yet. Go through it with me', () => { help.hidden = false; unsure.hidden = true; }, 'quiet');
    return [para(d.p), codeBox(d.code), typedNote(d), h('p', {}, h('b', {}, d.q)), help, h('div', { class: 'z-opts' }, ...opts), h('p', { class: 'row' }, run, unsure), real, fb];
  },

  change(d, done, sid) { const box = h('div', { class: 'act' }); codeLab(box, d, done, sid); return [box]; },
  write(d, done, sid) { return parts.change(d, done, sid); },

  // Lines to arrange. The result is judged by running them. `rules` explain a wrong program: the first rule that fits is used.
  // A rule may ask for: err (it stopped), has (a line that is there), lacks (one of these lines is missing). With `always`, it applies even if the output is right.
  order(d, done) {
    let mine = [];
    const fb = feedback();
    const bank = h('div', { class: 'z-bank' });
    const prog = h('ol', { class: 'z-prog z-mine', 'aria-label': 'Your program' });
    const c = scene('', 'Your ' + here.noun);
    const move = (l, to) => { mine = to ? [...mine, l] : mine.filter((x) => x !== l); fb.clear(); c.show(''); paint(); };
    const line = (l, to) => h('button', { type: 'button', class: 'z-line', 'aria-label': (to ? 'Add: ' : 'Take out: ') + (l.startsWith(' ') ? 'with spaces in front, ' : '') + l.trim(), html: codeLines(l), onclick: () => move(l, to) });
    const paint = () => {
      const left = d.lines.filter((l) => !mine.includes(l));
      bank.replaceChildren(...left.map((l) => line(l, true)));
      prog.replaceChildren(...(mine.length ? mine.map((l) => h('li', {}, line(l, false))) : [h('li', { class: 'z-none' }, 'Your program is empty.')]));
    };
    const run = btn('Run', async () => {
      if (!mine.length) return fb.hmm('Tap a line first.');
      run.disabled = true;
      fb.clear();
      const code = mine.join('\n');
      const r = await PY.run(code, '', () => {}, { said: d.said });
      run.disabled = false;
      if (code !== mine.join('\n')) return; // the lines were moved while Python was running
      if (r.fail) return fb.hmm('Python did not load. Check your connection and press Run again.');
      if (r.loop) return fb.hmm(d.loop || 'Your program did not stop by itself, so it was stopped. Is there a loop that never ends?');
      const text = shownBy(r);
      c.show(text);
      const right = text === d.goal && !r.wait;
      const rule = d.rules.find((x) => (!right || x.always) && (!x.err || r.err) && (!x.has || mine.includes(x.has)) && (!x.lacks || x.lacks.some((l) => !mine.includes(l))));
      if (rule) return fb.hmm(rule.say);
      fb.good(d.good);
      done();
    }, 'go');
    paint();
    return [para(d.p), h('div', { class: 'z-goal' }, scene(d.goal, `The ${here.noun} that we want`).el), typedNote(d), h('p', {}, h('b', {}, d.q || (d.lines.length > d.answer.length ? 'Tap the lines to build the program from top to bottom. One line is not needed.' : 'Tap the lines to build the program from top to bottom. You need them all.'))),
      d.lines.some((l) => l.startsWith(' ')) ? para('The spaces at the start of a line are already there for you.') : null,
      h('div', { class: 'z-two' }, h('div', {}, h('p', { class: 'z-lab' }, 'Lines to choose from'), bank, h('p', { class: 'z-lab' }, 'Your program (tap a line to take it out)'), prog,
        h('p', { class: 'row' }, run, btn('Start again', () => { mine = []; fb.clear(); c.show(''); paint(); }, 'quiet'))), h('div', {}, h('p', { class: 'z-lab' }, 'Your ' + here.noun), c.el)), fb];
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
        end.replaceChildren(para(right === d.qs.length ? '**All three are right.** You are ready for the next lesson.' : `**${right} of ${d.qs.length} right.** Go through step 2 once more before you go on. It takes about a minute.`));
        done();
      };
      const opts = shuffle(x.opts).map((o) => { const b = h('button', { type: 'button', class: 'z-opt' + (x.mono ? ' mono' : ''), onclick: () => close(b) }, o); return b; });
      const unsure = btn('I am not sure. Show me why', () => close(null), 'quiet');
      return h('li', {}, para(x.q), x.code ? codeBox(x.code) : null, h('div', { class: 'z-opts' }, ...opts), h('p', { class: 'row' }, unsure), fb);
    };
    return [para(d.p || 'Here are three questions with new examples. If you are not sure, say so. You will see the reason, and it is better than a guess.'), h('ol', { class: 'z-qs' }, ...d.qs.map(one)), end];
  },
};
const ORDER = ['problem', 'walk', 'predict', 'change', 'order', 'write', 'check'];

// The practice page at the end of a unit: one longer program, and nothing new.
function togetherPage(u) {
  const T = ZERO.together[u];
  const s = state('t' + u);
  const last = ZERO.units.slice(0, u).reduce((n, x) => n + x.lessons.length, 0);
  const next = ZERO.written[last + 1];
  const end = h('section', { class: 'z-step', hidden: !s.step },
    h('h2', {}, 'Can you explain it?'), para('Say your answers aloud, or tell a friend. If you cannot answer one, the lessons below will help.'), h('ul', { class: 'pts-list' }, ...T.explain.map((x) => h('li', { html: rich(x) }))),
    h('p', { class: 'row' }, ...T.back.map((n) => h('a', { class: 'chip', href: '#lesson-' + n }, `Lesson ${n}: ${LIST[n - 1].title}`))),
    h('h3', { class: 'z-more' }, 'Make it your own'), h('ul', { class: 'pts-list' }, ...T.more.map((x) => h('li', { html: rich(x) }))),
    h('p', { class: 'row' }, next ? h('a', { class: 'go', href: '#lesson-' + (last + 1) }, `Go on to unit ${u + 1}`) : h('a', { class: u === ZERO.units.length ? 'go' : 'chip', href: u === ZERO.units.length ? '../g3/#topic-python' : '#plan' }, u === ZERO.units.length ? 'Go on to G3 Python' : 'See all the lessons')));
  const lab = h('section', { class: 'z-step', tabindex: '-1' }, h('h2', {}, T.write.h), ...parts.write(T.write, () => { s.step = 1; store.save(); end.hidden = false; }, `t-zero-t${u}`));
  return [
    h('header', { class: 'c-head' }, h('div', { class: 'wrap' }, h('p', { class: 'crumb' }, h('a', { href: '#plan' }, 'All lessons'), ' / ' + here.title), h('h1', {}, 'Put it together: ' + T.title.replace(/^./, (c) => c.toLowerCase())), para(`You will use ${T.uses}. There is nothing new on this page.`, 'lead'))),
    h('div', { class: 'wrap z-lesson' }, h('section', { class: 'z-step' }, h('h2', {}, T.problem.h), ...parts.problem(T.problem, () => { lab.scrollIntoView({ behavior: still() ? 'auto' : 'smooth' }); lab.focus({ preventScroll: true }); }, '', 'Start')), lab, end),
  ];
}

function lessonPage(n) {
  const L = ZERO.written[n];
  const s = state(n);
  const lastOfUnit = !LIST[n] || LIST[n].unit !== LIST[n - 1].unit;
  const u = LIST[n - 1].unit + 1;
  const onto = lastOfUnit && ZERO.together[u] ? ['#together-' + u, 'Go to Put it together', `Next is a practice page for the whole unit, **${ZERO.together[u].title}**.`] : ZERO.written[n + 1] ? ['#lesson-' + (n + 1), 'Go to lesson ' + (n + 1), `Next is lesson ${n + 1}, **${LIST[n].title}**.`] : null;
  const name = (k) => L[k].h || headings[k];
  const end = h('section', { class: 'z-end', hidden: s.step < ORDER.length }, h('h2', {}, 'You have finished lesson ' + n), para(`You can now ${L.after}.`), onto ? para(onto[2]) : null, h('p', { class: 'row' }, onto ? h('a', { class: 'go', href: onto[0] }, onto[1]) : h('a', { class: 'chip', href: '#plan' }, 'See all the lessons')));
  const secs = [];
  const open = (i, go) => {
    const el = secs[i] || end;
    el.hidden = false;
    if (go) { el.scrollIntoView({ behavior: still() ? 'auto' : 'smooth', block: 'start' }); el.focus({ preventScroll: true }); }
  };
  ORDER.forEach((k, i) => {
    const onward = i && i < ORDER.length - 1 ? h('p', { class: 'row', hidden: s.step <= i }, btn('Next: ' + name(ORDER[i + 1]), () => open(i + 1, true), 'go')) : null;
    const done = () => {
      if (s.step < i + 1) { s.step = i + 1; store.save(); }
      if (onward) onward.hidden = false;
      else open(i + 1, i === 0);
      mark();
    };
    secs.push(h('section', { class: 'z-step', id: 'step-' + k, tabindex: '-1', hidden: i > s.step }, h('h2', {}, h('span', { class: 'no' }, String(i + 1)), ' ' + name(k)), ...parts[k](L[k], done, `t-zero${n}-${k}`), onward));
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
  const did = (k, full) => ((store.s.zero || {})[k] || {}).step >= full;
  const upTo = LIST.findIndex((_, i) => ZERO.written[i + 1] && !did(i + 1, ORDER.length)) + 1;
  const ready = Object.keys(ZERO.written).length;
  const tick = (on) => (on ? h('span', { class: 'z-done' }, ' Done') : null);
  return [
    h('header', { class: 'c-head' }, h('div', { class: 'wrap' }, h('h1', {}, 'Python from zero'), para(`For anyone who has never written Python. There are ${LIST.length} short lessons, and each one teaches one new idea. Every new line is explained before you are asked about it.`, 'lead'),
      ready < LIST.length ? para(`The first ${ready} lessons are ready. The others are being written.`) : null,
      h('p', { class: 'row' }, upTo ? h('a', { class: 'go', href: '#lesson-' + upTo }, upTo === 1 ? 'Start lesson 1' : 'Go on with lesson ' + upTo) : h('a', { class: 'go', href: '../g3/#topic-python' }, 'Go on to G3 Python')))),
    h('div', { class: 'wrap z-plan' }, ...ZERO.units.map((u, i) => h('section', {}, h('h2', {}, u.title), h('p', { class: 'small' }, u.place),
      h('ol', { start: n + 1 }, ...u.lessons.map(([t, code]) => { n++; return h('li', {}, ZERO.written[n] ? h('a', { href: '#lesson-' + n }, t) : h('span', {}, t), tick(did(n, ORDER.length)), h('code', {}, code)); })),
      ZERO.together[i + 1] ? h('p', { class: 'z-tog' }, h('a', { href: '#together-' + (i + 1) }, 'Put it together: ' + ZERO.together[i + 1].title.replace(/^./, (c) => c.toLowerCase())), tick(did('t' + (i + 1), 1))) : null))),
  ];
}

function route() {
  const m = location.hash.match(/^#(lesson|together)-(\d+)$/);
  const n = m && (m[1] === 'lesson' ? ZERO.written : ZERO.together)[m[2]] ? +m[2] : 0;
  const lesson = n && m[1] === 'lesson';
  here = ZERO.units[!n ? 0 : lesson ? LIST[n - 1].unit : n - 1];
  here.kinds = ZERO.units.indexOf(here) > 0;
  main.replaceChildren(...(!n ? planPage() : lesson ? lessonPage(n) : togetherPage(n)));
  document.title = (!n ? '' : (lesson ? ZERO.written : ZERO.together)[n].title + ' | ') + 'Python from zero';
  scrollTo({ top: 0, behavior: 'instant' });
  if (route.ran) main.focus({ preventScroll: true });
  route.ran = true;
}
addEventListener('hashchange', route);
route();
