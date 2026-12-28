/* Wrong DSA, Season 3, episode 3: binary search trees. Three boxes of books arrive, one each day, and every book walks to its own stand: smaller goes left, bigger goes right.
   The hall has only four rows, so the order of unpacking matters. Then readers borrow books, and another book must take the empty stand */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-3'), IMG = '../img/s3-3-';
const wrong = window.KIT.wall([
  ['road', IMG + 'road.jpg', 'Row five has fresh air and a bus stop.', 'Send a book to a row that the hall does not have.'],
  ['lost', IMG + 'lost.jpg', 'She followed the rule. The books did not.', 'Move a book to a stand where the rule is not true any more.'],
  ['hole', IMG + 'hole.jpg', 'He filled one empty stand, and got another one.', 'Move a book that has two branches below it.']], S, save);

/* number, title, and the box that it arrives in */
const BOOKS = [[133, 'Ghosts Who Queue', 1], [152, 'How to Stay Calm', 1], [398, 'Tales of a Lazy Crocodile', 2], [428, 'English for Cats', 0], [523, 'Too Many Stars', 1], [551, 'Why It Rains at Four', 1], [599, 'The Hippo Is Not Sorry', 2], [636, 'Your Cat Owns You', 0], [641, 'Forty Ways to Fry Rice', 0], [741, 'Draw a Straight Line', 2], [793, 'Card Tricks That Fail', 0], [796, 'Badminton in the Wind', 0], [912, 'Where Is Everything?', 2]];
const DAYS = ['Monday', 'Tuesday', 'Wednesday'], ROWS = 4, KEYS = BOOKS.map(b => b[0]), title = k => BOOKS.find(b => b[0] === k)[1], day = k => BOOKS.find(b => b[0] === k)[2];
const FACT = [['Free for everybody', 'The red-brick library opened on 12 November 1960. A businessman, Lee Kong Chian, had given $375,000 for it. He wanted it to be public and free.'], ['Not everybody liked it', 'Some people praised the red bricks. Others found the building clumsy.'], ['Books on wheels', 'The first library van was an old army bus. It could carry about 2,000 books in four languages.'], ['Why did the books stay in?', 'The shelves in the van leaned back a little, so that no book fell out in a bend.'], ['Fast readers', 'In six months of 1964, 877 children borrowed 16,081 books from the van. That is about 18 books each.'], ['Books in a taxi', 'In a big flood in 1969, the library van stopped. The staff put the books into taxis.'], ['Where are the bricks now?', 'The library closed in 2004. Some of its red bricks are in a garden wall of the Central Public Library.']];

/* A hall is a tree of stands: { k: number, l: left stand, r: right stand } */
const list = t => (t ? [...list(t.l), t.k, ...list(t.r)] : []);
const add = (t, k) => { const path = []; let at = t; while (at) { path.push(at); const side = k < at.k ? 'l' : 'r'; if (!at[side]) { at[side] = { k }; return path; } at = at[side]; } return path; };
const seek = (t, k) => { const path = []; let at = t; while (at) { path.push(at.k); if (at.k === k) return { path, found: true }; at = k < at.k ? at.l : at.r; } return { path, found: false }; };
const NS = 'http://www.w3.org/2000/svg', H = 66;
/* Draws a hall. all: every number that has a column, from small to big. So the stands are always in order from left to right */
function hall(box, t, all, rows, face) {
  const s = document.createElementNS(NS, 'svg'), out = [], x = k => (all.indexOf(k) + .5) / all.length * 100;
  s.setAttribute('viewBox', `0 0 100 ${rows * H}`); s.setAttribute('preserveAspectRatio', 'none'); s.setAttribute('aria-hidden', 'true');
  (function put(at, row, from, side) {
    if (!at) return;
    if (from) { const l = document.createElementNS(NS, 'line'); Object.entries({ x1: x(from.k), y1: (row - 1) * H + 28, x2: x(at.k), y2: row * H + 28 }).forEach(([a, v]) => l.setAttribute(a, v)); s.append(l); }
    const e = face(at.k); e.style.cssText = `--x:${x(at.k)}%;--y:${row * H + 6}px;--n:${all.length}`; if (!e.hasAttribute('aria-label')) e.setAttribute('aria-label', `${e.textContent}, row ${row + 1}${from ? `, on the ${side} of ${from.k}` : ''}`); out.push(e);
    put(at.l, row + 1, at, 'left'); put(at.r, row + 1, at, 'right');
  })(t, 0);
  box.style.height = rows * H + 'px'; box.replaceChildren(s, ...out);
}

