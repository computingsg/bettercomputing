/* Wrong DSA, Season 2, episode 8: Dijkstra's algorithm, and what goes wrong when a road gives time back. The reader asks for the way from place to place,
   and may go home only when no other way can be quicker */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints, lines } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s2-8'), IMG = '../img/s2-8-';
const wrong = window.KIT.wall([
  ['ask', IMG + 'ask.jpg', 'They have asked everybody twice. They are still at the food court.', 'Run out of tickets.'],
  ['big', IMG + 'big.jpg', 'It was the biggest road. It was also the longest one.', 'Go home on the big road.'],
  ['bush', IMG + 'bush.jpg', 'They are back where they began. It is later now.', 'Walk a round that costs time.']], S, save);
const NS = 'http://www.w3.org/2000/svg', mk = (t, o, s) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (s !== undefined) e.textContent = s; return e; };
const press = (g, f, name) => { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', name); g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); }, mins = n => `${n} ${n === 1 ? 'minute' : 'minutes'}`;

/* The town: places and roads. The big road goes round the outside */
const P = [['Food court', 62, 190], ['Market', 178, 62], ['School', 205, 190], ['Library', 185, 305], ['Park', 352, 62], ['Pool', 372, 186], ['Clinic', 335, 290], ['Jetty', 520, 62], ['Bridge', 528, 250], ['Home', 640, 150]], R = [[0, 1, 4], [0, 2, 8], [0, 3, 11], [1, 4, 13], [1, 2, 2], [2, 3, 3], [2, 5, 12], [3, 6, 3], [4, 5, 2], [4, 7, 12], [5, 6, 2], [5, 8, 7], [6, 8, 14], [7, 5, 8], [7, 9, 8], [8, 9, 6], [0, 8, 29], [7, 8, 3]], HOME = 9, TICKETS = 12, name = i => P[i][0];
const road = (a, b) => (a === 0 && b === 8 ? `M${P[0][1]} ${P[0][2]}C70 420 470 420 ${P[8][1]} ${P[8][2]}` : `M${P[a][1]} ${P[a][2]}L${P[b][1]} ${P[b][2]}`), mid = (a, b) => (a === 0 && b === 8 ? [277, 370] : [(P[a][1] + P[b][1]) / 2, (P[a][2] + P[b][2]) / 2]);
const next = i => R.filter(r => r[0] === i || r[1] === i).map(([a, b, w]) => [a === i ? b : a, w]);
const FACT = [['Twenty minutes', 'In 1956, Edsger Dijkstra drank coffee in Amsterdam and thought about the shortest way from Rotterdam to Groningen. He said that this method took him about twenty minutes, without pencil and paper.'], ['The first in the world', 'On 2 June 1975, Singapore was the first in the world to make drivers buy a licence for the busy city centre. It cost $3 a day for a car.'], ['Oldest and longest', 'The Pan-Island Expressway is the oldest and the longest expressway in Singapore. It is 42.8 km long.'], ['Under the sea', 'The tunnel of the Marina Coastal Expressway runs under the seabed for 420 metres.'], ['No more paper', 'On 1 April 1998, electronic gantries took over from the paper licences.'], ['A bridge for animals', 'Since 2013, a green bridge has gone over the Bukit Timah Expressway. It is only for animals.'], ['Where the sea was', 'The East Coast Parkway stands on land that was made from the sea.'], ['Mostly underground', 'About three quarters of the Kallang-Paya Lebar Expressway are underground.']];
let best, from, asked, used, state, hints = 0;
function reset() { clearFail(); how.off(false); best = P.map(() => Infinity); from = P.map(() => -1); asked = P.map(() => null); best[0] = 0; used = 0; state = 'play'; draw(); tell($('say'), 'You are at the food court. Tap it to ask about its roads.'); }
const open = () => P.map((_, i) => i).filter(i => i !== HOME && best[i] < Infinity && asked[i] !== best[i]).sort((a, b) => best[a] - best[b]);
function draw(focus) {
  const known = r => asked[r[0]] !== null || asked[r[1]] !== null, out = [], way = new Set(); if (state === 'won') for (let i = HOME; i; i = from[i]) way.add(R.findIndex(r => (r[0] === i && r[1] === from[i]) || (r[1] === i && r[0] === from[i])));
  R.forEach((r, k) => out.push(mk('path', { d: road(r[0], r[1]), class: `road ${k === 16 ? 'wide' : ''} ${way.has(k) ? 'way' : known(r) ? 'known' : ''}` })));
  R.forEach(r => { const [x, y] = mid(r[0], r[1]), g = mk('g', { class: known(r) ? 'len known' : 'len' }); g.append(mk('rect', { x: x - 16, y: y - 14, width: 32, height: 28, rx: 7 }), mk('text', { x, y: y + 6 }, known(r) ? r[2] : '?')); out.push(g); });
  P.forEach(([n, x, y], i) => {
    const st = i === HOME ? 'home' : best[i] === Infinity ? '' : asked[i] === best[i] ? 'done' : asked[i] !== null ? 'stale' : 'ready', g = mk('g', { class: `place ${st}` }), t = best[i] === Infinity ? '?' : best[i];
    /* The name comes first, then the number, and the label starts with the same words in the same order, so that a person who speaks to the computer can say what is on the screen. */
    g.append(mk('circle', { cx: x, cy: y, r: 25 }), mk('text', { x, y: y + 43, class: 'lb' }, n), ' ', mk('text', { x, y: y + 7 }, t)); if (st === 'stale') g.append(' ', mk('text', { x, y: y - 31, class: 'lb re' }, 'ask again'));
    if (state === 'play' && i !== HOME) press(g, () => ask(i), t === '?' ? `${n}: no way known yet` : `${n}: ${t}${st === 'stale' ? ', ask again' : ''}. Best time ${mins(t)}${{ done: ', asked', ready: ', not asked yet' }[st] || ''}`); out.push(g);
  });
  $('town').replaceChildren(...out); if (focus !== undefined) { const g = $('town').children[R.length * 2 + focus]; if (g.hasAttribute('tabindex')) g.focus({ preventScroll: true }); }
  /* The same places as a list, for small screens and screen readers. It is in the order of the map, because the best order is for the reader to find */
  const got = P.map((_, i) => i).filter(i => best[i] < Infinity), fact = i => `${name(i)}, ${mins(best[i])}`, asks = got.filter(i => state === 'play' && i !== HOME && asked[i] !== best[i]);
  $('known').replaceChildren(...asks.map(i => { const l = el('li'), b = el('button', asked[i] === null ? fact(i) : `${fact(i)}, ask again`); b.addEventListener('click', () => { ask(i); const n = $('known').querySelector('button'); if (n) n.focus({ preventScroll: true }); }); l.append(b); return l; }));
  $('been').textContent = got.filter(i => !asks.includes(i)).map(i => i === HOME ? `Home: ${mins(best[i])}.` : `${name(i)}: ${best[i]}, asked.`).join(' ');
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  const f = FACT[Math.min(FACT.length, Math.max(1, used)) - 1]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1])); $('answer').disabled = state !== 'play'; $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function ask(i) {
  if (state !== 'play') return; clearFail(); if (best[i] === Infinity) { tell($('say'), `You do not know any way to the ${name(i)} yet.`); return; } if (asked[i] === best[i]) { tell($('say'), `You have already asked at the ${name(i)}, and nothing has changed there.`); return; }
  used++; asked[i] = best[i]; const better = [], fresh = []; next(i).forEach(([j, w]) => { const t = best[i] + w; if (t < best[j]) { (best[j] === Infinity ? fresh : better).push(j); best[j] = t; from[j] = i; } });
  if (used >= TICKETS && open().some(j => best[j] < best[HOME])) { lose(); return; }
  draw(i); const say = l => l.map(j => `${j === HOME ? 'home' : `the ${name(j)}`} in ${best[j]}`).join(', '), again = better.filter(j => asked[j] !== null);
  tell($('say'), `${fresh.length ? `You can now get to ${say(fresh)}.` : ''} ${better.length ? `There is a quicker way to ${say(better)}.` : ''} ${again.length ? `You have to ask at the ${name(again[0])} again.` : ''} ${fresh.length || better.length ? '' : 'No road from here is quicker than what you know.'}`.replace(/\s+/g, ' ').trim());
}
$('answer').addEventListener('click', () => {
  clearFail(); if (best[HOME] === Infinity) { tell($('say'), 'Nobody has told you about a way home yet. Ask at more places.'); return; }
  const o = open()[0]; if (o !== undefined && best[o] < best[HOME]) {
    tell($('say'), `You know a way home that takes ${mins(best[HOME])}. But the ${name(o)} is only ${mins(best[o])} away, and you have not asked there. How can you be sure?`, 'no', 'Not sure yet');
    if (best[HOME] === 35) { wrong('big'); squarePic($('game'), IMG + 'big.jpg', 'A huge, straight, empty road runs to the horizon. The stranger, Irfan and Devi drag their feet in the hot sun. Kopi lies on his back on the road with his tongue out.', [['Stranger', 'It is a very good road.', '4%', '4%', '44%', '52%'], ['Devi', 'It never ends!', '56%', '4%', '38%', '58%']]); } return;
  }
  state = 'won'; draw(); how.off(true); tell($('say'), `${mins(best[HOME])} on seven small roads, and nothing can be quicker. The big road needs 35. You asked ${num(used)} times. ${used === 9 ? 'You did not have to ask anywhere twice.' : 'It can be done with nine, one for each place.'} Read on.`, 'yes', 'The quickest way'); part2();
});
function lose() {
  state = 'lost'; draw(); wrong('ask'); how.lost(); tell($('say'), 'The tickets are gone, and you still cannot be sure. When you ask too early at a place that is far away, a quicker way turns up later, and you have to ask there again. Which place could you ask at without any risk?', 'no', 'Out of tickets');
  squarePic($('game'), IMG + 'ask.jpg', 'Devi, Irfan and the stranger sit on the edge of the pavement under a heap of maps. Six helpful people around them all point in different directions at the same time. Kopi points too.', [['Everybody', 'That way! No, that way! No, THAT way!', '20%', '4%', '58%', '50%']]);
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  const o = open()[0]; tell($('say'), ['Irfan: "I do not want to ask anywhere twice. So at which place can the time not get better any more?"', 'Irfan: "Every other way goes past a place that is farther away. So the nearest one is safe."', o === undefined ? 'Irfan: "We have asked everywhere."' : `Irfan: "The nearest place where we have not asked is the ${name(o)}, with ${mins(best[o])}."`][hints++ % 3]); if (hints > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Nine questions, and nobody was asked twice.', begin: reset, end: reset,
  *steps() {
    const go = n => { while (n--) ask(open()[0]); };
    yield 'We always ask at the nearest place where we have not asked yet. At the beginning, that is the food court with 0 minutes.';
    go(1); yield 'The Market is 4 minutes away, the School 8 and the Library 11. Every other way to the Market would first go past the School or the Library, and that takes longer. So 4 is final.';
    go(1); yield 'From the Market, it is only 2 minutes to the School. So the School is now 6 minutes away, and not 8. Good that we have not asked there yet.';
    go(1); yield 'The Library got nearer too, from 11 to 9. We go on with the smallest number, and that is the Library.';
    go(3); yield 'The Clinic, the Pool and the Park followed, with 12, 14 and 16 minutes. There is already a way to the Bridge that is quicker than the big road.';
    go(2); yield 'The Bridge has told us about a way home in 27 minutes. But the Jetty is only 22 minutes away. So we ask there too.';
    go(1); $('answer').click(); return 'From the Jetty, it would be 30. Every place that is nearer than 27 minutes has been asked, so 27 is the best.';
  }
});

