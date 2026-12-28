// The Story edition of a level subsite. The story itself is in that level's story.js, as one object called SAGA.
// SAGA.plan lists every episode as [topic id, where or when, title]. SAGA.episodes holds the ones that are written.
const epDone = (e) => e.scenes.filter((s, k) => store.s.done[`ep-${e.id}:${k}`]).length;
const epById = (id) => SAGA.episodes.find((e) => e.id === id);
const epRow = (p, i, cls) => {
  const e = epById(p[0]);
  const kids = [h('small', {}, p[1]), h('b', {}, p[2]), p[3] ? h('span', {}, p[3]) : null];
  if (!e) return h('li', { class: 'soon ' + (cls || '') }, h('div', {}, ...kids, h('em', {}, 'Being written')));
  const n = epDone(e);
  return h('li', { class: (n === e.scenes.length ? 'ok ' : '') + (cls || '') }, h('a', { href: '#ep-' + e.id }, ...kids, h('em', {}, n === e.scenes.length ? 'Finished' : n ? `${n} of ${e.scenes.length} parts` : 'Open')));
};

// Four ways to draw a whole story: a chain of swaps, a night, a descent, and a city that lights up.
const PLOTS = {
  chain: () => h('ol', { class: 'chainmap' }, ...SAGA.plan.map((p, i) => epRow(p, i))),
  night() {
    const now = new Date();
    const mins = now.getHours() * 60 + now.getMinutes();
    const into = (mins - 19 * 60 + 1440) % 1440;
    const k = into <= 720 ? Math.round(into / 45) : -1;
    return h('div', {}, k >= 0 ? h('p', { class: 'nowline' }, `It is ${now.toLocaleTimeString('en-SG', { hour: 'numeric', minute: '2-digit' })} where you are. On this night, the van would be near stop ${k + 1}.`) : null,
      h('ol', { class: 'nightmap' }, ...SAGA.plan.map((p, i) => epRow(p, i, i === k ? 'near' : ''))));
  },
  // A show in four acts, on a dark stage. A scene is lit when its episode is finished.
  callsheet: () => PLOTS.city(),
  // A city at night in four acts. A district stays dark until its episode is finished.
  city: () => h('div', {}, ...SAGA.acts.map((a, k) => {
    const size = SAGA.plan.length / SAGA.acts.length;
    const part = SAGA.plan.slice(k * size, (k + 1) * size);
    return h('section', { class: 'act-row' }, h('h3', {}, a), para(SAGA.actText[k]), h('ol', { class: 'citymap' }, ...part.map((p) => {
      const li = epRow(p);
      const art = h('span', { class: 'tile' });
      if (SAGA.pics.includes(p[0])) art.style.backgroundImage = `url(../img/s-${LEVEL.pic}${p[0]}-s.jpg)`;
      li.firstChild.prepend(art);
      return li;
    })));
  })),
  descent() {
    const n = SAGA.plan.length;
    const w = 1000 / (2 * n);
    let down = 'M0 12';
    for (let i = 0; i < n; i++) down += `H${(i + 1) * w}V${12 + (i + 1) * 9}`;
    let up = `M500 ${12 + n * 9}`;
    for (let i = 0; i < n; i++) up += `H${500 + (i + 1) * w}V${12 + (n - 1 - i) * 9}`;
    const pic = h('div', { class: 'vee', html: `<svg viewBox="0 0 1000 200" role="img" aria-label="Eighteen steps down and eighteen steps back up"><path class="d" d="${down}"/><path class="u" d="${up}"/><circle cx="${w / 2}" cy="12" r="9"/></svg>` });
    return h('div', {}, pic, h('p', { class: 'veeline' }, h('span', {}, 'Down: why did it fail?'), h('span', {}, 'Up: repair, prove, answer for it')), h('ol', { class: 'downmap' }, ...SAGA.plan.map((p, i) => epRow(p, i))));
  },
};

function sagaPic(id, alt, cls) {
  return SAGA.pics.includes(id) ? h('img', { class: cls || 'sg-pic', src: `../img/s-${LEVEL.pic}${id}.jpg`, alt, width: 1280, height: 853 }) : null;
}

