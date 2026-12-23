// Does the site mark and calculate correctly? These cases were once wrong.
// Run: node tools/marks.js     It prints what fails, and stops with an error if anything does.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const cut = (src, from, to) => { const a = src.indexOf(from); const b = src.indexOf(to, a); if (a < 0 || b < 0) throw new Error(`Not found: ${from}`); return src.slice(a, b); };
const classic = read('js/classic.js');
const { calcAll, drillOk, mixed } = vm.runInNewContext([
  cut(classic, 'function drillOk(', 'function drillWon('), cut(classic, 'function calc(', 'USE.grid ='), cut(read('js/classic-more.js'), 'function mixed(', '// Numbered questions'),
  '({ calcAll, drillOk, mixed })'].join('\n'), { LV: {} });
let bad = 0;
const is = (name, got, want) => { if (got !== want) { bad++; console.log(`${name}: got ${JSON.stringify(got)}, expected ${JSON.stringify(want)}`); } };

// Spreadsheet, as in Excel. B2 is empty, and C2 holds a zero.
const sheet = (f) => { try { return calcAll({ A1: 'Y', A2: 'Y', B1: '10', B2: '', C1: '10', C2: '0', Z9: '=' + f })('Z9'); } catch (e) { return 'error'; } };
for (const [f, want] of [['ROUND(-2.5,0)', -3], ['ROUND(2.5,0)', 3], ['ROUND(1.005,2)', 1.01], ['MOD(-3,2)', 1], ['MOD(5,-3)', -1], ['MOD(5,0)', 'error'],
  ['AVERAGEIF(A1:A2,"Y",B1:B2)', 10], ['AVERAGEIF(A1:A2,"Y",C1:C2)', 5], ['AVERAGEIF(A1:A2,"N",B1:B2)', 'error'], ['RIGHT("ABC",0)', ''], ['RIGHT("ABC",5)', 'ABC'],
  ['IF(B2=0,"none",MOD(5,B2))', 'none'], ['IF(1=1,MOD(5,0),7)', 'error'], ['"a"="A"', true], ['IF(FALSE(),1,2)', 2]]) is(f, sheet(f), want);

// Text from a program counts capital letters and spaces. Numbers and hexadecimal do not.
for (const [typed, want] of [['SA', true], ['"SA"', true], ["'SA'", true], ['sa', false], ['S A', false], ['"SA', false]]) is(`string ${typed}`, drillOk({ a: 'SA', exact: true }, typed).ok, want);
is('hexadecimal', drillOk({ a: '3F' }, '3f').ok, true);
is('number', drillOk({ a: 1024 }, '1,024').ok, true);

// The right option of a paper must not follow a short cycle, and must stay put within a sitting.
for (let seed = 1; seed <= 200; seed++) {
  const at = Array.from({ length: 20 }, (_, i) => mixed([0, 1, 2, 3], seed, i).indexOf(0));
  for (let k = 1; k <= 5; k++) is(`cycle of ${k}, seed ${seed}`, at.every((x, i) => i < k || x === at[i - k]), false);
  is(`same order, seed ${seed}`, mixed([0, 1, 2, 3], seed, 3).join(), mixed([0, 1, 2, 3], seed, 3).join());
}
// G3's full-length practical: 70 marks, and the supplied sheet earns none until it is filled in.
const FULL = vm.runInNewContext(read('g3/full.js') + '\n;FULL');
const parts = FULL.tasks.flatMap((t) => t.parts);
is('full practical, marks', parts.flatMap((x) => x.marks || x.d.fields.map((f) => [0, f.m])).reduce((n, m) => n + m[1], 0), 70);
const score = (x, cells) => x.marks.reduce((n, m) => { let ok = false; try { ok = m[2]((over, k) => { try { return calcAll({ ...cells, ...over })(k); } catch (e) { return NaN; } }) === true; } catch (e) { /* no mark */ } return n + (ok ? m[1] : 0); }, 0);
const hire = { ...parts[0].d.cells, B19: '=SUM(G10:G17)', B20: '=COUNTIF(D10:D17,"Tandem")', B21: '=AVERAGEIF(D10:D17,"Child",C10:C17)', B22: '=INDEX(A10:A17,MATCH(MAX(C10:C17),C10:C17,0))', B23: '21' };
for (let r = 10; r <= 17; r++) Object.assign(hire, { ['D' + r]: `=VLOOKUP(LEFT(A${r},1),$A$4:$C$6,2,FALSE)`, ['E' + r]: `=CEILING.MATH(C${r}/60)`, ['F' + r]: `=E${r}*VLOOKUP(LEFT(A${r},1),$A$4:$C$6,3,FALSE)`, ['G' + r]: `=IF(E${r}>=$F$3,F${r}*(1-$F$4),F${r})` });
is('full practical, right sheet', score(parts[0], hire), 16);
is('full practical, untouched sheet', score(parts[0], parts[0].d.cells), 0);
const slip = (from, to) => score(parts[0], Object.fromEntries(Object.entries(hire).map(([k, v]) => [k, v.replace(from, typeof to === 'string' ? to.replace('$F', '$$F') : to(+k.slice(1)))])));
is('full practical, ROUND in place of CEILING', slip('CEILING.MATH', 'ROUND') < 14, true);
is('full practical, > in place of >=', slip('>=$F$3', '>$F$3') <= 14, true);
is('full practical, prices without $', slip('$A$4:$C$6', (r) => `A${r - 6}:C${r - 4}`) < 14, true);
if (bad) process.exit(1);
console.log('Marking checks passed.');
