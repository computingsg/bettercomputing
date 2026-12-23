// The practical paper for the level subsites, and G3's full-length practical (FULL in g3/full.js). <level>/paper.js holds PRACTICAL: { mins, about, extra, tasks: [{ title, intro, parts: [part] }] }.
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
      const box = f.opts ? h('select', { id, onchange: set }, h('option', { value: '' }, 'Choose'), ...mixed(f.opts, work.seed, id).map((o) => h('option', { value: o, selected: work.v[i] === o }, o))) : h('input', { id, type: 'text', autocomplete: 'off', autocapitalize: 'off', value: work.v[i] || '', oninput: set });
      return h('li', {}, h('label', { for: id, html: rich(f.q) + ` <span class="pts">[${f.m}]</span>` }), h('span', { class: 'row' }, box, f.unit || ''));
    }))),
    facts: (x, work) => [work.v],
  },
};
const examMarks = (x) => (x.use === 'fields' ? x.d.fields.map((f, i) => [f.short, f.m, (v) => [].concat(f.a).some((a) => norm(a) === norm(v[i] || ''))]) : x.marks);
const examParts = (PR = PRACTICAL) => PR.tasks.flatMap((t) => t.parts);
const examTotal = (parts) => parts.reduce((n, x) => n + examMarks(x).reduce((a, m) => a + m[1], 0), 0);
const styleMarks = (PR = PRACTICAL) => (PR.style || []).length;
// Runs a Python part with its tests. Returns null if Python could not load.
async function examPython(x, note) {
  const r = await PY.run(store.s.code['prac-' + x.id] || x.d.starter, (x.d.helpers || '') + pracCheck(x), () => {}, { ...x.d, grade: true, ...(x.d.ask ? { said: [] } : {}) });
  if (r.fail) return null;
  const bits = /^R[01]+$/.test(r.msg || '') ? r.msg.slice(1) : '';
  if (r.loop) note[x.id] = 'The program did not finish in time, so it could not be marked. Look for a loop that never ends.';
  else if (r.err) note[x.id] = `The program stopped with an error, so some tests could not use it: \`${r.err.replace(/</g, '&lt;')}\`. Any parts that work were still marked.`;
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

// With PR.files, each part can be saved as a file, and a file made in another program can be opened for marking.
const examFile = (x) => x.d.file || (x.use === 'sheet' ? x.id + '.xlsx' : x.id + '.py');
const examHasFile = (x) => x.use === 'sheet' || x.use === 'python';
const examSave = (x, work) => (x.use === 'sheet' ? FILES.workbook(work ? work.cells : x.d.cells, x.d.wide) : work ? store.s.code['prac-' + x.id] || x.d.starter : x.d.starter);
async function examZip(PR, P) {
  const list = {};
  for (const x of examParts(PR)) {
    if (examHasFile(x)) { const f = examSave(x, P && P.work[x.id]); list[examFile(x)] = f instanceof Blob ? new Uint8Array(await f.arrayBuffer()) : f; }
    for (const [n, t] of Object.entries(x.d.files || {})) list[n] = t;
    if (P && x.use === 'fields') list[x.id + '.txt'] = x.d.fields.map((f, i) => `${f.short}: ${P.work[x.id].v[i] || ''}`).join('\n') + '\n';
  }
  return FILES.zip(list);
}
function examFiles(x, work, redraw) {
  const say = h('span', { class: 'small', role: 'status' });
  const sheet = x.use === 'sheet';
  return h('p', { class: 'row filerow' }, btn(`Save as ${examFile(x)}`, () => FILES.save(examFile(x), examSave(x, work)), 'chip'), FILES.ask(sheet ? 'Open my workbook' : 'Open my program', sheet ? '.xlsx' : '.py,.txt', async (f) => {
    try {
      if (f.size > FILES.LIMIT) throw new Error('too large');
      if (sheet) {
        const got = await FILES.openBook(await f.arrayBuffer());
        const kept = Object.fromEntries(Object.entries(got).filter(([k]) => x.d.cols.includes(k[0]) && +k.slice(1) <= x.d.rows));
        if (!Object.keys(kept).length) throw new Error('empty');
        for (const k of Object.keys(work.cells)) delete work.cells[k];
        Object.assign(work.cells, kept);
      } else {
        const t = (await f.text()).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
        if (/^\s*\{\s*"cells"/.test(t)) throw new Error('notebook');
        store.s.code['prac-' + x.id] = t;
      }
      store.save();
      redraw();
      say.textContent = `${f.name} is open. It replaced what was here.`;
    } catch (e) { say.textContent = sheet ? 'That file could not be read. Save it in Excel as a workbook (.xlsx), and open it again.' : 'That file could not be read. In JupyterLab, copy your code into a text file whose name ends in .py, and open that.'; }
  }), say);
}

// PR: the paper. slot: where the work is kept in store.s. page: its address.
const examPage = (PR, slot, page) => () => {
  clearInterval(paperClock);
  if (store.s[slot] && store.s[slot].v !== PR.v) store.s[slot] = null; // the tasks have changed since
  const P = store.s[slot];
  if (P && !P.seed) { P.seed = newSeed(); store.save(); }
  if (P && P.work) for (const w of Object.values(P.work)) w.seed = P.seed; // for the order of the options
  const all = examParts(PR);
  const total = examTotal(all) + styleMarks(PR);
  if (!P) {
    const timed = h('input', { type: 'checkbox', id: 'timed', checked: true });
    return [band('', h('h1', {}, PR.name || 'Practical paper'), para(`${PR.about} ${total} marks in ${PR.mins} minutes.`), para('You can try your work as often as you like, but nobody tells you whether it is right until you finish. Then it is marked for you.'),
      h('ul', { class: 'pts-list' }, ...PR.tasks.map((t) => h('li', {}, `${t.title}: ${examTotal(t.parts)} marks`)), PR.style ? h('li', {}, `Coding style: ${styleMarks(PR)} marks, which you give yourself at the end`) : ''),
      para(PR.extra, 'small'), PR.files ? h('p', { class: 'row' }, btn('Download the starting files (.zip)', async () => FILES.save(`${page}-start.zip`, await examZip(PR)), 'chip')) : '', h('p', { class: 'row' }, timed, h('label', { for: 'timed' }, 'Use a timer')), h('p', { class: 'row' }, btn('Start the practical', () => {
        store.s[slot] = { v: PR.v, mins: timed.checked ? PR.mins : 0, start: Date.now(), seed: newSeed(), end: 0, work: Object.fromEntries(all.map((x) => [x.id, EXAM[x.use].begin(x)])), res: null };
        store.save();
        route();
      }, 'go'), h('a', { class: 'chip', href: '#paper' }, 'Written papers')))];
  }
  if (P.end) {
    const sum = (r) => r.reduce((n, m) => n + (m[2] ? m[1] : 0), 0);
    const m = Math.max(1, Math.round((P.end - P.start) / 60000));
    const again = btn('Clear and start again', () => {
      if (!again.sure) { again.sure = true; again.textContent = 'This clears your work. Press again'; return; }
      store.s[slot] = null;
      store.save();
      route();
    }, 'chip');
    const mark = h('p', { class: 'mark', role: 'status' });
    P.style ||= [];
    const show = () => { mark.textContent = `${all.reduce((n, x) => n + sum(P.res[x.id]), 0) + P.style.length} out of ${total} marks. You took ${m} ${m === 1 ? 'minute' : 'minutes'}.`; };
    show();
    return [band('', h('h1', {}, (PR.name || 'Practical paper') + ': your result'), mark,
      PR.style ? h('section', { class: 'lab-box' }, h('h2', {}, 'Coding style'), para('Read your own programs again. Tick what is true for all of them.'), h('div', { class: 'scheme' }, ...PR.style.map((t, k) => h('label', {}, h('input', { type: 'checkbox', checked: P.style.includes(k), onchange: (e) => { P.style = P.style.filter((n) => n !== k).concat(e.target.checked ? [k] : []); store.save(); show(); } }), h('span', { html: rich(t) }))))) : '',
      ...all.map((x) => h('section', { class: 'lab-box' }, h('h2', {}, `${x.title}: ${sum(P.res[x.id])} of ${examTotal([x])}`), P.note && P.note[x.id] ? para(P.note[x.id], 'keypt') : '',
        h('table', { class: 'plain' }, h('tbody', {}, ...P.res[x.id].map((r) => h('tr', {}, h('td', { html: rich(r[0]) }), h('td', { class: r[2] ? '' : 'low' }, `${r[2] ? r[1] : 0} of ${r[1]}`))))),
        h('details', {}, h('summary', {}, 'Show one correct answer'), x.use === 'python' || x.use === 'web' ? h('pre', { class: 'answer', html: x.use === 'python' ? codeLines(x.answer, true) : x.answer.replace(/&/g, '&amp;').replace(/</g, '&lt;') }) : x.use === 'blocks' ? h('div', {}, ...Object.entries(x.answer).flatMap(([n, S]) => [h('h3', {}, n), ...S.map((s) => blockView(s))])) : h('ul', { class: 'pts-list' }, ...(x.answer || x.d.fields.map((f) => `**${f.short}:** ${[].concat(f.a)[0]}${f.unit ? ' ' + f.unit : ''}. ${f.why}`)).map((a) => h('li', { html: rich(a) })))))),
      h('p', { class: 'row' }, again, PR.files ? btn('Save all my files (.zip)', async () => FILES.save(`${page}-my-work.zip`, await examZip(PR, P)), 'chip') : '', btn('Print', () => window.print(), 'quiet'), h('a', { class: 'chip', href: '#paper' }, 'Written papers')))];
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
    if (location.hash === '#' + page) route();
  }, 'go');
  start();
  return [band('', h('h1', {}, PR.name || 'Practical paper'), h('p', { class: 'timer' }, clock, ` ${total} marks`), over, PR.help ? h('details', { class: 'lab-box' }, h('summary', {}, PR.help.title), block({ table: PR.help.rows })) : '',
    ...PR.tasks.flatMap((t) => [h('h2', { class: 'gap' }, `${t.title} [${examTotal(t.parts)}]`), para(t.intro), ...t.parts.map((x) => {
      const box = h('div', { class: 'act' });
      const fill = () => { box.replaceChildren(); EXAM[x.use].ui(box, x, P.work[x.id], () => store.save()); };
      fill();
      return h('section', { class: 'lab-box' }, h('h3', {}, `${x.title} [${examTotal([x])}]`), x.intro ? para(x.intro) : '', x.todo ? h('ol', { class: 'pts-list' }, ...x.todo.map((q) => h('li', { html: rich(q) }))) : '',
        ...Object.entries(x.d.files || {}).map(([n, t]) => h('details', {}, h('summary', {}, `Open ${n}`), h('pre', { class: 'answer' }, t))), box, PR.files && examHasFile(x) ? examFiles(x, P.work[x.id], fill) : '');
    })]), h('p', { class: 'row' }, finish, PR.files ? btn('Save all my files (.zip)', async () => FILES.save(`${page}-my-work.zip`, await examZip(PR, P)), 'chip') : ''), fb)];
};
if (typeof PRACTICAL !== 'undefined' && PRACTICAL.tasks[0].parts) classicPages.practical = examPage(PRACTICAL, 'prac', 'practical');
if (typeof FULL !== 'undefined') classicPages['full-practical'] = examPage(FULL, 'full', 'full-practical');
