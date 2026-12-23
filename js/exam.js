// The practical paper for the level subsites. <level>/paper.js holds PRACTICAL: { mins, about, extra, tasks: [{ title, intro, parts: [part] }] }.
// A part: { id, use, title, intro, todo: [text], d, marks: [[what is checked, marks, test]], answer }. Nothing is marked until the learner finishes.
// Each tool has ui(root, part, work, save), and facts(part, work), which gives the value that every test receives.
const EXAM = {
  // Spreadsheet. A test receives T(changes, cell): the value of a cell after some other cells change, and the cells themselves.
  sheet: {
    begin: (x) => ({ cells: { ...x.d.cells } }),
    ui: (root, x, work, save) => root.append(sheetUI(work.cells, { cols: x.d.cols, rows: x.d.rows, copy: x.d.copy, start: x.d.start, id: 'xs-' + x.id, head: (c, n) => x.d.heads.includes(c) || x.d.heads.includes(String(n)) || x.d.heads.includes(c + n) }, save)),
    facts: (x, work) => [(over, k) => { try { return calcAll({ ...work.cells, ...over })(k); } catch (e) { return NaN; } }, work.cells],
  },
  // Drawing with shapes. A test receives the shapes, back to front.
  vector: {
    begin: () => ({ L: [], n: 0 }),
    ui: (root, x, work, save) => USE.vector(root, { ...x.d, goals: [], work, save }, () => {}),
    facts: (x, work) => [work.L],
  },
  // A document with paragraphs. A test receives the paragraphs, with the header and the page number.
  doc: {
    begin: () => ({}),
    ui: (root, x, work, save) => USE.doc(root, { ...x.d, goals: [], work, save }, () => {}),
    facts: (x, work) => [Object.assign((work.paras || x.d.paras.map((p) => ({ left: 0, first: 0, tab: 0, brk: '', cols: 1, wide: false, ...p }))).slice(), { head: work.head || '', num: work.num || 0 })],
  },
  // Brightness and contrast. A test receives the measurements of the photo.
  tone: {
    begin: () => ({ b: 0, c: 0 }),
    ui: (root, x, work, save) => USE.tone(root, { goals: [], work, save }, () => {}),
    facts: (x, work) => [work],
  },
  // Blocks. A test receives T(plan, parts): a rehearsal of the program, and the program itself.
  blocks: {
    begin: () => ({ code: null }),
    ui: (root, x, work, save) => USE.blocks(root, { ...x.d, id: x.id, goals: [], work, save }, () => {}, 'exam'),
    facts: (x, work) => {
      const P = cloneBlocks(work.code || { ...Object.fromEntries(Object.keys(x.d.sprites || { board: {} }).map((n) => [n, []])), ...x.d.start });
      return [(plan = {}, parts = {}) => { const M = rehearse({ ...x.d, ...parts }, parts.scripts ? { ...P, ...parts.scripts } : P, plan); if (M.error) throw new Error(M.error); return M; }, P];
    },
  },
  // Python. Each test is an expression, as in g3/practical.js. d.helpers: Python that the tests need. d.files: text files that the program can read.
  python: {
    begin: (x) => { delete store.s.code['prac-' + x.id]; return {}; },
    ui: (root, x) => codeLab(root, { exam: true, solution: '', task: '', ...x.d }, () => {}, 'prac-' + x.id),
  },
  // A web page. A test receives the parsed page, its source in small letters, and colour(selector): what the browser really shows, on a page where text is black.
  web: {
    begin: () => ({ src: '' }),
    ui: (root, x, work, save) => USE.web(root, { ...x.d, goals: [], work, save }, () => {}, 'exam'),
    facts: async (x, work) => {
      const t = work.src || x.d.start;
      return [new DOMParser().parseFromString(t, 'text/html'), t.toLowerCase().replace(/\s+/g, ' '), await shownColours(t)];
    },
  },
  // The options are shuffled for each sitting, so that the answer has no usual place.
  // Choices and short answers. d.fields: [{ q, opts or unit, a, why }]. Each field carries its own marks.
  fields: {
    begin: () => ({ v: {} }),
    ui: (root, x, work, save) => root.append(h('ol', { class: 'fields' }, ...x.d.fields.map((f, i) => {
      const id = `xf-${x.id}-${i}`;
      const set = (e) => { work.v[i] = e.target.value; save(); };
      const box = f.opts ? h('select', { id, onchange: set }, h('option', { value: '' }, 'Choose'), ...mixed(f.opts, store.s.prac.seed, id).map((o) => h('option', { value: o, selected: work.v[i] === o }, o))) : h('input', { id, type: 'text', autocomplete: 'off', autocapitalize: 'off', value: work.v[i] || '', oninput: set });
      return h('li', {}, h('label', { for: id, html: rich(f.q) + ` <span class="pts">[${f.m}]</span>` }), h('span', { class: 'row' }, box, f.unit || ''));
    }))),
    facts: (x, work) => [work.v],
  },
};
const examMarks = (x) => (x.use === 'fields' ? x.d.fields.map((f, i) => [f.short, f.m, (v) => [].concat(f.a).some((a) => norm(a) === norm(v[i] || ''))]) : x.marks);
const examParts = () => PRACTICAL.tasks.flatMap((t) => t.parts);
const examTotal = (parts) => parts.reduce((n, x) => n + examMarks(x).reduce((a, m) => a + m[1], 0), 0);
const styleMarks = () => (PRACTICAL.style || []).length;
// Runs a Python part with its tests. Returns null if Python could not load.
async function examPython(x, note) {
  const r = await PY.run(store.s.code['prac-' + x.id] || x.d.starter, (x.d.helpers || '') + pracCheck(x), () => {}, x.d);
  if (r.fail) return null;
  const bits = /^R[01]+$/.test(r.msg || '') ? r.msg.slice(1) : '';
  if (r.loop) note[x.id] = 'The program did not finish in time, so it could not be marked. Look for a loop that never ends.';
  else if (r.err) note[x.id] = `The program stopped with an error, so it could not be marked: \`${r.err.replace(/</g, '&lt;')}\``;
  return x.marks.map((m, i) => [m[0], m[1], bits[i] === '1']);
}
// Draws the page out of sight, and gives back a function that reads the colour of the text in an element as [red, green, blue], or null if there is none.
// The frame has no allow-scripts, so nothing that the learner wrote can run.
async function shownColours(html) {
  const f = h('iframe', { sandbox: 'allow-same-origin', 'aria-hidden': 'true', tabindex: '-1', title: 'Marking', style: 'position:absolute;left:-9999px;width:800px;height:600px' });
  const ready = new Promise((ok) => { f.addEventListener('load', ok); setTimeout(ok, 5000); });
  f.srcdoc = `<!DOCTYPE html><style>html{color:#000;color-scheme:light}</style>${html}`;
  document.body.append(f);
  await ready;
  const seen = {};
  const doc = f.contentDocument;
  const pen = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  for (const el of doc ? doc.querySelectorAll('h1') : []) {
    pen.clearRect(0, 0, 1, 1);
    pen.fillStyle = f.contentWindow.getComputedStyle(el).color;
    pen.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = pen.getImageData(0, 0, 1, 1).data;
    seen.h1 ||= a ? [r, g, b] : null;
  }
  f.remove();
  return (tag) => seen[tag] || null;
}
async function examMark(x, work) {
  const facts = await EXAM[x.use].facts(x, work);
  return examMarks(x).map(([t, n, test]) => { let ok = false; try { ok = test(...facts) === true; } catch (e) { /* the work stops with an error, so it does not earn this mark */ } return [t, n, ok]; });
}

