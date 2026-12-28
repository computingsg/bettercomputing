/* Wrong DSA, episode 7: dynamic programming. First the reader walks through a train of six cars and tries to pick up the most packets of tissue.
   Then the reader writes one note on each seat, the best total that can arrive there, and follows the notes back to find the best walk */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-7');
const wrong = window.KIT.wall([
  ['greedy', '../img/7-greedy.jpg', 'She always took the biggest pile. The next car had one packet.', 'Go to the biggest pile that you can reach, every time.'],
  ['sat', '../img/7-sat.jpg', 'Out of tickets. Everything is taken, and so is Devi.', 'Use up all your tickets when you walk through the train.'],
  ['again', '../img/7-again.jpg', 'They all worked it out. Then they all worked it out again.', 'Open Lock 2, and run a program that never writes anything down.']], S, save);
const plural = (n, w, many) => `${num(n)} ${n === 1 ? w : many || w + 's'}`;

/* PILE[row][car]. Rows: left, middle, right. NOTE holds the best total that can arrive at each seat */
const PILE = [[4, 8, 9, 4, 1, 6], [7, 3, 8, 1, 3, 4], [9, 2, 1, 6, 9, 5]], CARS = 6, SIDE = ['on the left', 'in the middle', 'on the right'];
const near = r => [r - 1, r, r + 1].filter(x => x >= 0 && x < 3);
const NOTE = PILE.map(r => [r[0]]);
for (let c = 1; c < CARS; c++) for (let r = 0; r < 3; r++) NOTE[r][c] = PILE[r][c] + Math.max(...near(r).map(x => NOTE[x][c - 1]));
const BEST = Math.max(...NOTE.map(r => r[CARS - 1]));

const FACT = [
  ['Six cars', 'Each of the first MRT trains had six cars and 372 seats.'],
  ['Five stations', 'On the first day, the trains stopped at Yio Chu Kang, Ang Mo Kio, Bishan, Braddell and Toa Payoh. That was the whole MRT.'],
  ['Full house', 'About 120,000 people rode the MRT on the first day.'],
  ['A $3 ticket', 'On the first day, people bought special tickets for $3. The money went to charity.'],
  ['Special guests', 'About 400 guests rode first, from Toa Payoh to Yio Chu Kang and back.'],
  ['Pick a colour', 'The seats were orange in the first and last cars, blue in the cars next to them, and green in the middle.'],
  ['Who pressed it?', 'On the first evening, somebody pressed the emergency button. The trains on one track stopped for about half an hour.'],
  ['Look, but do not ride', 'In October 1987, about 44,000 people visited Toa Payoh station in two days. There were no trains for them to ride yet.'],
  ['A million rides', 'It took only about three weeks to reach one million rides.'],
  ['A long wait', 'The idea of an MRT came up in 1967. The first train carried passengers 20 years later.'],
  ['A new name', 'Bishan station was first going to be called San Teng. The name was changed in 1984, before it opened.'],
  ['By ship', 'The trains were built in Japan. The first one arrived in Singapore in July 1986.'],
  ['First to be finished', 'Toa Payoh was the first station with a finished structure. That was in August 1985.'],
  ['Nine more', 'Five weeks after the first day, nine more stations opened, from Novena to Outram Park.'],
  ['No snacks', 'You cannot eat or drink on the MRT. Sweets and plain water are not allowed either.'],
  ['Sticky doors', 'People stuck chewing gum on the door sensors, and the doors could not close. This was one reason for the ban on chewing gum in 1992.'],
  ['A very strong door', 'Braddell station can also be used as a shelter. It has thick steel doors.'],
  ['Fewer seats', 'The first trains had 372 seats each. Later they had only 208, to make room for more people to stand.'],
  ['Last stop', 'The last of the first trains ran in September 2025.'],
  ['And now', 'In July 2026, the MRT had 146 stations.']];
const fact = (id, i) => { const [t, s] = FACT[i % FACT.length]; $(id).replaceChildren(el('b', t), el('p', s)); };

