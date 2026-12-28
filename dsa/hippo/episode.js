/* Wrong DSA, episode 5: breadth-first search. The reader visits places on a map that is mostly hidden, and must find the shortest route to the hippo.
   Q hides the hippo wherever the plan is weakest: in the first place that is reached by a route that is too long, or else in the last place */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-5');
const wrong = window.KIT.wall([
  ['nap', '../img/5-nap.jpg', 'The hippo finished the bananas half way home, and lay down.', 'Find the hippo by a route that is too long.'],
  ['mud', '../img/5-mud.jpg', 'The route had only two paths. Both were mud.', 'Hiding in the question about the mud.'],
  ['round', '../img/5-round.jpg', 'You have met this tree before. You have met it nine times.', 'Hiding in Lock 2.']], S, save);
const plural = (n, w) => `${num(n)} ${n === 1 ? w : w + 's'}`, svg = (t, a) => { const e = document.createElementNS('http://www.w3.org/2000/svg', t); for (const k in a) e.setAttribute(k, a[k]); return e; };

/* The forest: name, x and y in percent. Then the paths between the places */
const PLACE = [['Zoo gate', 10, 87], ['Big rock', 10, 62], ['Stream', 30, 87], ['Bamboo', 30, 62], ['Old hut', 10, 37], ['Monkey tree', 30, 37], ['Bridge', 50, 62], ['Mud pool', 50, 87], ['Fern hill', 10, 12], ['Durian tree', 30, 12], ['Tower', 50, 37], ['Jetty', 70, 87], ['Rubber trees', 50, 12], ['Lotus pond', 70, 37], ['Quiet bay', 90, 62]];
const PATHS = [[0, 1], [0, 2], [0, 3], [1, 3], [1, 4], [2, 7], [3, 5], [3, 6], [6, 7], [4, 5], [4, 8], [5, 9], [4, 9], [8, 9], [6, 10], [5, 10], [7, 11], [9, 12], [10, 12], [10, 13], [11, 14], [13, 14], [11, 13]];
const NEXT = PLACE.map((p, i) => PATHS.filter(e => e.includes(i)).map(([a, b]) => a === i ? b : a));
const ROUNDS = [[0], [0, 14]];
const FACT = [
  ['A true story', 'On 14 January 1974, a hippo called Congo escaped from the new zoo into Seletar Reservoir. He was free for 47 days.'],
  ['He cannot swim', 'Hippos do not swim. They walk along the bottom of the water.'],
  ['One big breath', 'A hippo can hold its breath for about five minutes.'],
  ['Dinner time', 'Hippos leave the water in the evening to eat. One hippo can eat 50 kg of grass in a night.'],
  ['River horse', 'The word "hippopotamus" comes from the Greek words for "river horse".'],
  ['The wrong family', 'Hippos are not close relatives of horses. Their closest living relatives are whales and dolphins.'],
  ['A new zoo', 'The Singapore zoo opened in June 1973 with about 270 animals.'],
  ['Cheap tickets', 'In 1973, a ticket to the zoo cost $2 for an adult and $1 for a child.'],
  ['Shade', 'The people who built the zoo chose about 2,000 trees, to give shade and to attract birds.'],
  ['Bad month', 'In January 1974, a tiger and an eland, which is a very big antelope, escaped from the zoo too. Both were led back.'],
  ['The reservoir', 'Princess Alexandra of Britain opened the bigger Seletar Reservoir on 10 August 1969.'],
  ['A new name', 'Seletar Reservoir has been called Upper Seletar Reservoir since 1992.'],
  ['A famous neighbour', 'In 1992, Ah Meng the orang utan got a tourism award. She was the first winner who was not a person.'],
  ['A bear in the heat', 'Inuka the polar bear was born at the zoo in December 1990.'],
  ['Bananas', 'In March 1974, the keepers led Congo home with bananas.']];
const HINTS = [
  'Mr Siva: "The number on a place is the number of paths in your route to it. Can there be a shorter way that you have not seen yet?"',
  'Mr Siva: "You can choose any place with a number on it. It does not have to be next to the last one."',
  'Mr Siva: "Finish all the places with a 1 before you go to a 2. What will you know then?"'];