classicPages.practical = () => {
  clearInterval(paperClock);
  if (store.s.prac && store.s.prac.v !== PRACTICAL.v) store.s.prac = null; // the tasks have changed since
  const P = store.s.prac;
  if (P && !P.seed) { P.seed = newSeed(); store.save(); }
  const all = examParts();
  const total = examTotal(all) + styleMarks();
  if (!P) {
    const timed = h('input', { type: 'checkbox', id: 'timed', checked: true });
    return [band('', h('h1', {}, 'Practical paper'), para(`${PRACTICAL.about} ${total} marks in ${PRACTICAL.mins} minutes.`), para('You can try your work as often as you like, but nobody tells you whether it is right until you finish. Then it is marked for you.'),
      h('ul', { class: 'pts-list' }, ...PRACTICAL.tasks.map((t) => h('li', {}, `${t.title}: ${examTotal(t.parts)} marks`)), PRACTICAL.style ? h('li', {}, `Coding style: ${styleMarks()} marks, which you give yourself at the end`) : ''),
      para(PRACTICAL.extra, 'small'), h('p', { class: 'row' }, timed, h('label', { for: 'timed' }, 'Use a timer')), h('p', { class: 'row' }, btn('Start the practical', () => {
        store.s.prac = { v: PRACTICAL.v, mins: timed.checked ? PRACTICAL.mins : 0, start: Date.now(), seed: newSeed(), end: 0, work: Object.fromEntries(all.map((x) => [x.id, EXAM[x.use].begin(x)])), res: null };
        store.save();
        route();
      }, 'go'), h('a', { class: 'chip', href: '#paper' }, 'Written papers')))];
  }
  if (P.end) {
    const sum = (r) => r.reduce((n, m) => n + (m[2] ? m[1] : 0), 0);
    const m = Math.max(1, Math.round((P.end - P.start) / 60000));
    const again = btn('Clear and start again', () => {
      if (!again.sure) { again.sure = true; again.textContent = 'This clears your work. Press again'; return; }
      store.s.prac = null;
      store.save();
      route();
    }, 'chip');
    const mark = h('p', { class: 'mark', role: 'status' });
    P.style ||= [];
    const show = () => { mark.textContent = `${all.reduce((n, x) => n + sum(P.res[x.id]), 0) + P.style.length} out of ${total} marks. You took ${m} ${m === 1 ? 'minute' : 'minutes'}.`; };
    show();
    return [band('', h('h1', {}, 'Practical paper: your result'), mark,
      PRACTICAL.style ? h('section', { class: 'lab-box' }, h('h2', {}, 'Coding style'), para('Read your own programs again. Tick what is true for all of them.'), h('div', { class: 'scheme' }, ...PRACTICAL.style.map((t, k) => h('label', {}, h('input', { type: 'checkbox', checked: P.style.includes(k), onchange: (e) => { P.style = P.style.filter((n) => n !== k).concat(e.target.checked ? [k] : []); store.save(); show(); } }), h('span', { html: rich(t) }))))) : '',
      ...all.map((x) => h('section', { class: 'lab-box' }, h('h2', {}, `${x.title}: ${sum(P.res[x.id])} of ${examTotal([x])}`), P.note && P.note[x.id] ? para(P.note[x.id], 'keypt') : '',
        h('table', { class: 'plain' }, h('tbody', {}, ...P.res[x.id].map((r) => h('tr', {}, h('td', { html: rich(r[0]) }), h('td', { class: r[2] ? '' : 'low' }, `${r[2] ? r[1] : 0} of ${r[1]}`))))),
        h('details', {}, h('summary', {}, 'Show one correct answer'), x.use === 'python' || x.use === 'web' ? h('pre', { class: 'answer', html: x.use === 'python' ? codeLines(x.answer, true) : x.answer.replace(/&/g, '&amp;').replace(/</g, '&lt;') }) : x.use === 'blocks' ? h('div', {}, ...Object.entries(x.answer).flatMap(([n, S]) => [h('h3', {}, n), ...S.map((s) => blockView(s))])) : h('ul', { class: 'pts-list' }, ...(x.answer || x.d.fields.map((f) => `**${f.short}:** ${[].concat(f.a)[0]}${f.unit ? ' ' + f.unit : ''}. ${f.why}`)).map((a) => h('li', { html: rich(a) })))))),
      h('p', { class: 'row' }, again, btn('Print', () => window.print(), 'quiet'), h('a', { class: 'chip', href: '#paper' }, 'Written papers')))];
  }
  const [clock, over, start] = paperTimer(P);
  const fb = feedback();
  const finish = btn('Finish and mark', async () => {
    if (!finish.sure) { finish.sure = true; finish.textContent = 'Finish now? Press again to mark'; return; }
    finish.disabled = true;
    const end = Date.now();
    const res = {};
    const note = {};
    for (const x of all) {
      if (x.use === 'python') fb.hmm(`Marking "${x.title}". The first time needs a download, so this can take a minute.`);
      res[x.id] = x.use === 'python' ? await examPython(x, note) : await examMark(x, P.work[x.id]);
      if (!res[x.id]) { finish.disabled = false; return fb.hmm('Python did not load, so nothing was marked. Your work is saved. Check your connection and press the button again.'); }
    }
    Object.assign(P, { res, note, end });
    store.save();
    if (location.hash === '#practical') route();
  }, 'go');
  start();
  return [band('', h('h1', {}, 'Practical paper'), h('p', { class: 'timer' }, clock, ` ${total} marks`), over,
    ...PRACTICAL.tasks.flatMap((t) => [h('h2', { class: 'gap' }, `${t.title} [${examTotal(t.parts)}]`), para(t.intro), ...t.parts.map((x) => {
      const box = h('div', { class: 'act' });
      EXAM[x.use].ui(box, x, P.work[x.id], () => store.save());
      return h('section', { class: 'lab-box' }, h('h3', {}, `${x.title} [${examTotal([x])}]`), x.intro ? para(x.intro) : '', x.todo ? h('ol', { class: 'pts-list' }, ...x.todo.map((q) => h('li', { html: rich(q) }))) : '',
        ...Object.entries(x.d.files || {}).map(([n, t]) => h('details', {}, h('summary', {}, `Open ${n}`), h('pre', { class: 'answer' }, t))), box);
    })]), h('p', { class: 'row' }, finish), fb)];
};
