/* Wrong DSA, episode 6: recursion. First the reader moves three boxes by hand. Then the reader writes one card of three lines that moves any stack,
   because the card may ask "a smaller me" to follow the same card. Q tries the card with 1 to 5 boxes and shows the first number that breaks it */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-6');
const wrong = window.KIT.wall([
  ['jam', '../img/6-jam.jpg', 'The boxes are on the bridge. So are three buses.', 'Use up all your tickets when you move the boxes by hand.'],
  ['crush', '../img/6-crush.jpg', 'The big box went on top. Lunch is now very thin.', 'Write a card that puts a big box on a small one.'],
  ['endless', '../img/6-endless.jpg', 'Everybody asked somebody smaller. Nobody ever stopped.', 'Write a card that never stops.']], S, save);
const plural = (n, w, many) => `${num(n)} ${n === 1 ? w : many || w + 's'}`, calm = matchMedia('(prefers-reduced-motion:reduce)');

const NAME = ['', 'Kopi', 'lunch', 'the pump', 'the cub', 'the Merlion', 'the barge', 'the bridge lamps'], PLACE = ['the old park', 'the bridge', 'the new park'];
const FACT = [
  ['Too tall', 'In 2002, engineers found 60 cm of extra concrete under the Merlion. He could not go under the Esplanade Bridge as planned, so he went over it.'],
  ['Five minutes', 'The Merlion was in the air over the bridge for about five minutes. The road was closed for him.'],
  ['Strong arms', 'Two cranes lifted him. Each of them could lift 500 tonnes. The Merlion weighs 70 tonnes.'],
  ['A short trip', 'His new home is only about 120 metres from the old one.'],
  ['A blocked view', 'The Esplanade Bridge was built in 1997. After that, the Merlion was hard to see from Marina Bay. That is why he moved.'],
  ['A family job', 'Lim Nang Seng made the Merlion in 1972. His eight children helped. The younger ones worked on the scales.'],
  ['Small change', 'Lim Nang Seng also designed Singapore\'s first one-cent coins, in 1967.'],
  ['A logo first', 'The Merlion began in 1964 as a logo. It was designed by Alec Fraser-Brunner, who looked after the Van Kleef Aquarium.'],
  ['Birthday', 'Lee Kuan Yew unveiled the statue on 15 September 1972. He came to welcome it in its new home on the same day in 2002.'],
  ['The cub', 'The small Merlion is 2 metres tall and weighs 3 tonnes. It is covered with Chinese porcelain plates and bowls.'],
  ['Salty work', 'The Merlion spouts seawater. The salt wears out his pumps, so they have been replaced several times.'],
  ['Lightning', 'On 28 February 2009, lightning hit the Merlion. He was repaired in less than three weeks.'],
  ['A hotel room', 'In 2011, an artist built a hotel room around the Merlion. All the nights were sold out within hours.'],
  ['Many choices', 'Eight places were considered for his new home.'],
  ['Facing east', 'The Merlion faced east in his old home, and he still faces east today.']];
const fact = (id, i) => { const [t, s] = FACT[i % FACT.length]; $(id).replaceChildren(el('b', t), el('p', s)); };

/* The three places. tap is left out when the reader only watches */
function stage(box, pegs, up, tap) {
  box.style.setProperty('--k', Math.max(4, pegs.flat().length));
  box.replaceChildren(...pegs.map((peg, i) => {
    const p = el(tap ? 'button' : 'div', null, 'place' + (up === i ? ' held' : ''));
    p.append(el('span', ['Old park', 'Bridge', 'New park'][i], 'sign'), ...peg.flatMap((n, j) => { const b = el('span', n, `mb m${n}` + (up === i && j === peg.length - 1 ? ' up' : '')); b.style.setProperty('--n', n); return [' ', b]; }));
    if (tap) { p.setAttribute('aria-label', `${['Old park', 'Bridge', 'New park'][i]}: ${peg.length ? peg.join(', ') + ' from the bottom' : 'empty'}`); p.addEventListener('click', () => { tap(i); box.children[i].focus({ preventScroll: true }); }); }
    return p;
  }));
}
const key = (box, n) => box.replaceChildren(...NAME.slice(1, n + 1).map((t, i) => { const l = el('li'); l.append(el('b', i + 1, `m${i + 1}`), t[0].toUpperCase() + t.slice(1)); return l; }));
const full = n => Array.from({ length: n }, (_, i) => n - i);