/* Shortest number of paths from the nearest start */
function rings(starts) {
  const d = PLACE.map(() => -1), q = [...starts]; starts.forEach(s => { d[s] = 0; });
  while (q.length) { const a = q.shift(); for (const b of NEXT[a]) if (d[b] < 0) { d[b] = d[a] + 1; q.push(b); } }
  return d;
}
let round = 0, best, dist, from, seen, order, over, hippo, hints = 0, wentTo;
function reset() {
  clearFail(); how.off(false); best = rings(ROUNDS[round]); dist = PLACE.map(() => null); from = PLACE.map(() => -1); seen = []; order = []; over = ''; hippo = -1; wentTo = -1;
  ROUNDS[round].forEach(s => { dist[s] = 0; seen.push(s); }); ROUNDS[round].forEach(open);
  fact(0); draw();
  tell($('say'), round ? 'Now a second keeper starts at Quiet bay. Each number counts the paths from the nearest keeper. Where do you look first?' : 'You can see three places from the gate. Where do you look first?');
}
function fact(i) { $('factyear').textContent = FACT[i][0]; $('factsay').textContent = FACT[i][1]; }
/* Look at the paths that leave a place. A shorter route replaces a longer one, until somebody has gone there */
function open(a) { for (const b of NEXT[a]) if (!seen.includes(b) && (dist[b] === null || dist[b] > dist[a] + 1)) { dist[b] = dist[a] + 1; from[b] = a; } }
function visit(p) {
  if (over || seen.includes(p) || dist[p] === null) return;
  const before = dist.map(d => d === null); order.push(p); seen.push(p); wentTo = p; fact(order.length % FACT.length);
  if (dist[p] > best[p]) { hippo = p; lose(p); return; }
  if (seen.length === PLACE.length) { hippo = p; win(p); return; }
  open(p); draw();
  const fresh = NEXT[p].filter(b => before[b]).map(b => PLACE[b][0]);
  tell($('say'), `No hippo at the ${low(p)}. You leave a packet of tissue there. ${fresh.length ? `From here you can see ${fresh.length === 1 ? 'a new place' : plural(fresh.length, 'new place')}: ${list(fresh)}.` : 'There is no new place to see from here.'}`);
}
const low = p => PLACE[p][0][0].toLowerCase() + PLACE[p][0].slice(1);
const list = a => a.map(x => x[0].toLowerCase() + x.slice(1)).join(', ').replace(/, ([^,]*)$/, ' and $1');
/* The route on the map: by the reader's own numbers, or the best one */
function route(p, good) { const r = [p]; while (!ROUNDS[round].includes(r[0])) r.unshift(good ? NEXT[r[0]].find(b => best[b] === best[r[0]] - 1) : from[r[0]]); return r; }
function lose(p) {
  over = 'lost'; wrong('nap'); how.lost(); draw();
  tell($('say'), `The hippo is at the ${low(p)}. Your route has ${plural(dist[p], 'path')}. But there is a way with ${best[p]}, so the zoo gave you only ${plural(best[p], 'bunch').replace('bunchs', 'bunches')} of bananas. The yellow line shows the shorter way.`, 'no', 'Out of bananas');
  failPic($('game'), '../img/5-nap.jpg', 'A big hippo sleeps across the forest path with banana skins around it. Devi pulls at one ear. Irfan holds an empty bag.', [['Devi', 'He is only resting.', '37%', '8%', '60%', '48%'], ['Irfan', 'He is on my foot.', '5%', '32%', '56%', '20%']]);
}
function win(p) {
  over = 'won'; if (!S.solved || S.solved.skipped) S.solved = { order }; if (round) S.solved.two = 1; save(); draw(); reveal(); how.off(true);
  tell($('say'), `The hippo is at the ${low(p)}, the last place on the map. Your route has ${plural(dist[p], 'path')}, and no route is shorter. ` + (round ? 'The same plan works with two keepers.' : 'Read on, or try it with two keepers.'), 'yes', 'He follows you home');
}
function draw() {
  const show = p => dist[p] !== null || over, path = over ? route(hippo, over === 'lost') : [];
  const key = (a, b) => path.some((x, i) => i && ((path[i - 1] === a && x === b) || (path[i - 1] === b && x === a)));
  $('paths').replaceChildren(...PATHS.filter(([a, b]) => over || seen.includes(a) || seen.includes(b)).map(([a, b]) => svg('line', { x1: PLACE[a][1], y1: PLACE[a][2], x2: PLACE[b][1], y2: PLACE[b][2], class: key(a, b) ? 'way' : over && !seen.includes(a) && !seen.includes(b) ? 'dim' : '' })));
  $('spots').replaceChildren(...PLACE.map((pl, p) => {
    if (!show(p)) return null;
    const start = ROUNDS[round].includes(p), been = seen.includes(p), b = el('button', null, 'spot5' + (start ? ' start' : been ? ' been' : '') + (p === hippo ? ' hippo' : '') + (path.includes(p) ? ' way' : ''));
    const n = p === hippo && over === 'lost' ? best[p] : over ? best[p] : dist[p];
    b.append(el('span', pl[0]), ' ', el('b', start ? '' : n)); b.style.left = pl[1] + '%'; b.style.top = pl[2] + '%'; b.disabled = been || !!over;
    b.setAttribute('aria-label', `${pl[0]}, ${start ? 'a keeper starts here' : plural(n, 'path') + (been ? ', you have looked here' : '')}${p === hippo ? ', the hippo is here' : ''}`);
    b.addEventListener('click', () => { visit(p); }); return b;
  }).filter(Boolean));
  $('stubs').replaceChildren(...order.map(p => el('li', dist[p], 'used')), ...Array.from({ length: PLACE.length - ROUNDS[round].length - order.length }, () => el('li', '')));
  $('left').textContent = over ? '' : `${plural(PLACE.length - seen.length, 'place')} left. Each ticket shows the number of the place where you used it.`;
  $('again').textContent = over === 'won' ? (round ? 'Back to one keeper' : 'Try it with two keepers') : 'Start again'; $('again').className = over ? 'go' : 'plain'; $('hint').hidden = !!over;
}
$('again').addEventListener('click', () => { if (over === 'won') round = 1 - round; reset(); });
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); if (hints >= HINTS.length) how.ready(); });
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'The hippo was in the last place, and the route home is as short as it can be.', begin: reset, end: reset,
  *steps() {
    yield `The number on a place counts the paths in your route to it. The plan: finish every place with a 1 before you go to a 2, and every 2 before you go to a 3.`;
    for (let d = 1; !over; d++) {
      const ring = PLACE.map((x, p) => p).filter(p => best[p] === d), names = list(ring.map(p => PLACE[p][0]));
      if (d === 1) for (const p of ring.slice(0, -1)) { visit(p); yield `The ${low(p)} has a 1. No route can be shorter than one path, so this number is certainly right.`; }
      ring.forEach(p => visit(p));
      if (over) return `The last ${ring.length === 1 ? 'place has' : `${ring.length} places have`} a ${d}: ${names}. All the smaller numbers were finished, so there was no shorter way that you had missed.`;
      yield d === 1 ? `Now every place with a 1 is finished: ${names}. Every other place needs at least 2 paths.` : `These places have a ${d}: ${names}. No smaller number is left on the map, so nobody can reach them with fewer than ${d} paths.`;
    }
    return 'The hippo is found.';
  }
});
$('skip').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = true;
  $('powers').replaceChildren(...['Halve', 'Stack Up', 'Line Up', 'Pigeonhole', 'Explore'].map((p, i) => el('li', p, i === 4 || window.KIT.read('wrongdsa-' + (i + 1)).solved ? 'on' : '')), ...Array.from({ length: 3 }, () => el('li', '?')));
}
/* The rings: every place, sorted by its number */
const one = rings([0]);
$('rings').replaceChildren(...[1, 2, 3, 4].map(r => { const d = el('div'), u = el('ul'); u.append(...PLACE.filter((p, i) => one[i] === r).map(p => el('li', p[0]))); d.append(el('b', r), u); return d; }));

