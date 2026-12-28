/* Wrong DSA, Season 2, episode 3: backtracking. The reader seats seven aunties at a round table and finds out who does not like whom. Then the reader
   writes a card for a waiter who tries everything, and who can also say for certain that there is no way */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-s2-3'), IMG = '../img/s2-3-';
const wrong = window.KIT.wall([
  ['hungry', IMG + 'hungry.jpg', 'The soup is cold, and three aunties are still standing.', 'Run out of tickets at the table.'],
  ['quit', IMG + 'quit.jpg', 'He tried once. Then he told the bride to cancel the wedding.', 'Send a waiter who gives up too early.'],
  ['round', IMG + 'round.jpg', 'He has asked the same auntie to sit down 500 times.', 'Send a waiter who never stops.']], S, save);
const WHO = [['Mei', '#d9d9e3'], ['Rosnah', '#ff9ec2'], ['Kamala', '#ffb52e'], ['Swee', '#7fd08a'], ['Dolly', '#b79cf0'], ['Farida', '#6fc3f2'], ['Girlie', '#ff8a66']], N = 7, TICKETS = 32, NS = 'http://www.w3.org/2000/svg';
const FIGHT = { '0,3': 'Swee borrowed her best plastic box in 1998. It never came back.', '0,5': 'They are wearing the same dress today.', '1,2': 'Whose curry is better? Nobody else dares to say.', '1,3': 'Swee told everybody how the drama ends.', '2,5': 'It is about a parking space.', '2,6': 'They have bought the same present.', '3,5': 'It is about a karaoke machine at 2 in the morning.', '3,6': 'Girlie posted a photo of Swee with closed eyes.', '4,5': 'Farida choped her seat in 2015.', '4,6': 'Girlie called her "big sister". Dolly is younger.' };
const key = (a, b) => (a < b ? `${a},${b}` : `${b},${a}`), hate = (a, b, more) => key(a, b) in FIGHT || (more && key(a, b) === '2,3'), name = i => WHO[i][0];
const mk = (t, o, s) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (s !== undefined) e.textContent = s; return e; };
const list = l => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);

