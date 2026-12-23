// Python in the browser, using Pyodide inside a worker so an endless loop can be stopped.
const PY = (() => {
  // Python itself is this site's own copy. Larger packages come from the CDN, and Pyodide checks each one against lib/pyodide/pyodide-lock.json.
  const base = new URL('../lib/pyodide/', document.currentScript.src).href;
  const packages = 'https://cdn.jsdelivr.net/pyodide/v0.29.5/full/';
  const src = `
    let py;
    onmessage = async (e) => {
      const { code, check, id, files, said, peek, grade } = e.data;
      try {
        if (!py) {
          importScripts('${base}pyodide.js');
          py = await loadPyodide({ indexURL: '${base}', packageBaseUrl: '${packages}' });
        }
        // Downloads numpy, scikit-learn or sqlite3 only when the code imports them.
        await py.loadPackagesFromImports(code + '\\n' + (check || ''));
        for (const [name, text] of Object.entries(files || {})) py.FS.writeFile(name, text);
        postMessage({ id, ready: true });
      } catch (err) {
        postMessage({ id, fail: String(err) });
        return;
      }
      py.globals.set('_code', code);
      py.globals.set('_check', check || '');
      py.globals.set('_said', said ? JSON.stringify(said) : '');
      py.globals.set('_peek', !!peek);
      py.globals.set('_grade', !!grade);
      const out = await py.runPythonAsync(RUN);
      postMessage({ id, out });
    };
    const RUN = ${JSON.stringify(`
import builtins, io, json, sys, contextlib, traceback
_buf = io.StringIO()
_ns = {'__name__': '__main__'}
_err = ''
_msg = ''
_line = 0
_wait = False
class _Ask(BaseException):
    pass
# input() takes the next answer in the list. With none left, the program stops, and the page asks for one more.
def _asker(left):
    def ask(prompt=''):
        print(prompt, end='')
        if not left:
            raise _Ask()
        a = left.pop(0)
        print(a)
        return a
    return ask
# For tests: runs the whole program again with these answers, and gives back what it prints.
def _play(*answers):
    b = io.StringIO()
    builtins.input = _asker([str(a) for a in answers])
    with contextlib.redirect_stdout(b):
        try:
            exec(compile(_code, 'your code', 'exec'), {'__name__': '__main__'})
        except _Ask:
            print('[still waiting for an answer]')
    return b.getvalue()
if _said:
    builtins.input = _asker(json.loads(_said))
with contextlib.redirect_stdout(_buf):
    try:
        exec(compile(_code, 'your code', 'exec'), _ns)
    except _Ask:
        _wait = True
    except BaseException as e:
        _err = type(e).__name__ + ': ' + (e.msg if isinstance(e, SyntaxError) else str(e))
        _line = getattr(e, 'lineno', 0) or 0
        for f in traceback.extract_tb(e.__traceback__):
            if f.filename == 'your code':
                _line = f.lineno
_text = _buf.getvalue()
if (_grade or not _err and (_peek or not _wait)) and _check:
    with contextlib.redirect_stdout(io.StringIO()):
        try:
            exec(_check, {**_ns, 'OUT': _text, 'CODE': _code, 'play': _play})
        except AssertionError as e:
            _msg = str(e) or 'Not yet.'
        except BaseException as e:
            _msg = 'The test could not use your code: ' + type(e).__name__ + ': ' + str(e)
json.dumps({'text': _text[:4000], 'err': _err, 'line': _line, 'msg': _msg, 'wait': _wait})
`)};
  `;
  let w = null;
  let n = 0;
  const kill = () => { if (w) w.terminate(); w = null; };
  // said: answers for input(), if the program may ask. The result has `wait` when it needs one more.
  // grade: run the tests even if the program stopped with an error, because the functions above the error may be right.
  // files: { name: text } for programs that read text files. secs: how long the program may run.
  const run = (code, check, onready, { files, said, peek, grade, secs = 6, wait = 60 } = {}) => new Promise((ok) => {
    if (!w) {
      try {
        w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
      } catch (e) {
        return ok({ fail: 'no worker' });
      }
    }
    const id = ++n;
    let timer = setTimeout(() => { kill(); ok({ fail: 'slow' }); }, wait * 1000);
    w.onerror = () => { clearTimeout(timer); kill(); ok({ fail: 'error' }); };
    w.onmessage = (e) => {
      if (e.data.id !== id) return;
      clearTimeout(timer);
      if (e.data.fail) { kill(); return ok({ fail: e.data.fail }); }
      if (e.data.ready) {
        onready();
        timer = setTimeout(() => { kill(); ok({ loop: true }); }, secs * 1000);
        return;
      }
      ok(JSON.parse(e.data.out));
    };
    w.postMessage({ id, code, check, files, said, peek, grade });
  });
  return { run };
})();