const sagaPages = {
  story() {
    const e = SAGA.episodes.find((x) => epDone(x) < x.scenes.length) || SAGA.episodes[0];
    const pic = sagaPic(SAGA.cover || SAGA.episodes[0].id, SAGA.coverAlt || SAGA.episodes[0].alt, 'sg-cover');
    return [
      h('section', { class: 'sg-hero' + (pic ? ' has-pic' : '') }, h('div', {}, h('h1', {}, SAGA.title), ...SAGA.lead.map((t) => para(t)), h('p', { class: 'row' }, h('a', { class: 'go', href: '#ep-' + e.id }, SAGA.episodes.some(epDone) ? 'Continue' : SAGA.start))), pic || h('div', { class: 'sg-mark', html: SAGA.mark, 'aria-hidden': 'true' })),
      SAGA.likes ? likesBand() : null,
      band('sg-plan', h('h2', {}, SAGA.planTitle), para(SAGA.planText), PLOTS[SAGA.shape]()),
      band('sg-how', h('h2', {}, SAGA.howTitle), h('ol', { class: 'sg-steps' }, ...SAGA.how.map(([a, b]) => h('li', {}, h('b', {}, a), h('span', { html: rich(b) }))))),
      SAGA.note ? band('', para(SAGA.note, 'small')) : null,
    ].filter(Boolean);
  },
  book() {
    const E = SAGA.episodes.filter((e) => store.s.notes['ep-' + e.id]);
    return [band('', h('h1', {}, SAGA.book.title), para(SAGA.book.text),
      E.length ? h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...SAGA.book.heads.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...E.map((e) => h('tr', {}, ...[...e.book, store.s.notes['ep-' + e.id]].map((c, i) => h('td', { 'data-l': SAGA.book.heads[i] }, c)))))) : para(SAGA.book.empty),
      h('p', { class: 'row' }, h('a', { class: 'go', href: '#' + (SAGA.home || 'story') }, 'Back to the story')))];
  },
};

// G0 shows the problem and the job, and folds away the rest, so that learners reach the first activity sooner.
const shortBrief = (e) => h('section', { class: 'band sg-brief short', 'aria-label': 'This episode in brief' }, h('div', { class: 'wrap' }, h('dl', {}, ...[['The problem', 2], ['Your job', 3]].map(([x, k]) => h('div', { class: k === 3 ? 'job' : '' }, h('dt', {}, x), h('dd', { html: rich(e.brief[k]) })))), h('details', {}, h('summary', {}, 'Where are we, and who is here?'), para(e.brief[0]), para(e.brief[1]))));

// Each scene has its own address, such as #ep-micro/2, so that a teacher can share it.
const toScene = (k) => { const s = document.getElementById('sc-' + k); if (!s) return; s.scrollIntoView(); s.querySelector('h2').focus({ preventScroll: true }); };

