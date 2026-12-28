/* Wrong DSA, Season 2, episode 2: two pointers and the sliding window. First, two fingers move along 18 closed cards to find the longest run of days
   that needs 30 blocks of ice or less. Then two fingers come from both ends of a line in order, to find one pair of blocks */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-s2-2'), IMG = '../img/s2-2-';
const wrong = window.KIT.wall([
  ['melt', IMG + 'melt.jpg', 'They checked every run twice. The ice did not wait.', 'Run out of tickets in the first game.'],
  ['short', IMG + 'short.jpg', 'He closed one day too early. The children have not forgotten.', 'Give an answer that is not the longest run.'],
  ['pole', IMG + 'pole.jpg', 'Ten blocks weighed, two people squashed, no pair found.', 'Run out of tickets in the second game.']], S, save);
const NEED = [4, 6, 3, 3, 4, 3, 8, 8, 10, 2, 1, 3, 2, 3, 8, 4, 7, 9], ICE = 30, N = 18, TICKETS = 36;
const sum = (a, b, l = NEED) => l.slice(a, b + 1).reduce((x, y) => x + y, 0), days = n => `${n} ${n === 1 ? 'day' : 'days'}`;
const FACT = [
  ['Ice from America', 'In 1854, Whampoa brought natural ice to Singapore by ship, all the way from America. His ice house stood at the river.'],
  ['A bad business', 'Whampoa lost so much money with his ice that he gave up in 1857, after less than three years.'],
  ['Made in Singapore', 'In 1861, Singapore Ice Works sold the first ice that was made here. It cost three cents a pound, two cents less than ice from America.'],
  ['150 tons a day', 'In 1932, Singapore made about 150 tons of ice every day. Few homes had a refrigerator then.'],
  ['The black market', 'After the war, some sellers asked for more than $100 for a ton of ice. The normal price was $22.40.'],
  ['A heavy job', 'In 1980, an ice seller said that he carried 70 katis of ice, about 42 kg, 30 to 40 times a day.'],
  ['It was a ball', 'In the 1950s and 1960s, people ate it as a ball of ice with syrup. They held it in their hands.'],
  ['The name', 'Ice kachang means iced beans. The beans hide at the bottom.']];

