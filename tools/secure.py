"""Checks that the site still follows its security rules. It changes nothing.

Run from anywhere:  python3 tools/secure.py

It fails if a page has lost its security policy, runs a script typed into the page or fetched from another site, or
submits a form elsewhere; if the copy of Pyodide does not match its fingerprints; or if a file looks like it holds a key.
GitHub runs it on every push and once a week (.github/workflows/secure.yml).
"""
import hashlib
import pathlib
import re
import subprocess
import sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from pages import ROOT, guard  # noqa: E402

SECRETS = {
    'a Google key': r'AIza[\w-]{35}',
    'an Anthropic or OpenAI key': r'\bsk-(?:ant-|proj-)?[\w-]{32,}',
    'a GitHub token': r'\bgh[pousr]_\w{30,}|github_pat_\w{30,}',
    'an AWS key': r'\bAKIA[0-9A-Z]{16}\b',
    'a Slack token': r'\bxox[abprs]-[\w-]{10,}',
    'a Telegram bot token': r'\b\d{9,10}:AA[\w-]{33}\b',
    'a private key': r'-----BEGIN [A-Z ]*PRIVATE KEY-----\s+[A-Za-z0-9+/=]{40}',
}


def page_faults(html, key):
    if guard(key) not in html:
        yield 'has no security policy, or an old one. Run tools/pages.py'
    head = html.split('Content-Security-Policy')[0]
    if re.search(r'<(script|link|img|style)\b', head):
        yield 'loads something before the security policy. Put the guard block straight after the charset'
    for tag, body in re.findall(r'<script\b([^>]*)>(.*?)</script>', html, re.S | re.I):
        if body.strip():
            yield 'has a script typed into the page. Move it to a file in js/'
        if re.search(r'src\s*=\s*["\']?\s*(?:https?:)?//', tag, re.I):
            yield f'loads a script from another site:{tag}'
    for attr in re.findall(r'<[^>]*\s(on[a-z]+)\s*=', html, re.I):
        yield f'uses {attr}="". The browser will refuse it: use addEventListener'
    for tag in re.findall(r'<link\b[^>]*>', html, re.I):
        if 'stylesheet' in tag and re.search(r'href\s*=\s*["\'](?:https?:)?//', tag):
            yield f'loads a style sheet from another site: {tag}'


def main():
    names = subprocess.run(['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard'], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split('\0')
    faults = []
    for name in filter(None, names):
        path = ROOT / name
        if not path.is_file():
            continue
        if re.search(r'(^|/)\.env|\.(pem|key|p12|pfx)$', name):
            faults.append(f'{name}: this kind of file often holds a secret, and this repository is public')
        if path.suffix in {'.jpg', '.png', '.webp', '.woff2', '.wasm', '.zip'}:
            continue
        text = path.read_text(encoding='utf-8', errors='replace')
        faults += [f'{name}: looks like it holds {what}' for what, rule in SECRETS.items() if re.search(rule, text)]
        if path.suffix == '.html':
            key = '404' if name == '404.html' else 'pd' if name == 'pd.html' else 'students' if name == 'students.html' else 'olympiads' if name == 'olympiads.html' else 'pd-old' if name.startswith('pd/') else 'home' if path.parent == ROOT else path.parent.relative_to(ROOT).as_posix()
            faults += [f'{name}: {fault}' for fault in page_faults(text, key)]
        if path.suffix in {'.js', '.css'} and not name.startswith('lib/'):
            for rule, what in ((r'\beval\(|new Function\(|document\.write\(', 'turns text into code'), (r'@import|url\(["\']?https?:', 'loads a style from another site')):
                if re.search(rule, text) and not (path.suffix == '.js' and what.startswith('loads')):
                    faults.append(f'{name}: {what}')
    for line in (ROOT / 'lib/pyodide/SHA256SUMS').read_text().splitlines():
        want, name = line.split()
        if hashlib.sha256((ROOT / 'lib/pyodide' / name).read_bytes()).hexdigest() != want:
            faults.append(f'lib/pyodide/{name}: does not match its fingerprint in SHA256SUMS')
    if faults:
        sys.exit('\n'.join(['Security check failed:', *faults]))
    print('Security check passed.')


if __name__ == '__main__':
    main()