/* Part 1: the table */
let sit, used, state, known = new Set(), tried, asked = 0;
function reset() { clearFail(); how.off(false); sit = [0]; used = 0; tried = {}; state = 'play'; draw(); tell($('say'), known.size ? 'Everybody stands up again, but Irfan keeps his list of fights.' : 'Auntie Mei is sitting. Who sits down beside her?'); }
const here = () => tried[sit.join()] || (tried[sit.join()] = new Set());
const blocked = i => known.has(key(sit[sit.length - 1], i)) || (sit.length === N - 1 && known.has(key(0, i)));
function draw() {
  const at = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / N; return [180 + 122 * Math.cos(a), 168 + 122 * Math.sin(a)]; };
  $('table').replaceChildren(mk('circle', { cx: 180, cy: 168, r: 82, class: 'cloth' }), mk('circle', { cx: 180, cy: 168, r: 34, class: 'susan' }), ...Array.from({ length: N }, (_, i) => { const [x, y] = at(i), g = mk('g', {}); g.append(mk('circle', { cx: x, cy: y, r: 34, fill: i < sit.length ? WHO[sit[i]][1] : 'none', class: i < sit.length ? 'seat' : i === sit.length ? 'seat next' : 'seat free' }), mk('text', { x, y: y + 5, class: 'nm' }, i < sit.length ? name(sit[i]) : i + 1)); return g; }));
  $('table').setAttribute('aria-label', `At the table: ${list(sit.map(name))}`);
  const rest = WHO.map((_, i) => i).filter(i => !sit.includes(i)), on = state === 'play', left = rest.filter(i => !blocked(i) && !here().has(i));
  $('ask').textContent = state === 'won' ? 'Everybody is sitting.' : `Seat ${sit.length + 1}: who sits beside Auntie ${name(sit[sit.length - 1])}?`;
  $('guests').replaceChildren(...rest.map(i => { const b = el('button'), d = el('i'); d.style.background = WHO[i][1]; b.append(d, el('span', name(i))); b.disabled = !on || blocked(i); if (blocked(i)) b.append(el('small', 'has a fight here')); else if (here().has(i)) b.append(el('small', 'tried here')); b.addEventListener('click', () => place(i)); return b; }));
  $('back').disabled = !on || sit.length < 2; $('back').className = on && !left.length ? 'go' : 'plain';
  $('tried').textContent = on && !left.length && sit.length > 1 ? 'You have nobody new to try in this seat.' : '';
  $('fights').replaceChildren(...(known.size ? [...known].map(k => { const [a, b] = k.split(',').map(Number); return el('li', `${name(a)} and ${name(b)}: ${FIGHT[k]}`); }) : [el('li', 'No fights yet.')]));
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  $('again').className = on ? 'plain' : 'go'; $('hint').hidden = !on;
}
function place(i) {
  if (state !== 'play' || blocked(i)) return; clearFail(); used++; here().add(i); const last = sit[sit.length - 1]; let t, k;
  if (hate(last, i)) { known.add(key(last, i)); t = `${name(last)} and ${name(i)} jump up again. ${FIGHT[key(last, i)]}`; k = 'no'; }
  else if (sit.length === N - 1 && hate(i, 0)) { known.add(key(0, i)); t = `The table is round, so ${name(i)} also sits beside Mei. ${FIGHT[key(0, i)]}`; k = 'no'; }
  else { sit.push(i); t = `Auntie ${name(i)} sits down and smiles.`; }
  if (sit.length === N) { state = 'won'; draw(); how.off(true); tell($('say'), `${list(sit.map(name))} are all happy. There are 720 ways to fill the six free seats, and you found one with ${used} tickets. Read on.`, 'yes', 'Dinner is served'); part2(); return; }
  if (used >= TICKETS) { lose(); return; }
  draw(); tell($('say'), t, k, k && 'Hmph!');
}
function lose() {
  state = 'lost'; draw(); wrong('hungry'); how.lost(); tell($('say'), 'The tickets are gone, and nobody has eaten. Start again. Irfan keeps his list, so you already know more. When you are stuck, take back one auntie and not all of them.', 'no', 'Out of tickets');
  failPic($('game'), IMG + 'hungry.jpg', 'Four aunties sit at the round table with empty bowls and angry faces, and Auntie Mei knocks with a spoon. Irfan and Devi are exhausted. Kopi lies on his back among empty prawn shells.', [['Auntie Mei', 'I am 91. I cannot wait for ever.', '4%', '4%', '48%', '40%'], ['Irfan', 'We were so close.', '56%', '4%', '40%', '55%']]);
}
$('back').addEventListener('click', () => { if (state !== 'play' || sit.length < 2) return; clearFail(); const g = sit.pop(); draw(); tell($('say'), `Auntie ${name(g)} stands up again. That is free.`); });
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  tell($('say'), ['Devi: "I go from seat to seat. In each seat I try the aunties from left to right."', 'Devi: "If nobody fits, the mistake is earlier. I take back only the last one, and then I try the next auntie in that seat."', 'Devi: "Look at the ones marked as tried here. If all of them are tried, take back one more."'][asked++ % 3]); if (asked > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'One seat at a time, and one step back at a time.', begin() { known = new Set(); reset(); }, end: reset,
  *steps() {
    const next = () => WHO.map((_, i) => i).find(i => !sit.includes(i) && !blocked(i) && !here().has(i)); let backs = 0;
    yield 'We go from seat to seat. In each seat we try the aunties from left to right, and we check at once.';
    while (next() !== undefined) place(next()); yield `Now we are stuck. ${name(sit[sit.length - 1])} is sitting, and nobody who is left fits beside her. We do not start again. We take back only the last auntie.`;
    while (state === 'play') {
      while (next() === undefined) { $('back').click(); backs++; } if (backs === 1 || backs === 2) yield 'We are one seat back. Here we go on with the next auntie whom we have not tried in this seat.';
      while (state === 'play' && next() !== undefined) place(next());
      if (state === 'play' && backs === 3) yield 'We are stuck again. Sometimes we have to take back two or three, one after the other. But the first ones stay as long as they can.';
    }
    return 'We never tried the same seating twice, and we never forgot one.';
  }
});

