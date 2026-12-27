/* Wrong DSA, episode 1. Q is an adversary: it keeps the larger side, and tosses a coin when the sides are about the same. Luck never helps. */
(() => {
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const num = n => n.toLocaleString('en-SG');
const KEY = 'wrongdsa-sample';
let S = { wall: {}, locks: {}, solved: null };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* no storage */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* no storage */ } };

/* The Wall of Wrong */
const WALL = [
  ['slow', 'e', 'One at a time. It works in the end, but the roll ends first.', 'Run out of stubs in the search for the year.'],
  ['forever', 'k', 'The range stops shrinking, so Q asks the same question for ever.', 'Hiding in Lock 2.'],
  ['past', 'l', 'The program stops too early, with the last year still unchecked.', 'Also hiding in Lock 2.']];
function wall() {
  $('wall').replaceChildren(...WALL.map(([id, pic, text, clue]) => {
    const f = el('figure');
    if (S.wall[id]) { const i = el('img'); i.src = `img/${pic}.jpg`; i.alt = ''; f.append(i, el('figcaption', text)); }
    else f.append(el('div', '?', 'shut'), el('figcaption', 'Not found yet. ' + clue));
    return f;
  }));
  const n = WALL.filter(w => S.wall[w[0]]).length;
  $('wallcount').textContent = n === 3 ? 'You have found all 3 in this episode.' : `You have found ${n} of the 3 in this episode.`;
}
const wrong = id => { if (!S.wall[id]) { S.wall[id] = 1; save(); wall(); } };

/* The search for the year */
const LO = 1027, HI = 2026, STUBS = 12;
let lo, hi, log, tries = 0, hints = 0, over;
const HINTS = [
  'Mdm Oh: "After Q answers, some years are gone. Which question gets rid of the most years, even if Q is unlucky?"',
  'Mdm Oh: "Try a small one on paper first. The packet is on 1, 2, 3, 4, 5, 6 or 7. Which number do you ask about, so that you are never left with more than three?"',
  'Mdm Oh: "Start near 1526. Then look at the years that are left, and do the same again."'];