function episodePage(e) {
  const i = SAGA.plan.findIndex((p) => p[0] === e.id);
  const next = SAGA.plan[i + 1];
  const nav = h('nav', { class: 'steps', 'aria-label': 'Parts of this episode' });
  // Two scenes can share a name, such as "Take over". Then the link adds the heading of the scene.
  const called = (s) => (e.scenes.filter((x) => x.n === s.n).length > 1 ? `${s.n}: ${s.h}` : s.n);
  const draw = () => nav.replaceChildren(...e.scenes.map((s, k) => h('a', { href: `#ep-${e.id}/${k + 1}`, class: store.s.done[`ep-${e.id}:${k}`] ? 'ok' : '', onclick: (ev) => { ev.preventDefault(); history.replaceState(null, '', ev.currentTarget.href); toScene(k); } }, called(s), store.s.done[`ep-${e.id}:${k}`] ? h('span', { class: 'sr' }, ' (done)') : '')));
  const finish = h('section', { class: 'band sg-end' });
  const close = () => {
    if (epDone(e) < e.scenes.length) return finish.replaceChildren(h('div', { class: 'wrap' }, para(`Finish every part to see how this episode ends. ${epDone(e)} of ${e.scenes.length} are done.`)));
    return finish.replaceChildren(h('div', { class: 'wrap' }, ...(SAGA.shape === 'chain' ? [h('div', { class: 'swap' }, h('span', {}, e.swap[0]), h('i', { 'aria-hidden': 'true' }, '→'), h('span', {}, e.swap[1]))] : []), h('h2', {}, e.end.h), ...e.end.p.map((t) => para(t)), e.out ? h('div', { class: 'sg-out' }, h('h3', {}, e.out.h), ...e.out.p.map((t) => para(t))) : null, next && !epById(next[0]) ? para(`**Next:** ${next[1]}, ${next[2].replace(/^./, (c) => c.toLowerCase())}. This episode is being written.`) : null, h('p', { class: 'row' }, SAGA.after ? SAGA.after(e, next) : h('a', { class: 'go', href: '#topic-' + e.id }, 'Study the topic in Classic'), h('a', { class: 'chip', href: '#' + (SAGA.book.id || 'book') }, SAGA.book.title), h('a', { class: 'chip', href: '#' + (SAGA.home || 'story') }, 'All episodes'))));
  };
  // Some scenes name the idea only after the learner has met it. The name stays hidden until the scene is done.
  const ideas = {};
  const named = (k) => { if (ideas[k]) ideas[k].hidden = !store.s.done[`ep-${e.id}:${k}`]; };
  const mark = (k) => () => { store.s.done[`ep-${e.id}:${k}`] = 1; store.save(); draw(); close(); named(k); };
  draw();
  close();
  const scene = (s, k) => {
    const act = h('div', { class: 'act' });
    if (s.use === 'heart') W.heart(act, s.d, mark(k), 'ep-' + e.id);
    else if (s.use === 'lab') codeLab(act, s.d, mark(k), 'ep-' + e.id + (LEVEL.id === 'g0' ? '-' + s.d.id : ''));
    else USE[s.use](act, s.d, mark(k), `ep-${e.id}-${k}`);
    if (s.idea) { ideas[k] = h('aside', { class: 'sg-idea' }, h('h3', {}, s.idea[0]), ...s.idea[1].map((t) => para(t))); named(k); }
    return h('section', { class: 'band sg-scene' + (s.use === 'heart' ? ' sg-heart' : ''), id: 'sc-' + k, 'data-scene': s.use }, h('div', { class: 'wrap' + (LEVEL.id === 'g0' ? ' g0-body' : '') }, h('h2', { tabindex: '-1' }, s.h), ...s.p.map((t) => para(t)), s.sheet ? h('dl', { class: 'dossier' }, ...s.sheet.flatMap(([a, b]) => [h('dt', {}, a), h('dd', { html: rich(b) })])) : null, s.code ? markedCode(s.code) : null, act, ideas[k]));
  };
  const pic = sagaPic(e.id, e.alt);
  return [h('header', { class: 'sg-head' + (pic ? ' has-pic' : '') }, h('div', {}, h('p', { class: 'crumb' }, h('a', { href: '#' + (SAGA.home || 'story') }, LEVEL.id === 'g0' ? 'All episodes' : SAGA.title), LEVEL.id === 'g0' ? ` / Episode ${i + 1} of ${SAGA.plan.length}` : ` / ${SAGA.plan[i][1]}`), h('h1', {}, e.title), ...e.lead.map((t) => para(t)), h('p', { class: 'row' }, btn(LEVEL.id === 'g0' ? 'Start playing' : 'Go to the first task', () => toScene(0), 'go'))), pic), e.brief && LEVEL.id === 'g0' ? shortBrief(e) : e.brief ? h('section', { class: 'band sg-brief', 'aria-label': 'This episode in brief' }, h('dl', { class: 'wrap' }, ...['Where', 'Who', 'The problem', 'Your job'].flatMap((x, k) => [h('div', { class: k === 3 ? 'job' : '' }, h('dt', {}, x), h('dd', { html: rich(e.brief[k]) }))]))) : null, nav, ...e.scenes.map(scene), finish];
}

/* ---------- Write a line for the swap book, the clue book or the case file. d: { label, ask, min, good, sample } ---------- */
USE.line = (root, d, done, id) => {
  const key = id.replace(/-\d+$/, '');
  const fb = feedback();
  const box = h('textarea', { id: 'ln-' + id, rows: 3, maxlength: 400 });
  box.value = store.s.notes[key] || '';
  const eg = h('p', { class: 'think', hidden: true }, d.sample);
  root.append(h('label', { for: box.id }, d.label), box, h('p', { class: 'row' }, btn('Keep this', () => {
    // A short note can hold good evidence, and a long one can hold none. So the page asks for a few words, keeps them, and never says that they are right.
    if (box.value.trim().split(/\s+/).length < Math.min(d.min, 5)) return fb.hmm(d.short);
    store.s.notes[key] = box.value.trim();
    store.save();
    fb.good(`${d.good} **Now check it yourself.** This page keeps your words, but it cannot judge them. ${d.short}`);
    done();
  }, 'go'), btn('Show an example', () => { eg.hidden = !eg.hidden; }, 'quiet')), eg, fb);
};

