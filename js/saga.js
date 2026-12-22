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

// Three ways to draw a whole story: a chain of swaps, a night, and a descent.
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
    const pic = sagaPic(SAGA.episodes[0].id, SAGA.episodes[0].alt, 'sg-cover');
    return [
      h('section', { class: 'sg-hero' + (pic ? ' has-pic' : '') }, h('div', {}, h('h1', {}, SAGA.title), ...SAGA.lead.map((t) => para(t)), h('p', { class: 'row' }, h('a', { class: 'go', href: '#ep-' + e.id }, epDone(e) ? 'Continue' : SAGA.start))), pic || h('div', { class: 'sg-mark', html: SAGA.mark, 'aria-hidden': 'true' })),
      band('sg-plan', h('h2', {}, SAGA.planTitle), para(SAGA.planText), PLOTS[SAGA.shape]()),
      band('sg-how', h('h2', {}, SAGA.howTitle), h('ol', { class: 'sg-steps' }, ...SAGA.how.map(([a, b]) => h('li', {}, h('b', {}, a), h('span', { html: rich(b) }))))),
      SAGA.note ? band('', para(SAGA.note, 'small')) : null,
    ].filter(Boolean);
  },
  book() {
    const E = SAGA.episodes.filter((e) => store.s.notes['ep-' + e.id]);
    return [band('', h('h1', {}, SAGA.book.title), para(SAGA.book.text),
      E.length ? h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...SAGA.book.heads.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...E.map((e) => h('tr', {}, ...[...e.book, store.s.notes['ep-' + e.id]].map((c, i) => h('td', { 'data-l': SAGA.book.heads[i] }, c)))))) : para(SAGA.book.empty),
      h('p', { class: 'row' }, h('a', { class: 'go', href: '#story' }, 'Back to the story')))];
  },
};

function episodePage(e) {
  const i = SAGA.plan.findIndex((p) => p[0] === e.id);
  const next = SAGA.plan[i + 1];
  const nav = h('nav', { class: 'steps', 'aria-label': 'Parts of this episode' });
  const draw = () => nav.replaceChildren(...e.scenes.map((s, k) => h('a', { href: '#ep-' + e.id, class: store.s.done[`ep-${e.id}:${k}`] ? 'ok' : '', onclick: (ev) => { ev.preventDefault(); document.getElementById('sc-' + k).scrollIntoView(); } }, s.n)));
  const finish = h('section', { class: 'band sg-end' });
  const close = () => {
    if (epDone(e) < e.scenes.length) return finish.replaceChildren(h('div', { class: 'wrap' }, para(`Finish every part to see how this episode ends. ${epDone(e)} of ${e.scenes.length} are done.`)));
    return finish.replaceChildren(h('div', { class: 'wrap' }, ...(SAGA.shape === 'chain' ? [h('div', { class: 'swap' }, h('span', {}, e.swap[0]), h('i', { 'aria-hidden': 'true' }, '→'), h('span', {}, e.swap[1]))] : []), h('h2', {}, e.end.h), ...e.end.p.map((t) => para(t)), next && !epById(next[0]) ? para(`**Next:** ${next[1]}, ${next[2].replace(/^./, (c) => c.toLowerCase())}. This episode is being written.`) : null, h('p', { class: 'row' }, h('a', { class: 'go', href: '#topic-' + e.id }, 'Study the topic in Classic'), h('a', { class: 'chip', href: '#book' }, SAGA.book.title), h('a', { class: 'chip', href: '#story' }, 'All episodes'))));
  };
  const mark = (k) => () => { store.s.done[`ep-${e.id}:${k}`] = 1; store.save(); draw(); close(); };
  draw();
  close();
  const scene = (s, k) => {
    const act = h('div', { class: 'act' });
    if (s.use === 'heart') W.heart(act, s.d, mark(k), 'ep-' + e.id);
    else if (s.use === 'lab') codeLab(act, s.d, mark(k), 'ep-' + e.id);
    else USE[s.use](act, s.d, mark(k), `ep-${e.id}-${k}`);
    return h('section', { class: 'band sg-scene' + (s.use === 'heart' ? ' sg-heart' : ''), id: 'sc-' + k, 'data-scene': s.use }, h('div', { class: 'wrap' }, h('h2', {}, s.h), ...s.p.map((t) => para(t)), s.sheet ? h('dl', { class: 'dossier' }, ...s.sheet.flatMap(([a, b]) => [h('dt', {}, a), h('dd', { html: rich(b) })])) : null, act));
  };
  const pic = sagaPic(e.id, e.alt);
  return [h('header', { class: 'sg-head' + (pic ? ' has-pic' : '') }, h('div', {}, h('p', { class: 'crumb' }, h('a', { href: '#story' }, SAGA.title), ` / ${SAGA.plan[i][1]}`), h('h1', {}, e.title), ...e.lead.map((t) => para(t))), pic), nav, ...e.scenes.map(scene), finish];
}