/* Game 1 */
let tree, placed, path, state, hints = 0;
const today = () => DAYS.findIndex((d, i) => BOOKS.some(b => b[2] === i && !placed.includes(b[0])));
/* Can the books between two others still get a place in this many rows? The book from the earliest box always comes first */
const fits = (ks, rows) => { if (!ks.length) return true; if (!rows) return false; const d = Math.min(...ks.map(day)); return ks.some((k, i) => day(k) === d && fits(ks.slice(0, i), rows - 1) && fits(ks.slice(i + 1), rows - 1)); };
/* A good next book, or null if some book will not get a place any more */
function next() {
  const d = today(); let good = null, ok = true;
  (function look(t, ks, rows) {
    if (t) { const i = ks.indexOf(t.k); look(t.l, ks.slice(0, i), rows - 1); look(t.r, ks.slice(i + 1), rows - 1); return; }
    if (!fits(ks, rows)) { ok = false; return; }
    if (good === null) ks.forEach((k, i) => { if (good === null && day(k) === d && Math.min(...ks.map(day)) === d && fits(ks.slice(0, i), rows - 1) && fits(ks.slice(i + 1), rows - 1)) good = k; });
  })(tree, KEYS, ROWS);
  return ok ? good : null;
}
/* The first stand that has more books on one side than there are places */
function crowded() {
  let bad = null;
  (function look(t, ks, rows) { if (!t || bad) return; const i = ks.indexOf(t.k), room = 2 ** (rows - 1) - 1; [['left', ks.slice(0, i)], ['right', ks.slice(i + 1)]].forEach(([side, x]) => { if (!bad && x.length > room) bad = [t.k, side, x.length, room, rows - 1]; }); look(t.l, ks.slice(0, i), rows - 1); look(t.r, ks.slice(i + 1), rows - 1); })(tree, KEYS, ROWS);
  return bad;
}
function reset() { clearFail(); how.off(false); tree = null; placed = []; path = []; state = 'play'; draw(); tell($('say'), 'The hall is empty. The first book gets the first stand.'); }
function draw() {
  const d = today(), focus = document.activeElement && document.activeElement.closest('#boxes');
  $('boxes').replaceChildren(...DAYS.map((name, i) => {
    const s = el('section', null, i === d && state === 'play' ? 'now' : ''), r = el('div'); s.append(el('h3', name), r);
    BOOKS.filter(b => b[2] === i).forEach(([k, t]) => { const b = el('button'); b.append(el('b', k), el('span', t)); b.dataset.book = k; b.disabled = i !== d || placed.includes(k) || state !== 'play'; if (placed.includes(k)) { b.className = 'used'; b.setAttribute('aria-label', `${k}, ${t}, already unpacked`); } b.addEventListener('click', () => take(k)); r.append(b); });
    return s;
  }));
  if (focus) { const b = $('boxes').querySelector('button:not(:disabled)'); if (b) b.focus({ preventScroll: true }); }
  hall($('hall'), tree, KEYS, ROWS, k => el('span', k, path.includes(k) ? (k === path[path.length - 1] ? 'new' : 'way') : ''));
  $('left').textContent = placed.length ? `${placed.length} of ${KEYS.length} books have a stand.` : `${KEYS.length} books, and an empty hall.`;
  const f = FACT[Math.min(FACT.length - 1, Math.floor(placed.length / 2))]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1])); $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function take(k) {
  if (state !== 'play' || placed.includes(k) || day(k) !== today()) return; clearFail();
  const p = seek(tree, k).path, was = today();
  if (p.length >= ROWS) {
    const c = crowded(); state = 'lost'; path = p; draw(); wrong('road'); how.lost();
    tell($('say'), `The ${k} goes past ${p.join(', ')}, and then it needs a fifth row.${c ? ` Look at the ${c[0]}. There are ${c[2]} books for its ${c[1]} side, but ${c[4] === 1 ? 'one row has' : `${c[4]} rows have`} only ${c[3]} ${c[3] === 1 ? 'stand' : 'stands'} there.` : ' Which stand came too early?'}`, 'no', 'On the road');
    squarePic($('game'), IMG + 'road.jpg', ...PIC.road); return;
  }
  if (tree) add(tree, k); else tree = { k };
  placed.push(k); path = [...p, k];
  if (placed.length === KEYS.length) { state = 'won'; draw(); how.off(true); tell($('say'), `All ${KEYS.length} books have a stand. Nobody has to look at more than four books to find any of them. Read on.`, 'yes', 'They all fit'); part2(); return; }
  draw(); const steps = p.map(x => `${k < x ? 'smaller' : 'bigger'} than ${x}`), at = p[p.length - 1];
  tell($('say'), `${title(k)}: ${p.length ? `${k} is ${steps.join(', ')}. So it stands on the ${k < at ? 'left' : 'right'} of ${at}.` : `${k} stands at the door. Every reader will begin here.`}${today() !== was ? ` This box is empty. Here is the box from ${DAYS[today()]}.` : ''}`);
}
$('again').addEventListener('click', reset);
const PIC = {
  road: ['A bookstand with one book stands in the middle of a road in front of the red-brick library. A bus has stopped just before it. Irfan holds up one hand to stop the traffic. Devi reads the number on the book.', [['Irfan', 'Two more, and we need a bridge.', '3%', '3%', '47%', '35%'], ['Devi', 'At least it has a number.', '56%', '3%', '41%', '70%']]],
  lost: ['Mrs Pereira, with a sun hat and an oil lamp, looks tired and searches between the bookstands. The shining book that she wants stands right behind her. Devi folds her arms, and Kopi yawns.', [['Mrs Pereira', 'I began on Tuesday.', '3%', '3%', '44%', '55%'], ['Devi', 'It is Friday.', '60%', '3%', '34%', '70%']]],
  hole: ['Irfan proudly puts a book on an empty bookstand. Behind him, another bookstand is now empty, and two rows of stands behind it lead nowhere. Mrs Pereira has one hand over her eyes.', [['Irfan', 'Done!', '4%', '4%', '28%', '60%'], ['Mrs Pereira', 'Turn around, please. Quietly.', '50%', '3%', '46%', '70%']]] };
