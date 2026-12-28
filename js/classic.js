// The Classic edition: interactives, practice questions and pages. Content is in g3/topics.js.
const topicById = (id) => TOPICS.find((t) => t.id === id);
const topState = (id) => {
  const all = store.s.top;
  if (!all[id]) all[id] = { quick: 0, drill: 0, marks: 0, read: 0, lab: 0, did: {} };
  return all[id];
};
// In version 95 the G3 topic on control became two: selection and loops, and functions. Work saved before then moves with its task.
if (topicById('functions') && store.s.top.control && !store.s.split) {
  const old = store.s.top.control;
  const now = topState('functions');
  if (old.lab) now.lab = 1;
  for (const k of ['ticks', 'said']) {
    if (!old[k]) continue;
    now[k] = now[k] || {};
    if (old[k][2] !== undefined) { now[k][2] = old[k][2]; delete old[k][2]; }
  }
  if (old.ticks) { old.old = old.marks; now.marks = (now.ticks[2] || []).length; }
  if (store.s.paper) for (const k of store.s.paper.keys) if (k[0] === 'control' && k[1] === 2) k[0] = 'functions';
}
if (topicById('functions') && !store.s.split) { store.s.split = 1; store.save(); }
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const bin8 = (n) => (n & 255).toString(2).padStart(8, '0');

/* ---------- Practice questions, made fresh each time ---------- */
// Each returns { q, a, how } and may list other accepted answers in alt.
const DRILLS = {
  units: { n: 'Units', f() {
    if (Math.random() < 0.4) {
      const n = rand(2, 9);
      return { q: `How many **bits** are in ${n * 4} bytes?`, a: n * 32, how: `1 byte is 8 bits, so ${n * 4} × 8 = ${n * 32}.` };
    }
    const size = pick([2, 4, 8, 16]);
    const gib = pick([1, 2, 4, 0.5]);
    return { q: `How many files of ${size} MiB fit into ${gib} GiB?`, a: gib * 1024 / size, how: `${gib} GiB = ${gib} × 1024 = ${gib * 1024} MiB. Then ${gib * 1024} ÷ ${size} = ${gib * 1024 / size}.` };
  } },
  toDen: { n: 'Binary to denary', f() {
    const n = rand(17, 254);
    const parts = [128, 64, 32, 16, 8, 4, 2, 1].filter((p) => n & p);
    return { q: `Convert the binary number \`${bin8(n)}\` to denary.`, a: n, how: `${parts.join(' + ')} = ${n}.` };
  } },
  toBin: { n: 'Denary to binary', f() {
    const n = rand(17, 254);
    const parts = [128, 64, 32, 16, 8, 4, 2, 1].filter((p) => n & p);
    return { q: `Convert ${n} to 8-bit binary.`, a: bin8(n), how: `${n} = ${parts.join(' + ')}. Put a 1 in each of those places: ${bin8(n)}.` };
  } },
  hexbin: { n: 'Binary and hexadecimal', f() {
    const n = rand(17, 254);
    const hx = n.toString(16).toUpperCase().padStart(2, '0');
    const b = bin8(n);
    const how = `${b.slice(0, 4)} is ${hx[0]} and ${b.slice(4)} is ${hx[1]}.`;
    return Math.random() < 0.5 ? { q: `Convert the binary number \`${b}\` to hexadecimal.`, a: hx, how } : { q: `Convert the hexadecimal number \`${hx}\` to 8-bit binary.`, a: b, how };
  } },
  hexden: { n: 'Hexadecimal and denary', f() {
    const n = rand(17, 254);
    const hx = n.toString(16).toUpperCase();
    const [a, b] = [n >> 4, n & 15];
    return Math.random() < 0.5
      ? { q: `Convert the hexadecimal number \`${hx}\` to denary.`, a: n, how: `${a} × 16 + ${b} = ${n}.` }
      : { q: `Convert ${n} to hexadecimal.`, a: hx, how: `${n} ÷ 16 = ${a} remainder ${b}. In hexadecimal these digits are ${hx[0]} and ${hx[1]}.` };
  } },
  twos: { n: 'Two\'s complement', f() {
    const n = rand(3, 120);
    const b = bin8(-n);
    if (Math.random() < 0.5) return { q: `Represent −${n} in 8-bit two's complement.`, a: b, how: `${n} is ${bin8(n)}. Invert: ${bin8(~n)}. Add 1: ${b}.` };
    return { q: `\`${b}\` is in 8-bit two's complement. What is its denary value?`, a: -n, how: `−128 + ${128 - n} = −${n}.` };
  } },
  ascii: { n: 'Text codes', f() {
    const k = rand(2, 25);
    const up = Math.random() < 0.5;
    const base = up ? 65 : 97;
    return { q: `The code for ${up ? 'A' : 'a'} is ${base}. What is the code for ${String.fromCharCode(base + k)}?`, a: base + k, how: `${String.fromCharCode(base + k)} is ${k} letters after ${up ? 'A' : 'a'}: ${base} + ${k} = ${base + k}.` };
  } },
  bool: { n: 'Evaluate a statement', f() {
    const [A, B, C] = [rand(0, 1), rand(0, 1), rand(0, 1)];
    const G = { AND: (x, y) => x & y, OR: (x, y) => x | y, NAND: (x, y) => 1 - (x & y), NOR: (x, y) => 1 - (x | y), XOR: (x, y) => x ^ y };
    const [g1, g2] = [pick(Object.keys(G)), pick(Object.keys(G))];
    const neg = Math.random() < 0.4;
    const m = G[g1](A, B);
    const c = neg ? 1 - C : C;
    const r = G[g2](m, c);
    return { q: `A = ${A}, B = ${B} and C = ${C}. Find the value of (A ${g1} B) ${g2} ${neg ? '(NOT C)' : 'C'}.`, a: r, how: `A ${g1} B = ${m}.${neg ? ` NOT C = ${c}.` : ''} ${m} ${g2} ${c} = ${r}.` };
  } },
  pyexpr: { n: 'Arithmetic', f() {
    const [a, b] = [rand(11, 60), rand(3, 9)];
    const c = rand(2, 5);
    return pick([
      { q: `What is the value of \`${a} // ${b}\`?`, a: Math.floor(a / b), how: `${b} goes into ${a} ${Math.floor(a / b)} times, with ${a % b} left over. // keeps the whole number.` },
      { q: `What is the value of \`${a} % ${b}\`?`, a: a % b, how: `${a} = ${Math.floor(a / b)} × ${b} + ${a % b}. % gives the remainder.` },
      { q: `What is the value of \`${b} + ${c} * 2\`?`, a: b + c * 2, how: `Multiplication comes first: ${c} × 2 = ${c * 2}, then add ${b}.` },
      { q: `What is the value of \`${c} ** 3\`?`, a: c ** 3, how: `${c} × ${c} × ${c} = ${c ** 3}.` },
      { q: `What is the value of \`${a} % 10 + ${a} // 10\`?`, a: (a % 10) + Math.floor(a / 10), how: `${a} % 10 is the last digit, ${a % 10}. ${a} // 10 is ${Math.floor(a / 10)}. Add them.` },
    ]);
  } },
  pystr: { n: 'Strings', f() {
    const w = pick(['PYTHON', 'NETWORK', 'BINARY', 'SENTOSA', 'KEYBOARD', 'ORCHARD']);
    const i = rand(1, 3);
    const j = rand(i + 1, w.length - 1);
    return Object.assign({ exact: true }, pick([
      { q: `What is \`"${w}"[${i}:${j}]\`?`, a: w.slice(i, j), how: `Start at index ${i}, which is ${w[i]}, and stop before index ${j}.` },
      { q: `What is \`"${w}"[${i}]\`?`, a: w[i], how: `Indexes begin at 0, so index ${i} is the character ${w[i]}.` },
      { q: `What is \`len("${w}")\`?`, a: w.length, how: `There are ${w.length} characters.` },
      { q: `What is \`"${w}"[-${i}:]\`?`, a: w.slice(-i), how: `A negative start counts from the end, so this gives the last ${i === 1 ? 'character' : i + ' characters'}.` },
      { q: `What is \`"${w}".find("${w[j]}")\`?`, a: w.indexOf(w[j]), how: `find() returns the index of the first match. ${w[j]} first appears at index ${w.indexOf(w[j])}.` },
    ]));
  } },
  loop: { n: 'Loops', f() {
    const [a, n] = [rand(1, 3), rand(3, 5)];
    const b = a + n;
    const seq = Array.from({ length: n }, (_, i) => a + i);
    if (Math.random() < 0.6) {
      const sum = seq.reduce((x, y) => x + y, 0);
      return { q: 'What does this program print?', code: `total = 0\nfor i in range(${a}, ${b}):\n    total = total + i\nprint(total)`, a: sum, how: `i takes the values ${seq.join(', ')}. They add up to ${sum}.` };
    }
    const lim = rand(20, 60);
    let x = a;
    let k = 0;
    while (x < lim) { x *= 2; k++; }
    return { q: 'What does this program print?', code: `x = ${a}\ncount = 0\nwhile x < ${lim}:\n    x = x * 2\n    count = count + 1\nprint(count)`, a: k, how: `x doubles until it is no longer less than ${lim}: ${Array.from({ length: k + 1 }, (_, i) => a * 2 ** i).join(', ')}. That takes ${k} passes.` };
  } },
  cond: { n: 'Selection', f() {
    const t = pick([5, 10, 12, 18, 20]);
    const v = pick([t - 1, t, t + 1, t + 15]);
    const r = v < t ? 'red' : v < t + 10 ? 'amber' : 'green';
    return { exact: true, q: 'What does this program print?', code: `n = ${v}\nif n < ${t}:\n    print("red")\nelif n < ${t + 10}:\n    print("amber")\nelse:\n    print("green")`, a: r, how: `${v} < ${t} is ${v < t ? 'True, so the first branch runs' : `False. ${v} < ${t + 10} is ${v < t + 10 ? 'True, so the second branch runs' : 'also False, so else runs'}`}.` };
  } },
  fcall: { n: 'Functions', f() {
    const [a, b, c] = [rand(2, 9), rand(2, 6), rand(1, 9)];
    return pick([
      { q: 'What does this program print?', code: `def cost(n):\n    return n * ${b} + ${c}\n\nprint(cost(${a}))`, a: a * b + c, how: `n is ${a}, so the function returns ${a} × ${b} + ${c} = ${a * b + c}.` },
      { q: 'What does this program print?', code: `def add(n):\n    return n + ${c}\n\nx = add(${a})\ny = add(x)\nprint(y)`, a: a + 2 * c, how: `The first call returns ${a + c}, which is stored in x. The second call returns ${a + c} + ${c} = ${a + 2 * c}.` },
      { q: 'What does this program print?', code: `def change(n):\n    n = n + ${c}\n    return n\n\nn = ${a}\nchange(n)\nprint(n)`, a, how: `The n inside the function is local. The value that it returns is not stored, so the n outside is still ${a}.` },
      { q: 'What does this program print?', code: `def take(a, b):\n    return a - b\n\nprint(take(${a + 10}, ${b}))`, a: a + 10 - b, how: `The arguments go in order: a is ${a + 10} and b is ${b}. ${a + 10} − ${b} = ${a + 10 - b}.` },
    ]);
  } },
  pylist: { n: 'Lists and dictionaries', f() {
    const L = Array.from({ length: 5 }, () => rand(2, 30));
    const s = `nums = [${L.join(', ')}]`;
    const d = { pen: rand(1, 9), file: rand(10, 19), ruler: rand(20, 29) };
    return pick([
      { q: 'What does this program print?', code: `${s}\nprint(nums[2])`, a: L[2], how: `Index 2 is the third item, ${L[2]}.` },
      { q: 'What does this program print?', code: `${s}\nprint(nums[-1] + nums[0])`, a: L[4] + L[0], how: `The last item is ${L[4]} and the first is ${L[0]}.` },
      { q: 'What does this program print?', code: `${s}\nnums.append(1)\nprint(len(nums))`, a: 6, how: 'There were 5 items, and append adds one more.' },
      { q: 'What does this program print?', code: `${s}\ncount = 0\nfor n in nums:\n    if n > 15:\n        count = count + 1\nprint(count)`, a: L.filter((x) => x > 15).length, how: `Items greater than 15: ${L.filter((x) => x > 15).join(', ') || 'none'}.` },
      { q: 'What does this program print?', code: `stock = {"pen": ${d.pen}, "file": ${d.file}, "ruler": ${d.ruler}}\nstock["pen"] = stock["pen"] + 5\nprint(stock["pen"])`, a: d.pen + 5, how: `The value for "pen" was ${d.pen}, and 5 is added to it.` },
    ]);
  } },
  checkdigit: { n: 'Check digits', f() {
    const D = Array.from({ length: 4 }, () => rand(1, 9));
    const sum = D[0] * 5 + D[1] * 4 + D[2] * 3 + D[3] * 2;
    const r = sum % 11;
    return { q: `Use the rule above (multiply by 5, 4, 3, 2; add; find the remainder when divided by 11; write 10 as X). What is the check digit for ${D.join('')}?`, a: r === 10 ? 'X' : r, how: `${D[0] * 5} + ${D[1] * 4} + ${D[2] * 3} + ${D[3] * 2} = ${sum}. ${sum} ÷ 11 leaves ${r}${r === 10 ? ', written X' : ''}.` };
  } },
  testdata: { n: 'Test data', f() {
    const lo = pick([1, 5, 10, 12]);
    const hi = lo + pick([7, 20, 50]);
    const k = pick([['normal', rand(lo + 2, hi - 2)], ['boundary', pick([lo, hi])], ['error', hi + rand(20, 60)]]);
    return { q: `A program accepts whole numbers from ${lo} to ${hi}. Is ${k[1]} **normal**, **boundary** or **error** test data?`, a: k[0], how: k[0] === 'normal' ? `${k[1]} is comfortably inside the range.` : k[0] === 'boundary' ? `${k[1]} is exactly at the edge of the range.` : `${k[1]} is well outside the range and should be rejected.` };
  } },
  cell: { n: 'Copying formulas', f() {
    const r = rand(2, 5);
    const d = rand(1, 4);
    const t = pick([[`=B${r}*C${r}`, `=B${r + d}*C${r + d}`], [`=B${r}*$F$1`, `=B${r + d}*$F$1`], [`=$B${r}+C$1`, `=$B${r + d}+C$1`], [`=SUM(B${r}:$B$9)`, `=SUM(B${r + d}:$B$9)`]]);
    return { q: `The formula \`${t[0]}\` in D${r} is copied to D${r + d}. What does it become?`, a: t[1], how: `The copy moves down ${d} row${d > 1 ? 's' : ''}, so row numbers without a $ go up by ${d}. A row with a $ in front stays the same.` };
  } },
  formula: { n: 'Functions', f() {
    const V = Array.from({ length: 5 }, () => rand(1, 20));
    const list = `Cells A1 to A5 hold ${V.join(', ')}. `;
    const S = V.slice().sort((a, b) => b - a);
    return pick([
      { q: list + 'What is `=COUNTIF(A1:A5,">10")`?', a: V.filter((v) => v > 10).length, how: 'Count the values that are greater than 10. A value of exactly 10 does not count.' },
      { q: list + 'What is `=LARGE(A1:A5,2)`?', a: S[1], how: `In descending order: ${S.join(', ')}. The second is ${S[1]}.` },
      { q: list + 'What is `=MEDIAN(A1:A5)`?', a: S[2], how: `In order: ${S.slice().reverse().join(', ')}. The middle value is ${S[2]}.` },
      { q: list + `What is \`=IF(A1>A5,"up","down")\`?`, a: V[0] > V[4] ? 'up' : 'down', how: `${V[0]} > ${V[4]} is ${V[0] > V[4] ? 'TRUE' : 'FALSE'}.` },
      { q: list + 'What is `=SUM(A1:A3)`?', a: V[0] + V[1] + V[2], how: `${V[0]} + ${V[1]} + ${V[2]} = ${V[0] + V[1] + V[2]}. The range stops at A3.` },
      { q: 'Cell B2 holds the text SEC-2027. What is `=RIGHT(B2,4)`?', a: '2027', how: 'RIGHT takes 4 characters from the end.' },
    ]);
  } },
  parity: { n: 'Parity', f() {
    const b = Array.from({ length: 7 }, () => rand(0, 1)).join('');
    const ones = b.split('1').length - 1;
    const even = Math.random() < 0.6;
    return { q: `A system uses **${even ? 'even' : 'odd'}** parity. What is the parity bit for \`${b}\`?`, a: even ? ones % 2 : 1 - (ones % 2), how: `There ${ones === 1 ? 'is one 1' : `are ${ones} 1s`}. The parity bit makes the total ${even ? 'even' : 'odd'}.` };
  } },
  mesh: { n: 'Mesh cables', f() {
    const n = rand(4, 12);
    return { q: `How many cables connect ${n} devices in a full mesh?`, a: n * (n - 1) / 2, how: `Each of the ${n} devices connects to ${n - 1} others. Every cable is counted twice, so ${n} × ${n - 1} ÷ 2 = ${n * (n - 1) / 2}.` };
  } },
  addr: { n: 'Name the address', f() {
    const hx = (n) => Array.from({ length: n }, () => '0123456789ABCDEF'[rand(0, 15)]).join('');
    const o = () => rand(1, 254);
    const t = pick([
      ['IPv4', `${o()}.${o()}.${o()}.${o()}`, 'It has four denary numbers, each from 0 to 255.'],
      ['MAC', Array.from({ length: 6 }, () => hx(2)).join(':'), 'It has six pairs of hexadecimal digits.'],
      ['IPv6', '2001:db8:' + Array.from({ length: 6 }, () => rand(1, 65535).toString(16)).join(':'), 'It has eight groups of hexadecimal digits.'],
      ['invalid', `${o()}.${rand(256, 400)}.${o()}.${o()}`, 'It looks like IPv4, but one number is greater than 255.'],
      ['invalid', `${o()}.${o()}.${o()}`, 'It looks like IPv4, but there are only three numbers.'],
    ]);
    return { q: `Is \`${t[1]}\` an **IPv4**, **IPv6** or **MAC** address, or is it **invalid**?`, a: t[0], how: t[2] };
  } },
  knn: { n: 'Nearest neighbours', f() {
    const kinds = ['heron', 'egret'];
    let D;
    let k;
    let v;
    do {
      let d = 1;
      D = Array.from({ length: 5 }, () => { d += rand(2, 9) / 10; return [pick(kinds), d.toFixed(1)]; });
      k = pick([1, 3, 5]);
      v = D.slice(0, k).filter((x) => x[0] === 'heron').length;
    } while (new Set(D.map((x) => x[0])).size < 2);
    const r = v * 2 > k ? 'heron' : 'egret';
    return { q: `Distances from an unknown bird: ${shuffle(D).map((x) => `${x[0]} ${x[1]}`).join(', ')}. What is its class when k = ${k}?`, a: r, how: `The closest ${k === 1 ? 'is' : k + ' are'} ${D.slice(0, k).map((x) => `${x[0]} (${x[1]})`).join(', ')}. The answer is ${r}.` };
  } },
};
// Is a typed answer right? With `exact`, the answer is text from a program: capital letters and spaces count, and one matching pair of quotes is allowed.
function drillOk(cur, typed) {
  if (cur.exact && typeof cur.a === 'string') {
    const t = typed.trim().replace(/[\u201c\u201d]/g, '"').replace(/[\u2018\u2019]/g, "'");
    const bare = /^(["']).*\1$/.test(t) && t.length > 1 ? t.slice(1, -1) : t;
    return { ok: bare === cur.a, near: bare.toLowerCase() === cur.a.toLowerCase() };
  }
  const mine = norm(typed);
  return { ok: mine === norm(cur.a) || (!isNaN(+mine) && !isNaN(+norm(cur.a)) && !/^[01]{8}$/.test(String(cur.a)) && +mine === +norm(cur.a)) };
}
const norm = (t) => String(t).trim().toLowerCase().replace(/[\s,]/g, '').replace(/[\u2212\u2013]/g, '-').replace(/[\u201c\u201d]/g, '"');

// Practice counts each skill apart, so that five answers of one type do not stand for the whole set.
// `broad` keeps the tick of learners who finished before the skills were counted.
function drillWon(id, kind) {
  const s = topState(id);
  if (!s.kinds) { s.kinds = {}; if (s.drill >= 5) s.broad = 1; }
  s.kinds[kind] = (s.kinds[kind] || 0) + 1;
  s.drill++;
}
const drillTried = (t) => t.drill.filter((k) => (topState(t.id).kinds || {})[k]).length;
const drillDone = (t) => { const s = topState(t.id); return s.drill >= 5 && (!!s.broad || !s.kinds || drillTried(t) === t.drill.length); };

function drill(root, kinds, id) {
  const fb = feedback();
  const q = h('div', { class: 'dq' });
  const inp = h('input', { type: 'text', id: 'ans', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
  const score = h('p', { class: 'small', role: 'status' });
  const MIX = 'mix'; // takes the skill with the fewest right answers so far
  let kind = kinds[0];
  let now = kind; // the skill of the question on show
  let cur;
  let over;
  let row = 0;
  const won = (k) => (topState(id).kinds || {})[k] || 0;
  const show = () => {
    const tried = kinds.filter(won).length;
    score.textContent = `${topState(id).drill} correct${kinds.length > 1 ? `, ${tried} of ${kinds.length} skills answered correctly at least once` : ''}. In a row now: ${row}.`;
    picks.querySelectorAll('[data-k]').forEach((b) => { const n = won(b.dataset.k); b.textContent = DRILLS[b.dataset.k].n + (n ? ` (${n} right)` : ''); });
  };
  const next = () => {
    now = kind === MIX ? shuffle(kinds).reduce((a, b) => (won(b) < won(a) ? b : a)) : kind;
    cur = DRILLS[now].f();
    over = false;
    q.replaceChildren(para(cur.q, 'ask'), cur.code ? h('pre', { class: 'answer', html: codeLines(cur.code, true) }) : '', cur.blocks ? blockView(cur.blocks) : '');
    inp.value = '';
    fb.clear();
    show();
  };
  const check = () => {
    if (!inp.value.trim()) return fb.hmm('Type an answer first.');
    const { ok, near } = drillOk(cur, inp.value);
    if (ok) {
      if (!over) { row++; drillWon(id, now); store.save(); }
      over = true;
      fb.good('**Correct.** ' + cur.how);
    } else {
      row = 0;
      fb.hmm(near ? 'These are the right letters, but Python keeps capital and small letters apart. Type them exactly as the program would show them.' : 'Not yet. Check your working and try again, or press Show working.');
    }
    show();
  };
  const picks = h('div', { class: 'seg', role: 'group', 'aria-label': 'Type of question' }, ...[...kinds, MIX].map((k) => h('button', { type: 'button', 'data-k': k === MIX ? null : k, 'aria-pressed': k === kind ? 'true' : 'false', onclick: (e) => {
    kind = k;
    picks.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget));
    next();
  } }, k === MIX ? 'Mixed' : DRILLS[k].n)));
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { if (over) next(); else check(); } });
  root.append(kinds.length > 1 ? picks : '', q,
    h('p', { class: 'row' }, h('label', { for: 'ans' }, 'Answer'), inp, btn('Check', check, 'go')),
    h('p', { class: 'row' }, btn('Show working', () => { over = true; row = 0; fb.hmm(`The answer is **${cur.a}**. ${cur.how}`); show(); }, 'quiet'), btn('New question', next, 'chip')), fb, score);
  next();
  root.current = () => cur; // used by the tests
}

