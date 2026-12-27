/* Wrong DSA, episode 1. Q is an adversary: it moves the packet to the larger side, and tosses a coin when the sides are about the same. Luck never helps. */
(() => {
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
/* A message. kind 'yes' is a green block with a tick, 'no' is a red block with a cross, and no kind is plain text */
const tell = (box, text, kind, title) => {
  box.classList.remove('yes', 'no');
  if (!kind) { box.textContent = text; return; }
  box.replaceChildren(el('b', title || (kind === 'yes' ? 'Right' : 'Wrong')), ' ', el('span', text));
  box.classList.add(kind);
};
const num = n => n.toLocaleString('en-SG');
const KEY = 'wrongdsa-1';
let S = { wall: {}, locks: {}, solved: null, seen: {} };
try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { /* no storage */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* no storage */ } };

/* The Wall of Wrong */
const WALL = [
  ['slow', 'e', 'One at a time. It works in the end, but the tickets run out first.', 'Run out of tickets in the search for the year.'],
  ['forever', 'k', 'The range stops shrinking, so Q goes back to the same year for ever.', 'Hiding in Lock 2.'],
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

/* The search for the year. seat: where the stool stands in each picture, as [left, bottom, width] in % */
const LO = 1965, HI = 2027, STUBS = 8, YEARS = window.YEARS;
const ERAS = [[1965, 'k1965'], [1977, 'k1977'], [1988, 'k1988'], [2000, 'k2000'], [2013, 'k2013']];
let lo, hi, log, at, hints = 0, over, free;
const HINTS = [
  'Mdm Oh: "After each trip, you can cross out some years. Which year crosses out the most, even if you are unlucky?"',
  'Mdm Oh: "Try a small one first. The packet is in year 1, 2, 3, 4, 5, 6 or 7. Which do you visit, so that you are never left with more than three?"',
  'Mdm Oh: "Start with 1996. Then look at the years that are left, and do the same again."'];
const TALK = {
  cat: ['A cat! We are too early.', 'Look, a cat. The packet comes later.', 'Still cats here. Go later.'],
  none: ['No cat. We are too late.', 'Empty seat. Go earlier.', 'It is so quiet. Go earlier.'],
  packet: ['Tissue! This is the year.']
};
function start() {
  lo = LO; hi = HI; log = []; over = false; at = null; $('stubs').hidden = false;
  scene(2027, null); $('stamp').textContent = 'Today'; $('talk').textContent = 'Pick a year. Any year.'; $('who').src = 'img/devi.webp'; $('who').className = 'who';
  $('factyear').textContent = '63 years, 8 tickets'; $('factsay').textContent = 'Every trip also shows you one true thing about that year.';
  tell($('say'), 'Tap a year below to choose it.');
  draw();
}
function scene(y, what) {
  const era = ERAS.filter(e => e[0] <= y).pop(), src = `img/${era[1]}.jpg`, on = $('on');
  if ($('bg').getAttribute('src') !== src) $('bg').src = src;
  $('bg').alt = `Kopi's seat in the ${Math.floor(y / 10) * 10}s`;
  on.hidden = !what || what === 'none';
  if (!on.hidden) { on.src = `img/${what}.webp`; on.alt = what === 'cat' ? 'A cat sits on the seat' : 'A packet of tissues lies on the seat'; on.className = 'on ' + what; }
}
function fact(y) { $('factyear').textContent = y; $('factsay').textContent = YEARS[y][0]; $('fact').classList.toggle('cats', !!YEARS[y][1]); S.seen[y] = 1; save(); cats(); }
function cats() { const all = Object.keys(YEARS).filter(y => YEARS[y][1]), n = all.filter(y => S.seen[y]).length; $('cats').textContent = `Twelve of the years have a cat in them. You have found ${n === 12 ? 'all twelve' : n}.`; }
function draw() {
  const been = Object.fromEntries(log.map(g => [g.y, g.what]));
  $('years').replaceChildren(...Object.keys(YEARS).map(k => {
    const y = +k, b = el('button', y), out = y < lo || y > hi, w = been[y];
    b.className = (w ? w : out && !free ? 'out' : '') + (y === at ? ' at' : '');
    b.setAttribute('aria-pressed', y === at);
    b.setAttribute('aria-label', y + (w ? { cat: ', cats', none: ', no cats', packet: ', the packet' }[w] : out && !free ? ', ruled out' : ''));
    b.addEventListener('click', () => choose(y)); return b;
  }));
  const n = hi - lo + 1;
  $('left').textContent = free ? 'Every year is open. Tap one.' : n === 1 ? `1 year is still possible: ${lo}` : `${n} years are still possible: ${lo} to ${hi}`;
  $('stubs').replaceChildren(...Array.from({ length: STUBS }, (_, i) => { const g = log[i]; return el('li', g ? g.y : '', g ? 'used ' + g.what : ''); }));
  const go = $('ask'); go.hidden = !!free && !over; go.disabled = !over && at === null;
  go.textContent = over ? (free ? 'Play again' : 'Try again') : at === null ? 'Choose a year' : `Go to ${at}`;
  $('hint').hidden = over || free;
}
function choose(y) {
  if (free) { at = y; const packet = S.solved && S.solved.y === y; scene(y, packet ? 'packet' : 'cat'); $('stamp').textContent = y; $('talk').textContent = packet ? 'This is where we found it.' : 'The cats are back.'; $('who').src = 'img/devi.webp'; fact(y); draw(); focus(y); return; }
  if (over) return;
  if (y < lo || y > hi) { tell($('say'), `You have already ruled out ${y}. No ticket used.`); return; }
  at = y; draw(); focus(y); tell($('say'), `One ticket will take you to ${y}.`);
}
const focus = y => $('years').children[y - LO].focus({ preventScroll: true });
function ask() {
  if (over) { free = false; $('failpic') && clearFail(); start(); $('scene').scrollIntoView({ block: 'center' }); return; }
  const y = at; if (y === null) return;
  const before = y - lo, after = hi - y; let what;
  if (!before && !after) what = 'packet';
  else if (Math.abs(after - before) < 2 && before && after ? Math.random() < .5 : after > before) { lo = y + 1; what = 'cat'; } else { hi = y - 1; what = 'none'; }
  const n = what === 'packet' ? 0 : hi - lo + 1;
  log.push({ y, n, what }); scene(y, what); $('stamp').textContent = y; fact(y);
  $('talk').textContent = TALK[what][(log.length - 1) % TALK[what].length];
  $('who').src = what === 'none' ? 'img/irfan.webp' : 'img/devi.webp';
  $('scene').classList.remove('land'); void $('scene').offsetWidth; $('scene').classList.add('land');
  at = null;
  const left = STUBS - log.length;
  if (what === 'packet') { win(y); return; }
  if (!left) {
    over = true; wrong('slow'); draw(); showFail(n);
    tell($('say'), `${n} ${n === 1 ? 'year is' : 'years are'} still possible. ${n > 15 ? 'Each trip crossed out only a few years.' : 'You were close.'} There is a new picture on the Wall of Wrong.`, 'no', 'Out of tickets');
    return;
  }
  clearFail(); draw();
  tell($('say'), `${what === 'cat' ? 'There are cats' : 'There are no cats'} in ${y}, so the packet came ${what === 'cat' ? 'later' : 'earlier'}. ${left} ${left === 1 ? 'ticket' : 'tickets'} left.`);
}
function clearFail() { const f = $('failpic'); if (f) f.remove(); }
function showFail(n) {
  clearFail();
  const p = el('article', null, 'panel'); p.id = 'failpic';
  const art = el('div', null, 'art flat'), i = el('img'); i.src = 'img/e.jpg'; i.alt = 'Devi and Irfan are buried up to their necks in used tickets. Kopi sleeps on top of the pile.';
  const u = el('ul', null, 'says');
  [['Devi', `Only ${n} more to try!`, '4%', '5%', '40%', '40%'], ['Irfan', 'We need a better year, not more tickets.', '48%', '8%', '48%', '62%']].forEach(([who, t, x, y, w, tail]) => { const l = el('li'); l.append(el('b', who), t); l.style.cssText = `--x:${x};--y:${y};--w:${w};--t:${tail}`; u.append(l); });
  art.append(i, u); p.append(art); $('game').append(p);
}
function win(y) {
  over = true; clearFail(); S.solved = { y, log: log.map(g => [g.y, g.n]) }; save(); free = true; draw(); reveal();
  tell($('say'), `You used ${log.length} ${log.length === 1 ? 'ticket' : 'tickets'}. Now read on, or tap any year to visit it.`, 'yes', 'Found it');
}
function reveal() {
  $('rest').hidden = false; $('skiprow').hidden = true; cats();
  const s = S.solved, rows = s && s.log ? s.log : [[1996, 31], [2012, 15], [2004, 7], [2008, 3], [2010, 1], [2009, 0]];
  $('foundcap').textContent = s && s.log ? `The year is ${s.y}. Devi picks up the packet.` : 'Devi picks up the packet.';
  $('bars').replaceChildren(...[['Start', 63]].concat(rows.map((r, i) => ['Ticket ' + (i + 1), r[1]])).map(([name, n], i, all) => {
    const d = el('div'), last = i === all.length - 1, b = el('i'); b.style.width = Math.max(.4, n / .63) + '%';
    d.append(el('span', name), b, el('span', last ? 'Found' : n)); return d;
  }));
  const k = rows.length;
  $('barsay').textContent = !(s && s.log) ? 'This is what visiting the middle year looks like. Every bar is about half the one above it.'
    : k <= 6 ? 'Six tickets is the best that anyone can promise against Q. Every bar is about half the one above it, or shorter.'
    : `You needed ${k} tickets. Six is the best that anyone can promise against Q. Find the bars that are much longer than half the bar above: those trips did not cross out enough years.`;
}
$('ask').addEventListener('click', ask);
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); });
$('skip').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });

