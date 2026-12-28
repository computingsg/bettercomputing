/* Wrong DSA, Season 3, episode 4: quicksort, merge sort and chance. Marcus swaps the erasers when he sees which one the reader picks, so every pick is the worst one.
   Only a pick by chance beats him. Then two rows that are already in order become one row, with as few battles as possible */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-4'), IMG = '../img/s3-4-';
const wrong = window.KIT.wall([
  ['worst', IMG + 'worst.jpg', 'He chose with his eyes. Marcus chose with his hands.', 'Always pick the eraser yourself, until there are no battles left.'],
  ['same', IMG + 'same.jpg', 'They had that fight this morning. The noodles remember it.', 'Let two erasers from the same row fight again.'],
  ['tired', IMG + 'tired.jpg', 'The referee has no breath left. Nobody knows who won.', 'Use up all the battles while you join two rows.']], S, save);
const pick = l => l[Math.floor(Math.random() * l.length)], mixed = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);

/* Game 1. A pile is a list of names. A pile with one eraser has its final place */
const NAMES = ['Thunder', 'Tofu', 'Rocket', 'Bubble', 'Dragon', 'Potato', 'Comet', 'Noodle', 'Tiger', 'Pebble'], MAX = 30;
const FACT = [['Nobody rubbed out anything', 'In the 2000s, many children in Singapore had erasers with flags on them. Hardly anybody used them to erase.'], ['How to win', 'Two players take turns to flick their erasers. If yours lands on top of the other one, you win.'], ['Round is better', 'Some players cut the corners of an eraser round. Then it jumps more easily.'], ['A spinning eraser', 'Others pushed staples into the bottom, in the shape of a star. This eraser could spin, and push others off the table.'], ['Before the erasers', 'From the late 1940s to the 1980s, children flipped small plastic animals in the same way. The game was called kuti-kuti.'], ['Five cents for luck', 'Another old game was tikam-tikam. You paid 5 to 20 cents, picked a piece of paper, and perhaps won a drink or some biscuits.'], ['Quiet, please', 'Eraser battles were loud. They ended the moment a teacher came in.']];
let piles, used, taps, state, last, hints = 0, plan;
const colour = i => `--c:hsl(${(i * 67) % 360} 85% 71%);--d:hsl(${(i * 67 + 150) % 360} 70% 40%)`;
function reset() { clearFail(); how.off(false); piles = [mixed(NAMES)]; used = 0; taps = 0; state = 'play'; last = null; plan = null; draw(); tell($('say'), 'All ten erasers are in one pile. Pick one, and it fights all the others in its pile.'); }
function draw() {
  const focus = document.activeElement && document.activeElement.closest('#piles');
  $('piles').replaceChildren(...piles.map((p, i) => {
    const li = el('li', null, p.length === 1 ? 'done' : 'pile'), d = el('div'); li.append(d);
    d.append(...p.map(n => { const e = el(p.length === 1 ? 'span' : 'button', n, n === last ? 'last' : ''); e.style.cssText = colour(NAMES.indexOf(n)); if (p.length > 1) { e.disabled = state !== 'play'; e.setAttribute('aria-label', `Pick ${n} from this pile of ${p.length}`); e.addEventListener('click', () => tap(i, n)); } return e; }));
    if (p.length > 1) { const b = el('button', 'Let the die pick', 'die'); b.disabled = state !== 'play'; b.setAttribute('aria-label', `Let the die pick from this pile of ${p.length}`); b.addEventListener('click', () => roll(i)); li.append(b); } else li.append(el('small', `place ${piles.slice(0, i).reduce((a, x) => a + x.length, 1)}`));
    return li;
  }));
  if (focus) { const b = $('piles').querySelector('button:not(:disabled)') || $('again'); b.focus({ preventScroll: true }); }
  $('left').textContent = `${used} of ${MAX} battles used.`; $('bar').style.width = `${Math.min(100, used / MAX * 100)}%`;
  const f = FACT[piles.filter(p => p.length === 1).length % FACT.length]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1])); $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function split(i, name, weaker) {
  const p = piles[i], cost = p.length - 1; if (used + cost > MAX) { lose(p.length); return false; }
  used += cost; last = name; const w = p.filter(n => weaker.includes(n)), s = p.filter(n => n !== name && !weaker.includes(n));
  piles.splice(i, 1, ...[w, [name], s].filter(x => x.length));
  if (piles.every(x => x.length === 1)) { state = 'won'; draw(); how.off(true); const b = piles[9][0]; tell($('say'), `All ten are in order after ${used} battles, and ${b} is the strongest one. ${taps > 2 ? '' : 'Marcus is not smiling any more. '}Read on.`, 'yes', 'In order'); part2(); return true; }
  draw(); return [w.length, s.length, cost];
}
/* The reader picks, Marcus sees it, and the eraser becomes the weakest or the strongest one in its pile */
function tap(i, name) {
  if (state !== 'play') return; clearFail(); const p = piles[i], weak = Math.random() < .5; if (p.length > 2) taps++;
  const r = split(i, name, weak ? [] : p.filter(n => n !== name)); if (!r || r === true) return;
  if (p.length === 2) { tell($('say'), `One battle, and both have a place.`); return; }
  tell($('say'), `${name} ${weak ? 'loses' : 'wins'} all ${r[2]} battles. So ${r[2]} erasers are still in one pile.${taps === 2 ? ' That is the worst pick again. What a coincidence.' : taps > 2 ? ' Marcus is looking at the ceiling. His hands are under the table.' : ''}`);
}
/* The die picks. Marcus cannot know the number in advance, so every place in the pile is equally likely */
function roll(i) {
  if (state !== 'play') return; clearFail(); const p = piles[i], k = plan ? plan.shift() : [Math.floor(Math.random() * p.length), Math.floor(Math.random() * p.length)], name = p[k[0]], rest = p.filter(n => n !== name), weaker = plan ? rest.slice(0, k[1]) : mixed(rest).slice(0, k[1]);
  const r = split(i, name, weaker); if (!r || r === true) return;
  tell($('say'), p.length === 2 ? 'One battle, and both have a place.' : `The die picks ${name}. After ${r[2]} battles, ${r[0] || 'no'} ${r[0] === 1 ? 'eraser is' : 'erasers are'} weaker and ${r[1] || 'none'} ${r[1] === 1 ? 'is' : 'are'} stronger. ${r[0] && r[1] ? 'They never have to fight each other.' : 'That was bad luck. The die does not mind.'}`);
}
$('again').addEventListener('click', reset);
const PIC = {
  worst: ['Irfan points proudly at one eraser on the table, but it is broken in two. Devi holds a hand over her eyes. Beside her, Marcus smiles and hides a whole handful of good erasers behind his back.', [['Irfan', 'This one looks strong.', '3%', '3%', '44%', '45%'], ['Marcus', 'What a surprise.', '56%', '3%', '40%', '65%']]],
  same: ['Two small girls have flicked their erasers into the same bowl of noodles. Noodles hang from Devi, from Irfan and from the ceiling fan, and the whole canteen laughs.', [['First girl', 'I won this morning!', '3%', '3%', '43%', '35%'], ['Second girl', 'And you will win again. We know!', '53%', '3%', '44%', '70%']]],
  tired: ['Ravi, the referee, sits on the canteen floor, red in the face, with his tongue out. Erasers lie everywhere. Devi fans him with a tray, and Irfan holds out a glass of water.', [['Ravi', 'No more. Please.', '16%', '3%', '41%', '80%'], ['Irfan', 'Just one more?', '60%', '3%', '37%', '60%']]] };