/* Part 1: two fingers, one direction */
let a, b, open, used, best, state, back, asked = 0;
function reset() { clearFail(); how.off(false); a = b = 0; open = 1; used = 0; back = 0; best = [0, 0]; state = 'play'; draw(); tell($('say'), 'Both fingers are on day 1. Move the last day to the right to open more cards.'); }
function draw() {
  $('days').replaceChildren(...NEED.map((v, i) => { const d = el('div', null, i >= a && i <= b ? 'in' : i < open ? 'seen' : 'shut'); d.append(el('small', String(i + 1)), el('b', i < open ? v : '?')); if (i === a) d.append(el('i', '▲', 'l')); if (i === b) d.append(el('i', '▲', 'r')); return d; }));
  const t = sum(a, b), bar = el('div', null, 'icebar'), f = el('i'); f.style.width = `${Math.min(100, t / 40 * 100)}%`; if (t > ICE) f.className = 'over'; bar.append(f, el('span'));
  $('need').replaceChildren(el('span', `Day ${a + 1} to day ${b + 1}: ${days(b - a + 1)}, ${t} blocks. ${t > ICE ? `That is ${t - ICE} too many.` : t === ICE ? 'No block is left over.' : `${ICE - t} ${ICE - t === 1 ? 'is' : 'are'} left over.`}`), bar, el('span', `Best run so far: day ${best[0] + 1} to day ${best[1] + 1}, ${days(best[1] - best[0] + 1)}.`, 'best'));
  const off = state !== 'play'; $('lb').disabled = off || a === 0; $('lf').disabled = off || a === b; $('rb').disabled = off || a === b; $('rf').disabled = off || b === N - 1; $('answer').disabled = off;
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  $('again').className = off ? 'go' : 'plain'; $('hint').hidden = off; const [h, s] = FACT[Math.min(7, Math.floor((open - 1) / 2.4))]; $('fact').replaceChildren(el('b', h), el('p', s));
}
/* could a run that ends on a closed card still be longer than the best one? */
const sure = () => { let i = 0; while (sum(i, open - 1) > ICE) i++; return open === N || N - i <= best[1] - best[0] + 1; };
function move(da, db) {
  if (state !== 'play') return; clearFail(); a += da; b += db; open = Math.max(open, b + 1); used++; if (da + db < 0) back = 1;
  if (sum(a, b) <= ICE && b - a > best[1] - best[0]) best = [a, b];
  if (used === TICKETS && !(sure() && best[1] - best[0] === 7)) { lose(); return; }
  draw(); tell($('say'), sum(a, b) > ICE ? 'This run needs too much ice. What can you let go?' : b < N - 1 ? 'This run fits. Can it be longer?' : 'This run fits, and all the cards are open.');
}
$('lf').addEventListener('click', () => move(1, 0)); $('lb').addEventListener('click', () => move(-1, 0)); $('rf').addEventListener('click', () => move(0, 1)); $('rb').addEventListener('click', () => move(0, -1));
$('answer').addEventListener('click', () => {
  clearFail(); const n = best[1] - best[0] + 1;
  if (n < 8) { wrong('short'); tell($('say'), `${days(n)} is not the longest run. ${open < N ? `${N - open} cards are still closed.` : 'All the cards are open, but you went past a longer one.'} Keep moving.`, 'no'); failPic($('game'), IMG + 'short.jpg', 'Uncle Hock has closed the shutter of his stall. A crowd of children with empty bowls stares at him with trembling lips.', [['Uncle Hock', 'I thought that was all!', '4%', '4%', '46%', '36%'], ['Child', 'But I am still hungry.', '54%', '4%', '42%', '50%']]); return; }
  if (!sure()) { tell($('say'), `${days(n)} is good. But ${N - open} ${N - open === 1 ? 'card is' : 'cards are'} still closed. What if the next days need very little ice?`, 'no', 'Not sure yet'); return; }
  state = 'won'; draw(); how.off(true); tell($('say'), `Day 10 to day 17, 8 days in a row, with exactly 30 blocks. You used ${used} tickets for 171 possible runs. ${back ? 'Can you do it without going back?' : 'Neither finger had to go back.'} Read on.`, 'yes', 'The longest run'); part2();
});
function lose() {
  state = 'lost'; draw(); wrong('melt'); how.lost(); tell($('say'), 'The tickets are gone, and the ice has melted. How often did you go back to a day that you had already seen? Try it once without ever using the arrow to the left.', 'no', 'Out of tickets');
  failPic($('game'), IMG + 'melt.jpg', 'Uncle Hock, Devi and Irfan stand up to their ankles in a cold puddle. Only one tiny ice cube is left, and Kopi licks it.', [['Uncle Hock', 'Those were 30 blocks.', '4%', '4%', '44%', '66%'], ['Irfan', 'We checked everything twice.', '52%', '4%', '44%', '55%']]);
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  const over = sum(a, b) > ICE, H = [over ? 'Devi: "Too much ice. A longer run would need even more. So which finger has to move?"' : b < N - 1 ? 'Devi: "It fits, so be greedy. Move the last day to the right."' : 'Devi: "Your last finger is at the end. Can a run that starts later still be longer than the best one?"',
    'Devi: "Going back costs a ticket, and we already know what is there. I never go back."', 'Devi: "My rule is short. If it fits, move the last day. If it is too much, move the first day."'];
  tell($('say'), H[asked++ % 3]); if (asked > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: '171 runs, and only 26 tickets.', begin: reset, end: reset,
  *steps() {
    yield 'There are 171 runs. We do not check them one by one. We use only one rule: if the run fits, move the last day. If it needs too much, move the first day.';
    while (sum(a, b) <= ICE) move(0, 1); yield `Day 1 to day ${b + 1} needs ${sum(a, b)} blocks. That is too much. Every longer run from day 1 needs even more, so we are finished with day 1.`;
    while (sum(a, b) > ICE) move(1, 0); yield `Now day ${a + 1} to day ${b + 1} fits again. The last finger can stay where it is, because all the shorter runs are not interesting.`;
    while (b < 8 || sum(a, b) > ICE) { if (sum(a, b) > ICE) move(1, 0); else move(0, 1); } yield 'The days in the middle need a lot of ice. The first finger has to let go of many of them. The fingers come close together, but they still go only one way.';
    while (b < 16) { if (sum(a, b) > ICE) move(1, 0); else move(0, 1); } yield 'Here are the quiet days. Day 10 to day 17 needs exactly 30 blocks, and that is 8 days.';
    move(0, 1); yield 'The last card is open. Day 10 to day 18 is too much, and every run that starts later is shorter. So we are sure.';
    $('answer').click(); return 'Each finger walks along the 18 days once. That is why it is so fast.';
  }
});

