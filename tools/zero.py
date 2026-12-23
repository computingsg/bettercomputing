"""Checks Python from zero (python/lessons.js). It changes nothing.

Run from anywhere:  python3 tools/zero.py     (it needs Node to read the lessons)

1. No program uses an idea from a later lesson, so a learner who has done the earlier lessons can explain every line.
2. Every "one line at a time" walk matches what Python really stores and shows.
3. The marked answer to every prediction is what Python really shows, and no wrong option is.
4. Every task: its starter fails, and its solution passes.
5. Lines to put in order: the answer makes the goal, and no other set of lines does.
"""
import ast
import contextlib
import io
import itertools
import json
import pathlib
import subprocess
import sys
import traceback

ROOT = pathlib.Path(__file__).resolve().parent.parent
READ = """const vm=require('vm'),fs=require('fs'),c={window:{}};vm.createContext(c);
const js=process.argv.slice(1).map((f)=>fs.readFileSync(f,'utf8')).join('\\n');console.log(vm.runInContext(js+';JSON.stringify(ZERO)',c))"""


class Ask(BaseException):
    """The program asks a question, and nobody is left to answer it."""


def asker(answers):
    left = list(answers)

    def ask(prompt=''):
        print(prompt, end='')
        if not left:
            raise Ask
        print(left[0])
        return left.pop(0)
    return ask


def run(code, said=(), space=None):
    """What a program shows, and the error that stops it, as the site does it (js/python.js)."""
    out = io.StringIO()
    space = {} if space is None else space
    space['input'] = asker(said)
    left = [3000]

    def spy(*_):  # a loop that never ends must not stop this check
        left[0] -= 1
        if left[0] < 0:
            raise RecursionError('this program does not stop')
        return spy
    if 'while' in code:
        sys.settrace(spy)
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, 'lesson', 'exec'), space)
    except Ask:
        return out.getvalue() + '[still waiting for an answer]', None
    except Exception as e:  # noqa: BLE001
        line = getattr(e, 'lineno', 0) or next((f.lineno for f in reversed(traceback.extract_tb(e.__traceback__)) if f.filename == 'lesson'), 0)
        return out.getvalue(), f'Line {line}. {type(e).__name__}: {e.msg if isinstance(e, SyntaxError) else e}'
    finally:
        sys.settrace(None)
    return out.getvalue(), None


def ideas(code):
    """Each idea in a program, with the number of the lesson that teaches it. Anything not listed counts as lesson 99."""
    try:
        tree = ast.parse(code)
    except SyntaxError:  # a mistake to find, in a lesson about messages
        return
    for node in ast.walk(tree):
        if isinstance(node, (ast.Module, ast.Expr, ast.Load, ast.Store, ast.operator, ast.cmpop, ast.boolop, ast.unaryop, ast.arguments, ast.arg, ast.keyword)):
            continue
        if isinstance(node, ast.Constant):
            yield ('text', 1) if isinstance(node.value, str) else ('a number', 5)
        elif isinstance(node, ast.Name):
            yield (node.id, 1) if node.id == 'print' else ('a name for a value', 3)
        elif isinstance(node, ast.Assign):
            names = {t.id for t in node.targets if isinstance(t, ast.Name)}
            again = names & {n.id for n in ast.walk(node.value) if isinstance(n, ast.Name)}
            yield ('changing a value', 6) if again else ('storing a value', 3)
        elif isinstance(node, ast.Call):
            what = node.func.id if isinstance(node.func, ast.Name) else node.func.attr
            yield {'print': ('print', 1 if len(node.args) < 2 else 4), 'input': ('input', 7), 'int': ('int', 8), 'lower': ('lower', 17), 'range': ('range', 18), 'len': ('len', 20)}.get(what, ('calling ' + what, 14))
        elif isinstance(node, ast.If):
            yield 'if', 10
            if node.orelse:
                yield ('elif', 12) if isinstance(node.orelse[0], ast.If) else ('else', 11)
        elif isinstance(node, ast.For):
            yield 'for', 18 if isinstance(node.iter, ast.Call) else 21
        elif isinstance(node, ast.FunctionDef):
            yield 'def', 15 if node.args.args else 14
        else:
            kinds = {ast.BinOp: 5, ast.Compare: 9, ast.BoolOp: 13, ast.While: 16, ast.Attribute: 17, ast.List: 20, ast.Subscript: 20, ast.Return: 23}
            yield type(node).__name__, kinds.get(type(node), 99)