/* ---------- G1: find the part at fault in an open computer. d: { parts: [[id, name, x, y, w, h, job]], tests: [[button, what happens, what it tells you]], fault, wrong: { id: text }, good, band } ---------- */
USE.probe = (root, d, done) => {
  const ran = new Set();
  let on = null;
  let fixed = false;
  const fb = feedback();
  const pic = h('div', { class: 'stage case-pic' });
  const about = h('p', { class: 'mark', role: 'status' }, 'Tap a part to see its job.');
  const log = h('ul', { class: 'testlog', 'aria-live': 'polite' });
  const draw = () => {
    pic.innerHTML = `<svg viewBox="0 0 640 400" role="group" aria-label="The open computer case"><rect class="box" x="8" y="8" width="624" height="384" rx="22"/><path class="wire" d="M430 96H390M430 254H372V200"/>${fixed ? '<ellipse class="rb" cx="524" cy="252" rx="106" ry="28"/>' : ''}</svg>`;
    for (const [id, name, x, y, w, hh, job] of d.parts) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10"/>${name.split('|').map((t, i, L) => `<text x="${x + w / 2}" y="${(id === 'board' ? y + hh - 22 : y + hh / 2 + 8 - (L.length - 1) * 13) + i * 26}" text-anchor="middle">${t}</text>`).join(' ')}`;
      g.setAttribute('class', `pt pt-${id}${on === id ? ' on' : ''}`);
      g.setAttribute('role', 'button');
      g.setAttribute('tabindex', '0');
      g.setAttribute('aria-label', name.replace('|', ' '));
      const f = () => { on = id; about.innerHTML = rich(`**${name.replace('|', ' ')}.** ${job}`); draw(); };
      g.addEventListener('click', f);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } });
      pic.firstChild.append(g);
    }
    if (fixed) pic.firstChild.append(pic.querySelector('.rb'));
  };
  const tests = h('p', { class: 'row' }, ...d.tests.map(([t, out, tells], i) => btn(t, (e) => {
    e.currentTarget.classList.add('paired');
    if (ran.has(i)) return;
    ran.add(i);
    log.append(h('li', { html: rich(`**${t}.** ${out} ${tells}`) }));
  }, 'chip')));
  const accuse = btn('This is the part at fault', () => {
    if (fixed) return fb.good(d.good);
    if (ran.size < 3) return fb.hmm('Run at least three tests first. A guess is not a diagnosis.');
    if (!on) return fb.hmm('Tap a part in the picture first.');
    if (on !== d.fault) return fb.hmm(d.wrong[on]);
    fixed = true;
    draw();
    fb.good(d.good);
    done();
  }, 'go');
  draw();
  root.append(pic, about, h('p', {}, h('b', {}, 'Run some tests')), tests, log, h('p', { class: 'row' }, accuse), fb);
};

/* ---------- Choose a set of parts or rules, then see what happens. d: { rows: [{ n, o: [[name, cost], ..] }], events: [[time, test(choice), good, bad]], good, budget?, run?, again? } ---------- */
USE.kit = (root, d, done, id) => {
  // Every second row is shown in reverse, so that the working choice has no usual place. Each row starts on the choice shown first.
  const pickd = d.rows.map((r, i) => (i % 2 ? r.o.length - 1 : 0));
  const inRow = (r, i) => (i % 2 ? r.o.map((o, k) => [o, k]).reverse() : r.o.map((o, k) => [o, k]));
  const fb = feedback();
  const cost = h('p', { class: 'mark', role: 'status', hidden: !d.budget });
  const out = h('ol', { class: 'nightlog', role: 'status' });
  const total = () => d.rows.reduce((s, r, i) => s + r.o[pickd[i]][1], 0);
  // The budget is in dollars, unless d.unit names something else, such as "seconds".
  const much = (n) => (d.unit ? `${n} ${d.unit}` : `$${n}`);
  const say = () => { if (d.budget) cost.textContent = `${d.unit ? 'Total' : 'Cost'}: ${d.unit ? total() : much(total())} of ${much(d.budget)}`; };
  const form = h('div', { class: 'kit' }, ...d.rows.map((r, i) => h('label', { for: `k-${id}-${i}` }, h('b', {}, r.n), h('select', { id: `k-${id}-${i}`, onchange: (e) => { pickd[i] = +e.target.value; say(); fb.clear(); } }, ...inRow(r, i).map(([o, k]) => h('option', { value: k }, d.budget ? `${o[0]}, ${much(o[1])}` : o))))));
  const go = () => {
    out.replaceChildren();
    if (d.budget && total() > d.budget) return fb.hmm(`That is ${much(total() - d.budget)} over. ${d.over || 'Which part is better than the job needs?'}`);
    const R = d.events.map(([t, f, a, b]) => [t, f(pickd), a, typeof b === 'function' ? b(pickd) : b]);
    out.append(...R.map(([t, ok, a, b]) => h('li', { class: ok ? 'ok' : 'bad' }, h('b', {}, t), h('span', {}, `${ok ? 'Fine.' : 'Problem.'} ${ok ? a : b}`))));
    const bad = R.filter((x) => !x[1]).length;
    if (bad) return fb.hmm(`${bad} ${bad === 1 ? 'thing' : 'things'} went wrong. ${d.again || 'Read what happened, change one part, and drive the night again.'}`);
    fb.good(d.good);
    done();
  };
  say();
  root.append(form, cost, h('p', { class: 'row' }, btn(d.run || 'Drive through the night', go, 'go')), out, fb);
};