/* Part 2: two fingers from both ends. Q thinks of many possible lines of blocks, and always gives the answer that leaves the most of them */
const T2 = 11, POOL = (() => { let s = 7; const r = n => (s = (s * 1103515245 + 12345) % 2147483648) % n, o = []; while (o.length < 900) { const set = new Set(); while (set.size < 12) set.add(9 + r(43)); const l = [...set].sort((x, y) => x - y); let c = 0; l.forEach((x, i) => l.forEach((y, j) => { if (j > i && x + y === 60) c++; })); if (c === 1) o.push(l); } return o; })();
let pool, log, pick, end2, h2 = 0;
function reset2() { clearFail(); pool = POOL; log = []; pick = []; end2 = ''; draw2(); tell($('say2'), 'Tap two blocks. Block 1 is the lightest, and block 12 is the heaviest.'); }
function draw2() {
  $('sacks').replaceChildren(...Array.from({ length: 12 }, (_, i) => { const x = el('button', null, pick.includes(i) ? 'at' : ''), k = el('i'); k.style.height = `${26 + i * 5}px`; x.append(k, el('b', String(i + 1))); if (end2) x.append(el('small', `${pool[0][i]} kg`)); x.setAttribute('aria-label', `Block ${i + 1}`); x.setAttribute('aria-pressed', pick.includes(i)); x.addEventListener('click', () => { if (end2) return; pick = pick.includes(i) ? pick.filter(y => y !== i) : [...pick, i].slice(-2); draw2(); $('sacks').children[i].focus({ preventScroll: true }); }); return x; }));
  $('weigh').disabled = pick.length < 2 || !!end2; $('hint2').hidden = !!end2; $('again2').className = end2 ? 'go' : 'plain'; $('left2').textContent = `${T2 - log.length} of ${T2} tickets left.`;
  $('log').replaceChildren(...log.map(([i, j, r]) => el('li', `${i + 1} and ${j + 1}: ${['too light', '60 kg', 'too heavy'][r + 1]}`, ['light', 'hit', 'heavy'][r + 1])));
}
$('weigh').addEventListener('click', () => {
  clearFail(); const [i, j] = pick.slice().sort((x, y) => x - y); if (log.some(l => l[0] === i && l[1] === j)) { tell($('say2'), 'You have already weighed these two. Look at your list.'); return; }
  const g = { '-1': [], 0: [], 1: [] }; pool.forEach(l => g[Math.sign(l[i] + l[j] - 60)].push(l)); const r = [-1, 1, 0].reduce((x, y) => (g[y].length > g[x].length ? y : x)); pool = g[r]; log.push([i, j, r]); pick = [];
  if (!r) { end2 = 'won'; draw2(); tell($('say2'), `Blocks ${i + 1} and ${j + 1} weigh exactly 60 kg together. You needed ${log.length} ${log.length === 1 ? 'weighing' : 'weighings'} for 66 pairs. If you begin with the lightest and the heaviest, every weighing puts one block away for good.`, 'yes'); S.solved = S.solved && !S.solved.skipped ? S.solved : { ice: 1 }; save(); reveal(); return; }
  if (log.length === T2) { end2 = 'lost'; draw2(); wrong('pole'); const l = pool[0], x = l.findIndex(v => l.includes(60 - v) && v !== 30); tell($('say2'), `The tickets are gone. It could have been blocks ${x + 1} and ${l.indexOf(60 - l[x]) + 1}. When two blocks are too heavy together, what do you know about the heavier one and all the others?`, 'no', 'Out of tickets'); failPic($('game2'), IMG + 'pole.jpg', 'Devi and Irfan lie flat on the ground under a pile of wrapped ice blocks. Uncle Hock scratches his head, and Kopi sits on the very top.', [['Uncle Hock', 'Only 55 more pairs to go.', '4%', '4%', '44%', '55%'], ['Devi', 'There must be a better way.', '52%', '4%', '44%', '40%']]); return; }
  draw2(); tell($('say2'), r < 0 ? `Blocks ${i + 1} and ${j + 1} are too light together.` : `Blocks ${i + 1} and ${j + 1} are too heavy together.`);
});
$('again2').addEventListener('click', reset2);
$('hint2').addEventListener('click', () => tell($('say2'), ['Irfan: "Begin with the lightest one and the heaviest one."', 'Irfan: "Say that 1 and 12 are too heavy. Then 12 is too heavy with every other block too. So put 12 away."', 'Irfan: "If they are too light, put the lighter one away. If they are too heavy, put the heavier one away. Then weigh the two at the ends again."'][h2++ % 3]));
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* How far can he go from each day? */
const far = i => { let j = i; while (j + 1 < N && sum(i, j + 1) <= ICE) j++; return j; };
function reach() {
  const i = $('from').value - 1, j = far(i); $('fv').textContent = i + 1;
  $('reach').replaceChildren(...NEED.map((v, k) => { const d = el('div', null, k >= i && k <= j ? 'fits' : ''), h = el('i'); h.style.height = `${v * 7}px`; d.append(h, el('small', String(k + 1))); return d; }));
  $('reachsay').textContent = `From day ${i + 1} he can open until day ${j + 1}. That is ${days(j - i + 1)}.`; $('reach').setAttribute('aria-label', $('reachsay').textContent);
}
$('from').addEventListener('input', reach); reach();