/* ---------- Multiple choice and structured questions ---------- */
function quickCheck(root, items, id) {
  const paint = () => {
    let left = items.length;
    let right = 0;
    const end = h('div', { role: 'status' });
    root.replaceChildren(h('ol', { class: 'mcq' }, ...items.map(([q, opts, why, replies = []]) => {
      const fb = feedback();
      let done = false;
      const box = h('div', { class: 'opts' }, ...shuffle(opts).map((o) => btn(o, (e) => {
        if (done) return;
        done = true;
        left--;
        const ok = o === opts[0];
        if (ok) right++;
        box.querySelectorAll('button').forEach((b) => {
          b.disabled = true;
          if (b.textContent === opts[0]) b.classList.add('right');
          else if (b === e.currentTarget) b.classList.add('wrong');
        });
        if (ok) fb.good('**Correct.** ' + why);
        else fb.hmm(`${replies[opts.indexOf(o) - 1] || ''} **The answer is ${opts[0]}.** ${why}`.trim());
        if (!left) {
          const s = topState(id);
          if (s.first === undefined && !s.quick) s.first = right;
          s.quick = Math.max(s.quick, right);
          store.save();
          end.replaceChildren(h('p', { class: 'mark' }, `You scored ${right} out of ${items.length}.${s.first !== undefined && (s.first !== right || s.quick !== right) ? ` First try: ${s.first}. Best: ${s.quick}.` : ''}`), para(right === items.length ? 'Full marks. Go on to the structured questions.' : 'Read the explanations, then try again. You have now seen these questions, so a second try shows what you remember. Come back in a few days for a fairer test.'), btn('Try again', paint, 'chip'));
        }
      }, 'opt')));
      return h('li', {}, para(q), box, fb);
    })), end);
  };
  paint();
}

function examSet(root, items, id) {
  const total = items.reduce((n, x) => n + x.s.length, 0);
  // Answers and ticks are kept, so that a mark can go down as well as up. `old` is a best mark from before ticks were kept.
  const S = topState(id);
  if (!S.ticks) { S.ticks = {}; S.said = {}; if (S.marks) S.old = S.marks; }
  const got = items.map((x, i) => new Set((S.ticks[i] || []).filter((k) => k < x.s.length)));
  const sum = h('p', { class: 'mark', role: 'status' });
  const show = () => { sum.textContent = `Marks you have given yourself: ${got.reduce((n, g) => n + g.size, 0)} out of ${total}`; };
  root.append(h('ol', { class: 'exam' }, ...items.map((x, i) => {
    const scheme = h('div', { class: 'scheme', hidden: true }, h('p', {}, h('b', {}, 'Mark scheme. '), 'Tick each point your answer makes.'),
      ...x.s.map((t, k) => h('label', {}, h('input', { type: 'checkbox', checked: got[i].has(k), onchange: (e) => {
        got[i][e.target.checked ? 'add' : 'delete'](k);
        S.ticks[i] = [...got[i]];
        S.marks = Math.max(S.old || 0, got.reduce((n, g) => n + g.size, 0));
        store.save();
        show();
      } }), h('span', { html: rich(t) }))));
    const ta = h('textarea', { rows: Math.min(6, x.s.length + 2), 'aria-label': `Your answer to question ${i + 1}`, oninput: () => { S.said[i] = ta.value; store.save(); } });
    ta.value = S.said[i] || '';
    const b = btn('Show mark scheme', () => {
      if (scheme.hidden && ta.value.trim().length < 2) {
        note.hidden = false;
        if (!b.asked) { b.asked = true; return; }
      }
      note.hidden = true;
      scheme.hidden = !scheme.hidden;
      b.textContent = scheme.hidden ? 'Show mark scheme' : 'Hide mark scheme';
    }, 'chip');
    const note = h('p', { class: 'small', hidden: true }, 'Try an answer first. It helps you remember. Press again to see the mark scheme anyway.');
    return h('li', {}, h('p', { html: rich(x.q).replace(/\n/g, '<br>') + ` <span class="pts">[${x.s.length}]</span>` }), x.code ? h('pre', { class: 'answer', html: codeLines(x.code, true) }) : '', x.blocks ? blockView(x.blocks) : '', ta, h('p', { class: 'row' }, b), note, scheme);
  })), sum);
  show();
}