/* The train. mark(r, c) gives a class, note(r, c) gives a number or null */
const label = c => `Car ${c + 1}`;
function train(box, mark, note, tap) {
  const at = document.activeElement && box.contains(document.activeElement) ? [...box.querySelectorAll('button')].indexOf(document.activeElement) : -1;
  box.replaceChildren(...Array.from({ length: CARS }, (_, c) => {
    const car = el('div', null, 'car k' + c); car.append(el('span', c + 1, 'num'));
    for (let r = 0; r < 3; r++) {
      const b = el('button', null, 'seat ' + (mark(r, c) || '')), n = note ? note(r, c) : null;
      b.append(el('span', PILE[r][c], 'pack'));
      if (note) b.append(el('span', n == null ? '' : n, 'memo' + (n == null ? ' none' : '')));
      b.setAttribute('aria-label', `${label(c)}, ${SIDE[r]}: ${plural(PILE[r][c], 'packet')}${n == null ? '' : `, note ${n}`}`);
      b.addEventListener('click', () => tap(r, c)); car.append(b);
    }
    return car;
  }));
  if (at >= 0) box.querySelectorAll('button')[at].focus({ preventScroll: true });
}

/* Part 1: walk through the train */
const WALKS = 5, HINTS = [
  'Mr Koh: "Look at two cars, not one. What comes after the biggest pile?"',
  'Mr Koh: "Car 5 has a pile of 9. Which seats in car 4 can take you there?"',
  'Mr Koh: "The 8 on the left in car 2 is good too. How do you get from there to the right side in time?"'];
let walk = [], totals = [], over = '', hints = 0;
const sum = () => walk.reduce((s, r, c) => s + PILE[r][c], 0);
function drawWalk() {
  const c0 = walk.length;
  train($('walk'), (r, c) => c < c0 ? (walk[c] === r ? 'on' : 'gone') : !over && c === c0 && (!c || near(walk[c - 1]).includes(r)) ? 'can' : '', null, step);
  $('stubs').replaceChildren(...Array.from({ length: WALKS }, (_, i) => el('li', i < totals.length ? totals[i] : '', i < totals.length ? 'used' + (totals[i] === BEST ? ' cat' : '') : '')));
  $('left').textContent = `${plural(WALKS - totals.length, 'ticket')} left. Each walk costs one, and shows how many packets you got.`;
  $('again').className = over ? 'go' : 'plain'; $('hint').hidden = !!over;
}
function reset() {
  clearFail(); how.off(false); walk = []; totals = []; over = ''; fact('fact1', 0); drawWalk();
  tell($('say'), `Q says that one walk gets ${BEST} packets. Choose a pile in car 1 to begin.`);
}
function step(r, c) {
  if (over) return;
  if (walk.length === CARS) { if (c) { tell($('say'), 'That walk is over. Choose a pile in car 1 to begin again.'); return; } walk = []; clearFail(); }
  if (c < walk.length) { tell($('say'), 'You cannot go back. Somebody is already sitting there.'); return; }
  if (c > walk.length) { tell($('say'), `Go through one car at a time. Next is car ${walk.length + 1}.`); return; }
  if (c && !near(walk[c - 1]).includes(r)) { tell($('say'), 'That is too far across. You can go straight on, or one place to the side.'); return; }
  walk.push(r);
  if (walk.length < CARS) { drawWalk(); tell($('say'), `${plural(sum(), 'packet')} so far.`); return; }
  const t = sum(), greedy = walk.every((x, i) => !i || PILE[x][i] === Math.max(...near(walk[i - 1]).map(y => PILE[y][i])));
  totals.push(t); fact('fact1', totals.length);
  if (t === BEST) { over = 'won'; drawWalk(); tell($('say'), `${BEST} packets. You found it! But how can you be sure that nobody gets 44? There are 239 different walks. Read on.`, 'yes', 'The best walk'); part2(); how.off(true); return; }
  if (greedy) {
    wrong('greedy');
    failPic($('game'), '../img/7-greedy.jpg', 'Devi is stuck in a huge pile of tissue packets in a train. Only her head and one arm can be seen. Irfan stands in the next car and holds up one single packet.', [['Devi', 'The biggest pile!', '4%', '4%', '52%', '46%'], ['Irfan', 'This car has one.', '49%', '14%', '50%', '64%']]);
  }
  if (totals.length === WALKS) {
    over = 'lost'; drawWalk(); wrong('sat'); how.ready();
    tell($('say'), `Your best walk got ${Math.max(...totals)} packets. There are 239 different walks, so trying them all is slow. Read on for a better way, or start again.`, 'no', 'Out of tickets');
    failPic($('game'), '../img/7-sat.jpg', 'Every seat in the train is full of happy people. Devi and Irfan are squashed between two big uncles, with a few packets of tissue in their arms. Kopi the cat sits on the lap of a happy grandmother.', [['Irfan', 'Can we get off?', '16%', '3%', '50%', '84%'], ['A grandmother', 'And lose a seat?', '58%', '16%', '42%', '70%']]); part2(); return;
  }
  drawWalk(); tell($('say'), greedy ? `${t} packets. You always took the biggest pile. The best walk gets ${BEST}.` : `${t} packets. The best walk gets ${BEST}. Choose a pile in car 1 to walk again.`, 'no', greedy ? 'A trap' : 'Not the best');
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); if (hints >= HINTS.length) how.ready(); });
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: '43 packets, the best walk.', begin: reset, end: reset,
  *steps() {
    yield 'Plan before you walk. Look for the best piles near the end of the train, and find out which seats can take you there.';
    step(1, 0); yield 'Car 5 has a 9 on the right. To reach it, you must be in the middle or on the right in car 4. So the walk has to end up on the right side. Begin in the middle, with 7, because from there you can still go everywhere.';
    step(0, 1); yield 'Go to the 8 on the left. It is much better than the 3 and the 2.';
    step(1, 2); yield 'The 9 on the left looks better than this 8. But from the left you cannot reach the right side in time for the 6 in the next car. The 9 would win 1 packet now and lose more later.';
    step(2, 3); yield 'Now the 6 on the right is only one place away.';
    step(2, 4); yield 'Here is the 9 that you planned for.';
    step(2, 5); return 'Take the 5 at the end: 7 + 8 + 8 + 6 + 9 + 5 = 43. The plan worked, but it does not prove that 43 is the best. For that, you need the notes in the next part.';
  }
});