// Colours for the editor.
function paintPython(t) {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const re = /(#[^\n]*)|("(?:[^"\\\n]|\\.)*"?|'(?:[^'\\\n]|\\.)*'?)|\b(def|return|if|elif|else|for|while|in|not|and|or|import|from|True|False|None|break|continue)\b|\b(print|input|len|range|str|int|float|round|abs|min|max|sum|sorted|ord|chr|append)\b|\b(\d+\.?\d*)\b/g;
  let out = '';
  let i = 0;
  for (const m of t.matchAll(re)) {
    out += esc(t.slice(i, m.index)) + `<span class="${m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : m[4] ? 'f' : 'n'}">${esc(m[0])}</span>`;
    i = m.index + m[0].length;
  }
  return out + esc(t.slice(i)) + '\n';
}

// One block for each line of code. Long lines wrap, and the block shows where each real line starts.
// In finished code, the wrapped part is also indented past the start of its line.
const codeLines = (t, hang) => paintPython(t.replace(/\n+$/, hang ? '' : '$&')).slice(0, -1).split('\n').map((l) => {
  const w = l.match(/^ */)[0].length + 4;
  return `<span class="ln"${hang ? ` style="padding-left:${w}ch;text-indent:-${w}ch"` : ''}>${l || '<br>'}</span>`;
}).join('');

function codeLab(root, lab, done, sid) {
  const fb = feedback();
  const under = h('pre', { 'aria-hidden': 'true' });
  const ta = h('textarea', { id: 'code-' + sid, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'Python editor' });
  const out = h('pre', { class: 'out', role: 'status' }, 'Your output will appear here.');
  const sync = () => {
    under.innerHTML = codeLines(ta.value);
    ta.style.height = Math.max(under.scrollHeight + 2, 116) + 'px';
  };
  const keep = () => { store.s.code[sid] = ta.value; store.save(); };
  const put = (t) => { ta.value = t; sync(); };
  ta.addEventListener('input', () => { sync(); keep(); });
  new ResizeObserver(sync).observe(root);
  let esc = false;
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { esc = true; return; }
    if (e.key === 'Tab' && !esc && !e.shiftKey) {
      e.preventDefault();
      ta.setRangeText('    ', ta.selectionStart, ta.selectionEnd, 'end');
      sync();
      keep();
    }
    if (e.key === 'Enter' && !(e.ctrlKey || e.metaKey)) {
      const line = ta.value.slice(0, ta.selectionStart).split('\n').pop();
      const pad = line.match(/^ */)[0] + (line.trimEnd().endsWith(':') ? '    ' : '');
      if (pad) {
        e.preventDefault();
        ta.setRangeText('\n' + pad, ta.selectionStart, ta.selectionEnd, 'end');
        sync();
        keep();
      }
    }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) go();
    esc = false;
  });
  const help = {
    IndentationError: 'Python uses the spaces at the start of a line to know what belongs together. Check them.',
    SyntaxError: 'Python could not read that line. Look for a missing colon, bracket or quote mark.',
    NameError: 'Python does not know that name. Check the spelling, or create it first.',
    TypeError: 'A value does not fit what this line does with it. The message above says which kinds of value are involved, or how many were expected.',
    IndexError: 'You reached past the end of a list.',
    KeyError: 'That key is not in the dictionary.',
  };
  let tries = 0;
  // A lab with `ask` may use input(). Each answer runs the program again from the top, with all the answers so far.
  let said = [];
  const reply = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Your answer to the program', onkeydown: (e) => { if (e.key === 'Enter') answerIt(); } });
  const asked = h('p', { class: 'row short asked', hidden: true }, h('b', {}, 'It is waiting for you:'), reply, btn('Enter', () => answerIt(), 'go'));
  const answerIt = () => { said.push(reply.value); turn(); };
  const go = () => { said = []; return turn(); };
  const turn = async () => {
    if (run.disabled) return;
    // A starter may have gaps, written ____.
    const gap = ta.value.split('\n').findIndex((l) => l.replace(/#.*/, '').includes('____'));
    if (gap >= 0) {
      asked.hidden = true;
      hint.hidden = !hintText.hidden;
      return fb.hmm(`There is a gap on line ${gap + 1}. Write your own code in place of ____.`);
    }
    asked.hidden = true;
    run.disabled = true;
    if (!said.length) out.textContent = 'Waking up Python. The first time needs a download and can take a little while...';
    fb.clear();
    const r = await PY.run(ta.value, lab.check, () => { if (!said.length) out.textContent = 'Running...'; }, lab.ask ? { ...lab, said, peek: lab.peek && said.length > 2 } : lab);
    run.disabled = false;
    if (r.fail) {
      out.textContent = 'Python could not start here.';
      fb.hmm('Python did not load. Check your connection and press Run again. You can also copy this code into any Python editor.');
      return;
    }
    if (r.loop) {
      out.textContent = `Stopped after ${lab.secs || 6} seconds.`;
      fb.hmm('Your code was still going, so ' + (/^(t|ep)-/.test(sid) ? 'it was stopped' : 'Otah pulled the plug') + '. Is there a loop that never ends? Check what changes on each pass.');
      return;
    }
    out.textContent = r.text || (r.err ? '' : '(nothing printed)');
    if (lab.show) lab.show(stage, r.err ? '' : r.text || '');
    if (r.err) {
      out.textContent += (r.text ? '\n' : '') + (r.line ? 'Line ' + r.line + '. ' : '') + r.err;
      const kind = r.err.split(':')[0];
      fb.hmm(((lab.help && lab.help[kind]) || help[kind] || 'Read the message: it names the line and the problem.') + ' Errors are clues, and every programmer meets them daily.');
      return;
    }
    if (r.wait) {
      asked.hidden = false;
      reply.value = '';
      out.scrollTop = out.scrollHeight;
      // A loop that never accepts an answer would wait for ever. After three answers, say what is wrong.
      if (r.msg) fb.hmm('It is still asking. ' + r.msg.replace(/</g, '&lt;'));
      return reply.focus({ preventScroll: true });
    }
    if (r.msg) {
      tries++;
      fb.hmm('It runs. ' + r.msg.replace(/</g, '&lt;'));
      if (tries >= 2) hint.hidden = false;
      return;
    }
    if (!lab.exam) fb.good(lab.win);
    done();
  };
  const run = btn('Run', go, 'go');
  const stage = h('div', { class: 'labstage', hidden: true });
  const hintText = h('p', { hidden: true, html: rich('**Hint.** ' + (lab.hint || '')) });
  const answer = h('pre', { class: 'answer', hidden: true, html: codeLines(lab.solution, true) });
  const hint = btn('Give me a hint', () => { hintText.hidden = false; see.hidden = false; hint.hidden = true; }, 'quiet');
  const see = btn('Show one way to do it', () => { answer.hidden = !answer.hidden; }, 'quiet');
  see.hidden = true;
  hint.hidden = !!lab.exam;
  // The job and its steps. On a wide screen they stand beside the code. On a narrow one, a button above the code shows them again.
  const job = () => [h('p', { class: 'ask', html: rich((sid.startsWith('t-') ? '**Task.** ' : '**Your job.** ') + lab.task) }), lab.steps ? h('ol', { class: 'labsteps' }, ...lab.steps.map((x) => h('li', { html: rich(x) }))) : ''];
  const again = h('div', { class: 'labagain', id: 'job-' + sid, hidden: true }, ...(lab.exam ? [] : job()));
  const peek = h('button', { type: 'button', class: 'labpeek', 'aria-expanded': 'false', 'aria-controls': again.id, onclick: () => {
    again.hidden = !again.hidden;
    peek.setAttribute('aria-expanded', String(!again.hidden));
    peek.textContent = again.hidden ? 'Show the job again' : 'Hide the job';
  } }, 'Show the job again');
  // lab.lines: one plain sentence for each line of the starter that is not blank, for learners who are new to Python.
  const meaning = lab.lines ? h('div', { class: 'lablines' }, para(lab.story), h('p', {}, h('b', {}, 'First, read the program. What each line means:')),
    h('ol', {}, ...lab.starter.split('\n').filter((l) => l.trim()).map((l, i) => h('li', {}, h('pre', { class: 'answer', html: codeLines(l, true) }), h('p', { html: rich(lab.lines[i]) }))))) : '';
  root.append(h('div', { class: 'labwrap' }, meaning, h('div', { class: lab.exam ? '' : 'labgrid' },
    lab.exam ? '' : h('div', { class: 'labinfo' }, lab.lines ? '' : para(lab.story), ...job()),
    h('div', { class: 'labwork' }, h('div', { class: 'lab' }, ...(lab.exam ? [] : [peek, again]), h('div', { class: 'ed' }, under, ta), out), lab.ask ? asked : '', stage,
      h('p', { class: 'row' }, run, hint, see, btn('Put the starter back', () => { put(lab.starter); keep(); }, 'quiet'))),
    h('div', { class: 'labnotes' }, hintText, answer, fb))));
  put(store.s.code[sid] || lab.starter);
}