/* ---------- Interactives ---------- */
const USE = {
  match: (root, d, done, id) => W.match(root, d, done, 't-' + id),
  bins: (root, d, done, id) => W.bins(root, d, done, 't-' + id),
};

// One memory read, step by step.
USE.bus = (root, d, done) => {
  const mem = [17, 4, 92, 58, 6];
  const steps = [
    ['The processor needs the value at address 3.', ''],
    ['It places the address, 3, on the **address bus**. This signal travels one way.', 'addr'],
    ['Main memory finds location 3. It holds the value 58.', 'cell'],
    ['Memory places 58 on the **data bus**, and it travels back to the processor.', 'data'],
    ['The processor stores 58 in a register, ready to use. To **write** a value, the address would travel the same way, and the data would go from the processor to memory.', 'reg'],
  ];
  let i = 0;
  const pic = h('div', { class: 'stage fig' });
  const txt = h('p', { class: 'note', role: 'status' });
  const draw = () => {
    const on = steps[i][1];
    const seen = i;
    pic.innerHTML = `<svg viewBox="0 0 640 260" role="img" aria-label="Processor and main memory joined by an address bus and a data bus">
      <rect x="10" y="30" width="170" height="200" rx="10" class="bx"/><text x="95" y="62" class="mid b">Processor</text>
      <rect x="35" y="120" width="120" height="60" rx="6" class="cell ${on === 'reg' ? 'hot' : ''}"/><text x="95" y="112" class="mid s">register</text><text x="95" y="159" class="mid b">${seen >= 4 ? '58' : ''}</text>
      <text x="300" y="62" class="mid s">address bus</text><path d="M185 90H400" class="wire ${on === 'addr' ? 'hot' : ''}"/><path d="M400 80l18 10-18 10z" class="tip ${on === 'addr' ? 'hot' : ''}"/>
      ${on === 'addr' ? '<circle cx="300" cy="90" r="19" class="tok"/><text x="300" y="97" class="mid b dk">3</text>' : ''}
      <text x="300" y="142" class="mid s">data bus</text><path d="M205 170H400" class="wire ${on === 'data' ? 'hot' : ''}"/><path d="M205 160l-18 10 18 10zM400 160l18 10-18 10z" class="tip ${on === 'data' ? 'hot' : ''}"/>
      ${on === 'data' ? '<circle cx="300" cy="170" r="19" class="tok"/><text x="300" y="177" class="mid b dk">58</text>' : ''}
      <text x="530" y="22" class="mid b">Main memory</text>
      ${mem.map((v, k) => `<rect x="455" y="${32 + k * 42}" width="165" height="38" rx="5" class="cell ${k === 3 && (on === 'cell' || on === 'data') ? 'hot' : ''}"/><text x="475" y="${57 + k * 42}" class="s">${k}</text><text x="560" y="${57 + k * 42}" class="mid b">${v}</text>`).join('')}</svg>`;
    txt.innerHTML = rich(`**Step ${i + 1} of ${steps.length}.** ${steps[i][0]}`);
  };
  root.append(pic, txt, h('p', { class: 'row' }, btn('Next step', () => { if (i < steps.length - 1) i++; draw(); if (i === steps.length - 1) done(); }, 'go'), btn('Start again', () => { i = 0; draw(); }, 'quiet')));
  draw();
};

// Eight switches, read four ways.
USE.bits = (root, d, done) => {
  let n = 0b01000001;
  const row = h('div', { class: 'bitrow' });
  const out = h('div', { class: 'numbers four' });
  const fb = feedback();
  const draw = () => {
    row.replaceChildren(...[128, 64, 32, 16, 8, 4, 2, 1].map((p, k) => h('button', { type: 'button', 'aria-pressed': n & p ? 'true' : 'false', 'aria-label': `Bit worth ${p}: ${n & p ? 1 : 0}`, onclick: () => { n ^= p; draw(); row.children[k].focus(); check(); } }, h('small', {}, p), ' ', h('b', {}, n & p ? 1 : 0))));
    const ch = n > 32 && n < 127 ? String.fromCharCode(n) : 'none here';
    out.replaceChildren(...[['Unsigned number', n], ['Two\'s complement', n > 127 ? '−' + (256 - n) : n], ['Hexadecimal', n.toString(16).toUpperCase().padStart(2, '0')], ['ASCII character', ch]].map(([a, b]) => h('div', {}, h('b', { class: b === 'none here' ? 'dim' : '' }, b), h('span', {}, a))));
  };
  const check = () => {
    if (n === 255) { fb.good('Eight 1s give −1 in two\'s complement: −128 + 127. The same pattern is 255 as an unsigned number.'); done(); } else if (n === 236) { fb.good('That is −20, the reading from the vaccine freezer.'); done(); } else fb.clear();
  };
  root.append(row, out, fb);
  draw();
};