/* Part 2: one note on each seat */
const TICKETS = 18, HELP = {
  write: ['Small Devi: "I only need to know one thing. What is the best total that can arrive at my seat?"', 'Small Devi: "Look at the notes that I can come from. Take the biggest one, and add my own packets."', 'Small Devi: "Ignore the piles in the car before. The notes already count them."'],
  back: ['Small Devi: "Begin at the end. Which note in car 6 is the biggest?"', 'Small Devi: "Take away the packets on this seat. What is left was the note in the car before."']};
let memo, cur, stubs, phase, back, help;
const known = (r, c) => memo[r][c] != null;
const next = () => { for (let c = 1; c < CARS; c++) for (let r = 0; r < 3; r++) if (!known(r, c)) return [r, c]; return null; };
function restart() {
  clearFail(); how2.off(false); memo = PILE.map(r => [r[0]]); stubs = []; phase = 'write'; back = []; help = 0; cur = next(); fact('fact2', 6); drawNotes(); ask('Car 1 is done. ');
}
function ask(before) { const [r, c] = cur; tell($('say2'), `${before || ''}The seat ${SIDE[r]} in car ${c + 1} has ${plural(PILE[r][c], 'packet')}. Tap the note in car ${c} that you want to come from.`); }
function drawNotes() {
  const c0 = CARS - back.length;
  train($('notes'), (r, c) => phase === 'write' ? (cur && r === cur[0] && c === cur[1] ? 'here' : cur && c === cur[1] - 1 && near(cur[0]).includes(r) ? 'can' : '') : c >= c0 ? (back[CARS - 1 - c] === r ? 'on' : 'gone') : phase === 'back' && c === c0 - 1 && (!back.length || near(back[back.length - 1]).includes(r)) ? 'can' : '', (r, c) => memo[r][c], pick);
  $('stubs2').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', i < stubs.length ? stubs[i] : '', i < stubs.length ? (stubs[i] === '✗' ? 'used none' : 'used') : '')));
  $('left2').textContent = phase === 'write' ? `${plural(TICKETS - stubs.length, 'ticket')} left. Each note costs one.` : `You wrote ${stubs.filter(x => x !== '✗').length} notes. There are 239 walks.`;
  $('again2').className = phase === 'lost' ? 'go' : 'plain'; $('hint2').hidden = phase === 'lost' || phase === 'done';
}
function pick(r, c) {
  if (phase === 'lost' || phase === 'done') return;
  if (phase === 'back') { trace(r, c); return; }
  const [tr, tc] = cur;
  if (c === tc - 1) {
    if (!near(tr).includes(r)) { tell($('say2'), 'That is too far across. You can only go straight on, or one place to the side.'); return; }
    const best = Math.max(...near(tr).map(x => memo[x][c])), v = memo[r][c];
    if (v !== best) {
      stubs.push('✗');
      if (stubs.length === TICKETS) { phase = 'lost'; how2.lost(); drawNotes(); tell($('say2'), 'Every seat needs only one note, and you have 18 tickets for 15 notes. Start again, and always look for the biggest note.', 'no', 'Out of tickets'); return; }
      drawNotes(); tell($('say2'), `You could come from ${best}, but you chose ${v}. The rest of the train is the same for both, so ${v} can never catch up. Choose again.`, 'no', 'Not the best'); return;
    }
    const t = v + PILE[tr][tc]; memo[tr][tc] = t; stubs.push(t); fact('fact2', 6 + stubs.length); cur = next();
    if (!cur) { phase = 'back'; drawNotes(); tell($('say2'), `The notes in car 6 say ${memo.map(m => m[CARS - 1]).join(', ').replace(/, (\d+)$/, ' and $1')}. Which walk was the best? Tap the best note in car 6, and follow the notes back to car 1.`, 'yes', 'Every seat has a note'); return; }
    if (stubs.length === TICKETS) { phase = 'lost'; how2.lost(); drawNotes(); tell($('say2'), 'You used too many tickets on wrong notes. Start again, and always look for the biggest note.', 'no', 'Out of tickets'); return; }
    drawNotes(); ask(`${v} + ${PILE[tr][tc]} = ${t}. Written down. `); return;
  }
  if (known(r, c)) { tell($('say2'), `That note is finished, and it will not change. ${label(tc)} needs a note now.`); return; }
  if (near(r).every(x => known(x, c - 1))) { cur = [r, c]; drawNotes(); ask(); return; }
  tell($('say2'), `You cannot write a note in car ${c + 1} yet, because car ${c} is not finished.`);
}
function trace(r, c) {
  const want = CARS - 1 - back.length;
  if (c !== want) { tell($('say2'), `Follow the notes back one car at a time. Next is car ${want + 1}.`); return; }
  if (!back.length) { if (memo[r][c] !== BEST) { tell($('say2'), `${memo[r][c]} is not the biggest note in car 6.`, 'no', 'Not this one'); return; } }
  else {
    const p = back[back.length - 1], need = memo[p][c + 1] - PILE[p][c + 1];
    if (!near(p).includes(r)) { tell($('say2'), 'That is too far across.'); return; }
    if (memo[r][c] !== need) { tell($('say2'), `The note in car ${c + 2} says ${memo[p][c + 1]}, and ${PILE[p][c + 1]} of those packets were on that seat. So the note before it was ${need}, not ${memo[r][c]}.`, 'no', 'Not this one'); return; }
  }
  back.push(r);
  if (back.length < CARS) { drawNotes(); tell($('say2'), `Yes, ${memo[r][c]}. Take away the ${plural(PILE[r][c], 'packet')} on this seat. Which note in car ${c} does that leave?`); return; }
  phase = 'done'; drawNotes(); if (!S.solved || S.solved.skipped) S.solved = { notes: 1 }; save(); reveal(); how2.off(true);
  tell($('say2'), `${[...back].reverse().map((x, i) => PILE[x][i]).join(' + ')} = ${BEST}. You wrote 15 notes, and you can be sure that none of the 239 walks is better. Read on.`, 'yes', 'The best walk');
}
$('again2').addEventListener('click', restart);
$('hint2').addEventListener('click', () => { const h = HELP[phase]; tell($('say2'), h[help++ % h.length]); if (help >= h.length) how2.ready(); });
const how2 = guide({
  game: 'game2', hint: 'hint2', say: 'say2', done: '15 notes, and 43 packets. No walk can be better, because every note was the best for its seat.', begin: restart, end: restart,
  *steps() {
    const from = r => near(r).reduce((a, b) => memo[b][cur[1] - 1] > memo[a][cur[1] - 1] ? b : a);
    yield 'For every seat, ask one thing: what is the best total that can arrive here? Look only at the notes in the car before. Take the biggest one that you can come from, and add the packets on the seat.';
    while (cur[1] === 1) {
      const [r] = cur, can = near(r).map(x => memo[x][0]), v = Math.max(...can); pick(from(r), 0);
      yield `The seat ${SIDE[r]} in car 2 can be reached from ${can.join(', ').replace(/, (\d+)$/, ' and $1')}. The biggest is ${v}, and ${v} + ${PILE[r][1]} = ${memo[r][1]}.`;
    }
    while (phase === 'write') {
      const c = cur[1]; while (phase === 'write' && cur[1] === c) pick(from(cur[0]), c - 1);
      yield `Car ${c + 1} works in the same way. Its notes are ${memo.map(m => m[c]).join(', ')}. You never have to look at the cars before car ${c} again.`;
    }
    let r = memo.findIndex(m => m[CARS - 1] === BEST); pick(r, CARS - 1); yield `The biggest note at the end is ${BEST}. So the best walk gets ${BEST} packets. Now follow the notes back, to see which way it went.`;
    for (let c = CARS - 2; c >= 0; c--) {
      const need = memo[r][c + 1] - PILE[r][c + 1], was = memo[r][c + 1], pile = PILE[r][c + 1]; r = near(r).find(x => memo[x][c] === need); pick(r, c);
      const t = `${was} - ${pile} = ${need}, so the walk came from the note ${need} in car ${c + 1}.`; if (!c) return t + ' That is the whole walk.'; yield t;
    }
    return 'That is the whole walk.';
  }
});
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.hand || !skip && S.first !== 'played') { S.hand = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true;
  $('powers').replaceChildren(...['Halve', 'Stack Up', 'Line Up', 'Pigeonhole', 'Explore', 'Box in a Box', 'Write It Down'].map((p, i) => el('li', p, i === 6 || window.KIT.read('wrongdsa-' + (i + 1)).solved ? 'on' : '')), el('li', '?'));
}

