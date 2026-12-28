/* Wrong DSA, Season 2, episode 6: directed graphs and topological sort. The reader hands in twelve forms that need each other. Then a new rule makes a
   circle, and the reader has to find it */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s2-6'), IMG = '../img/s2-6-';
const wrong = window.KIT.wall([
  ['heap', IMG + 'heap.jpg', 'Fifteen visits, eleven officers, no permit.', 'Run out of tickets at the counter.'],
  ['last', IMG + 'last.jpg', 'She began with the last form. It was a very short visit.', 'Hand in Form B much too early.'],
  ['loop', IMG + 'loop.jpg', 'Everybody waits for the person in front. The queue has no beginning.', 'Look for the circle in the wrong place.']], S, save);
const F = [['Form B', [1, 9, 2]], ['Form A', [6, 7]], ['Cat photo', [3, 4]], ['Camera slip', [10]], ['Clean cat letter', [5]], ['Bath booking', [6]], ['Signature', [10]], ['Stamp', [8]], ['Receipt', [11]], ['Stool inspection', [7, 6]], ['Proof of address', []], ['Queue ticket', []]];
const DESK = [0, 7, 4, 9, 2, 6, 11, 1, 5, 8, 3, 10], TICKETS = 15, name = i => F[i][0], needs = (i, rule) => (rule && i === 10 ? [9] : F[i][1]), list = l => (l.length < 2 ? l.join('') : `${l.slice(0, -1).join(', ')} and ${l[l.length - 1]}`);
const NS = 'http://www.w3.org/2000/svg', mk = (t, o, s) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (s !== undefined) e.textContent = s; return e; };
const card = (i, rule) => { const b = el('button'), n = needs(i, rule); b.append(el('b', name(i)), el('span', n.length ? `Needs: ${n.map(name).join(', ')}` : 'Needs nothing')); return b; };

