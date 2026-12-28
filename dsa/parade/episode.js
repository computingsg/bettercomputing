/* Wrong DSA, Season 3, episode 1: linked lists. The reader walks along a parade in which each group knows only who is behind it, and writes new cards
   without losing anybody. Then four orders turn the whole parade around */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints, lines } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-1'), IMG = '../img/s3-1-';
const wrong = window.KIT.wall([
  ['lost', IMG + 'lost.jpg', 'Nobody had them on a card. They have reached the beach.', 'Let half of the parade walk away.'],
  ['loop', IMG + 'loop.jpg', 'The parade follows itself. The satay man would like to go home.', 'Send the parade round in a circle.'],
  ['late', IMG + 'late.jpg', 'The lion is ready. Everybody else is asleep.', 'Run out of tickets.']], S, save);

/* The parade. Group 10 is the Lion, which waits beside the reader. next[i] is the group on the card of group i */
const G = ['Bull', 'Flags', 'Drums', 'Stilts', 'Float', 'Clowns', 'Big Heads', 'Jugglers', 'Unicycles', 'Dragon', 'Lion'], LION = 10, FLOAT = 4, NOBODY = -1, EMPTY = -2, TICKETS = 14, GOAL = [0, 1, 2, 10, 3, 5, 7, 6, 8, 9];
const the = i => `the ${G[i]}`, The = i => `The ${G[i]}`, card = i => (i === EMPTY ? 'empty' : i === NOBODY ? 'nobody' : G[i]);
const FACT = [['A quiet new year', 'In 1972, Singapore banned firecrackers, because people had died and many were hurt. The next new year needed something else that was loud and colourful.'], ['Eleven in the morning', 'The first Chingay parade began at 11 am on 4 February 1973. About 2,000 people performed on a route of eight kilometres.'], ['A bull in front', 'It was the Year of the Ox, so a statue of a bull led the parade.'], ['On stilts and on one wheel', 'There were lion dancers, jugglers, clowns with very big heads, people on stilts and people on unicycles.'], ['A famous duck', 'Donald Duck came to the second parade, in 1974.'], ['Everybody joins in', 'In 1976, Malay and Indian groups performed too. Since then, the parade has belonged to everybody.'], ['Into the night', 'The first Chingay parade at night was in 1990.'], ['A very big lion', 'In 1991, Chingay had the largest dancing lion in the world.']];
let next, at, hand, used, state, seen = [0, LION], hints = 0;
const walk = i => { const o = []; while (i >= 0 && !o.includes(i)) { o.push(i); i = next[i]; } return { list: o, loop: i >= 0 }; };
const inside = i => walk(0).list.includes(i), see = i => { if (i >= 0 && !seen.includes(i)) seen.push(i); };
/* Who is lost: everybody whom you cannot reach from the first group, from your hand or from the late Lion. The Float may leave */
function gone() { const all = new Set(walk(0).list); if (hand !== null) walk(hand).list.forEach(i => all.add(i)); if (!all.has(LION)) walk(LION).list.forEach(i => all.add(i)); return G.map((_, i) => i).filter(i => i !== FLOAT && i !== LION && !all.has(i)); }
const jobs = () => { const l = walk(0).list, a = (x, y) => l.indexOf(y) >= 0 && l.indexOf(y) === l.indexOf(x) + 1; return [a(2, LION), !l.includes(FLOAT) && l.length > 4, a(7, 6)]; };
function reset() { clearFail(); how.off(false); next = [1, 2, 3, 4, 5, 6, 7, 8, 9, NOBODY, EMPTY]; at = 0; hand = null; used = 0; state = 'play'; draw(); tell($('say'), 'You stand at the Bull, which is the first group. The Lion is beside you.'); }