// Draws a circuit from a nested statement such as ['AND', 'A', ['NOT', 'B']].
const GATE = { AND: (a, b) => a & b, OR: (a, b) => a | b, NAND: (a, b) => 1 - (a & b), NOR: (a, b) => 1 - (a | b), XOR: (a, b) => a ^ b, NOT: (a) => 1 - a };
const evalTree = (t, v) => (typeof t === 'string' ? v[t] : GATE[t[0]](...t.slice(1).map((x) => evalTree(x, v))));
const treeText = (t, top = true) => {
  if (typeof t === 'string') return t;
  const s = t[0] === 'NOT' ? 'NOT ' + treeText(t[1], false) : `${treeText(t[1], false)} ${t[0]} ${treeText(t[2], false)}`;
  return top ? s : `(${s})`;
};
function circuit(tree, v) {
  const depth = (t) => (typeof t === 'string' ? 0 : 1 + Math.max(...t.slice(1).map(depth)));
  const D = depth(tree);
  let leaf = 0;
  let out = '';
  const col = (x) => (x ? 'on' : 'off');
  const shape = (g, x, y) => {
    const dot = (cx) => `<circle cx="${cx}" cy="${y}" r="6" class="gt"/>`;
    if (g === 'NOT') return `<path d="M${x} ${y - 22}L${x + 42} ${y}L${x} ${y + 22}Z" class="gt"/>${dot(x + 48)}`;
    if (g === 'AND' || g === 'NAND') return `<path d="M${x} ${y - 26}H${x + 26}A26 26 0 0 1 ${x + 26} ${y + 26}H${x}Z" class="gt"/>${g === 'NAND' ? dot(x + 58) : ''}`;
    return `${g === 'XOR' ? `<path d="M${x - 9} ${y - 26}Q${x + 7} ${y} ${x - 9} ${y + 26}" class="gt no"/>` : ''}<path d="M${x} ${y - 26}Q${x + 34} ${y - 26} ${x + 54} ${y}Q${x + 34} ${y + 26} ${x} ${y + 26}Q${x + 16} ${y} ${x} ${y - 26}Z" class="gt"/>${g === 'NOR' ? dot(x + 60) : ''}`;
  };
  const endX = { NOT: 54, AND: 52, NAND: 64, OR: 54, NOR: 66, XOR: 54 };
  const walk = (t) => {
    if (typeof t === 'string') {
      const y = 45 + leaf++ * 70;
      out += `<text x="14" y="${y + 6}" class="b">${t}</text>`;
      return { x: 40, y, v: v[t] };
    }
    const kids = t.slice(1).map(walk);
    const x = 40 + depth(t) * 125 - 45;
    const y = kids.reduce((n, k) => n + k.y, 0) / kids.length;
    let wires = '';
    kids.forEach((k, i) => {
      const ty = kids.length === 1 ? y : y + (i ? 13 : -13);
      const mx = x - 34;
      wires += `<path d="M${k.x} ${k.y}H${mx}V${ty}H${x + (/OR/.test(t[0]) ? 8 : 0)}" class="wr ${col(k.v)}"/>`;
    });
    out += wires + shape(t[0], x, y) + `<text x="${x + 25}" y="${y + 44}" class="mid s">${t[0]}</text>`;
    return { x: x + endX[t[0]], y, v: evalTree(t, v) };
  };
  const r = walk(tree);
  const w = 40 + D * 125 + 100;
  out += `<path d="M${r.x} ${r.y}H${w - 40}" class="wr ${col(r.v)}"/><text x="${w - 30}" y="${r.y + 6}" class="b">Q = ${r.v}</text>`;
  return `<svg viewBox="0 0 ${w + 40} ${leaf * 70 + 25}" role="img" aria-label="Circuit for ${treeText(tree)}">${out}</svg>`;
}
USE.truth = (root, d, done) => {
  const sets = [['AND', 'A', ['OR', 'B', 'C']], ['OR', ['AND', 'A', 'B'], ['NOT', 'C']], ['NAND', ['XOR', 'A', 'B'], 'C']];
  let s = 0;
  let v = { A: 0, B: 0, C: 0 };
  let mine;
  const fb = feedback();
  const solved = new Set();
  const pic = h('div', { class: 'stage fig' });
  const head = h('p', { class: 'ask' });
  const sw = h('div', { class: 'row' });
  const tb = h('table', { class: 'truth' });
  const rows = Array.from({ length: 8 }, (_, i) => ({ A: i >> 2, B: (i >> 1) & 1, C: i & 1 }));
  const live = () => {
    pic.innerHTML = circuit(sets[s], v);
    sw.replaceChildren(...['A', 'B', 'C'].map((k, i) => h('button', { type: 'button', class: 'switch', 'aria-pressed': v[k] ? 'true' : 'false', onclick: () => { v = Object.assign({}, v, { [k]: 1 - v[k] }); live(); table(); sw.children[i].focus(); } }, k)));
  };
  const table = () => {
    tb.replaceChildren(h('thead', {}, h('tr', {}, ...['A', 'B', 'C', 'Q'].map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, ...rows.map((r, i) => h('tr', { class: r.A === v.A && r.B === v.B && r.C === v.C ? 'now' : '' }, h('td', {}, r.A), h('td', {}, r.B), h('td', {}, r.C),
        h('td', {}, h('button', { type: 'button', class: 'mini q' + (mine[i] === 'x' ? ' bad' : ''), 'aria-label': `Q for A ${r.A}, B ${r.B}, C ${r.C}: ${mine[i]}`, onclick: () => { mine[i] = mine[i] === 0 ? 1 : 0; table(); tb.querySelectorAll('button')[i].focus(); } }, mine[i] === '?' ? '?' : mine[i]))))));
  };
  const load = (i) => {
    s = i;
    mine = rows.map(() => '?');
    fb.clear();
    head.innerHTML = rich(`**Circuit ${i + 1} of 3.** Q = ${treeText(sets[s])}`);
    live();
    table();
  };
  const check = () => {
    const bad = rows.filter((r, i) => mine[i] !== evalTree(sets[s], r));
    if (mine.includes('?')) return fb.hmm('Fill in every row of the Q column first. Tap a cell to change it between 0 and 1.');
    if (bad.length) return fb.hmm(`${8 - bad.length} of 8 rows are right. Look again at the row A = ${bad[0].A}, B = ${bad[0].B}, C = ${bad[0].C}. Set the switches to match and follow the wires.`);
    solved.add(s);
    fb.good('All eight rows are correct.' + (solved.size < 3 ? ' Try the next circuit.' : ' You have completed all three circuits.'));
    done();
  };
  root.append(head, h('div', { class: 'two' }, h('div', {}, pic, sw, h('p', { class: 'small' }, 'Red wires carry 1. Grey wires carry 0.')), h('div', {}, tb)),
    h('p', { class: 'row' }, btn('Check table', check, 'go'), btn('Next circuit', () => load((s + 1) % 3), 'chip')), fb);
  load(0);
};

// Flowchart that counts passes, stepped with a table of variables.
USE.flow = (root, d, done) => {
  const marks = [62, 48, 50, 35];
  const path = [['start', {}], ['init', { i: 0, count: 0 }]];
  let i = 0;
  let count = 0;
  for (const m of marks) {
    path.push(['more', { i, count }, 'Yes'], ['read', { i, count, mark: m }], ['pass', { i, count, mark: m }, m >= 50 ? 'Yes' : 'No']);
    if (m >= 50) { count++; path.push(['add', { i, count, mark: m }]); }
    i++;
    path.push(['next', { i, count, mark: m }]);
  }
  path.push(['more', { i, count }, 'No'], ['show', { i, count }], ['stop', { i, count }]);
  let at = 0;
  const pic = h('div', { class: 'stage fig flowfig' });
  const vars = h('div', { class: 'numbers' });
  const txt = h('p', { class: 'note', role: 'status' });
  const why = { start: 'The algorithm begins.', init: 'Set both variables to 0.', more: 'Is i less than 4? This decides whether to repeat.', read: 'Input the next mark.', pass: 'Is the mark 50 or more?', add: 'It is a pass, so add 1 to count.', next: 'Add 1 to i, then go back to the test.', show: 'Output the final count.', stop: 'The algorithm ends. 50 counts as a pass, because the test is "50 or more".' };
  const draw = () => {
    const [n, v, ans] = path[at];
    const c = (k) => (k === n ? 'hot' : '');
    pic.innerHTML = `<svg viewBox="0 0 520 640" role="img" aria-label="Flowchart that reads four marks and counts the passes"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L10 5L0 10z" class="tip"/></marker></defs>
      <g class="ln"><path d="M200 46V70"/><path d="M200 116V140"/><path d="M200 210V240"/><path d="M200 286V312"/><path d="M200 392V424"/><path d="M200 470V500"/><path d="M285 352H400V523H292"/><path d="M110 523H30V175H112"/><path d="M285 175H440V568"/></g>
      <rect x="140" y="6" width="120" height="40" rx="20" class="bx ${c('start')}"/><text x="200" y="32" class="mid">Start</text>
      <rect x="110" y="72" width="180" height="44" class="bx ${c('init')}"/><text x="200" y="100" class="mid">i = 0, count = 0</text>
      <path d="M200 140L288 175L200 210L112 175Z" class="bx ${c('more')}"/><text x="200" y="181" class="mid">i &lt; 4?</text>
      <path d="M125 242H305L280 286H100Z" class="bx ${c('read')}"/><text x="200" y="270" class="mid">Input mark</text>
      <path d="M200 312L288 352L200 392L112 352Z" class="bx ${c('pass')}"/><text x="200" y="358" class="mid">mark ≥ 50?</text>
      <rect x="105" y="426" width="190" height="44" class="bx ${c('add')}"/><text x="200" y="454" class="mid">count = count + 1</text>
      <rect x="110" y="502" width="180" height="44" class="bx ${c('next')}"/><text x="200" y="530" class="mid">i = i + 1</text>
      <path d="M365 570H515L490 610H340Z" class="bx ${c('show')}"/><text x="428" y="596" class="mid">Output count</text>
      <path d="M340 590H292" class="lone"/><rect x="180" y="570" width="110" height="40" rx="20" class="bx ${c('stop')}"/><text x="235" y="596" class="mid">Stop</text>
      <text x="212" y="230" class="s">Yes</text><text x="296" y="166" class="s">No</text><text x="212" y="414" class="s">Yes</text><text x="296" y="343" class="s">No</text></svg>`;
    vars.replaceChildren(...['i', 'mark', 'count'].map((k) => h('div', {}, h('b', {}, v[k] == null ? '?' : v[k]), h('span', {}, k))));
    txt.innerHTML = rich(why[n] + (ans ? ` **${ans}.**` : ''));
  };
  root.append(h('div', { class: 'two' }, pic, h('div', {}, h('p', {}, h('b', {}, 'Marks to read: '), marks.join(', ')), vars, txt,
    h('p', { class: 'row' }, btn('Step', () => { if (at < path.length - 1) at++; draw(); if (at === path.length - 1) done(); }, 'go'), btn('Back', () => { if (at) at--; draw(); }, 'chip'), btn('Start again', () => { at = 0; draw(); }, 'quiet')))));
  draw();
};

// Fill in a trace table.
USE.trace = (root, d, done) => {
  const fb = feedback();
  const cells = d.rows.map((r, i) => r.map((_, k) => h('input', { type: 'text', inputmode: 'text', autocomplete: 'off', 'aria-label': `${d.cols[k]}, pass ${i + 1}` })));
  const check = () => {
    let bad = 0;
    let first = '';
    d.rows.forEach((r, i) => r.forEach((v, k) => {
      const ok = norm(cells[i][k].value) === String(v);
      cells[i][k].classList.toggle('bad', !ok);
      cells[i][k].classList.toggle('okay', ok);
      if (!ok) { bad++; first = first || `${d.cols[k]} on pass ${i + 1}`; }
    }));
    if (!bad) { fb.good('Every value is correct. ' + d.end); done(); } else fb.hmm(`${d.rows.length * d.cols.length - bad} of ${d.rows.length * d.cols.length} values are right. Start with **${first}**: a mistake early in a trace affects everything after it.`);
  };
  root.append(h('div', { class: 'two' }, h('pre', { class: 'answer', html: codeLines(d.code, true) }),
    h('div', {}, h('table', { class: 'tracet' }, h('thead', {}, h('tr', {}, h('th', {}, 'Pass'), ...d.cols.map((c) => h('th', { scope: 'col' }, h('code', {}, c))))), h('tbody', {}, ...cells.map((r, i) => h('tr', {}, h('th', { scope: 'row' }, i + 1), ...r.map((c) => h('td', {}, c)))))), h('p', { class: 'row' }, btn('Check trace', check, 'go')))), fb);
};

// Step through a search for the lowest value, deciding at each step.
USE.scan = (root, d, done) => {
  const T = [31.2, 29.8, 30.5, 29.1, 33.0, 30.9];
  let i = 1;
  let best = 0;
  const fb = feedback();
  const strip = h('div', { class: 'strip' });
  const ask = h('p', { class: 'ask' });
  const draw = () => {
    strip.replaceChildren(...T.map((t, k) => h('div', { class: (k === i ? 'now ' : '') + (k === best ? 'best' : '') + (k > i ? ' later' : '') }, h('small', {}, 'Lane ' + (k + 1)), h('b', {}, k > i ? '?' : t.toFixed(1)))));
    ask.innerHTML = i < T.length ? rich(`best is **${T[best].toFixed(1)}**. The program now looks at **${T[i].toFixed(1)}**. Does best change?`) : rich(`The loop has ended. best is **${T[best].toFixed(1)}**, from lane ${best + 1}.`);
    row.hidden = i >= T.length;
  };
  const say2 = (yes) => {
    const real = T[i] < T[best];
    if (yes !== real) return fb.hmm(`Compare them: is ${T[i].toFixed(1)} less than ${T[best].toFixed(1)}? A faster swimmer has a **lower** time.`);
    if (real) best = i;
    fb.good(real ? `Yes. ${T[i].toFixed(1)} is lower, so it becomes the new best.` : `Right. ${T[i].toFixed(1)} is not lower, so best stays the same.`);
    i++;
    if (i === T.length) { fb.good('Five comparisons for six items, and only two changes. The computer never saw all the times at once.'); done(); }
    draw();
  };
  const row = h('p', { class: 'row' }, btn('Yes, change it', () => say2(true), 'chip'), btn('No, keep it', () => say2(false), 'chip'));
  root.append(strip, ask, row, h('p', { class: 'row' }, btn('Start again', () => { i = 1; best = 0; fb.clear(); draw(); }, 'quiet')), fb);
  draw();
};

// A spreadsheet engine with absolute references and lookups.
function calc(src, get) {
  const tok = src.match(/"[^"]*"|\$?[A-Za-z]\$?\d+|[A-Za-z][A-Za-z.]*|\d+\.?\d*|<=|>=|<>|[-+*/^&%(),:<>=]/g) || [];
  if (tok.join('') !== src.replace(/\s+(?=(?:[^"]*"[^"]*")*[^"]*$)/g, '')) throw new Error('That formula cannot be read');
  let i = 0;
  const isRef = (t) => /^\$?[A-Za-z]\$?\d+$/.test(t || '');
  const key = (t) => t.replace(/\$/g, '').toUpperCase();
  const eat = (x) => { if (tok[i] !== x) throw new Error(`A ${x === ')' ? 'closing bracket' : x} is missing`); i++; };
  const num = (x) => {
    if (typeof x === 'boolean') return x ? 1 : 0;
    if (x === '' || x == null) return 0;
    if (isNaN(+x)) throw new Error('A cell holds text where a number is needed');
    return +x;
  };
  const same = (a, b) => (typeof a === 'string' && typeof b === 'string' ? a.toLowerCase() === b.toLowerCase() : a === b);
  const test = (v, c) => {
    const m = String(c).match(/^(<=|>=|<>|<|>|=)?(.*)$/);
    const t = m[2] !== '' && !isNaN(+m[2]) ? +m[2] : m[2];
    if (m[1] && m[1] !== '=' && m[1] !== '<>' && (typeof v !== 'number' || typeof t !== 'number')) return false;
    return { '<': v < t, '>': v > t, '<=': v <= t, '>=': v >= t, '<>': !same(v, t) }[m[1]] ?? same(v, t);
  };
  const flat = (a) => a.flatMap((x) => (x && x.rows ? x.rows.flat() : [x]));
  const ns = (a) => flat(a).filter((x) => typeof x === 'number');
  const add = (a) => a.reduce((x, y) => x + y, 0);
  // As in Excel: a half rounds away from zero, and the last places of a stored decimal do not change the answer.
  const round = (x, k) => { const n = Math.abs(x) * 10 ** k; return Math.sign(x) * Math.round(n * (1 + Number.EPSILON)) / 10 ** k; };
  const some = (n) => { if (num(n) < 0) throw new Error('The number of characters cannot be negative (#VALUE!)'); return Math.trunc(num(n)); };
  const mean = (a) => { if (!a.length) throw new Error('There are no numbers to average (#DIV/0!)'); return add(a) / a.length; };
  const nth = (a, k) => { if (!(k >= 1 && k <= a.length)) throw new Error('There are not that many numbers (#NUM!)'); return a[Math.ceil(k) - 1]; };
  const F = {
    SUM: (...a) => add(ns(a)), AVERAGE: (...a) => mean(ns(a)), MIN: (...a) => (ns(a).length ? Math.min(...ns(a)) : 0), MAX: (...a) => (ns(a).length ? Math.max(...ns(a)) : 0),
    COUNT: (...a) => ns(a).length, COUNTA: (...a) => flat(a).filter((x) => x !== '').length, COUNTBLANK: (a) => flat([a]).filter((x) => x === '').length,
    MEDIAN: (...a) => { const s = ns(a).sort((x, y) => x - y); const m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; },
    LARGE: (a, k) => nth(ns([a]).sort((x, y) => y - x), num(k)), SMALL: (a, k) => nth(ns([a]).sort((x, y) => x - y), num(k)),
    ROUND: (x, k = 0) => round(num(x), num(k)), MOD: (a, b) => { const [x, y] = [num(a), num(b)]; if (!y) throw new Error('A number cannot be divided by zero (#DIV/0!)'); return x - y * Math.floor(x / y); }, SQRT: (a) => Math.sqrt(num(a)), POWER: (a, b) => num(a) ** num(b), QUOTIENT: (a, b) => Math.trunc(num(a) / num(b)),
    IF: (c, a, b = false) => (c ? a : b), AND: (...a) => flat(a).every(Boolean), OR: (...a) => flat(a).some(Boolean), NOT: (a) => !a,
    COUNTIF: (r, c) => flat([r]).filter((v) => test(v, c)).length,
    SUMIF: (r, c, s = r) => { const v = flat([s]); return add(flat([r]).map((x, k) => (test(x, c) && typeof v[k] === 'number' ? v[k] : 0))); },
    // An empty cell is not a zero, so it is left out of the average.
    AVERAGEIF: (r, c, s = r) => { const v = flat([s]); return mean(flat([r]).map((x, k) => (test(x, c) ? v[k] : '')).filter((x) => typeof x === 'number')); },
    ROUNDUP: (x, k = 0) => Math.sign(num(x)) * Math.ceil(Math.abs(num(x)) * 10 ** k - 1e-9) / 10 ** k, ROUNDDOWN: (x, k = 0) => Math.trunc(num(x) * 10 ** k + Math.sign(num(x)) * 1e-9) / 10 ** k,
    'CEILING.MATH': (x, m = 1) => Math.ceil(num(x) / m - 1e-9) * m, 'FLOOR.MATH': (x, m = 1) => Math.floor(num(x) / m + 1e-9) * m,
    'MODE.SNGL': (...a) => { const v = ns(a); const n = (x) => v.filter((y) => y === x).length; const b = v.reduce((x, y) => (n(y) > n(x) ? y : x)); if (n(b) < 2) throw new Error('No value is repeated (#N/A)'); return b; },
    'RANK.EQ': (x, r, up = 0) => 1 + ns([r]).filter((y) => (up ? y < x : y > x)).length,
    FIND: (t, x) => { const k = String(x).indexOf(t); if (k < 0) throw new Error('That text was not found (#VALUE!)'); return k + 1; }, SEARCH: (t, x) => F.FIND(String(t).toLowerCase(), String(x).toLowerCase()),
    DAYS: (a, b) => { const day = (x) => { const m = String(x).match(/^(\d+)\/(\d+)\/(\d{4})$/); if (!m) throw new Error('Write dates as day/month/year'); return Date.UTC(m[3], m[2] - 1, m[1]) / 864e5; }; return day(a) - day(b); },
    VLOOKUP: (v, r, c, near = true) => {
      const rows = r.rows;
      const hit = near ? rows.filter((x) => x[0] !== '' && x[0] <= v).pop() : rows.find((x) => same(x[0], v));
      if (!hit) throw new Error('No match was found (#N/A)');
      return hit[c - 1];
    },
    HLOOKUP: (v, r, c, near = true) => F.VLOOKUP(v, { rows: r.rows[0].map((_, k) => r.rows.map((x) => x[k])) }, c, near),
    MATCH: (v, r, kind = 1) => {
      const list = flat([r]);
      const at = num(kind) === 0 ? list.findIndex((x) => same(x, v)) : list.findLastIndex((x) => x !== '' && x <= v);
      if (at < 0) throw new Error('No match was found (#N/A)');
      return at + 1;
    },
    INDEX: (r, row, col = 1) => {
      const v = r.rows.length === 1 && col === 1 ? r.rows[0][row - 1] : r.rows[row - 1]?.[col - 1];
      if (v === undefined) throw new Error('That position is outside the range (#REF!)');
      return v;
    },
    LEN: (t) => String(t).length, LEFT: (t, n = 1) => String(t).slice(0, some(n)), RIGHT: (t, n = 1) => { const x = String(t); return x.slice(Math.max(0, x.length - some(n))); }, MID: (t, a, n) => String(t).substr(a - 1, n), CONCAT: (...a) => flat(a).join(''),
  };
  const atom = () => {
    const t = tok[i];
    if (t === undefined) throw new Error('The formula stops too early');
    if (t === '(') { i++; const v = cmp(); eat(')'); return v; }
    if (t === '-') { i++; return -num(atom()); }
    if (t[0] === '"') { i++; return t.slice(1, -1); }
    if (/^\d/.test(t)) { i++; let v = +t; if (tok[i] === '%') { i++; v /= 100; } return v; }
    if (isRef(t)) {
      i++;
      if (tok[i] !== ':') return get(key(t));
      const a = key(t);
      const b = key(tok[i + 1] || '');
      if (!isRef(b)) throw new Error('The range is not complete');
      i += 2;
      const rows = [];
      for (let r = +a.slice(1); r <= +b.slice(1); r++) {
        const row = [];
        for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) row.push(get(String.fromCharCode(c) + r));
        rows.push(row);
      }
      return { rows };
    }
    const f = t.toUpperCase();
    if (f === 'TRUE' || f === 'FALSE') { i++; if (tok[i] === '(') { i++; eat(')'); } return f === 'TRUE'; }
    if (Object.hasOwn(F, f)) {
      i++;
      eat('(');
      const a = [];
      while (tok[i] !== ')') {
        const from = i;
        // IF works out only the branch that it needs, so an error in the other branch does no harm.
        try { a.push(cmp()); } catch (e) {
          if (f !== 'IF' || !a.length) throw e;
          a.push({ err: e });
          for (let deep = i = from; i < tok.length && !(deep === from && /^[,)]$/.test(tok[i])); i++) deep += tok[i] === '(' ? 1 : tok[i] === ')' ? -1 : 0;
        }
 if (tok[i] === ',') i++; else if (tok[i] !== ')') throw new Error('A closing bracket or comma is missing');
      }
      i++;
      const v = F[f](...a);
      if (v && v.err) throw v.err;
      return v;
    }
    throw new Error(`${f} is not a function in this small spreadsheet`);
  };
  const pow = () => { let a = atom(); while (tok[i] === '^') { i++; a = num(a) ** num(atom()); } return a; };
  const mul = () => { let a = pow(); while (tok[i] === '*' || tok[i] === '/') { const o = tok[i++]; const b = num(pow()); a = o === '*' ? num(a) * b : num(a) / b; } return a; };
  const sum = () => { let a = mul(); while (tok[i] === '+' || tok[i] === '-') { const o = tok[i++]; const b = num(mul()); a = o === '+' ? num(a) + b : num(a) - b; } return a; };
  const cat = () => { let a = sum(); while (tok[i] === '&') { i++; a = String(a) + String(sum()); } return a; };
  const cmp = () => {
    const a = cat();
    const o = tok[i];
    if (!['<', '>', '<=', '>=', '=', '<>'].includes(o)) return a;
    i++;
    // As in Excel: an empty cell equals 0 beside a number, capital letters do not matter, and any number comes before any text.
    const b = cat();
    const rank = (x) => (typeof x === 'number' ? 0 : typeof x === 'string' ? 1 : 2);
    let [p, q] = [a === '' && typeof b === 'number' ? 0 : a, b === '' && typeof a === 'number' ? 0 : b].map((x) => (typeof x === 'string' ? x.toLowerCase() : x));
    if (rank(p) !== rank(q)) [p, q] = [rank(p), rank(q)];
    return { '<': p < q, '>': p > q, '<=': p <= q, '>=': p >= q, '=': p === q, '<>': p !== q }[o];
  };
  const v = cmp();
  if (i < tok.length) throw new Error('There is something extra at the end');
  return v;
}
function calcAll(cells) {
  const get = (seen) => (k) => {
    const c = cells[k];
    if (c == null || c === '') return '';
    if (c[0] === '=') {
      if (seen.includes(k)) throw new Error('This formula refers to itself');
      return calc(c.slice(1), get([...seen, k]));
    }
    return isNaN(+c) ? c : +c;
  };
  return get([]);
}
USE.grid = (root, d, done) => {
  const cells = {
    A1: 'Discount', B1: '0.1', D1: 'Budget', E1: '500',
    A3: 'Item', B3: 'Unit cost', C3: 'Quantity', D3: 'Cost', E3: 'After discount',
    A4: 'Costume', B4: '18', C4: '12', A5: 'Mask', B5: '3.5', C5: '20', A6: 'Lamp', B6: '25', C6: '4', A7: 'Paint', B7: '6', C7: '5', A8: 'Total',
    A10: 'Lamp',
  };
  const T = (over, k) => { try { return calcAll(Object.assign({}, cells, over))(k); } catch (e) { return NaN; } };
  const near = (a, b) => typeof a === 'number' && Math.abs(a - b) < 0.006;
  const rows = [4, 5, 6, 7];
  const goals = [
    ['D4', 'In **D4**, find the cost of the costumes: `=B4*C4`. Then press **Copy down** to fill D5 to D7.', () => rows.every((r) => near(T({ ['B' + r]: '7', ['C' + r]: '3' }, 'D' + r), 21)), 'The references B4 and C4 are relative, so each row uses its own numbers.'],
    ['E4', 'In **E4**, take off the discount held in B1, then copy down. What must you do to B1 so that it does not move?', () => rows.every((r) => near(T({ ['B' + r]: '10', ['C' + r]: '2', B1: '0.25' }, 'E' + r), 15)), 'With $B$1 fixed, one change to the discount updates every row.'],
    ['E8', 'In **E8**, add up the discounted costs in E4 to E7.', () => near(T({}, 'E8'), rows.reduce((n, r) => n + T({}, 'E' + r), 0)) && T({ C4: '1' }, 'E8') !== T({}, 'E8'), 'SUM also keeps working if a row is changed.'],
    ['E9', 'In **E9**, show "Over" if the total in E8 is more than the budget in E1, and "Within" if it is not.', () => T({ E1: '1' }, 'E9') === 'Over' && T({ E1: '99999' }, 'E9') === 'Within', 'The IF function has three parts: the test, the value if true and the value if false.'],
    ['B10', 'In **B10**, look up the unit cost of the item named in A10: `=VLOOKUP(A10,A4:C7,2,FALSE)`.', () => near(T({ A10: 'Mask' }, 'B10'), 3.5) && near(T({ A10: 'Paint' }, 'B10'), 6), 'Change A10 to Mask, and the answer follows. FALSE asks for an exact match.'],
  ];
  const tips = { D4: 'Type `=B4*C4`, press Enter, then Copy down.', E4: 'One way: `=D4*(1-$B$1)`. The $ signs stop B1 from changing when you copy.', E8: 'Type `=SUM(E4:E7)`.', E9: 'Type `=IF(E8>E1,"Over","Within")`.', B10: 'Copy the example exactly, including the brackets and commas.' };
  let g = 0;
  let sel = 'D4';
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const table = h('table', { class: 'sheet' });
  const bar = h('input', { id: 'gx', type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Contents of the selected cell' });
  const tag = h('label', { for: 'gx' });
  const show = (v) => (typeof v === 'number' ? (!Number.isFinite(v) ? 'Error' : Number.isInteger(v) ? String(v) : String(Math.round(v * 100) / 100)) : typeof v === 'boolean' ? String(v).toUpperCase() : v);
  const draw = () => {
    const get = calcAll(cells);
    table.replaceChildren(h('thead', {}, h('tr', {}, h('th', {}), ...'ABCDE'.split('').map((c) => h('th', { scope: 'col' }, c)))), h('tbody', {}, ...Array.from({ length: 10 }, (_, k) => k + 1).map((n) => h('tr', {}, h('th', { scope: 'row' }, n), ...'ABCDE'.split('').map((c) => {
      const k = c + n;
      let v;
      try { v = show(get(k)); } catch (e) { v = 'Error'; }
      return h('td', { class: (k === sel ? 'sel ' : '') + (n === 3 || c === 'A' || k === 'D1' ? 'hd ' : '') + (v === 'Over' ? 'no' : v === 'Within' ? 'yes' : '') }, h('button', { type: 'button', 'aria-label': `${k}: ${v === '' ? 'empty' : v}`, onclick: () => choose(k) }, v));
    })))));
    tag.textContent = sel;
  };
  const choose = (k) => { sel = k; bar.value = cells[k] || ''; draw(); };
  const step = () => {
    let last = '';
    while (g < goals.length && goals[g][2]()) { last = goals[g][3]; g++; }
    if (last) fb.good(last);
    if (g === goals.length) { ask.innerHTML = rich('**Budget complete.** Try a discount of 0.3, or change a quantity until the club goes over budget.'); done(); } else ask.innerHTML = rich(`**Task ${g + 1} of ${goals.length}.** ` + goals[g][1]);
    return last;
  };
  const enter = () => {
    const v = bar.value.trim().replace(/[\u201c\u201d]/g, '"');
    cells[sel] = v;
    draw();
    fb.clear();
    if (v[0] === '=') { try { calcAll(cells)(sel); } catch (e) { fb.hmm(e.message.replace(/</g, '&lt;') + '.'); return; } }
    if (!step() && g < goals.length && sel === goals[g][0]) {
      if (v[0] !== '=') fb.hmm('Start with `=` so that the cell calculates. A typed number would not change when the data does.');
      else if (sel === 'D4' || sel === 'E4') fb.hmm('Now press Copy down, then check every row.');
      else fb.hmm(tips[sel]);
    }
  };
  const copy = () => {
    const c = sel[0];
    const r = +sel.slice(1);
    const src = cells[sel] || '';
    if (src[0] !== '=' || r < 4 || r > 6) return fb.hmm('Select a cell in rows 4 to 6 that holds a formula, then copy it down.');
    for (let n = r + 1; n <= 7; n++) cells[c + n] = src.replace(/(\$?[A-Za-z])(\$?)(\d+)/g, (m, a, dl, x) => a + dl + (dl ? x : +x + n - r));
    draw();
    fb.clear();
    if (!step() && c === 'E') fb.hmm(`Look at E5: it now holds \`${cells.E5}\`. Has the reference to the discount moved?`);
  };
  bar.addEventListener('keydown', (e) => { if (e.key === 'Enter') enter(); });
  root.append(ask, h('div', { class: 'fx' }, tag, bar, btn('Enter', enter, 'go'), btn('Copy down', copy, 'chip')), h('div', { class: 'scroll' }, table), h('p', { class: 'row' }, btn('Give me a hint', () => { if (g < goals.length) fb.hmm(tips[goals[g][0]]); }, 'quiet')), fb);
  choose('D4');
  step();
};

// Cut cables and see who can still communicate.
USE.topo = (root, d, done) => {
  const names = ['Gate', 'Scanner', 'Belt', 'Kiosk', 'Screen'];
  const pos = names.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [210 + 150 * Math.cos(a), 178 + 135 * Math.sin(a)]; });
  let kind = 'star';
  let cut;
  let dead;
  const tried = new Set();
  const fb = feedback();
  const pic = h('div', { class: 'stage fig' });
  const links = () => (kind === 'star' ? names.map((_, i) => [i, 5]) : names.flatMap((_, i) => names.map((_n, j) => [i, j]).filter(([a, b]) => a < b)));
  const P = (k) => (k === 5 ? [210, 178] : pos[k]);
  const groups = () => {
    const L = links().filter((_, i) => !cut.has(i) && !(kind === 'star' && dead));
    const g = [0, 1, 2, 3, 4, 5];
    for (let r = 0; r < 6; r++) for (const [a, b] of L) g[a] = g[b] = Math.min(g[a], g[b]);
    const size = {};
    for (let i = 0; i < 5; i++) size[g[i]] = (size[g[i]] || 0) + 1;
    return { g, main: Object.keys(size).reduce((a, b) => (size[b] > size[a] ? b : a)), size };
  };
  const tap = (el, f) => { el.addEventListener('click', f); el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); };
  const draw = (focus) => {
    const { g, main, size } = groups();
    const off = (i) => (size[main] === 1 || String(g[i]) !== main);
    pic.innerHTML = `<svg viewBox="0 0 420 340" role="group" aria-label="${kind} network">${links().map(([a, b], i) => { const [x, y] = P(a); const [u, w] = P(b); const c = cut.has(i); return `<g data-i="${i}" tabindex="0" role="button" aria-pressed="${c}" aria-label="Cable from ${names[a]} to ${b === 5 ? 'the switch' : names[b]}${c ? ', cut' : ''}"><path d="M${x} ${y}L${u} ${w}" class="hit"/><path d="M${x} ${y}L${u} ${w}" class="cable ${c ? 'cut' : ''}"/></g>`; }).join('')}
      ${kind === 'star' ? `<g data-i="sw" tabindex="0" role="button" aria-pressed="${dead}" aria-label="Switch${dead ? ', failed' : ''}"><rect x="170" y="156" width="80" height="44" rx="8" class="node ${dead ? 'off' : 'hub'}"/><text x="210" y="184" class="mid b ${dead ? '' : 'lt'}">Switch</text></g>` : ''}
      ${names.map((n, i) => `<rect x="${pos[i][0] - 46}" y="${pos[i][1] - 21}" width="92" height="42" rx="21" class="node ${off(i) ? 'off' : ''}"/><text x="${pos[i][0]}" y="${pos[i][1] + 6}" class="mid b">${n}</text>`).join('')}</svg>`;
    pic.querySelectorAll('[data-i]').forEach((el) => tap(el, () => {
      const i = el.dataset.i;
      if (i === 'sw') dead = !dead;
      else if (cut.has(+i)) cut.delete(+i);
      else cut.add(+i);
      tried.add(kind);
      draw(i);
      report();
    }));
    if (focus != null) pic.querySelector(`[data-i="${focus}"]`).focus();
  };
  const report = () => {
    const { main, size } = groups();
    const n = size[main] === 1 ? 5 : 5 - size[main];
    const c = cut.size;
    if (dead) fb.hmm('**The switch has failed, so nothing can communicate.** The star has a single point of failure. Airports keep a second switch ready.');
    else if (!c) fb.good('Everything is connected.');
    else if (kind === 'star') fb.hmm(`${c === 1 ? 'One cable is' : c + ' cables are'} cut, and ${n === 5 ? 'no device can' : n === 1 ? 'one device cannot' : n + ' devices cannot'} communicate. Each cable in a star serves one device.`);
    else if (!n) fb.good(`${c === 1 ? 'One cable is' : c + ' cables are'} cut, and every device can still communicate by another path. Keep cutting.`);
    else fb.hmm(`It took ${c} cuts to isolate ${n === 5 ? 'every device' : n === 1 ? 'one device' : n + ' devices'}. Compare that with the star.`);
    if (tried.size === 2) done();
  };
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Topology' }, ...[['star', 'Star'], ['mesh', 'Full mesh']].map(([k, n]) => h('button', { type: 'button', 'aria-pressed': k === kind ? 'true' : 'false', onclick: (e) => { seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); kind = k; start(); } }, n)));
  const start = () => { cut = new Set(); dead = false; fb.clear(); draw(); };
  root.append(h('p', { class: 'row' }, seg, btn('Repair everything', start, 'quiet')), pic, fb);
  start();
};

// Two-dimensional parity.
USE.parity = (root, d, done) => {
  let G;
  let bad;
  let won = 0;
  const fb = feedback();
  const grid = h('div', { class: 'pgrid' });
  const make = () => {
    const D = Array.from({ length: 4 }, () => Array.from({ length: 4 }, () => rand(0, 1)));
    G = D.map((r) => [...r, r.reduce((a, b) => a ^ b, 0)]);
    G.push(G[0].map((_, c) => G.reduce((a, r) => a ^ r[c], 0)));
    bad = [rand(0, 3), rand(0, 3)];
    G[bad[0]][bad[1]] ^= 1;
    fb.clear();
    draw();
  };
  const draw = (fixed) => {
    grid.replaceChildren(...G.flatMap((r, y) => r.map((v, x) => h('button', { type: 'button', class: (x === 4 || y === 4 ? 'p' : '') + (fixed && y === bad[0] && x === bad[1] ? ' fixed' : ''), 'aria-label': `Row ${y + 1}, column ${x + 1}: ${v}`, onclick: () => {
      if (fixed) return;
      if (y === bad[0] && x === bad[1]) {
        G[y][x] ^= 1;
        won++;
        draw(true);
        fb.good('Found. Its row and its column both had an odd number of 1s, and they cross at this bit. Flip it back, and the data is **corrected** without being sent again.');
        done();
      } else {
        const ro = G[y].reduce((a, b) => a + b, 0);
        const co = G.reduce((a, q) => a + q[x], 0);
        fb.hmm(`Row ${y + 1} has ${ro} 1s (${ro % 2 ? 'odd' : 'even'}) and column ${x + 1} has ${co} (${co % 2 ? 'odd' : 'even'}). Look for the row **and** the column that are odd.`);
      }
    } }, v))));
  };
  root.append(grid, h('p', { class: 'small' }, 'Shaded cells are parity bits.'), h('p', { class: 'row' }, btn('New grid', make, 'chip')), fb);
  root.answer = () => bad; // used by the tests
  make();
};

// Put the devices of a home network in order.
USE.wire = (root, d, done) => {
  const order = ['Modem', 'Router', 'Switch', 'NIC in the desktop'];
  const why = ['The modem comes first. It converts the provider\'s signal.', 'The router joins the home LAN to the internet and forwards packets between them.', 'The switch gives several wired devices a connection to the router.', 'The NIC is inside the computer, so it is last. A wireless access point would connect to the router or the switch.'];
  let n = 0;
  const fb = feedback();
  const line = h('ol', { class: 'chain' });
  const tray = h('div', { class: 'tray' });
  const draw = () => line.replaceChildren(h('li', { class: 'end' }, 'Internet'), ...order.map((o, i) => h('li', { class: i < n ? 'on' : '' }, i < n ? o : '?')), h('li', { class: 'end' }, 'Desktop in the study'));
  const start = () => {
    n = 0;
    fb.clear();
    draw();
    tray.replaceChildren(...shuffle(order).map((o) => btn(o, (e) => {
      if (o === order[n]) {
        e.currentTarget.remove();
        fb.good(why[n]);
        n++;
        draw();
        if (n === 4) { fb.good(why[3] + ' **The desktop is online.**'); done(); }
      } else fb.hmm(n === 0 ? 'What must happen to the provider\'s signal before anything else can use it?' : n === 1 ? 'Something must join two different networks here.' : 'Which device shares one connection among several wired devices?');
    }, 'chip')));
  };
  root.append(line, tray, h('p', { class: 'row' }, btn('Start again', start, 'quiet')), fb);
  start();
};

// Weigh arguments for a decision. No single right answer.
USE.weigh = (root, d, done) => {
  const A = [['Shorter queues at busy times', 1, 'customers in a hurry'], ['Lower running costs', 1, 'the supermarket'], ['Cashiers may lose their jobs', -1, 'staff'], ['Hard to use for people with low vision', -1, 'some customers'], ['Staff can be retrained to help customers', 1, 'staff'], ['Less human contact for people who live alone', -1, 'some customers']];
  const w = A.map(() => 0);
  const out = h('p', { class: 'fb', role: 'status' });
  const beam = h('div', { class: 'beam', 'aria-hidden': 'true' }, h('i'));
  const show = () => {
    const t = w.reduce((n, x, i) => n + x * A[i][1], 0);
    const used = w.filter(Boolean).length;
    beam.firstChild.style.left = 50 + t * 5.5 + '%';
    if (used < 3) { out.textContent = 'Give a weight to at least three arguments.'; return; }
    const who = [...new Set(A.filter((_, i) => !w[i]).map((x) => x[2]))];
    out.innerHTML = rich(`Your weights lean **${t > 1 ? 'towards machines only' : t < -1 ? 'towards keeping cashiers' : 'neither way'}**. ` + (who.length ? `You gave no weight to some arguments about: ${who.join(', ')}. What would they say? ` : 'You considered every group. ') + 'Could a third option, such as keeping one staffed counter, answer the strongest concern?');
    done();
  };
  root.append(h('div', { class: 'weigh' }, ...A.map(([t, s], i) => h('div', {}, h('span', { id: 'w' + i }, t, h('small', {}, s > 0 ? ' For' : ' Against')), (() => {
    const seg = h('div', { class: 'seg', role: 'group', 'aria-labelledby': 'w' + i }, ...['None', 'Some', 'Strong'].map((n, k) => h('button', { type: 'button', 'aria-pressed': k ? 'false' : 'true', onclick: (e) => { w[i] = k; seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); show(); } }, n)));
    return seg;
  })()))), h('p', { class: 'ends' }, h('span', {}, 'Keep cashiers'), h('span', {}, 'Machines only')), beam, out);
  show();
};

// Nearest neighbours on two features.
USE.knn = (root, d, done) => {
  const B = [[2.1, 13, 0], [2.4, 15, 0], [2.6, 12.4, 0], [2.9, 14.2, 0], [3.1, 16, 0], [2.3, 17, 0], [3.9, 15.6, 0], [3.6, 18, 1], [4.2, 19.4, 1], [4.6, 17.4, 1], [5.1, 20, 1], [4.9, 18.6, 1], [5.5, 17.8, 1], [3.4, 20.2, 1]];
  const N = ['plover', 'sandpiper'];
  const X = (v) => 60 + (v - 1.5) / 4.5 * 420;
  const Y = (v) => 330 - (v - 11) / 11 * 300;
  let p = [4.0, 16.4];
  let k = 1;
  const seen = new Set();
  const pic = h('div', { class: 'stage fig plot' });
  const txt = h('p', { class: 'note', role: 'status' });
  const draw = () => {
    const D = B.map((b) => ({ b, d: Math.hypot(X(b[0]) - X(p[0]), Y(b[1]) - Y(p[1])) })).sort((a, b) => a.d - b.d).slice(0, k);
    const v = D.filter((x) => x.b[2]).length;
    const r = v * 2 > k ? 1 : 0;
    pic.innerHTML = `<svg viewBox="0 0 500 385" role="img" aria-label="Chart of beak length against wing length"><path d="M60 20V330H485" class="ax"/>
      ${[2, 3, 4, 5, 6].map((t) => `<text x="${X(t)}" y="350" class="mid s">${t}</text>`).join('')}${[12, 14, 16, 18, 20].map((t) => `<text x="50" y="${Y(t) + 5}" text-anchor="end" class="s">${t}</text>`).join('')}
      <text x="270" y="376" class="mid s">Beak length (cm)</text><text transform="translate(18 175) rotate(-90)" class="mid s">Wing length (cm)</text>
      ${D.map((x) => `<path d="M${X(p[0])} ${Y(p[1])}L${X(x.b[0])} ${Y(x.b[1])}" class="vote"/>`).join('')}
      ${B.map((b) => (b[2] ? `<path d="M${X(b[0])} ${Y(b[1]) - 11}l11 19h-22z" class="k1"/>` : `<circle cx="${X(b[0])}" cy="${Y(b[1])}" r="9" class="k0"/>`)).join('')}
      <circle cx="${X(p[0])}" cy="${Y(p[1])}" r="13" class="me"/><text x="${X(p[0])}" y="${Y(p[1]) + 6}" class="mid b dk">?</text></svg>`;
    txt.innerHTML = rich(`Beak ${p[0].toFixed(1)} cm, wing ${p[1].toFixed(1)} cm. With **k = ${k}**, ${k - v} ${k - v === 1 ? 'vote' : 'votes'} for plover and ${v} for sandpiper. The model says **${N[r]}**.` + (seen.size > 1 ? ' Can you find a place where changing k changes the answer?' : ''));
  };
  const move = (dx, dy) => { p = [Math.min(5.9, Math.max(1.6, p[0] + dx)), Math.min(21.6, Math.max(11.2, p[1] + dy))]; draw(); };
  pic.addEventListener('click', (e) => {
    const r = pic.querySelector('svg').getBoundingClientRect();
    const [x, y] = [(e.clientX - r.left) / r.width * 500, (e.clientY - r.top) / r.height * 385];
    p = [Math.min(5.9, Math.max(1.6, 1.5 + (x - 60) / 420 * 4.5)), Math.min(21.6, Math.max(11.2, 11 + (330 - y) / 300 * 11))];
    draw();
  });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Value of k' }, ...[1, 3, 5].map((n) => h('button', { type: 'button', 'aria-pressed': n === k ? 'true' : 'false', onclick: (e) => { k = n; seen.add(n); seg.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b === e.currentTarget)); draw(); if (seen.size > 1) done(); } }, 'k = ' + n)));
  root.append(h('div', { class: 'two' }, pic, h('div', {}, seg, txt, h('p', { class: 'key' }, h('i', { class: 'kc' }), 'Plover', h('i', { class: 'kt' }), 'Sandpiper'),
    h('p', { class: 'row' }, btn('Shorter beak', () => move(-0.2, 0), 'mini'), btn('Longer beak', () => move(0.2, 0), 'mini'), btn('Shorter wing', () => move(0, -0.5), 'mini'), btn('Longer wing', () => move(0, 0.5), 'mini')), h('p', { class: 'small' }, 'The measurements are invented for this exercise.'))));
  draw();
};

// Choose a slice of a word.
USE.slice = (root, d, done) => {
  const word = 'ORIENTATION';
  const goals = ['ENT', 'ORIENT', 'TATION'];
  let g = 0;
  let a = 1;
  let b = 4;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const strip = h('div', { class: 'letters' });
  const code = h('pre', { class: 'answer', role: 'status' });
  const draw = () => {
    strip.replaceChildren(...word.split('').map((c, i) => h('div', { class: i >= a && i < b ? 'in' : '' }, h('b', {}, c), h('small', {}, i))));
    code.innerHTML = paintPython(`word = "${word}"\nword[${a}:${b}]      # gives "${word.slice(a, b)}"`);
    ask.innerHTML = rich(g < 3 ? `**Badge ${g + 1} of 3.** Set the slice to give **${goals[g]}**.` : '**All three badges printed.** What does the slice give when start and stop are equal?');
  };
  const set = (which, by) => {
    if (which === 'a') a = Math.max(0, Math.min(word.length, a + by));
    else b = Math.max(0, Math.min(word.length, b + by));
    fb.clear();
    draw();
  };
  const step = (k, n) => h('div', { class: 'stepper' }, h('b', {}, n), btn('−', () => set(k, -1), 'mini'), btn('+', () => set(k, 1), 'mini'));
  const [s1, s2] = [step('a', 'Start'), step('b', 'Stop')];
  [[s1, 'Start'], [s2, 'Stop']].forEach(([s, n]) => { s.children[1].setAttribute('aria-label', n + ' down'); s.children[2].setAttribute('aria-label', n + ' up'); });
  const check = () => {
    if (g > 2) return;
    const got = word.slice(a, b);
    if (got === goals[g]) {
      fb.good(`word[${a}:${b}] gives ${got}. The number of letters is ${b} − ${a} = ${b - a}.`);
      g++;
      if (g === 3) done();
      draw();
    } else fb.hmm(got === goals[g].slice(0, -1) ? 'One letter short. The slice stops **before** the stop index.' : `That gives "${got}". Find the index of the first letter you need, then the index just after the last one.`);
  };
  root.append(ask, strip, h('p', { class: 'row' }), code, h('p', { class: 'row' }, btn('Print badge', check, 'go')), fb);
  root.children[2].append(s1, s2);
  draw();
};

// Follow a program with a function: press the line that runs next.
USE.calls = (root, d, done) => {
  const code = ['def to_dollars(ringgit):', '    dollars = ringgit / 3.20', '    return round(dollars, 2)', '', 'shoes = to_dollars(160)', 'lunch = to_dollars(48)', 'print(shoes, lunch)'];
  // [line, what the main program has stored, what the function has stored (null: it is not running), what happened]
  const run = [
    [1, {}, null, 'Python reads the definition and remembers the name `to_dollars`. It does **not** run lines 2 and 3 yet.'],
    [5, {}, { ringgit: 160 }, 'Line 5 calls the function. 160 goes into the parameter `ringgit`. Line 5 must wait for the answer.'],
    [2, {}, { ringgit: 160, dollars: 50 }, '`dollars` is a local variable. It exists only inside this call.'],
    [3, { shoes: 50 }, null, 'The function sends back 50.0. Its local variables are gone, and line 5 stores the answer in `shoes`.'],
    [6, { shoes: 50 }, { ringgit: 48 }, 'Line 6 calls the same function with a new value. This time `ringgit` is 48.'],
    [2, { shoes: 50 }, { ringgit: 48, dollars: 15 }, 'The same steps run again, with a new `dollars`.'],
    [3, { shoes: 50, lunch: 15 }, null, 'The function sends back 15.0, and line 6 stores it in `lunch`.'],
    [7, { shoes: 50, lunch: 15 }, null, 'The program shows `50.0 15.0`. Seven lines of code, but Python went into the function twice.'],
  ];
  const why = (want, got) => {
    if (want === 1) return 'Python starts at the top.';
    if (want === 5) return 'Lines 2 and 3 belong to the function, and nothing has called it yet. Find the first line after the function.';
    if (want === 2) return got === 1 ? 'The definition has been read already. The call goes straight to the first line **inside** the function.' : 'The line that called the function is waiting. Go to the first line **inside** the function.';
    if (want === 3) return 'The function has not finished. Go to its next line.';
    return got < 4 ? 'The function has returned, so Python goes back to the main program.' : `Line ${want === 6 ? 5 : 6} has finished. Go to the line below it.`;
  };
  let at = 0;
  const fb = feedback();
  const view = h('div', { class: 'answer hl calls' });
  const names = h('div', { class: 'callsee', role: 'status' });
  const show = (o) => (Object.keys(o).length ? h('ul', {}, ...Object.entries(o).map(([k, v]) => h('li', {}, h('code', {}, `${k} = ${v}${k === 'ringgit' ? '' : '.0'}`)))) : h('p', {}, 'nothing yet'));
  const draw = () => {
    const now = run[at - 1];
    view.replaceChildren(...code.map((t, i) => (t ? h('button', { type: 'button', class: now && now[0] === i + 1 ? 'on' : '', disabled: at === run.length, 'aria-label': `Line ${i + 1}: ${t.trim()}`, onclick: () => press(i + 1) }, h('i', { 'aria-hidden': 'true' }, i + 1), h('code', { html: paintPython(t).trimEnd() })) : h('p', { class: 'gapline', 'aria-hidden': 'true' }))));
    names.replaceChildren(h('div', {}, h('b', {}, 'Main program'), show(now ? now[1] : {})), h('div', { class: now && now[2] ? '' : 'off' }, h('b', {}, 'Inside to_dollars'), now && now[2] ? show(now[2]) : h('p', {}, 'not running')));
  };
  const press = (n) => {
    const want = run[at][0];
    if (n !== want) return fb.hmm(why(want, n));
    at++;
    draw();
    fb.good(run[at - 1][3]);
    if (at === run.length) { again.hidden = false; done(); } else view.children[n - 1].focus({ preventScroll: true });
  };
  const again = btn('Go through it again', () => { at = 0; again.hidden = true; fb.clear(); draw(); }, 'quiet');
  again.hidden = true;
  root.append(view, names, fb, h('p', { class: 'row' }, again));
  draw();
};

// Move the time and watch which lines of the program run.
USE.park = (root, d, done) => {
  const goals = [['Find the **longest** stay that is free.', 10], ['Find the **longest** stay that costs $1.80.', 90], ['Find the **shortest** stay that costs $2.40.', 91]];
  let g = 0;
  let m = 45;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const cost = (x) => (x <= 10 ? 0 : Math.floor((x + 29) / 30) * 0.6);
  const lines = ['if minutes <= 10:', '    charge = 0', 'else:', '    half_hours = (minutes + 29) // 30', '    charge = half_hours * 0.60'];
  const code = h('div', { class: 'answer hl' });
  const bar = h('div', { class: 'slots30' });
  const out = h('div', { class: 'numbers' });
  const range = h('input', { type: 'range', min: 1, max: 150, value: m, id: 'mins', oninput: () => { m = +range.value; fb.clear(); draw(); } });
  const draw = () => {
    range.value = m;
    const on = m <= 10 ? [0, 1] : [0, 2, 3, 4];
    code.replaceChildren(...lines.map((t, i) => h('code', { class: on.includes(i) ? 'on' : '', html: paintPython(t).trimEnd() })));
    bar.replaceChildren(...Array.from({ length: 5 }, (_, i) => h('div', {}, h('i', { style: `width:${Math.max(0, Math.min(1, (m - i * 30) / 30)) * 100}%` }), h('span', {}, (i + 1) * 30))));
    out.replaceChildren(...[[m, 'minutes parked'], [m <= 10 ? 'free' : Math.floor((m + 29) / 30), m <= 10 ? 'first branch' : 'half hours started'], ['$' + cost(m).toFixed(2), 'charge']].map(([a, b]) => h('div', {}, h('b', {}, a), h('span', {}, b))));
    ask.innerHTML = rich(g < 3 ? `**Challenge ${g + 1} of 3.** ${goals[g][0]}` : '**All three boundaries found.** These are the values to use as boundary test data.');
  };
  const nudge = (x) => { m = Math.max(1, Math.min(150, m + x)); fb.clear(); draw(); };
  const check = () => {
    if (g > 2) return;
    if (m === goals[g][1]) {
      fb.good(['10 minutes is still free, because the test is <= 10. At 11 the else branch runs.', 'At 90 minutes, exactly three half hours have started.', 'One more minute starts a fourth half hour. That is why drivers watch the clock.'][g]);
      g++;
      if (g === 3) done();
      draw();
    } else fb.hmm(cost(m) === cost(goals[g][1]) ? `The charge is right, but the stay is not the ${g === 2 ? 'shortest' : 'longest'}. Move one minute at a time.` : 'That stay has a different charge. Watch the charge as you move.');
  };
  root.append(ask, h('label', { for: 'mins' }, h('b', {}, 'Minutes parked')), range, h('p', { class: 'row' }, btn('1 minute less', () => nudge(-1), 'mini'), btn('1 minute more', () => nudge(1), 'mini')), bar, out, code, h('p', { class: 'small' }, 'Highlighted lines run for this stay.'), h('p', { class: 'row' }, btn('Check my answer', check, 'go')), fb);
  draw();
};

// Reach a target list by choosing statements.
USE.lister = (root, d, done) => {
  const goals = [[['okra', 'mint'], 1], [['okra', 'pandan'], 2], [['mint', 'pandan'], 3]];
  const ops = [
    ['basket.append("pandan")', (l) => l.push('pandan')],
    ['basket[0] = "mint"', (l) => { if (!l.length) throw Error(); l[0] = 'mint'; }],
    ['basket[1] = "mint"', (l) => { if (l.length < 2) throw Error(); l[1] = 'mint'; }],
    ['del basket[0]', (l) => { if (!l.length) throw Error(); l.shift(); }],
    ['del basket[1]', (l) => { if (l.length < 2) throw Error(); l.splice(1, 1); }],
  ];
  let g = 0;
  let L;
  let log;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const view = h('div', { class: 'letters wide' });
  const code = h('pre', { class: 'answer', role: 'status' });
  const draw = () => {
    view.replaceChildren(...L.map((x, i) => h('div', { class: 'in' }, h('b', {}, x), h('small', {}, i))));
    if (!L.length) view.append(h('p', {}, 'The list is empty.'));
    code.innerHTML = paintPython(['basket = ["okra", "chilli"]', ...log].join('\n'));
    ask.innerHTML = rich(g < 3 ? `**Target ${g + 1} of 3.** Change the list to \`["${goals[g][0].join('", "')}"]\`. It can be done in ${goals[g][1]} ${goals[g][1] === 1 ? 'statement' : 'statements'}.` : '**All targets reached.** Notice that deleting an item moves every later item down by one index.');
  };
  const start = () => { L = ['okra', 'chilli']; log = []; draw(); };
  const run = ([t, f]) => {
    fb.clear();
    try { f(L); } catch (e) { return fb.hmm(`\`${t}\` causes an **IndexError**: the list has no item at that index.`); }
    log.push(t);
    draw();
    if (g < 3 && L.join() === goals[g][0].join()) {
      const best = goals[g][1];
      fb.good(`Target reached in ${log.length} ${log.length === 1 ? 'statement' : 'statements'}.${log.length > best ? ` It is possible in ${best}.` : ''}` + (g < 2 ? ' The list has been reset for the next target.' : ''));
      g++;
      if (g === 3) { done(); draw(); } else start();
    } else if (log.length > 7) fb.hmm('That is a long program. Press Start again and plan the steps first.');
  };
  root.append(ask, view, h('div', { class: 'row ops' }, ...ops.map((o) => h('button', { type: 'button', class: 'chip', onclick: () => run(o) }, h('code', {}, o[0])))), code, h('p', { class: 'row' }, btn('Start again', () => { fb.clear(); start(); }, 'quiet')), fb);
  start();
};

/* ---------- Pages ---------- */
const partsOf = (t) => [...(t.body.some((x) => x.b.some((y) => y.use)) ? ['read'] : []), 'quick', ...(t.drill ? ['drill'] : []), ...(t.lab ? ['lab'] : []), 'marks'];
const partOk = (t, p) => {
  const s = topState(t.id);
  return p === 'read' ? Object.keys(s.did).length >= t.body.flatMap((x) => x.b).filter((x) => x.use).length : p === 'quick' ? s.quick >= 4 : p === 'drill' ? drillDone(t) : p === 'lab' ? !!s.lab : s.marks >= t.exam.reduce((n, x) => n + x.s.length, 0) / 2;
};
const PNAMES = { read: 'Interactives', quick: 'Quick check', drill: 'Practice', ...(TOPICS.some((t) => t.lab) ? { lab: 'Python' } : {}), marks: 'Structured questions (self-marked)' };
// Each level has its own folder and sets LEVEL. The G3 course, at the top of the site, does not need to.
// The home picture of each level. G1, G2 and G3 share one layout on purpose, so that no level looks above another.
const HERO_ALT = {
  g1: 'In a school design studio, Kaya arranges painted scene cards for her own sea turtle game, while Otah the otter watches',
  g2: 'In a school workshop, Kaya connects a wire between a small windmill she built and a circuit board, while Otah the otter watches',
  g3: 'In a library at sunset, Kaya plans a program by joining coloured cards with string beside a laptop, while Otah the otter watches',
  h2: 'In a study space in the evening, an older Kaya draws a network of linked circles on a glass board, while Otah the otter watches',
};
const LV = window.LEVEL || { name: 'G3', root: '' };
const topicPct = (t) => Math.round(partsOf(t).filter((p) => partOk(t, p)).length / partsOf(t).length * 100);

function block(b, t) {
  if (typeof b === 'string') return para(b);
  if (b.ul || b.ol) return h(b.ul ? 'ul' : 'ol', { class: 'pts-list' }, ...(b.ul || b.ol).map((x) => h('li', { html: rich(x) })));
  if (b.code) return h('pre', { class: 'answer', html: codeLines(b.code, true) });
  if (b.blocks) return blockView(b.blocks);
  if (b.key) return h('p', { class: 'keypt', html: '<b>Key point.</b> ' + rich(b.key) });
  if (b.table) {
    const [heads, ...rows] = b.table;
    return h('div', { class: 'scroll' }, h('table', { class: b.plain ? 'plain' : 'stack ref' }, h('thead', {}, h('tr', {}, ...heads.map((x) => (x === '' ? h('td', {}) : h('th', { scope: 'col' }, x))))), // a blank corner is a plain cell, not a heading with no words
      h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((c, i) => h('td', { 'data-l': heads[i] || '' }, h('span', { html: rich(c) }))))))));
  }
  if (b.ex) return h('div', { class: 'worked' }, h('p', { class: 'wh' }, 'Worked example'), para(b.ex.q), h('details', {}, h('summary', {}, 'Try it, then show the steps'), h('ol', {}, ...b.ex.steps.map((s) => h('li', { html: rich(s) }))), para('**Answer:** ' + b.ex.a)));
  const box = h('div', { class: 'act' });
  USE[b.use](box, b.d, () => { topState(t.id).did[b.title] = 1; store.save(); }, t.id);
  return h('section', { class: 'lab-box', 'data-use': b.use }, h('h3', {}, b.title), para(b.intro), box);
}

