/* Wrong DSA, episode 8: counterexamples and proof. First the reader looks for the amount of change that breaks the rule "biggest coin first" when two
   kinds of coin are missing. Then all six kinds are back, and the reader finds the six swaps that prove the rule */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-8');
const wrong = window.KIT.wall([
  ['tests', '../img/8-tests.jpg', 'Five tests, and five times right. He has ordered a trophy.', 'Use up all your tickets on amounts that do not break the rule.'],
  ['ones', '../img/8-ones.jpg', '60 cents in 11 coins. The customer needs a bigger pocket.', 'Break the rule.'],
  ['swap', '../img/8-swap.jpg', 'She swapped her coins, and got the same coins back.', 'Ask Mr Lau for a swap that does not help.']], S, save);
const plural = (n, w, many) => `${num(n)} ${n === 1 ? w : many || w + 's'}`;

const money = v => v === 100 ? '$1' : String(v), cents = n => n < 100 ? plural(n, 'cent') : '$' + (n / 100).toFixed(2).replace('.00', '');
const ALL = [100, 50, 20, 10, 5, 1], LEFT = [50, 20, 1];
/* Biggest coin first, and the fewest coins. Both give back a list of coins */
const biggest = (a, C) => C.flatMap(c => { const k = Math.floor(a / c); a -= k * c; return Array(k).fill(c); });
function fewest(top, C) {
  const n = [0], last = [0];
  for (let i = 1; i <= top; i++) { n[i] = Infinity; for (const c of C) if (c <= i && n[i - c] + 1 < n[i]) { n[i] = n[i - c] + 1; last[i] = c; } }
  return a => { const o = []; while (a) { o.push(last[a]); a -= last[a]; } return o.sort((x, y) => y - x); };
}
const bestLeft = fewest(99, LEFT), bestAll = fewest(900, ALL);
const coin = (v, tag) => el(tag || 'span', money(v), `coin v${v}`);
const row = list => { const d = el('span', null, 'coins'); d.append(...list.map(v => coin(v))); return d; };

const FACT = [
  ['The first day', 'On 20 November 1967, Singapore got its first own coins. There were six: 1, 5, 10, 20 and 50 cents, and $1.'],
  ['Notes first', 'The first Singapore notes came out in June 1967. The coins came five months later.'],
  ['A pocket full of fish', 'The first 10-cent coin had a seahorse on it, the 20-cent coin a swordfish, and the 50-cent coin a lionfish.'],
  ['A bird, not a snake', 'The first 5-cent coin had a snake-bird on it. It is a water bird with a long, thin neck.'],
  ['Home on a coin', 'The first 1-cent coin showed a block of public housing.'],
  ['A lion for a dollar', 'The first $1 coin showed a lion between two ears of rice.'],
  ['Is it real?', 'A very light 5-cent coin came out in 1971, with a fish on it. Many people thought that it was fake.'],
  ['Our own mint', 'The Singapore Mint was set up in 1968 to make our coins.'],
  ['Flowers next', 'From 1985, the coins had plants on them. The 5-cent coin had a fruit salad plant.'],
  ['Goodbye, 1 cent', 'No new 1-cent coins have been given out since April 2002. You may still pay with the old ones.'],
  ['Look at yours', 'On the coins from 2013 you can find the Esplanade, a block of flats, Changi Airport, the port and the Merlion.'],
  ['Bigger is more', 'Since 2013, a coin that is worth more is also bigger. The edges are different too, to help people who cannot see well.'],
  ['The rooster was first', 'Special coins for the Chinese zodiac began in 1981, the Year of the Rooster.'],
  ['It really happened', 'Old British coins broke Irfan\'s rule. For 48 pence it gives three coins, 30 + 12 + 6. But there was a coin of 24 pence, so two were enough.']];
const fact = (id, i) => { const [t, s] = FACT[i % FACT.length]; $(id).replaceChildren(el('b', t), el('p', s)); };

/* Part 1: break the rule */
const TESTS = 5, HINT = {
  test: ['Mr Lau: "Look for change with a lot of 1-cent coins in it. That makes my hands hurt."', 'Mr Lau: "He always takes a 50 if he can. When would you rather have no 50 at all?"', 'Mr Lau: "Which amounts can you pay with 20-cent coins only?"'],
  beat: ['Mr Lau: "Forget the 50. What can you do with the 20s?"', 'Mr Lau: "Use as many 20s as you can. Then add 1-cent coins."']};
