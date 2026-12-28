/* Tell It to Q: Python practice for the eight powers of Season 1. Uses kit.js, PY and codeLines from js/python.js, powers.js and explain.js */
(() => {
const { $, el, tell, read, quiz } = window.KIT, KEY = 'wrongdsa-python';
const S = Object.assign({ done: {}, code: {} }, read(KEY));
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* no storage */ } };
const painted = (code, cls) => { const p = el('pre', null, cls); p.innerHTML = codeLines(code, true); return p; };
const more = (title, ...inside) => { const d = el('details', null, 'grown'); d.append(el('summary', title), ...inside); return d; };
/* What each line is for */
const explain = (code, say) => { const dl = el('dl', null, 'say'); code.split('\n').filter(l => l.trim()).forEach((l, i) => { const t = el('dt'); t.append(painted(l.trim(), 'code')); dl.append(t, el('dd', say[i])); }); return more('What does each line do?', dl); };
/* One right program, made from the starter */
const right = t => t.way[0] === '____' ? t.way.slice(1).reduce((c, w) => c.replace('____', () => w), t.code) : t.code.replace(t.way[0], () => t.way[1]);
const HELP = { IndentationError: 'The spaces at the start of a line show what belongs together. Check them.', SyntaxError: 'Q cannot read this line. Is there a colon, a bracket or a quotation mark missing?', NameError: 'Q does not know this name. Check the spelling.', TypeError: 'A value does not fit here. You may have mixed up a number, a word and a list.', IndexError: 'This place is not in the list. Remember that the first place is 0.', KeyError: 'This name is not in the dictionary.', RecursionError: 'The command calls itself and never stops. Does the job get smaller each time?' };

