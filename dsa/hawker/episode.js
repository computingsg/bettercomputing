/* Wrong DSA, Season 3, episode 5: a problem that is too big to solve perfectly. The reader finds a round trip to twelve hawker centres that is good enough, by turning parts of
   the route round. Then the shortest net that joins all the places proves how far the route can be from the best one */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-5'), IMG = '../img/s3-5-';
const wrong = window.KIT.wall([
  ['far', IMG + 'far.jpg', 'They always drove to the nearest one. Then only the farthest one was left.', 'Always drive to the nearest place that you have not visited.'],
  ['round', IMG + 'round.jpg', 'They turned a good part of the route round. The satay man waves again.', 'Make a finished route longer.'],
  ['all', IMG + 'all.jpg', 'Q has a perfect answer. Nobody is hungry any more.', 'Ask Q to try every order.']], S, save);

/* The map. Place 0 is the ice factory. Distances are straight lines in whole kilometres */
const NAMES = ['Ice factory', 'Satay', 'Laksa', 'Rojak', 'Popiah', 'Chendol', 'Prata', 'Mee siam', 'Fish soup', 'Porridge', 'Nasi lemak', 'Wanton mee', 'Carrot cake'], W = 620, H = 560;
const P = [[147, 417], [268, 473], [141, 273], [567, 60], [456, 112], [340, 124], [379, 303], [395, 507], [479, 333], [217, 151], [99, 162], [527, 197], [274, 359]], N = P.length, PETROL = 100, BEST = 96, NET = 81;
const D = P.map(a => P.map(b => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]) / 18)));
const FACT = [['Off the streets', 'From 1971 to 1986, Singapore moved up to 18,000 street hawkers into markets and hawker centres.'], ['Three cents', 'In the 1800s, a hawker sold a meal of three or four dishes for just three cents.'], ['Very busy years', 'Between 1974 and 1979 alone, 54 hawker centres were built.'], ['On a famous list', 'On 16 December 2020, UNESCO added the hawker culture of Singapore to its list of living heritage.'], ['Family recipes', 'More than half of the hawkers today are the second or third generation in their stall.'], ['A very long walk', 'In 2018, mathematicians found the shortest walk to 49,687 pubs in Britain. It is about 63,740 km long.'], ['How many today?', 'Singapore has more than 110 hawker centres now. Please do not try all of them in one day.']];
const NS = 'http://www.w3.org/2000/svg', svg = (tag, o) => { const e = document.createElementNS(NS, tag); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
/* Draw roads and places into a box. roads: [a, b, class]. tap(i) is called for a place, and road(k) for a road */
function map(box, roads, look, tap, road) {
  const had = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.id : null, s = svg('svg', { viewBox: `0 0 ${W} ${H}`, 'aria-hidden': 'true' });
  roads.forEach(([a, b, c], k) => { const o = { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1] }; s.append(svg('line', { ...o, class: c || '' }));
    if (road) { const t = svg('line', { ...o, class: 'touch' }); t.addEventListener('click', () => road(k)); s.append(t); } });
  roads.forEach(([a, b]) => { const t = svg('text', { x: (P[a][0] + P[b][0]) / 2, y: (P[a][1] + P[b][1]) / 2 + 7 }); t.textContent = D[a][b]; s.append(t); });
  box.replaceChildren(s, ...P.map((p, i) => { const b = el('button', null, look(i) + (i ? '' : ' home')); b.dataset.id = i; b.append(el('i', i || '')); b.append(el('span', NAMES[i])); b.style.cssText = `--x:${p[0] / W * 100}%;--y:${p[1] / H * 100}%`; b.disabled = !tap; if (tap) b.addEventListener('click', () => tap(i)); return b; }));
  if (had) { const b = box.querySelector(`[data-id="${had}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); }
}
const pairs = (r, closed) => r.slice(0, closed ? undefined : -1).map((a, i) => [a, r[(i + 1) % r.length]]), len = r => pairs(r, true).reduce((s, [a, b]) => s + D[a][b], 0);

/* Game 1: a round trip. First the reader taps the places. After that, two roads can be taken away, and the part between them turns round */
let route, state, sel, turns, near, hints = 0;
function reset() { clearFail(); how.off(false); route = [0]; state = 'build'; sel = null; turns = 0; near = true; draw(); tell($('say'), 'Start at the ice factory. Which hawker centre is first?'); }
const soFar = () => pairs(route, state !== 'build').reduce((s, [a, b]) => s + D[a][b], 0);
function draw() {
  const closed = state !== 'build', roads = pairs(route, closed), fix = state === 'fix';
  map($('map'), roads.map(([a, b], k) => [a, b, sel === k ? 'on' : '']), i => (route.includes(i) ? 'in' : ''), state === 'build' ? tap : null, fix ? pick : null);
  const had = document.activeElement && $('roads').contains(document.activeElement);
  $('roads').hidden = !fix; $('roadlbl').hidden = !fix;
  $('roads').replaceChildren(...(fix ? roads.map(([a, b], k) => { const x = el('button', `${NAMES[a]} to ${NAMES[b]}`, 'chip'); x.append(el('b', D[a][b])); x.setAttribute('aria-pressed', sel === k); x.addEventListener('click', () => pick(k)); return x; }) : []));
  if (had && fix) $('roads').children[sel === null ? 0 : sel].focus({ preventScroll: true });
  const km = soFar(); $('left').textContent = `${km} km${closed ? ', with the way back' : ''}. The petrol is enough for ${PETROL} km.`; $('bar').style.width = `${Math.min(100, km / 150 * 100)}%`; $('bar').className = km > PETROL ? 'over' : '';
  $('back').hidden = state !== 'build' || route.length < 2; $('askq').hidden = state === 'won'; $('hint').hidden = state === 'won'; $('again').className = state === 'won' ? 'go' : 'plain';
  const f = FACT[(route.length - 1 + turns) % FACT.length]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1]));
}
function tap(i) {
  if (state !== 'build') return; clearFail();
  if (!i) { tell($('say'), 'The way back to the factory comes by itself, after the twelfth hawker centre.'); return; }
  if (route.includes(i)) { tell($('say'), `You have been to ${NAMES[i]} already. Every place needs only one visit.`); return; }
  const at = route[route.length - 1], rest = NAMES.map((_, k) => k).filter(k => !route.includes(k)); if (D[at][i] > Math.min(...rest.map(k => D[at][k]))) near = false;
  route.push(i); if (route.length < N) { draw(); tell($('say'), `${NAMES[i]}, ${D[at][i]} km. ${N - route.length} ${N - route.length === 1 ? 'place is' : 'places are'} left.`); return; }
  state = 'fix'; const km = len(route); if (km <= PETROL) { win(); return; } draw(); how.lost();
  const text = `The round trip is ${km} km long, and the petrol is enough for ${PETROL} km. Do not start again. Repair it: choose two of its roads, and we take them away. The part between them is then driven the other way round.`;
  if (near) { wrong('far'); tell($('say'), text, 'no', 'The way back is long'); squarePic($('game'), IMG + 'far.jpg', ...PIC.far); } else tell($('say'), text, 'no', 'Too long');
}
function pick(k) {
  if (state !== 'fix') return; clearFail(); const r = pairs(route, true), name = x => `${NAMES[r[x][0]]} to ${NAMES[r[x][1]]}`;
  if (sel === null || sel === k) { sel = sel === k ? null : k; draw(); tell($('say'), sel === null ? 'Choose two roads.' : `Take away ${name(k)}. And which other road?`); return; }
  const [i, j] = [Math.min(sel, k), Math.max(sel, k)]; sel = null;
  if (j - i === 1 || j - i === N - 1) { draw(); tell($('say'), 'These two roads meet at one place, so there is nothing between them to turn round. Choose two roads that are apart.'); return; }
  const old = len(route); route = [...route.slice(0, i + 1), ...route.slice(i + 1, j + 1).reverse(), ...route.slice(j + 1)]; turns++; const km = len(route);
  if (km <= PETROL) { win(); return; } draw();
  if (km > old) { how.lost(); wrong('round'); tell($('say'), `The trip had ${old} km, and now it has ${km} km. Choose the two new roads, and it is as before.`, 'no', 'Longer than before'); squarePic($('game'), IMG + 'round.jpg', ...PIC.round); }
  else tell($('say'), km === old ? `Still ${km} km. This change did not matter.` : `${old - km} km shorter. Now it is ${km} km. ${crossing(route) ? 'Somewhere, the route still crosses itself.' : 'Now the route does not cross itself anywhere, but it is still too long. Which road is long, and is there a way without it?'}`);
}
const side = (a, b, c) => Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]));
const crossing = r => { const e = pairs(r, true); return e.some(([a, b], i) => e.some(([c, d], j) => j > i && new Set([a, b, c, d]).size === 4 && side(P[a], P[b], P[c]) !== side(P[a], P[b], P[d]) && side(P[c], P[d], P[a]) !== side(P[c], P[d], P[b]))); };
function win() { state = 'won'; draw(); how.off(true); const km = len(route); if (!showing()) { S.km = Math.min(S.km || 999, km); save(); } tell($('say'), `${km} km. The petrol is enough, and nobody had to try 480 million orders. Uncle Siva starts the engine. Read on.`, 'yes', 'Good enough'); part2(); }
$('again').addEventListener('click', reset);
$('back').addEventListener('click', () => { clearFail(); route.pop(); draw(); tell($('say'), route.length > 1 ? `Back to ${NAMES[route[route.length - 1]]}.` : 'Start at the ice factory. Which hawker centre is first?'); });
$('askq').addEventListener('click', () => { clearFail(); wrong('all'); tell($('say'), 'Q says: "Twelve places can be put in 479,001,600 orders. I am at number 212. Please wait." The ice will not wait.', 'no', 'Still counting'); squarePic($('game'), IMG + 'all.jpg', ...PIC.all); });
const PIC = {
  far: ['The small lorry stands still, and its ice has melted into a big puddle. Uncle Siva holds a petrol can upside down, and one last drop falls out. Irfan pushes the lorry, and Devi looks at a very long map.', [['Irfan', 'It was always near!', '3%', '3%', '42%', '50%'], ['Devi', 'Until the end.', '61%', '3%', '35%', '55%']]],
  round: ['The small lorry drives around a satay stall. The satay seller waves with his fan, as if he knew them well. Irfan waves back, the older Irfan looks at the satay, and Devi holds a hand over one eye.', [['Satay man', 'You again!', '3%', '3%', '36%', '50%'], ['Devi', 'Please turn back.', '58%', '3%', '38%', '60%']]],
  all: ['Devi and Irfan sit on the ground in front of the lorry, between mountains of paper maps. Spider webs hang from Irfan. Uncle Siva sleeps at the wheel. A snail passes the lorry.', [['Irfan', 'Has Q finished?', '3%', '3%', '40%', '40%'], ['Devi', 'Map number 213.', '58%', '3%', '38%', '60%']]] };
$('hint').addEventListener('click', () => {
  tell($('say'), ['Uncle Siva: "Always the nearest one? I tried that when I was young. In the end, one place is left, and it is far away."', 'Uncle Siva: "If my route crosses itself, I take away the two roads that cross. Then it is always shorter."', 'Uncle Siva: "Do not go through the middle first. Drive around the map in a big circle, and pick up the places on the way."'][hints++ % 3]);
  if (hints > 2) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'We never knew the best route, and we did not need it.', begin: reset, end: reset,
  *steps() {
    const cut = (a, b, c, d) => { const r = pairs(route, true), at = (x, y) => r.findIndex(q => q.includes(x) && q.includes(y)); sel = null; pick(at(a, b)); pick(at(c, d)); return len(route); };
    yield 'First we make any route. Then we repair it, until it is short enough. Let us begin with the simplest plan: always the nearest place.';
    [1, 12, 6, 8, 11, 4, 5, 9, 10, 2, 7, 3].forEach(tap); clearFail(); yield 'It looked good for a long time. But two places were left out, and at the end we have to cross the whole map three times. 144 km.';
    cut(8, 11, 7, 3); yield 'We take away Fish soup to Wanton mee, and Mee siam to Rojak. The part between them turns round. That saves 16 km.';
    cut(7, 2, 3, 0); yield 'The two longest roads are Mee siam to Laksa, and Rojak to the factory. Without them, it is 113 km.';
    cut(7, 3, 11, 4); yield 'Next, Mee siam to Rojak, and Wanton mee to Popiah. Now we go past the Rojak on our way up. 106 km.';
    cut(6, 8, 7, 11); return 'And one more: Prata to Fish soup, and Mee siam to Wanton mee. 100 km, and that is enough. Four repairs, and not 480 million orders.';
  }
});

/* Game 2: the shortest net of roads that joins all the places */
let net, one, over;
const groups = roads => { const g = P.map((_, i) => i); roads.forEach(([a, b]) => { const x = g[a], y = g[b]; g.forEach((v, i) => { if (v === x) g[i] = y; }); }); return g; };
const cost = r => r.reduce((s, [a, b]) => s + D[a][b], 0);
const next = () => { const g = groups(net); let b = null; for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) if (g[i] !== g[j] && (!b || D[i][j] < D[b[0]][b[1]])) b = [i, j]; return b; };
function start2() { net = []; one = null; over = false; draw2(); }
function draw2() {
  const g = groups(net), parts = new Set(g).size;
  map($('netmap'), net.map(([a, b]) => [a, b, 'net']), i => (one === i ? 'pick' : net.some(r => r.includes(i)) ? 'in' : ''), over ? null : join, over ? null : undo);
  $('netkm').textContent = `${cost(net)} km of road. ${parts === 1 ? 'Everything is joined.' : `${parts} separate parts.`}`; $('again2').className = over ? 'go' : 'plain'; $('hint2').hidden = over;
}
function undo(k) { if (over) return; clearFail(); const [a, b] = net[k]; net.splice(k, 1); one = null; draw2(); tell($('say2'), `${NAMES[a]} to ${NAMES[b]} is gone.`); }
function join(i) {
  if (over) return; clearFail(); if (one === null || one === i) { one = one === i ? null : i; draw2(); tell($('say2'), one === null ? 'Tap two places to build a road between them.' : `From ${NAMES[i]} to which place?`); return; }
  const a = one, k = net.findIndex(r => r.includes(a) && r.includes(i)); one = null; if (k > -1) { undo(k); return; }
  const g = groups(net); if (g[a] === g[i]) { draw2(); tell($('say2'), `You can already get from ${NAMES[a]} to ${NAMES[i]}. This road would only close a ring. If you want it, first remove a longer road of that ring.`); return; }
  net.push([a, i]); check2(`${NAMES[a]} to ${NAMES[i]}, ${D[a][i]} km.`);
}
function check2(text) {
  if (net.length < N - 1) { draw2(); tell($('say2'), text); return; }
  if (cost(net) === NET) { over = true; draw2(); tell($('say2'), `All thirteen places are joined with ${NET} km, and nobody can do it with less.`, 'yes', 'The shortest net'); ask(); return; }
  draw2(); tell($('say2'), `Everything is joined, but with ${cost(net)} km. It can be done with less. Tap a road to remove it, and then join the two parts in a shorter way.`, 'no', 'Not the shortest net');
}
$('again2').addEventListener('click', () => { clearFail(); start2(); tell($('say2'), 'Tap two places to build a road between them.'); });
let h2 = 0; $('hint2').addEventListener('click', () => {
  const b = next(), k = h2++ % 3;
  tell($('say2'), !b ? 'Devi: "Each road splits the net into two parts when we take it away. Is there a shorter road that joins the same two parts?"' : k === 0 ? 'Devi: "We are not driving now. The net may look like a tree, and it does not have to come back."' : k === 1 ? 'Devi: "Short roads first. A road is useless if both ends are already joined."' : `Devi: "The shortest useful road now is ${NAMES[b[0]]} to ${NAMES[b[1]]}, with ${D[b[0]][b[1]]} km."`);
});
function ask() {
  const km = S.km && S.km <= PETROL ? S.km : PETROL; $('ask2').hidden = false;
  $('askline').textContent = `The round trip has ${km} km. The shortest net has ${NET} km. What can you tell the boss?`;
  quiz($('netq'), [
    [`The shortest round trip has exactly ${NET} km, so ours is too long.`, 'The net joins everything, but it is not a round trip. Uncle Siva would have to turn around at every end.'],
    [`No round trip can be shorter than ${NET} km, so ours is at most ${km - NET} km too long.`, `Take one road out of any round trip, and all the places are still joined. So every round trip is longer than the shortest net. ${km === BEST ? `Q has just finished: the best one is ${BEST} km. You found it, but only Q can prove it.` : `Q has just finished: the best one is ${BEST} km. We were only ${km - BEST} km away.`}`, 1],
    [`There must be a round trip between ${NET} km and ${km - 1} km, and we should look for it.`, 'Perhaps there is one, and perhaps there is not. The net only tells us where we can stop looking.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
}
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* How long it takes to try every order, one million in each second */
quiz($('guess'), [
  ['About 13 minutes, because there is one more hawker centre.', 'One more place does not add one more minute. It can stand in 13 different positions in each of the old orders.'],
  ['About 16 minutes, because every road can be driven in two directions.', 'Both directions are already counted. In how many positions of each old order can the new place stand?'],
  ['About 1 hour and 44 minutes, because the new place fits into 13 positions.', 'So 8 minutes become 13 times as much. The next place makes it 14 times as much again.', 1]], () => { $('grows').hidden = false; grow(); });
function time(s) { const y = s / 31557600; if (s < 1) return 'less than a second'; if (s < 90) return `${num(Math.round(s))} seconds`; if (s < 5400) return `${Math.round(s / 60)} minutes`; if (s < 36000) { const h = Math.floor(s / 3600); return `${h} ${h === 1 ? 'hour' : 'hours'} and ${Math.round(s / 60) % 60} minutes`; } if (s < 172800) return `${Math.round(s / 3600)} hours`; if (y < 2) return `${Math.round(s / 86400)} days`; return y < 1e9 ? `${num(+y.toPrecision(2))} years` : `${num(+(y / 1e9).toPrecision(2))} billion years`; }
function grow() {
  const n = +$('many').value; let f = 1; for (let i = 2; i <= n; i++) f *= i; const t = f / 1e6;
  $('mv').textContent = n; $('ways').replaceChildren(...[['Try every order', time(t), 'bad'], ['Always the nearest one, and then one round of repairs', time(n * n * n / 1e6), '']].map(([a, b, c]) => { const d = el('p', null, c); d.append(el('span', a), el('strong', b)); return d; }));
  $('growsay').textContent = n < 9 ? 'So few? Just try them all, and you have the best one.' : n < 13 ? 'You can still wait for the best one.' : t < 31557600 ? 'Lunch is over.' : t / 31557600 < 1.38e10 ? 'The noodles are cold by then.' : 'That is longer than the universe has existed.';
}
$('many').addEventListener('input', grow);

sorter($('sort'), ['Good Enough', 'Something else'], [
  ['A van must bring 80 parcels to 80 homes, and the driver wants to be home for dinner.', 1, 'There are far too many orders to try. A route that is a little too long still brings every parcel home.', 'How many orders are there for 80 homes? Must it be the very best one?'],
  ['You want the quickest way from your home to one hawker centre.', 0, 'For one start and one goal, Cheapest Way finds the best answer quickly, even on a big map.', 'You have only one goal here. Do you know a power that finds the best way for that?'],
  ['A school makes the timetable for 60 classes, 90 teachers and 50 rooms.', 1, 'Nobody can try them all. Start with one that works, and then repair the worst parts.', 'Is there a quick way to the perfect timetable?'],
  ['Four friends want to know in which order they should visit three shops.', 0, 'There are only 6 orders. Try them all, and you have the best one.', 'How many orders are there for three shops?'],
  ['Pack 200 boxes of many sizes into as few lorries as possible.', 1, 'Put the big boxes in first, and fill the gaps with the small ones. This is quick, and it is close to the best.', 'In how many ways can 200 boxes be packed?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
$('boxgo').addEventListener('click', () => {
  const v = $('boxn').value; if (v === '') { tell($('boxsay'), 'Type a number first.'); return; }
  if (+v === 4) { tell($('boxsay'), 'For example 7 + 3, 6 + 4, 6 + 2 + 2 and 5 + 5. And you can prove that it is the best: all the ice weighs 40 kg, so three boxes can never hold it. That is the same idea as the net.', 'yes'); unlock(1); return; }
  tell($('boxsay'), +v < 4 ? 'Add up all the ice. How much can this number of boxes hold?' : +v === 6 ? 'That is what happens if you pack them in the order of the list. Try the heavy ones first.' : 'It works with fewer. Can you find pairs that make exactly 10 kg?', 'no');
});
$('code2').append(window.PYEDIT.editor({
  code: `def length(route, km):
    # km[a][b] is the distance from place a to place b.
    # The trip goes back from the last place to the first one.
    total = 0
    for i in range(len(route) - 1):
        total = total + km[route[i]][route[____]]
    return total + km[route[____]][route[0]]

def repair(route, km):
    # Turn a part of the route round, as long as this makes the trip shorter.
    again = True
    while again:
        again = False
        for i in range(1, len(route) - 1):
            for j in range(i + 1, len(route)):
                part = route[i:j + 1]
                new = route[:i] + part[::-1] + route[____:]
                if length(new, km) < ____:
                    route = new
                    again = True
    return route

km = [[0, 4, 9, 5, 8], [4, 0, 6, 7, 9], [9, 6, 0, 8, 5], [5, 7, 8, 0, 4], [8, 9, 5, 4, 0]]
print(length([0, 2, 1, 4, 3], km))
print(repair([0, 2, 1, 4, 3], km))`,
  check: `_k = [[0, 4, 9, 5, 8], [4, 0, 6, 7, 9], [9, 6, 0, 8, 5], [5, 7, 8, 0, 4], [8, 9, 5, 4, 0]]
def _len(_r, _m):
    return sum(_m[_r[_i - 1]][_r[_i]] for _i in range(len(_r)))
for _r in [[0, 1, 2, 3, 4], [0, 2, 1, 4, 3], [0, 3], [0, 4, 1]]:
    _g = length(list(_r), _k)
    assert _g == _len(_r, _k), "length: the trip " + str(_r) + " has " + str(_len(_r, _k)) + " km with the way back, but your command gives " + str(_g) + "."
_p = [(0, 0), (9, 1), (3, 7), (8, 8), (1, 5), (6, 2), (5, 9), (2, 3)]
_m = [[abs(_a[0] - _b[0]) + abs(_a[1] - _b[1]) for _b in _p] for _a in _p]
for _r, _t in [([0, 2, 1, 4, 3], _k), ([0, 1, 2, 3, 4], _k), ([0, 1, 2, 3, 4, 5, 6, 7], _m), ([0, 6, 5, 4, 3, 2, 1, 7], _m)]:
    _g = repair(list(_r), _t)
    assert sorted(_g) == sorted(_r), "repair: after the repair, every place must still be in the route once, but your command gives " + str(_g) + "."
    assert _g[0] == _r[0], "repair: the trip should still start at place " + str(_r[0]) + "."
    for _i in range(1, len(_g) - 1):
        for _j in range(_i + 1, len(_g)):
            assert _len(_g[:_i] + _g[_i:_j + 1][::-1] + _g[_j + 1:], _t) >= _len(_g, _t), "repair: " + str(_g) + " can still be made shorter with one more turn."`,
  hints: ['One road goes from route[i] to the place after it. The last road goes from the last place to the first one. In Python, the last place in a list is number -1.', 'part begins at i and ends at j. So the rest of the route begins one place after j.', 'A change is only good if the new trip is shorter than the trip that we have now. length can measure both.'],
  way: ['____', 'i + 1', '-1', 'j + 1', 'length(route, km)'], win: 'This program does not find the best trip every time. It stops when no single turn makes the trip shorter. For 100 places, that takes seconds, and the result is usually only a few percent too long.' }, S.code2, v => { S.code2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['Because every trip to twelve places is at most twice as long as the shortest one.', 'It is not. A trip that jumps from one end of the map to the other each time can be many times as long.'],
  ['Because each road of the net is at most half as long as a road of the shortest trip.', 'Single roads tell you nothing here. Compare the whole net with the whole trip.'],
  ['Because he visits each place twice, so there are twice as many places in his trip.', 'He leaves out the places that he has already visited. And the number of places does not tell you how long the roads are.'],
  ['Because the net is shorter than any trip, he uses its roads twice, and going straight is never longer.', 'So the trip is at most 2 × the net, and the net is shorter than the best trip. This is a promise for every map with straight roads, also for one that you have never seen.', 1]], () => unlock(3));
$('tripgo').addEventListener('click', () => {
  const v = $('trip').value; if (v === '') { tell($('tripsay'), 'Type a number first.'); return; }
  if (+v === 31) { tell($('tripsay'), 'Factory, B, D, A, C, factory: 7 + 5 + 6 + 7 + 6 = 31. With 12 places, a program can do better than trying all orders: for each group of places and each last place, it writes down only the shortest way. That is 24,576 notes and not 479,001,600 orders. But each new place still makes the work more than twice as much.', 'yes'); unlock(4); return; }
  tell($('tripsay'), +v === 40 ? 'That is the trip that always goes to the nearest place. It pays for it at the end.' : +v < 31 ? 'There is no trip that short. Did you count the way back to the factory?' : 'That trip exists, or almost, but there is a shorter one. Which roads are so long that you should leave them out?', 'no');
});
quiz($('sureq'), [
  ['Three stops, wherever they are', 'With three stops, there is only one round trip. You can only drive it in two directions. So Q is right here.'],
  ['Ten stops that all lie on one big circle', 'Here, only one round trip does not cross itself: the one around the circle. It is the shortest one, so Q is right.'],
  ['Four stops in the corners of a square, and one inside, close to the left side', 'You can visit the fifth stop between any two neighbours, and nothing crosses. But it is only short if it comes between the two on the left.', 1]]);

/* The map maker: up to 40 stops, a first route, and repairs that you can watch */
const c = $('own'), g = c.getContext('2d'); let pts = [], trip = [], busy = 0, fixes = 0;
const far = (a, b) => Math.hypot(pts[a][0] - pts[b][0], pts[a][1] - pts[b][1]), total = () => trip.reduce((s, x, i) => s + far(x, trip[(i + 1) % trip.length]), 0) / 18;
function paint(text) {
  g.fillStyle = '#0f6157'; g.fillRect(0, 0, 900, 420); g.lineWidth = 7; g.strokeStyle = '#ffc52e'; g.lineJoin = 'round'; if (trip.length > 1) { g.beginPath(); trip.forEach((k, i) => (i ? g.lineTo(...pts[k]) : g.moveTo(...pts[k]))); g.closePath(); g.stroke(); }
  pts.forEach((p, i) => { g.beginPath(); g.arc(p[0], p[1], 12, 0, 7); g.fillStyle = i ? '#fff' : '#e8344a'; g.fill(); g.lineWidth = 4; g.strokeStyle = '#17181c'; g.stroke(); });
  $('ownsay').textContent = text || (trip.length > 2 ? `${pts.length} stops, ${num(Math.round(total()))} km${fixes ? ` after ${fixes} ${fixes === 1 ? 'repair' : 'repairs'}` : ''}.` : 'Tap the map to add stops.');
}
const halt = () => { clearTimeout(busy); busy = 0; }, add = (x, y) => { if (pts.length < 40) { pts.push([Math.max(16, Math.min(884, x)), Math.max(16, Math.min(404, y))]); trip.push(pts.length - 1); } };
c.addEventListener('click', e => { halt(); const r = c.getBoundingClientRect(); add((e.clientX - r.left) / r.width * 900, (e.clientY - r.top) / r.height * 420); fixes = 0; paint(pts.length === 40 ? '40 stops are enough. Now repair the route.' : ''); });
$('more').addEventListener('click', () => { halt(); fixes = 0; for (let i = 0; i < 10; i++) add(30 + Math.random() * 840, 30 + Math.random() * 360); paint(); });
$('clear').addEventListener('click', () => { halt(); pts = []; trip = []; fixes = 0; paint(); });
$('nearest').addEventListener('click', () => { halt(); if (pts.length < 3) { paint('Add three stops or more.'); return; } trip = [0]; while (trip.length < pts.length) { const a = trip[trip.length - 1]; trip.push(pts.map((_, i) => i).filter(i => !trip.includes(i)).sort((x, y) => far(a, x) - far(a, y))[0]); } fixes = 0; paint(); });
$('uncross').addEventListener('click', () => {
  halt(); if (pts.length < 4) { paint('Add four stops or more.'); return; }
  const go = () => { let b = 1e-6, B = null; const n = trip.length; for (let i = 1; i < n; i++) for (let j = i + 1; j < n; j++) { const a = trip[i - 1], z = trip[(j + 1) % n], w = far(a, trip[i]) + far(trip[j], z) - far(a, trip[j]) - far(trip[i], z); if (w > b) { b = w; B = [i, j]; } } if (!B) { paint(`${n} stops, ${num(Math.round(total()))} km after ${fixes} ${fixes === 1 ? 'repair' : 'repairs'}. No single repair helps any more.`); return; } trip = [...trip.slice(0, B[0]), ...trip.slice(B[0], B[1] + 1).reverse(), ...trip.slice(B[1] + 1)]; fixes++; paint(); busy = setTimeout(go, 260); }; go();
});
for (let i = 0; i < 15; i++) add(30 + Math.random() * 840, 30 + Math.random() * 360); paint();

lockHints([
  ['Add up all the ice first. How many boxes do you need at least?', 'Begin with the heaviest piece. Which piece makes exactly 10 kg with it?', '7 and 3 fill one box, and 6 and 4 fill another one. Now 6, 5, 5, 2 and 2 are left.'],
  [],
  ['He drives along each road of the net there and back. How long is that, compared with the net?', 'From the second game, you know which is longer: the shortest net or the shortest round trip.'],
  ['The road between the factory and A has 13 km, and it is the longest one. Can you do without it?', 'If A is not next to the factory, then A lies between two of B, C and D. Try the short roads of A: 7 to C and 6 to D.']]);
start2(); tell($('say2'), 'Tap two places to build a road between them.'); reset(); if (S.half) part2(1); if (S.solved) reveal();
})();
