// Do the options of a multiple-choice question give the answer away by their length?
// Run: node tools/mcq.js            a summary for every level
//      node tools/mcq.js g0 list    also list the questions of one level to rewrite
// Length is the number of letters that a learner sees. A question is flagged if the right option is the longest, and is
// at least 15% and 4 letters longer than the next one. Chance is the share we would see if length meant nothing.
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.join(__dirname, '..');
const LEVELS = { g0: ['g0/level.js', 'g0/units.js', 'g0/turn2.js', 'g0/deep.js', 'g0/turn3.js', 'g0/turn3b.js', 'g0/turn3c.js', 'g0/turn4.js', 'g0/turn4b.js', 'g0/story.js', 'g0/story2.js', 'g0/stage.js', 'g0/stage2.js', 'g0/stage3.js', 'g0/stage4.js'], ...Object.fromEntries(['g1', 'g2', 'h2'].map((l) => [l, ['level', 'topics', 'story', 'paper'].map((f) => `${l}/${f}.js`)])), g3: ['topics', 'stations', 'paper', 'practical'].map((f) => `g3/${f}.js`) };
const len = (s) => String(s).replace(/\*\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim().length;
// In a run of live decisions, the third value is the change to the meter, so the right choice has the largest.
const best = (o) => (typeof o[0][2] === 'number' ? o.reduce((b, p, i) => (p[2] > o[b][2] ? i : b), 0) : 0);
const text = (x) => typeof x === 'string' || typeof x === 'number';

function questions(level) {
  const src = LEVELS[level].map((f) => fs.readFileSync(path.join(root, f), 'utf8')).join('\n;\n');
  const names = [...new Set([...src.matchAll(/^(?:const|let|var) (\w+) =/gm)].map((m) => m[1]))];
  const any = new Proxy(function () {}, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? [][Symbol.iterator] : any), apply: () => any, construct: () => any });
  const box = new Proxy({ console, Math, JSON, Object, Array, String, Number, Set, Map, Date, RegExp }, { has: () => true, get: (t, k) => (k in t ? t[k] : k === Symbol.unscopables ? undefined : any), set: (t, k, v) => { t[k] = v; return true; } });
  const data = vm.runInNewContext(`(function(__s){ with(__s){ return (function(){ ${src}\n; return {${names.join(',')}}; })(); } })`)(box);
  const out = [];
  const seen = new Set();
  // Left out: rows of a set to choose (`n`), and table cells (no question), because nothing in the data says which is right.
  const put = (at, q, opts, right, kind) => out.push({ at, q: String(q || '').slice(0, 110), opts: opts.map(String), right, kind });
  (function walk(x, at) {
    if (!x || typeof x !== 'object' || x === any || seen.has(x)) return;
    seen.add(x);
    if (Array.isArray(x)) {
      if (x.length >= 2 && text(x[0]) && Array.isArray(x[1]) && x[1].length > 1 && x[1].length < 6 && x[1].every(text) && (x.length === 2 || text(x[2])) && /\?|_|\.$/.test(x[0])) put(at, x[0], x[1], 0, 'quiz');
      x.forEach((y, i) => walk(y, `${at}.${(y && y.id) || i}`));
      return;
    }
    const o = x.o;
    if (Array.isArray(o) && o.length > 1 && (x.q || x.t)) {
      if (o.every(text)) put(at, x.q || x.t, o, typeof x.a === 'number' ? x.a : x.a !== undefined && o.includes(x.a) ? o.indexOf(x.a) : 0, 'options');
      else if (o.every((p) => Array.isArray(p) && text(p[0]) && text(p[1]))) put(at, x.q, o.map((p) => p[0]), typeof x.a === 'number' ? x.a : best(o), typeof x.a === 'number' ? 'in order' : 'replies');
    }
    for (const k of Object.keys(x)) walk(x[k], `${at}.${(x[k] && x[k].id) || k}`);
  })(data, level);
  return out;
}
const judge = (m) => {
  const L = m.opts.map(len);
  const me = L[m.right];
  const rest = L.filter((_, i) => i !== m.right);
  const top = Math.max(...rest);
  return { L, longest: me > top, shortest: me < Math.min(...rest), flag: me >= top * 1.15 && me - top >= 4, ratio: me / (rest.reduce((a, b) => a + b, 0) / rest.length) };
};
module.exports = { questions, judge, LEVELS };
if (require.main === module) {
  const [only, list] = process.argv.slice(2);
  for (const lv of only ? [only] : Object.keys(LEVELS)) {
    const Q = questions(lv);
    const J = Q.map(judge);
    const pc = (n) => `${Math.round((100 * n) / Q.length)}%`;
    const sum = (f) => J.filter(f).length;
    console.log(`${lv}: ${Q.length} questions. Right option is longest in ${pc(sum((j) => j.longest))}, shortest in ${pc(sum((j) => j.shortest))}, chance ${pc(Q.reduce((a, m) => a + 1 / m.opts.length, 0))}. Clearly longest: ${sum((j) => j.flag)}. Kinds: ${JSON.stringify(Q.reduce((a, m) => ({ ...a, [m.kind]: (a[m.kind] || 0) + 1 }), {}))}`);
    const P = Q.filter((m) => m.kind === 'in order');
    if (P.length) console.log(`  Shown in written order: ${P.length}. The right option is first in ${P.filter((m) => m.right === 0).length}, last in ${P.filter((m) => m.right === m.opts.length - 1).length}.`);
    if (list) Q.forEach((m, i) => { if (list === 'all' || J[i].flag) console.log(`\n${m.at}  ${m.q}\n${m.opts.map((t, k) => `  ${k === m.right ? '*' : ' '} [${J[i].L[k]}] ${t}`).join('\n')}`); });
  }
}