function start() { lo = LO; hi = HI; log = []; over = false; $('ask').textContent = 'Ask Q'; draw(); pick(hi); }
function pick(y) { y = Math.max(LO, Math.min(HI, Math.round(+y) || lo)); $('year').value = y; $('slide').value = y; document.querySelector('.pin').style.left = (y - LO + .5) / 10 + '%'; }
function draw() {
  $('strip').querySelector('.l').style.width = (lo - LO) / 10 + '%';
  $('strip').querySelector('.r').style.width = (HI - hi) / 10 + '%';
  const n = hi - lo + 1;
  $('left').textContent = num(n) + (n === 1 ? ' year possible' : ' years possible');
  $('slide').min = lo; $('slide').max = hi;
  $('stubs').replaceChildren(...Array.from({ length: STUBS }, (_, i) => { const g = log[i]; return el('li', g ? g.y : '', g ? 'used' + (g.hit ? ' hit' : '') : ''); }));
}
function ask() {
  if (over) { start(); $('say').textContent = 'Mdm Oh has taped the stubs back onto the roll. Same problem, fresh start.'; return; }
  const y = +$('year').value;
  if (!Number.isInteger(y) || y < lo || y > hi) { $('say').textContent = `Q has already ruled that out. The packet is between ${lo} and ${hi}. No stub used.`; return; }
  const before = y - lo, after = hi - y;
  if (!before && !after) { log.push({ y, n: 0, hit: 1 }); draw(); win(y); return; }
  let word;
  if (Math.abs(after - before) < 2 && before && after ? Math.random() < .5 : after > before) { lo = y + 1; word = 'later'; } else { hi = y - 1; word = 'earlier'; }
  log.push({ y, n: hi - lo + 1 }); draw();
  const left = STUBS - log.length, n = hi - lo + 1;
  if (!left) {
    over = true; tries++; wrong('slow');
    $('say').textContent = `Q: "${y}? The packet is ${word}." That was the last stub, and ${num(n)} ${n === 1 ? 'year is' : 'years are'} still possible. ${n > 200 ? 'Each question got rid of only a few years.' : 'You were close.'} A new picture is on the Wall of Wrong.`;
    showFail(n); $('ask').textContent = 'Try again'; return;
  }
  clearFail();
  $('say').textContent = `Q: "${y}? The packet is ${word}." It is between ${lo} and ${hi}. ${left} ${left === 1 ? 'stub' : 'stubs'} left.`;
  pick(word === 'later' ? hi : lo);
}
function clearFail() { const f = $('failpic'); if (f) f.remove(); }
function showFail(n) {
  clearFail();
  const p = el('article', null, 'panel'); p.id = 'failpic'; p.style.cssText = 'max-width:560px;margin-top:16px';
  const i = el('img'); i.src = 'img/e.jpg'; i.alt = 'Devi and Irfan are buried up to their necks in paper stubs. Devi holds up one more.';
  const u = el('ul', null, 'says'), a = el('li'), b = el('li');
  a.append(el('b', 'Devi'), `Only ${num(n)} to go.`); b.append(el('b', 'Irfan'), 'We need a better question, not more paper.');
  u.append(a, b); p.append(i, u); $('game').append(p);
}
function win(y) {
  over = true; clearFail();
  $('say').textContent = `Q: "${y}. Found." You used ${log.length} stubs.`;
  $('ask').textContent = 'Play again';
  S.solved = { y, log: log.map(g => [g.y, g.n]) }; save(); reveal(); $('found').scrollIntoView();
}
function reveal() {
  $('rest').hidden = false; $('skiprow').hidden = true;
  const s = S.solved, rows = s && s.log ? s.log : [[1526, 500], [1776, 250], [1901, 125], [1964, 62], [1995, 31], [2011, 15], [2019, 7], [2023, 3], [2025, 1], [2026, 0]];
  $('foundcap').textContent = s && s.log ? `The year ${s.y}. There it is.` : 'There it is.';
  $('bars').replaceChildren(...[['Start', 1000]].concat(rows.map((r, i) => ['Stub ' + (i + 1), r[1]])).map(([name, n], i, all) => {
    const d = el('div'), last = i === all.length - 1, b = el('i'); b.style.width = Math.max(.4, n / 10) + '%';
    d.append(el('span', name), b, el('span', last ? 'Found' : num(n))); return d;
  }));
  const k = rows.length;
  $('barsay').textContent = !(s && s.log) ? 'This is what asking about the middle looks like. Every bar is about half the one above it.'
    : k <= 10 ? 'Ten stubs is the best that anyone can promise against Q. Every bar is about half the one above it, or smaller.'
    : `You needed ${k} stubs. Ten is the best that anyone can promise against Q. Find the bars that are much longer than half the bar above: those questions did not get rid of enough years.`;
}
$('slide').addEventListener('input', e => pick(e.target.value));
$('year').addEventListener('input', e => { const v = +e.target.value; if (v >= lo && v <= hi) { $('slide').value = v; document.querySelector('.pin').style.left = (v - LO + .5) / 10 + '%'; } });
$('year').addEventListener('keydown', e => { if (e.key === 'Enter') ask(); });
$('less').addEventListener('click', () => pick(Math.max(lo, +$('year').value - 1)));
$('more').addEventListener('click', () => pick(Math.min(hi, +$('year').value + 1)));
$('ask').addEventListener('click', ask);
$('hint').addEventListener('click', () => { $('say').textContent = HINTS[Math.min(hints++, HINTS.length - 1)]; });
$('skip').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });

/* Questions with a reply for every option */
function quiz(box, opts, done) {
  const reply = box.nextElementSibling;
  box.replaceChildren(...opts.map(([text, why, ok]) => {
    const b = el('button', text);
    b.addEventListener('click', () => { reply.textContent = why; b.classList.add(ok ? 'yes' : 'no'); if (ok) { [...box.children].forEach(x => { x.disabled = true; }); done(); } });
    return b;
  }));
}
quiz($('dbl'), [
  ['10 more stubs', 'Twice the years feels like twice the work. But your first stub turns 2,000 years into 1,000, and you already know how to finish from there.'],
  ['It depends on your luck', 'Luck can end a search early, but Q is never lucky. In the worst case the number is fixed.'],
  ['1 more stub', 'Yes, 11 in total. One extra stub turns 2,000 years into 1,000, and that is the problem you have just solved.', 1],
  ['1,000 more stubs', 'That is the price of checking one year at a time, where every extra year costs an extra stub.']], () => { $('rolls').hidden = false; roll(); });