/* Part 1: by hand */
const HINTS = [
  'Puan Laila: "The biggest box can only go to an empty place, because nothing is bigger. So the new park must be empty when it moves."',
  'Puan Laila: "At that moment, where are the two small boxes? There is only one place left for them."',
  'Puan Laila: "So your first job is smaller. Move two boxes to the bridge, and forget about the big one."'];
let size = 3, pegs, held, lifts, over, hints = 0;
const least = n => 2 ** n - 1, tickets = () => least(size) + 2;
function reset() {
  clearFail(); how.off(false); pegs = [full(size), [], []]; held = -1; lifts = []; over = ''; fact('fact1', 0); key($('key1'), size); draw();
  tell($('say'), `Move all ${size === 3 ? 'three' : 'four'} boxes to the new park. Tap a place to pick up its top box.`);
}
function draw() {
  stage($('hand'), pegs, held, over ? null : tap);
  $('stubs').replaceChildren(...lifts.map(n => el('li', n, 'used' + (n === size ? ' cat' : ''))), ...Array.from({ length: tickets() - lifts.length }, () => el('li', '')));
  $('left').textContent = `${plural(tickets() - lifts.length, 'ticket')} left. Each lift costs one, and shows the number of the box.`;
  $('again').textContent = over === 'won' ? (size === 3 ? 'Try it with four boxes' : 'Back to three boxes') : 'Start again'; $('again').className = over ? 'go' : 'plain'; $('hint').hidden = !!over;
}
const top = p => p[p.length - 1];
function tap(i) {
  if (over) return;
  if (held < 0) {
    if (!pegs[i].length) { tell($('say'), `There is no box at ${PLACE[i]}.`); return; }
    held = i; draw(); tell($('say'), `Box ${top(pegs[i])} is on the hook. Where does it go?`); return;
  }
  if (held === i) { held = -1; draw(); tell($('say'), 'You put it back. That costs nothing.'); return; }
  const n = top(pegs[held]), under = top(pegs[i]);
  if (under < n) { tell($('say'), `Box ${n} is bigger than box ${under}, so it cannot go on top.${under === 1 ? ' Kopi is in there.' : ''} Choose another place.`); return; }
  pegs[i].push(pegs[held].pop()); held = -1; lifts.push(n); fact('fact1', lifts.length);
  if (pegs[2].length === size) { over = 'won'; draw(); won(); return; }
  if (lifts.length === tickets()) {
    over = 'lost'; wrong('jam'); how.lost(); draw(); tell($('say'), `The boxes are not all at the new park. It can be done with ${least(size)} lifts.`, 'no', 'Out of tickets');
    failPic($('game'), '../img/6-jam.jpg', 'The Merlion and many wooden boxes stand in the middle of a road. Buses and cars wait in a long line, and an angry bus driver points at the Merlion. Devi sits on a box and shrugs. Irfan hides behind his binder.', [['Bus driver', 'Can the lion move a bit?', '38%', '6%', '61%', '76%'], ['Devi', 'He has no more tickets.', '5%', '31%', '60%', '26%']]); return;
  }
  draw(); tell($('say'), `Box ${n} is now at ${PLACE[i]}.`);
}
function won() {
  const a = lifts.indexOf(size), best = lifts.length === least(size), small = size === 3 ? 'two' : 'three';
  tell($('say'), best ? `${lifts.length} lifts, and nobody can do it with fewer. Look at your tickets: ${plural(a, 'lift')} to put the ${small} small boxes away, 1 for the big box, and ${lifts.length - a - 1} to bring the ${small} small boxes back.` : `You needed ${lifts.length} lifts. It can be done with ${least(size)}. Read on, or try again.`, 'yes', 'All at the new park');
  part2(); how.off(true);
}
$('again').addEventListener('click', () => { if (over === 'won') size = 7 - size; reset(); });
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); if (hints >= HINTS.length) how.ready(); });
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'All the boxes are at the new park, with the fewest lifts.', begin: reset, end: reset,
  *steps() {
    const go = (a, b) => { tap(a); tap(b); }, move = (n, a, b) => { if (n) { move(n - 1, a, 3 - a - b); go(a, b); move(n - 1, 3 - a - b, b); } };
    yield `Think about box ${size} first. It can only move when nothing is on top of it, and when the new park is empty. So all the smaller boxes must wait on the bridge.`;
    if (size === 4) {
      move(3, 0, 1); yield 'Move the three small boxes to the bridge. This is the puzzle with three boxes, which you know already.';
      go(0, 2); yield 'Now box 4 is free, and the new park is empty. Box 4 moves only once.';
      move(3, 1, 2); return 'Bring the three small boxes from the bridge to the new park. It is the same puzzle again.';
    }
    go(0, 2); yield 'Boxes 1 and 2 must both go to the bridge, and box 2 has to be at the bottom there. So box 1 steps aside to the new park.';
    go(0, 1); yield 'Box 2 goes to the bridge.';
    go(2, 1); yield 'Box 1 goes on top of box 2. Now the small boxes are out of the way, and the new park is empty.';
    go(0, 2); yield 'Box 3 moves to the new park. It never has to move again.';
    go(1, 0); yield 'Now bring the two small boxes from the bridge to the new park, in the same way. Box 1 steps aside to the old park.';
    go(1, 2); yield 'Box 2 goes on top of box 3.';
    go(0, 2); return 'Box 1 goes on top. That was two boxes away, one big box, and two boxes back.';
  }
});

