/* Tell It to Q: Python practice for the eight powers of Season 1. Uses kit.js, editor.js, powers.js and explain.js */
(() => {
const { $, el, read, quiz } = window.KIT, KEY = 'wrongdsa-python';
const S = Object.assign({ done: {}, code: {} }, read(KEY));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* no storage */ } };
const { painted, explain, editor } = window.PYEDIT;
const edit = (t, id, done, name) => editor(t, S.code[id], v => { if (v === null) delete S.code[id]; else S.code[id] = v; save(); }, done, name);

const tabs = window.POWERS.map((p, i) => { const b = el('button'); b.id = 'p' + (i + 1); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'power'); b.append(p.name, el('small', '')); return b; });
const marks = () => tabs.forEach((b, i) => { const n = ['a', 'b', 'c'].filter(k => S.done[i + 1 + k]).length; b.lastChild.textContent = n === 3 ? 'All 3 done' : n ? `${n} of 3 done` : 'Episode ' + (i + 1); });
$('pick').replaceChildren(...tabs);
function show(i) {
  const p = window.POWERS[i], say = window.EXPLAIN[i], done = k => () => { S.done[i + 1 + k] = 1; save(); marks(); };
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
  $('power').setAttribute('aria-labelledby', 'p' + (i + 1));
  const step = (title, ...inside) => { const s = el('div', null, 'step'); s.append(el('h3', title), ...inside); return s; };
  const ep = el('p', 'Have you not met this power yet? '), a = el('a', 'Play Episode ' + (i + 1)); a.href = `../${p.ep}/`; ep.append(a, ' first.'); ep.className = 'note';
  const fresh = el('dl', null, 'saying'); p.fresh.forEach(([c, t]) => { const d = el('dt'); d.append(painted(c, 'code')); fresh.append(d, el('dd', t)); });
  const opts = el('div', null, 'opts mono'), reply = el('p', '', 'reply'); reply.setAttribute('aria-live', 'polite'); 
  const first = step('1. Read it', painted(p.read.code, 'code'), explain(p.read.code, say.read), el('p', p.read.q, 'story'), opts, reply);
  quiz(opts, p.read.a, done('a'));
  $('power').replaceChildren(el('h2', p.name), el('p', p.about), ep, el('h3', 'You need this'), fresh, first,
    step('2. Repair it', el('p', p.fix.task), edit(p.fix, `${i + 1}b`, done('b'), `Program to repair, ${p.name}`), explain(p.fix.code, say.fix)),
    step('3. Finish it', el('p', p.write.task), edit(p.write, `${i + 1}c`, done('c'), `Program to finish, ${p.name}`), explain(p.write.code, say.write)));
  const on = el('div', null, 'row'), next = el('button', i < 7 ? 'Next power: ' + window.POWERS[i + 1].name : 'Back to the first power', 'go');
  next.addEventListener('click', () => { tabs[(i + 1) % 8].click(); $('pick').scrollIntoView({ block: 'start', behavior: 'instant' }); tabs[(i + 1) % 8].focus({ preventScroll: true }); });
  on.append(next); $('power').append(on);
}
tabs.forEach((t, i) => { t.addEventListener('click', () => { history.replaceState(null, '', '#p' + (i + 1)); show(i); }); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: 7 }[e.key]; if (d) { const j = (i + d) % 8; tabs[j].focus(); tabs[j].click(); } }); });
const from = () => { const m = /^#p([1-8])$/.exec(location.hash); show(m ? m[1] - 1 : 0); };
window.addEventListener('hashchange', from); marks(); from();
$('reset').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) { /* no storage */ } location.reload(); });
})();