/* Paths are not kilometres */
const MID = [
  ['It started at the gate. It should have started at the hippo.', 'The route is the same from both ends, so this would find the mud again.'],
  ['It stopped too early, before it had looked at every place.', 'It had looked at every place with a smaller number. More looking would not change the count: two paths are fewer than four.'],
  ['It counts how many paths there are, not how long they are.', 'Every path counts as one, whether it is 10 metres or 10 kilometres. When the lengths matter, you need a stronger power. You will get it in a later season.', 1],
  ['It always takes the first path that it sees at the gate.', 'It looks along every path from the gate before it goes further. The first one gets no special treatment.']];
quiz($('mid'), MID, null);
[...$('mid').children].forEach((b, i) => { if (!MID[i][2]) b.addEventListener('click', () => wrong('mud')); });

/* Explore, or one of the first four powers? */
window.KIT.sorter($('sort'), ['Explore', 'Another power'], [
  ['Go from Jurong East to Changi Airport by train, with as few changes as possible.', 1, 'Lines that meet are places with a path between them. The first ring is every line that you can reach with one change.', 'Think of each train line as a place, and each change as a path.'],
  ['Find "hippo" in a printed dictionary.', 0, 'The words are in order, so Halve is much faster.', 'There are no paths here. The words are already in order.'],
  ['Solve a sliding puzzle with as few moves as possible.', 1, 'Each picture of the puzzle is a place, and each move is a path to another one. The map does not have to be on paper.', 'What if each position of the puzzle is a place, and each move is a path?'],
  ['Check whether a student has already signed the attendance list.', 0, 'You know exactly what you are looking for, so Pigeonhole finds the name at once.', 'You do not need a route. You only need to know if a name is there.'],
  ['Undo your last five changes in a drawing.', 0, 'The last change comes off first, so this is Stack Up.', 'Which change must be undone first? There is a power for that.']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: a rumour. Everybody tells all their friends on the next day */
const KID = [['Aisha', 10, 50], ['Ben', 32, 20], ['Chitra', 32, 80], ['Dan', 56, 20], ['Eva', 56, 80], ['Faiz', 78, 42], ['Gopal', 80, 84], ['Hui', 88, 12]], PAL = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 5], [4, 5], [4, 6], [5, 7]], DAY = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const pals = i => PAL.filter(e => e.includes(i)).map(([a, b]) => a === i ? b : a); let day, knows, pick;
$('pals').replaceChildren(...PAL.map(([a, b]) => svg('line', { x1: KID[a][1], y1: KID[a][2], x2: KID[b][1], y2: KID[b][2] })));
function rumour() { day = 0; knows = [0]; pick = []; $('rum2').hidden = !S.locks[1]; drawKids(); tell($('rumsay'), 'On Monday, only Aisha knows. Tap everybody who hears it on Tuesday.'); }
function drawKids() {
  const end = knows.length === KID.length;
  $('kids').replaceChildren(...KID.map(([n, x, y], i) => { const b = el('button', n, 'kid' + (knows.includes(i) ? ' knows' : pick.includes(i) ? ' pick' : '')); b.style.left = x + '%'; b.style.top = y + '%'; b.disabled = knows.includes(i); b.setAttribute('aria-pressed', pick.includes(i)); b.addEventListener('click', () => { pick = pick.includes(i) ? pick.filter(x2 => x2 !== i) : [...pick, i]; drawKids(); }); return b; }));
  $('rumgo').disabled = end; $('rumgo').textContent = end ? 'Everybody knows' : `These people hear it on ${DAY[day + 1]}`;
}
$('rumgo').addEventListener('click', () => {
  const want = KID.map((k, i) => i).filter(i => !knows.includes(i) && pals(i).some(p => knows.includes(p))), extra = pick.find(i => !want.includes(i)), miss = want.find(i => !pick.includes(i));
  if (extra !== undefined) { tell($('rumsay'), `${KID[extra][0]} has no friend who knew it on ${DAY[day]}.`, 'no', 'Not yet'); return; }
  if (miss !== undefined) { const f = pals(miss).find(p => knows.includes(p)); tell($('rumsay'), pick.length ? `Somebody is missing. Look at the friends of ${KID[f][0]}.` : `Tap the people first. Who are the friends of ${KID[f][0]}?`, 'no', 'Not all of them'); return; }
  day++; knows.push(...pick); pick = []; drawKids();
  if (knows.length === KID.length) { tell($('rumsay'), `Hui hears it last, on ${DAY[day]}. One question is left before the lock opens.`, 'yes', 'Everybody knows'); $('rum2').hidden = false; } else tell($('rumsay'), `Right. Now tap everybody who hears it on ${DAY[day + 1]}.`);
});
$('rumagain').addEventListener('click', rumour);
quiz($('who5'), [
  ['Ben', 'From Ben, it takes until Thursday to reach Gopal and Hui.'],
  ['Chitra', 'Chitra is close to Eva, but Hui is three steps away and hears it on Thursday.'],
  ['Eva', 'Nobody is more than two steps away from Eva, so everybody knows by Wednesday.', 1],
  ['Faiz', 'Faiz knows Hui, but Aisha is three steps away and hears it on Thursday.']], () => unlock(1));