/* Part 2: the card */
const STOP = { 'no boxes': 0, 'one box': 1, 'I never stop': -1e9 }, WHO = { 'A smaller me moves the boxes on top': 'top', 'I lift the biggest box': 'big', 'A smaller me moves the whole stack': 'all' };
const ROUTE = ['here to there', 'here to spare', 'there to here', 'there to spare', 'spare to here', 'spare to there'];
const gap = window.KIT.gap;
$('card').append(...[0, 1, 2, 3].map(i => {
  const l = el('li');
  if (i) { const way = el('span', 'from '); way.append(gap('r' + i, `Line ${i}: from where to where`, ROUTE)); l.append(gap('w' + i, `Line ${i}: who does what`, Object.keys(WHO)), ' ', way); } else l.append('Stop if the stack has ', gap('stop', 'When to stop', Object.keys(STOP)));
  return l;
}));
$('g-stop').lastChild.textContent = '(never stop)';
/* Follow the card with n boxes. Gives back every lift, and the first thing that goes wrong */
function follow(n, c) {
  const at = [full(n), [], []], moves = []; let bad = null, calls = 0;
  const lift = (k, a, b, deep) => {
    if (k < 1) { bad = { t: 'zero' }; return; }
    if (!at[a].includes(k)) { bad = { t: 'missing', k, a }; return; }
    if (top(at[a]) !== k) { bad = { t: 'under', k, j: top(at[a]) }; return; }
    if (top(at[b]) < k) { bad = { t: 'crush', k, j: top(at[b]) }; return; }
    at[b].push(at[a].pop()); moves.push([k, a, b, deep]);
  };
  const run = (k, here, there, spare, deep) => {
    if (++calls > 5000 || deep > 90) { bad = { t: 'endless' }; return; }
    if (k === c.stop || (c.stop >= 0 && k < 1)) return;
    const w = { here, there, spare };
    for (const [who, r] of c.lines) { const [a, , b] = r.split(' '); if (bad) return; if (who === 'big') lift(k, w[a], w[b], deep); else run(who === 'top' ? k - 1 : k, w[a], w[b], 3 - w[a] - w[b], deep + 1); }
  };
  run(n, 0, 2, 1, 0);
  if (!bad && at[2].length !== n) bad = { t: 'place', k: [0, 1].map(i => top(at[i])).find(Boolean), a: at[0].length ? 0 : 1 };
  return { moves, bad };
}
const HELP = [
  'Small Devi: "You can only lift the biggest box when nothing is on top of it. So what must happen first, and where do those boxes go?"',
  'Small Devi: "You lift one box yourself. A smaller me does the rest, before and after."',
  'Small Devi: "If I get a stack with one box, I still have to move it. If I get a stack with no boxes, I can go home."'];
