/* Wrong DSA, Season 2, episode 4: greedy algorithms. The reader fits as many bookings as possible into one Saturday, then finds the one simple rule that
   is the best on three Saturdays, and sees why it can never lose */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-s2-4'), IMG = '../img/s2-4-';
const wrong = window.KIT.wall([
  ['phone', IMG + 'phone.jpg', 'She has said yes to everybody, and then sorry to everybody.', 'Run out of tickets on Saturday.'],
  ['chess', IMG + 'chess.jpg', 'They came first. They are still thinking about the first move.', 'Give Boon the rule about who called first or who starts first.'],
  ['short', IMG + 'short.jpg', 'The shortest booking was exactly in the middle of two others.', 'Give Boon the rule about the shortest booking.']], S, save);
const DAY = [[[12, 16], 'Karaoke club'], [[13, 15], 'Chess club'], [[9, 11], 'Aunties\' breakfast'], [[12, 14], 'Birthday party'], [[17, 20], 'Lion dance'], [[10, 12], 'Yoga class'], [[9, 12], 'Blood donation'], [[18, 19], 'Choir'], [[9, 10], 'Tai chi'], [[14, 17], 'Badminton'], [[15, 20], 'Wedding dinner']];
const OTHER = [[[18, 19], [9, 11], [14, 19], [15, 17], [13, 14]], [[14, 16], [10, 12], [13, 15], [9, 11], [17, 21], [11, 16], [16, 18], [10, 14], [15, 17]]];
const TICKETS = 14, OPEN = 9, CLOSE = 21, clash = (a, b) => a[0] < b[1] && b[0] < a[1], hour = h => (h > 12 ? h - 12 : h), span = b => `${hour(b[0])} to ${hour(b[1])}`;
const FACT = [
  ['The first two', 'In May 1953, the community centres in Serangoon and Siglap opened. They were the first two official ones in Singapore.'],
  ['Sixty in a year', 'In 1961 alone, 60 community centres were set up. Many were simple buildings in villages.'],
  ['Everybody watches', 'Television came to Singapore in February 1963. More than 50 community centres got a set, so that people could watch together.'],
  ['Books on wheels', 'By 1964, a library on wheels visited community centres. It stopped in 1991.'],
  ['A busy village', 'When the community centre in Tuas opened, more than 700 villagers came every day.'],
  ['Closed for gambling', 'The centre in Tiong Bahru was shut in 1956, because people used it for gambling. It opened again in 1960.']];
const bar = (b, cls) => { const t = el('span', null, 'track'), i = el('i', null, cls); i.style.left = `${(b[0] - OPEN) / 12 * 100}%`; i.style.width = `${(b[1] - b[0]) / 12 * 100}%`; t.append(i); return t; };
const ruler = () => { const d = el('div', null, 'ruler'), t = el('span', null, 'track'); for (let h = OPEN; h <= CLOSE; h += 2) { const s = el('small', hour(h)); s.style.left = `${(h - OPEN) / 12 * 100}%`; t.append(s); } d.append(el('span'), t); return d; };