/* ---------- Write a line for the swap book, the clue book or the case file. d: { label, ask, min, good, sample } ---------- */
USE.line = (root, d, done, id) => {
  const key = id.replace(/-\d+$/, '');
  const fb = feedback();
  const box = h('textarea', { id: 'ln-' + id, rows: 3, maxlength: 400 });
  box.value = store.s.notes[key] || '';
  const eg = h('p', { class: 'think', hidden: true }, d.sample);
  root.append(h('label', { for: box.id }, d.label), box, h('p', { class: 'row' }, btn('Keep this', () => {
    if (box.value.trim().split(/\s+/).length < d.min) return fb.hmm(d.short);
    store.s.notes[key] = box.value.trim();
    store.save();
    fb.good(d.good);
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
  const log = h('ul', { class: 'testlog', role: 'status' });
  const draw = () => {
    pic.innerHTML = `<svg viewBox="0 0 640 400" role="group" aria-label="The open computer case"><rect class="box" x="8" y="8" width="624" height="384" rx="22"/><path class="wire" d="M430 96H390M430 254H372V200"/>${fixed ? '<ellipse class="rb" cx="524" cy="252" rx="106" ry="28"/>' : ''}</svg>`;
    for (const [id, name, x, y, w, hh, job] of d.parts) {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="10"/>${name.split('|').map((t, i, L) => `<text x="${x + w / 2}" y="${(id === 'board' ? y + hh - 22 : y + hh / 2 + 8 - (L.length - 1) * 13) + i * 26}" text-anchor="middle">${t}</text>`).join('')}`;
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
  const pickd = d.rows.map(() => 0);
  const fb = feedback();
  const cost = h('p', { class: 'mark', role: 'status', hidden: !d.budget });
  const out = h('ol', { class: 'nightlog', role: 'status' });
  const total = () => d.rows.reduce((s, r, i) => s + r.o[pickd[i]][1], 0);
  // The budget is in dollars, unless d.unit names something else, such as "seconds".
  const much = (n) => (d.unit ? `${n} ${d.unit}` : `$${n}`);
  const say = () => { if (d.budget) cost.textContent = `${d.unit ? 'Total' : 'Cost'}: ${d.unit ? total() : much(total())} of ${much(d.budget)}`; };
  const form = h('div', { class: 'kit' }, ...d.rows.map((r, i) => h('label', { for: `k-${id}-${i}` }, h('b', {}, r.n), h('select', { id: `k-${id}-${i}`, onchange: (e) => { pickd[i] = +e.target.value; say(); fb.clear(); } }, ...r.o.map((o, k) => h('option', { value: k }, d.budget ? `${o[0]}, ${much(o[1])}` : o))))));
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
      now.replaceChildren(h('p', { class: 'ask', html: rich(`**${e.at}.** ${e.t}`) }), h('div', { class: 'turns' }, ...e.o.map((o) => btn(o[0], () => choose(e, o), 'chip'))));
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