let show = 5, timer = 0, tries = 0, help = 0;
const who = d => d ? `Devi number ${d + 1}` : 'Devi';
function still(n) { clearInterval(timer); timer = 0; show = n; stage($('auto'), [full(n), [], []]); key($('key2'), n); $('end').hidden = true; }
function play(n, r, done) {
  still(n); const at = [full(n), [], []], list = r.moves.slice(0, r.bad && r.bad.t === 'endless' ? 14 : undefined); let i = 0;
  const step = quiet => { const [k, a, b, d] = list[i++]; at[b].push(at[a].pop()); if (!quiet) { stage($('auto'), at); $('count').textContent = `Lift ${i}: ${who(d)} lifts box ${k}, ${NAME[k]}.`; } };
  const end = () => { clearInterval(timer); timer = 0; while (i < list.length) step(1); stage($('auto'), at); $('end').hidden = true; $('go').disabled = false; $('count').textContent = r.bad && r.bad.t === 'endless' ? 'Q stopped the job after 90 smaller Devis.' : `${plural(list.length, 'lift')} with ${plural(n, 'box', 'boxes')}.`; done(); };
  $('go').disabled = true; $('count').textContent = ''; $('end').onclick = end;
  if (calm.matches || !list.length) { end(); return; }
  $('end').hidden = false; timer = setInterval(() => { if (i >= list.length) end(); else step(); }, n > 5 ? 90 : n > 3 ? 260 : 520);
}
const read = () => ({ stop: STOP[$('g-stop').value], lines: [1, 2, 3].map(i => [WHO[$('g-w' + i).value], $('g-r' + i).value]) });
$('go').addEventListener('click', () => {
  clearFail(); if ([...$('card').querySelectorAll('select')].some(s => s.value === '____')) { tell($('say2'), 'There is still a gap on the card.'); return; }
  const c = read(); let n = 1, r; fact('fact2', ++tries);
  for (; n <= 5; n++) { r = follow(n, c); if (r.bad) break; }
  if (n > 5) n = 5;
  tell($('say2'), r.bad ? `Q tries your card with ${plural(n, 'box', 'boxes')}.` : 'Your card works with 1, 2, 3 and 4 boxes. Now all five.');
  play(n, r, () => { if (r.bad) broke(n, r.bad); else win(); });
});
function broke(n, b) {
  how2.lost();
  const q = `Q tried ${plural(n, 'box', 'boxes')}. `, no = (t, h) => tell($('say2'), q + t, 'no', h);
  if (b.t === 'endless') {
    wrong('endless'); no(read().stop < 0 ? 'Every Devi asks a smaller one, and nobody is told to stop.' : 'The smaller Devi gets the same stack again, so the job never gets smaller.', 'It never ends');
    failPic($('game2'), '../img/6-endless.jpg', 'A very long line of Devis, each one smaller than the one before, goes all the way to the horizon. Each one points at the next. Irfan looks at the end of the line with binoculars.', [['Devi', 'I asked a smaller me.', '4%', '8%', '64%', '30%'], ['Small Devi', 'So did I.', '22%', '30%', '44%', '34%']]);
  } else if (b.t === 'zero') no('The smallest Devi has no box to lift, and nobody told her to stop.', 'Lift what?');
  else if (b.t === 'missing') no(`Somebody wants to lift box ${b.k} at ${PLACE[b.a]}, but it is not there. Follow the biggest box: where is it now?`, 'No such box');
  else if (b.t === 'under') no(`Somebody wants to lift box ${b.k}, but box ${b.j} is still on top of it.`, 'Not free yet');
  else if (b.t === 'crush') {
    wrong('crush'); no(`Box ${b.k} went on top of box ${b.j}, which is smaller.`, 'Crunch');
    failPic($('game2'), '../img/6-crush.jpg', 'A very big wooden box has landed on a small one and made it flat. A squashed sandwich and a banana stick out. Devi tries to lift the edge, Irfan holds a very flat lunch box, and Kopi the cat has turned his back on them.', [['Devi', 'Kopi was faster.', '32%', '8%', '60%', '16%'], ['Irfan', 'My lunch was not.', '4%', '28%', '60%', '30%']]);
  } else no(read().stop === 1 ? `Box ${b.k} is still at ${PLACE[b.a]}. The smallest Devi stopped, but she still had one box.` : `Nobody has anything left to do, but box ${b.k} is at ${PLACE[b.a]}.`, 'Wrong place');
}
function win() {
  if (!S.solved || S.solved.skipped) S.solved = { card: 1 }; save(); reveal(); $('more').hidden = false; how2.off(!showing());
  tell($('say2'), '31 lifts, and you wrote only three lines. Your card works for every stack. Read on, or give it two more boxes.', 'yes', 'The Merlion is home');
}
$('more').addEventListener('click', () => { const c = read(), r = follow(7, c); if (r.bad) { tell($('say2'), 'You have changed the card. Run it with five boxes first.'); return; } clearFail(); tell($('say2'), 'Two more boxes, but the same card.'); play(7, r, () => tell($('say2'), '127 lifts. You did not have to change a single line.', 'yes', 'Seven boxes')); });
$('hint2').addEventListener('click', () => { tell($('say2'), HELP[Math.min(help++, HELP.length - 1)]); if (help >= HELP.length) how2.ready(); });
const blank = () => { $('card').querySelectorAll('select').forEach(s => { s.value = '____'; }); still(5); $('go').disabled = false; $('more').hidden = true; $('count').textContent = ''; tell($('say2'), 'Fill in the card, and run it.'); };
const how2 = guide({
  game: 'game2', hint: 'hint2', say: 'say2', begin: blank, end: blank,
  *steps() {
    const line = (i, who, way) => { $('g-w' + i).value = who; $('g-r' + i).value = way; };
    yield 'Think about the biggest box, as you did by hand: small boxes away, big box across, small boxes back. That makes three lines.';
    line(1, 'A smaller me moves the boxes on top', 'here to spare'); yield 'Line 1: the boxes on top must get out of the way. "There" must stay empty for the big box, so they go to the spare place. You do not have to know how. A smaller Devi does it.';
    line(2, 'I lift the biggest box', 'here to there'); yield 'Line 2: now nothing is on top of the biggest box, and "there" is empty. You lift this one box yourself.';
    line(3, 'A smaller me moves the boxes on top', 'spare to there'); yield 'Line 3: the small boxes are still at the spare place. A smaller Devi brings them from there and puts them on top of the big box.';
    $('g-stop').value = 'no boxes'; yield 'When does it stop? A Devi with one box still has to lift it. A Devi with no boxes has nothing to do. So stop at no boxes.';
    $('go').click(); $('auto').scrollIntoView({ block: 'start', behavior: 'instant' }); return 'Now Q runs the card with all five boxes. Every Devi follows the same three lines, with one box less each time.';
  }
});
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.hand || !skip && S.first !== 'played') { S.hand = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true;
  $('powers').replaceChildren(...['Halve', 'Stack Up', 'Line Up', 'Pigeonhole', 'Explore', 'Box in a Box'].map((p, i) => el('li', p, i === 5 || window.KIT.read('wrongdsa-' + (i + 1)).solved ? 'on' : '')), ...Array.from({ length: 2 }, () => el('li', '?')));
}

