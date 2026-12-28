/* Wrong DSA, Season 2, episode 7: union-find and Kruskal's algorithm. The reader joins groups by letting one captain follow another, pays for every step
   from a person to the captain, and then connects eight classes with the fewest signatures */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints, lines } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s2-7'), IMG = '../img/s2-7-';
const wrong = window.KIT.wall([
  ['queue', IMG + 'queue.jpg', 'He follows her, she follows him, he follows them. The captain is in Johor.', 'Run out of tickets with a very long line.'],
  ['ring', IMG + 'ring.jpg', 'One message, sent once, received nine hundred times.', 'Pay for a link between classes that are already together.'],
  ['alone', IMG + 'alone.jpg', 'Everybody is invited. Except one class.', 'Forget a class.']], S, save);
const NS = 'http://www.w3.org/2000/svg', mk = (t, o, s) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (s !== undefined) e.textContent = s; return e; };
const press = (g, f, name) => { g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', name); g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); };

/* Part 1: joins and questions. A question always asks for the two people who are farthest from their captains */
const WHO = ['Aisha', 'Ben', 'Chloe', 'Dan', 'Eka', 'Farid', 'Grace', 'Hafiz', 'Ivy', 'Jun', 'Kavya', 'Leo'], EV = [[0, 1], [2, 3], 0, [4, 0], [2, 5], 0, [6, 1], [0, 7], 0, [8, 3], [0, 2], 0, [0, 9], [10, 3], 0, [11, 1], 0], TICKETS = 20;
let f, size, at, used, state, Q, asked = 0, seen;
const cap = p => { while (f[p] !== p) p = f[p]; return p; }, depth = p => { let n = 0; while (f[p] !== p) { p = f[p]; n++; } return n; }, people = n => `${n} ${n === 1 ? 'person' : 'people'}`;
function reset() { clearFail(); how.off(false); f = WHO.map((_, i) => i); size = WHO.map(() => 1); seen = WHO.map(() => 0); at = 0; used = 0; state = 'play'; $('log').replaceChildren(); begin(); tell($('say'), 'At first, everybody is alone, and everybody is a captain.'); }
function begin() {
  if (at === EV.length) { state = 'won'; draw(); how.off(true); tell($('say'), `One group of 12, and ${num(used)} steps for six questions. ${used === 18 ? 'The smaller group followed the bigger one every time, so nobody was ever far from the captain.' : 'If the smaller group follows the bigger one every time, 18 steps are enough.'} Read on.`, 'yes', 'One class again'); part2(); return; }
  if (!EV[at]) { const l = WHO.map((_, i) => i).sort((a, b) => depth(b) - depth(a) || seen[a] - seen[b] || a - b); Q = { two: [l[0], l[1]], k: 0, caps: [], n: 0 }; seen[l[0]]++; seen[l[1]]++; } else Q = null; draw();
}
function draw() {
  const e = state === 'play' && EV[at];
  $('people').replaceChildren(...WHO.map((n, i) => { const own = f[i] === i, b = el(Q && state === 'play' ? 'button' : 'div', null, `${own ? 'cap' : ''} ${Q && Q.two[Q.k] === i && state === 'play' ? 'at' : ''} ${e && e.some(x => cap(x) === i) ? 'two' : ''}`); b.append(el('b', n), el('span', own ? (size[i] === 1 ? 'alone' : `captain of ${size[i]}`) : `follows ${WHO[f[i]]}`)); if (Q && state === 'play') b.addEventListener('click', () => answer(i)); return b; }));
  $('pick').replaceChildren(); if (e) { const [a, b] = e.map(cap); $('ask').textContent = `${size[a] === 1 ? `${WHO[a]} joins` : `The group of ${WHO[a]} (${people(size[a])}) joins`} ${size[b] === 1 ? WHO[b] : `the group of ${WHO[b]} (${people(size[b])})`}. Who follows whom?`; $('pick').append(...[[a, b], [b, a]].map(([x, y]) => { const t = el('button', `${WHO[x]} follows ${WHO[y]}`, 'go'); t.addEventListener('click', () => join(x, y)); return t; })); }
  else $('ask').textContent = Q && state === 'play' ? `Are ${WHO[Q.two[0]]} and ${WHO[Q.two[1]]} in the same group? Follow the names, and tap the captain of ${WHO[Q.two[Q.k]]}.` : '';
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(Math.max(0, TICKETS - used))} of ${TICKETS} tickets left.`;
  $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function join(x, y) { clearFail(); f[x] = y; size[y] += size[x]; at++; const t = `${WHO[x]} follows ${WHO[y]} now. ${people(size[y])} are in this group.`; begin(); if (state === 'play') tell($('say'), t); }
function answer(i) {
  const p = Q.two[Q.k]; if (f[i] !== i) { tell($('say'), `${WHO[i]} follows ${WHO[f[i]]}, so ${WHO[i]} is not a captain. Go on from there.`); return; }
  if (cap(p) !== i) { tell($('say'), `${WHO[p]} follows ${WHO[f[p]]}. That does not lead to ${WHO[i]}.`, 'no'); return; }
  const d = depth(p); used += d; Q.n += d; Q.caps.push(i); if (used > TICKETS) { lose(); return; } const s = `${WHO[p]} to ${WHO[i]}: ${d} ${d === 1 ? 'step' : 'steps'}.`;
  if (!Q.k) { Q.k = 1; draw(); tell($('say'), s); return; }
  const same = Q.caps[0] === Q.caps[1]; $('log').append(el('li', `${WHO[Q.two[0]]} and ${WHO[Q.two[1]]}: ${same ? 'yes' : 'no'}, ${Q.n} ${Q.n === 1 ? 'step' : 'steps'}`)); at++; begin(); if (state === 'play') tell($('say'), `${s} ${same ? 'It is the same captain, so they are in the same group.' : 'These are two captains, so they are in different groups.'}`);
}
function lose() {
  state = 'lost'; draw(); wrong('queue'); how.lost(); tell($('say'), 'The tickets are gone. Some people are very far away from their captain. When two groups join, everybody who gets a new captain is one step farther away. For which group is that better?', 'no', 'Out of tickets');
  squarePic($('game'), IMG + 'queue.jpg', 'A line of pupils goes out of the school gate, over a hill and to the horizon. Each one points at the back of the next one. Devi holds her sore foot, and Irfan looks through a telescope.', [['Devi', 'Are YOU the captain?', '4%', '4%', '42%', '30%'], ['Pupil', 'No. Ask the one in front.', '50%', '4%', '46%', '70%']]);
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => { tell($('say'), ['Irfan: "Joining is free, but it decides how long the way will be later."', 'Irfan: "If a captain gets a new captain, all the people in that group are one step farther away. The others do not notice anything."', 'Irfan: "So let the group with fewer people do the following. It does not matter who shouts."'][asked++ % 3]); if (asked > 3) how.ready(); });
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'One group, 18 steps.', begin: reset, end: reset,
  *steps() {
    const go = () => { while (at < EV.length && EV[at]) { const [a, b] = EV[at].map(cap); if (size[a] > size[b]) join(b, a); else join(a, b); } }, ask = () => { const p = Q.two; answer(cap(p[0])); if (Q && state === 'play') answer(cap(p[1])); };
    yield 'At each join, one captain loses the job. We let the captain with fewer people follow the other one. If both have the same number, it does not matter.';
    go(); yield 'Two joins are done. Now comes a question. We follow the names from the first person to the captain, and then from the second one.';
    ask(); yield 'The two captains are not the same, so these two people are in different groups. Nobody had to read a list of members.';
    go(); ask(); yield 'A single person joined a bigger group. If the single one had become the captain, the whole group would now be one step farther away.';
    go(); ask(); go(); yield 'Two big groups have become one. Only now does somebody have two steps to the captain.';
    ask(); go(); ask(); yield 'More people came in, but the way did not get longer.';
    go(); ask(); return 'A way gets one step longer only when the group at least doubles. So it cannot happen often.';
  }
});

/* Part 2: eight classes */
const CLASS = [['1A', 70, 70], ['1B', 60, 230], ['1C', 215, 145], ['2A', 270, 45], ['2B', 250, 315], ['3A', 440, 60], ['3B', 420, 215], ['4A', 575, 290]], LINK = [[0, 1, 2], [1, 2, 3], [0, 2, 4], [0, 3, 6], [2, 3, 5], [1, 4, 8], [2, 4, 7], [3, 5, 3], [3, 6, 6], [5, 6, 4], [4, 6, 9], [4, 7, 5], [6, 7, 2], [5, 7, 10]];
let on = new Set(S.links || []), h2 = 0;
const groups = l => { const p = CLASS.map((_, i) => i), c = x => { while (p[x] !== x) x = p[x]; return x; }; let extra = -1; l.forEach(k => { const a = c(LINK[k][0]), b = c(LINK[k][1]); if (a === b) extra = k; else p[a] = b; }); return { c, n: CLASS.filter((_, i) => c(i) === i).length, extra }; }, total = l => l.reduce((s, k) => s + LINK[k][2], 0);
const BEST = (() => { const l = []; LINK.map((e, k) => k).sort((a, b) => LINK[a][2] - LINK[b][2]).forEach(k => { if (groups([...l, k]).extra < 0) l.push(k); }); return total(l); })(), TINT = ['#cf2233', '#1f6feb', '#e08600', '#12805c', '#8a3ffc', '#0b7285', '#a61e4d', '#5c4400'];
function net(focus) {
  const l = [...on], g = groups(l), out = LINK.map(([a, b, w], k) => { const [, x, y] = CLASS[a], [, u, v] = CLASS[b], e = mk('g', { class: `edge ${on.has(k) ? 'on' : ''}` }), mx = (x + u) / 2, my = (y + v) / 2; e.append(mk('line', { x1: x, y1: y, x2: u, y2: v, class: 'hit' }), mk('line', { x1: x, y1: y, x2: u, y2: v }), mk('rect', { x: mx - 17, y: my - 16, width: 34, height: 32, rx: 8 }), mk('text', { x: mx, y: my + 7 }, w)); if (!S.net) { press(e, () => { if (!on.delete(k)) on.add(k); S.links = [...on]; save(); clearFail(); net(k); }, `Link from ${CLASS[a][0]} to ${CLASS[b][0]}, ${w} signatures`); e.setAttribute('aria-pressed', on.has(k)); } return e; });
  CLASS.forEach(([n, x, y], i) => { const e = mk('g', { class: 'node' }); e.append(mk('circle', { cx: x, cy: y, r: 27, style: `fill:${l.length ? TINT[g.c(i)] : '#fff'}` }), mk('text', { x, y: y + 7, style: `fill:${l.length ? '#fff' : '#17181c'}` }, n)); out.push(e); });
  $('net').replaceChildren(...out); if (focus !== undefined) $('net').children[focus].focus({ preventScroll: true });
  $('sum').textContent = `${l.length} ${l.length === 1 ? 'link' : 'links'}, ${total(l)} signatures. ${g.n === 1 ? 'All classes are together.' : `${g.n} separate groups.`}`; $('check').disabled = $('clear').disabled = !!S.net; $('hint2').hidden = !!S.net;
}
$('clear').addEventListener('click', () => { on.clear(); S.links = []; save(); clearFail(); net(); tell($('say2'), ''); });
$('check').addEventListener('click', () => {
  clearFail(); const l = [...on], g = groups(l), t = total(l);
  if (g.n > 1) { const lone = CLASS.find((_, i) => CLASS.every((__, j) => j === i || g.c(j) !== g.c(i))); wrong('alone'); tell($('say2'), `There are still ${g.n} separate groups. ${lone ? `Class ${lone[0]} gets no messages at all.` : 'Classes with different colours cannot reach each other.'}`, 'no', 'Not connected'); squarePic($('game2'), IMG + 'alone.jpg', 'A noisy party with balloons and cake in a classroom. Outside in the corridor, some sad pupils look in through the window and hold dark, silent phones. Kopi wears a party hat, and Devi has just seen the pupils outside.', [['Class outside', 'Did anybody get a message?', '4%', '4%', '46%', '35%'], ['Devi', 'Oh no.', '57%', '4%', '24%', '40%']]); return; }
  if (g.extra >= 0) { const [a, b, w] = LINK[g.extra]; wrong('ring'); tell($('say2'), `All classes are together, for ${t} signatures. But the link between ${CLASS[a][0]} and ${CLASS[b][0]} is not needed, because these two can already reach each other. That is ${w} ${w === 1 ? 'signature' : 'signatures'} for nothing.`, 'no', 'One link too many'); squarePic($('game2'), IMG + 'ring.jpg', 'The principal and two teachers stand in a triangle and pass papers round and round, faster and faster. Piles of paper stand between them. Mr Goh happily counts, and Xin Yi holds her head and shouts.', [['Teachers', 'Have you seen this? Have you seen this?', '4%', '3%', '54%', '35%'], ['Xin Yi', 'YES!', '62%', '4%', '22%', '40%']]); return; }
  if (t > BEST) { tell($('say2'), `All classes are together, for ${t} signatures. It can be done with fewer. Is there a line that you have not used, and that is cheaper than one of yours?`, 'no', 'Too many signatures'); return; }
  S.net = 1; save(); net(); tell($('say2'), `${t} signatures for 7 links. It cannot be done with fewer. Mr Goh looks for a mistake and does not find one.`, 'yes', 'Signed'); $('ask2').hidden = false;
});
$('hint2').addEventListener('click', () => tell($('say2'), ['Devi: "Eight classes need only seven links. The eighth one would always make a circle."', 'Devi: "Begin with the cheapest line on the whole map. Then take the next one."', 'Devi: "Skip a line if both ends already have the same colour. Go on until there is only one colour."'][h2++ % 3]));
quiz($('planq'), [
  ['Start at one class, and always go on to the nearest class that has no link yet, from the place where you are now.', 'This makes one long path. At the end, you may have to use a very expensive link, only because you are standing in the wrong place.'],
  ['Sort the links from cheap to expensive. Take a link if the two classes have different captains, and skip it if not.', 'For each link, you only need two captains, and that is quick. So sorting takes most of the time.', 1],
  ['Try all the ways to choose links, and keep the cheapest one that connects everything.', 'For 14 possible links, that is 16,384 ways. For 5,000 links, no computer in the world can finish.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { chat: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* The short cut: a long line of followers gets flat when somebody asks */
let up; const X = i => 40 + i * 62;
function follow(say, way = []) {
  const out = []; up.forEach((u, i) => { if (u === i) return; const x = X(i), v = X(u), h = 150 - Math.min(110, 26 + (i - u) * 13); out.push(mk('path', { d: `M${x} 130Q${(x + v) / 2} ${h - 24} ${v + 5} 128M${v + 3} 113L${v + 5} 128L${v + 19} 122`, class: way.includes(i) ? 'new' : '' })); });
  up.forEach((u, i) => { const g = mk('g', { class: u === i ? 'cap' : '' }); g.append(mk('circle', { cx: X(i), cy: 156, r: 23 }), mk('text', { x: X(i), y: 163 }, i + 1)); press(g, () => { const w = []; let p = i; while (up[p] !== p) { w.push(p); p = up[p]; } const gain = w.filter(q => up[q] !== p).length; w.forEach(q => { up[q] = p; }); follow(w.length ? `Person ${i + 1} needed ${w.length} ${w.length === 1 ? 'step' : 'steps'} to the captain. ${gain ? `${gain} ${gain === 1 ? 'person follows' : 'people follow'} the captain directly now.` : ''}` : 'Person 1 is the captain.', w); $('line').querySelectorAll('g')[i].focus({ preventScroll: true }); }, `Person ${i + 1}, follows ${u === i ? 'nobody' : u + 1}`); out.push(g); });
  $('line').replaceChildren(...out); $('linesay').textContent = say;
}
const long = () => { up = Array.from({ length: 10 }, (_, i) => Math.max(0, i - 1)); follow('Tap person 10, and then tap person 10 again.'); }; $('lineagain').addEventListener('click', long); long();
function ways() { const r = +$('many').value, n = 2 ** r, W = [['Any captain may follow the other. The longest way can have', n - 1], ['The smaller group always follows. The longest way has at most', r]]; $('fv').textContent = num(n); $('ways').replaceChildren(...W.map(([t, v], i) => { const d = el('div', null, i ? 'tree' : ''), b = el('i'); b.style.width = `${Math.max(.5, v / (n - 1 || 1) * 100)}%`; d.append(el('span', t), b, el('b', num(v))); return d; })); $('ways').setAttribute('aria-label', W.map(([t, v]) => `${t} ${num(v)} steps.`).join(' ')); }
$('many').addEventListener('input', ways); ways();

window.KIT.sorter($('sort'), ['Same Group?', 'Something else'], [
  ['A shop has a million accounts. Two accounts with the same phone number or the same address belong to one person. How many persons are there?', 1, 'Each shared number joins two groups. At the end, you count the captains.', 'What happens when account 1 shares a number with account 2, and account 2 shares an address with account 3?'],
  ['What is the smallest number of stops between two stations?', 0, 'The captain only says that you can get there, not how far it is. This is Explore.', 'Does a captain know anything about the way between two people?'],
  ['Connect 40 villages with as few kilometres of cable as possible.', 1, 'Take the shortest cables first, and skip those between villages that are already together.', 'Which cable would you lay first? And when would a cable be a waste?'],
  ['New friendships are made every minute. At any moment, tell how many separate circles of friends there are.', 1, 'Begin with one circle for each person. Each friendship between two different circles makes one circle fewer.', 'What changes when two people from different circles become friends?'],
  ['In a group chat, people join, leave and split up into smaller groups all day. Keep track of the groups.', 0, 'Captains are good only as long as groups grow together. When a member leaves, all the people who followed that member are lost.', 'What happens to the others when somebody in the middle of the line leaves?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save), FO = [3, 3, 3, 1, 4, 6, 6, 9, 9, 8], TQ = [['How many groups are there?', 3, 'Count the captains. A captain follows themselves.'], ['How many steps is it from person 5 to the captain?', 3, 'Person 5 follows person 4. And whom does person 4 follow?'], ['How many joins are needed until everybody is in one group?', 2, 'Each join makes one group fewer.']];
$('tab').append(...[['Person', FO.map((_, i) => i + 1)], ['follows', FO]].map(([h, l]) => { const r = el('tr'); r.append(el('th', h), ...l.map(v => el('td', String(v)))); return r; }));
$('tabq').append(...TQ.map(([t], i) => { const l = el('label', t), n = el('input'); n.type = 'number'; n.id = 'tq' + i; n.inputMode = 'numeric'; l.append(n); return l; }));
$('tabgo').addEventListener('click', () => {
  for (let i = 0; i < 3; i++) { const v = $('tq' + i).value; if (v === '') { tell($('tabsay'), `"${TQ[i][0]}" still needs an answer.`); return; } if (+v !== TQ[i][1]) { tell($('tabsay'), `"${TQ[i][0]}" It is not ${v}. ${TQ[i][2]}`, 'no'); return; } }
  tell($('tabsay'), 'The captains are 3, 6 and 9. The whole class fits into one simple list with one name for each person. Nobody has to store any list of members.', 'yes'); unlock(1);
});
/* Lock 2: the body of join, in the right order */
const LINE = ['    a = captain(a)', '    b = captain(b)', '    if a == b:\n        return', '    if size[a] > size[b]:\n        a, b = b, a', '    follows[a] = b', '    size[b] += size[a]'], order = lines($('lines'), LINE, [4, 2, 0, 5, 3, 1]), CASE = [['AB', 'CD', 'BD', 'EF', 'FA'], ['AB', 'BC', 'AC', 'CA'], ['AB', 'AC', 'AD', 'AE', 'AF', 'AG']];
function py(ord, joins) {
  const fo = {}, sz = {}; [...new Set(joins.join(''))].forEach(p => { fo[p] = p; sz[p] = 1; });
  const cp = p => { let n = 0; while (fo[p] !== p) { p = fo[p]; if (++n > 99) throw 0; } return [p, n]; };
  try {
    joins.forEach(([a, b]) => { for (const k of ord) { if (k === 0) a = cp(a)[0]; else if (k === 1) b = cp(b)[0]; else if (k === 2) { if (a === b) return; } else if (k === 3) { if (sz[a] > sz[b]) [a, b] = [b, a]; } else if (k === 4) fo[a] = b; else sz[b] += sz[a]; } });
    const g = {}; let deep = 0; Object.keys(fo).forEach(p => { const [c, n] = cp(p); (g[c] = g[c] || []).push(p); deep = Math.max(deep, n); });
    return { g: Object.values(g).map(x => x.sort().join('')).sort().join(' '), size: Object.entries(g).map(([c, x]) => [x.length, sz[c]]).find(([x, y]) => x !== y), deep };
  } catch (e) { return null; }
}
$('run').addEventListener('click', () => {
  const o = order();
  for (let k = 0; k < 3; k++) {
    const r = py(o, CASE[k]), w = py([0, 1, 2, 3, 4, 5], CASE[k]), head = `Class ${k + 1} joins ${CASE[k].map(([a, b]) => `${a} and ${b}`).join(', ')}.`; let t = '';
    if (!r) t = 'Two people follow each other in a circle, so captain() never stops.'; else if (r.g !== w.g) t = `The groups at the end are ${r.g.split(' ').join(' and ')}. They should be ${w.g.split(' ').join(' and ')}.`; else if (r.size) t = `A captain has ${r.size[0]} people, but size says ${r.size[1]}.`; else if (r.deep > w.deep) t = `The groups are right, but the longest way to a captain has ${r.deep} steps. It should have ${w.deep}.`;
    if (t) { tell($('runsay'), `${head} ${t}`, 'no', 'Wrong answer'); return; }
  }
  tell($('runsay'), 'All three classes are right. The function never looks at the whole group, only at the two captains. This version does not have the short cut. When the smaller group always joins the bigger one, even a million people are at most 19 steps from their captain. The short cut makes the ways shorter still.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['Because the cheapest links on the map are always all part of the best answer.', 'Three cheap links can form a circle. Then one of them is useless, however cheap it is.'],
  ['Because after sorting, the sum of the first seven links is always the smallest one.', 'That is true for any seven links, but these may not connect all the classes.'],
  ['Because the two groups must be joined somehow, and any other link between them could be exchanged for this one.', 'Suppose that a perfect answer does not use this link. Put it in, and you get a circle. Another link in this circle also leaves the group, and it costs at least as much. Take that one out, and the answer is not worse.', 1],
  ['Because a mistake at the beginning can be repaired later with a cheaper link.', 'Later links are never cheaper, and this plan never takes a link back.']], () => unlock(3));
/* Lock 4 */
const DEL = ['AB', 'CD', 'EF', 'BC', 'GH', 'AC', 'DE', 'FG', 'BD', 'EH', 'CE', 'AH'];
$('dels').append(...DEL.map(d => el('li', `${d[0]} and ${d[1]}`)));
$('evego').addEventListener('click', () => {
  const v = $('eve').value; if (v === '') { tell($('evesay'), 'Type a number first.'); return; }
  if (+v === 8) { tell($('evesay'), 'Read the list from the end. With no links there are 8 groups. AH, CE, EH and BD come back one after the other, and each one joins two groups. With these four links there are 4 groups, and that is after 8 evenings. So deleting is only joining, watched backwards.', 'yes'); unlock(4); return; }
  tell($('evesay'), +v === 9 || +v === 7 ? `You are very close. How many links are still there after ${v} evenings, and how many groups do they make?` : 'Captains cannot take a group apart. But what does the list look like if you read it from the last evening to the first?', 'no');
});

/* The roof: does the water get through? */
const N = 12; let tiles, wet;
function roof(fresh) {
  if (fresh) tiles = Array(N * N).fill(0); const p = Array.from({ length: N * N + 1 }, (_, i) => i), c = x => { while (p[x] !== x) x = p[x] = p[p[x]]; return x; };
  tiles.forEach((t, i) => { if (!t) return; if (i < N) p[c(i)] = c(N * N); if (i % N && tiles[i - 1]) p[c(i)] = c(i - 1); if (i >= N && tiles[i - N]) p[c(i)] = c(i - N); });
  const w = tiles.map((t, i) => t && c(i) === c(N * N)); wet = w.slice(-N).some(Boolean); const n = tiles.filter(Boolean).length;
  if (fresh || !$('roof').children.length) $('roof').replaceChildren(...tiles.map((_, i) => { const b = el('button'); b.addEventListener('click', () => { tiles[i] = 1; roof(); }); return b; }));
  [...$('roof').children].forEach((b, i) => { b.className = w[i] ? 'wet' : tiles[i] ? 'hole' : ''; b.setAttribute('aria-label', `Row ${Math.floor(i / N) + 1}, tile ${i % N + 1}, ${w[i] ? 'wet hole' : tiles[i] ? 'dry hole' : 'closed'}`); b.disabled = !!tiles[i] || wet; });
  $('ten').disabled = wet; $('roofsay').textContent = wet ? `Splash! Kopi is wet after ${n} holes. That is ${Math.round(n / N / N * 100)} of 100 tiles.` : n ? `${n} ${n === 1 ? 'hole' : 'holes'}, and Kopi is still dry.` : 'Kopi sleeps under the roof.';
}
$('ten').addEventListener('click', () => { for (let k = 0; k < 10 && !wet; k++) { const l = tiles.map((t, i) => (t ? -1 : i)).filter(i => i >= 0); tiles[l[Math.floor(Math.random() * l.length)]] = 1; roof(); } }); $('newroof').addEventListener('click', () => roof(true)); roof(true);

lockHints([
  ['A captain is a person whose own number stands below them.', 'From person 5: go to 4, then to 1, and on until you reach a captain.', 'With three groups, the first join leaves two groups.'],
  ['The function gets two people, but only the captains matter. So what has to happen first?', 'If both have the same captain, nothing may change. So this test must come before the changes.', 'The swap makes a the smaller group. It has to happen before a follows b.'],
  ['Think of a perfect answer that does not use the cheapest link. What happens when you add it?', 'A circle appears. Which other link in this circle could you take out?'],
  ['Read the list from the bottom to the top. At the bottom, nobody is connected.', 'Every link that joins two different groups makes one group fewer. Begin with 8 groups.', 'AH, CE and EH come first. How many groups are left after them, and after the next one?']]);
reset(); net(); if (S.net) { tell($('say2'), `Signed: ${BEST} signatures for 7 links.`, 'yes'); $('ask2').hidden = false; } if (S.half) part2(1);
if (S.solved) reveal();
})();