function lose(m) {
  state = 'lost'; draw(); how.lost(); const need = `The next pick needs ${m - 1} more battles, and Ravi only allows ${MAX}.`;
  if (taps > 1) { wrong('worst'); tell($('say'), `${need} Each time that you picked, it was the worst eraser in the pile. Marcus could see your finger. What if nobody could know the pick before it happens?`, 'no', 'No battles left'); squarePic($('game'), IMG + 'worst.jpg', ...PIC.worst); }
  else tell($('say'), `${need} The die had a bad day. That happens about once in twelve games, and nobody can plan it. Try again.`, 'no', 'Bad luck');
}
$('hint').addEventListener('click', () => {
  tell($('say'), ['Devi: "If the pick is always the worst one, we need 9 + 8 + 7 + 6 + 5 + 4 + 3 + 2 + 1 = 45 battles. We need picks from the middle."', 'Devi: "Do not watch the erasers. Watch Marcus. When does he move his hands?"', 'Devi: "He needs to see your pick first. The die decides so late that he has no time to swap."'][hints++ % 3]);
  if (hints > 2) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Nobody could plan against it, not even we.', begin: reset, end: reset,
  *steps() {
    plan = [[4, 3], [1, 1], [2, 3], [0, 0], [1, 0], [0, 1]]; const go = () => { const m = Math.max(...piles.map(p => p.length)); roll(piles.findIndex(p => p.length === m)); };
    yield 'We do not pick anything ourselves, because Marcus is watching. The die picks for us, in every pile.';
    go(); yield 'Nine battles. Three erasers are weaker and six are stronger. The three never have to fight the six, so we have saved 18 battles.';
    piles.length && roll(piles.findIndex(p => p.length === 3)); yield 'The small pile first. Two battles, and all three have their place.';
    go(); yield 'Now the pile of six. This time, three are weaker and two are stronger. It is not the exact middle, but it does not have to be.';
    roll(piles.findIndex(p => p.length === 3)); yield 'In the pile of three, the die picked the strongest or the weakest one. That is bad luck, but it costs very little.';
    roll(piles.findIndex(p => p.length === 2)); yield 'One battle for this pile of two.';
    roll(piles.findIndex(p => p.length === 2)); return `And one battle for the last pile. That makes ${used} battles. With the worst picks, it would have been 45.`;
  }
});