function editor(t, id, done) {
  const box = el('div', null, 'work'), ed = el('div', null, 'ed'), under = el('pre'), ta = el('textarea'), out = el('pre', 'What Q prints will appear here.', 'out'), reply = el('p', '', 'reply'), row = el('div', null, 'row'), ol = el('ol', null, 'hints'), way = el('div');
  under.setAttribute('aria-hidden', 'true'); reply.setAttribute('aria-live', 'polite'); ol.setAttribute('aria-live', 'polite');
  ta.id = 'code-' + id; ta.spellcheck = false; ta.autocapitalize = 'off'; ta.autocomplete = 'off'; ta.setAttribute('aria-label', 'Your program'); ta.value = S.code[id] || t.code;
  const sync = () => { under.innerHTML = codeLines(ta.value); ta.style.height = 'auto'; ta.style.height = Math.max(under.scrollHeight, 100) + 'px'; };
  const changed = () => { S.code[id] = ta.value; save(); sync(); };
  let esc = false, tries = 0, n = 0;
  ta.addEventListener('input', changed);
  ta.addEventListener('keydown', e => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); go(); return; }
    let add = '';
    if (e.key === 'Tab' && !esc && !e.shiftKey) add = '    ';
    if (e.key === 'Enter') { const l = ta.value.slice(0, ta.selectionStart).split('\n').pop(), pad = l.match(/^ */)[0] + (l.trimEnd().endsWith(':') ? '    ' : ''); if (pad) add = '\n' + pad; }
    if (add) { e.preventDefault(); ta.setRangeText(add, ta.selectionStart, ta.selectionEnd, 'end'); changed(); }
    esc = e.key === 'Escape'; /* after Escape, Tab leaves the editor */
  });
  const button = (text, cls, f) => { const b = el('button', text, cls); b.addEventListener('click', f); return b; };
  const run = button('Run', 'go', () => go());
  const hint = button('Give me a hint', 'plain', () => { ol.append(el('li', t.hints[n++])); hint.textContent = 'Another hint'; if (n === t.hints.length) { hint.hidden = true; show.hidden = false; } });
  const show = button('Show me one way', 'plain', () => { show.hidden = true; way.replaceChildren(el('p', 'Here is one right program. Compare it with yours, and then change your own.'), painted(right(t), 'code')); });
  const again = button('Start again', 'plain', () => { delete S.code[id]; save(); ta.value = t.code; sync(); out.textContent = 'What Q prints will appear here.'; tell(reply, ''); });
  show.hidden = true;
  async function go() {
    if (run.disabled) return;
    const lines = ta.value.split('\n'), hole = lines.findIndex(l => l.replace(/#.*/, '').includes('____'));
    if (hole >= 0) { tell(reply, `There is still a gap in line ${hole + 1}. Write your own code in place of ____.`, 'no', 'Not yet'); return; }
    run.disabled = true; out.textContent = 'Q is waking up. The first time, it downloads Python, and this can take a while.'; tell(reply, '');
    const r = await PY.run(ta.value, t.check, () => { out.textContent = 'Q is working.'; }, { secs: 5 });
    run.disabled = false;
    const no = (text, title = 'Not yet') => { tell(reply, text, 'no', title); if (++tries > 1) show.hidden = !!way.children.length; };
    if (r.fail) { out.textContent = 'Python did not start.'; tell(reply, 'Check your internet connection, and press Run again. If it still does not work, copy your program into any other Python editor.'); return; }
    if (r.loop) { out.textContent = 'Stopped after 5 seconds.'; no('Q was still running, so we stopped it. Is there a loop that never ends? Look at what changes each time.', 'Q never stopped'); return; }
    out.textContent = r.text || (r.err ? '' : 'Q printed nothing.');
    if (r.err) { out.textContent += (r.text ? '\n' : '') + (r.line ? `Line ${r.line}. ` : '') + r.err; no(HELP[r.err.split(':')[0]] || 'Read the last line above. It says where Q stopped and why.', 'Q stopped'); return; }
    if (r.msg) { no(r.msg); return; }
    tell(reply, t.win, 'yes', 'It works'); done();
  }
  ed.append(under, ta); row.append(run, hint, show, again); box.append(ed, out, reply, row, ol, way);
  new ResizeObserver(sync).observe(box);
  return box;
}

const tabs = window.POWERS.map((p, i) => { const b = el('button'); b.id = 'p' + (i + 1); b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'power'); b.append(p.name, el('small', '')); return b; });
const marks = () => tabs.forEach((b, i) => { const n = ['a', 'b', 'c'].filter(k => S.done[i + 1 + k]).length; b.lastChild.textContent = n === 3 ? 'All 3 done' : n ? `${n} of 3 done` : 'Episode ' + (i + 1); });
$('pick').replaceChildren(...tabs);
function show(i) {
  const p = window.POWERS[i], say = window.EXPLAIN[i], done = k => () => { S.done[i + 1 + k] = 1; save(); marks(); };
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
  $('power').setAttribute('aria-labelledby', 'p' + (i + 1));
  const step = (title, ...inside) => { const s = el('div', null, 'step'); s.append(el('h3', title), ...inside); return s; };
  const ep = el('p', 'Have you not met this power yet? '), a = el('a', 'Play Episode ' + (i + 1)); a.href = `../${p.ep}/`; ep.append(a, ' first.'); ep.className = 'note';
  const fresh = el('dl', null, 'say'); p.fresh.forEach(([c, t]) => { const d = el('dt'); d.append(painted(c, 'code')); fresh.append(d, el('dd', t)); });
  const opts = el('div', null, 'opts mono'), reply = el('p', '', 'reply'); reply.setAttribute('aria-live', 'polite'); 
  const first = step('1. Read it', painted(p.read.code, 'code'), explain(p.read.code, say.read), el('p', p.read.q, 'story'), opts, reply);
  quiz(opts, p.read.a, done('a'));
  $('power').replaceChildren(el('h2', p.name), el('p', p.about), ep, el('h3', 'You need this'), fresh, first,
    step('2. Repair it', el('p', p.fix.task), editor(p.fix, `${i + 1}b`, done('b')), explain(p.fix.code, say.fix)),
    step('3. Finish it', el('p', p.write.task), editor(p.write, `${i + 1}c`, done('c')), explain(p.write.code, say.write)));
  const on = el('div', null, 'row'), next = el('button', i < 7 ? 'Next power: ' + window.POWERS[i + 1].name : 'Back to the first power', 'go');
  next.addEventListener('click', () => { tabs[(i + 1) % 8].click(); $('pick').scrollIntoView({ block: 'start', behavior: 'instant' }); tabs[(i + 1) % 8].focus({ preventScroll: true }); });
  on.append(next); $('power').append(on);
}
tabs.forEach((t, i) => { t.addEventListener('click', () => { history.replaceState(null, '', '#p' + (i + 1)); show(i); }); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: 7 }[e.key]; if (d) { const j = (i + d) % 8; tabs[j].focus(); tabs[j].click(); } }); });
const from = () => { const m = /^#p([1-8])$/.exec(location.hash); show(m ? m[1] - 1 : 0); };
window.addEventListener('hashchange', from); marks(); from();
$('reset').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) { /* no storage */ } location.reload(); });
})();