/* Questions with a reply for every option */
function quiz(box, opts, done) {
  const reply = box.nextElementSibling;
  box.replaceChildren(...opts.map(([text, why, ok]) => {
    const b = el('button', text);
    b.addEventListener('click', () => { tell(reply, why, ok ? 'yes' : 'no'); b.classList.add(ok ? 'yes' : 'no'); if (ok) { [...box.children].forEach(x => { x.disabled = true; }); done(); } });
    return b;
  }));
}
quiz($('dbl'), [
  ['6 more tickets', 'Twice the years feels like twice the work. But your first ticket leaves you with 63 years or fewer, and you already know how to finish from there.'],
  ['It depends on your luck', 'Luck can end a search early, but Q is never lucky. In the worst case the number is fixed.'],
  ['1 more ticket', 'That makes 7 in total. One extra ticket turns 126 years into 63 or fewer, and that is the problem you have just solved.', 1],
  ['63 more tickets', 'That is the price of checking one year at a time, where every extra year costs an extra ticket.']], () => { $('rolls').hidden = false; roll(); });
function roll() {
  const n = 10 ** +$('size').value, k = Math.floor(Math.log2(n)) + 1, m = n * .04;
  const long = m < 1000 ? `${num(Math.round(m * 10) / 10)} m` : `${num(m / 1000)} km`;
  $('sizesay').textContent = `Now try ${num(n)} years.`;
  const a = el('div', `One at a time: up to ${num(n)} ${n === 1 ? 'ticket' : 'tickets'}. That is ${long} of paper${n === 1e9 ? ', about once round the Earth' : ''}.`), b = el('div', `Halve: up to ${k} ${k === 1 ? 'ticket' : 'tickets'}. That is ${Math.round(k * 4)} cm of paper.`);
  const i = el('i'), j = el('i'); i.style.width = n > 40 ? '100%' : n * 24 + 'px'; j.style.width = k * 24 + 'px'; a.append(i); b.append(j);
  $('roll').replaceChildren(a, b, el('p', 'One ticket is 4 cm long. Only the short rolls are drawn in full.', 'note'));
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
    b.addEventListener('click', () => { const good = (i === 0) === !!ok; bs.forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.remove('yes', 'no'); }); b.classList.add(good ? 'yes' : 'no'); tell(why, good ? yes : no, good ? 'yes' : 'no'); if (first) { first = false; if (++sorted === JOBS.length) $('sortend').hidden = false; } }); return b; });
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
function bulbs() { bl = 1; bh = 64; opened = {}; tell($('bulbsay'), 'All 64 covers are closed. 7 left to open.'); drawBulbs(); }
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
  if (opened[n]) { tell($('bulbsay'), 'That cover is already open.'); return; }
  let dark;
  if (n < bl) dark = false; else if (n >= bh) dark = true;
  else { const d = n - bl + 1 - (bh - n); dark = d ? d > 0 : Math.random() < .5; if (dark) bh = n; else bl = n + 1; }
  opened[n] = dark ? 'off' : 'lit'; drawBulbs();
  const b = $('bulbs').children[n - 1]; b.focus({ preventScroll: true });
  const left = 6 - used;
  if (bl === bh) { tell($('bulbsay'), `Bulb ${bl} is the broken one. You opened ${used + 1} covers. This time a bulb never said "found". Lit or dark was enough, because everything before the break is lit and everything after it is dark.`, 'yes'); unlock(1); }
  else if (!left) tell($('bulbsay'), `The broken bulb is somewhere from ${bl} to ${bh}. Start again, and look at how many bulbs each cover rules out.`, 'no', 'Out of covers');
  else tell($('bulbsay'), `Bulb ${n} is ${dark ? 'dark, so the break is there or before it' : 'lit, so the break is after it'}. It is from ${bl} to ${bh}. ${left} left.`);
}
$('bulbagain').addEventListener('click', bulbs);