function draw() {
  const l = walk(0).list, known = []; for (const i of l) { known.push(i); if (!seen.includes(i)) break; }
  const last = known[known.length - 1], open = !seen.includes(last);
  $('chain').replaceChildren(...known.map(i => { const c = el('li', G[i], `${i === at ? 'at' : ''} ${i === hand ? 'held' : ''} ${i === LION ? 'lion' : ''}`); if (i === at) c.append(el('small', 'you')); else if (i === hand) c.append(el('small', 'in your hand')); return c; }), ...(open ? [el('li', '?', 'dark')] : [el('li', 'nobody', 'end')]));
  $('todo').replaceChildren(...['The Lion walks right behind the Drums.', 'The Float has left the parade.', 'The Jugglers walk before the Big Heads.'].map((t, k) => el('li', t, jobs()[k] ? 'ok' : '')));
  /* The groups whose cards you can write now, and the names that you can see */
  const who = [[at, 'You stand at']]; if (hand !== null && hand !== at) who.push([hand, 'In your hand']); if (!inside(LION) && at !== LION && hand !== LION) who.push([LION, 'Beside you']);
  const sight = [...new Set(who.flatMap(([i]) => [i, next[i]]).concat(hand === null ? [] : [hand]))].filter(i => i >= 0).sort((a, b) => GOAL.indexOf(a) - GOAL.indexOf(b));
  $('desk').replaceChildren(...who.map(([i, where]) => {
    const d = el('div', null, i === LION ? 'lion' : i === at ? 'at' : 'held'), row = el('div', null, 'names');
    d.append(el('small', where), el('b', G[i]), el('p', `Behind me: ${card(next[i])}`, 'cardline'));
    if (state === 'play') { row.append(...sight.filter(t => t !== i && t !== next[i]).map(t => { const b = el('button', G[t]); b.setAttribute('aria-label', `Write ${G[t]} on the card of ${the(i)}`); b.addEventListener('click', () => write(i, t)); return b; })); d.append(el('span', 'Write a new name:', 'lbl'), row); }
    return d;
  }));
  const b = next[at], play = state === 'play';
  $('step').disabled = !play || b < 0; $('hold').disabled = !play || b < 0 || b === hand; $('drop').disabled = !play || hand === null; $('front').disabled = !play || at === 0;
  $('step').textContent = b < 0 ? 'Nobody is behind this group' : `Go to ${the(b)}`; $('hold').textContent = b < 0 ? 'Hold the group behind' : `Hold ${the(b)}`;
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  const f = FACT[Math.min(FACT.length - 1, Math.floor(used / 2))]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1])); $('again').className = play ? 'plain' : 'go'; $('hint').hidden = !play;
}
function check(text) {
  const w = walk(0), lost = gone();
  if (w.loop) { lose('loop', `The parade walks in a circle now, because ${the(w.list[w.list.length - 1])} ${verb(w.list[w.list.length - 1])} ${the(next[w.list[w.list.length - 1]])} on the card.`, 'Round and round'); return; }
  if (lost.length) { lose('lost', `${The(lost[0])} ${lost.length > 1 ? `and ${lost.length === 2 ? the(lost[1]) : `${lost.length - 1} more groups`} are` : 'group is'} on nobody's card any more, and nobody holds them. They walk away. What could you do before you change that card?`, 'They are gone'); return; }
  if (w.list.join() === GOAL.join()) { win(); return; }
  if (used >= TICKETS) { lose('late', 'The tickets are gone, and the parade must begin. Look at the cards again: which way have you walked twice?', 'Out of tickets'); return; }
  draw(); tell($('say'), text);
}
const verb = i => (/s$/.test(G[i]) ? 'have' : 'has');
function write(i, t) {
  if (state !== 'play') return; clearFail(); next[i] = t; used++; see(i); check(`${The(i)} now ${verb(i)} ${the(t)} on the card.`);
}
$('step').addEventListener('click', () => { clearFail(); at = next[at]; used++; see(at); check(next[at] < 0 ? `You stand at ${the(at)}. ${at === LION ? 'Its card is empty.' : 'This is the last group.'}` : `You stand at ${the(at)}. The card says: ${G[next[at]]}.`); });
$('hold').addEventListener('click', () => { clearFail(); hand = next[at]; see(hand); check(`You hold ${the(hand)} by the hand. ${hand === LION && next[hand] === EMPTY ? 'Its card is empty.' : next[hand] < 0 ? 'Nobody walks behind.' : `The card says: ${G[next[hand]]}.`}`); });
$('drop').addEventListener('click', () => { clearFail(); const h = hand; hand = null; check(h === FLOAT && !inside(FLOAT) ? 'The Float rolls away to the garage. That was the plan.' : `You let go of ${the(h)}. Somebody still has this group on a card, so nothing happens.`); });
$('front').addEventListener('click', () => { clearFail(); at = 0; check('You run back to the front along the pavement. That costs nothing, but the way along the parade does.'); });
$('again').addEventListener('click', reset);
function win() { state = 'won'; hand = null; draw(); how.off(true); tell($('say'), `The parade is ready, and you did not lose anybody. You used ${num(used)} tickets.${used > 11 ? ' It can be done with 11.' : ' Nobody can do it with fewer.'} Only six groups got a new card, and all the others noticed nothing. Read on.`, 'yes', 'Off they go'); part2(); }
const PIC = {
  lost: ['Half of the parade has walked into the sea and goes on playing in the water. Devi runs after them, and Irfan holds his head.', [['Devi', 'Come back! Wrong way!', '3%', '3%', '44%', '47%'], ['Irfan', 'Nobody told them who to follow.', '54%', '3%', '43%', '56%']]],
  loop: ['The parade walks in a small circle around a satay cart, and the lion bites the shirt of the drummer in front. Devi and the two Irfans are dizzy, and Kopi runs away with a satay stick.', [['Devi', 'Have they passed us already?', '3%', '3%', '44%', '28%'], ['Irfan', 'Nine times.', '62%', '3%', '34%', '74%']]],
  late: ['Late at night, the lion arrives in an empty street full of confetti and strikes a pose. Devi and Irfan sleep back to back, and Miss Chua sleeps on her broom.', [['Lion', 'Ta-daa! Hello? Anybody?', '4%', '3%', '50%', '40%']]] };