/* Lock 2. walk(...) does what Python does with these programs */
const GAP = { take: ['queue[0]', 'queue.pop()', 'queue.pop(0)'], old: ['queue', 'steps', 'paths'], put: ['len(steps)', 'steps[here] + 1', 'steps[start] + 1'] };
const gap = id => window.KIT.gap(id, { take: 'Which place to take from the queue', old: 'Where to check if the place is known', put: 'Number of steps to the new place' }[id], GAP[id]);
$('code').append('steps = {start: 0}\nqueue = [start]\nwhile len(queue) > 0:\n    here = ', gap('take'), '\n    for place in paths[here]:\n        if place not in ', gap('old'), ':\n            steps[place] = ', gap('put'), '\n            queue.append(place)');
const MAPS = [['a straight road', { A: 'B', B: 'AC', C: 'BD', D: 'C' }], ['a star', { A: 'BCD', B: 'A', C: 'A', D: 'A' }], ['a map with a loop', { A: 'BC', B: 'AD', C: 'AE', D: 'BE', E: 'CDF', F: 'E' }], ['a map with a long way and a short way', { A: 'BE', B: 'AC', C: 'BD', D: 'CE', E: 'AD' }], ['a map with one place', { A: '' }]];
function walk(m, c) {
  const steps = { A: 0 }, q = ['A'];
  for (let i = 0; q.length; i++) {
    if (i > 400) return { round: 1 };
    const here = c.take === GAP.take[0] ? q[0] : c.take === GAP.take[1] ? q.pop() : q.shift();
    for (const p of m[here]) {
      if (c.old === 'queue' ? q.includes(p) : c.old === 'steps' ? p in steps : p in m) continue;
      steps[p] = c.put === GAP.put[0] ? Object.keys(steps).length : c.put === GAP.put[1] ? steps[here] + 1 : steps.A + 1; q.push(p);
    }
  }
  return { steps };
}
const GOOD = { take: GAP.take[2], old: 'steps', put: GAP.put[1] }, RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => tell($('runsay'), RUNSAY));
$('run').addEventListener('click', () => {
  const c = { take: $('g-take').value, old: $('g-old').value, put: $('g-put').value };
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  for (const [name, m] of MAPS) {
    const r = walk(m, c), good = walk(m, GOOD).steps;
    if (r.round) { wrong('round'); tell($('runsay'), `On ${name}, the program never stops. ${c.take === GAP.take[0] ? 'It looks at the first place in the queue, but it never takes it out.' : 'It goes back to places that it has already seen. Which gap remembers all of them?'}`, 'no', 'Walking in circles'); return; }
    const lost = Object.keys(m).find(p => !(p in r.steps)), bad = Object.keys(m).find(p => r.steps[p] !== good[p]);
    if (lost) { tell($('runsay'), `On ${name}, the program never reaches ${lost}. Every place is in paths from the beginning, so this check always says "known".`, 'no', 'Nobody left the gate'); return; }
    if (bad) { tell($('runsay'), `On ${name}, the program says that ${bad} is ${plural(r.steps[bad], 'step')} from A. The shortest way has ${good[bad]}.`, 'no', 'Not the shortest way'); return; }
  }
  tell($('runsay'), 'All the numbers are right on all five maps. This is called a breadth-first search. For very big maps, pop(0) is slow, because everybody behind moves up by one place. Programmers then use a deque with popleft().', 'yes'); unlock(2);
});