/* Game 2: join two rows. lo and hi say how many erasers of row B are weaker than each eraser of row A */
const A = ['Kiwi', 'Mango', 'Durian', 'Coconut'], B = ['Bao', 'Laksa', 'Rojak', 'Satay'], M = 4, TOP = 7;
let lo, hi, fights, sel, over, best = new Map();
const after = (l, h, i, j, yes) => { l = l.slice(); h = h.slice(); if (yes) for (let k = i; k < M; k++) l[k] = Math.max(l[k], j + 1); else for (let k = 0; k <= i; k++) h[k] = Math.min(h[k], j); return [l, h]; };
/* How many battles are still needed in the worst case, if nobody makes a mistake */
function need(l, h) {
  const key = l.join('') + h.join(''); if (best.has(key)) return best.get(key); let b = 99;
  for (let i = 0; i < M; i++) for (let j = l[i]; j < h[i]; j++) b = Math.min(b, 1 + Math.max(need(...after(l, h, i, j, true)), need(...after(l, h, i, j, false))));
  if (b === 99) b = 0; best.set(key, b); return b;
}
const range = (row, k) => (row === 'A' ? [k + 1 + lo[k], k + 1 + hi[k]] : [k + 1 + hi.filter(x => x <= k).length, k + 1 + lo.filter(x => x <= k).length]);
function start2() { lo = [0, 0, 0, 0]; hi = [4, 4, 4, 4]; fights = []; sel = null; over = false; draw2(); }
function draw2() {
  const focus = document.activeElement && document.activeElement.closest('#rows') ? document.activeElement.dataset.id : null, done = lo.every((x, i) => x === hi[i]), end = Array(8).fill('');
  $('rows').replaceChildren(...[['A', 'Primary 3', A], ['B', 'Primary 4', B]].map(([r, t, names]) => { const d = el('div'), u = el('div', null, 'line'); d.append(el('b', t), u);
    u.append(...names.map((n, k) => { const [a, z] = range(r, k), b = el('button', n); if (a === z) end[a - 1] = n; b.append(el('small', a === z ? `place ${a}` : `place ${a} to ${z}`)); b.dataset.id = r + k; b.disabled = over || done; b.className = a === z ? 'fixed' : ''; b.style.cssText = colour(k + (r === 'A' ? 0 : 4)); b.setAttribute('aria-pressed', !!sel && sel[0] === r && sel[1] === k); b.addEventListener('click', () => choose(r, k)); return b; })); return d; }));
  $('joined').replaceChildren(...end.map((n, i) => { const l = el('li', n || '?', n ? 'on' : ''); l.setAttribute('aria-label', `Place ${i + 1}: ${n || 'not known yet'}`); return l; }));
  $('fights').textContent = `${fights.length} of ${TOP} battles used.${fights.length ? ` ${fights.join('. ')}.` : ''}`; $('again2').className = over ? 'go' : 'plain'; $('hint2').hidden = over || done;
  if (focus) { const b = $('rows').querySelector(`[data-id="${focus}"]`); if (b && !b.disabled) b.focus({ preventScroll: true }); else $('again2').focus({ preventScroll: true }); }
}
function choose(r, k) {
  clearFail(); const name = (r === 'A' ? A : B)[k];
  if (!sel || (sel[0] === r && sel[1] === k)) { sel = sel ? null : [r, k]; draw2(); tell($('say2'), sel ? `${name} is ready. Who fights against it?` : 'Pick an eraser from each row.'); return; }
  if (sel[0] === r) { const other = (r === 'A' ? A : B)[sel[1]], [w, s] = sel[1] < k ? [other, name] : [name, other]; sel = null; draw2(); wrong('same'); tell($('say2'), `${w} and ${s} are from the same row, and the row is already in order. ${s} is stronger, so this battle would tell you nothing new.`, 'no', 'You know that already'); squarePic($('game2'), IMG + 'same.jpg', ...PIC.same); return; }
  const i = r === 'A' ? k : sel[1], j = r === 'A' ? sel[1] : k; sel = null;
  if (lo[i] > j || hi[i] <= j) { draw2(); tell($('say2'), `You can already work out who wins: ${lo[i] > j ? `${A[i]} is stronger than ${B[j]}` : `${B[j]} is stronger than ${A[i]}`}. Look at the places. Nobody has to fight.`); return; }
  const y = need(...after(lo, hi, i, j, true)), n = need(...after(lo, hi, i, j, false)), yes = y === n ? Math.random() < .5 : y > n; [lo, hi] = after(lo, hi, i, j, yes);
  const text = yes ? `${A[i]} beats ${B[j]}` : `${B[j]} beats ${A[i]}`; fights.push(text);
  const left = [...A.map((x, a) => ['A', a]), ...B.map((x, a) => ['B', a])].filter(([a, b]) => { const q = range(a, b); return q[0] !== q[1]; }).length;
  if (!left) { over = true; draw2(); tell($('say2'), `${text}, and all eight have a place, after ${fights.length} battles.`, 'yes', 'One row'); $('ask2').hidden = false; return; }
  if (fights.length >= TOP) { over = true; draw2(); wrong('tired'); tell($('say2'), `${text}. That was the last battle, and ${left} erasers still have no certain place. Which battles told you the least?`, 'no', 'No battles left'); squarePic($('game2'), IMG + 'tired.jpg', ...PIC.tired); return; }
  draw2(); tell($('say2'), `${text}. ${8 - left ? `${8 - left} of 8 ${left === 7 ? 'has' : 'have'} a certain place now.` : 'Nobody has a certain place yet.'}`);
}
$('again2').addEventListener('click', () => { clearFail(); start2(); tell($('say2'), 'Pick an eraser from each row.'); });
let h2 = 0; $('hint2').addEventListener('click', () => {
  const rest = TOP - fights.length, now = need(lo, hi); let good = null; for (let i = 0; i < M && !good; i++) for (let j = lo[i]; j < hi[i]; j++) if (1 + Math.max(need(...after(lo, hi, i, j, true)), need(...after(lo, hi, i, j, false))) === now) { good = [i, j]; break; }
  tell($('say2'), now > rest ? `Ravi: "From here, you may need ${now} battles, and you have only ${rest}. Start again."` : h2 % 3 === 0 ? 'Ravi: "Each row begins with its weakest eraser. So which two can still be the weakest of all eight?"' : h2 % 3 === 1 ? 'Ravi: "When one of those two loses, it gets place 1. Then look at the front of both rows again."' : `Ravi: "Let ${A[good[0]]} fight against ${B[good[1]]}."`); h2++;
});
quiz($('joinq'), [
  ['Every eraser of one row has to fight every eraser of the other row.', 'That would be 4 × 4 = 16 battles. Many of them are not needed, because the rows are already in order.'],
  ['The two at the front fight, and the loser gets the next place. The last one gets its place for free.', 'So each battle gives at least one eraser its place, and eight erasers never need more than seven battles.', 1],
  ['The two strongest erasers never have to fight, and that saves one battle.', 'Sometimes they do have to fight. If they did not, how would you know which one is the best of all?']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* Where the two rows come from, and what it costs */
$('levels').append(...[8, 4, 2, 1].map(k => { const d = el('div'); d.append(...Array.from({ length: 8 / k }, () => { const s = el('span'); s.append(...Array.from({ length: k }, () => el('i'))); return s; })); return d; }));
quiz($('guess'), [
  ['About 1,000, because joining two rows costs less than one battle for each eraser.', 'That is one round of joining. Rows of 1 become rows of 2, then 4, then 8. How many rounds are there until the row has 1,000?'],
  ['About 10,000, because there are ten rounds, and each one costs about 1,000 battles.', '1, 2, 4, 8, and so on: after ten rounds, one row can have 1,024. The exact number is never more than 8,977.', 1],
  ['About 500,000, because in the end everybody must be compared with everybody.', 'That is what all pairs cost. But in a row that is in order, most of the answers are already known.']], () => { $('grows').hidden = false; grow(); });
const join = n => (n < 2 ? 0 : join(n >> 1) + join(n - (n >> 1)) + n - 1), quick = n => { let c = 0; const s = [n]; while (s.length) { const m = s.pop(); if (m < 2) continue; c += m - 1; const r = Math.floor(Math.random() * m); s.push(r, m - 1 - r); } return c; };
function grow() {
  const n = +$('many').value, w = [['Pick, and always get the worst one', n * (n - 1) / 2, 'bad'], ['Let the die pick', quick(n), ''], ['Split in the middle, and join, at most', join(n), '']], top = w[0][1];
  $('mv').textContent = num(n); $('ways').replaceChildren(...w.map(([t, v, c]) => { const d = el('div', null, c), b = el('i'); b.style.width = `${Math.max(1, v / top * 100)}%`; d.append(el('span', t), b, el('strong', num(v))); return d; }));
  $('growsay').textContent = n < 40 ? 'With so few erasers, it does not matter much. Add some more.' : `The worst picks cost ${num(Math.round(w[0][1] / w[1][1]))} times as much as the die did this time.`;
}
$('many').addEventListener('input', grow); $('rollagain').addEventListener('click', grow);

sorter($('sort'), ['Split and Sort', 'Something else'], [
  ['Eight teachers must put 4,000 exam papers in order by number, before lunch.', 1, 'Each teacher sorts one pile, and then they join the rows. Everybody can work at the same time.', 'Can one big sorting job become several small ones here?'],
  ['Find the highest mark in a class.', 0, 'Look at each mark once, and remember the best one. You do not need the whole order.', 'Do you need all the marks in order, or only one of them?'],
  ['Two class lists are already in order by name. The office wants one list.', 1, 'You only need the second half of this power: compare the two names at the front, and join.', 'What did you do with the rows of Primary 3 and Primary 4?'],
  ['A list is in order, and one new name arrives every minute, all day long.', 0, 'Sorting everything again for one name is too much work. Left or Right finds one place for it.', 'How much of the list is wrong after one new name?'],
  ['Calls to a repair centre keep coming in, and the most urgent one is always next.', 0, 'New calls arrive all the time, and you only need the top one. Most Urgent First is made for this.', 'Will the order still be right when the next call comes in?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
$('costgo').addEventListener('click', () => {
  const v = $('cost').value; if (v === '') { tell($('costsay'), 'Type a number first.'); return; }
  if (+v === 32) { tell($('costsay'), 'Join 2 and 3 for 4 battles, then 5 and 5 for 9, and then 10 and 10 for 19. An eraser in a long row costs battles every time its row is joined. So the longest row should be joined only once.', 'yes'); unlock(1); return; }
  tell($('costsay'), +v === 48 ? 'That is the cost if you join them from left to right. The row of 10 is in every join. Must it be?' : +v === 50 ? 'That is the most expensive way: the long rows are joined again and again.' : +v < 32 ? 'That is too cheap. Did you count the new, longer rows when you joined them again?' : 'It works with fewer. Which rows should be joined first, so that few erasers are joined often?', 'no');
});
$('code2').append(window.PYEDIT.editor({
  code: `def join(a, b):
    # a and b are lists that are already in order. Give back one list in order.
    row = []
    i = 0
    j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            row.append(a[i])
            i = i + 1
        else:
            row.append(____)
            j = ____
    return row + a[i:] + ____

def split_and_sort(numbers):
    # Give back a new list in order. The command uses itself for both halves.
    if len(numbers) < 2:
        return numbers
    middle = len(numbers) // 2
    left = split_and_sort(numbers[:middle])
    right = split_and_sort(____)
    return join(left, right)

print(join([2, 5, 9], [1, 5, 6, 12]))
print(split_and_sort([6, 3, 8, 1, 7, 2, 5, 4]))`,
  check: `for _a, _b in [([1, 4], [2, 3]), ([], [1, 2]), ([1, 2], []), ([5, 6], [1, 2]), ([1, 2], [5, 6, 7]), ([2, 2], [2, 2]), ([3], [1, 2, 4, 9])]:
    _r = join(list(_a), list(_b))
    assert _r == sorted(_a + _b), "join: the rows " + str(_a) + " and " + str(_b) + " should give " + str(sorted(_a + _b)) + ", but your command gives " + str(_r) + "."
for _l in [[], [7], [2, 1], [3, 1, 2], [5, 5, 1, 5], list(range(30, 0, -1)), [(7 * _k) % 31 for _k in range(31)]]:
    _r = split_and_sort(list(_l))
    assert _r == sorted(_l), "split_and_sort: the list " + str(_l) + " should give " + str(sorted(_l)) + ", but your command gives " + str(_r) + "."`,
  hints: ['The erasers at the front are a[i] and b[j]. If b[j] is smaller, it goes into the row, and j moves on by one.', 'When one list is empty, the rest of the other one is already in order. a[i:] is the rest of a. What is the rest of b?', 'numbers[:middle] is everything before the middle. numbers[middle:] is everything from the middle on.'],
  way: ['____', 'b[j]', 'j + 1', 'b[j:]', 'numbers[middle:]'], win: 'All your lists come out in the right order. Look at the program with the gaps once more: split_and_sort never compares two numbers. All the comparing happens in join, and only at the front of two rows. A list with one number needs no work at all, because it is already in order.' }, S.code2, v => { S.code2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['A list that somebody has shuffled well.', 'Then the first number is as good as any other. On average, the piles become small quickly.'],
  ['A list that is already in order.', 'The first number is always the smallest one, so the pile only gets one smaller each time. Lists that are already in order are common, so programs should not always pick the first one.', 1],
  ['A list in which the first number is the middle one.', 'That is the best start that you can get: both piles are half as big.'],
  ['It takes the same time for every list, because the program always does the same steps.', 'The steps are the same, but the piles are not. How big is the pile after the first pick, if the first number is the smallest one?']], () => unlock(3));
$('invgo').addEventListener('click', () => {
  const v = $('inv').value; if (v === '') { tell($('invsay'), 'Type a number first.'); return; }
  if (+v === 16) { tell($('invsay'), 'You can count this while you join. When a number from the right row goes first, every number that is still waiting in the left row is bigger and stood before it. So you add all of them at once. For 100,000 pupils, this is thousands of times quicker than looking at each pair.', 'yes'); unlock(4); return; }
  tell($('invsay'), +v === 12 ? 'These are the pairs that stand the right way round. Count the other ones.' : +v === 28 ? 'That is the number of all pairs. In how many of them does the taller pupil stand in front?' : +v === 4 ? 'You compared only neighbours. A pair can also stand far apart.' : 'Go through the row from the front. For each pupil, how many pupils behind are shorter?', 'no');
});
quiz($('sureq'), [
  ['Row A is 1, 3 and row B is 2, 4', 'Q compares 1 with 2, and 3 with 4. The new row is 1, 2, 3, 4. That is right, but it was luck.'],
  ['Row A is 1, 2 and row B is 3, 4', 'Q compares 1 with 3, and 2 with 4. The new row is 1, 3, 2, 4. After 1 has its place, the 2 is at the front and should fight the 3.', 1],
  ['Row A is 1, 4 and row B is 2, 3', 'Q compares 1 with 2, and 4 with 3. The new row is 1, 2, 3, 4. That is right.'],
  ['Row A is 2, 4 and row B is 1, 3', 'Q compares 2 with 1, and 4 with 3. The new row is 1, 2, 3, 4. That is right.']]);

/* The sorting wall: 60 stripes, and one step for each comparison */
const c = $('wallpic'), g = c.getContext('2d'), N = 60; let bars, it = null, seen = 0, hot = [], frame = 0;
const less = function* (a, i, j) { hot = [i, j]; seen++; yield; return a[i] < a[j]; };
function* quickly(a, l, r, chance) { if (l >= r) return; if (chance) { const k = l + Math.floor(Math.random() * (r - l + 1)); [a[l], a[k]] = [a[k], a[l]]; } let m = l; for (let i = l + 1; i <= r; i++) if (yield* less(a, i, l)) { m++; [a[m], a[i]] = [a[i], a[m]]; } [a[l], a[m]] = [a[m], a[l]]; yield* quickly(a, l, m - 1, chance); yield* quickly(a, m + 1, r, chance); }
function* joining(a, l, r) { if (l >= r) return; const m = (l + r) >> 1; yield* joining(a, l, m); yield* joining(a, m + 1, r); let i = l, j = m + 1; while (i < j && j <= r) { if (yield* less(a, j, i)) { a.splice(i, 0, a.splice(j, 1)[0]); j++; } i++; } }
const WAY = { first: () => quickly(bars, 0, N - 1, false), chance: () => quickly(bars, 0, N - 1, true), join: () => joining(bars, 0, N - 1) };
function paint() { const w = 900 / N; g.fillStyle = '#17181c'; g.fillRect(0, 0, 900, 300); bars.forEach((v, i) => { g.fillStyle = it && hot.includes(i) ? '#fff' : `hsl(${v / N * 310} 82% 56%)`; const h = 40 + v / N * 250; g.fillRect(i * w + 1, 300 - h, w - 2, h); }); $('wallsay').textContent = `${num(seen)} comparisons${it ? '' : bars.every((v, i) => !i || bars[i - 1] < v) ? ', and everything is in order.' : '. Choose a way to sort it.'}`; }
function run() { frame = 0; if (!it) return; let k = 5; while (k-- && it) if (it.next().done) it = null; paint(); if (it) frame = requestAnimationFrame(run); }
const fill = l => { it = null; seen = 0; bars = l; paint(); }, line = Array.from({ length: N }, (_, i) => i);
$('mixup').addEventListener('click', () => fill(mixed(line))); $('ordered').addEventListener('click', () => fill(line.slice()));
document.querySelectorAll('[data-way]').forEach(b => b.addEventListener('click', () => { seen = 0; it = WAY[b.dataset.way](); if (!frame) frame = requestAnimationFrame(run); })); fill(mixed(line));

lockHints([
  ['Joining rows of 2 and 3 gives a row of 5, and it costs 2 + 3 − 1 = 4 battles. The new row can be joined again.', 'The erasers in a row pay again each time their row is joined. Which row should be joined only once?', 'Always join the two shortest rows that you have at the moment.'],
  [],
  ['Try it with 1, 2, 3, 4, 5. The program picks the 1. How many numbers are in the next pile?', 'The worst case is the one in which each pick is the smallest or the biggest one, as with Marcus.'],
  ['The first pupil is 6. Behind it, 3, 1, 2, 5 and 4 are shorter. That makes 5 pairs.', 'Do the same for the 3, the 8, the 1, the 7, the 2 and the 5. Then add up.']]);
start2(); tell($('say2'), 'Pick an eraser from each row.'); reset(); if (S.half) part2(1); if (S.solved) reveal();
})();