let phase, stubs, amount = 30, mine, hints = 0;
function reset() { clearFail(); how.off(false); phase = 'test'; stubs = []; mine = []; hints = 0; fact('fact1', 0); $('his').replaceChildren(); $('beat').hidden = true; draw(); tell($('say'), 'Choose an amount of change, and test the rule. Irfan has only coins of 50, 20 and 1 cent.'); }
function draw() {
  $('amount').value = amount; $('amt').textContent = cents(amount);
  const busy = phase !== 'test'; ['amount', 'less', 'plus', 'test'].forEach(i => { $(i).disabled = busy; });
  $('stubs').replaceChildren(...Array.from({ length: TESTS }, (_, i) => el('li', i < stubs.length ? stubs[i][0] : '', i < stubs.length ? 'used' + (stubs[i][1] ? ' cat' : '') : '')));
  $('left').textContent = `${plural(TESTS - stubs.length, 'ticket')} left. Each test costs one, and shows the amount.`;
  $('again').className = phase === 'lost' || phase === 'won' ? 'go' : 'plain'; $('hint').hidden = phase === 'lost' || phase === 'won';
}
const pick = v => { amount = Math.min(99, Math.max(1, v)); draw(); };
$('amount').addEventListener('input', () => pick(+$('amount').value)); $('less').addEventListener('click', () => pick(amount - 1)); $('plus').addEventListener('click', () => pick(amount + 1));
$('test').addEventListener('click', () => {
  clearFail(); if (stubs.some(s => s[0] === amount)) { tell($('say'), `You have already tested ${cents(amount)}. Choose another amount.`); return; }
  const his = biggest(amount, LEFT), best = bestLeft(amount), broken = best.length < his.length;
  stubs.push([amount, broken]); fact('fact1', stubs.length); $('his').replaceChildren(el('b', `Irfan gives ${plural(his.length, 'coin')} for ${cents(amount)}`), row(his));
  if (broken) { phase = 'beat'; mine = []; $('beat').hidden = false; draw(); drawMine(); tell($('say'), `Irfan needs ${his.length} coins for ${cents(amount)}. Q thinks that this is too many. Can you pay it with fewer?`); return; }
  if (stubs.length === TESTS) {
    phase = 'lost'; draw(); wrong('tests'); how.lost(); tell($('say'), 'The rule was right five times. Is it always right? You do not know, because you tested only 5 of 99 amounts. Start again, and look for the worst one.', 'no', 'Out of tickets');
    failPic($('game'), '../img/8-tests.jpg', 'Irfan stands on a wooden crate in the shop, eyes closed, and holds up a golden trophy. Devi puts her face in her hand. Kopi looks away, bored, and Mr Lau claps.', [['Irfan', 'Five out of five!', '8%', '4%', '46%', '74%'], ['Devi', 'Five is not all.', '3%', '21%', '42%', '58%']]); return;
  }
  draw(); tell($('say'), `${plural(his.length, 'coin')}, and nobody can do it with fewer. The rule is right for ${cents(amount)}. That is ${stubs.length} of 99.`);
});
function drawMine() {
  const sum = mine.reduce((s, v) => s + v, 0);
  $('mine').replaceChildren(...mine.map((v, i) => { const b = coin(v, 'button'); b.setAttribute('aria-label', `Take back ${cents(v)}`); b.addEventListener('click', () => { if (phase !== 'beat') return; mine.splice(i, 1); drawMine(); }); return b; }));
  $('minesay').textContent = `${plural(mine.length, 'coin')}, ${cents(sum)} of ${cents(amount)}`; $('pay').disabled = phase !== 'beat' || sum !== amount;
  [...$('give').children].forEach((b, i) => { b.disabled = phase !== 'beat' || sum + LEFT[i] > amount; });
}
$('give').append(...LEFT.map(v => { const b = coin(v, 'button'); b.setAttribute('aria-label', `Add ${cents(v)}`); b.addEventListener('click', () => { mine.push(v); mine.sort((x, y) => y - x); drawMine(); }); return b; }));
$('pay').addEventListener('click', () => {
  const his = biggest(amount, LEFT).length;
  if (mine.length >= his) { tell($('say'), `You used ${plural(mine.length, 'coin')}, and Irfan used ${his}. Tap a coin to take it back, and try another way.`, 'no', 'Not fewer yet'); return; }
  phase = 'won'; draw(); drawMine(); wrong('ones'); part2(); how.off(true);
  tell($('say'), `${plural(mine.length, 'coin')} instead of ${his}. You needed only one example to break the rule, and it stays broken, even if it is right for a million other amounts. Read on.`, 'yes', 'The rule is broken');
  failPic($('game'), '../img/8-ones.jpg', 'A customer holds out both hands, and far too many tiny coins run through her fingers. Irfan scratches his head and smiles nervously. Devi holds up three bigger coins.', [['Customer', 'All this for 60 cents?', '8%', '5%', '54%', '55%'], ['Irfan', 'It was right before!', '46%', '18%', '50%', '40%']]);
});
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => { const h = HINT[phase]; tell($('say'), h[hints++ % h.length]); if (hints >= h.length) how.ready(); });
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'One example is enough, and the rule is broken. When it is your turn, can you find another amount that breaks it?',
  begin: reset, end() { amount = 30; reset(); },
  *steps() {
    const add = v => [...$('give').children][LEFT.indexOf(v)].click();
    yield 'Do not test amounts by luck. Ask when the rule could make a mistake. Irfan must take a 50 whenever he can. So look for an amount that is better without a 50.';
    pick(40); yield 'With 20-cent coins alone, you can pay 20, 40, 60 and 80 cents. For 20 and 40 cents, Irfan cannot take a 50, so he uses the 20s too. No mistake there.';
    pick(60); yield '60 cents is different. Irfan can take a 50, so he must. Then 10 cents are left, and he has no 5s or 10s.';
    $('test').click(); yield 'Test it. He gives one 50 and ten 1-cent coins. That is 11 coins.';
    add(20); add(20); add(20); yield 'Now pay the same amount without the 50: 20 + 20 + 20.';
    $('pay').click(); return 'Three coins instead of 11.';
  }
});