function topicPage(t) {
  const i = TOPICS.indexOf(t);
  const c = CASES[t.id];
  const n = i + 1;
  const parts = [
    ...t.body.map((s, k) => ['s' + k, `${n}.${k + 1}`, s.h, s.b.map((b) => block(b, t))]),
    ['quick', '', 'Quick check', [para('Five questions, with an explanation for each.'), h('div', {})]],
    ...(t.drill ? [['drill', '', 'Practice', [para('These questions use new numbers every time, so you can practise as often as you like.'), h('div', { class: 'lab-box' })]]] : []),
    ...(t.lab ? [['lab', '', 'Python task', [h('div', { class: 'act' })]]] : []),
    ['exam', '', 'Structured questions', [para('Write your answer, then mark it yourself. The number in brackets shows the marks. Your answers and ticks are saved in this browser.'), h('div', {})]],
    ['terms', '', 'Key terms', [h('dl', { class: 'terms' }, ...t.terms.flatMap(([a, b, note]) => [h('dt', {}, a), h('dd', {}, b, termNote(note))]))]],
  ];
  const put = (id) => parts.find((p) => p[0] === id)[3].at(-1);
  quickCheck(put('quick'), t.quick, t.id);
  if (t.drill) drill(put('drill'), t.drill, t.id);
  // A lab has its own `id` when it replaced an older one, or its own `sid` when it came from another topic, so that saved code stays with its task.
  if (t.lab) codeLab(put('lab'), t.lab, () => { topState(t.id).lab = 1; store.save(); }, t.lab.sid || 't-' + t.id + (t.lab.id ? '-' + t.lab.id : ''));
  if (t.more) {
    const box = h('div', { class: 'act' });
    parts.find((p) => p[0] === 'lab')[3].push(h('h3', { class: 'gap' }, 'One more, for extra practice'), box);
    codeLab(box, t.more, () => {}, t.more.sid);
  }
  examSet(put('exam'), t.exam, t.id);
  const jump = (id) => (e) => { e.preventDefault(); const el = document.getElementById('c-' + id); el.scrollIntoView(); el.focus({ preventScroll: true }); const m = e.currentTarget.closest('details'); if (m && innerWidth < 1101) m.open = false; };
  const toc = h('details', { class: 'toc', open: innerWidth > 1100 }, h('summary', {}, 'On this page'), h('ol', {}, ...parts.map(([id, no, name]) => h('li', {}, h('a', { href: '#topic-' + t.id, onclick: jump(id) }, no ? no + ' ' : '', name)))));
  const think = h('p', { class: 'think', hidden: true, html: rich(c.a) });
  const prev = TOPICS[i - 1];
  const next = TOPICS[i + 1];
  const st = LV.root ? null : byId(t.story);
  return [
    h('header', { class: 'c-head' }, h('div', { class: 'wrap' }, h('p', { class: 'crumb' }, h('a', { href: '#topics' }, 'All topics'), ` / ${UNITS[t.unit].n}`), h('h1', {}, `${n}. ${t.title}`), para(t.intro, 'lead'), h('p', { class: 'small' }, LV.root ? `${LV.name} Computing ${t.ref}.` : `G3 Computing ${t.ref}. IB ${t.ib}.`))),
    h('div', { class: 'c-page wrap' }, toc, h('div', { class: 'c-body' },
      h('section', { class: 'case' + (PICS.includes(t.id) ? '' : ' plain') }, PICS.includes(t.id) ? h('img', { src: `../img/c-${LV.pic || ''}${t.id}.jpg`, alt: c.alt, width: 1280, height: 853 }) : null, h('div', {}, h('h2', {}, c.t), para(c.p), h('p', {}, h('b', {}, c.q)), h('p', { class: 'row' }, btn('Compare your idea', (e) => { think.hidden = !think.hidden; e.currentTarget.setAttribute('aria-expanded', !think.hidden); }, 'chip')), think)),
      t.zero ? h('p', { class: 'fromzero noprint' }, h('b', {}, 'New to Python? '), 'Do these first: ', h('a', { href: '../python/#lesson-' + t.zero[1] }, `${t.zero[0]} of Python from zero`), '. They teach the same ideas in small steps.') : '',
      h('section', { class: 'goals' }, h('h2', {}, 'Learning outcomes'), h('ul', { class: 'pts-list' }, ...t.outcomes.map((o) => h('li', {}, o)))),
      ...parts.map(([id, no, name, kids]) => h('section', { class: 'c-sec', id: 'c-' + id, tabindex: '-1' }, h('h2', {}, no ? h('span', { class: 'no' }, no) : null, name), ...kids)),
      h('p', { class: 'row noprint' }, st ? h('a', { class: 'chip', href: '#' + st.id }, (t.near ? 'See a related idea, machine learning, in the Story edition: ' : 'See this idea in the Story edition: ') + st.place) : LV.root && SAGA.episodes.some((e) => e.id === t.id) ? h('a', { class: 'chip', href: '#ep-' + t.id }, 'See this idea in the Story edition') : '', btn('Print this topic', () => window.print(), 'quiet')))),
    h('nav', { class: 'next', 'aria-label': 'Topics' }, prev ? h('a', { href: '#topic-' + prev.id }, `Back: ${i}. ${prev.title}`) : h('a', { href: '#topics' }, 'Back to all topics'), next ? h('a', { href: '#topic-' + next.id }, `Next: ${i + 2}. ${next.title}`) : h('a', { href: '#progress' }, 'Next: your progress')),
  ];
}