window.KIT.sorter($('sort'), ['Two Fingers', 'Something else'], [
  ['Here is the number of steps that you walked on each day of a year. Find the shortest run of days with 100,000 steps or more.', 1, 'More days always mean more steps. Take days until you have enough, and then let go of the first ones while it is still enough.', 'What happens to the number of steps when the run gets longer? Can it ever get smaller?'],
  ['On some days Uncle Hock needs ice, and on some days a neighbour gives him ice. Find the longest run that needs 30 blocks or less.', 0, 'A longer run can need less ice again, because a gift can come later. So "too much" no longer means that you can stop. The promise is broken.', 'The run is too long now. What if the neighbour comes tomorrow?'],
  ['Two lists of names are both in order from A to Z. Make one long list in order.', 1, 'Put one finger on each list. Take the smaller name, and move that finger.', 'Look at the first name in each list. Which one must come first in the long list?'],
  ['How much ice was needed between any two dates? A hundred people ask, and the numbers do not change.', 0, 'This is Running Total from the last episode. The dates are given, so there is no best run to look for.', 'Does anybody look for the best run here? Or do they already know the dates?'],
  ['A line of 1,000 numbers is not in order. Find two numbers that make exactly 60, without changing the line.', 0, 'With no order, "too heavy" does not tell you which finger to move. Pigeonhole from Season 1 can do it.', 'The two at the ends are too heavy together. Which one do you put away, if the line is not in order?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
const BOWL = ['peanut', 'mango', 'corn', 'attap seed', 'corn', 'mango', 'jelly', 'peanut', 'jelly', 'red bean'], stops = (id, l, name) => $(id).append(...l.map((v, i) => { const d = el('div'); d.append(el('small', `${name} ${i + 1}`), el('b', v)); return d; }));
stops('bowls', BOWL, 'Bowl'); $('bowls').classList.add('words');
$('bowlgo').addEventListener('click', () => {
  const x = +$('b1').value, y = +$('b2').value; if (!x || !y) { tell($('bowlsay'), 'Type both numbers first.'); return; } if (x < 1 || y > 10 || x > y) { tell($('bowlsay'), 'The bowls have the numbers 1 to 10, and the first one comes before the last one.'); return; }
  const r = BOWL.slice(x - 1, y), t = r.find((v, i) => r.indexOf(v) !== i);
  if (t) tell($('bowlsay'), `In bowls ${x} to ${y}, ${t} comes twice. Move your first finger until one of them is gone.`, 'no'); else if (r.length < 5) tell($('bowlsay'), `Bowls ${x} to ${y} are all different. But there is a longer run than ${r.length}.`, 'no');
  else { tell($('bowlsay'), 'Bowls 4 to 8: attap seed, corn, mango, jelly, peanut. The last finger took a new bowl each time. When a topping came twice, the first finger let go until it was there only once.', 'yes'); unlock(1); }
});
/* Lock 2 */
const code = (c, t, r) => ['def longest(blocks, ice):\n    left = 0\n    total = 0\n    best = 0\n    for right in range(len(blocks)):\n        total += blocks[right]\n        while ', c, ':\n            total -= ', t, '\n            left += 1\n        best = max(best, ', r, ')\n    return best'];
$('code1').textContent = code('total > ice', 'blocks[left]', 'right - left + 1').join('');
quiz($('readq'), [['At 0. The first finger only moves when a run is finished.', 'Look at the while loop. After the third number, the total is 3 + 1 + 4 = 8, and that is more than 6.'], ['At 1. The 3 had to go, and after that everything fits.', 'After the 3 has gone, the total is 5. But then right moves to the last number, and 2 more makes 7.'], ['At 2. The 3 had to go first, and the 1 had to go later.', 'With 4 the total was 8, so the 3 went. With 2 the total was 7, so the 1 went. The last run is 4 and 2.', 1]], () => { $('write').hidden = false; });
const GAP = { c: ['total < ice', 'total > ice', 'total >= ice'], t: ['blocks[right]', '1', 'blocks[left]'], r: ['right - left', 'right - left + 1', 'total'] };
$('code2').append(...code(window.KIT.gap('c', 'When to let go', GAP.c), window.KIT.gap('t', 'What to take away', GAP.t), window.KIT.gap('r', 'How long the run is', GAP.r)));
const TEST = [[[3, 1, 4, 2], 6], [[5, 5, 5, 1, 1, 1], 7], [NEED, 30]];
function py(l, ice, c, t, r) {
  let left = 0, total = 0, top = 0, n = 0;
  for (let right = 0; right < l.length; right++) { total += l[right]; while (c ? (c === 1 ? total > ice : total >= ice) : total < ice) { if (t === 2 && left >= l.length) return 'IndexError'; total -= t === 0 ? l[right] : t === 1 ? 1 : l[left]; left++; if (++n > 5000) return 'never'; } top = Math.max(top, [right - left, right - left + 1, total][r]); }
  return top;
}
$('run').addEventListener('click', () => {
  const [c, t, r] = ['c', 't', 'r'].map(k => GAP[k].indexOf($('g-' + k).value)); if (c < 0 || t < 0 || r < 0) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  for (const [l, ice] of TEST) { const got = py(l, ice, c, t, r), want = py(l, ice, 1, 2, 1), name = l === NEED ? 'the month from the game' : `[${l.join(', ')}] and ${ice} blocks`; if (got === 'never') { tell($('runsay'), `With ${name}, the program never stops. The while loop takes something away, but it always has a reason to go on.`, 'no', 'It hangs'); return; } if (got === 'IndexError') { tell($('runsay'), `With ${name}, the program stops with an IndexError. The left finger has walked off the end of the list.`, 'no', 'Error'); return; } if (got !== want) { tell($('runsay'), `With ${name}, the program says ${got}. The right answer is ${want}.`, 'no', 'Wrong answer'); return; } }
  tell($('runsay'), 'All three months are right. The month from the game gives 8.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['The friend is right. A loop inside a loop always means n times n steps.', 'That is often true, but not here. Look at left. Does it ever go back to 0?'],
  ['It is about a million steps, because the while loop hardly ever runs.', 'It can run often. If one very big day comes, left has to pass many days at once.'],
  ['It is only fast if the days are in order from small to big.', 'The days stay in their own order here. Only the pairs of blocks had to be in order.'],
  ['It is at most two million steps, because each finger can move forward only a million times.', 'Do not count the loops. Count the moves. Neither finger ever goes back, so there are at most 2n moves.', 1]], () => unlock(3));
/* Lock 4 */
stops('six', [4, 3, 5, 2, 6, 1], 'Day');
$('gor').addEventListener('click', () => {
  const v = $('nr').value; if (v === '') { tell($('sayr'), 'Type a number first.'); return; }
  if (+v === 13) { tell($('sayr'), 'For each last day, count how many first days still fit: 1, 2, 2, 3, 2 and 3. That makes 13. When the fingers stand on left and right, every start between them fits as well, so you add right − left + 1.', 'yes'); unlock(4); return; }
  tell($('sayr'), +v === 6 ? 'Those are only the runs of one day. Longer runs count too.' : +v === 12 ? 'Nearly. A run with exactly 10 blocks also counts.' : +v < 13 ? 'There are more. Take each day as the last day, one after the other, and count how many first days still fit.' : 'That is too many. Some of these runs need more than 10 blocks.', 'no');
});

/* The endless ice kachang */
const SYRUP = [['Rose', '#e8476a'], ['Pandan', '#3fa34d'], ['Mango', '#ffb52e'], ['Gula melaka', '#8a5a34'], ['Grape', '#7b4bb3'], ['Blue pea', '#3b74d1']]; let hill = [0, 2, 1];
function pour() {
  const NS = 'http://www.w3.org/2000/svg', mk = (t, o) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); return e; }, w = y => 24 + (y - 20) * .72, out = [];
  out.push(mk('path', { d: 'M180 12 Q196 14 204 24 L286 200 H74 L156 24 Q164 14 180 12Z', class: 'snow' }));
  hill.forEach((c, i) => { const y0 = 200 - i * 29, y1 = y0 - 29; out.push(mk('path', { d: `M${180 - w(y0) + 22} ${y0} L${180 - w(y1) + 22} ${y1} H${180 + w(y1) - 22} L${180 + w(y0) - 22} ${y0} Q180 ${y0 + 12} ${180 - w(y0) + 22} ${y0}Z`, fill: SYRUP[c][1], class: 'edge' })); });
  out.push(mk('path', { d: 'M50 198 H310 Q300 244 236 244 H124 Q60 244 50 198Z', class: 'bowl' })); $('hill').replaceChildren(...out);
}
$('syrups').append(...SYRUP.map(([n, c], i) => { const x = el('button', n), d = el('i'); d.style.background = c; x.prepend(d); x.addEventListener('click', () => { hill.push(i); const gone = hill.length > 6 ? SYRUP[hill.shift()][0] : ''; pour(); const k = new Set(hill).size; tell($('hillsay'), `${n} goes on the top.${gone ? ` ${gone} melts away at the bottom.` : ''} The hill has ${hill.length} ${hill.length === 1 ? 'stripe' : 'stripes'} in ${k} ${k === 1 ? 'colour' : 'colours'}.${k === 6 ? ' All six are different!' : ''}`); }); return x; })); pour();

lockHints([
  ['Move the last finger along the bowls. Stop when a topping comes for the second time.', 'When a topping is there twice, let go of bowls at the start until only one of them is left.', 'The longest run has 5 bowls, and it does not start at bowl 1.'],
  ['Go through the program with a pencil. After each number, write down total, left and right.', 'The first finger lets go of the number that it is standing on.', 'From 4 to 7 there are 4 days, but 7 − 4 is only 3.'],
  ['Forget the loops for a moment. How often can left += 1 run in the whole program?', 'left begins at 0, it never gets smaller, and it cannot pass the end of the list.'],
  ['Take one last day after the other. For the last day 1 there is only one run.', 'For the last day 3, the run 3 to 3 needs 5 and the run 2 to 3 needs 8. The run 1 to 3 needs 12.', 'The six numbers begin with 1, 2 and 2. Add all six.']]);
reset(); reset2(); if (S.half) part2(1);
if (S.solved) reveal();
})();