/* Who did the work */
$('workers').replaceChildren(...[5, 4, 3, 2, 1].map(n => { const t = 2 ** (5 - n), d = el('div'), i = el('i'); i.style.width = t / 16 * 100 + '%'; d.append(el('span', `${n}, ${NAME[n].replace('the ', '')}`), i, el('span', t)); return d; }));

/* One more box, and then up to 64 */
quiz($('mid'), [
  ['32 lifts', 'That is one more lift than before. But the five boxes on top have to move out of the way, and then back again.'],
  ['36 lifts', 'You added five. But the five boxes on top need 31 lifts to move out of the way, not five.'],
  ['62 lifts', 'That is 31 lifts to put the five boxes away and 31 to bring them back. Who lifts the big one?'],
  ['63 lifts', 'It takes 31 lifts to put five boxes away, 1 for the big box, and 31 to bring the five back.', 1]], () => { $('grow').hidden = false; });
function long(m) {
  const say = (n, w) => `${n.toLocaleString('en-SG')} ${w}${n === 1n ? '' : 's'}`;
  if (m < 120n) return say(m, 'minute'); if (m < 2880n) return 'about ' + say((m + 30n) / 60n, 'hour'); if (m < 1051200n) return 'about ' + say((m + 720n) / 1440n, 'day'); return 'about ' + say((m + 262980n) / 525960n, 'year');
}
function many() { const n = BigInt($('boxes').value), t = (1n << n) - 1n; $('boxes').setAttribute('aria-valuetext', `${n} boxes`); $('manysay').replaceChildren(el('b', plural(Number(n), 'box', 'boxes')), el('span', `${t.toLocaleString('en-SG')} ${t === 1n ? 'lift' : 'lifts'}`), el('span', `${long(t * 5n)}, if each lift takes 5 minutes`), el('span', 'Lines on the card: 3')); }
$('boxes').addEventListener('input', many); many();