/* How often each car is asked when nobody writes anything down */
$('asked').replaceChildren(...[3, 7, 17, 41, 99, 239].map((t, i) => { const d = el('div'), b = el('i'); b.style.width = t / 2.39 + '%'; d.append(el('span', label(5 - i)), b, el('span', num(t))); return d; }));

/* One more car, and then up to 60 */
quiz($('mid'), [
  ['Only 3 more notes', 'One for each seat in the new car. The old notes are still right, so you never touch them again.', 1],
  ['All 18 notes again', 'The new car comes after the old ones. Does it change the best way to reach a seat in car 2?'],
  ['Another 239 notes', 'That is the number of walks through six cars. You do not write a note for each walk.'],
  ['338 more notes', 'That is how many more walks there are, 577 instead of 239. But you write a note for each seat, not for each walk.']], () => { $('grow').hidden = false; });
const WAYS = [1n, 3n]; for (let i = 2; i <= 60; i++) WAYS.push(2n * WAYS[i - 1] + WAYS[i - 2]);
function long(s) {
  const say = (n, w) => `${n.toLocaleString('en-SG')} ${w}${n === 1n ? '' : 's'}`;
  if (s < 1n) return 'less than a second'; if (s < 120n) return 'about ' + say(s, 'second'); if (s < 7200n) return 'about ' + say(s / 60n, 'minute'); if (s < 172800n) return 'about ' + say(s / 3600n, 'hour'); if (s < 63115200n) return 'about ' + say(s / 86400n, 'day'); return 'about ' + say(s / 31557600n, 'year');
}
function many() { const n = +$('cars').value, w = WAYS[n]; $('cars').setAttribute('aria-valuetext', plural(n, 'car')); $('manysay').replaceChildren(el('b', plural(n, 'car')), el('span', `${plural(3 * n, 'note')}`), el('span', `${w.toLocaleString('en-SG')} walks`), el('span', `To try them all, a computer that tries a million walks in a second needs ${long(w / 1000000n)}.`)); }
$('cars').addEventListener('input', many); many();