/* Part 1: one Saturday by hand */
let yes, used, state, asked = 0;
function reset() { clearFail(); how.off(false); yes = []; used = 0; state = 'play'; draw(); tell($('say'), 'The phone is ringing. Tap a group to say yes.'); }
function draw() {
  $('plan').replaceChildren(ruler(), ...DAY.map(([b, n], i) => { const x = el('button'), on = yes.includes(i); x.append(el('span', n, 'nm'), el('small', span(b)), bar(b, on ? 'on' : yes.some(y => clash(DAY[y][0], b)) ? 'no' : '')); x.setAttribute('aria-pressed', on); x.disabled = state !== 'play'; x.addEventListener('click', () => call(i)); return x; }));
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left. ${yes.length} ${yes.length === 1 ? 'group is' : 'groups are'} happy.`;
  $('answer').disabled = state !== 'play' || !yes.length; $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
  const [h, s] = FACT[yes.length % 6]; $('fact').replaceChildren(el('b', h), el('p', s));
}
function call(i) {
  if (state !== 'play') return; clearFail(); used++; const [b, n] = DAY[i], c = yes.filter(y => y !== i && clash(DAY[y][0], b)); let t, k;
  if (yes.includes(i)) { yes = yes.filter(y => y !== i); t = `You call back and say sorry. ${n} is no longer in the plan.`; } else if (c.length) { t = `${n} cannot come from ${span(b)}, because ${c.map(y => DAY[y][1]).join(' and ')} ${c.length > 1 ? 'are' : 'is'} already there.`; k = 'no'; } else { yes.push(i); t = `${n} can come from ${span(b)}.`; }
  if (used >= TICKETS && yes.length < 5) { lose(); return; } draw(); tell($('say'), t, k, k && 'No room');
}
$('answer').addEventListener('click', () => {
  if (yes.length < 5) { tell($('say'), `${yes.length} ${yes.length === 1 ? 'group is' : 'groups are'} happy. ${yes.length === 4 ? 'That is good, but there is a plan for 5.' : 'There is a much better plan.'} Which group keeps the hall busy for the others?`, 'no', 'Not the best plan'); return; }
  state = 'won'; draw(); how.off(true); tell($('say'), `Five groups are happy, and nobody can do better. ${yes.includes(8) && yes.includes(5) ? 'Your day begins with Tai chi and Yoga, and both of them leave early.' : ''} You used ${used} tickets. Read on.`, 'yes', 'The best plan'); part2();
});
function lose() {
  state = 'lost'; draw(); wrong('phone'); how.lost(); tell($('say'), 'The tickets are gone, and the plan is still not good. Do not begin with the group that you like most. Which group leaves the most time for everybody after it?', 'no', 'Out of tickets');
  failPic($('game'), IMG + 'phone.jpg', 'Madam Latha is wrapped from her shoulders to her feet in curly telephone cords and still holds a phone at her ear. Irfan and Devi pull at the ends, and all the phones are still ringing. Kopi bites into one cord.', [['Madam Latha', 'Hello? Hello? Sorry. Hello?', '4%', '4%', '48%', '40%'], ['Irfan', 'Wrong cord!', '55%', '4%', '38%', '35%']]);
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  tell($('say'), ['Irfan: "The wedding needs five hours. How many small groups would fit into that time?"', 'Irfan: "Look at the morning first. Three groups start at 9. Which of them leaves the hall the earliest?"', 'Irfan: "Tai chi is finished at 10. Now look at the groups that start at 10 or later, and ask the same question again."'][asked++ % 3]); if (asked > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Five groups with five phone calls.', begin: reset, end: reset,
  *steps() {
    yield 'A group is only in the way of the others while it is in the hall. So we look at the time when each group leaves.';
    call(8); yield 'Tai chi leaves at 10, before everybody else. Whatever the best plan is, Tai chi can be its first group.';
    call(5); yield 'From 10, Yoga leaves first, at 12. We do not think about the breakfast and the blood donation any more, because they began at 9.';
    call(3); yield 'From 12, the birthday party leaves first, at 2.';
    call(9); yield 'From 2, only badminton, the wedding, the choir and the lions are left. Badminton leaves first, at 5.';
    call(7); yield 'From 5, the choir leaves at 7 and the lions leave at 8. We take the choir. Now the day is full.';
    $('answer').click(); return 'We asked the same question five times: who leaves first?';
  }
});

/* Part 2: one rule for Boon */
const SAT = [DAY.map(d => d[0]), ...OTHER], len = b => b[1] - b[0];
const RULE = [['The group that called first', (_, i) => i, 'called first'], ['The group that starts first', b => b[0], 'starts first'], ['The shortest booking', b => len(b), 'is the shortest'], ['The booking that clashes with the fewest others', (b, i, all) => all.filter((c, j) => j !== i && clash(b, c)).length, 'clashes with the fewest others'], ['The group that ends first', b => b[1], 'ends first']];
const boon = (all, f) => all.map((b, i) => [f(b, i, all), i]).sort((x, y) => x[0] - y[0] || x[1] - y[1]).reduce((p, [, i]) => (p.some(j => clash(all[i], all[j])) ? p : [...p, i]), []);
let h2 = 0;
$('rules').append(...RULE.map(([t, f, short], r) => {
  const x = el('button', t); x.addEventListener('click', () => {
    [...$('rules').children].forEach(y => y.setAttribute('aria-pressed', y === x)); clearFail(); const R = SAT.map(a => [boon(a, f).length, boon(a, RULE[4][1]).length]), bad = R.findIndex(([a, b]) => a < b);
    $('sats').replaceChildren(...SAT.map((a, k) => { const p = boon(a, f), d = el('div', null, R[k][0] < R[k][1] ? 'bad' : 'ok'), g = el('div', null, 'plan mini'); g.append(...a.map((b, i) => bar(b, p.includes(i) ? 'on' : 'no'))); d.append(el('h3', `Saturday ${k + 1}`), g, el('p', R[k][0] < R[k][1] ? `${R[k][0]} groups. ${R[k][1]} are possible.` : `${R[k][0]} groups. That is the best plan.`)); return d; }));
    if (bad < 0) { tell($('say2'), `The group that ${short} gets the hall, and then Boon asks again. All three Saturdays have the best plan. Three good days are not a proof, but we will get to that.`, 'yes', 'It works'); $('ask2').hidden = false; $('hint2').hidden = true; return; }
    tell($('say2'), `Boon always takes the group that ${short}. ${bad === 0 ? 'It already goes wrong on the first Saturday.' : `It works on Saturday ${bad === 1 ? '1' : '1 and Saturday 2'}, but not on Saturday ${bad + 1}. Such a rule is dangerous, because it looks right for a while.`} Yellow groups get the hall.`, 'no');
    if (r < 2) { wrong('chess'); failPic($('game2'), IMG + 'chess.jpg', 'Two very old men sit alone at a tiny chess table in the middle of a huge empty hall. An angry crowd with a lion, balloons and yoga mats presses against the glass door. Boon guards the door and smiles.', [['Lion', 'We came at breakfast!', '2%', '3%', '32%', '30%'], ['Boon', 'They were first.', '36%', '3%', '34%', '12%']]); }
    if (r === 2) { wrong('short'); failPic($('game2'), IMG + 'short.jpg', 'A single choir singer in a long blue dress stands in the middle of the hall and sings one very long note. A badminton team and a group with drums are pushed out of the door. Boon has his card in his hand and nods.', [['Boon', 'She is the shortest!', '4%', '4%', '44%', '40%'], ['Captain', 'She stopped two of us!', '52%', '4%', '44%', '55%']]); }
  }); return x;
}));
$('hint2').addEventListener('click', () => tell($('say2'), ['Irfan: "Somebody can start first and stay until night. Is that a good group to take?"', 'Irfan: "A short booking can sit exactly on the border of two others. Then it stops both of them."', 'Irfan: "What did we ask in the first game? How much of the day is left after this group has gone?"'][h2++ % 3]));
quiz($('rentq'), [
  ['Yes. More groups always bring more money, whatever each of them pays.', 'Imagine that the wedding pays $900, and three small groups pay $50 each. Who should get the hall?'],
  ['No. It is better to begin with the group that pays the most.', 'That fails too. One group may pay $100 for the whole day, while six others would pay $90 each.'],
  ['No. Now a long booking can be worth more than three short ones, so the old reason is gone.', 'The rule was right because every group counted the same. With prices, you can use Write It Down from Season 1: the best money until each hour.', 1]], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { hall: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* Exchange one group after the other */
const GREEDY = [8, 5, 3, 9, 7], OLD = [2, 3, 9, 4]; let at = 0;
function swap() {
  const p = [...GREEDY.slice(0, at), ...OLD.slice(at)], line = (t, l, f) => { const d = el('div'), k = el('div', null, 'track'); l.forEach((i, n) => { const [b, nm] = DAY[i], x = el('i', nm, f(n)); x.style.left = `${(b[0] - OPEN) / 12 * 100}%`; x.style.width = `${(b[1] - b[0]) / 12 * 100}%`; k.append(x); }); d.append(el('b', t), k); return d; };
  $('lines').replaceChildren(line('The plan', p, n => (n < at ? 'on' : '')), line('Boon\'s rule', GREEDY, () => 'on')); $('swap').disabled = at === 5;
  $('swapsay').textContent = at === 0 ? 'Four groups are in the plan.' : at < 4 ? `${DAY[OLD[at - 1]][1]} goes, and ${DAY[GREEDY[at - 1]][1]} comes. There are still ${p.length} groups.` : at === 4 ? `${DAY[OLD[3]][1]} goes, and ${DAY[GREEDY[3]][1]} comes. Four groups, and look at the evening!` : 'Now there is room for the choir. The plan has five groups.';
}
$('swap').addEventListener('click', () => { at++; swap(); }); $('swapback').addEventListener('click', () => { at = 0; swap(); }); swap();

window.KIT.sorter($('sort'), ['Best for Now', 'Something else'], [
  ['A street has houses on one side. Put up as few lamps as possible, so that every house has a lamp within 20 metres.', 1, 'Begin at the first house, and put the lamp as far along the street as this house allows. It can only help the next houses.', 'Look at the first house only. Where is the best place for its lamp, if the lamp should help as many others as possible?'],
  ['A bag can carry 10 kg. Choose from eight things with different weights and prices. The bag should be worth as much as possible.', 0, 'The most expensive thing may fill the whole bag, while three cheaper things would be worth more together. This is Write It Down.', 'Take the most expensive thing first. Can you invent three cheaper things that would have been better together?'],
  ['Give $1.35 with as few coins as possible. You have 5, 10, 20 and 50 cent coins and $1 coins.', 1, 'With these coins, the biggest coin first is always right. You proved it in Season 1.', 'You know this shop from Season 1. When did the rule fail, and are all the coins there today?'],
  ['Every child wants a cookie of at least a certain size. Make as many children happy as possible.', 1, 'Take the child with the smallest wish, and give it the smallest cookie that is big enough. Bigger cookies stay for the others.', 'Which child is the easiest to make happy? And which cookie would you miss the least?'],
  ['Get home as cheaply as possible. At every stop, take the cheapest bus that leaves there.', 0, 'A cheap first bus can take you to a place from which every bus is expensive. You will get a power for this at the end of the season.', 'The first bus costs only 50 cents, but it goes to the airport. What now?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
let queue = [['Lion dance poster', 6], ['Choir song', 1], ['Wedding plan', 12], ['Birthday card', 3], ['Karaoke list', 2]];
const wait = () => queue.reduce(([s, t], [, m]) => [s + t, t + m], [0, 0])[0];
function people() {
  $('queue').replaceChildren(...queue.map(([n, m], i) => { const l = el('li'), up = el('button', '↑'), dn = el('button', '↓'); up.disabled = !i; dn.disabled = i === 4; up.setAttribute('aria-label', `${n}: one place forward`); dn.setAttribute('aria-label', `${n}: one place back`); const go = d => { [queue[i], queue[i + d]] = [queue[i + d], queue[i]]; people(); const b = $('queue').children[i + d].querySelectorAll('button')[d < 0 ? 0 : 1]; if (!b.disabled) b.focus({ preventScroll: true }); }; up.addEventListener('click', () => go(-1)); dn.addEventListener('click', () => go(1)); l.append(el('b', n), el('span', `${m} min`), up, dn); return l; }));
  $('waitsum').textContent = `All together, they wait ${wait()} minutes.`;
}
$('queuego').addEventListener('click', () => {
  if (wait() === 22) { tell($('queuesay'), 'The shortest job goes first. When two neighbours stand the wrong way round, you can swap them, and only the waiting time of these two changes. The sum always gets smaller. That is the same kind of reason as in the hall.', 'yes'); unlock(1); return; }
  const i = queue.findIndex(([, m], k) => k < 4 && m > queue[k + 1][1]); tell($('queuesay'), `It can be less than ${wait()} minutes. Look at "${queue[i][0]}" and "${queue[i + 1][0]}". What changes when these two swap places?`, 'no');
}); people();
/* Lock 2: a program with four boxes, and two of them are wrong */
const GAP = { o: ['bookings', 'sorted(bookings)'], c: ['start > free', 'start >= free', 'start == free'], n: ['1', 'end - start'], f: ['start', 'end'] }, box = (k, l, v) => { const s = window.KIT.gap(k, l, GAP[k]); s.firstChild.remove(); s.value = v; return s; };
$('code2').append('def most(bookings):\n    free = 9\n    count = 0\n    for end, start in ', box('o', 'The order', 'bookings'), ':\n        if ', box('c', 'When Boon says yes', 'start > free'), ':\n            count += ', box('n', 'What he counts', '1'), '\n            free = ', box('f', 'When the hall is free again', 'end'), '\n    return count');
$('run').addEventListener('click', () => {
  const [o, c, n, f] = ['o', 'c', 'n', 'f'].map(k => $('g-' + k).value);
  for (let k = 0; k < 3; k++) {
    let free = 9, count = 0; const L = SAT[k].map(([s, e]) => [e, s]); if (o !== 'bookings') L.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    L.forEach(([end, start]) => { if (c === 'start > free' ? start > free : c === 'start >= free' ? start >= free : start === free) { count += n === '1' ? 1 : end - start; free = f === 'end' ? end : start; } });
    const want = boon(SAT[k], RULE[4][1]).length; if (count !== want) { tell($('runsay'), `On Saturday ${k + 1}, the program says ${count}. The best plan has ${want} groups.`, 'no', 'Wrong answer'); return; }
  }
  tell($('runsay'), 'All three Saturdays are right. In Python, sorted compares the first number of each pair. That is why the end stands first.', 'yes'); unlock(2);
});
quiz($('why'), [
  ['Boon\'s plan was the best on three Saturdays, so it will be the best on all the others.', 'The rule about the fewest clashes also worked on two Saturdays. Examples can break a rule, but they cannot prove one.'],
  ['Boon tries out every possible plan in his head before he hangs up the list.', 'He does not. He says yes to one group after the other and never looks back.'],
  ['Put Boon\'s groups into the other plan, one by one. It never gets shorter, so it was not better.', 'Each of Boon\'s groups ends no later than the one that it replaces. At the end the other plan has become Boon\'s plan, with no group less.', 1],
  ['Boon always takes the shortest groups, and so the most groups must fit into the day.', 'His rule is about the end, not about the length. The shortest booking was one of the rules that failed.']], () => unlock(3));
/* Lock 4 */
$('plan4').append(ruler(), ...DAY.map(([b, n]) => { const x = el('div'); x.append(el('span', n, 'nm'), el('small', span(b)), bar(b, 'on')); return x; }));
$('hallgo').addEventListener('click', () => {
  const v = $('halls').value; if (v === '') { tell($('hallsay'), 'Type a number first.'); return; }
  if (+v === 3) { tell($('hallsay'), 'Three halls. At 1 in the afternoon, three groups are there at the same time, so two halls are not enough. And three are enough: give each new group any hall that is free. The answer is the largest number of groups at one moment.', 'yes'); unlock(4); return; }
  tell($('hallsay'), +v < 3 ? 'Look at 1 in the afternoon. How many groups are there at that time?' : +v === 11 ? 'That works, but many halls would be empty most of the day.' : 'That is more than she needs. When a group leaves, the next one can use its hall.', 'no');
});

/* Kopi and the nearest fish */
let fish = [[200, 210], [410, 90], [520, 220]], ring = 0, way = [], other = false; const HOME = [320, 160], far = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), long = l => l.slice(1).reduce((s, p, i) => s + far(l[i], p), 0), m = v => (v / 50).toFixed(1);
const near = () => { const r = fish.slice(), p = [HOME]; while (r.length) { const c = p[p.length - 1], k = r.reduce((b, q, i) => (far(c, q) < far(c, r[b]) - 1e-9 ? i : b), 0); p.push(r.splice(k, 1)[0]); } return p; };
const best = () => { let b = null, bl = Infinity; const go = (p, r, l) => { if (l >= bl) return; if (!r.length) { b = p; bl = l; return; } r.forEach((q, i) => go([...p, q], r.filter((_, j) => j !== i), l + far(p[p.length - 1], q))); }; go([HOME], fish, 0); return b; };
function kitchen() {
  const NS = 'http://www.w3.org/2000/svg', mk = (t, o, s) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (s) e.textContent = s; return e; }, pts = l => l.map(p => p.join()).join(' ');
  $('kitchen').replaceChildren(...(other ? [mk('polyline', { points: pts(best()), class: 'short' })] : []), ...(ring ? [mk('polyline', { points: pts(way), class: 'cat' })] : []), ...fish.map(([x, y]) => mk('text', { x, y: y + 9 }, '🐟')), ...(ring ? way.slice(1).map(([x, y], i) => mk('text', { x: x + 21, y: y - 9, class: 'no' }, String(i + 1))) : []), mk('text', { x: HOME[0], y: HOME[1] + 10, class: 'kopi' }, '🐈'));
}
$('kitchen').addEventListener('click', e => { const r = $('kitchen').getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * 640), y = Math.round((e.clientY - r.top) / r.height * 300), k = fish.findIndex(f => far(f, [x, y]) < 22); if (k >= 0) fish.splice(k, 1); else if (fish.length < 8) fish.push([Math.min(615, Math.max(25, x)), Math.min(275, Math.max(25, y))]); ring = 0; other = false; kitchen(); tell($('bellsay'), k >= 0 ? 'One fish less.' : fish.length === 8 ? 'Eight fish are enough for one cat.' : `${fish.length} fish are on the floor.`); });
$('bell').addEventListener('click', () => { if (!fish.length) { tell($('bellsay'), 'There is no fish. Kopi looks at you.'); return; } ring = 1; way = near(); kitchen(); const a = long(way), b = long(best()); tell($('bellsay'), `Kopi walks ${m(a)} metres. The shortest way has ${m(b)} metres. ${a > b * 1.005 ? `His rule costs him ${Math.max(1, Math.round((a / b - 1) * 100))}% more.` : 'This time his rule was right.'}`); });
$('shortest').addEventListener('click', () => { if (fish.length) { other = !other; kitchen(); } }); $('clean').addEventListener('click', () => { fish = []; ring = 0; other = false; kitchen(); tell($('bellsay'), 'The floor is clean.'); }); kitchen();

lockHints([
  ['The first person makes four others wait. The last person makes nobody wait.', 'Who should make the others wait: the one with 12 minutes, or the one with 1 minute?', 'Swap two neighbours whenever the longer job stands in front.'],
  ['Boon\'s rule needs a certain order. Is the list in that order?', 'When one group leaves at 12, may the next one start at 12?', 'The hall is free again when a group leaves, and that box is already right.'],
  ['Can an example prove a rule? What did you see in the second game?', 'Look again at the picture in which one plan turns into the other.'],
  ['Go through the day from left to right. At which moment are the most groups there?', 'At 1 in the afternoon there are the karaoke club, the chess club and the birthday party.']]);
reset(); if (S.half) part2(1);
if (S.solved) reveal();
})();