/* Part 2: lanes with one direction, and one round that ends before it begins */
const Q = [['Lamp', 90, 80], ['Well', 320, 72], ['Tree', 550, 80], ['Gate', 90, 286], ['Pond', 320, 294], ['Wall', 550, 286]], L = [[0, 1, 5], [1, 2, -3], [2, 5, 1], [5, 4, -1], [4, 3, -6], [3, 0, 6], [4, 1, 2], [0, 4, 2], [2, 4, 2]], RING = [1, 2, 5, 4], neg = n => (n < 0 ? `−${-n}` : String(n)); let trip = [], h2 = 0;
function lanes(done, focus) {
  const out = [], on = k => trip.some((p, i) => i && L[k][0] === trip[i - 1] && L[k][1] === p);
  L.forEach(([a, b, w], k) => { const dx = Q[b][1] - Q[a][1], dy = Q[b][2] - Q[a][2], l = Math.hypot(dx, dy), u = dx / l, v = dy / l, x = Q[b][1] - u * 33, y = Q[b][2] - v * 33; out.push(mk('path', { d: `M${Q[a][1] + u * 30} ${Q[a][2] + v * 30}L${x} ${y}M${x - u * 14 - v * 9} ${y - v * 14 + u * 9}L${x} ${y}L${x - u * 14 + v * 9} ${y - v * 14 - u * 9}`, class: `lane ${w < 0 ? 'back' : ''} ${on(k) ? 'on' : ''}` })); const m = .45, mx = Q[a][1] + dx * m, my = Q[a][2] + dy * m, g = mk('g', { class: w < 0 ? 'len back' : 'len known' }); g.append(mk('rect', { x: mx - 20, y: my - 16, width: 40, height: 32, rx: 8 }), mk('text', { x: mx, y: my + 7 }, neg(w))); out.push(g); });
  Q.forEach(([n, x, y], i) => { const g = mk('g', { class: `place ${trip.length && trip[trip.length - 1] === i ? 'ready' : trip.includes(i) ? 'done' : ''}` }); g.append(mk('circle', { cx: x, cy: y, r: 27 }), mk('text', { x, y: y + 6, class: 'in' }, n)); if (!S.ring) press(g, () => walk(i), n); out.push(g); });
  $('lanes').replaceChildren(...out); if (focus !== undefined && !S.ring) $('lanes').children[L.length * 2 + focus].focus({ preventScroll: true }); const sum = trip.slice(1).reduce((s, p, i) => s + L.find(l => l[0] === trip[i] && l[1] === p)[2], 0);
  $('lanelist').replaceChildren(...L.map(([a, b, w]) => el('li', `${Q[a][0]} → ${Q[b][0]}: ${neg(w)}`)));
  $('trip').textContent = !trip.length ? 'Tap the place where the round begins.' : `${trip.map(i => Q[i][0]).join(' → ')}${trip.length > 1 ? `: ${neg(sum)} ${Math.abs(sum) === 1 ? 'minute' : 'minutes'}` : ''}`; $('clear').hidden = $('hint2').hidden = !!S.ring; return sum;
}
let closed = false;
function walk(i) {
  clearFail(); if (closed) { trip = []; closed = false; } if (!trip.length) { trip = [i]; lanes(0, i); tell($('say2'), ''); return; }
  const at = trip[trip.length - 1]; if (i === at) return; if (!L.some(l => l[0] === at && l[1] === i)) { tell($('say2'), L.some(l => l[0] === i && l[1] === at) ? `The lane goes from ${Q[i][0]} to ${Q[at][0]}, and not the other way.` : `There is no lane from ${Q[at][0]} to ${Q[i][0]}.`); return; }
  if (trip.includes(i) && i !== trip[0]) { tell($('say2'), `You have already been at ${Q[i][0]}. Close the round at ${Q[trip[0]][0]}, or begin somewhere else.`); return; }
  trip.push(i); const sum = lanes(0, i); if (i !== trip[0]) { tell($('say2'), ''); return; } closed = true;
  if (sum < 0) { S.ring = 1; save(); lanes(); tell($('say2'), 'Each round gives him one minute back. So one more round is always better than going home, and he has walked here for forty years. He can get into this round, and he can still go home from it. So there is no quickest way home as long as he may use these lanes. Irfan takes him by the hand.', 'yes', 'The trap'); $('ask2').hidden = false; return; }
  wrong('bush'); tell($('say2'), `This round takes ${mins(sum)} in total. Nobody would stay in it for forty years.`, 'no', 'Not this one'); squarePic($('game2'), IMG + 'bush.jpg', 'Devi, Irfan and the stranger run around a round bush, each in a different direction, and are about to bump into each other. Kopi lies on top of the bush and yawns.', [['Devi', 'I have seen this bush before.', '4%', '4%', '46%', '39%'], ['Irfan', 'It is the only bush here!', '54%', '4%', '42%', '62%']]);
}
$('clear').addEventListener('click', () => { trip = []; closed = false; clearFail(); lanes(); tell($('say2'), ''); });
$('hint2').addEventListener('click', () => tell($('say2'), ['Devi: "Add up all the numbers in a round. The total must be below zero."', 'Devi: "The lane with −6 looks great. But look at how you get back from the Gate."', 'Devi: "Try a round that uses the lane from the Well to the Tree, and that has four places."'][h2++ % 3]));
quiz($('planq'), [
  ['Add 6 to every lane, so that no lane is below zero. Then always go on from the nearest place.', 'A way with four lanes would get 24 more minutes, and a way with one lane only 6. So another way might win than before.'],
  ['Go through all the lanes again and again, until no time gets better. If that never ends, there is a round like this one.', 'With six places, five times through all the lanes are enough. If something still gets better in the sixth, there is a round that gives time back.', 1],
  ['Always go on from the nearest place, as before. A place that is finished stays finished.', 'With a lane that gives time back, a way past a place that is farther away can be quicker after all. So nothing is ever safely finished.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* Water in all the roads */
const D = [0, 4, 6, 9, 16, 14, 12, 22, 21, 27];
function flow() {
  const t = +$('mins').value, out = []; $('fv').textContent = t; R.forEach((r, k) => { out.push(mk('path', { d: road(r[0], r[1]), class: `road ${k === 16 ? 'wide' : ''}` })); [[r[0], 0], [r[1], 1]].forEach(([a, rev]) => { const f = Math.min(1, (t - D[a]) / r[2]); if (f > 0) out.push(mk('path', { d: road(r[0], r[1]), class: 'water', pathLength: 100, 'stroke-dasharray': `${f * 100} 200`, 'stroke-dashoffset': rev ? -(100 - f * 100) : 0 })); }); });
  P.forEach(([n, x, y], i) => { const g = mk('g', { class: `place ${D[i] <= t ? 'wet' : ''}` }); g.append(mk('circle', { cx: x, cy: y, r: 25 }), mk('text', { x, y: y + 7 }, D[i] <= t ? D[i] : ''), mk('text', { x, y: y + 43, class: 'lb' }, n)); out.push(g); });
  $('flow').replaceChildren(...out); const wet = D.filter(d => d <= t).length, last = D.reduce((b, d, i) => (d <= t && (b < 0 || d > D[b]) ? i : b), -1), nx = D.reduce((b, d, i) => (d > t && (b < 0 || d < D[b]) ? i : b), -1);
  $('flowsay').textContent = `${wet} ${wet === 1 ? 'place is' : 'places are'} wet. The last one was the ${name(last)}. ${nx < 0 ? 'Now everything is wet.' : `Next comes the ${name(nx)}.`}`.replace('the Home', 'Home').replace('the Home', 'Home'); $('flow').setAttribute('aria-label', $('flowsay').textContent);
}
$('mins').addEventListener('input', flow); flow();

window.KIT.sorter($('sort'), ['Cheapest Way', 'Something else'], [
  ['An ambulance needs the quickest way. Every road takes a different number of minutes.', 1, 'Different costs, and no road gives time back. That is exactly the promise that this power needs.', 'Do all the roads cost the same? Can a road give time back?'],
  ['Find the way through a building with the fewest doors. Every door counts as one.', 0, 'All steps cost the same, so Explore finds the answer, and it needs no heap.', 'What does each step cost here? Which simpler power do you know for that?'],
  ['A traveller compares flights with stops and wants the cheapest trip. Each flight has a price.', 1, 'Minutes or dollars, it makes no difference. A trip with three cheap flights can cost less than one direct flight.', 'Are prices so different from minutes?'],
  ['Connect all the lamps in a park with as little cable as possible.', 0, 'Nobody is travelling here. All the lamps must be connected, so this is Same Group?, with the shortest cables first.', 'Do you look for one way from here to there, or for something that connects everything?'],
  ['In a game, some doors take energy away, and others give you energy. How do you arrive with the most?', 0, 'Doors that give energy break the promise. You have to go through all the doors again and again, as with the lanes.', 'Can a step give something back?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save), RQ = [['How many minutes is it from A to B?', 3, 'Look for a way with more than one road.'], ['How many minutes is it from A to D?', 8, 'You know the best time to B. How far is it from there?'], ['How many minutes is it from A to E?', 11, 'Go on from D, and compare it with the road that goes directly.']];
$('roads').append(...['A and B: 4', 'A and C: 1', 'C and B: 2', 'B and D: 5', 'C and D: 8', 'D and E: 3', 'A and E: 13'].map(t => el('li', t)));
$('roadq').append(...RQ.map(([t], i) => { const l = el('label', t), n = el('input'); n.type = 'number'; n.id = 'rq' + i; n.inputMode = 'numeric'; l.append(n); return l; }));
$('roadgo').addEventListener('click', () => {
  for (let i = 0; i < 3; i++) { const v = $('rq' + i).value; if (v === '') { tell($('roadsay'), `"${RQ[i][0]}" still needs an answer.`); return; } if (+v !== RQ[i][1]) { tell($('roadsay'), `"${RQ[i][0]}" It is not ${v}. ${+v < RQ[i][1] ? 'No way is that quick.' : RQ[i][2]}`, 'no'); return; } }
  tell($('roadsay'), 'A to C to B to D to E: 1 + 2 + 5 + 3 = 11. The quickest way uses four roads, although one road goes directly from A to E.', 'yes'); unlock(1);
});
/* Lock 2: the loop, in the right order. This runs the lines as Python would, with its rules about indentation */
const LINE = ['        time, place = heapq.heappop(heap)', '        if time > best[place]:\n            continue', '        for other, minutes in roads[place]:', '            new = time + minutes', '            if other not in best or new < best[other]:', '                best[other] = new', '                heapq.heappush(heap, (new, other))'], order = lines($('lines'), LINE, [5, 2, 6, 0, 4, 1, 3]);
const TOWN = [{ A: [['B', 4], ['C', 1]], B: [['A', 4], ['C', 2]], C: [['A', 1], ['B', 2]] }, { A: [['B', 7], ['C', 2]], B: [['D', 1]], C: [['B', 3], ['D', 9]], D: [] }, { A: [['B', 1], ['C', 5]], B: [['C', 1], ['D', 8]], C: [['D', 2]], D: [['E', 1]], E: [['A', 1]] }, { A: [['B', 6000]], B: [['C', 4000]], C: [['D', 0]], D: [], E: [['A', 2]] }]; /* the last town has long roads, a road of 0 minutes, and a place without a way */
function tree(ord) {
  const flat = ord.flatMap(k => LINE[k].split('\n').map((s, j) => ({ k, j, ind: s.search(/\S/), head: s.endsWith(':') }))); let i = 0;
  const block = min => { const ind = flat[i] && flat[i].ind; if (ind === undefined || ind <= min) return null; const out = []; while (i < flat.length && flat[i].ind >= ind) { if (flat[i].ind > ind) return null; const x = flat[i++]; if (x.head) { x.body = block(ind); if (!x.body) return null; } out.push(x); } if (i < flat.length && flat[i].ind > min) return null; return out; };
  const t = block(4); return i === flat.length ? t : null;
}
function py(ord, roads) {
  const t = tree(ord); if (!t) return 'indent'; const v = { best: { A: 0 }, heap: [[0, 'A']] }; let n = 0; const need = (...x) => { x.forEach(k => { if (v[k] === undefined) throw k; }); };
  const run = b => { for (const x of b) {
    if (++n > 900) throw 'loop';
    if (x.k === 0) { if (!v.heap.length) throw 'empty'; v.heap.sort((a, c) => a[0] - c[0] || (a[1] < c[1] ? -1 : 1)); [v.time, v.place] = v.heap.shift(); }
    else if (x.k === 1 && !x.j) { need('time', 'place'); if (v.time > v.best[v.place] && run(x.body)) return 1; } else if (x.k === 1) return 1;
    else if (x.k === 2) { need('place'); for (const [o, m] of roads[v.place]) { v.other = o; v.minutes = m; run(x.body); } }
    else if (x.k === 3) { need('time', 'minutes'); v.new = v.time + v.minutes; } else if (x.k === 4) { need('new', 'other'); if ((!(v.other in v.best) || v.new < v.best[v.other]) && run(x.body)) return 1; }
    else if (x.k === 5) { need('new', 'other'); v.best[v.other] = v.new; } else { need('new', 'other'); v.heap.push([v.new, v.other]); }
  } return 0; };
  try { while (v.heap.length) run(t); } catch (e) { if (typeof e !== 'string') throw e; return e; } return v.best;
}
const show = b => Object.keys(b).sort().map(k => `${k} ${b[k]}`).join(', ');
$('run').addEventListener('click', () => {
  const o = order(); for (let k = 0; k < TOWN.length; k++) {
    const r = py(o, TOWN[k]), w = py([0, 1, 2, 3, 4, 5, 6], TOWN[k]); if (typeof r !== 'string' && show(r) === show(w)) continue;
    tell($('runsay'), r === 'indent' ? 'Python cannot read this. After a line that ends with a colon, the next line must be moved in. Without a colon, it must not.' : r === 'loop' ? `Town ${k + 1}: the program never stops.` : r === 'empty' ? `Town ${k + 1}: the program takes something from an empty heap.` : typeof r === 'string' ? `Town ${k + 1}: Python does not know "${r}" yet when the program uses it.` : `Town ${k + 1}: the program says ${show(r)}. It should be ${show(w)}.`, 'no', 'Not yet'); return;
  }
  tell($('runsay'), 'All four towns are right. In the last one, E is not in the answer, because no road goes there. The line with "continue" throws away old times: a place can be in the heap more than once, and only its best time counts.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['It has the fewest roads on the way from the start, and fewer roads always take less time.', 'The way home had seven roads, and the big road had two. The number of roads tells you nothing about the time.'],
  ['The heap has compared all the ways to this place, and this was the best of them.', 'The heap knows only the times that have been found so far. There may be ways that nobody has looked at yet.'],
  ['Any other way must first leave the finished places at a place that is at least as far away, and from there it can never get shorter.', 'And that is why no road may give time back. With such a road, a way could get shorter again later, and this proof would break.', 1],
  ['We asked there last, so there is no newer information about this place.', 'New information can come later. The proof must show that it can never be better.']], () => unlock(3));
/* Lock 4 */
const FP = { A: [50, 165], B: [170, 60], C: [170, 270], D: [350, 60], E: [330, 165], F: [470, 270], G: [590, 130] };
{ const out = [], ro = ['AB9', 'AC5', 'BC9', 'BD7', 'CE7', 'DE9', 'DF14', 'EF7', 'DG14', 'FG4', 'CF15'].map(s => [s[0], s[1], s.slice(2)]); ro.forEach(([a, b]) => out.push(mk('path', { d: `M${FP[a]}L${FP[b]}`, class: 'road known' }))); ro.forEach(([a, b, w]) => { const f = a + b === 'DF' ? .3 : .5, x = FP[a][0] + (FP[b][0] - FP[a][0]) * f, y = FP[a][1] + (FP[b][1] - FP[a][1]) * f, g = mk('g', { class: 'len known' }); g.append(mk('rect', { x: x - 16, y: y - 14, width: 32, height: 28, rx: 7 }), mk('text', { x, y: y + 6 }, w)); out.push(g); }); Object.entries(FP).forEach(([k, [x, y]]) => { const g = mk('g', { class: 'place' }); g.append(mk('circle', { cx: x, cy: y, r: 23 }), mk('text', { x, y: y + 7 }, k)); out.push(g); }); $('free').append(...out); $('free').setAttribute('aria-label', 'Roads with minutes: ' + ro.map(([a, b, w]) => `${a} to ${b} ${w}`).join(', ')); }
$('ridego').addEventListener('click', () => {
  const v = $('ride').value; if (v === '') { tell($('ridesay'), 'Type a number first.'); return; }
  if (+v === 9) { tell($('ridesay'), 'A to C, the free ride to F, and then G: 5 + 0 + 4 = 9. A program draws the map twice, on two floors. Upstairs you still have the ride, and downstairs you have used it. Each road also goes down one floor for 0 minutes. On this bigger map, it is the same old problem.', 'yes'); unlock(4); return; }
  tell($('ridesay'), { 23: 'That is the quickest way without the free ride.', 16: 'You took the quickest way, and then the ride on its longest road. But with the ride, another way may be better.', 0: 'You have only one free ride.' }[v] || (+v < 9 ? 'That is not possible with one free ride.' : 'It can be done with fewer. On which road does the ride save the most?'), 'no');
});

/* The garden: Kopi takes the quickest way through grass and mud */
const N = 9, BUCKETS = 14, CAT = 36, FISH = 44; let mud = Array.isArray(S.mud) ? S.mud : [];
function garden(focus) {
  const d = Array(N * N).fill(Infinity), p = Array(N * N).fill(-1), q = new Set([CAT]); d[CAT] = 0; while (q.size) { const i = [...q].reduce((a, b) => (d[b] < d[a] ? b : a)); q.delete(i); [[i % N ? i - 1 : -1], [i % N < N - 1 ? i + 1 : -1], [i - N], [i + N]].forEach(([j]) => { if (j < 0 || j >= N * N) return; const t = d[i] + (mud.includes(j) ? 5 : 1); if (t < d[j]) { d[j] = t; p[j] = i; q.add(j); } }); }
  const way = new Set(); for (let i = FISH; i >= 0; i = p[i]) way.add(i);
  if (!$('mud').children.length) $('mud').append(...d.map((_, i) => { const b = el('button'); b.addEventListener('click', () => { if (i === CAT || i === FISH) return; mud = mud.includes(i) ? mud.filter(x => x !== i) : mud.length < BUCKETS ? [...mud, i] : mud; S.mud = mud; garden(i); }); return b; }));
  [...$('mud').children].forEach((b, i) => { b.className = `${mud.includes(i) ? 'dirt' : ''} ${way.has(i) ? 'step' : ''} ${i === CAT ? 'cat' : i === FISH ? 'fish' : ''}`; b.setAttribute('aria-label', i === CAT ? 'Kopi' : i === FISH ? 'The fish' : `Row ${Math.floor(i / N) + 1}, tile ${i % N + 1}, ${mud.includes(i) ? 'mud' : 'grass'}${way.has(i) ? ', on the way' : ''}`); });
  if (d[FISH] > (S.mudbest || 0)) S.mudbest = d[FISH]; save(); $('mudsay').textContent = `Kopi needs ${d[FISH]} seconds. ${BUCKETS - mud.length} ${BUCKETS - mud.length === 1 ? 'bucket' : 'buckets'} left.`; $('mudbest').textContent = `Your best garden: ${S.mudbest} seconds.`;
}
$('mudnew').addEventListener('click', () => { mud = []; S.mud = mud; garden(); }); garden();

lockHints([
  ['Write the best time beside each place, and begin with C, because it is the nearest one.', 'From C, it is 2 minutes to B. How long is that from A?', 'The best time to D is the best time to B plus 5.'],
  ['The first thing in the loop is to take something from the heap.', 'The test with "continue" needs a time and a place, but it must come before you look at the roads.', 'A new time must be worked out before you can compare it, and compared before you store it.'],
  ['Imagine a secret quicker way. It has to leave the finished places somewhere. How far away is that point?', 'What would happen to this argument if a road had −10 minutes?'],
  ['Without the ride, the best way takes 23 minutes. Do not start from that way.', 'Try the ride on each long road. How far is it to its beginning, and from its end to G?', 'A is near C, and F is near G.']]);
reset(); if (S.ring) { trip = [...RING, RING[0]]; closed = true; $('ask2').hidden = false; tell($('say2'), 'You have found the round that gives one minute back.', 'yes'); } lanes(); if (S.half) part2(1);
if (S.solved) reveal();
})();