/* Part 1: the counter */
let done, used, state, asked = 0;
function reset() { clearFail(); how.off(false); done = []; used = 0; state = 'play'; draw(); tell($('say'), 'Mr Goh is waiting. Tap a form to hand it in.'); }
function draw() {
  $('desk').replaceChildren(...DESK.map(i => { const b = card(i), k = done.indexOf(i); if (k >= 0) b.classList.add('ok'); b.disabled = k >= 0 || state !== 'play'; b.addEventListener('click', () => hand(i)); return b; }));
  $('done').replaceChildren(...done.map(i => el('li', name(i))));
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function hand(i) {
  if (state !== 'play') return; clearFail(); used++; const miss = F[i][1].filter(j => !done.includes(j));
  if (!miss.length) { done.push(i); if (i === 0) { win(); return; } if (used >= TICKETS) { lose(); return; } draw(); tell($('say'), `Mr Goh stamps it. The ${name(i)} is accepted.`.replace('The Form', 'Form')); return; }
  if (used >= TICKETS || TICKETS - used < 12 - done.length) { lose(miss, i); return; }
  draw(); tell($('say'), `Mr Goh shakes his head. "And where is the ${name(miss[0])}?"`.replace('the Form', 'Form'), 'no', 'Sent away');
  if (i === 0 && done.length < 6) { wrong('last'); squarePic($('game'), IMG + 'last.jpg', 'Devi puts one blue form on the counter. At the same moment a trapdoor opens in the floor and one of her feet is already in it. Mr Goh drinks tea with his eyes closed.', [['Mr Goh', 'Next, please.', '4%', '4%', '38%', '45%'], ['Devi', 'But I only need ONE!', '48%', '4%', '46%', '40%']]); }
}
function win() { state = 'won'; draw(); how.off(true); tell($('say'), `Form B is accepted, with ${used} visits for 12 forms. ${used === 12 ? 'Mr Goh did not send you away even once. He looks a little sad.' : ''} Read on.`, 'yes', 'Kopi may sit'); part2(); }
function lose() {
  state = 'lost'; draw(); wrong('heap'); how.lost(); tell($('say'), `${used >= TICKETS ? 'The tickets are gone' : 'There are not enough tickets left for all the other forms'}, and Kopi still has no permit. Do not begin with the form that you want. Begin with a form that needs nothing.`, 'no', 'Not enough tickets');
  squarePic($('game'), IMG + 'heap.jpg', 'A mountain of coloured forms reaches almost to the ceiling. Only Devi\'s hand with a ticket and Irfan\'s worried eyes look out. Mr Goh waters a small plant on the counter.', [['Mr Goh', 'We are closed. Come back on Monday.', '4%', '4%', '50%', '45%'], ['Irfan', 'Which Monday?', '60%', '36%', '37%', '55%']]);
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  const free = DESK.filter(i => !done.includes(i) && F[i][1].every(j => done.includes(j)));
  tell($('say'), ['Irfan: "Form B is the last one. Look for a form that needs nothing at all."', 'Irfan: "I write a small number on each form: how many papers are still missing. When one is accepted, I make the numbers smaller."', `Irfan: "A form with number 0 is free. Right now, ${free.length === 1 ? 'one form is' : `${free.length} forms are`} free. One of them is the ${name(free[0])}."`.replace('the Form', 'Form')][asked++ % 3]); if (asked > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Twelve forms, twelve visits.', begin: reset, end: reset,
  *steps() {
    yield 'Do not begin with Form B. Look through all the cards for one that needs nothing. There are two of them.';
    hand(10); hand(11); yield 'The Proof of address and the Queue ticket need nothing. Now cross them out on all the other cards.';
    hand(3); hand(6); hand(8); yield 'The Camera slip, the Signature and the Receipt needed only one of these two. So all three were free.';
    hand(7); hand(5); yield 'The Receipt was the only thing that the Stamp needed. The Signature was enough for the Bath booking.';
    hand(1); hand(9); hand(4); yield 'Form A and the Stool inspection both needed the Stamp and the Signature. We look only for cards on which everything is crossed out.';
    hand(2); hand(0); return 'Another order works too. The only important thing is that everything comes after the things that it needs.';
  }
});

/* Part 2: a circle */
let pick = new Set(), h2 = 0; const RING = [10, 9, 6];
function draw2() { $('desk2').replaceChildren(...DESK.map(i => { const b = card(i, true); if (i === 10) b.classList.add('new'); b.setAttribute('aria-pressed', pick.has(i)); b.disabled = !!S.loop; b.addEventListener('click', () => { if (!pick.delete(i)) pick.add(i); draw2(); $('desk2').children[DESK.indexOf(i)].focus({ preventScroll: true }); }); return b; })); }
$('loop').addEventListener('click', () => {
  clearFail(); const p = [...pick]; if (!p.length) { tell($('say2'), 'Tap the forms that wait for each other.'); return; }
  if (p.length === 3 && RING.every(i => pick.has(i))) { S.loop = 1; save(); draw2(); tell($('say2'), 'The Proof of address needs the Stool inspection. The Stool inspection needs the Signature. The Signature needs the Proof of address. None of the three can ever be the first one, so there is no order at all.', 'yes', 'The circle'); $('ask2').hidden = false; $('loop').disabled = true; $('hint2').hidden = true; return; }
  const out = p.find(i => !needs(i, true).some(j => pick.has(j))), un = p.find(i => !p.some(j => needs(j, true).includes(i)));
  tell($('say2'), out !== undefined ? `The ${name(out)} needs nothing that you have tapped. In a circle, each form needs the next one.`.replace('The Form', 'Form') : `Nothing that you have tapped needs the ${name(un)}. It may wait for the circle, but it is not part of it.`.replace('the Form', 'Form'), 'no', 'Not a circle'); wrong('loop');
  squarePic($('game2'), IMG + 'loop.jpg', 'Ten people walk in a queue that forms a circle. Each one taps the shoulder of the next one and looks angry. Mr Goh sits in the middle at a round counter with his eyes closed and smiles.', [['Everybody', 'After you!', '3%', '4%', '32%', '55%'], ['Mr Goh', 'Who is the first one?', '37%', '4%', '50%', '20%']]);
});
$('hint2').addEventListener('click', () => tell($('say2'), ['Irfan: "Begin with the card that has changed. What does it need now?"', 'Irfan: "Go on to that card. What does it need? And that one? Follow the needs until you come back."', 'Irfan: "The Stamp needs a Receipt, and the Receipt needs a Queue ticket. That way ends, so it is not a circle."'][h2++ % 3]));
quiz($('crossq'), [
  ['The Stool inspection needs the Stamp.', 'This arrow is not in the circle. The three forms would still wait for each other.'],
  ['The Signature needs the Proof of address.', 'Now the Signature can come first. Then the Stool inspection has all that it needs, and then the Proof of address. Any arrow of the circle would do.', 1],
  ['Form B needs Form A.', 'Form B waits for the circle, but it is not part of it. Without this line, it would still wait.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { forms: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* The map: all forms with a 0 go on the same day */
const POS = { 10: [55, 95], 11: [55, 255], 3: [170, 30], 6: [170, 150], 8: [170, 255], 5: [285, 100], 7: [285, 255], 4: [400, 90], 1: [400, 178], 9: [400, 275], 2: [525, 45], 0: [640, 170] }; let gone, days;
const arrow = (a, b, cls, r = 24) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), u = dx / l, v = dy / l, x = b[0] - u * (r + 3), y = b[1] - v * (r + 3); return mk('path', { d: `M${a[0] + u * r} ${a[1] + v * r}L${x} ${y}M${x - u * 11 - v * 7} ${y - v * 11 + u * 7}L${x} ${y}L${x - u * 11 + v * 7} ${y - v * 11 - u * 7}`, class: cls }); };
function map(fresh) {
  if (fresh) { gone = []; days = 0; } const rule = $('newrule').checked, left = i => needs(i, rule).filter(j => !gone.includes(j)).length, out = [], free = F.map((_, i) => i).filter(i => !gone.includes(i) && !left(i));
  F.forEach((_, i) => needs(i, rule).forEach(j => out.push(arrow(POS[j], POS[i], gone.includes(j) ? 'past' : ''))));
  F.forEach((_, i) => { const [x, y] = POS[i], g = mk('g', { class: gone.includes(i) ? 'done' : left(i) ? '' : 'free' }); g.append(mk('circle', { cx: x, cy: y, r: 22 }), mk('text', { x, y: y + 7 }, gone.includes(i) ? '✓' : left(i)), mk('text', { x, y: y + 39, class: 'lb' }, name(i))); out.push(g); });
  $('map').replaceChildren(...out); $('day').disabled = !free.length;
  $('mapsay').textContent = gone.length === 12 ? 'All 12 forms are ready after 6 days. The longest chain of arrows has 6 forms, so it cannot be faster.' : free.length ? `Day ${days + 1}: ${list(free.map(name))} can go.` : `Nothing is at 0 any more, and ${12 - gone.length} forms are left. So there must be a circle.`; $('map').setAttribute('aria-label', $('mapsay').textContent); return free;
}
$('day').addEventListener('click', () => { gone.push(...map()); days++; map(); }); $('mapagain').addEventListener('click', () => map(true)); $('newrule').addEventListener('change', () => map(true)); map(true);

window.KIT.sorter($('sort'), ['What Comes First?', 'Something else'], [
  ['Some school topics build on others. Plan the lessons, so that nobody needs a topic that has not been taught.', 1, 'Draw an arrow from each topic to the topics that build on it, and begin with those that need nothing.', 'You cannot teach fractions of fractions before fractions. Which word do you hear in this sentence?'],
  ['Put the names of a class in order from A to Z.', 0, 'Any two names can be compared, so this is Line Up from Season 1. With forms, many pairs have no order at all.', 'Take any two names. Can you always say which one comes first? Could you do that with the forms?'],
  ['A spreadsheet cell adds up other cells, and these add up other cells again. In which order must the computer work them out?', 1, 'A cell can be worked out when all the cells that it uses are ready. If two cells use each other, the spreadsheet warns you about a circle.', 'What must be known before a cell can be worked out? And what if two cells use each other?'],
  ['Which friends can a message reach, if everybody sends it on to all their friends?', 0, 'This is Explore. Friendship goes both ways here, and nothing has to be finished before something else.', 'Does anybody have to wait until something else is finished?'],
  ['Somebody has taken apart a machine and noted which part was under which. Put it together again.', 1, 'A part that lies under another one goes in first. Any order that respects all the notes will do.', 'Can you put in the lid before the motor?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
$('cook').append(...[['Cook the rice', 25, 'nothing'], ['Fry the peanuts', 8, 'nothing'], ['Cut the onions', 6, 'nothing'], ['Cook the sambal', 20, 'the onions'], ['Fry the eggs in the same pan', 7, 'the peanuts'], ['Cut the cucumber', 4, 'nothing'], ['Fill the plates', 5, 'all of the above']].map(r => { const t = el('tr'); t.append(...r.map(c => el('td', String(c)))); return t; }));
$('minsgo').addEventListener('click', () => {
  const v = $('mins').value; if (v === '') { tell($('minssay'), 'Type a number first.'); return; }
  if (+v === 31) { tell($('minssay'), 'The onions, the sambal and the plates make the longest chain: 6 + 20 + 5 = 31. The rice takes the longest of all single steps, but it is ready after 25 minutes, one minute before the sambal.', 'yes'); unlock(1); return; }
  tell($('minssay'), { 75: 'That is right if one person does everything alone. But there are many helpers.', 30: 'Rice and plates take 30 minutes. But is everything else ready when the rice is ready?', 26: 'After 26 minutes, the food is ready. It is not on the plates yet.', 25: 'The rice takes 25 minutes. But the plates still have to be filled, and something else takes even longer.' }[v] || 'Find the chain of steps that takes the longest. Each step in it has to wait for the one before it.', 'no');
});
/* Lock 2: a program with four boxes, and two of them are wrong */
const GAP = { z: ['missing[f] == 0', 'missing[f] > 0'], m: ['missing[form]', 'missing[other]'], c: ['missing[other] == 0', 'missing[other] <= 1'], r: ['ready', 'done'] }, box = (k, l, v) => { const s = window.KIT.gap(k, l, GAP[k]); s.firstChild.remove(); s.value = v; return s; };
$('code2').append('def order(needs):\n    missing = {}\n    for form in needs:\n        missing[form] = len(needs[form])\n    ready = [f for f in needs if ', box('z', 'Which forms can go first', 'missing[f] == 0'), ']\n    done = []\n    while ready:\n        form = ready.pop()\n        done.append(form)\n        for other in needs:\n            if form in needs[other]:\n                ', box('m', 'Which number gets smaller', 'missing[form]'), ' -= 1\n                if ', box('c', 'When the other form is ready', 'missing[other] <= 1'), ':\n                    ready.append(other)\n    return ', box('r', 'What the program gives back', 'done'));
const TEST = [{ shoes: ['socks', 'trousers'], trousers: [], socks: [] }, { B: ['A', 'photo', 'stool'], A: ['stamp', 'sign'], photo: ['sign'], stool: ['stamp'], stamp: ['ticket'], sign: ['ticket'], ticket: [] }, { egg: ['hen'], hen: ['egg'], rice: [] }];
function py(n, z, m, c, r) {
  const K = Object.keys(n), miss = {}, done = []; K.forEach(k => { miss[k] = n[k].length; }); const ready = K.filter(k => (z === GAP.z[0] ? miss[k] === 0 : miss[k] > 0)); let steps = 0;
  while (ready.length) { const f = ready.pop(); done.push(f); if (++steps > 300) return 'never'; K.forEach(o => { if (n[o].includes(f)) { miss[m === 'missing[form]' ? f : o]--; if (c === GAP.c[0] ? miss[o] === 0 : miss[o] <= 1) ready.push(o); } }); }
  return r === 'done' ? done : ready;
}
const show = l => `[${l.map(x => `'${x}'`).join(', ')}]`;
$('run').addEventListener('click', () => {
  const v = ['z', 'm', 'c', 'r'].map(k => $('g-' + k).value), say = ['Getting dressed', 'A small office', 'The hen and the egg'];
  for (let k = 0; k < 3; k++) {
    const n = TEST[k], g = py(n, ...v), want = k === 2 ? 1 : Object.keys(n).length; let t = '';
    if (g === 'never') t = 'the program never stops.'; else { const twice = g.find((x, i) => g.indexOf(x) !== i), early = g.find((x, i) => n[x].some(y => !g.slice(0, i).includes(y))); if (early) t = `the program gives back ${show(g)}. But '${early}' comes before '${n[early].find(y => !g.slice(0, g.indexOf(early)).includes(y))}', which it needs.`; else if (twice) t = `the program gives back ${show(g)}. But '${twice}' is there twice.`; else if (g.length !== want) t = `the program gives back ${show(g)}. ${want === 1 ? "Only 'rice' can be done." : `But there are ${want} things to do.`}`; }
    if (t) { tell($('runsay'), `${say[k]}: ${t}`, 'no', 'Wrong answer'); return; }
  }
  tell($('runsay'), 'All three desks are right. For the hen and the egg, the list has only the rice in it. When the answer is shorter than the list of forms, there is a cycle. This short program looks through all the forms after each one that is done. For thousands of forms, first note for each form which others need it, and look only at those.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['There is an order, but it takes a very fast computer to find it among 500 forms.', 'Which form would be the first one in this order? It would need something that comes before it.'],
  ['Some forms wait for each other in a cycle, so there is no order.', 'Go from a form to one that it needs, and from there to the next. You never get stuck, but there are only 500 forms. So at some point you come back to one that you have already seen.', 1],
  ['All the 500 forms together are one single big cycle.', 'It can be a very small one. Two forms that need each other are enough, and all the others may wait for these two.'],
  ['Nothing is certain. It depends on which form needs which other one.', 'That is true for most questions about forms. But here you know one more thing: no form needs nothing. So where can an order begin?']], () => unlock(3));
/* Lock 4 */
const Q = { A: [50, 45], B: [50, 145], C: [200, 45], D: [200, 145], E: [360, 95] };
$('five').append(...['AC', 'BC', 'BD', 'CE', 'DE'].map(p => arrow(Q[p[0]], Q[p[1]], '')), ...Object.entries(Q).map(([k, [x, y]]) => { const g = mk('g', {}); g.append(mk('circle', { cx: x, cy: y, r: 22 }), mk('text', { x, y: y + 8 }, k)); return g; }));
$('ordgo').addEventListener('click', () => {
  const v = $('ord').value; if (v === '') { tell($('ordsay'), 'Type a number first.'); return; }
  if (+v === 5) { tell($('ordsay'), 'ABCDE, ABDCE, BACDE, BADCE and BDACE. For many forms, you count with Write It Down: for each group of finished forms, note the number of ways to get there.', 'yes'); unlock(4); return; }
  tell($('ordsay'), +v === 120 ? 'That is the number of all orders without any arrows.' : +v > 5 ? 'That is too many. E is always the last one. Which letters can be the first one?' : 'There are more. Write them down in two groups: those that begin with A, and those that begin with B.', 'no');
});

/* The form machine */
const WISH = ['bring a cat to a meeting', 'sit on a stool', 'open a window', 'borrow a pencil', 'eat a second breakfast', 'sing in the lift'], KIND = ['Request', 'Permit', 'Certificate', 'Receipt', 'Proof', 'Declaration', 'Reminder'], OF = ['of good handwriting', 'for one paper clip', 'of having no other form', 'to stand in the queue', 'of a clean desk', 'to use blue ink', 'for a photo of the photo', 'to ask a question', 'of being yourself', 'to leave the building', 'of knowing the way', 'for a new stamp for the old stamp'], WHY = ['signed by a neighbour of your neighbour', 'in three copies, folded in different ways', 'only on days with rain', 'with a photo that shows you from above', 'not older than this morning', 'stamped by somebody who is on holiday', 'filled in with the other hand']; let last = [], count;
const rnd = (a, no) => { const l = a.filter(x => !no.includes(x)); return l[Math.floor(Math.random() * l.length)]; };
function add(first) {
  if (first) { count = 0; last = []; $('chain').replaceChildren(); $('chain').append(el('li', `You want to ${rnd(WISH, [])}.`, 'wish')); $('chainsay').textContent = 'You have one small wish.'; return; }
  const o = rnd(OF, last), w = rnd(WHY, last), k = rnd(KIND, last); last = [o, w, k, ...last].slice(0, 9); count++; const l = el('li'); l.append(el('small', `Form ${String.fromCharCode(65 + Math.floor(Math.random() * 26))}-${10 + Math.floor(Math.random() * 90)}`), el('b', `${k} ${o}`), el('span', w)); $('chain').prepend(l); if ($('chain').children.length > 12) $('chain').lastChild.remove();
  $('chainsay').textContent = `${count} ${count === 1 ? 'form' : 'forms'} before you may begin.${count === 10 ? ' You could also go home.' : count === 20 ? ' Mr Goh is impressed.' : ''}`;
}
$('more').addEventListener('click', () => add()); $('fresh').addEventListener('click', () => add(true)); add(true);

lockHints([
  ['Write down when each step can begin, and when it is finished.', 'The sambal cannot begin before the onions are cut. When is it finished?', 'The plates can only be filled when the slowest of all the other things is ready.'],
  ['When a form is done, whose number of missing papers gets smaller: its own, or that of the others?', 'A form is ready when nothing is missing any more. How much is nothing?', 'The first box and the last box are already right.'],
  ['If there were an order, which form would be the first one? What would it need?', 'Start at any form and always go to one that it needs. Can you go on for ever without seeing a form twice?'],
  ['E needs C and D, so E is always the last one. Now you only have to order four letters.', 'If B comes first, then A, C and D are left, and only A before C is important.', 'With B first there are 3 orders. How many are there with A first?']]);
reset(); draw2(); if (S.loop) { tell($('say2'), 'You have found the circle: Proof of address, Stool inspection and Signature.'); $('ask2').hidden = false; $('loop').disabled = true; $('hint2').hidden = true; } if (S.half) part2(1);
if (S.solved) reveal();
})();