/* Lock 3 */
quiz($('why'), [
  ['Each place is visited only once, so there can only be one route to it.', 'There can be many routes to a place. The search keeps one of them. The question is why that one is the shortest.'],
  ['All the places with a smaller number were finished before it. A shorter route would have to come through one of them.', 'Say that a place gets the number 5. A route with 4 paths or fewer would come from a place with 3 or less. All of those were finished earlier, and they would have found it.', 1],
  ['If a shorter route appears later, the program rubs out the old number and writes the new one.', 'Look at the program in Lock 2. A place that is already in steps never gets a new number.'],
  ['The search goes in a straight line from the start, and a straight line is always the shortest way.', 'The search does not know any directions. It spreads out along all the paths at the same time.']], () => unlock(3));

/* Lock 4: two buttons */
const FROM = 3, TO = 37, LIMIT = 7; let trail;
function machine() { trail = [FROM]; drawMachine(); tell($('macsay'), `The machine shows ${FROM}. Make it show ${TO}.`); }
function drawMachine() {
  const now = trail[trail.length - 1], end = now === TO || trail.length > LIMIT;
  $('macnum').textContent = num(now); $('trail').replaceChildren(...trail.map((n, i) => el('li', num(n), i === trail.length - 1 ? 'on' : '')));
  $('dbl').disabled = $('less').disabled = end; $('macleft').textContent = `${plural(LIMIT + 1 - trail.length, 'press').replace('presss', 'presses')} left`;
}
function press(f) {
  trail.push(f(trail[trail.length - 1])); drawMachine(); const now = trail[trail.length - 1];
  if (now === TO) { tell($('macsay'), `${plural(trail.length - 1, 'press').replace('presss', 'presses')}, and no way is shorter. The numbers are the places, and the buttons are the paths. Working back from ${TO} makes the map much smaller.`, 'yes'); unlock(4); return; }
  if (trail.length > LIMIT) { tell($('macsay'), `The machine shows ${num(now)}, and you have no presses left. Try to work back from ${TO}. ${TO} is odd, so which button was pressed last?`, 'no', 'No presses left'); return; }
  tell($('macsay'), `The machine shows ${num(now)}.`);
}
$('dbl').addEventListener('click', () => press(n => n * 2)); $('less').addEventListener('click', () => press(n => n - 1)); $('macagain').addEventListener('click', machine);