function lose(k, text, title) { state = 'lost'; draw(); wrong(k); how.lost(); tell($('say'), text, 'no', title); squarePic($('game'), IMG + k + '.jpg', ...PIC[k]); }
$('hint').addEventListener('click', () => {
  const j = jobs(), t = !j[0] ? ['Irfan: "If the Drums get a new card, who still knows the Stilts? Write that down somewhere first."', 'Irfan: "The Lion\'s own card is empty. Begin with that one, when you stand at the Drums."']
    : !j[1] ? ['Irfan: "To take somebody out, change the card of the group in front. So do not walk too far."', 'Irfan: "Stand at the Stilts and hold the Float. Then you can read the Float\'s card too."']
      : ['Irfan: "Do not try to swap them. Take the Big Heads out, and bring them in again one place later."', 'Irfan: "Stand at the Clowns and hold the Big Heads. The Clowns get the Jugglers on their card. Then treat the Big Heads like a late lion."'];
  tell($('say'), t[hints++ % 2]); if (hints > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Twelve tickets, and nobody was lost.', begin: reset, end: reset,
  *steps() {
    const go = n => { while (n--) $('step').click(); };
    yield 'We walk along the parade once, and do each job when we stand at the group in front of it.';
    go(2); yield 'We stand at the Drums. Their card is the only one that names the Stilts. So we do not touch it yet.';
    write(LION, 3); yield 'First, the Lion gets the Stilts on its card. Now two cards name the Stilts, and they are safe.';
    write(2, LION); yield 'Now the Drums can get the Lion on their card. The first job is done, with two new cards.';
    go(2); yield 'We stand at the Stilts, right in front of the Float. We stop here, because only the card of the Stilts can take the Float out.';
    $('hold').click(); yield 'We hold the Float. Its card says who comes after it: the Clowns.';
    write(3, 5); $('drop').click(); yield 'The Stilts get the Clowns on their card. Now nobody needs the Float, and we let it go. One new card was enough.';
    go(1); $('hold').click(); yield 'We stand at the Clowns and hold the Big Heads. As long as we hold them, they cannot get lost.';
    write(5, 7); go(1); yield 'The Clowns get the Jugglers on their card, and we go to the Jugglers. The Big Heads are out of the line, but they are in our hand.';
    write(6, 8); yield 'Now it is the same as with the Lion. The Big Heads get the Unicycles on their card first.';
    write(7, 6); return 'And the Jugglers get the Big Heads. All three jobs are done.';
  }
});

/* Part 2: four orders that turn the parade around */
const ORDERS = ['Irfan takes the group behind this one by the hand.', 'Write on the card of this group: the group in Devi\'s hand.', 'Devi takes this group by the hand, and lets go of the other one.', 'Go to the group in Irfan\'s hand.'], order = lines($('orders'), ORDERS, [1, 3, 2, 0]), F = ['Bull', 'Flags', 'Drums', 'Lion', 'Dragon'];
function run(o) {
  const n = [1, 2, 3, 4, -1], log = []; let here = 0, d = -1, r = -1;
  const from = i => { const l = []; while (i >= 0 && !l.includes(i)) { l.push(i); i = n[i]; } return [l, i]; };
  while (here >= 0 && log.length < 6) {
    const first = here;
    for (const k of o) {
      if (k === 0) r = here < 0 ? -1 : n[here]; else if (k === 1) { if (here >= 0) n[here] = d; } else if (k === 2) d = here; else here = r;
      const all = new Set([...from(d)[0], ...from(r)[0], ...from(here)[0]]), miss = [0, 1, 2, 3, 4].filter(i => !all.has(i));
      if (miss.length) { log.push([first, d, r, n.slice()]); return { log, lost: miss, k }; }
      const c = [d, r, here].map(i => from(i)).find(x => x[1] >= 0); if (c) { log.push([first, d, r, n.slice()]); return { log, loop: c[0][c[0].length - 1], to: c[1], k }; }
    }
    log.push([first, d, r, n.slice()]);
  }
  return { log, ok: from(d)[0].join() === '4,3,2,1,0', stop: here < 0 };
}
function table(log) {
  const path = (i, n) => { const o = []; while (i >= 0 && !o.includes(i)) { o.push(i); i = n[i]; } return o.map(x => F[x]).join(' → ') || 'nobody'; }, t = el('table', null, 'tab7'), h = el('tr'); h.append(...['Round', 'From Devi\'s hand', 'From Irfan\'s hand'].map(x => el('th', x)));
  t.append(h, ...log.map(([a, d, r, n], i) => { const w = el('tr'); w.append(el('th', `${i + 1}, ${F[a]}`), el('td', path(d, n)), el('td', path(r, n))); return w; })); const s = el('div', null, 'scroll'); s.append(t); return s;
}
$('turn').addEventListener('click', () => {
  clearFail(); const r = run(order()); $('rounds').replaceChildren(table(r.log));
  if (r.ok) { S.turned = 1; save(); tell($('say2'), 'After five rounds, the Dragon is first and the Bull is last. Each card was written once, and nobody had to move to another place.', 'yes', 'Turned around'); $('ask2').hidden = false; return; }
  if (r.lost) { wrong('lost'); tell($('say2'), `Round ${r.log.length}: "${ORDERS[r.k]}" After this, nobody holds ${r.lost.map(i => `the ${F[i]}`).join(', ')}, and nobody has ${r.lost.length > 1 ? 'them' : 'this group'} on a card.`, 'no', 'Somebody is gone'); squarePic($('game2'), IMG + 'lost.jpg', ...PIC.lost); return; }
  if (r.loop !== undefined) { wrong('loop'); tell($('say2'), `Round ${r.log.length}: the ${F[r.loop]} ${verb(G.indexOf(F[r.loop]))} the ${F[r.to]} on the card, and this makes a circle.`, 'no', 'Round and round'); squarePic($('game2'), IMG + 'loop.jpg', ...PIC.loop); return; }
  tell($('say2'), r.stop ? 'It stopped after the first group. Irfan\'s hand was still empty when you wanted to go there.' : 'Nothing has turned around yet.', 'no', 'Not yet');
});
let h2 = 0; $('hint2').addEventListener('click', () => tell($('say2'), ['Devi: "As soon as you write on a card, the old name is gone. Who still needs that name?"', 'Devi: "I must hold the group in front while you write its name. So I can only take the new one after that."', 'Devi: "Irfan first, then the card, then me, and then we go on."'][h2++ % 3]));
quiz($('noteq'), [
  ['It can stay as it is, because the Bull is still a part of the parade.', 'Begin at the Bull and read its card: nobody is behind it. So the parade would have only one group.'],
  ['The group in Irfan\'s hand, because he is always one step ahead.', 'At the end, nobody is behind the last group. So Irfan\'s hand is empty.'],
  ['The group in Devi\'s hand, because that is the last one that was turned.', 'She holds the Dragon, and from there you get to everybody. If you forget this note, all the cards are right, and still nobody finds the parade.', 1]], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* Numbers or cards */
sorter($('guess'), ['Numbers', 'Cards'], [
  ['A late group must walk at the very front.', 0, 'One new card, and a new note for Miss Chua. With numbers, all 101 groups need a new one.', 'With numbers, the late group is number 1. What happens to the old number 1, and to number 2?'],
  ['Somebody asks: "Who is group 50?"', 1, 'One look is enough. With cards, you start at the front and walk 49 steps.', 'With cards, nobody knows that they are group 50. How do you find them?'],
  ['You stand beside group 50. A new group must walk right behind it.', 0, 'Two cards, and you are finished. With numbers, group 51 and everybody behind it need new ones.', 'You are already at the right place. How many cards do you write, and how many numbers?']], () => { $('bars3').hidden = false; bars(); });
function bars() {
  const k = +$('place').value, w = [['New numbers on the backs', 102 - k, 'numbers'], ['Cards, if you already stand there', 2, 'cards'], ['Cards, if you begin at the front', k < 2 ? 2 : k, 'steps and cards']]; $('kv').textContent = k;
  $('ways').replaceChildren(...w.map(([t, n, u], i) => { const d = el('div', null, i === 1 ? 'tree' : ''), b = el('i'); b.style.width = `${Math.max(1.5, n / 101 * 100)}%`; d.append(el('span', t), b, el('strong', `${n} ${n === 1 ? u.replace(/s$/, '') : u}`)); return d; }));
  $('waysay').textContent = k < 34 ? 'Near the front, cards win, even if you have to walk there.' : k < 68 ? 'In the middle, walking costs about as much as new numbers. Cards win only if you are already there.' : 'Near the end, only a few groups need new numbers, and the walk is long.';
}
$('place').addEventListener('input', bars);

sorter($('sort'), ['Hand to Hand', 'Something else'], [
  ['A music app plays a long list. You often add a song right after the one that is playing now.', 1, 'You are already at the place. Two cards change, and the rest of the list stays as it is.', 'Do you have to look for the place first?'],
  ['A quiz has 50 questions, and students jump to question 37, then to 12, and then to 45.', 0, 'A list with numbers goes there at once. With cards, each jump begins at the front.', 'How would you get to question 37 with cards?'],
  ['Look for a name in a phone book by opening it in the middle, again and again.', 0, 'Halve needs to jump to the middle. With cards, you would have to walk there.', 'What does Halve need to do with one step?'],
  ['A pile of plates: the newest one always comes off first.', 1, 'You can build Stack Up from cards. Only the note about the first one changes, and the pile can grow as long as you like.', 'At which place do you put things in and take them out? Do you have to look for it?'],
  ['A text editor keeps every line of a long story, and you write new lines in the middle.', 1, 'The cursor is already there, so the lines after it do not have to move. Real editors use cleverer mixtures of the same idea.', 'What happens to all the later lines if every line has a number?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save), LK = [[1, 'Lion', 6], [2, 'Rope', '-'], [3, 'Drum', 8], [4, 'free', ''], [5, 'Flag', 3], [6, 'Gong', 2], [7, 'free', ''], [8, 'Stilts', 1]];
{ const h = el('tr'); h.append(...['Locker', 'Thing', 'Next locker'].map(t => el('th', t))); $('lockers').append(h, ...LK.map(x => { const r = el('tr'); r.append(el('td', String(x[0])), el('td', x[1]), el('td', x[2] === '-' ? 'none' : String(x[2]))); return r; })); }
const LQ = [['In which locker is the last thing?', 2, 'Start at locker 5 and follow the numbers until there is no next locker.'], ['The Stilts are taken out. Which number must locker 3 show now?', 1, 'Who came after the Stilts? Look at the card in locker 8.'], ['A Kite goes into locker 4, right behind the Lion. Which number must locker 4 show?', 6, 'The Kite takes over the number that the Lion had until now.']];
$('lockq').append(...LQ.map(([t], i) => { const l = el('label', t), n = el('input'); n.type = 'number'; n.id = 'lq' + i; n.inputMode = 'numeric'; l.append(n); return l; }));
$('lockgo').addEventListener('click', () => {
  for (let i = 0; i < 3; i++) { const v = $('lq' + i).value; if (v === '') { tell($('locksay'), `"${LQ[i][0]}" still needs an answer.`); return; } if (+v !== LQ[i][1]) { tell($('locksay'), `"${LQ[i][0]}" It is not ${v}. ${LQ[i][2]}`, 'no'); return; } }
  tell($('locksay'), 'Flag, Drum, Stilts, Lion, Gong, Rope. The things never moved, and only numbers changed. In this way, the memory of a computer can use any free place.', 'yes'); unlock(1);
});
$('code2').append(window.PYEDIT.editor({
  code: `def join(behind, here, new):
    # Bring in new, right behind here. You need two lines.
    ____
    ____

def leave(behind, here):
    # Take out the group behind here. One line is enough.
    ____

parade = {"Bull": "Flags", "Flags": "Drums", "Drums": None}
join(parade, "Flags", "Lion")
print(parade)
leave(parade, "Bull")
print(parade)`,
  check: `def _p(*names):
    return {a: b for a, b in zip(names, list(names[1:]) + [None])}
def _w(d, start):
    out = []
    while start is not None and len(out) < 20:
        out.append(start)
        start = d.get(start, "?")
    return out
_a = _p("A", "B", "C")
join(_a, "A", "X")
assert _a.get("X") != "X", "X now has itself on its card. Which line reads the old card, and is it still there at that moment?"
assert _w(_a, "A") == ["A", "X", "B", "C"], "join: X should come between A and B, but the parade is now " + ", ".join(map(str, _w(_a, "A"))) + "."
join(_a, "C", "Z")
assert _w(_a, "A") == ["A", "X", "B", "C", "Z"], "join: it should also work behind the last group."
_b = _p("A", "B", "C", "D")
leave(_b, "A")
assert _w(_b, "A") == ["A", "C", "D"], "leave: without B, the parade should be A, C, D, but it is " + ", ".join(map(str, _w(_b, "A"))) + "."
leave(_b, "C")
assert _w(_b, "A") == ["A", "C"], "leave: it should also work if the last group leaves."`,
  hints: ['Think of the Lion. Which card did you write first, and why?', 'The new group gets the name that is on the card of here: behind[new] = behind[here].', 'For leave, look twice: behind[here] is the group that leaves. What is on its card?'],
  way: ['____', 'behind[new] = behind[here]', 'behind[here] = new', 'behind[here] = behind[behind[here]]'], win: 'The same three moves as in the parade. The order of the two lines in join is what keeps everybody together.' }, S.code2, v => { S.code2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['You can jump to the group in the middle with one step. In return, every group has to keep more.', 'Each card still names only a neighbour. To get to the middle, you have to walk.'],
  ['You can bring in a group and leave the cards of its neighbours as they are.', 'It is the opposite. The group in front and the group behind must both write a new name.'],
  ['You can take out a group without walking from the front. In return, each change needs more cards.', 'The group itself knows both neighbours. But every change must keep two cards right on each side, and that is easy to forget.', 1],
  ['You find a group by its name in half of the steps, because you can also start at the end.', 'You do not know at which end the group is nearer. In the worst case, you still look at all of them.']], () => unlock(3));
{ const NS = 'http://www.w3.org/2000/svg', s = document.querySelector('.lolly'), mk = (t, o, x) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); if (x) e.textContent = x; s.append(e); };
  for (let i = 0; i < 23; i++) mk('circle', { cx: 14 + i * 14, cy: 95, r: 5.5, class: i ? 'dot' : 'dot first' }); for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5; mk('circle', { cx: 412 + Math.cos(a) * 72, cy: 95 + Math.sin(a) * 72, r: 7.5, class: 'dot ring' }); } mk('text', { x: 168, y: 72 }, '23 groups'); mk('text', { x: 412, y: 101 }, '10 groups'); }
$('meetgo').addEventListener('click', () => {
  const v = $('meet').value; if (v === '') { tell($('meetsay'), 'Type a number first.'); return; }
  if (+v === 30) { tell($('meetsay'), 'After 23 minutes, Devi is in the circle too. From then on, they meet whenever Irfan is ahead by full rounds, and every minute he gets one more group ahead. The first full number of rounds after minute 23 is at 30. A program finds circles in this way with only two hands, however long the parade is. If Irfan reaches the end instead, there is no circle.', 'yes'); unlock(4); return; }
  tell($('meetsay'), +v < 23 ? `After ${num(+v)} ${+v === 1 ? 'minute' : 'minutes'}, Devi is still among the first 23 groups. Irfan is ahead of her, and he cannot come back there.` : +v === 23 ? 'Now Devi has just come into the circle. Where is Irfan? He is 23 groups ahead of her, and the circle has 10.' : +v % 10 ? `After ${num(+v)} minutes, Irfan is ${num(+v)} groups ahead. Is that a full number of rounds in a circle of 10?` : 'They meet at that moment too, but it is not the first time.', 'no');
});
quiz($('sureq'), [
  ['For the first group, because Miss Chua\'s note names it.', 'It works. The first group becomes a copy of the second one, and the note still leads to the right place.'],
  ['For the last group, because nobody is behind it.', 'There is nothing to copy, and the group in front still has this group on its card. For that one, you need the group in front. Q did not test the end of the parade.', 1],
  ['For a group in the middle, because two groups then have the same name.', 'Only for a moment. As soon as the group behind has gone home, the name is there only once.'],
  ['For none of them, because the copy is always the same as the original.', 'Try it with a parade of one single group. Whom does Q copy?']]);

/* The dragon: every piece follows the one in front of it */
const c = $('dragon'), x = c.getContext('2d'), GAP = 30; let P = Array.from({ length: S.long || 14 }, (_, i) => [450 - i * GAP, 210]), aim = [560, 180], live = false;
function piece([a, b], r, col) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fillStyle = col; x.fill(); x.lineWidth = 5; x.strokeStyle = '#17181c'; x.stroke(); }
function paint() {
  x.clearRect(0, 0, c.width, c.height); for (let i = P.length - 1; i > 0; i--) piece(P[i], Math.max(12, 25 - i * .5), i % 2 ? '#ffc42e' : '#e2352f');
  const [a, b] = P[0], t = Math.atan2(aim[1] - b, aim[0] - a) || 0; x.save(); x.translate(a, b); x.rotate(t); if (Math.abs(t) > Math.PI / 2) x.scale(1, -1); x.lineWidth = 5; x.strokeStyle = '#17181c';
  x.fillStyle = '#ffc42e'; [[-20, -26, -34, -50], [2, -30, -4, -56]].forEach(([p, q, r, s]) => { x.beginPath(); x.moveTo(p - 8, q + 6); x.lineTo(r, s); x.lineTo(p + 10, q + 2); x.closePath(); x.fill(); x.stroke(); });
  x.fillStyle = '#e2352f'; x.beginPath(); x.ellipse(0, 0, 40, 31, 0, 0, 7); x.fill(); x.stroke(); x.beginPath(); x.ellipse(34, 8, 20, 15, 0, 0, 7); x.fill(); x.stroke(); piece([10, -14], 11, '#fff'); piece([13, -14], 3, '#17181c'); x.restore();
}
function move() {
  const h = P[0], d = Math.hypot(aim[0] - h[0], aim[1] - h[1]), v = Math.min(d, 9); if (d > 1) { h[0] += (aim[0] - h[0]) / d * v; h[1] += (aim[1] - h[1]) / d * v; }
  for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i], e = Math.hypot(a[0] - b[0], a[1] - b[1]); if (e > GAP) { b[0] = a[0] + (b[0] - a[0]) / e * GAP; b[1] = a[1] + (b[1] - a[1]) / e * GAP; } }
  paint(); if (d > 1) requestAnimationFrame(move); else live = false;
}
const go = (a, b) => { aim = [Math.max(40, Math.min(860, a)), Math.max(50, Math.min(380, b))]; if (!live) { live = true; requestAnimationFrame(move); } };
c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); go((e.clientX - r.left) / r.width * 900, (e.clientY - r.top) / r.height * 420); }); c.addEventListener('pointerdown', e => { const r = c.getBoundingClientRect(); go((e.clientX - r.left) / r.width * 900, (e.clientY - r.top) / r.height * 420); });
c.addEventListener('keydown', e => { const d = { ArrowLeft: [-90, 0], ArrowRight: [90, 0], ArrowUp: [0, -70], ArrowDown: [0, 70] }[e.key]; if (d) { e.preventDefault(); go(aim[0] + d[0], aim[1] + d[1]); } });
const long = () => { $('dragonsay').textContent = `${P.length} pieces. ${P.length - 1} of them know nothing about you.`; $('longer').disabled = P.length >= 40; $('shorter').disabled = P.length <= 2; S.long = P.length; save(); paint(); };
$('longer').addEventListener('click', () => { P.push(P[P.length - 1].slice()); long(); }); $('shorter').addEventListener('click', () => { P.pop(); long(); }); long();

lockHints([
  ['Begin at locker 5. It shows a 3, so go to locker 3.', 'Write the things down in this order: Flag, Drum, and so on.', 'When something is taken out, the locker before it takes over its number.'],
  [],
  ['Stand at a group in the middle. Which names can you read now that you could not read before?', 'Bring in the Lion again. How many cards change, if everybody has two?'],
  ['They can only meet in the circle. When does Devi get there?', 'After each minute, Irfan is one more group ahead of her. How far ahead must he be, so that he is at the same group?']]);
reset(); if (S.half) part2(1); if (S.turned) { $('ask2').hidden = false; tell($('say2'), 'You have turned the parade around.', 'yes'); }
if (S.solved) reveal();
})();
