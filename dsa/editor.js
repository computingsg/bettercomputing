/* A small Python editor for the comic, with a test, hints and one right program. Uses kit.js, and PY and codeLines from js/python.js.
   editor(t, kept, keep, done, name): t has code, check, hints, way and win. kept is the program from last time, keep(text or null) stores it, done() runs when it is right, and name tells screen readers which editor it is */
window.PYEDIT = (() => {
const { el, tell } = window.KIT; let nth = 0;
const painted = (code, cls) => { const p = el('pre', null, cls); p.innerHTML = codeLines(code, true); return p; };
const more = (title, ...inside) => { const d = el('details', null, 'grown'); d.append(el('summary', title), ...inside); return d; };
/* What each line is for */
const explain = (code, say) => { const dl = el('dl', null, 'saying'); code.split('\n').filter(l => l.trim()).forEach((l, i) => { const t = el('dt'); t.append(painted(l.trim(), 'code')); dl.append(t, el('dd', say[i])); }); return more('What does each line do?', dl); };
/* One right program, made from the starter */
const right = t => t.way[0] === '____' ? t.way.slice(1).reduce((c, w) => c.replace('____', () => w), t.code) : t.code.replace(t.way[0], () => t.way[1]);
const HELP = { IndentationError: 'The spaces at the start of a line show what belongs together. Check them.', SyntaxError: 'Q cannot read this line. Is there a colon, a bracket or a quotation mark missing?', NameError: 'Q does not know this name. Check the spelling.', TypeError: 'A value does not fit here. You may have mixed up a number, a word and a list.', IndexError: 'This place is not in the list. Remember that the first place is 0.', KeyError: 'This name is not in the dictionary.', RecursionError: 'The command calls itself and never stops. Does the job get smaller each time?' };

function editor(t, kept, keep, done, name = 'Your program') {
  const box = el('div', null, 'work'), ed = el('div', null, 'ed'), under = el('pre'), ta = el('textarea'), out = el('pre', 'What Q prints will appear here.', 'out'), reply = el('p', '', 'reply'), row = el('div', null, 'row'), ol = el('ol', null, 'hints'), way = el('div'), keys = el('p', 'Tab moves the line in. Press Escape and then Tab to leave the box. Ctrl or Command with Enter runs the program.', 'keys');
  under.setAttribute('aria-hidden', 'true'); reply.setAttribute('aria-live', 'polite'); ol.setAttribute('aria-live', 'polite');
  ta.spellcheck = false; ta.autocapitalize = 'off'; ta.autocomplete = 'off'; ta.setAttribute('aria-label', name); keys.id = 'keys' + ++nth; ta.setAttribute('aria-describedby', keys.id); ta.value = kept || t.code;
  const sync = () => { under.innerHTML = codeLines(ta.value); ta.style.height = 'auto'; ta.style.height = Math.max(under.scrollHeight, 100) + 'px'; };
  const changed = () => { keep(ta.value); sync(); };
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
  const again = button('Start again', 'plain', () => { keep(null); ta.value = t.code; sync(); out.textContent = 'What Q prints will appear here.'; tell(reply, ''); });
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
  ed.append(under, ta); row.append(run, hint, show, again); box.append(ed, keys, out, reply, row, ol, way);
  new ResizeObserver(sync).observe(box);
  return box;
}
return { painted, explain, editor };
})();