/* The lantern: walls and light on a small map */
const W = 9, H = 6, LAMP = 2 * W; let walls = new Set([4, 13, 22, 31, 40, 38, 47, 24, 25]), lit = null, timer = 0;
function light() {
  const d = Array(W * H).fill(-1), q = [LAMP]; d[LAMP] = 0;
  while (q.length) { const a = q.shift(), x = a % W; for (const b of [x > 0 ? a - 1 : -1, x < W - 1 ? a + 1 : -1, a - W, a + W]) if (b >= 0 && b < W * H && d[b] < 0 && !walls.has(b)) { d[b] = d[a] + 1; q.push(b); } }
  return d;
}
const cells = Array.from({ length: W * H }, (_, i) => { const b = el('button'); b.addEventListener('click', () => { if (i === LAMP) return; walls[walls.has(i) ? 'delete' : 'add'](i); dark(); tell($('lampsay'), 'The map has changed. Light the lantern again.'); }); return b; });
$('grid').append(...cells);
function drawGrid(upto) { cells.forEach((b, i) => { const on = lit && lit[i] >= 0 && lit[i] <= upto; b.className = i === LAMP ? 'lamp' : walls.has(i) ? 'tree' : on ? 'r' + lit[i] % 6 : ''; b.textContent = on && i !== LAMP ? lit[i] : ''; b.setAttribute('aria-label', `Row ${Math.floor(i / W) + 1}, column ${i % W + 1}, ${i === LAMP ? 'the lantern' : walls.has(i) ? 'trees' : on ? plural(lit[i], 'step') : 'grass'}`); }); }
function dark() { clearInterval(timer); lit = null; drawGrid(0); }
$('lamp').addEventListener('click', () => {
  dark(); lit = light(); const far = Math.max(...lit), free = lit.filter((d, i) => d < 0 && !walls.has(i)).length; let r = 0;
  const say = () => tell($('lampsay'), `The farthest place is ${plural(far, 'step')} away.` + (free ? ` The light cannot reach ${plural(free, 'square')}.` : ' The light reaches every square.'));
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) { drawGrid(far); say(); return; }
  drawGrid(0); timer = setInterval(() => { drawGrid(++r); if (r >= far) { clearInterval(timer); say(); } }, 130);
});
$('clear').addEventListener('click', () => { walls = new Set(); dark(); tell($('lampsay'), 'Tap squares to plant trees. Then light the lantern.'); });
dark();

lockHints([
  ['Follow every line from a person who already knows. The person at the other end hears it on the next day.', 'On Tuesday it is Ben and Chitra, because they are the friends of Aisha.', 'For the question: count the steps from each person to the one who is farthest away. Somebody in the middle is best.'],
  ['The keeper must finish the places that were found first. Are they at the beginning or at the end of the queue?', 'A place is known when it has a number. Where does the program keep the numbers?', 'A new place is one step farther than the place where you are now, not one step from the start.'],
  ['When a place gets the number 5, which places have already been finished?', 'Imagine a shorter route to it. That route would come from a place with a smaller number. What do you know about those places?'],
  ['Work back from 37. Doubling never gives an odd number, so what was the last button?', 'Before 37 comes 38, and before 38 comes 19. Go on like this until you are close to 3.', 'The numbers on the way back are 37, 38, 19, 20, 10, 5, 6 and 3. Now press the buttons in the other direction.']]);
rumour(); machine(); reset();
if (S.solved) reveal();
if (S.solved && !S.solved.skipped) { tell($('say'), 'You have already found this hippo. Do it again, or finish it to try two keepers.'); }
})();