def trace(code, said=()):
    """What is stored, and what has been shown, after each line that runs."""
    seen, out = [], io.StringIO()
    space = {'input': asker(said)}
    keep = lambda d: {k: v for k, v in d.items() if not k.startswith('__') and k != 'input' and not callable(v)}
    after = {}  # what the main program had stored when a function sent its answer back

    def spy(frame, event, _):
        """A line's result is read when the next line starts. Inside a function, its own names are shown too.
        For its last line, they are still shown, unless the answer was stored: then the main program's names are."""
        if frame.f_code.co_filename != 'lesson':
            return None
        inside = frame.f_code.co_name != '<module>'
        if event == 'return' and inside:
            seen[-1] = (seen[-1][0], keep({**space, **frame.f_locals}), out.getvalue())
            after['names'] = keep(space)
        elif event in ('line', 'return'):
            if seen and (after.get('names') is None or after['names'] != keep(space)):
                seen[-1] = (seen[-1][0], json.loads(json.dumps(keep({**space, **frame.f_locals} if inside else space))), out.getvalue())
            after.clear()
            if event == 'line':
                seen.append((frame.f_lineno, {}, ''))
        return spy
    with contextlib.redirect_stdout(out):
        sys.settrace(spy)
        try:
            exec(compile(code, 'lesson', 'exec'), space)
        finally:
            sys.settrace(None)
    return seen


def passes(lab, code):
    space = {}
    out, err = run(code, lab.get('said', []), space)
    if err:
        return False, err
    space.pop('input')
    if lab.get('ask') and 'still waiting' in out:
        return False, 'it is still waiting for an answer'
    try:
        with contextlib.redirect_stdout(io.StringIO()):
            exec(lab['check'], {**space, 'OUT': out, 'CODE': code, 'play': lambda *a: run(code, [str(x) for x in a])[0]})
    except AssertionError as e:
        return False, str(e)
    except Exception as e:  # noqa: BLE001
        return False, f'the test itself failed: {type(e).__name__}: {e}'
    return True, ''


def walk_faults(d, blind):
    """Compares a walk with what Python does."""
    out, err = run(d['code'], d.get('said', []))
    if err and err.split('.')[1].strip().startswith('SyntaxError'):
        if not blind and [s.get('err') for s in d['steps']] != [err]:
            yield f'Python says {err!r}'
        return
    shown, real = '', trace(d['code'], d.get('said', []))
    if len(real) != len(d['steps']):
        yield f'Python runs lines {[r[0] for r in real]}, but the walk has {[s["line"] for s in d["steps"]]}'
    ran = {r[0] for r in real}
    for step, (line, names, out) in zip(d['steps'], real):
        shown += step['out'] + '\n' if 'out' in step else ''
        if step['line'] != line or step.get('names', {}) != names and ('names' in step or names) or not blind and shown != out:
            yield f'the step for line {step["line"]} does not match Python: line {line}, {names}, {out!r}'
        if set(step.get('skip', [])) & ran:
            yield f'line {step["line"]} says that Python skips a line which it runs'


def order_faults(d):
    lines = d['lines']
    right = [lines[i] for i in d['answer']]
    always = [r for r in d['rules'] if r.get('always')]

    def accepted(mine):
        text, err = run('\n'.join(mine), d.get('said', []))
        return not err and text.rstrip('\n') == d['goal'] and not any((not r.get('has') or r['has'] in mine) and (not r.get('lacks') or any(x not in mine for x in r['lacks'])) for r in always)
    if len({x.strip() for x in lines}) < len(lines):
        yield 'two lines differ only in their spaces, so the spare one looks like a copy'
    if not accepted(right):
        yield 'the answer does not make the goal: ' + repr(run('\n'.join(right), d.get('said', [])))
    if 'say' not in d['rules'][-1] or len(d['rules'][-1]) > 1:
        yield 'the last rule must have no conditions, so that every wrong program gets a reply'
    for size in range(1, len(lines) + 1):
        for mine in itertools.permutations(lines, size):
            if mine and mine[0].startswith(' '):
                continue
            if accepted(mine) and (set(mine) != set(right)):
                yield 'this program is accepted too: ' + ' | '.join(mine)
                return