function roll() {
  const n = 10 ** +$('size').value, k = Math.floor(Math.log2(n)) + 1, m = n * .04;
  const long = m < 1000 ? `${num(Math.round(m * 10) / 10)} m` : `${num(m / 1000)} km`;
  $('sizesay').textContent = `Now try ${num(n)} years.`;
  const a = el('div', `One at a time: up to ${num(n)} ${n === 1 ? 'stub' : 'stubs'}. That is ${long} of paper${n === 1e9 ? ', about once round the Earth' : ''}.`), b = el('div', `Halve: up to ${k} stubs. That is ${Math.round(k * 4)} cm of paper.`);
  const i = el('i'), j = el('i'); i.style.width = n > 40 ? '100%' : n * 24 + 'px'; j.style.width = k * 24 + 'px'; a.append(i); b.append(j);
  $('roll').replaceChildren(a, b, el('p', 'One stub is 4 cm long. Only the short rolls are drawn in full.', 'note'));
}
$('size').addEventListener('input', roll);

/* When does it work? */
const JOBS = [
  ['Find "otah" in the index at the back of a cookbook.', 1, 'The index is in alphabetical order, so the middle entry tells you which way to go.', 'It would work. The index is in alphabetical order, so the middle entry tells you which way to go.'],
  ['Find the heaviest of 30 school bags in a row. You can lift one at a time.', 0, 'The middle bag tells you nothing about the bags on either side of it.', 'It would let you down. The middle bag tells you nothing about the bags on either side of it, so you cannot throw either half away.'],
  ['Find a cat photo in a class chat. You have no idea when it was sent.', 0, 'The chat is in order of time, but a time is not what you are looking for.', 'It would let you down. The chat is in order of time, but you do not know the time, so the middle message cannot point either way.'],
  ['Your slides have 40 saved versions. A chart broke in one of them, and has been broken ever since. Find the first broken one.', 1, 'If the middle version is broken, look earlier. If it is fine, look later.', 'It would work. If the middle version is broken, look earlier. If it is fine, look later.'],
  ['Find Zara in a list of names, in the order that people signed up.', 0, 'Sign-up order has nothing to do with names. Sort the list by name first, and then Halve works.', 'It would let you down. Sign-up order has nothing to do with names. Sort the list by name first, and then Halve works.'],
  ['A seedling is photographed every day. Find the first day that it was taller than the ruler.', 1, 'It only grows, so one photo tells you about all the days before it or all the days after it.', 'It would work. A seedling only grows, so one photo tells you about all the days before it or all the days after it.']];
let sorted = 0;
$('sort').replaceChildren(...JOBS.map(([job, ok, yes, no]) => {
  const d = el('div', null, 'item'), r = el('div', null, 'row'), why = el('p', '', 'reply'); why.setAttribute('aria-live', 'polite');
  let first = true;
  const bs = ['Halve works', 'Leave it alone'].map((t, i) => { const b = el('button', t, 'plain'); b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => { bs.forEach(x => x.setAttribute('aria-pressed', x === b)); why.textContent = (i === 0) === !!ok ? 'Yes. ' + yes : no; if (first) { first = false; if (++sorted === JOBS.length) $('sortend').hidden = false; } }); return b; });
  r.append(...bs); d.append(el('p', job), r, why); return d;
}));

/* The tin */
const tabs = [1, 2, 3, 4].map(i => $('t' + i));
function tab(i) { tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; $('k' + (j + 1)).hidden = i !== j; }); }
tabs.forEach((t, i) => { t.addEventListener('click', () => tab(i)); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: 3 }[e.key]; if (d) { const j = (i + d) % 4; tab(j); tabs[j].focus(); } }); });
function locks() { tabs.forEach((t, i) => t.classList.toggle('open', !!S.locks[i + 1])); const any = Object.keys(S.locks).length > 0; $('open').hidden = $('next').hidden = !any; }
const unlock = i => { S.locks[i] = 1; save(); locks(); };