/* Part 2: the waiter follows the card on two tables */
const MAX = 500;
function serve(more, every, stuck, order) {
  const good = t => t.every((a, i) => i === t.length - 1 || !hate(a, t[i + 1], more)) && (t.length < N || !hate(t[N - 1], 0, more)); let t = [0], tr = [new Set()], n = 0; const log = [];
  for (;;) {
    const free = WHO.map((_, i) => i).filter(i => i && !t.includes(i)), c = order ? free.find(i => !tr[tr.length - 1].has(i)) : free[0];
    if (c === undefined) {
      if (stuck === 0) return { end: 'no', n, log }; if (stuck === 1) { t = [0]; tr = [new Set()]; log.push('all stand up'); if (++n > MAX) return { end: 'more', n: MAX, log }; continue; }
      if (t.length === 1) return { end: 'no', n, log }; log.push(`${name(t.pop())} back`); tr.pop(); continue;
    }
    if (++n > MAX) return { end: 'more', n: MAX, log }; tr[tr.length - 1].add(c); log.push(name(c)); t.push(c);
    if (t.length === N ? good(t) : !every || good(t)) { if (t.length === N) return { end: 'yes', n, log, t }; tr.push(new Set()); } else { t.pop(); log.push('Hmph!'); }
  }
}
let h2 = 0;
$('send').addEventListener('click', () => {
  clearFail(); const v = ['wa', 'wb', 'wc'].map(k => $(k).value); if (v.includes('')) { tell($('say2'), 'The card is not finished. The waiter needs all three lines.'); return; }
  const [a, b, c] = v.map(Number), R = [serve(false, a, b, c), serve(true, a, b, c)], say = ['Before the prawn', 'After the prawn'];
  $('tables').replaceChildren(...R.map((r, i) => { const d = el('div'), u = el('ul'); u.append(...r.log.slice(0, 16).map(x => el('li', x, x === 'Hmph!' ? 'bad' : /back|stand/.test(x) ? 'back' : '')), ...(r.log.length > 16 ? [el('li', '…')] : [])); d.append(el('h3', say[i]), u, el('p', r.end === 'yes' ? `He found a way with ${r.n} tickets: ${list(r.t.map(name))}.` : r.end === 'no' ? `He says after ${r.n} tickets: there is no way.` : `${MAX} tickets are gone, and he is still not finished.`)); return d; }));
  if (R[0].end === 'yes' && R[1].end === 'no') { tell($('say2'), `He found a seating for the first table. For the second one he tried everything that could work, with only ${R[1].n} tickets, and now it is certain that there is no way. Farah is relieved.`, 'yes', 'The waiter is sure'); S.solved = S.solved && !S.solved.skipped ? S.solved : { wait: 1 }; save(); reveal(); return; }
  if (R[0].end === 'no') { wrong('quit'); tell($('say2'), 'You have found a seating for the first table yourself. This waiter says that there is none, because he gives up at the first dead end.', 'no'); failPic($('game2'), IMG + 'quit.jpg', 'A waiter with a bored face shrugs his shoulders in front of an almost full table. Farah stares at him with her mouth open, and the wedding cake is being carried out of the door.', [['Waiter', 'There is no way. I tried once.', '4%', '4%', '50%', '40%'], ['Farah', 'Once?', '66%', '4%', '26%', '40%']]); return; }
  if (R[0].end === 'yes') { tell($('say2'), `The first table worked, but it took ${R[0].n} tickets. For the second one, 500 were not enough. He lets six people sit down although the first two are already fighting.`, 'no', 'Too slow'); return; }
  wrong('round'); tell($('say2'), b === 1 ? 'He sends everybody away, and then he does exactly the same again. He never gets further than the first dead end.' : 'He always asks the same auntie first, even if she has just jumped up. So he never gets to the others.', 'no', 'He goes round in circles');
  failPic($('game2'), IMG + 'round.jpg', 'A dizzy waiter runs around a round table in a circle and has worn a deep track into the carpet. The same auntie is offered the same chair again and rolls her eyes.', [['Waiter', 'Please sit down. Please sit down.', '4%', '4%', '48%', '40%'], ['Auntie', 'You asked me already.', '56%', '4%', '40%', '50%']]);
});
$('hint2').addEventListener('click', () => tell($('say2'), ['Irfan: "If the first two are already fighting, do you need to know who sits in seat 7?"', 'Irfan: "When a seat has nobody left to try, the mistake was made one seat earlier. The other seats may still be right."', 'Irfan: "He must not try the same auntie twice in the same place. But he must not leave one out."'][h2++ % 3]));
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* The tree of four guests */
const G = 'ABCD', PAIR = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'], cut = new Set(['AB']);
function tree() {
  const out = [], dots = []; let seen = 0, ways = 0, leaf = 0; const X = [30, 170, 310, 450, 590];
  const go = (path, dead) => {
    const d = path.length; if (d === 4) { const y = 10 + leaf++ * 15.6; if (!dead) { ways++; dots.push(mk('text', { x: 608, y: y + 4.5, class: 'way' }, path)); } return y; }
    const ys = [...G].filter(c => !path.includes(c)).map(c => { const bad = !dead && d && cut.has([path[d - 1], c].sort().join('')); if (!dead) seen++; const y = go(path + c, dead || bad); return [y, c, bad]; }), y = ys.reduce((s, v) => s + v[0], 0) / ys.length;
    ys.forEach(([cy, c, bad]) => { out.push(mk('line', { x1: X[d], y1: y, x2: X[d + 1], y2: cy, class: dead ? 'off' : bad ? 'bad' : 'on' })); if (d < 3) dots.push(mk('circle', { cx: X[d + 1], cy, r: d < 2 ? 11 : 7.6, class: dead || bad ? 'off' : 'on' }), mk('text', { x: X[d + 1], y: cy + (d < 2 ? 5 : 3.6), class: `${dead || bad ? 'off' : ''} ${d < 2 ? '' : 'tiny'}` }, c)); }); return y;
  };
  const y0 = go('', false); $('tree').replaceChildren(...out, mk('circle', { cx: X[0], cy: y0, r: 9, class: 'root' }), ...dots);
  $('treesay').textContent = `You try ${seen} steps and not 64. ${ways === 0 ? 'No way is left.' : `${ways} ${ways === 1 ? 'way is' : 'ways are'} left.`}`; $('tree').setAttribute('aria-label', $('treesay').textContent);
}
$('pairs').append(...PAIR.map(p => { const b = el('button', `${p[0]} and ${p[1]}`); b.setAttribute('aria-pressed', cut.has(p)); b.addEventListener('click', () => { if (!cut.delete(p)) cut.add(p); b.setAttribute('aria-pressed', cut.has(p)); tree(); }); return b; })); tree();