/* Part 2: the swap shop. The six swaps are the smallest handfuls that can be paid with fewer coins. A handful with none of them inside is always the one
   that "biggest coin first" gives */
const SWAP = [[1, 1, 1, 1, 1], [5, 5], [10, 10], [20, 20, 10], [20, 20, 20], [50, 50]], HEAPS = [[20, 20, 20, 20, 20, 10, 5, 1, 1, 1, 1, 1], [50, 20, 20, 20, 10, 10, 5, 5, 1, 1, 1, 1, 1, 1], [50, 50, 20, 20, 20, 10, 5, 5, 5, 1, 1, 1]], TICKETS = 14;
const HELP = ['Devi: "Begin with the small ones. How many 1-cent coins make a coin that he has?"', 'Devi: "Two of a kind is often enough. Try the fives, the tens and the fifties."', 'Devi: "The 20-cent coins are strange. Two of them do not make a coin. What about two of them and something else?"', 'Devi: "Pick up three 20-cent coins. Can he give you 60 cents with only two coins?"'];
let heap, up, used, found, done, over, turn, help, asked = 0;
const count = (l, v) => l.filter(x => x === v).length, inside = (s, l) => ALL.every(v => count(s, v) <= count(l, v)), total = l => l.reduce((a, v) => a + v, 0);
function restart() { clearFail(); how2.off(false); turn = 0; used = 0; found = new Set(); done = false; over = ''; help = 0; fact('fact2', 6); tip(); tell($('say2'), 'Tap the coins that you want to pick up. Then ask Mr Lau to swap them for fewer coins.'); }
function tip() { heap = HEAPS[turn % HEAPS.length].slice(); up = new Set(); drawHeap(); }
function drawHeap(focus) {
  $('heap').replaceChildren(...heap.map((v, i) => { const b = coin(v, 'button'); b.setAttribute('aria-pressed', up.has(i)); b.setAttribute('aria-label', cents(v)); b.addEventListener('click', () => { if (over) return; up[up.has(i) ? 'delete' : 'add'](i); drawHeap(i); }); return b; }));
  if (focus != null) $('heap').children[focus].focus({ preventScroll: true });
  const hand = heap.filter((_, i) => up.has(i));
  $('hand').textContent = hand.length ? `In your hand: ${cents(total(hand))} in ${plural(hand.length, 'coin')}.` : `On the counter: ${cents(total(heap))} in ${plural(heap.length, 'coin')}.`;
  $('swap').disabled = !hand.length || !!over;
  $('list').replaceChildren(...SWAP.map((s, i) => { const l = el('li', null, found.has(i) ? 'has' : ''); if (found.has(i)) l.append(row(s), el('b', '→'), row(bestAll(total(s)))); else l.append('?'); return l; }));
  $('left2').textContent = `${plural(TICKETS - used, 'ticket')} left. Each swap costs one. You have found ${found.size} of the 6 kinds.`;
  $('again2').className = over ? 'go' : 'plain'; $('hint2').hidden = $('more').hidden = !!over;
}
const clean = () => !SWAP.some(s => inside(s, heap));
$('swap').addEventListener('click', () => {
  clearFail(); const hand = heap.filter((_, i) => up.has(i)), k = SWAP.findIndex(s => inside(s, hand)), exact = k >= 0 && hand.length === SWAP[k].length;
  if (k >= 0 && !exact) { tell($('say2'), 'That would work, but a smaller swap is hiding in your hand. Put some coins back. This costs nothing.'); return; }
  used++;
  if (k < 0) {
    wrong('swap'); up = new Set();
    if (used === TICKETS) { lose(); return; }
    drawHeap(); tell($('say2'), `${cents(total(hand))} in ${plural(hand.length, 'coin')} is already the fewest. Mr Lau gives you the same ${hand.length === 1 ? 'coin' : 'coins'} back.`, 'no', 'No use');
    failPic($('game2'), '../img/8-swap.jpg', 'Mr Lau politely puts two coins into Devi\'s hand. In her other hand she holds exactly the same two coins. Irfan counts on his fingers, and Kopi sleeps on the scales.', [['Devi', 'These are the same!', '14%', '5%', '50%', '62%'], ['Mr Lau', 'You are welcome.', '50%', '19%', '46%', '42%']]); return;
  }
  const back = bestAll(total(hand)), isNew = !found.has(k); found.add(k); fact('fact2', 6 + used);
  heap = heap.filter((_, i) => !up.has(i)).concat(back).sort((a, b) => b - a); up = new Set();
  const end = clean(); if (end) done = true;
  if (found.size === 6 && done) { over = 'won'; drawHeap(); won(); return; }
  if (used === TICKETS) { lose(); return; }
  const t = `${hand.length} coins become ${back.length}. ${isNew ? 'This is a new kind of swap.' : 'You had this kind already.'}`;
  if (end) { drawHeap(); tell($('say2'), `${t} Now no swap is left, and this is exactly what Irfan's rule gives for ${cents(total(heap))}. ${6 - found.size === 1 ? 'One kind of swap is' : `${6 - found.size} kinds of swap are`} still missing, so tip out another heap.`, 'yes', 'The heap is finished'); return; }
  drawHeap(); tell($('say2'), found.size === 6 ? `${t} You have all six kinds. Now finish this heap.` : t);
});
function lose() { over = 'lost'; how2.lost(); drawHeap(); tell($('say2'), `You found ${found.size} of the 6 kinds. Start again. Nothing changes, so you can use what you know.`, 'no', 'Out of tickets'); }
function won() {
  if (!S.solved || S.solved.skipped) S.solved = { swaps: 1 }; save(); reveal(); how2.off(true);
  tell($('say2'), `You have found all six kinds, and nothing is left to swap in this heap. Each swap keeps the value and makes the coins fewer. One question is still open: why does every heap end with the coins of Irfan's rule? Read on.`, 'yes', 'All six swaps');
}
$('more').addEventListener('click', () => { clearFail(); turn++; tip(); tell($('say2'), `A new heap of ${cents(total(heap))}. The swaps that you found stay on the list.`); });
$('again2').addEventListener('click', restart);
$('hint2').addEventListener('click', () => { const miss = [0, 1, 2, 4, 3, 5].find(i => !found.has(i)); tell($('say2'), HELP[miss === 0 ? 0 : miss === 3 ? 2 : miss === 4 ? 3 : miss == null ? help++ % 4 : 1]); if (++asked > 3) how2.ready(); });
const how2 = guide({
  game: 'game2', hint: 'hint2', say: 'say2', done: 'You have seen all six swaps, and nothing is left to swap in this heap.', begin: restart, end: restart,
  *steps() {
    const swap = l => { l.forEach(v => up.add(heap.findIndex((x, i) => x === v && !up.has(i)))); drawHeap(); $('swap').click(); };
    yield 'Look for the smallest handful that fewer coins can pay. Begin with the small coins, because each swap makes a bigger coin that you can use in the next one.';
    swap([1, 1, 1, 1, 1]); yield 'Five 1-cent coins become one 5. Four of them would not work, because there is no coin for 2, 3 or 4 cents.';
    swap([5, 5]); yield 'Two 5s become one 10.';
    swap([10, 10]); yield 'Two 10s become one 20.';
    swap([20, 20, 20]); yield 'Now there are six 20s. Two of them make 40 cents, and there is no coin for that. But three of them make 60 cents, and that is 50 + 10.';
    swap([20, 20, 10]); yield 'Two 20s do work together with a 10. They become one 50.';
    swap([50, 50]); return 'Two 50s become $1. Now the heap is $1 and one 20, and that is exactly what "biggest coin first" gives for $1.20.';
  }
});
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.hand || !skip && S.first !== 'played') { S.hand = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
const POWER = [['Halve', '../', 'After I look in the middle, which half can I throw away?'], ['Stack Up', '../bottom-box/', 'Is there anything under this that I need sooner?'], ['Line Up', '../taller/', 'Which question cuts the possible places into two equal parts?'], ['Pigeonhole', '../holes/', 'How much empty space will I pay for, to save time?'], ['Explore', '../hippo/', 'Have I finished everything that is nearer?'], ['Box in a Box', '../merlion/', 'What is the smaller copy, and when do I stop?'], ['Write It Down', '../first-train/', 'Will I need this answer again?'], ['Prove It', '', 'Can I find one case that breaks it?']];
function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true;
  $('eight').replaceChildren(...POWER.map(([p, to, q], i) => { const l = el('li', null, i === 7 || window.KIT.read('wrongdsa-' + (i + 1)).solved ? 'on' : ''), a = el(to ? 'a' : 'b', p); if (to) a.href = to; l.append(a, el('span', q)); return l; }));
}