/* Lock 2: three gaps, tested on every year and with no packet */
const GAP = { cmp: ['<=', '<'], low: ['middle', 'low + 1', 'middle + 1'], high: ['high - 1', 'middle - 1', 'middle'] };
const gap = id => { const s = el('select'); s.id = 'g-' + id; s.setAttribute('aria-label', { cmp: 'Comparison in the loop', low: 'New value of low', high: 'New value of high' }[id]); s.append(...['____'].concat(GAP[id]).map(v => { const o = el('option', v); o.value = v; return o; })); return s; };
$('code').append('low = 1965\nhigh = 2027\nresult = None\nwhile low ', gap('cmp'), ' high and result is None:\n    middle = (low + high) // 2\n    seat = look(middle)\n    if seat == "tissue":\n        result = middle\n    elif seat == "cat":\n        low = ', gap('low'), '\n    else:\n        high = ', gap('high'), '\nprint(result)');
function runFor(packet, c) {
  let l = LO, h = HI, n = 0, result = null; const t = [];
  while ((c.cmp === '<=' ? l <= h : l < h) && result === null) {
    const m = Math.floor((l + h) / 2); n++; t.push([l, h, m]);
    if (n > 200) return { loop: 1, n, t };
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
const RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => { tell($('runsay'), RUNSAY); $('trace').replaceChildren(); });
$('run').addEventListener('click', () => {
  const c = { cmp: $('g-cmp').value, low: $('g-low').value, high: $('g-high').value };
  $('trace').replaceChildren();
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  const v = judge(c), lines = (t, a) => t.slice(a, a + 4).map(([l, h, m]) => el('li', `low = ${l}  high = ${h}  middle = ${m}`));
  if (v.kind === 'ok') { tell($('runsay'), `It finds the packet in every year, and it stops when there is no packet. It never needs more than ${v.worst} tickets.`, 'yes'); unlock(2); return; }
  wrong(v.kind);
  if (v.kind === 'forever') { tell($('runsay'), `${v.real ? 'With the packet on ' + v.p : 'With no packet in any year'}, Q never stops. The last lines below are all the same, so nothing is being ruled out. What must happen to the middle year once you have visited it?`, 'no'); $('trace').append(...lines(v.r.t, v.r.t.length - 4)); }
  else if (v.kind === 'past') { tell($('runsay'), `With the packet on ${v.p}, the program prints None. It stopped when low was ${v.r.l} and high was ${v.r.h}. How many years were left to check?`, 'no'); $('trace').append(...lines(v.r.t, Math.max(0, v.r.t.length - 4))); }
  else tell($('runsay'), `It finds every packet, but it can need ${v.worst} tickets, and you have 8. After each trip, the program throws away only a few years. How much could it throw away?`, 'no', 'Too slow');
});

/* Lock 3 */
quiz($('why'), [
  ['The middle gets closer to the packet with every ticket.', 'It often does not. Search 1 to 100 for 49: the first middle is 50, one away. The next is 25, which is 24 away.'],
  ['The packet is always somewhere from low to high.', 'That helps to show that the answer is right. But there may be no packet at all, and it does not show that the loop ends.'],
  ['Halving 63 years takes about 6 tickets, so it ends by then.', 'That says how long it takes if the range keeps shrinking. You still need a reason why the range must shrink every time.'],
  ['Each ticket makes the range smaller, until no years are left.', 'The middle year is always thrown away, so the range loses at least one year each time. A whole number cannot go down for ever without reaching zero.', 1]], () => unlock(3));

/* Lock 4: search on the answer */
const PAGES = [8, 3, 9, 5, 4, 7, 6, 2];
let fl, fh, used4;
const pack = lim => { const out = [[]]; let sum = 0; for (const p of PAGES) { if (sum + p > lim) { out.push([]); sum = 0; } out[out.length - 1].push(p); sum += p; } return out; };
function folders() { fl = 9; fh = 44; used4 = 0; $('try').disabled = false; $('folders').replaceChildren(); tell($('limsay'), 'A limit of 44 puts everything in one folder. A limit below 9 cannot hold the longest section.'); range4(44); }
function range4(v) { $('lim').min = fl; $('lim').max = fh; $('lim').value = v; label4(); }
function label4() { $('limlab').textContent = `Limit: ${$('lim').value} pages. The answer is from ${fl} to ${fh}. ${7 - used4} tickets left.`; }
$('lim').addEventListener('input', label4);
$('limagain').addEventListener('click', folders);
$('try').addEventListener('click', () => {
  const lim = +$('lim').value, f = pack(lim), ok = f.length <= 3; used4++;
  if (ok) fh = lim; else fl = lim + 1;
  $('folders').replaceChildren(...f.map((x, i) => { const d = el('div', null, 'folder' + (i > 2 ? ' over' : '')); d.append(el('b', `Folder ${i + 1}: ${x.reduce((a, b) => a + b)}`), ...x.map(p => el('span', p, 'pg'))); return d; }));
  range4(ok ? fl : fh);
  const fact = `A limit of ${lim} needs ${f.length} ${f.length === 1 ? 'folder' : 'folders'}, so it is ${ok ? 'enough. Can it be smaller?' : 'too small.'}`;
  if (fl === fh) { $('try').disabled = true; tell($('limsay'), `The smallest limit is ${fl}. The pages were never sorted, so what did you halve? The answer itself. Every limit below ${fl} is too small, and every limit from ${fl} up is enough. Contest setters like to hide Halve this way.`, 'yes'); $('folders').replaceChildren(...pack(fl).map((x, i) => { const d = el('div', null, 'folder'); d.append(el('b', `Folder ${i + 1}: ${x.reduce((a, b) => a + b)}`), ...x.map(p => el('span', p, 'pg'))); return d; })); unlock(4); }
  else if (used4 >= 7) { $('try').disabled = true; tell($('limsay'), fact + ' Start again: which limit would rule out about half of the answers?', 'no', 'Out of tickets'); }
  else tell($('limsay'), fact);
});

/* The lever */
$('pull').addEventListener('click', () => {
  const y = +$('hide').value;
  if (!Number.isInteger(y) || y < LO || y > HI) { $('pulled').textContent = 'Choose a whole year from 1965 to 2027.'; return; }
  const r = runFor(y, { cmp: '<=', low: 'middle + 1', high: 'middle - 1' });
  $('pulled').textContent = `${r.t.map(t => t[2]).join(', ')}. Found in ${r.n} ${r.n === 1 ? 'ticket' : 'tickets'}.`;
});
$('reset').addEventListener('click', () => { try { localStorage.removeItem(KEY); } catch (e) { /* no storage */ } location.reload(); });

start(); wall(); tab(0); locks(); bulbs(); folders();
if (S.solved) { free = true; at = null; draw(); reveal(); tell($('say'), 'You have solved this one. Tap any year to visit it.'); over = true; draw(); }
})();