/* Box in a Box, or one of the first five powers? */
window.KIT.sorter($('sort'), ['Box in a Box', 'Another power'], [
  ['Count all the photos in a folder that has folders inside it, and folders inside those.', 1, 'Count the photos here, and ask a smaller you to count each folder inside. A folder with no folders inside is where it stops.', 'What is inside a folder? More folders, which are the same problem again, but smaller.'],
  ['Go from Bishan to Clarke Quay with as few stops as possible.', 0, 'Stations are places, and stops are paths. This is Explore.', 'There is no smaller copy here. There are places and paths, and you want the shortest way.'],
  ['Count everybody in a family tree, starting from your great-grandmother.', 1, 'Each of her children is at the top of a smaller family tree. A person with no children counts as 1.', 'Cover the great-grandmother with your hand. What do you see under each of her children?'],
  ['Check whether a library card number has been reported lost.', 0, 'You know the exact number, so Pigeonhole goes straight to the place.', 'You know exactly what you are looking for. There is a power that goes straight to it.'],
  ['Draw a tree in which every branch looks like the whole tree, only smaller.', 1, 'Draw a line, and then ask a smaller you to draw each branch. Stop when the branches are tiny.', 'Every branch is a smaller copy of the whole tree. Which power uses smaller copies?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: boxes inside boxes. A box is [name, the boxes directly inside] */
const NEST = ['A', [['B', [['C', []], ['D', []]]], ['E', [['F', [['G', []]]], ['H', []]]], ['I', []]]];
const total = b => 1 + b[1].reduce((s, x) => s + total(x), 0), pickN = {};
function nest(b, deep) {
  const d = el('div', null, 'nest n' + deep), l = el('label', b[0] + ' '), s = el('select'); s.append(...['?', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => el('option', v))); s.setAttribute('aria-label', `Number for box ${b[0]}`); pickN[b[0]] = s; l.append(s); d.append(l);
  if (b[1].length) { const i = el('div', null, 'inside'); i.append(...b[1].map(x => nest(x, deep + 1))); d.append(i); } return d;
}
$('nest').append(nest(NEST, 0));
const inner = b => b[1].flatMap(inner).concat([b]);
$('nestgo').addEventListener('click', () => {
  for (const b of inner(NEST)) {
    const [name, kids] = b, v = pickN[name].value, t = total(b); if (+v === t) continue;
    const says = kids.map(k => total(k)).join(' and ');
    if (v === '?') tell($('nestsay'), `Box ${name} has no number yet.`, 'no', 'Not finished');
    else if (!kids.length) tell($('nestsay'), `Box ${name} is empty, so there is only one box to count: ${name} itself.`, 'no', 'Not yet');
    else if (+v === t - 1) tell($('nestsay'), `You counted everything inside box ${name}, but not box ${name} itself.`, 'no', 'One is missing');
    else tell($('nestsay'), `Look at box ${name}. The ${kids.length === 1 ? 'box' : 'boxes'} directly inside ${kids.length === 1 ? 'says' : 'say'} ${says}. Add them up, and add 1 for box ${name}.`, 'no', 'Not yet');
    $('nest2').hidden = !S.locks[1]; return;
  }
  tell($('nestsay'), 'There are nine boxes in all. One question is left before the lock opens.', 'yes'); $('nest2').hidden = false;
});
$('nest2').hidden = !S.locks[1];
quiz($('first'), [
  ['Only the biggest box', 'The biggest box needs the numbers of all the others first.'],
  ['Only the empty boxes', 'An empty box is always 1. This is where the asking stops. Programmers call it the base case.', 1],
  ['Any box that you like', 'Try box E. You cannot know its number before you know what is in box F.'],
  ['Only the first box, A', 'Box A is the last one that you can finish, because everything is inside it.']], () => unlock(1));

/* Lock 2. count(...) does what Python does with these programs */
const GAP = { begin: ['0', '1', 'len(box)'], add: ['1', 'count(inside)', 'count(box)'], back: ['total', 'len(box)', '1'] };
const g2 = id => gap(id, { begin: 'Number at the beginning', add: 'What to add for each box inside', back: 'Answer to give back' }[id], GAP[id]);
$('code').append('def count(box):\n    total = ', g2('begin'), '\n    for inside in box:\n        total = total + ', g2('add'), '\n    return ', g2('back'));
const LOAD = [['an empty box', []], ['a box with one box in it', [[]]], ['a box with three boxes side by side', [[], [], []]], ['five boxes, each inside the next', [[[[[]]]]]], ['a mixed box', [[[], []], [[[]], []], []]]];
function count(box, c, deep) {
  if (deep > 60) throw new Error('deep'); let t = c.begin === 'len(box)' ? box.length : +c.begin;
  for (const x of box) t += c.add === '1' ? 1 : count(c.add === 'count(box)' ? box : x, c, deep + 1);
  return c.back === 'total' ? t : c.back === '1' ? 1 : box.length;
}
const GOOD = { begin: '1', add: 'count(inside)', back: 'total' }, RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => tell($('runsay'), RUNSAY));
$('run').addEventListener('click', () => {
  const c = { begin: $('g-begin').value, add: $('g-add').value, back: $('g-back').value };
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  for (const [name, b] of LOAD) {
    let got; const want = count(b, GOOD, 0);
    try { got = count(b, c, 0); } catch (e) { wrong('endless'); tell($('runsay'), `On ${name}, the program asks the same box again and again. Python stops it with a RecursionError. The question must get smaller each time.`, 'no', 'It never ends'); return; }
    if (got !== want) { tell($('runsay'), `On ${name}, the program says ${got}. The right number is ${want}.` + (got === want - 1 ? ' Which box did it forget?' : ''), 'no', 'Wrong number'); return; }
  }
  tell($('runsay'), 'All five numbers are right. A function that calls itself is called a recursive function.', 'yes'); unlock(2);
});

/* Lock 3 */
quiz($('why'), [
  ['It works for 1, 2, 3, 4 and 5 boxes. A pattern that works five times in a row will always go on.', 'Five tests can find a mistake, but they cannot prove that there is none. The sixth could still fail.'],
  ['It works for no boxes. And if it works for some number of boxes, it also works for one box more.', 'So it works for 0, and therefore for 1, and therefore for 2, and so on for ever. This is called proof by induction.', 1],
  ['Every smaller Devi has fewer boxes, so the work must come to an end after a certain number of lifts.', 'That proves that the card stops. A card can stop and still leave the boxes in the wrong place.'],
  ['A computer could try the card with every number of boxes, and it would never find one that fails.', 'There is no biggest number of boxes, so the computer would never finish trying.']], () => unlock(3));

/* Lock 4: which box moves on a given lift */
const ASK = [[512, 10, 'The biggest box moves only once. The nine boxes on top need 511 lifts to get out of the way.'], [768, 9, 'It comes after the biggest box. The lifts after it are the same job with nine boxes, and lift 768 is lift 256 of that smaller job.'], [1000, 4, 'Take away 512, and you have a smaller job with nine boxes. Go on like this until the lift is exactly in the middle of a job.']];
$('asks').append(...ASK.map(([n], i) => { const l = el('label', `Lift ${num(n)} moves box `), s = el('select'); s.id = 'a' + i; s.append(...['?', 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => el('option', v))); l.append(s); return l; }));
$('askgo').addEventListener('click', () => {
  const bad = ASK.findIndex((a, i) => +$('a' + i).value !== a[1]);
  if (bad >= 0) { const v = $('a' + bad).value; tell($('asksay'), v === '?' ? `Choose a box for lift ${num(ASK[bad][0])}.` : `Lift ${num(ASK[bad][0])} does not move box ${v}. ${ASK[bad][2]}`, v === '?' ? '' : 'no', 'Not yet'); return; }
  tell($('asksay'), 'You found them without writing down 1,023 lifts. Each time, you went into a smaller copy of the same job.', 'yes'); unlock(4);
});

/* The stamp: every full square becomes a small copy of the whole stamp */
let on = new Set([0, 2, 4, 6, 8]); const INK = ['#cf2233', '#ee7f2f', '#3d84c9', '#4fa348', '#ffc42e', '#8a5bb0', '#2a9291', '#d8587e', '#1c62d1'];
const seeds = Array.from({ length: 9 }, (_, i) => { const b = el('button'); b.addEventListener('click', () => { on[on.has(i) ? 'delete' : 'add'](i); press(); }); return b; });
$('seed').append(...seeds);
function press() {
  const d = +$('depth').value, cv = $('print'), g = cv.getContext('2d'), W = cv.width; g.fillStyle = '#fff8e6'; g.fillRect(0, 0, W, W);
  const put = (x, y, w, k) => { if (!k) { g.fillRect(x, y, w, w); return; } for (const i of on) put(x + i % 3 * w / 3, y + Math.floor(i / 3) * w / 3, w / 3, k - 1); };
  for (const i of on) { g.fillStyle = INK[i]; put(i % 3 * W / 3, Math.floor(i / 3) * W / 3, W / 3, d - 1); }
  seeds.forEach((b, i) => { b.style.background = on.has(i) ? INK[i] : ''; b.setAttribute('aria-pressed', on.has(i)); b.setAttribute('aria-label', `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}`); });
  const t = `${plural(on.size ** d, 'small square')} from a stamp with ${on.size}.`; cv.setAttribute('aria-label', 'The pattern: ' + t); $('depth').setAttribute('aria-valuetext', plural(d, 'time'));
  if (on.size === 8 && !on.has(4)) tell($('stampsay'), `${t} This pattern is called the Sierpinski carpet, after a Polish mathematician.`, 'yes', 'A famous carpet'); else tell($('stampsay'), `${t} Can you make a carpet with a hole in the middle of every square?`);
}
$('depth').addEventListener('input', press); press();

lockHints([
  ['Begin with the boxes that have nothing inside. Each of them counts only itself, so its number is 1.', 'Then take a box when all the boxes inside it have a number. Add those numbers, and add 1 for the box itself.', 'F has only G inside, so F is 2. E has F and H inside, so E is 2 + 1 + 1.'],
  ['An empty box must give 1, because the box itself counts. So where does total begin?', 'For each box inside, you want everything that it holds. Which function can tell you that?', 'Ask count about the smaller box that is inside, not about the same box again. At the end, give back the total.'],
  ['Trying more numbers is never enough, because there is always a bigger number.', 'Look for a reason with two parts: a place to begin, and a step from any number to the next one.'],
  ['With 10 boxes, box 10 moves exactly in the middle. There are 511 lifts before it and 511 after it.', 'The 511 lifts before it are the same job with 9 boxes, and so are the 511 after it. Box 9 is in the middle of each of those.', 'For lift 1,000, take away 512, and you have lift 488 of the job with 9 boxes. Its middle is 256, so take that away too, and go on. Stop when you are exactly in the middle.']]);
reset(); still(5); fact('fact2', 9); tell($('say2'), 'Fill in the card, and run it. Q always looks for a number of boxes that breaks it.');
if (S.hand) part2(1);
if (S.solved) reveal();
if (S.solved && !S.solved.skipped) { tell($('say2'), 'You have already moved the Merlion. You can write the card again.'); }
})();