// Everything that the learner wrote in this course, as a plain text file to keep.
function saveCopy() {
  const s = store.s;
  const P = s.paper;
  const part = (name, rows) => (rows.length ? `${name}\n${'='.repeat(name.length)}\n\n${rows.map(([a, b]) => `${a}\n${b}\n`).join('\n')}\n` : '');
  const full = (o) => Object.entries(o || {}).filter(([, v]) => typeof v === 'string' && v.trim());
  const text = [
    `Better ${LV.name} Computing: my work, saved on ${new Date().toLocaleDateString('en-SG')}\n\n`,
    part('My structured answers', TOPICS.flatMap((t) => full((s.top[t.id] || {}).said).map(([i, v]) => [`${t.title}, question ${+i + 1}`, v]))),
    part('My Story notes', full(s.notes)),
    part('My project plan', full(s.plan).map(([i, v]) => [`Part ${+i + 1}`, v])),
    part('My practice paper', P ? full(P.ans).map(([i, v]) => [`Question ${+i + 1}`, v]) : []),
    part('My programs', full(s.code)),
  ].join('');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  const a = h('a', { href: url, download: `better-computing-${(LV.name || 'G3').toLowerCase()}-my-work.txt` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
const wipe = () => btn('Remove all my work', (e) => {
  const b = e.currentTarget;
  if (!b.sure) { b.sure = true; b.textContent = 'This cannot be undone. Press again to remove'; return; }
  store.reset();
  route();
}, 'quiet');

// A key term can have a third part: why another level explains the word in a different way.
const termNote = (t) => (t ? h('small', { class: 'termnote' }, t) : null);
const classicPages = {
  topics() {
    const cont = TOPICS.find((t) => topicPct(t) > 0 && topicPct(t) < 100) || TOPICS.find((t) => topicPct(t) < 100) || TOPICS[0];
    const fresh = TOPICS.every((t) => topicPct(t) === 0);
    return [
      h('section', { class: 'c-hero' }, h('img', { src: `../img/c-hero-${LV.id || 'g3'}.jpg`, fetchpriority: 'high', alt: HERO_ALT[LV.id || 'g3'], width: 1600, height: 900 }),
        h('div', {}, h('h1', {}, 'Computing, topic by topic'), para(LV.lead || 'Clear notes, worked examples, working models and practice questions for upper secondary Computing.'), h('p', { class: 'row' }, h('a', { class: 'go', href: '#topic-' + cont.id }, fresh ? 'Start with topic 1' : `Continue: ${TOPICS.indexOf(cont) + 1}. ${cont.title}`)))),
      ...UNITS.map((u, k) => band('unit', h('h2', {}, u.n), para(u.t), h('div', { class: 'cards' }, ...TOPICS.filter((t) => t.unit === k).map((t) => h('a', { class: 'card', href: '#topic-' + t.id }, PICS.includes(t.id) ? h('img', { src: `../img/c-${LV.pic || ''}${t.id}-s.jpg`, alt: '', loading: 'lazy', width: 480, height: 320 }) : h('i', { class: 'tile', 'aria-hidden': 'true' }, TOPICS.indexOf(t) + 1), h('b', {}, `${TOPICS.indexOf(t) + 1}. ${t.title}`), h('span', {}, CASES[t.id].t), topicPct(t) ? h('small', {}, topicPct(t) === 100 ? 'Complete' : topicPct(t) + '% complete') : null)), ...(k === UNITS.length - 1 ? [h('a', { class: 'card', href: '#paper' }, h('i', { class: 'tile', 'aria-hidden': 'true' }, LV.root ? '30 min' : '2 h'), h('b', {}, LV.root ? 'Short papers' : 'Practice papers'), h('span', {}, LV.root ? 'A new mix of questions each time' : 'A full paper, or a short one in 30 minutes')) ] : [])))),
    ];
  },
  glossary() {
    const all = TOPICS.flatMap((t) => t.terms.map(([a, b, note]) => [a, b, t, note])).sort((x, y) => x[0].localeCompare(y[0]));
    const list = h('dl', { class: 'terms' });
    const none = h('p', { hidden: true, role: 'status' }, 'No terms match. Try fewer letters.');
    const show = (f) => {
      const hit = all.filter(([a, b]) => (a + ' ' + b).toLowerCase().includes(f.toLowerCase()));
      list.replaceChildren(...hit.flatMap(([a, b, t, note]) => [h('dt', {}, a), h('dd', {}, b + ' ', h('a', { href: '#topic-' + t.id }, t.title), termNote(note))]));
      none.hidden = !!hit.length;
    };
    const inp = h('input', { type: 'text', id: 'find', autocomplete: 'off', oninput: () => show(inp.value.trim()) });
    const card = h('div', { class: 'flash' });
    const flip = () => {
      const [a, b] = pick(all);
      const ans = h('p', { hidden: true, class: 'mark' }, a);
      card.replaceChildren(h('p', { class: 'ask' }, b), ans, h('p', { class: 'row' }, btn('Show the term', () => { ans.hidden = false; }, 'go'), btn('Next card', flip, 'chip')));
    };
    show('');
    flip();
    return [band('', h('h1', {}, 'Glossary'), para(`${all.length} key terms from every topic.`), h('h2', {}, 'Flash cards'), para('Read the meaning, say the term, then check.'), card, h('h2', { class: 'gap' }, 'All terms'), h('p', { class: 'row' }, h('label', { for: 'find' }, 'Find a term'), inp), none, list)];
  },
  progress() {
    const revise = store.s.gems.filter((g) => String(g.s).startsWith('t-'));
    return [band('', h('h1', {}, 'Your progress'), para('Saved in this browser only. A part is complete when you finish the interactives, score 4 out of 5 in the quick check, get 5 practice answers right with at least one in every skill, pass the Python tests, or give yourself half the structured marks. A complete part shows that you have practised. To show that you can do it alone, try a new problem without the notes.'),
      h('div', { class: 'scroll' }, h('table', { class: 'stack prog' }, h('thead', {}, h('tr', {}, h('th', {}, 'Topic'), ...Object.values(PNAMES).map((n) => h('th', { scope: 'col' }, n)))), h('tbody', {}, ...TOPICS.map((t, i) => h('tr', {}, h('td', { 'data-l': 'Topic' }, h('a', { href: '#topic-' + t.id }, `${i + 1}. ${t.title}`)), ...Object.keys(PNAMES).map((p) => {
        const s = topState(t.id);
        const tot = t.exam.reduce((n, x) => n + x.s.length, 0);
        const has = partsOf(t).includes(p);
        const txt = !has ? 'Not in this topic' : p === 'quick' ? `${s.quick} of 5` + (s.first === undefined ? '' : ` (first try ${s.first})`) : p === 'drill' ? `${s.drill} right` + (t.drill.length > 1 && s.kinds ? `, ${drillTried(t)} of ${t.drill.length} skills` : '') : p === 'marks' ? `${s.marks} of ${tot}` : partOk(t, p) ? 'Done' : 'To do';
        return h('td', { 'data-l': PNAMES[p], class: has && partOk(t, p) ? 'done' : '' }, txt);
      })))))),
      h('h2', { class: 'gap' }, 'Points to revise'), revise.length ? h('ul', { class: 'pts-list' }, ...revise.map((g) => h('li', {}, g.t))) : para('When a sorting or matching activity catches you out, the point appears here.'),
      h('p', { class: 'row' }, btn('Save a copy of my work', saveCopy, 'chip'), btn('Clear Classic progress', (e) => { const b = e.currentTarget; if (b.textContent !== 'Press again to clear') { b.textContent = 'Press again to clear'; return; } store.s.top = {}; store.s.gems = store.s.gems.filter((g) => !String(g.s).startsWith('t-')); store.save(); route(); }, 'quiet'), wipe()), para('"Clear Classic progress" clears the table and the points to revise. It keeps your programs, your practice papers and your Story work. "Remove all my work" deletes everything for this course from this browser. On a shared computer, save a copy first, and then remove your work before the next person uses it.', 'small'))];
  },
  syllabus() {
    return [band('guide', h('h1', {}, 'Teaching with the Classic edition'), h('p', {}, h('a', { href: '../tasks/#g3-guide' }, 'An independent task for this level, with files and a marking guide')), h('p', {}, h('a', { href: '../pd.html' }, 'Courses, events and resources for Computing teachers')), para('The Classic edition follows the usual order of a Computing syllabus. Each topic can be taught on its own. It covers the same discipline as the Story edition with different examples, so a class can use one for teaching and the other for a fresh look or revision.'),
      h('div', { class: 'cols' },
        h('div', {}, h('h2', {}, 'One topic, three lessons'), h('ul', {}, ...['Lesson 1: the case and its question, then notes with the interactives.', 'Lesson 2: worked examples, practice questions and the quick check.', 'Lesson 3: the Python task in pairs, then structured questions with peer marking.'].map((x) => h('li', {}, x)))),
        h('div', {}, h('h2', {}, 'Notes on assessment'), h('ul', {}, ...['Structured questions are marked by the learner. The mark schemes were written for this site and are not from an exam board.', 'Discussion questions accept other well-reasoned points.', 'Practice questions change every time, so they suit starters and homework.'].map((x) => h('li', {}, x)))))),
    band('guide', h('h2', {}, 'Syllabus match'), para('G3 numbers follow the module numbers in the MOE Computing syllabus, examined as K349 from 2027. IB codes are from the course first assessed in 2027. The match is ours, for planning, and has not been endorsed by any exam board.'),
      h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...['Topic', 'G3 Computing', 'IB', 'Story edition'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...TOPICS.map((t, i) => h('tr', {}, h('td', { 'data-l': 'Topic' }, h('a', { href: '#topic-' + t.id }, `${i + 1}. ${t.title}`)), h('td', { 'data-l': 'G3 Computing' }, t.ref), h('td', { 'data-l': 'IB' }, t.ib), h('td', { 'data-l': 'Story edition' }, h('a', { href: '#' + t.story }, byId(t.story).place)))))),
      h('h2', { class: 'gap' }, 'Not covered yet'), h('ul', { class: 'pts-list' }, ...GAPS.map((g) => h('li', {}, g))))];
  },
};
const PAIR = { home: 'topics', map: 'topics', tomorrow: 'topic-ai', passport: 'progress', teachers: 'syllabus' };
const BACK = { topics: 'home', glossary: 'home', paper: 'passport', practical: 'passport', 'full-practical': 'passport', progress: 'passport', syllabus: 'teachers' };
const isClassic = (id) => id.startsWith('topic-') || id in classicPages;
// The same idea in the other edition.
let lastSwap = null; // so that switching twice returns to where you were
function otherSide(id) {
  if (lastSwap && lastSwap[1] === id) return lastSwap[0];
  const to = pairOf(id);
  lastSwap = [id, to];
  return to;
}
function pairOf(id) {
  if (id.startsWith('topic-')) { const t = topicById(id.slice(6)); return t ? t.story : 'home'; }
  if (BACK[id]) return BACK[id];
  if (PAIR[id]) return PAIR[id];
  const t = { kopitiam: 'problem', lift: 'logic', tiles: 'data', stall: 'architecture', hawker: 'spreadsheets', library: 'algorithms', trains: 'collections', message: 'networks', canal: 'control', durian: 'ai' }[id];
  return t ? 'topic-' + t : 'topics';
}