/* ---------- Live decisions, one after another, each with a consequence.
   d: { meter, start, pass, events: [{ at, t, o: [[choice, what happens, change to the meter], ..] }], good, again } ---------- */
USE.shift = (root, d, done) => {
  let i = 0;
  let m = d.start;
  const fb = feedback();
  const log = h('ol', { class: 'nightlog' });
  const now = h('div', { class: 'turn', role: 'status' });
  const bar = h('div', { class: 'meter' });
  const draw = () => {
    bar.replaceChildren(h('b', {}, `${d.meter}: ${m} out of 10`), h('div', { 'aria-hidden': 'true' }, h('i', { style: `width:${m * 10}%` })));
    const e = d.events[i];
    if (e) {
      now.replaceChildren(h('p', { class: 'ask', html: rich(`**${e.at}.** ${e.t}`) }), h('div', { class: 'turns' }, ...shuffle(e.o).map((o) => btn(o[0], () => choose(e, o), 'chip'))));
      return;
    }
    now.replaceChildren(btn('Play it again', () => { i = 0; m = d.start; log.replaceChildren(); fb.clear(); draw(); }, 'quiet'));
    if (m >= d.pass) { fb.good(d.good); done(); } else fb.hmm(d.again);
  };
  const choose = (e, [t, then, by]) => {
    m = Math.max(0, Math.min(10, m + by));
    log.append(h('li', { class: by > 0 ? 'ok' : 'bad' }, h('b', {}, e.at), h('span', { html: rich(`**${t}.** ${then}`) })));
    i++;
    draw();
    now.querySelector('button').focus({ preventScroll: true });
  };
  draw();
  root.append(bar, now, log, fb);
};

