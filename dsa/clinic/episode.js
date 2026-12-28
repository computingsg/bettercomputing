/* Wrong DSA, Season 2, episode 5: heaps and priority queues. The reader keeps a waiting room in the shape of a tree, in which nobody sits behind a less
   urgent person, while patients are called and new ones walk in. Then the wristbands have to make it fair for people with the same number */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-s2-5'), IMG = '../img/s2-5-';
const wrong = window.KIT.wall([
  ['crash', IMG + 'crash.jpg', 'Everybody has changed chairs with everybody. Nobody has seen a doctor.', 'Run out of tickets in the waiting room.'],
  ['pot', IMG + 'pot.jpg', 'He came with a pot. Now he also has a beard.', 'Call somebody who is less urgent.'],
  ['same', IMG + 'same.jpg', 'Three people, one number, one chair.', 'Forget who came first.']], S, save);
const NS = 'http://www.w3.org/2000/svg', mk = (t, o, s) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (s !== undefined) e.textContent = s; return e; };
const front = i => (i - 1) >> 1, place = i => { const r = Math.floor(Math.log2(i + 1)), n = 2 ** r; return [520 * (i + 1 - n + .5) / n, 38 + r * 82]; }, heat = v => (v >= 60 ? 'h3' : v >= 40 ? 'h2' : v >= 20 ? 'h1' : 'h0');
/* the drawing of a room: lines first, then chairs */
function chairs(box, list, pick, bad, press) {
  const out = []; list.forEach((v, i) => { if (i) { const [a, b] = place(i), [c, d] = place(front(i)); out.push(mk('line', { x1: a, y1: b, x2: c, y2: d, class: bad === i ? 'bad' : '' })); } });
  list.forEach((v, i) => { const [x, y] = place(i), g = mk('g', { class: `${heat(v)} ${pick === i ? 'at' : ''} ${bad === i || (bad > 0 && front(bad) === i) ? 'wrong' : ''}` }); g.append(mk('circle', { cx: x, cy: y, r: 25 }), mk('text', { x, y: y + 7 }, v)); if (press) { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', `Chair ${i + 1}, number ${v}`); g.addEventListener('click', () => press(i)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(i); box.querySelectorAll('g')[i].focus(); } }); } out.push(g); });
  box.replaceChildren(...out);
}
const FACT = [
  ['Who goes first?', 'In a hospital emergency department in Singapore, patients are sorted into groups from P1 to P4. P1 is the most urgent, and the doctors begin at once.'],
  ['350 a day', 'On an average day, about 350 people came to the emergency department of Singapore General Hospital, its own magazine wrote.'],
  ['A clinic on a boat', 'From 1950, a floating clinic went to the islands around Singapore.'],
  ['Eight beds', 'Singapore\'s first hospital for mothers and babies opened in 1888. It had eight beds.'],
  ['One place for all', 'In 1963, a clinic in Queenstown was the first to look after sick people, mothers and children in one building.'],
  ['Brush your teeth', 'In 1969, children learned to brush their teeth at school. A toothbrush and a plastic mug cost 25 cents.'],
  ['A must since 1869', 'On 1 May 1869, the vaccination against smallpox became compulsory in Singapore.']];

/* Part 1: the room */
const START = [91, 69, 66, 61, 25, 45, 22, 39, 52, 19], EVENT = [0, 68, 0, 29, 0, 0], TICKETS = 16, WHO = { 91: 'the boy with the pot', 69: 'a man with a fish bone in his throat', 68: 'a woman with a bee in her ear', 66: 'a baker with a burnt hand', 29: 'a man who only wants to talk' };
let h, at, used, pick, bad, state, asked = 0;
function reset() { clearFail(); how.off(false); h = START.slice(); at = 0; used = 0; state = 'play'; event(); }
function event() { /* at = the event that has just happened and must be repaired */
  let t; const e = EVENT[at]; if (e) { h.push(e); t = `${WHO[e][0].toUpperCase()}${WHO[e].slice(1)} walks in with number ${e}, and sits down on the last chair.`; } else { const v = h[0], l = h.pop(); h[0] = l; t = `Nurse Jaya calls ${WHO[v]}, number ${v}. The last person in the room, number ${l}, takes the front chair.`; }
  pick = bad = -1; draw(); tell($('say'), `${t} Is the rule still true?`);
}
const broken = () => h.findIndex((v, i) => i && h[front(i)] < v);
function draw() {
  chairs($('room'), h, pick, bad, state === 'play' ? press : null); const f = FACT[Math.min(6, at)]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1]));
  $('need').textContent = `Step ${at + 1} of 6. The front chair is at the top. ${pick < 0 ? 'Tap a person, and then a person on the other end of a line.' : `Number ${h[pick]} is ready to swap.`}`;
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  $('answer').disabled = state !== 'play'; $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function press(i) {
  clearFail(); if (pick < 0 || pick === i) { pick = pick === i ? -1 : i; draw(); return; }
  if (front(i) !== pick && front(pick) !== i) { pick = i; draw(); tell($('say'), 'No line joins these two. You can only swap people on the two ends of a line.'); return; }
  swap(i, pick);
}
function swap(i, j) { [h[i], h[j]] = [h[j], h[i]]; used++; pick = bad = -1; if (used >= TICKETS && broken() > 0) { lose(); return; } draw(); tell($('say'), ''); }
$('answer').addEventListener('click', () => {
  const b = broken(); pick = -1; if (b > 0) {
    bad = b; draw(); const call = at < 5 && !EVENT[at + 1], top = Math.max(...h);
    if (call && h[0] !== top) { wrong('pot'); tell($('say'), `Number ${h[0]} would be next, but number ${top} is more urgent. Look at the red line: ${h[b]} sits behind ${h[front(b)]}.`, 'no'); failPic($('game'), IMG + 'pot.jpg', 'The boy with the pot on his head still sits in the waiting room. A white beard has grown out from under the pot down to the floor, and spiders have made webs between his shoes and the chair. Nurse Jaya happily shows a man with the hiccups into the doctor\'s room.', [['Nurse Jaya', 'You with the hiccups, please!', '4%', '4%', '48%', '40%'], ['Boy', 'Is it still Monday?', '56%', '4%', '40%', '55%']]); }
    else tell($('say'), `Look at the red line. Number ${h[b]} sits behind number ${h[front(b)]}, who is less urgent.`, 'no'); return;
  }
  clearFail(); if (at === 5) { state = 'won'; draw(); how.off(true); tell($('say'), `You called four patients in the right order, and two new ones came in between. That took ${used} swaps. ${used <= 13 ? 'It cannot be done with fewer swaps at each step.' : 'If you always swap with the more urgent of the two behind, 13 are enough.'} Read on.`, 'yes', 'A calm clinic'); part2(); return; }
  at++; event();
});
function lose() {
  state = 'lost'; draw(); wrong('crash'); how.lost(); tell($('say'), 'The tickets are gone, and the room is still not ready. When somebody moves back, two people sit behind that chair. Which of them should come forward?', 'no', 'Out of tickets');
  failPic($('game'), IMG + 'crash.jpg', 'Five patients carry their chairs in all directions at the same time and bump into each other in one big pile. The boy with the pot is in the middle of it. Nurse Jaya blows her whistle as loudly as she can. Devi holds one single leg of a chair in her hand and does not know where it belongs.', [['Nurse Jaya', 'Everybody sit DOWN!', '4%', '4%', '46%', '40%'], ['Devi', 'On which chair?', '54%', '4%', '40%', '55%']]);
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  const n = EVENT[at]; tell($('say'), (n ? ['Devi: "Only the new one can be in the wrong place. Compare that person with the one in front."', 'Devi: "If the new one is more urgent, swap the two, and compare again. Stop when the one in front is more urgent."', `Devi: "Follow number ${n} from chair to chair, towards the front."`]
    : ['Devi: "The one in the front chair is probably not urgent at all. Two people sit behind that chair. Look at both."', 'Devi: "Swap with the MORE urgent of the two. If you take the other one, you need another swap."', 'Devi: "Go on with the same person, one row after the other, until both people behind are less urgent."'])[asked++ % 3]); if (asked > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Four calls, two new patients and only 13 swaps.', begin: reset, end: reset,
  *steps() {
    const down = () => { let i = 0; for (;;) { const c = [2 * i + 1, 2 * i + 2].filter(j => j < h.length); if (!c.length) return; const j = c.reduce((a, b) => (h[b] > h[a] ? b : a)); if (h[j] <= h[i]) return; swap(i, j); i = j; } }, up = () => { let i = h.length - 1; while (i && h[front(i)] < h[i]) { swap(i, front(i)); i = front(i); } };
    yield 'Number 91 has been called, and number 19 has taken the front chair. The rest of the room is still right. So only 19 is in the wrong place.';
    swap(0, 1); yield 'Behind 19 sat 69 and 66. The more urgent one is 69, so these two swap. Now 69 is in front of 66 too, and that side is finished.';
    down(); yield 'We follow 19 down, always with the more urgent of the two behind. After three swaps it has reached its place.';
    $('answer').click(); yield 'A new patient, number 68, sits on the last chair. This time we go the other way, from the back to the front.';
    up(); yield '68 passed two people who are less urgent. In front of 68 sits 69, so it stops there.';
    $('answer').click(); down(); yield 'Number 69 was called. The last person took the front chair and went back again, one row after the other.';
    $('answer').click(); up(); $('answer').click(); down(); yield 'Two more steps, and each needed only one path. Nobody else had to stand up.';
    $('answer').click(); down(); $('answer').click(); return 'With a sorted line, almost everybody would have to move for each new patient.';
  }
});

/* Part 2: the wristbands. All eight arrive, then all eight are called */
const P = [['Zul', 60], ['Mei', 35], ['Siti', 60], ['Hana', 5], ['Ben', 60], ['Omar', 35], ['Pot', 95], ['Lily', 20]].map(([n, u], i) => ({ n, u, t: i + 1 }));
const BAND = [['How urgent it is', (a, b) => a.u > b.u], ['The ticket number, and then how urgent it is', (a, b) => a.t < b.t], ['How urgent it is, and then the name', (a, b) => a.u > b.u || (a.u === b.u && a.n < b.n)], ['How urgent it is, and then the ticket number', (a, b) => a.u > b.u || (a.u === b.u && a.t < b.t)]];
function run(list, before) {
  const r = [], out = []; const sw = (i, j) => { [r[i], r[j]] = [r[j], r[i]]; };
  list.forEach(p => { r.push(p); let i = r.length - 1; while (i && before(r[i], r[front(i)])) { sw(i, front(i)); i = front(i); } });
  while (r.length) { out.push(r[0]); const l = r.pop(); if (r.length) { r[0] = l; let i = 0; for (;;) { let j = 2 * i + 1; if (j >= r.length) break; if (j + 1 < r.length && before(r[j + 1], r[j])) j++; if (!before(r[j], r[i])) break; sw(i, j); i = j; } } }
  return out;
}
let h2 = 0;
$('bands').append(...BAND.map(([t, f], k) => {
  const x = el('button', t); x.addEventListener('click', () => {
    clearFail(); [...$('bands').children].forEach(y => y.setAttribute('aria-pressed', y === x)); const o = run(P, f), right = run(P, BAND[3][1]);
    $('called').replaceChildren(...o.map((p, i) => { const l = el('li', null, p.n === right[i].n ? '' : 'bad'); l.append(el('b', p.n === 'Pot' ? 'Boy with pot' : p.n), el('span', `number ${p.u}`), el('small', `ticket ${p.t}`)); return l; }));
    if (k === 3) { tell($('say2'), 'The boy with the pot goes first. Zul, Siti and Ben are equally urgent, and they are called in the order in which they came. Nurse Jaya compares the first part, and looks at the second part only if the first parts are equal.', 'yes', 'Urgent and fair'); $('ask2').hidden = false; $('hint2').hidden = true; return; }
    if (k === 1) { wrong('pot'); tell($('say2'), 'Every ticket number is different, so nobody ever looks at the second part. This is Mdm Oh\'s queue again, and the boy with the pot is number seven.', 'no'); return; }
    wrong('same'); tell($('say2'), k === 0 ? 'Zul came first, but Ben is called before him. The three bands look the same, and the swaps in the room have mixed the people up.' : 'Zul came first, but he is called last of the three. With names, he would always lose against Ben and Siti.', 'no', 'Not fair');
    failPic($('game2'), IMG + 'same.jpg', 'A tall man, a small girl with braids and an old woman, each with a bandaged knee, squeeze onto the same chair and shout. The chair bends and shakes. Nurse Jaya hides her face behind her clipboard.', [['All three', 'My number! My chair!', '4%', '4%', '46%', '50%'], ['Nurse Jaya', 'It is the same number.', '54%', '4%', '42%', '60%']]);
  }); return x;
}));
$('hint2').addEventListener('click', () => tell($('say2'), ['Irfan: "What must decide first: who is more urgent, or who came earlier?"', 'Irfan: "And if the first thing is equal, what would Mdm Oh say?"', 'Irfan: "The ticket numbers are 1, 2, 3 and so on. Two people never have the same one."'][h2++ % 3]));
quiz($('waitq'), [
  ['Call her now, and then go on with the same rule as before.', 'That helps her today. But the next person with a small number will wait for ever again.'],
  ['Give everybody in the room one more point for every ten minutes that they wait.', 'After some hours, even a tiny plaster gets to the front. New people begin at their own number, so a real emergency still goes first.', 1],
  ['Take away the numbers, and go back to first come, first served.', 'Then the boy with the pot has to wait behind everybody who came before him.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { clinic: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* Three ways to run a clinic */
function ways() {
  const r = +$('many').value + 3, n = 2 ** r - 1, W = [['One box. Look at everybody to find the most urgent one', n + 1], ['One sorted line. Everybody may have to move back for a new one', n + 1], ['The room with rows', 3 * (r - 1)]];
  $('fv').textContent = num(n); $('ways').replaceChildren(...W.map(([t, v], i) => { const d = el('div', null, i === 2 ? 'tree' : ''), b = el('i'); b.style.width = `${Math.max(.5, v / (n + 1) * 100)}%`; d.append(el('span', t), b, el('b', num(v))); return d; }));
  $('waysay').textContent = `${num(n)} people sit in ${r} rows. One call and one new patient take at most ${3 * (r - 1)} steps.`; $('ways').setAttribute('aria-label', $('waysay').textContent);
}
$('many').addEventListener('input', ways); ways();

window.KIT.sorter($('sort'), ['Most Urgent First', 'Something else'], [
  ['A school printer always prints the shortest job next. New jobs arrive all day.', 1, 'It needs the smallest one again and again, and the group keeps changing. That is exactly what the room is good at.', 'Does the printer need all jobs in order, or only the next one? And what happens when a new job arrives?'],
  ['Print a list of all pupils from the shortest to the tallest. Nobody comes later.', 0, 'Everybody is there, and you need the whole order once. This is Line Up from Season 1.', 'Will anybody come in or go out after you have begun?'],
  ['A million game scores come in one after the other. Always show the ten best so far.', 1, 'Keep a room with only ten people, and the LOWEST of the ten at the front. A new score has to beat only that one.', 'Do you have to keep all the scores? With whom does a new score have to compare itself?'],
  ['A pile of plates. You always take the one that was put there last.', 0, 'The newest one goes first, so nothing has to be compared. This is Stack Up.', 'What decides here: how urgent a plate is, or only when it came?'],
  ['A stall sells chicken rice. The customers are served in the order in which they came.', 0, 'A simple queue is enough: join at the back, leave at the front. Mdm Oh is happy.', 'Is there anything to compare if everybody is equally urgent?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
const CH = [['Which chair is directly in front of chair 22?', 11, 'Behind chair 2 are 4 and 5. Behind chair 3 are 6 and 7. How do you get from 7 back to 3, and from 6 back to 3?'], ['Chair 13 has two chairs behind it. What is the smaller number of the two?', 26, 'Behind chair 1 are 2 and 3, behind chair 2 are 4 and 5, and behind chair 3 are 6 and 7. What happens to the number each time?'], ['Somebody on chair 100 is the most urgent of all. How many swaps is it to chair 1?', 6, 'Go from chair to chair: 100, 50, 25, and then?']];
$('chairq').append(...CH.map(([t], i) => { const l = el('label', t), n = el('input'); n.type = 'number'; n.id = 'ch' + i; n.inputMode = 'numeric'; l.append(n); return l; }));
$('chairgo').addEventListener('click', () => {
  for (let i = 0; i < 3; i++) { const v = $('ch' + i).value; if (v === '') { tell($('chairsay'), `"${CH[i][0]}" still needs an answer.`); return; } if (+v !== CH[i][1]) { tell($('chairsay'), `"${CH[i][0]}" It is not ${v}. ${CH[i][2]}`, 'no'); return; } }
  tell($('chairsay'), 'Behind chair k are the chairs 2k and 2k + 1. In front of it is half of k, rounded down. So a program does not need to draw any lines. It keeps the whole room in one simple list.', 'yes'); unlock(1);
});
/* Lock 2: a program with four boxes, and two of them are wrong */
const GAP = { t: ['1', 'ticket + 1'], b: ['(ticket, -urgent, name)', '(-urgent, ticket, name)', '(urgent, ticket, name)'], p: ['room.pop()', 'heapq.heappop(room)'], i: ['[0]', '[2]'] }, box = (k, l, v) => { const s = window.KIT.gap(k, l, GAP[k]); s.firstChild.remove(); s.value = v; return s; };
$('code2').append('import heapq\n\ndef clinic(people):\n    room = []\n    ticket = 0\n    for name, urgent in people:\n        ticket = ', box('t', 'The next ticket number', 'ticket + 1'), '\n        heapq.heappush(room, ', box('b', 'The wristband', '(urgent, ticket, name)'), ')\n    called = []\n    while room:\n        band = ', box('p', 'Who is called', 'room.pop()'), '\n        called.append(band', box('i', 'Which part of the band', '[2]'), ')\n    return called');
const MORN = [[['Ann', 40], ['Pot', 95], ['Hana', 5]], [['Zul', 60], ['Pot', 95], ['Ben', 60], ['Mei', 35]], P.map(p => [p.n, p.u])];
const less = (a, b) => { for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] < b[i]; return false; };
function py(list, t, b, p, i) {
  const r = [], out = []; let k = 0; list.forEach(([n, u]) => { k = t === '1' ? 1 : k + 1; r.push(b[1] === 't' ? [k, -u, n] : b[1] === '-' ? [-u, k, n] : [u, k, n]); let j = r.length - 1; while (j && less(r[j], r[front(j)])) { [r[j], r[front(j)]] = [r[front(j)], r[j]]; j = front(j); } });
  if (p === 'room.pop()') r.reverse(); else r.sort((x, y) => (less(x, y) ? -1 : 1)); r.forEach(x => out.push(x[i === '[0]' ? 0 : 2])); return `[${out.map(x => (typeof x === 'string' ? `'${x}'` : x)).join(', ')}]`;
}
$('run').addEventListener('click', () => {
  const v = ['t', 'b', 'p', 'i'].map(k => $('g-' + k).value);
  for (let k = 0; k < 3; k++) { const got = py(MORN[k], ...v), want = py(MORN[k], 'ticket + 1', '(-urgent, ticket, name)', 'heapq.heappop(room)', '[2]'); if (got !== want) { tell($('runsay'), `On morning ${k + 1}, these people come in: ${MORN[k].map(([n, u]) => `${n} (${u})`).join(', ')}. The program calls ${got}. It should be ${want}.`, 'no', 'Wrong answer'); return; } }
  tell($('runsay'), 'All three mornings are right. heapq gives back the smallest thing first, so the minus sign turns the most urgent number into the smallest one.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['999, because the new person may be more urgent than everybody else in the room.', 'The new person can be the most urgent one. But one swap jumps over a whole row, not over one person.'],
  ['About 500, because on average half of the room is less urgent than the new person.', 'Most of these people sit on other paths. They never have to stand up.'],
  ['None, because the last chair is always the right place for somebody who is new.', 'Then the boy with the pot would sit behind people who are less urgent, and the rule would be broken.'],
  ['9, because each swap goes one row forward, and there are only 10 rows.', 'Ten rows have room for 1,023 people. That is why a heap stays fast when it gets big: twice as many people need only one more row.', 1]], () => unlock(3));
/* Lock 4 */
let cloth, cost, hold;
function cloths(first) {
  if (first) { cloth = [6, 2, 9, 3, 4, 7]; cost = 0; hold = -1; }
  $('cloths').replaceChildren(...cloth.map((v, i) => { const b = el('button', String(v), i === hold ? 'at' : ''); b.style.width = `${v * 2.6 + 3}%`; b.setAttribute('aria-label', `Piece of length ${v}`); b.addEventListener('click', () => { if (cloth.length === 1) return; if (hold < 0 || hold === i) { hold = hold === i ? -1 : i; cloths(); $('cloths').children[i].focus({ preventScroll: true }); return; } const s = cloth[hold] + v; cloth = [...cloth.filter((_, k) => k !== i && k !== hold), s]; cost += s; hold = -1; cloths(); if (cloth.length > 1) { tell($('clothsay'), `The new piece has length ${s}, so that costs ${s} tickets.`); return; } if (cost === 76) { tell($('clothsay'), 'You always joined the two shortest pieces. A short piece is sewn again and again, so it should be short. A heap gives you the two shortest ones each time, also with a million pieces. Zip files are packed with the same idea.', 'yes'); unlock(4); } else tell($('clothsay'), `One long bandage for ${cost} tickets. It can be done with fewer. The long pieces should be sewn as few times as possible.`, 'no'); }); return b; }));
  $('clothsum').textContent = `${cost} tickets used. ${cloth.length} ${cloth.length === 1 ? 'piece' : 'pieces'}.`;
}
$('clothagain').addEventListener('click', () => { cloths(true); tell($('clothsay'), ''); }); cloths(true);

/* A real to-do room: a heap of [urgency, order, text] in this browser */
if (!Array.isArray(S.todo)) S.todo = []; S.count = S.count || 0; $('urgent').append(...Array.from({ length: 10 }, (_, i) => { const o = el('option', `${10 - i}${i === 0 ? ', now!' : i === 9 ? ', some day' : ''}`); o.value = 10 - i; return o; })); $('urgent').value = 5;
const sooner = (a, b) => a[0] > b[0] || (a[0] === b[0] && a[1] < b[1]);
function todo(say) {
  const T = S.todo, out = []; T.slice(0, 15).forEach((v, i) => { const [x, y0] = place(i), y = y0 * .74 + 4; if (i) { const [c, d] = place(front(i)); out.unshift(mk('line', { x1: x, y1: y, x2: c, y2: d * .74 + 4 })); } const g = mk('g', { class: heat(v[0] * 10 - 1) }); g.append(mk('circle', { cx: x, cy: y, r: 20 }), mk('text', { x, y: y + 6 }, v[0]), mk('text', { x, y: y + 33, class: 'job' }, v[2].length > 9 && i ? v[2].slice(0, 8) + '…' : v[2])); out.push(g); });
  $('mine').replaceChildren(...out); $('now').textContent = T.length ? `Do this now: ${T[0][2]}` : say || 'The room is empty.'; $('did').disabled = $('empty').disabled = !T.length; save();
}
$('todo').addEventListener('submit', e => { e.preventDefault(); const t = $('task').value.trim(); if (!t) { $('task').focus(); return; } const T = S.todo; T.push([+$('urgent').value, ++S.count, t]); let i = T.length - 1; while (i && sooner(T[i], T[front(i)])) { [T[i], T[front(i)]] = [T[front(i)], T[i]]; i = front(i); } $('task').value = ''; todo(); $('task').focus(); });
$('did').addEventListener('click', () => { const T = S.todo, l = T.pop(); if (T.length) { T[0] = l; let i = 0; for (;;) { let j = 2 * i + 1; if (j >= T.length) break; if (j + 1 < T.length && sooner(T[j + 1], T[j])) j++; if (!sooner(T[j], T[i])) break; [T[i], T[j]] = [T[j], T[i]]; i = j; } } todo('Nothing left. Go outside.'); });
$('empty').addEventListener('click', () => { S.todo = []; todo(); }); todo();

lockHints([
  ['Draw four rows of chairs, and write the numbers on them.', 'The first chair behind chair k has the number 2 times k.', 'To go forward, halve the number, and forget the half if there is one: 100, 50, 25, 12, 6, 3, 1.'],
  ['heapq always gives the smallest thing first. Which number makes the boy with the pot the smallest?', 'Look at what room.pop() does. Does it know anything about the heap?', 'The ticket number and the name on the band are already right.'],
  ['How many people does one swap jump over?', 'The rows have 1, 2, 4, 8 and so on. How many rows do you need for 1,000 chairs?'],
  ['A piece that you join early is paid for again in every later step.', 'So begin with the two shortest pieces. What are the two shortest ones after that?', 'Look at the new pieces too. Begin with 2 and 3, and then join 4 and 5.']]);
reset(); if (S.half) part2(1);
if (S.solved) reveal();
})();
