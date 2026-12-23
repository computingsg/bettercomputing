// Is every Python task in G0 short, and explained line by line? The rules are in the README, under "Python in G0".
// Run: node tools/g0code.js     It prints what breaks a rule, and stops with an error if anything does.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const dir = path.join(__dirname, '..', 'g0');
const BANNED = [/\breturn\b/, /\bappend\b/, /range\(len/, /\/\//, /\bNone\b/, /\bfor \w+, /, /= \[\[/, /zfill/];
let bad = 0;
let n = 0;
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.js'))) {
  const src = fs.readFileSync(path.join(dir, f), 'utf8');
  const one = (from, key) => { const m = src.slice(from).match(new RegExp(`\\b${key}: ('(?:[^'\\\\]|\\\\.)*'|\\[(?:'(?:[^'\\\\]|\\\\.)*'(?:, )?)*\\])`)); return m ? vm.runInNewContext(m[1]) : null; };
  for (const m of src.matchAll(/use: 'lab',(?:\s+p: \[(?:'(?:[^'\\]|\\.)*'(?:, )?)*\],)?\s+d: \{ id: '([^']+)'/g)) {
    n++;
    const say = (t) => { bad++; console.log(`${f}, ${m[1]}: ${t}`); };
    const end = src.indexOf("starter: '", m.index);
    const at = src.slice(m.index, end).includes('lines: [') ? src.indexOf('lines: [', m.index) : -1;
    const code = one(end, 'starter').split('\n').filter((l) => l.trim());
    const own = src.indexOf('lines: [', end) < src.indexOf("win: '", end) ? src.indexOf('lines: [', end) : -1;
    const lines = at > 0 || own > 0 ? one(at > 0 ? at : own, 'lines') : null;
    if (!lines) say('no explanation of its lines');
    else if (lines.length !== code.length) say(`${code.length} lines of code, and ${lines.length} explanations`);
    if (code.length > 14) say(`${code.length} lines of code. The limit is 14`);
    for (const b of BANNED) if (b.test(code.join('\n'))) say(`uses ${b}, which G0 does not teach`);
  }
}
if (bad) process.exit(1);
console.log(`${n} Python tasks: all are short, and every line is explained.`);
