"""Checks Python from zero (python/lessons.js). It changes nothing.

Run from anywhere:  python3 tools/zero.py     (it needs Node to read the lessons)

1. No program uses an idea from a later lesson, so a learner who has done the earlier lessons can explain every line.
2. Every "one line at a time" walk matches what Python really stores and shows.
3. The marked answer to every prediction is what Python really shows, and no wrong option is.
4. Every task: its starter fails, and its solution passes.
"""
import ast
import contextlib
import io
import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
READ = "const vm=require('vm'),c={window:{}};vm.createContext(c);console.log(vm.runInContext(require('fs').readFileSync(process.argv[1],'utf8')+';JSON.stringify(ZERO)',c))"


def ideas(code):
    """Each idea in a program, with the number of the lesson that teaches it. Anything not listed counts as lesson 99."""
    tree = ast.parse(code)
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
        elif isinstance(node, ast.FunctionDef):
            yield 'def', 15 if node.args.args else 14
        else:
            kinds = {ast.BinOp: 5, ast.Compare: 9, ast.BoolOp: 13, ast.While: 16, ast.Attribute: 17, ast.For: 18, ast.List: 20, ast.Subscript: 20, ast.Return: 23}
            yield type(node).__name__, kinds.get(type(node), 99)


def trace(code):
    """What is stored, and what has been shown, after each line that runs."""
    seen, out = [], io.StringIO()
    space = {}
    shot = lambda: ({k: v for k, v in space.items() if not k.startswith('__')}, out.getvalue())

    def spy(frame, event, _):
        if frame.f_code.co_filename != 'lesson':
            return None
        if event in ('line', 'return'):
            if seen:
                seen[-1] += shot()
            if event == 'line':
                seen.append((frame.f_lineno,))
        return spy
    with contextlib.redirect_stdout(out):
        sys.settrace(spy)
        try:
            exec(compile(code, 'lesson', 'exec'), space)
        finally:
            sys.settrace(None)
    return seen


def passes(lab, code):
    out, space = io.StringIO(), {}
    try:
        with contextlib.redirect_stdout(out):
            exec(code, space)
            exec(lab['check'], {**space, 'OUT': out.getvalue(), 'CODE': code})
    except Exception as e:  # noqa: BLE001
        return False, str(e)
    return True, ''


def main():
    z = json.loads(subprocess.run(['node', '-e', READ, str(ROOT / 'python/lessons.js')], capture_output=True, text=True, check=True).stdout)
    faults = []
    for n, lesson in z['written'].items():
        programs = {'problem': lesson['problem']['code'], 'walk': lesson['walk']['code'], 'predict': lesson['predict']['code'], 'order': '\n'.join(lesson['order']['lines'])}
        for part in ('change', 'write'):
            programs[part + ' starter'], programs[part + ' solution'] = lesson[part]['starter'], lesson[part]['solution']
        programs.update({f'question {i + 1}': q['code'] for i, q in enumerate(lesson['check']['qs']) if q.get('code')})
        for name, code in programs.items():
            faults += [f'Lesson {n}, {name}: uses {what}, which lesson {when} teaches' for what, when in ideas(code) if when > int(n)]
        for part in ('walk', 'predict'):
            shown, real = '', trace(lesson[part]['code'])
            if len(real) != len(lesson[part]['steps']):
                faults.append(f'Lesson {n}, {part}: Python runs {len(real)} lines, but the walk has {len(lesson[part]["steps"])}')
            for step, (line, names, out) in zip(lesson[part]['steps'], real):
                shown += step['out'] + '\n' if 'out' in step else ''
                if (step['line'], step['names']) != (line, names) or part == 'walk' and shown != out:
                    faults.append(f'Lesson {n}, {part}: the step for line {step["line"]} does not match Python')
        truth = trace(lesson['predict']['code'])[-1][2].rstrip('\n')
        for o in lesson['predict']['options']:
            if bool(o.get('ok')) != (o['out'] == truth):
                faults.append(f'Lesson {n}, predict: the option {o["out"]!r} is marked wrongly')
        for part in ('change', 'write'):
            lab = lesson[part]
            if passes(lab, lab['starter'])[0]:
                faults.append(f'Lesson {n}, {part}: the starter already passes')
            good, why = passes(lab, lab['solution'])
            if not good:
                faults.append(f'Lesson {n}, {part}: the solution fails: {why}')
    if faults:
        sys.exit('\n'.join(['Lesson check failed:', *faults]))
    print(f'Lesson check passed for {len(z["written"])} of {sum(len(u["lessons"]) for u in z["units"])} lessons.')


if __name__ == '__main__':
    main()