/* ---------- H2: question a ranking. d: { heads, rows: [[name, age, asked, score, needed]], called, ask: [..tasks], end } ---------- */
USE.rank = (root, d, done, id) => {
  let step = 0;
  let by = 3;
  const sel = new Set();
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const table = h('div', { class: 'scroll' });
  const form = h('div', {});
  const top = new Set(d.rows.slice().sort((a, b) => b[3] - a[3]).slice(0, d.called).map((r) => r[0]));
  const missed = d.rows.filter((r) => r[4] && !top.has(r[0])).map((r) => r[0]);
  const draw = () => {
    const R = d.rows.slice().sort((a, b) => b[by] - a[by]);
    const col = (k, t) => h('th', { scope: 'col', 'aria-sort': by === k ? 'descending' : 'none' }, h('button', { type: 'button', class: 'sorter', onclick: () => { by = k; draw(); } }, t + (by === k ? ' ▼' : '')));
    table.replaceChildren(h('table', { class: 'plain rank' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Resident'), col(1, 'Age'), col(2, 'Asked before'), col(3, 'Score'), h('th', { scope: 'col' }, 'Called first'), col(4, 'Needed help'))), h('tbody', {}, ...R.map((r) => h('tr', { class: sel.has(r[0]) ? 'sel' : '' }, h('td', {}, step === 0 ? h('label', {}, h('input', { type: 'checkbox', checked: sel.has(r[0]), onchange: () => { sel[sel.has(r[0]) ? 'delete' : 'add'](r[0]); draw(); } }), ' ' + r[0]) : r[0]), h('td', {}, r[1]), h('td', {}, r[2]), h('td', {}, r[3].toFixed(2)), h('td', {}, top.has(r[0]) ? 'Yes' : 'No'), h('td', {}, r[4] ? 'Yes' : 'No'))))));
  };
  const show = () => {
    ask.innerHTML = rich(step < 3 ? `**Question ${step + 1} of 3.** ${d.ask[step].q}` : `**The evidence is clear.** ${d.end}`);
    form.replaceChildren();
    if (step === 0) form.append(h('p', { class: 'row' }, btn('Check my selection', () => {
      if ([...sel].sort().join() !== missed.sort().join()) return fb.hmm(d.ask[0].hint);
      next();
    }, 'go')));
    if (step === 1) form.append(h('div', { class: 'choices' }, ...shuffle(d.ask[1].o.map((t, i) => [t, i])).map(([t, i]) => btn(t, () => (i ? fb.hmm(d.ask[1].hint[i - 1]) : next()), 'choice'))));
    if (step === 2) {
      const I = d.ask[2].f.map(([l], i) => h('input', { type: 'text', inputmode: 'numeric', id: `r-${id}-${i}`, autocomplete: 'off' }));
      form.append(h('div', { class: 'kit' }, ...d.ask[2].f.map(([l], i) => h('label', { for: I[i].id }, h('b', {}, l), I[i]))), h('p', { class: 'row' }, btn('Check', () => (d.ask[2].f.every(([, a], i) => I[i].value.trim().replace('%', '') === String(a)) ? next() : fb.hmm(d.ask[2].hint)), 'go')));
    }
  };
  const next = () => { fb.good(d.ask[step].why); step++; if (step === 3) done(); draw(); show(); };
  draw();
  show();
  root.append(ask, table, form, fb);
};

// A picture turned into squares, like a mural painted from a grid. The learner chooses how many squares and how many colours.
// d: { goals: [{ q, test({ w, n }), why, hint, do: [w, n] }], end }. One wall is w squares wide, and n colours are used.
const PAINTS = ['#f3e3bd', '#4a2f22', '#8fc9e0', '#4f8a4a', '#c9985f', '#cf4632', '#f3bd3b', '#ffffff', '#8a5a36', '#2c5b3a', '#b77a52', '#c5e6f0', '#1f7f7a', '#8d8d86', '#e58538', '#17181c'];
USE.mural = (root, d, done, id) => {
  const S = { w: 16, n: 2 };
  const src = h('canvas', { width: 640, height: 400 });
  const g = src.getContext('2d');
  const fill = (c, ...p) => { g.fillStyle = c; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
  const disc = (c, x, y, r, s = 1) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, r, r * s, 0, 0, 7); g.fill(); };
  // The village: sky, sun, trees, a house on stilts, a path, a bicycle in the shade, a child and a hen.
  fill(PAINTS[2], 0, 0, 640, 0, 640, 270, 0, 270);
  fill(PAINTS[11], 0, 170, 640, 140, 640, 270, 0, 270);
  disc(PAINTS[6], 560, 70, 38);
  for (const [x, y, r] of [[40, 235, 62], [130, 245, 48], [590, 240, 60], [510, 250, 44]]) { disc(PAINTS[9], x, y, r, 0.8); disc(PAINTS[3], x - 8, y - 10, r * 0.78, 0.75); }
  fill(PAINTS[4], 0, 262, 640, 262, 640, 400, 0, 400);
  fill(PAINTS[0], 250, 400, 420, 400, 366, 300, 318, 300);
  fill(PAINTS[8], 96, 290, 112, 290, 128, 60, 118, 60);
  g.lineCap = 'round';
  g.lineWidth = 17;
  [[34, 46], [26, 92], [70, 4], [128, -8], [186, 10], [222, 52], [216, 104]].forEach(([x, y], i) => { g.strokeStyle = PAINTS[i % 2 ? 9 : 3]; g.beginPath(); g.moveTo(122, 60); g.quadraticCurveTo((x + 122) / 2, Math.min(y, 60) - 14, x, y + 14); g.stroke(); });
  g.lineCap = 'butt';
  disc(PAINTS[14], 116, 72, 8); disc(PAINTS[14], 132, 74, 8);
  fill(PAINTS[1], 226, 262, 500, 262, 500, 306, 226, 306);
  fill(PAINTS[8], 220, 170, 506, 170, 506, 264, 220, 264);
  for (let x = 240; x < 500; x += 22) { g.fillStyle = PAINTS[1]; g.fillRect(x, 172, 2, 90); }
  fill(PAINTS[1], 190, 178, 536, 178, 470, 88, 256, 88);
  fill(PAINTS[4], 214, 168, 512, 168, 460, 98, 266, 98);
  fill(PAINTS[12], 256, 196, 312, 196, 312, 238, 256, 238);
  fill(PAINTS[12], 424, 196, 480, 196, 480, 238, 424, 238);
  fill(PAINTS[1], 340, 190, 396, 190, 396, 264, 340, 264);
  disc(PAINTS[10], 368, 212, 10); fill(PAINTS[5], 354, 224, 382, 224, 388, 262, 348, 262);
  for (const x of [236, 326, 404, 488]) { g.fillStyle = PAINTS[8]; g.fillRect(x, 262, 9, 52); }
  g.strokeStyle = PAINTS[13]; g.lineWidth = 5; for (const x of [262, 302]) { g.beginPath(); g.arc(x, 294, 14, 0, 7); g.stroke(); }
  disc(PAINTS[10], 462, 306, 14); disc(PAINTS[15], 462, 299, 13, 0.6); fill(PAINTS[6], 444, 322, 480, 322, 486, 362, 438, 362); g.fillStyle = PAINTS[10]; g.fillRect(448, 362, 9, 22); g.fillRect(467, 362, 9, 22);
  disc(PAINTS[7], 190, 346, 25, 0.72); disc(PAINTS[7], 214, 326, 11); fill(PAINTS[6], 223, 324, 236, 329, 223, 333); disc(PAINTS[5], 212, 314, 6);
  const RGB = PAINTS.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
  const c = h('canvas', { width: 640, height: 400, role: 'img', 'aria-label': 'A village house on stilts with a coconut tree, a child and a white hen, made of squares' });
  const q = c.getContext('2d');
  const tins = h('p', { class: 'tins', 'aria-hidden': 'true' });
  const o = h('p', { class: 'mark', role: 'status' });
  const draw = () => {
    const H = S.w * 5 / 8;
    const s = h('canvas', { width: S.w, height: H });
    const k = s.getContext('2d', { willReadFrequently: true });
    k.imageSmoothingQuality = 'high';
    k.drawImage(src, 0, 0, S.w, H);
    const im = k.getImageData(0, 0, S.w, H);
    for (let i = 0; i < im.data.length; i += 4) {
      let best = 0;
      let near = 1e9;
      for (let j = 0; j < S.n; j++) { const e = (RGB[j][0] - im.data[i]) ** 2 + (RGB[j][1] - im.data[i + 1]) ** 2 + (RGB[j][2] - im.data[i + 2]) ** 2; if (e < near) { near = e; best = j; } }
      im.data.set(RGB[best], i);
    }
    k.putImageData(im, 0, 0);
    q.imageSmoothingEnabled = false;
    q.drawImage(s, 0, 0, 640, 400);
    const N = S.w * H;
    const bits = Math.log2(S.n);
    tins.replaceChildren(...PAINTS.slice(0, S.n).map((x) => h('i', { style: `background:${x}` })));
    o.textContent = `${S.w} × ${H} = ${N.toLocaleString('en')} squares, or ${(N / 600).toFixed(1)} days. ${S.n} colours need ${bits} ${bits === 1 ? 'bit' : 'bits'} for each square: ${(N * bits).toLocaleString('en')} bits.`;
  };
  const pick = (k, label, L, say) => h('label', { for: `mu-${id}-${k}` }, h('b', {}, label), h('select', { id: `mu-${id}-${k}`, onchange: (e) => { S[k] = +e.target.value; draw(); } }, ...L.map((x) => h('option', { value: x, selected: x === S[k] }, say(x)))));
  const t = tasks(root, d.goals.map((x) => ({ ...x, ok: () => x.test(S) })), done, d.end);
  draw();
  root.append(t.ask, h('div', { class: 'stage pxl' }, c), tins, h('div', { class: 'kit' }, pick('w', 'Squares', [16, 32, 64, 96, 160], (x) => `${x} across, ${x * 5 / 8} down`), pick('n', 'Colours', [2, 4, 8, 16], (x) => `${x} colours`)), o, h('p', { class: 'row' }, btn('Check the wall', () => t.check(), 'go'), t.hint), t.fb);
};

// A satellite picture made of four measurements. The learner chooses which one drives each colour.
// d: { goals: [{ q, test({ r, g, b }), why, hint, do: [r, g, b] }], end }
const BANDS = ['Blue light', 'Red light', 'Near infrared', 'Short-wave infrared'];
USE.bands = (root, d, done, id) => {
  const W = 320;
  const H = 200;
  const S = { r: 1, g: 1, b: 0 };
  // How bright each thing is in the four bands, from 0 to 1.
  const LOOK = { sea: [0.12, 0.05, 0.02, 0.01], forest: [0.05, 0.05, 0.62, 0.22], burnt: [0.07, 0.09, 0.13, 0.42], cloud: [0.92, 0.92, 0.9, 0.88], smoke: [0.74, 0.55, 0.2, 0.05], fire: [0.1, 0.2, 0.3, 1] };
  const FIRES = [[92, 128], [118, 150], [146, 118]];
  const shore = (y) => 214 + 16 * Math.sin(y / 27) + 7 * Math.sin(y / 9);
  const soft = (x) => Math.max(0, Math.min(1, x));
  const grain = (x, y) => { const v = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453; return v - Math.floor(v); };
  const cells = Array.from({ length: W * H }, (_, i) => {
    const x = i % W;
    const y = Math.floor(i / W);
    let p = LOOK[x > shore(y) ? 'sea' : FIRES.some(([a, b]) => Math.hypot(x - a, (y - b) * 1.3) < 17 + 5 * grain(x >> 3, y >> 3)) ? 'burnt' : 'forest'].map((v) => v * (0.85 + 0.3 * grain(x, y)));
    if (FIRES.some(([a, b]) => Math.hypot(x - a, y - b) < 4)) p = LOOK.fire.slice();
    const over = (k, a) => { p = p.map((v, j) => (k === 'smoke' ? v + (LOOK.smoke[j] - v * 0.4) * a * (j < 2 ? 1 : 0.25) : v + (LOOK.cloud[j] - v) * a)); };
    // Smoke spreads from each fire, blown to the upper right.
    let s = 0;
    for (const [a, b] of FIRES) { const u = ((x - a) * 0.86 - (y - b) * 0.5) / 190; const v = (x - a) * 0.5 + (y - b) * 0.86; if (u > 0) s = Math.max(s, soft(1.1 - u) * Math.exp(-((v / (4 + 46 * u)) ** 2))); }
    over('smoke', 0.9 * s);
    let c = 0;
    for (const [a, b, r] of [[42, 34, 26], [70, 26, 20], [60, 44, 19], [262, 162, 24], [286, 150, 20], [292, 170, 17]]) c = Math.max(c, soft(1.5 - 1.5 * Math.hypot(x - a, (y - b) * 1.25) / r));
    over('cloud', c);
    return p.map(soft);
  });
  const c = h('canvas', { width: W, height: H, role: 'img', 'aria-label': 'A satellite picture of a coast, with forest, sea, white cloud and long trails of smoke' });
  const q = c.getContext('2d');
  const draw = () => { const im = q.createImageData(W, H); cells.forEach((p, i) => im.data.set([255 * p[S.r] ** 0.7, 255 * p[S.g] ** 0.7, 255 * p[S.b] ** 0.7, 255], i * 4)); q.putImageData(im, 0, 0); };
  const pick = (k, label) => h('label', { for: `bd-${id}-${k}` }, h('b', {}, label), h('select', { id: `bd-${id}-${k}`, onchange: (e) => { S[k] = +e.target.value; draw(); } }, ...BANDS.map((x, i) => h('option', { value: i, selected: i === S[k] }, x))));
  const t = tasks(root, d.goals.map((g) => ({ ...g, ok: () => g.test(S) })), done, d.end);
  draw();
  root.append(t.ask, h('div', { class: 'stage pxl' }, c), h('div', { class: 'kit' }, pick('r', 'Show as red'), pick('g', 'Show as green'), pick('b', 'Show as blue')), h('p', { class: 'small' }, 'This picture is a model, drawn by the page. It is not a real satellite image.'), h('p', { class: 'row' }, btn('Check the picture', () => t.check(), 'go'), t.hint), t.fb);
};