/* Write It Down, or one of the first six powers? */
window.KIT.sorter($('sort'), ['Write It Down', 'Another power'], [
  ['Count all the ways to pay $50 with notes and coins.', 1, 'The ways to pay $50 use the ways to pay $49, $48 and so on, and the same small amounts come back again and again.', 'After you pay $1, you have to count the ways to pay $49. After you pay $2, you will soon need the ways to pay $49 or $48 again.'],
  ['Count all the photos in a folder that has folders inside it.', 0, 'This is Box in a Box. You open each folder only once, so a note would never be read again.', 'Would you ever have to count the same folder a second time?'],
  ['Find the easiest way down a hill, when every square on the map takes a different amount of energy.', 1, 'Write down the least energy that can bring you to each square. Many ways down share the same squares.', 'Two ways down can meet on the same square. Do you have to remember both, or only the one that took less energy?'],
  ['Find a name in a class list that is in order from A to Z.', 0, 'Halve finds it in a few steps, and no step comes back.', 'The list is in order. There is a power that throws away half of it each time.'],
  ['A game: take 1, 2 or 3 sweets, and whoever takes the last one wins. Decide who can win with 100 sweets.', 1, 'Write down who wins with 1 sweet, with 2, with 3, and so on. Each answer needs only the three notes before it.', 'To know about 100 sweets, you must know about 99, 98 and 97. How many times will you be asked about 50?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: count the ways to the platform. 0 is the wet floor, and the first row and column are given */
const HALL = [[1, 1, 1, 1], [1, 2, 0, 1], [1, 3, 3, 4], [1, 4, 7, 11]], pickH = {};
$('hall').append(...HALL.flatMap((row, r) => row.map((v, c) => {
  if (!v) return el('div', 'Wet floor', 'wet'); if (!r || !c) return el('div', r || c ? v : 'Start', r || c ? 'given' : 'given start');
  const d = el('div', null, r === 3 && c === 3 ? 'end' : ''), s = el('select'); s.append(...['?', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map(x => el('option', x)));
  s.setAttribute('aria-label', r === 3 && c === 3 ? 'Ways to the platform' : `Row ${r + 1}, column ${c + 1}`); pickH[r + ',' + c] = s; d.append(s); if (r === 3 && c === 3) d.append(el('small', 'Platform')); return d;
})));
$('hallgo').addEventListener('click', () => {
  $('hall2').hidden = !S.locks[1];
  for (const k in pickH) {
    const [r, c] = k.split(',').map(Number), v = pickH[k].value, t = HALL[r][c], a = HALL[r - 1][c], b = HALL[r][c - 1]; if (+v === t) continue;
    const at = `Row ${r + 1}, square ${c + 1}`;
    if (v === '?') tell($('hallsay'), `${at} has no number yet.`, 'no', 'Not finished');
    else if (!a || !b) tell($('hallsay'), `${at} is next to the wet floor. You can reach it from one side only.`, 'no', 'Not yet');
    else if (+v === Math.max(a, b)) tell($('hallsay'), `${at}: on the train you took the bigger number. Here you want all the ways, from above and from the left.`, 'no', 'Not yet');
    else tell($('hallsay'), `${at}: there ${a === 1 ? 'is' : 'are'} ${plural(a, 'way')} to the square above it and ${plural(b, 'way')} to the square on its left.`, 'no', 'Not yet');
    return;
  }
  tell($('hallsay'), 'There are 11 ways to the platform. One question is left before the lock opens.', 'yes'); $('hall2').hidden = false;
});
$('hall2').hidden = !S.locks[1];
quiz($('first'), [
  ['The 4 squares next to it in the row and the column', 'You can only step on the last square from two of the squares around it.'],
  ['The squares directly above it and to its left', 'Their notes already count every way from the start. This is what the notes are for.', 1],
  ['All the 14 squares that you can walk on before it', 'You needed them earlier. But their numbers are already inside two of the notes.'],
  ['The square at the start, to follow each way again', 'That is counting without notes. It works, but you do the same work again and again.']], () => unlock(1));

/* Lock 2. climb() does what Python does with these programs, and gives up after too many calls */
const GAP = { back: ['notes[steps]', 'steps', 'answer'], less: ['steps - 1', 'steps - 2', 'steps // 2'], keep: ['notes[steps] = answer', 'notes[answer] = steps', 'print(answer)'] };
const g2 = id => window.KIT.gap(id, { back: 'What to return if there is a note', less: 'The second smaller question', keep: 'What to do before the return' }[id], GAP[id]);
$('code').append('notes = {}\n\ndef ways(steps):\n    if steps in notes:\n        return ', g2('back'), '\n    if steps < 2:\n        return 1\n    answer = ways(steps - 1) + ways(', g2('less'), ')\n    ', g2('keep'), '\n    return answer');
function climb(c) {
  const notes = new Map(); let calls = 0;
  const ways = n => {
    if (++calls > 200000) throw new Error('slow');
    if (notes.has(n)) { if (c.back === 'answer') throw new Error('name'); return c.back === 'steps' ? n : notes.get(n); }
    if (n < 2) return 1;
    const a = ways(n - 1) + ways(c.less === 'steps - 1' ? n - 1 : c.less === 'steps - 2' ? n - 2 : Math.floor(n / 2));
    if (c.keep === GAP.keep[0]) notes.set(n, a); else if (c.keep === GAP.keep[1]) notes.set(a, n);
    return a;
  };
  return ways;
}
const STAIRS = [2, 3, 5, 10, 40], TRUE = climb({ back: 'notes[steps]', less: 'steps - 2', keep: GAP.keep[0] }), RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => tell($('runsay'), RUNSAY));
$('run').addEventListener('click', () => {
  const c = { back: $('g-back').value, less: $('g-less').value, keep: $('g-keep').value };
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  clearFail(); const f = climb(c);
  for (const n of STAIRS) {
    let got; const want = TRUE(n);
    try { got = f(n); } catch (e) {
      if (e.message === 'name') tell($('runsay'), `With ${n} steps, Python stops with an UnboundLocalError. There is a note, but the program returns "answer", which has no value yet.`, 'no', 'Python stops');
      else { wrong('again'); tell($('runsay'), 'The first four answers are right. But with 40 steps, the program is still running. It asks more than 300 million questions, and most of them are the same. What does it forget to do?', 'no', 'Still running');
        failPic($('runsay'), '../img/7-again.jpg', 'Fifteen small Devis sit in a train car and write on very long strips of paper that run all over the floor. Two of them compare their papers and are shocked.', [['A small Devi', 'I got 89. And you?', '6%', '5%', '52%', '46%'], ['Another small Devi', '89. Again.', '56%', '20%', '40%', '56%']]); }
      return;
    }
    if (got !== want) { tell($('runsay'), `With ${n} steps, the program says ${num(got)}. The right number is ${num(want)}.`, 'no', 'Wrong number'); return; }
  }
  tell($('runsay'), `All five are right. With 40 steps there are ${num(TRUE(40))} ways, and the program needed only 39 notes. Writing down answers like this is called memoisation.`, 'yes'); unlock(2);
});

/* Lock 3 */
quiz($('why'), [
  ['We compared all 239 walks with each other, and none of them was better than the one that we kept.', 'We never did that. We wrote 15 notes, and most of the walks were never looked at.'],
  ['The biggest note in a car is always on the best walk, so we only need to look at that one.', 'It is not. The best walk begins with a note of 7 in car 1, although there is a 9 next to it.'],
  ['The rest of the walk is the same for both, so changing to the bigger note always makes it better.', 'Whatever comes later, both walks can do it. So a walk that begins with a smaller note can always be improved. This is called optimal substructure.', 1],
  ['The notes get bigger in every car, so a smaller note in one car is always left behind in the next.', 'Notes do grow, because every pile has some packets. But that does not tell you which note to keep.']], () => unlock(3));

/* Lock 4: Kopi and the crates */
const CRATE = [1, 3, 8, 5, 3, 4, 9, 1, 9], TIRED = [0, 2, 7, 4, 6, 5, 10, 8, 10];
$('crates').append(...CRATE.map((h, i) => { const d = el('div'), b = el('span', h); b.style.setProperty('--n', h); d.append(b, el('small', i + 1)); return d; }));
$('crates').setAttribute('aria-label', 'The heights of crates 1 to 9: ' + CRATE.join(', '));
const ASK = [[4, 'He can come from crate 2 or from crate 3. Write a note for both of them first.'], [6, 'He can come from crate 4 or from crate 5. Which one has the smaller total?'], [9, 'Write a note for every crate from left to right. For crate 9, compare crates 7 and 8.']];
$('asks').append(...ASK.map(([n], i) => { const l = el('label', `To reach crate ${n}, Kopi needs at least `), s = el('select'); s.id = 'a' + i; s.append(...['?'].concat(Array.from({ length: 20 }, (_, k) => k + 1)).map(v => el('option', v))); l.append(s, ' energy'); return l; }));
$('askgo').addEventListener('click', () => {
  const bad = ASK.findIndex(([n], i) => +$('a' + i).value !== TIRED[n - 1]);
  if (bad >= 0) { const v = $('a' + bad).value, [n, why] = ASK[bad]; tell($('asksay'), v === '?' ? `Choose a number for crate ${n}.` : `${+v > TIRED[n - 1] ? `There is a way to reach crate ${n} with less than ${v}.` : `Nobody can reach crate ${n} with only ${v}.`} ${why}`, v === '?' ? '' : 'no', 'Not yet'); return; }
  tell($('asksay'), 'You wrote one note for each crate. A computer can do this for 100,000 crates in less than a second. A puzzle like this, with a frog, is in a practice contest on the website AtCoder.', 'yes'); unlock(4);
});

/* The pattern stamp: every square adds the two squares above it, and the colour shows the remainder */
const INK = ['#fff8e6', '#cf2233', '#ffc42e', '#3d84c9', '#4fa348', '#ee7f2f', '#8a5bb0', '#2a9291', '#d8587e', '#1c62d1', '#a8713d', '#17181c'];
function press() {
  const m = +$('mod').value, cv = $('print'), g = cv.getContext('2d'), N = 96, w = cv.width / N; g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height);
  let row = [1 % m];
  for (let y = 0; y < N; y++) { row.forEach((v, x) => { g.fillStyle = INK[v]; g.fillRect((N / 2 - (y + 1) / 2 + x) * w, y * w, w + .5, w + .5); }); row = Array.from({ length: y + 2 }, (_, x) => ((row[x - 1] || 0) + (row[x] || 0)) % m); }
  $('mod').setAttribute('aria-valuetext', `Divide by ${m}`); cv.setAttribute('aria-label', `A triangle of small squares, coloured by the remainder after dividing by ${m}`);
  tell($('stampsay'), `Divide by ${m}. ` + (m === 2 ? 'The pattern has smaller copies of itself inside. You have seen that before.' : [3, 5, 7, 11].includes(m) ? 'Which numbers give clean triangles, and which give a mess?' : 'This one is messy. Try 2, 3, 5 and 7.'));
}
$('mod').addEventListener('input', press); press();

lockHints([
  ['The last step into a square comes from above or from the left. There is no other way in.', 'So add the number above and the number on the left. A wet floor counts as nothing.', 'Work from the top row down, and from left to right. The first empty square is 1 + 1 = 2.'],
  ['If there is already a note for this number of steps, the program can give back that note.', 'Your last move was one step or two steps. So which two smaller stairs do you have to ask about?', 'Before the function returns, it must write the answer into notes, under the number of steps.'],
  ['Compare two walks that arrive at the same seat with different notes. What can they do after that seat?', 'From that seat on, both have exactly the same choices. So which of the two can never win?'],
  ['Write one number for each crate: the least energy to get there. Crate 1 needs 0.', 'Kopi can come from the crate before, or from the one before that. Add the energy of the jump to the note of each, and keep the smaller total.', 'The heights begin with 1, 3, 8. Crate 2 needs 2. Crate 3 needs 7, whichever way he goes. Now do crate 4.']]);
reset(); restart();
if (S.hand) part2(1);
if (S.solved) reveal();
if (S.solved && !S.solved.skipped) { tell($('say2'), 'You have already found the best walk. You can write the notes again.'); }
})();