/* Lock 1: 64 bulbs. The first dark bulb is the broken one. */
let bl, bh, opened;
function bulbs() { bl = 1; bh = 64; opened = {}; $('bulbsay').textContent = 'All 64 covers are closed. 7 left to open.'; drawBulbs(); }
function drawBulbs() {
  const done = bl === bh;
  $('bulbs').replaceChildren(...Array.from({ length: 64 }, (_, i) => {
    const n = i + 1, o = opened[n], b = el('button', n, done && n === bl ? 'found' : o || '');
    b.setAttribute('aria-label', `Bulb ${n}${done && n === bl ? ', broken' : o === 'lit' ? ', lit' : o === 'off' ? ', dark' : ''}`);
    b.addEventListener('click', () => openBulb(n)); return b;
  }));
}
function openBulb(n) {
  const used = Object.keys(opened).length;
  if (bl === bh || used >= 7) return;
  if (opened[n]) { $('bulbsay').textContent = 'That cover is already open.'; return; }
  let dark;
  if (n < bl) dark = false; else if (n >= bh) dark = true;
  else { const d = n - bl + 1 - (bh - n); dark = d ? d > 0 : Math.random() < .5; if (dark) bh = n; else bl = n + 1; }
  opened[n] = dark ? 'off' : 'lit'; drawBulbs();
  const b = $('bulbs').children[n - 1]; b.focus({ preventScroll: true });
  const left = 6 - used;
  if (bl === bh) { $('bulbsay').textContent = `Bulb ${bl} is the broken one. You opened ${used + 1} covers. This time a bulb never said "found". Lit or dark was enough, because everything before the break is lit and everything after it is dark.`; unlock(1); }
  else if (!left) $('bulbsay').textContent = `That was the last cover. The broken bulb is somewhere from ${bl} to ${bh}. Start again, and look at how many bulbs each cover rules out.`;
  else $('bulbsay').textContent = `Bulb ${n} is ${dark ? 'dark, so the break is there or before it' : 'lit, so the break is after it'}. It is from ${bl} to ${bh}. ${left} left.`;
}
$('bulbagain').addEventListener('click', bulbs);

/* Lock 2: three gaps, tested on every year and on empty rolls */
const GAP = { cmp: ['<=', '<'], low: ['middle', 'low + 1', 'middle + 1'], high: ['high - 1', 'middle - 1', 'middle'] };
const gap = id => { const s = el('select'); s.id = 'g-' + id; s.setAttribute('aria-label', { cmp: 'Comparison in the loop', low: 'New value of low', high: 'New value of high' }[id]); s.append(...['____'].concat(GAP[id]).map(v => { const o = el('option', v); o.value = v; return o; })); return s; };
$('code').append('low = 1027\nhigh = 2026\nresult = None\nwhile low ', gap('cmp'), ' high and result is None:\n    middle = (low + high) // 2\n    answer = ask_q(middle)\n    if answer == "found":\n        result = middle\n    elif answer == "later":\n        low = ', gap('low'), '\n    else:\n        high = ', gap('high'), '\nprint(result)');
function runFor(packet, c) {
  let l = LO, h = HI, n = 0, result = null; const t = [];
  while ((c.cmp === '<=' ? l <= h : l < h) && result === null) {
    const m = Math.floor((l + h) / 2); n++; t.push([l, h, m]);
    if (n > 1100) return { loop: 1, n, t };
    if (m === packet) result = m;
    else if (packet > m) l = { 'middle': m, 'low + 1': l + 1, 'middle + 1': m + 1 }[c.low];
    else h = { 'middle': m, 'high - 1': h - 1, 'middle - 1': m - 1 }[c.high];
  }
  return { result, n, t, l, h };
}
function judge(c) {
  let worst = 0, slow = null;
  for (let p = LO - 1; p <= HI + 1; p++) {
    const real = p >= LO && p <= HI, r = runFor(p, c);
    if (r.loop) return { kind: 'forever', p, real, r };
    if (r.result !== (real ? p : null)) return { kind: 'past', p, real, r };
    if (r.n > worst) { worst = r.n; slow = p; }
  }
  return worst > STUBS ? { kind: 'slow', worst, slow } : { kind: 'ok', worst };
}
$('run').addEventListener('click', () => {
  const c = { cmp: $('g-cmp').value, low: $('g-low').value, high: $('g-high').value };
  $('trace').replaceChildren();
  if (Object.values(c).includes('____')) { $('runsay').textContent = 'There is still a gap to fill.'; return; }
  const v = judge(c), lines = (t, a) => t.slice(a, a + 4).map(([l, h, m]) => el('li', `low = ${l}  high = ${h}  middle = ${m}`));
  if (v.kind === 'ok') { $('runsay').textContent = `It is right for every year, and it stops when there is no packet. It never needs more than ${v.worst} stubs.`; unlock(2); return; }
  wrong(v.kind);
  if (v.kind === 'forever') { $('runsay').textContent = `${v.real ? 'With the packet on ' + v.p : 'With no packet on the roll'}, Q never stops. The last lines below are all the same, so nothing is being ruled out. What must happen to the year in the middle once you have asked about it?`; $('trace').append(...lines(v.r.t, v.r.t.length - 4)); }
  else if (v.kind === 'past') { $('runsay').textContent = `With the packet on ${v.p}, the program prints None. It stopped when low was ${v.r.l} and high was ${v.r.h}. How many years were left to check?`; $('trace').append(...lines(v.r.t, Math.max(0, v.r.t.length - 4))); }
  else $('runsay').textContent = `It finds every packet, but it can need ${num(v.worst)} stubs, and the roll has 12. After Q answers, the program throws away only a few years. How much could it throw away?`;
});