/* The last step of the proof: how much the smaller coins can be worth when no swap is left */
quiz($('mostq'), [
  ['50 cents, with 20 + 20 + 10', 'Look at your list of swaps. What does Mr Lau give you for 20 + 20 + 10?'],
  ['49 cents, with 20 + 20 + 5 + 1 + 1 + 1 + 1', 'With two 20s, there can be no 10. One 5 and four 1s are the most that can lie beside them.', 1],
  ['64 cents, with 20 + 20 + 20 + 1 + 1 + 1 + 1', 'Three 20s are one of your six swaps, so they cannot be left.'],
  ['59 cents, with 20 + 20 + 10 + 5 + 1 + 1 + 1 + 1', 'There is a swap inside it. Which three coins make 50?']], () => { S.last = 1; save(); $('steps').hidden = false; });
if (S.last) $('steps').hidden = false;

/* Why it broke */
const show = (id, a, b) => $(id).append(row(a), el('b', '→'), row(b));
show('with', [20, 20, 20], [50, 10]); show('without', [20, 20, 20], biggest(60, LEFT));

/* A rule that is right 40 times */
quiz($('mid'), [
  ['It is right for every number, because ten tests in a row cannot be luck.', 'It is not luck, but it is not a proof either. Move the slider and see how long it lasts.'],
  ['It is right for these ten numbers, and I know nothing about the others.', 'A test tells you about the number that you tested. For the others, you need a reason.', 1],
  ['It is wrong somewhere, because every rule breaks if you test it for long enough.', 'Some rules never break. Two odd numbers always add up to an even number, and you can prove it.'],
  ['It is right up to about 100, because the pattern is already very clear.', 'What makes you stop at 100? The tests do not tell you where the pattern ends.']], () => { $('grow').hidden = false; });