def main():
    files = [ROOT / 'python/lessons.js', *sorted((ROOT / 'python').glob('unit*.js'))]
    z = json.loads(subprocess.run(['node', '-e', READ, *map(str, files)], capture_output=True, text=True, check=True).stdout)
    faults = []

    def lab_faults(where, lab, n):
        for part in ('starter', 'solution'):
            yield from (f'{where} {part}: uses {what}, which lesson {when} teaches' for what, when in ideas(lab[part]) if when > n)
        if passes(lab, lab['starter'])[0]:
            yield f'{where}: the starter already passes'
        good, why = passes(lab, lab['solution'])
        if not good:
            yield f'{where}: the solution fails: {why}'
        if lab.get('lines') and len(lab['lines']) != len([x for x in lab['starter'].splitlines() if x.strip()]):
            yield f'{where}: `lines` needs one sentence for each line of the starter'

    for n, lesson in sorted(z['written'].items(), key=lambda x: int(x[0])):
        w, p, o = lesson['walk'], lesson['predict'], lesson['order']
        programs = {'problem': lesson['problem'].get('code', ''), 'walk': w['code'], 'walk, second run': w.get('then', {}).get('code', ''), 'predict': p['code'], 'order': '\n'.join(o['lines'][i] for i in o['answer'])}
        programs.update({f'question {i + 1}': q['code'] for i, q in enumerate(lesson['check']['qs']) if q.get('code')})
        for name, code in programs.items():
            faults += [f'Lesson {n}, {name}: uses {what}, which lesson {when} teaches' for what, when in ideas(code) if when > int(n)]
        faults += [f'Lesson {n}, {name}: {f}' for name, d, blind in (('walk', w, False), ('walk, second run', w.get('then'), False), ('predict', p, True)) if d for f in walk_faults(d, blind)]
        text, err = run(p['code'], p.get('said', []))
        for q in p['options']:
            if 'out' in q and bool(q.get('ok')) != (not err and q['out'] == text.rstrip('\n')):
                faults.append(f'Lesson {n}, predict: the option {q["out"]!r} is marked wrongly. Python shows {text!r} {err or ""}')
        if [bool(q.get('ok')) for q in p['options']].count(True) != 1:
            faults.append(f'Lesson {n}, predict: there must be one right option')
        faults += [f'Lesson {n}, order: {f}' for f in order_faults(o)]
        for q in lesson['check']['qs']:
            if len(q['opts']) != 4 or len(set(q['opts'])) != 4 or len(q['wrong']) != 3:
                faults.append(f'Lesson {n}, "{q["q"]}": needs 4 options and 3 replies')
        for part in ('change', 'write'):
            faults += lab_faults(f'Lesson {n}, {part}', lesson[part], int(n))
        if lesson['problem'].get('code') and 'sign' in lesson['problem']:
            text, err = run(lesson['problem']['code'], lesson['problem'].get('said', []))
            if not err and text.replace('[still waiting for an answer]', '').rstrip() != lesson['problem']['sign']:
                faults.append(f'Lesson {n}, problem: the program shows {text!r}')
    for u, page in z['together'].items():
        last = sum(len(x['lessons']) for x in z['units'][:int(u)])
        faults += lab_faults(f'Unit {u}, put it together', page['write'], last)
    if faults:
        sys.exit('\n'.join(['Lesson check failed:', *faults]))
    print(f'Lesson check passed for {len(z["written"])} of {sum(len(u["lessons"]) for u in z["units"])} lessons, and {len(z["together"])} practice pages.')


if __name__ == '__main__':
    main()