/* Lock 3 */
quiz($('why'), [
  ['The middle gets closer to the packet with every stub.', 'It often does not. Search 1 to 100 for 49: the first middle is 50, one away. The next is 25, which is 24 away.'],
  ['The packet is always somewhere from low to high.', 'That helps to show that the answer is right. But there may be no packet at all, and it does not show that the loop ends.'],
  ['Halving 1,000 years takes about 10 stubs, so it ends by then.', 'That says how long it takes if the range keeps shrinking. You still need a reason why the range must shrink every time.'],
  ['Each stub makes the range smaller, until no years are left.', 'Yes. The middle year is always thrown away, so the range loses at least one year each time. A whole number cannot go down for ever without reaching zero.', 1]], () => unlock(3));

/* Lock 4: search on the answer */
const PAGES = [8, 3, 9, 5, 4, 7, 6, 2];
let fl, fh, used4;
const pack = lim => { const out = [[]]; let sum = 0; for (const p of PAGES) { if (sum + p > lim) { out.push([]); sum = 0; } out[out.length - 1].push(p); sum += p; } return out; };
function folders() { fl = 9; fh = 44; used4 = 0; $('try').disabled = false; $('folders').replaceChildren(); $('limsay').textContent = 'A limit of 44 puts everything in one folder. A limit below 9 cannot hold the longest section.'; range4(44); }
function range4(v) { $('lim').min = fl; $('lim').max = fh; $('lim').value = v; label4(); }
function label4() { $('limlab').textContent = `Limit: ${$('lim').value} pages. The answer is from ${fl} to ${fh}. ${7 - used4} stubs left.`; }
$('lim').addEventListener('input', label4);
$('limagain').addEventListener('click', folders);
$('try').addEventListener('click', () => {
  const lim = +$('lim').value, f = pack(lim), ok = f.length <= 3; used4++;
  if (ok) fh = lim; else fl = lim + 1;
  $('folders').replaceChildren(...f.map((x, i) => { const d = el('div', null, 'folder' + (i > 2 ? ' over' : '')); d.append(el('b', `Folder ${i + 1}: ${x.reduce((a, b) => a + b)}`), ...x.map(p => el('span', p, 'pg'))); return d; }));
  range4(ok ? fl : fh);
  const fact = `A limit of ${lim} needs ${f.length} ${f.length === 1 ? 'folder' : 'folders'}, so it is ${ok ? 'enough. Can it be smaller?' : 'too small.'}`;
  if (fl === fh) { $('try').disabled = true; $('limsay').textContent = `The smallest limit is ${fl}. The pages were never sorted, so what did you halve? The answer itself. Every limit below ${fl} is too small, and every limit from ${fl} up is enough. Contest setters like to hide Halve this way.`; $('folders').replaceChildren(...pack(fl).map((x, i) => { const d = el('div', null, 'folder'); d.append(el('b', `Folder ${i + 1}: ${x.reduce((a, b) => a + b)}`), ...x.map(p => el('span', p, 'pg'))); return d; })); unlock(4); }
  else if (used4 >= 7) { $('try').disabled = true; $('limsay').textContent = fact + ` No stubs left. Start again: which limit would rule out about half of the answers?`; }
  else $('limsay').textContent = fact;
});

/* The lever */
$('pull').addEventListener('click', () => {
  const y = +$('hide').value;
  if (!Number.isInteger(y) || y < LO || y > HI) { $('pulled').textContent = 'Choose a whole year from 1027 to 2026.'; return; }
  const r = runFor(y, { cmp: '<=', low: 'middle + 1', high: 'middle - 1' });
  $('pulled').textContent = `${r.t.map(t => t[2]).join(', ')}. Found in ${r.n} ${r.n === 1 ? 'stub' : 'stubs'}.`;
});
$('reset').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) { /* no storage */ } location.reload(); });

start(); wall(); tab(0); locks(); bulbs(); folders();
if (S.solved) reveal();
})();