const factor = v => { for (let i = 2; i * i <= v; i++) if (v % i === 0) return i; return 0; };
function prime() {
  const n = +$('n').value, v = n * (n + 1) + 41, f = factor(v); $('n').setAttribute('aria-valuetext', `Number ${n}`);
  $('sum').textContent = `${n} × ${n + 1} + 41 = ${num(v)}`;
  if (f) tell($('primesay'), `${num(v)} is ${f} × ${v / f}, so it is not a prime number. ${n === 40 ? 'The rule was right 40 times in a row, from 0 to 39.' : 'Is this the first number that breaks the rule?'}`, 'no', 'The rule breaks'); else tell($('primesay'), `${num(v)} is a prime number. ${n < 40 ? 'The rule is still right.' : 'The rule is right here, but it has already been broken.'}`);
}
$('n').addEventListener('input', prime); prime();

/* Prove It, or one of the first seven powers? */
window.KIT.sorter($('sort'), ['Prove It', 'Another power'], [
  ['"My app works on my phone, so it works on every phone."', 1, 'Look for the phone that breaks it: a very small one, a very old one, or one that is set to another language.', 'Somebody says "every". How many phones have been tested?'],
  ['Find your size in a row of shirts that hang in order from small to large.', 0, 'The row is in order, so Halve finds the size in a few steps.', 'Nobody claims that something is always true here. The shirts are in order. Which power likes that?'],
  ['"If you always join the shortest queue, you will be the first to pay."', 1, 'One customer with 100 small coins at the front of the shortest queue is enough to break it.', 'Is it always true? Think of who could be standing in the shortest queue.'],
  ['Go back to the page that you were reading before this one.', 0, 'The last page that you opened is the first one that you go back to. This is Stack Up.', 'There is no rule to test. You need the last thing that you put down.'],
  ['"This program is right, because it passed the three examples in the question."', 1, 'Try the smallest input, the biggest one and a strange one. Good programmers try to break their own programs.', 'Three examples are only three examples. What would you try next?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: one example is enough */
const NONE = 'Nothing breaks it', CLAIM = [
  ['All birds can fly.', ['Sparrow', 'Penguin', 'Owl'], 'Penguin', 'Which of these birds walks and swims, but never flies?'],
  ['A number that ends in 3 is always a prime number.', ['13', '23', '33', '43'], '33', 'Try to divide each number by 3.'],
  ['If you add two numbers, the answer is bigger than both of them.', ['5 + 3', '1 + 1', '4 + 0'], '4 + 0', 'Work out all three. Is the answer always bigger than both numbers?'],
  ['Two odd numbers always add up to an even number.', ['3 + 9', '7 + 7', '1 + 15'], NONE, 'Work it out: is the answer to that one odd?'],
  ['A shape with four equal sides is always a square.', ['Rectangle', 'Rhombus', 'Triangle'], 'Rhombus', 'You need a shape that has four equal sides, but is not a square.']];
$('claims').append(...CLAIM.map(([t, o], i) => { const l = el('label', t), s = el('select'); s.id = 'c' + i; s.append(...['What breaks it?', ...o, NONE].map(v => el('option', v))); l.append(s); return l; }));
$('claimgo').addEventListener('click', () => {
  $('claim2').hidden = !S.locks[1];
  for (let i = 0; i < CLAIM.length; i++) {
    const v = $('c' + i).value, [t, o, ok, why] = CLAIM[i]; if (v === ok) continue;
    if (!o.concat(NONE).includes(v)) tell($('claimsay'), `"${t}" Choose what breaks it.`, 'no', 'Not finished'); else tell($('claimsay'), `"${t}" ${v === NONE ? 'One of the examples does break it.' : `"${v}" does not break it.`} ${why}`, 'no', 'Not yet'); return;
  }
  tell($('claimsay'), 'Four rules are broken, each with one example. One rule is left, and one question before the lock opens.', 'yes'); $('claim2').hidden = false;
});
$('claim2').hidden = !S.locks[1];
quiz($('odd'), [
  ['We tried 3 + 9, 7 + 7 and 1 + 15, and the answer was even every time.', 'These are three examples. There are many more odd numbers than that.'],
  ['Odd and even numbers take turns, so there are as many odd ones as even ones.', 'They do take turns. But that does not tell you what happens when you add two of them.'],
  ['An odd number is made of pairs and one left over. The two left over make a pair.', 'This is true for every odd number, so you never have to test another one.', 1],
  ['Nobody has ever found two odd numbers that add up to an odd number.', 'Perhaps nobody has looked in the right place. You need a reason why it cannot happen.']], () => unlock(1));

/* Lock 2. firstBreak() does what Python does with these programs */
const GAP = { rest: ['amount % coin', 'amount // coin', 'amount - coin'], test: ['>', '<', '=='], none: ['None', 'amount', '0'] };
const g2 = id => window.KIT.gap(id, { rest: 'What is left after this coin', test: 'When is the rule broken', none: 'What to return if nothing breaks it' }[id], GAP[id]);
$('code').append('def biggest_first(amount, coins):\n    count = 0\n    for coin in coins:\n        count = count + amount // coin\n        amount = ', g2('rest'), '\n    return count\n\ndef first_break(coins):\n    for amount in range(1, 200):\n        if biggest_first(amount, coins) ', g2('test'), ' fewest(amount, coins):\n            return amount\n    return ', g2('none'));
const DRAWER = [[50, 20, 1], [100, 50, 20, 10, 5, 1], [10, 7, 1], [16, 8, 4, 2, 1], [30, 24, 12, 6, 3, 1]], RUNSAY = $('runsay').textContent;
function firstBreak(C, c) {
  const best = fewest(199, C);
  for (let a = 1; a < 200; a++) {
    let left = a, n = 0; for (const k of C) { n += Math.floor(left / k); left = c.rest === GAP.rest[0] ? ((left % k) + k) % k : c.rest === GAP.rest[1] ? Math.floor(left / k) : left - k; }
    const b = best(a).length; if (c.test === '>' ? n > b : c.test === '<' ? n < b : n === b) return a;
  }
  return c.none === 'None' ? null : c.none === '0' ? 0 : 199;
}
const RIGHT = { rest: 'amount % coin', test: '>', none: 'None' }, py = v => v == null ? 'None' : v;
$('code').addEventListener('change', () => tell($('runsay'), RUNSAY));
$('run').addEventListener('click', () => {
  const c = { rest: $('g-rest').value, test: $('g-test').value, none: $('g-none').value };
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  for (const C of DRAWER) {
    const got = firstBreak(C, c), want = firstBreak(C, RIGHT);
    if (got !== want) { tell($('runsay'), `With coins of ${C.join(', ')}, the program says ${py(got)}. The right answer is ${py(want)}.${want == null ? ' Nothing breaks the rule there.' : ''}`, 'no', 'Wrong answer'); return; }
  }
  tell($('runsay'), 'All five are right. You wrote a program that looks for mistakes in another program. Contest programmers do this all the time, and they call it stress testing.', 'yes'); unlock(2);
});

/* Lock 3 */
quiz($('why'), [
  ['Q has tested every amount up to a million, and "biggest coin first" was the best way each time.', 'A million is a lot, but the next amount could still break it. Think of the rule that was right 40 times.'],
  ['Each coin is worth more than all the smaller kinds together, so the biggest one always helps most.', 'This is also true for coins of 1, 7 and 10, because 10 is more than 1 + 7. But there the rule breaks at 14.'],
  ['The biggest coin brings you closest to the amount, and it is best to be as close as possible at each step.', 'That is what the rule does, not why it works. For 60 cents, the 50-cent coin brought Irfan closest, and it was a mistake.'],
  ['Two equal coins can be swapped for the next bigger one, so the best way never has two equal coins.', 'For each amount there is only one way without two equal coins, and the rule finds it. That way is the binary number for the amount.', 1]], () => unlock(3));

/* Lock 4: three rules for the badminton court */
const DAY = [[[8, 18], [9, 11], [12, 14], [15, 17]], [[8, 12], [11, 14], [13, 18]], [[8, 11], [10, 12], [12, 14], [13, 17], [15, 18]]];
$('days').append(...DAY.map((d, i) => { const b = el('div', null, 'day'); b.append(el('b', `Day ${i + 1}`), ...d.map(([a, z]) => { const s = el('span', `${a} to ${z}`); s.style.gridColumn = `${a - 7} / ${z - 7}`; return s; })); return b; }));
const RULE = [['Always take the game that starts first.', 'Day 1', 'On which day does the first game block all the others?'], ['Always take the shortest game that still fits.', 'Day 2', 'On which day does the shortest game get in the way of two others?'], ['Always take the game that ends first.', 'None of them', 'Follow the rule step by step on that day: take the game that ends first, cross out the games that clash with it, and go on.']];
$('rules').append(...RULE.map(([t], i) => { const l = el('label', t), s = el('select'); s.id = 'r' + i; s.append(...['Which day breaks it?', 'Day 1', 'Day 2', 'Day 3', 'None of them'].map(v => el('option', v))); l.append(s); return l; }));
$('rulego').addEventListener('click', () => {
  const i = RULE.findIndex((r, k) => $('r' + k).value !== r[1]);
  if (i >= 0) { const v = $('r' + i).value; tell($('rulesay'), v[0] === 'W' ? `"${RULE[i][0]}" Choose a day.` : `"${RULE[i][0]}" ${v === 'None of them' ? 'One of the days does break it.' : `On ${v}, this rule still gets the most games.`} ${RULE[i][2]}`, 'no', v[0] === 'W' ? 'Not finished' : 'Not yet'); return; }
  tell($('rulesay'), 'The last rule never breaks, on any day. The reason is a swap: take any good plan, and change its first game to the one that ends first. It still fits, and you lose nothing.', 'yes'); unlock(4);
});

/* Coins for a new country */
const KIND = [7, 10, 25], pickC = KIND.map((v, i) => { const s = el('select'); s.setAttribute('aria-label', `Coin ${i + 2}`); s.append(...Array.from({ length: 59 }, (_, k) => el('option', k + 2))); s.value = v; s.addEventListener('change', design); return s; });
$('design').append(coin(1), ...pickC);
function design() {
  const C = [...new Set(pickC.map(s => +s.value))].sort((a, b) => b - a).concat(1), best = fewest(200, C); let first = 0, n = 0;
  $('strip').replaceChildren(...Array.from({ length: 200 }, (_, i) => { const bad = best(i + 1).length < biggest(i + 1, C).length; if (bad) { n++; first = first || i + 1; } return el('i', null, bad ? 'bad' : ''); }));
  $('strip').setAttribute('aria-label', `${n} of the amounts from 1 to 200 break the rule`);
  const list = l => [...new Set(l)].map(v => { const k = count(l, v); return k > 2 ? `${k} × ${v}` : Array(k).fill(v).join(' + '); }).join(' + ');
  if (first) tell($('designsay'), `The first amount that breaks the rule is ${first}. The rule gives ${list(biggest(first, C))}, but ${list(best(first))} is enough. In all, ${n} of 200 amounts break it.`); else tell($('designsay'), 'Nothing from 1 to 200 breaks the rule. Is that a proof? Look for a swap.');
}
design();

lockHints([
  ['One example breaks a rule if the first part is true for it and the second part is false.', 'Test every example. For the shape, look at the corners. For the sum, try adding 0.', 'The bird that breaks the rule lives on ice and swims. For the numbers that end in 3, look for one that you can divide by 3.'],
  ['After Irfan has taken all the coins of one kind, only the rest of the amount is left. Which sign in Python gives the rest?', 'The rule is broken when it needs more coins than the fewest.', 'If the loop ends and nothing was found, the text above tells you what the program must return.'],
  ['A proof has to work for every amount. Which reasons only say that it looks good?', 'In the swap shop, a swap showed that a handful was not the best. Is there a swap for these coins too?'],
  ['Do one rule on one day. Write down the games that you take, and cross out the games that clash. Then look for a better plan for the same day.', 'On Day 1, one long game starts before all the others. On Day 2, a short game lies across two others.', 'For the last rule, try all three days. You may not find one that breaks it.']]);
reset(); restart();
if (S.hand) part2(1);
if (S.solved) reveal();
if (S.solved && !S.solved.skipped) { tell($('say2'), 'You have already proved it. You can do it again with other swaps.'); }
})();