window.KIT.sorter($('sort'), ['Try and Take Back', 'Something else'], [
  ['Fill the empty boxes of a Sudoku.', 1, 'Write a number, check the row, the column and the square, and take it back when no number fits.', 'What do you do when you find out that the third number was wrong?'],
  ['Find the biggest number in a list of a million numbers.', 0, 'Look at each number once, and remember the biggest one. Nothing has to be taken back.', 'Do you ever have to change your mind about a number that you have already seen?'],
  ['Colour a map with three colours, so that no two neighbours have the same colour.', 1, 'Colour one place after the other. When no colour is left for a place, go back one step.', 'You have coloured half of the map, and now one place has three neighbours in three colours. What now?'],
  ['Find the shortest way through a train map when every stop counts the same.', 0, 'This is Explore from Season 1. It looks at each station only once, and trying every route would take far too long.', 'Do you need all the possible routes? A search ring by ring looks at each station only once.'],
  ['Which of these eight dishes can you order, so that the bill is exactly $37?', 1, 'Take a dish or leave it. When the bill is more than $37, take the last dish back.', 'You have chosen three dishes, and the bill is already $41. Do you need to think about the others?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
const BAG = [[11, 'Shoes'], [9, 'Rice cooker'], [7, 'Dresses'], [6, 'Books'], [5, 'Snacks'], [4, 'Camera']], take = new Set();
function bags() { const s = [...take].reduce((x, i) => x + BAG[i][0], 0); $('bagsum').textContent = `${s} kg`; return s; }
$('bags').append(...BAG.map(([w, t], i) => { const b = el('button'); b.append(el('b', `${w} kg`), el('span', t)); b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { if (!take.delete(i)) take.add(i); b.setAttribute('aria-pressed', take.has(i)); bags(); }); return b; })); bags();
$('baggo').addEventListener('click', () => {
  const s = bags(); if (!s) { tell($('bagsay'), 'Tap the bags that they take.'); return; }
  if (s === 23) { tell($('bagsay'), 'Shoes, dresses and snacks: 11 + 7 + 5 = 23. The two heaviest bags look good together, but with them you never get to 23. Each bag is in or out, and that makes 64 possibilities.', 'yes'); unlock(1); return; }
  tell($('bagsay'), s > 23 ? `${s} kg is too much. Which bag do you take back?` : `${s} kg. ${23 - s} kg ${take.has(0) && take.has(1) ? 'are missing, and no bag weighs that. Was it a good idea to take both heavy bags?' : 'are still missing.'}`, 'no');
});
/* Lock 2 */
const code = (b, r, p, e) => ['def seat(table, waiting):\n    if waiting == []:\n        return ', b, '\n    for a in waiting.copy():\n        if fits(table, a):\n            table.append(a)\n            waiting.remove(a)\n            if seat(table, waiting):\n                return ', r, '\n            ', p, '\n            waiting.append(a)\n    return ', e];
$('code1').textContent = code('True', 'True', 'table.pop()', 'False').join('');
quiz($('readq'), [['It takes the last person back, because the rest could not be seated.', 'The program only gets to this line when seat gave back False. Then the last person goes back to the people who wait.', 1], ['It seats the last person who is still waiting.', 'append seats somebody. pop takes the last thing out of a list.'], ['It ends the program, because everybody has a seat now.', 'When everybody has a seat, the program leaves with return True, one line earlier.']], () => { $('write').hidden = false; });
const GAP = { p: ['table.clear()', 'table.pop()', 'pass'], b: ['False', 'True'], e: ['True', 'False'] };
$('code2').append(...code(window.KIT.gap('b', 'Nobody is waiting', GAP.b), 'True', window.KIT.gap('p', 'When the rest does not work', GAP.p), window.KIT.gap('e', 'When nobody fits', GAP.e)));
/* a party: the people in line, and the pairs that do not fit */
const PARTY = [['ABC', []], ['ABCD', ['AB', 'BC', 'AD']], ['ABC', ['AB', 'BC', 'AC']]];
function py(who, no, B, P, E) {
  const table = [], waiting = [...who], fits = a => !table.length || !no.includes([table[table.length - 1], a].sort().join(''));
  const seat = () => { if (!waiting.length) return B; for (const a of waiting.slice()) if (fits(a)) { table.push(a); waiting.splice(waiting.indexOf(a), 1); if (seat()) return true; if (P === 0) table.length = 0; else if (P === 1) table.pop(); waiting.push(a); } return E; };
  const r = seat(); return `${r ? 'True' : 'False'} [${table.join(', ')}]`;
}
$('run').addEventListener('click', () => {
  const p = GAP.p.indexOf($('g-p').value), b = $('g-b').value, e = $('g-e').value; if (p < 0 || !b || !e) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  for (const [who, no] of PARTY) {
    const got = py(who, no, b === 'True', p, e === 'True'), want = py(who, no, true, 1, false);
    if (got !== want) { tell($('runsay'), `The guests are ${list([...who])}. ${no.length ? `${list(no.map(x => x[0] + ' and ' + x[1]))} do not fit.` : 'They all like each other.'} The program gives back ${got.split(' ')[0]} with the table ${got.slice(got.indexOf('['))}. It should be ${want.split(' ')[0]} with ${want.slice(want.indexOf('['))}.`, 'no', 'Wrong answer'); return; }
  }
  tell($('runsay'), 'All three parties are right. In the second one, the program had to take people back. In the third one it says False, because there is no way.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['He is always fast, because he cuts branches.', 'Cutting helps only when he notices a problem early. If the problems show up only at the end, almost the whole tree is left.'],
  ['He may miss a good seating, because he never looks at the branches that he cuts.', 'Every seating in a cut branch begins with two neighbours who are fighting. So none of them can be good.'],
  ['He finds a way if there is one. But with bad luck, it can take far longer than the party.', 'With 16 guests there are more than a trillion orders. Cutting never loses a good one, but nobody can promise that enough is cut.', 1],
  ['He needs about 16 × 16 tickets, one for each pair of guests.', 'Checking all pairs is quick, but it only tells you who is fighting. It does not give you a seating.']], () => unlock(3));
/* Lock 4 */
let men = [];
const clash = (a, b) => a !== b && (a[0] === b[0] || a[1] === b[1] || Math.abs(a[0] - b[0]) === Math.abs(a[1] - b[1]));
function floor() {
  $('floor').replaceChildren(...Array.from({ length: 36 }, (_, i) => { const p = [Math.floor(i / 6), i % 6], m = men.find(q => q[0] === p[0] && q[1] === p[1]), bad = m && men.some(q => clash(m, q)), b = el('button', m ? '📷' : '', `${(p[0] + p[1]) % 2 ? 'dk' : ''} ${bad ? 'bad' : m ? 'on' : ''}`); b.setAttribute('aria-label', `Row ${p[0] + 1}, column ${p[1] + 1}${m ? ', photographer' : ''}`); b.addEventListener('click', () => { if (m) men = men.filter(q => q !== m); else if (men.length < 6) men.push(p); floor(); $('floor').children[i].focus({ preventScroll: true }); const c = men.filter(q => men.some(r => clash(q, r))).length; if (men.length === 6 && !c) { tell($('floorsay'), 'All six are happy. On this floor there are only 4 ways, out of 720 with one photographer in each row and column. With 8 rows and 8 columns, this is a famous puzzle about queens on a chessboard. It has 92 answers.', 'yes'); unlock(4); } else tell($('floorsay'), c ? `${c} photographers can see each other.` : `${men.length} of 6 are standing.`); }); return b; }));
}
$('clearfloor').addEventListener('click', () => { men = []; floor(); tell($('floorsay'), 'The floor is empty.'); }); floor();

/* The maze: dig, and take back steps when you cannot dig on */
const W = 17, H = 10, C = 36; let open, kopi, way = false, moves;
const D = { u: [0, -1], d: [0, 1], l: [-1, 0], r: [1, 0] }, id = (x, y) => y * W + x, link = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`);
function dig() {
  open = new Set(); const seen = new Set([0]), st = [0]; let ends = 0, dug = false;
  while (st.length) { const c = st[st.length - 1], x = c % W, y = Math.floor(c / W), o = Object.values(D).map(([a, b]) => [x + a, y + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < W && b < H && !seen.has(id(a, b))); if (!o.length) { st.pop(); if (dug) ends++; dug = false; continue; } const [a, b] = o[Math.floor(Math.random() * o.length)], n = id(a, b); open.add(link(c, n)); seen.add(n); st.push(n); dug = true; }
  kopi = 0; moves = 0; way = false; maze(); tell($('mazesay'), `The computer opened all ${W * H} places. It was stuck ${ends} times, and each time it only had to take back a few steps.`);
}
function route() { const from = { 0: -1 }, q = [kopi]; from[kopi] = -1; while (q.length) { const c = q.shift(); if (c === W * H - 1) break; for (const [a, b] of Object.values(D)) { const x = c % W + a, y = Math.floor(c / W) + b, n = id(x, y); if (x >= 0 && y >= 0 && x < W && y < H && open.has(link(c, n)) && !(n in from)) { from[n] = c; q.push(n); } } } const r = []; for (let c = W * H - 1; c !== -1; c = from[c]) { r.push(c); if (c === kopi) break; } return r; }
function maze() {
  const out = [mk('rect', { x: 0, y: 0, width: W * C, height: H * C + 12, class: 'floorm' })], X = c => c % W * C + C / 2, Y = c => Math.floor(c / W) * C + C / 2 + 6; let d = '';
  if (way) out.push(mk('polyline', { points: route().map(c => `${X(c)},${Y(c)}`).join(' '), class: 'route' }));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = id(x, y); if (x < W - 1 && !open.has(link(c, c + 1))) d += `M${(x + 1) * C} ${y * C + 6}v${C}`; if (y < H - 1 && !open.has(link(c, c + W))) d += `M${x * C} ${(y + 1) * C + 6}h${C}`; }
  out.push(mk('path', { d: `${d}M2 6H${W * C - 2}V${H * C + 6}H2Z`, class: 'walls' }), mk('text', { x: X(W * H - 1), y: Y(W * H - 1) + 8, class: 'em' }, '🦐'), mk('text', { x: X(kopi), y: Y(kopi) + 8, class: 'em' }, '🐈')); $('maze').replaceChildren(...out);
}
function step(k) { const [a, b] = D[k], x = kopi % W + a, y = Math.floor(kopi / W) + b, n = id(x, y); if (x < 0 || y < 0 || x >= W || y >= H || !open.has(link(kopi, n))) return; kopi = n; moves++; maze(); if (n === W * H - 1) tell($('mazesay'), `Kopi has the prawn after ${moves} steps.`, 'yes', 'Yum'); }
[['mu', 'u'], ['ml', 'l'], ['md', 'd'], ['mr', 'r']].forEach(([b, k]) => $(b).addEventListener('click', () => step(k)));
$('maze').addEventListener('keydown', e => { const k = { ArrowUp: 'u', ArrowDown: 'd', ArrowLeft: 'l', ArrowRight: 'r' }[e.key]; if (k) { e.preventDefault(); step(k); } });
$('newmaze').addEventListener('click', dig); $('showway').addEventListener('click', () => { way = !way; $('showway').textContent = way ? 'Hide the way' : 'Show the way'; maze(); }); dig();

lockHints([
  ['Begin with the heaviest bag. It is in or it is out. Try "in" first.', 'With 11 and 9 you have 20 kg, and no bag weighs 3 kg. So one of the two has to go back.', 'Keep the 11, and leave the 9 at home. Now you need 12 kg from 7, 6, 5 and 4.'],
  ['When nobody is waiting, everybody has a seat. Is that good news or bad news?', 'After a try that did not work, the table must look exactly as it did before the try.', 'The last line runs only when the loop has tried everybody and nothing worked.'],
  ['What does the waiter know about every seating in a branch that he cuts?', '16 guests can sit in 20,922,789,888,000 different orders. What happens if the fights show up only at the last seat?'],
  ['Put one photographer in each row, one row after the other.', 'If the first one stands in the corner, no answer exists. Move the first one to the next column.', 'In one answer, the photographer of row 1 stands in column 2, and the one of row 2 stands in column 4.']]);
reset(); if (S.half) part2(1);
if (S.solved) reveal();
})();