$('hint').addEventListener('click', () => {
  const n = next(), k = hints++;
  tell($('say'), n === null ? 'Mrs Pereira whispers: "One book will not get a stand any more. Start again, and count the books on both sides before you choose the first one."'
    : k % 3 === 0 ? 'Mrs Pereira whispers: "Below the first stand, there are three rows. On one side, they have 1, 2 and 4 stands. So how many books can one side have?"'
      : k % 3 === 1 ? 'Mrs Pereira whispers: "Read the labels on the other boxes too. Those books also need a stand."'
        : `Mrs Pereira whispers: "I would take the ${n} next. Count the books on both sides of it. Can you see why?"`);
  if (hints > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Thirteen books, and no traffic jam.', begin: reset, end: reset,
  *steps() {
    const go = (...a) => a.forEach(take);
    yield 'We put all 13 numbers in order in our heads, from all three boxes. The book in the middle is 599, but it only arrives on Wednesday. So we look for a book near the middle in the box from Monday.';
    go(636); yield 'That is 636. It has seven books on its left and five on its right. Three rows have 1 + 2 + 4 = 7 stands on each side, so it just fits.';
    go(428); yield 'Now the same on the left side. The seven books there are 133 to 599, and 428 is the one in the middle. It has three on each side.';
    go(793); yield 'On the right side, there are five books: 641, 741, 793, 796 and 912. We take 793, with two on each side.';
    go(641, 796); yield 'The 641 and the 796 are the only two that are left in this box. The box is empty.';
    go(152, 551); yield 'Tuesday. On the left of 428 are 133, 152 and 398, so we take the 152 first. On its right are 523, 551 and 599, so we take the 551 first.';
    go(133, 523); yield 'The 133 and the 523 find their stands by themselves, in the last row.';
    go(398, 599, 741, 912); return 'On Wednesday, the order does not matter any more. Each of the last four books has one stand that waits for it. Every time, we chose the first book for a side so that both of its own sides had enough room.';
  }
});

/* Game 2: a reader borrows a book, and one other book takes the empty stand. The hall begins as it was after the first game */
const START = [636, 428, 793, 641, 796, 152, 551, 133, 523, 398, 599, 741, 912], WHO = ['A girl in a school uniform', 'A man with a wet umbrella', 'A teacher', 'A very small boy'];
let t2, gap, turn, stuck;
const copy = t => (t ? { k: t.k, l: copy(t.l), r: copy(t.r) } : undefined);
const change = (t, k, to) => { if (!t) return t; if (t.k === k) return to(t); return { k: t.k, l: change(t.l, k, to), r: change(t.r, k, to) }; };
const node = (t, k) => (!t ? null : t.k === k ? t : node(t.l, k) || node(t.r, k));
const wants = () => [428, 793, 636, t2.k][turn];
function start2() { t2 = { k: START[0] }; START.slice(1).forEach(k => add(t2, k)); turn = 0; stuck = false; gap = wants(); }
function draw2() {
  const focus = document.activeElement && document.activeElement.closest('#hall2');
  hall($('hall2'), t2, list(t2), ROWS, k => { if (k === gap) { const e = el('span', '?', 'gap'); e.setAttribute('aria-label', 'The empty stand'); return e; } const b = el('button', k); b.title = title(k); b.disabled = gap === null || stuck; b.addEventListener('click', () => move(k)); return b; });
  if (focus) { const b = $('hall2').querySelector('button:not(:disabled)'); if (b) b.focus({ preventScroll: true }); }
  $('wish').textContent = gap === null ? 'Four readers went home with a book, and the rule is still true.' : `${WHO[turn]} borrows the ${gap}, ${title(gap)}. Which book moves to the empty stand?`;
  $('turns').textContent = gap === null ? '' : `Reader ${turn + 1} of 4`; $('back').hidden = !stuck; $('hint2').hidden = gap === null || stuck;
}
function move(k) {
  if (stuck || gap === null) return; clearFail(); const from = node(t2, k), g = gap;
  if (from.l && from.r) { stuck = true; draw2(); wrong('hole'); tell($('say2'), `The stand of ${k} is empty now, and it had a branch on each side. So the problem is the same as before, only in another place.`, 'no', 'Another empty stand'); squarePic($('game2'), IMG + 'hole.jpg', ...PIC.hole); return; }
  const up = from.l || from.r, now = change(change(t2, k, t => t.l || t.r || undefined), g, t => ({ k, l: t.l, r: t.r }));
  const lost = list(now).find(x => !seek(now, x).found);
  if (lost !== undefined) { stuck = true; draw2(); wrong('lost'); tell($('say2'), `The ${k} moves there, and then a reader looks for the ${lost}. At the ${k}, the reader goes ${lost < k ? 'left' : 'right'}, because ${lost} is ${lost < k ? 'smaller' : 'bigger'}. But the ${lost} is on the other side.`, 'no', 'Lost'); squarePic($('game2'), IMG + 'lost.jpg', ...PIC.lost); return; }
  t2 = now; turn++; gap = turn < 4 ? wants() : null; draw2();
  const same = `The ${k} takes the stand of the ${g}.${up ? ` The ${up.k} below it moves up by one row.` : ''} Every other book can still be found.`;
  if (gap === null) { tell($('say2'), same, 'yes', 'It works'); $('ask2').hidden = false; } else tell($('say2'), same, 'yes', 'It works');
}
$('back').addEventListener('click', () => { stuck = false; clearFail(); draw2(); tell($('say2'), 'The book is back on its old stand. Try another one.'); $('hall2').querySelector('button').focus({ preventScroll: true }); });
let h2 = 0; $('hint2').addEventListener('click', () => { const l = list(t2), i = l.indexOf(gap); tell($('say2'), ['Devi: "Everything on the left of the empty stand must be smaller than the new book, and everything on the right must be bigger."', 'Devi: "Say all the numbers from left to right. Where in this list is the empty stand?"', `Devi: "From left to right, I see ${l[i - 1]}, then the empty stand, and then ${l[i + 1]}. What happens if one of these two moves?"`][h2++ % 3]); });
quiz($('takeq'), [
  ['The book right below the empty stand, because it has the shortest way.', 'In the first hall, 428 was right below 636. On the first stand, it would have 551 and 599 on its left, and both are bigger.'],
  ['The nearest smaller number, or the nearest bigger number.', 'Nothing lies between it and the book that is gone. So all the others are still on the right side of it.', 1],
  ['Any book from the last row, because nothing hangs below it.', 'In the first hall, 912 was in the last row. On the first stand, everything on its right would be smaller than 912, so nobody would find those books.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* The box that is already in order */
const rowsOf = ks => { const L = new Map(), R = new Map(), first = ks[0]; let most = 1; for (const k of ks.slice(1)) { let at = first, n = 1; for (;;) { const m = k < at ? L : R; n++; if (!m.has(at)) { m.set(at, k); break; } at = m.get(at); } most = Math.max(most, n); } return most; };
const mix = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
quiz($('guess'), [
  ['About 10, because every stand halves what is left.', 'That is true if both sides of a stand have about the same number of books. Try it: the 1 stands at the door. Where does the 2 go? And the 3?'],
  ['500, because that is half of the books.', 'For a book from the middle of the set, that is right. But this reader wants the last one.'],
  ['1,000, because the hall is one long line.', 'Every new book is bigger than all the others, so it always goes right. No stand has anything on its left.', 1]], () => { $('grows').hidden = false; grow(); });
function grow() {
  const n = +$('many').value, best = Math.ceil(Math.log2(n + 1)), luck = rowsOf(mix(n)), w = [['In order, from small to big', n, 'bad'], ['Shuffled', luck, ''], ['The best order', best, '']];
  $('mv').textContent = num(n); $('ways').replaceChildren(...w.map(([t, v, c]) => { const d = el('div', null, c), b = el('i'); b.style.width = `${Math.max(1, v / n * 100)}%`; d.append(el('span', t), b, el('strong', num(v))); return d; }));
  $('growsay').textContent = n < 20 ? 'With so few books, a bad order does not hurt much. Add some more.' : `Shuffling did not give the best hall. But ${num(luck)} rows are much better than ${num(n)}, and nobody had to think.`;
}
$('many').addEventListener('input', grow); $('shuffle').addEventListener('click', grow);

sorter($('sort'), ['Left or Right', 'Something else'], [
  ['A shop keeps its prices in order. New ones come all day, and people ask for everything from $20 to $30.', 1, 'The prices stay in order while new ones arrive, and a part of the order is easy to read out.', 'Would a sorted list like it if new prices arrive all the time? And does a pigeonhole know what comes next to $20?'],
  ['A gate must know at once whether a card number is on the list.', 0, 'You know the exact number, and the order does not matter. Pigeonhole goes straight to it.', 'Does anybody need the numbers in order here?'],
  ['A list of old exam dates never changes, and you often look something up.', 0, 'Nothing new arrives. So sort it once, and then use Halve. A tree would only be more work.', 'What is the big advantage of the stands over one long shelf? Do you need it here?'],
  ['A game shows who is just above you and just below you, while new players join all the time.', 1, 'The nearest smaller and the nearest bigger number are easy to find, and new players only need one stand.', 'You need the neighbours in the order, and the order keeps changing. Which power can do both?'],
  ['A clinic always calls the most urgent patient next. Nobody asks for the whole order.', 0, 'You only need the one at the top. Most Urgent First does this with less work.', 'Do you need all the patients in order, or only the first one?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
const LQ = [[[320, 741, 428, 599, 551], 1, 'Go through it step by step: 320 is smaller, so all the others must be bigger than 320. Are they?'], [[912, 207, 636, 195, 551], 0, 'At the 207, the reader goes to the bigger numbers. Which numbers can come after that?'], [[133, 912, 207, 796, 551], 1, 'The numbers jump a lot, but that is allowed. After each number, check only whether the next ones are on the correct side.'], [[152, 640, 599, 610, 551], 0, 'At the 599, the reader goes to the smaller numbers. Which numbers can come after that?']];
$('lockq').append(...LQ.map(([l], i) => { const d = el('label', l.join(', ')), s = el('select'); s.id = 'lq' + i; [['', 'Choose'], ['1', 'This can be true'], ['0', 'This cannot be true']].forEach(([v, t]) => { const o = el('option', t); o.value = v; s.append(o); }); d.append(s); return d; }));
$('lockgo').addEventListener('click', () => {
  for (let i = 0; i < 4; i++) { const v = $('lq' + i).value, l = LQ[i][0].join(', '); if (v === '') { tell($('locksay'), `Choose an answer for ${l} first.`); return; } if (+v !== LQ[i][1]) { tell($('locksay'), `Look at ${l} again. ${LQ[i][2]}`, 'no'); return; } }
  tell($('locksay'), 'Each stand tells the reader what is still possible. After 207, everything must be bigger than 207. After 599, everything must be smaller than 599. The range only gets smaller, and never bigger again.', 'yes'); unlock(1);
});
$('code2').append(window.PYEDIT.editor({
  code: `# left[523] is the book on the left of 523. right[523] is the book on its right.
# If a stand is empty, the book is not in the dictionary.

def add(left, right, first, book):
    # Put a new book on its stand. first is the book at the door.
    here = first
    while here != book:
        side = ____ if book < here else ____
        if here not in side:
            side[here] = ____
        here = side[here]

def looks(left, right, first, book):
    # How many books does a reader look at to find this book? Give 0 if it is not there.
    here = first
    count = 1
    while here != book:
        side = left if book < here else right
        if here not in side:
            return ____
        here = side[here]
        count = ____
    return count

left = {}
right = {}
for book in [398, 741, 599]:
    add(left, right, 523, book)
print(left, right)
print(looks(left, right, 523, 599))`,
  check: `def _t(books):
    l, r = {}, {}
    for b in books[1:]:
        add(l, r, books[0], b)
    return l, r
_l, _r = _t([50, 30, 70])
assert (_l, _r) == ({50: 30}, {50: 70}), "add: with 50 at the door, 30 should be on its left and 70 on its right. Your dictionaries are left = " + str(_l) + " and right = " + str(_r) + "."
_b = [50, 30, 70, 60, 20, 40, 65, 80]
_l, _r = _t(_b)
assert _l == {50: 30, 30: 20, 70: 60} and _r == {50: 70, 30: 40, 60: 65, 70: 80}, "add: a test with 8 books puts some of them on the wrong stands: left = " + str(_l) + " and right = " + str(_r) + "."
add(_l, _r, 50, 65)
assert len(_l) + len(_r) == 7, "add: a book that is already there should not get a second stand."
for _k, _n in [(50, 1), (30, 2), (60, 3), (65, 4), (80, 3)]:
    assert looks(_l, _r, 50, _k) == _n, "looks: a test should need " + str(_n) + " for the book " + str(_k) + ", but your command says " + str(looks(_l, _r, 50, _k)) + "."
for _k in [10, 45, 66, 99]:
    assert looks(_l, _r, 50, _k) == 0, "looks: the book " + str(_k) + " is not there, so the answer should be 0. Your command says " + str(looks(_l, _r, 50, _k)) + "."
_l, _r = _t(list(range(1, 41)))
assert looks(_l, _r, 1, 40) == 40, "looks: with the books 1 to 40 in order, the last one should need 40."`,
  hints: ['side is one of the two dictionaries. If the new book is smaller than the book here, it goes to the left.', 'If the stand on this side is empty, the new book gets it. Then the loop goes there and stops, because here is now the same as book.', 'In looks, an empty stand means that the book is not in the library. If the stand is not empty, the reader looks at one more book.'],
  way: ['____', 'left', 'right', 'book', '0', 'count + 1'], win: 'Both commands walk the same way. One of them puts a book where the way ends, and the other one says that the book is not there. If the library has a book, it can only be on that way.' }, S.code2, v => { S.code2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['The book at the door, because it is the middle one.', 'The first book from the box always stands at the door, even if it is the smallest one.'],
  ['The numbers from left to right, because the rule puts every smaller book on the left.', 'At every stand, all the smaller books are on the left and all the bigger ones are on the right. So if you list them as in Episode 2, left branch, book, right branch, they are always in order.', 1],
  ['The number of rows, because both halls have the same seven books.', 'In order, seven books need seven rows. In the best order, they need three.'],
  ['The books with nothing below them, because they arrive last.', 'Unpack only 152, 428 and 636. In this order, only 636 has nothing below it. If 428 comes first, both others have nothing below them.']], () => unlock(3));
const SEVEN = [428, 152, 636, 133, 398, 551, 741], mini = (box, ks) => { const t = { k: ks[0] }; ks.slice(1).forEach(k => add(t, k)); drawMini(box, t); };
function drawMini(box, t) { const l = list(t), deep = x => (x ? 1 + Math.max(deep(x.l), deep(x.r)) : 0); hall(box, t, l, deep(t), k => el('span', k)); }
mini($('seven'), SEVEN);
$('waysgo').addEventListener('click', () => {
  const v = $('orders').value; if (v === '') { tell($('orderssay'), 'Type a number first.'); return; }
  if (+v === 80) { tell($('orderssay'), 'The 428 must come first. Each side has 2 possible orders. And then the two sides can be mixed: 3 of the 6 places belong to the left side, and there are 20 ways to choose them. That makes 20 × 2 × 2.', 'yes'); unlock(4); return; }
  tell($('orderssay'), +v === 4 ? 'You counted the orders inside each side: 2 × 2. But must one side be finished before the other one begins?' : +v === 8 ? 'You let one side finish before the other one begins. But you may also change sides after every book.' : +v === 20 ? 'That is how the two sides can be mixed. But each side also has more than one order.' : +v === 40 ? 'You are close. Is there only one side that has two orders?' : +v === 5040 ? 'That is every order of seven books. Most of them give a different hall.' : 'Which book must come first? After that, look at each side alone, and then at how the two sides can be mixed.', 'no');
});

/* Q is very sure */
drawMini($('hA'), { k: 523, l: { k: 398 }, r: { k: 741 } }); drawMini($('hB'), { k: 398, r: { k: 523, r: { k: 741 } } });
hall($('hC'), { k: 523, l: { k: 398 }, r: { k: 741, l: { k: 428 } } }, [398, 523, 428, 741], 3, k => el('span', k)); hall($('hD'), { k: 523, l: { k: 741 }, r: { k: 398 } }, [741, 523, 398], 2, k => el('span', k));
quiz($('sureq'), [
  ['Hall A', 'Here, Q finds nothing wrong, and there is nothing wrong. Every reader finds every book.'],
  ['Hall B', 'This hall is one long line, but the rule is true at every stand. All three books can be found.'],
  ['Hall C', '428 is smaller than 741, so Q is happy. But a reader who wants the 428 goes left at the 523 and never sees it. Everything on the right of 523 must be bigger than 523, and not only the next book.', 1],
  ['Hall D', 'This hall is wrong, but Q sees it at once: the 741 is on the left of the 523.']]);

/* A hall of your own */
const c = $('own'), g = c.getContext('2d'); let mine = [];
function paint() {
  const L = new Map(), R = new Map(), row = new Map(), from = new Map(); let most = 0;
  mine.forEach((k, i) => { let at = mine[0], n = 0; if (i) for (;;) { const m = k < at ? L : R; n++; if (!m.has(at)) { m.set(at, k); from.set(k, at); break; } at = m.get(at); } row.set(k, n); most = Math.max(most, n + 1); });
  const gapY = Math.min(58, 400 / Math.max(1, most - 1)), y = k => 28 + row.get(k) * gapY, size = Math.max(3.5, Math.min(12, gapY * .42));
  g.fillStyle = '#fff6df'; g.fillRect(0, 0, 900, 460); g.lineWidth = Math.max(1.5, size / 3.5); g.strokeStyle = '#17181c';
  from.forEach((p, k) => { g.beginPath(); g.moveTo(p, y(p)); g.lineTo(k, y(k)); g.stroke(); });
  mine.forEach((k, i) => { g.beginPath(); g.arc(k, y(k), size, 0, 7); g.fillStyle = `hsl(${k / 900 * 300} 75% 52%)`; g.fill(); if (i === mine.length - 1) g.stroke(); });
  const best = Math.ceil(Math.log2(mine.length + 1));
  $('ownsay').textContent = mine.length ? `${num(mine.length)} ${mine.length === 1 ? 'book' : 'books'} in ${num(most)} ${most === 1 ? 'row' : 'rows'}. The best hall would have ${best}.` : 'The hall is empty. Touch it to put in a book.';
}
const put = x => { const k = Math.round(Math.max(14, Math.min(886, x)) * 100) / 100; if (mine.length < 600 && !mine.includes(k)) mine.push(k); };
c.addEventListener('click', e => { const r = c.getBoundingClientRect(); put((e.clientX - r.left) / r.width * 900); paint(); });
$('chance').addEventListener('click', () => { for (let i = 0; i < 50; i++) put(14 + Math.random() * 872); paint(); });
$('inorder').addEventListener('click', () => { const top = mine.length ? Math.max(...mine) : 14, step = (886 - top) / 21; if (step > .5) for (let i = 1; i <= 20; i++) put(top + step * i); paint(); });
$('empty').addEventListener('click', () => { mine = []; paint(); }); paint();

lockHints([
  ['Read the first number. Is 551 smaller or bigger? Then all the later numbers must be on the same side.', 'Do this again at every number. One number on the wrong side is enough, and then the list cannot be true.'],
  [],
  ['Try it with three books: 152, 428 and 636. Unpack them in two different orders, and draw both halls.', 'What did the card from Episode 2 give you when the part itself came between its branches?'],
  ['The 428 must come first. The 152 must come before the 133 and the 398. What about the 133 and the 398: does their order matter?', 'Each side has 2 orders. Now you have three books from the left and three from the right. In how many ways can you mix them, if each side keeps its own order?', 'Choose which 3 of the 6 places belong to the left side. There are 20 ways. Now put everything together.']]);
start2(); draw2(); tell($('say2'), 'The number in the empty stand is gone. Everybody must still find all the other books with the same rule.'); reset(); if (S.half) part2(1); if (S.solved) reveal();
})();
