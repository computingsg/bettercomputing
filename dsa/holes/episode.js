/* Wrong DSA, episode 4: hashing. The reader picks a rule that turns a letter into a hole, then uses the same rule to find it again.
   Q sends the customer whose letter lies deepest, so luck never helps. */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-4');
const wrong = window.KIT.wall([
  ['queue', '../img/4-queue.jpg', 'The queue grew old while you were looking.', 'Run out of tickets at the counter.'],
  ['any', '../img/4-any.jpg', 'You put every letter in a nice empty hole, and then forgot which one.', 'Hiding in one of the five rules.'],
  ['gone', '../img/4-gone.jpg', 'Each new letter pushed the old one out of the hole.', 'Hiding in Lock 2.']], S, save);
const plural = (n, w) => `${num(n)} ${n === 1 ? w : w + 's'}`;

/* The letters: name, house number, street. Round 2 comes from a road where the houses are numbered in tens */
const BAGS = [
  [['Tan Ah Lek', 8, 'Amoy Street'], ['Tan Bee Choo', 13, 'Craig Road'], ['Siti Aminah', 17, 'Arab Street'], ['Lim Swee Hock', 10, 'Club Street'], ['Raju', 14, 'Buffalo Road'], ['Tan Siew Eng', 21, 'Duxton Road'], ['Salleh Osman', 12, 'Haji Lane'], ['Lee Geok Lan', 25, 'Ann Siang Hill'], ['Peter de Souza', 19, 'Queen Street'], ['Tan Kok Wah', 16, 'Sago Street'], ['Meena Nair', 28, 'Kerbau Road'], ['Zainab Ali', 23, 'Baghdad Street']],
  [['Lim Ah Moi', 10], ['Ong Teck Soon', 20], ['Lim Boon Kee', 30], ['Halimah Yusof', 40], ['Lim Cheng Wan', 50], ['Kamala Menon', 60], ['Lee Kim Hua', 70], ['Rosa Gomes', 80], ['Lim Siok Tin', 90], ['Ismail Hassan', 35], ['Low Mei Fong', 75], ['Gopal', 55]].map(l => [...l, 'Jalan Sepuluh'])];
const SETS = ['ABC', 'DEF', 'GHI', 'JK', 'LM', 'NOP', 'QR', 'S', 'TUV', 'WXYZ'], range = s => s.length > 1 ? s[0] + '-' + s[s.length - 1] : s;
const TEN = Array.from({ length: 10 }, (_, i) => String(i)), STAMPS = ['Red', 'Blue', 'Green', 'Brown'];
/* A rule: id, name, labels on the holes, hole for letter i, and what to say when it fails. blind: the customer cannot tell you the hole */
const RULES = [
  { id: 'first', name: 'The first letter of the name', labels: SETS.map(range), hole: l => SETS.findIndex(s => s.includes(l[0][0])), why: 'Many people in Singapore share a few surnames, so their letters share a hole.' },
  { id: 'any', name: 'Any hole that looks empty', labels: TEN.map(() => ''), hole: (l, i) => (i * 7 + 3) % 10, blind: 1, why: 'The letters are spread out very well. But the rule cannot tell you where you put them.' },
  { id: 'front', name: 'The first digit of the house number', labels: TEN, hole: l => +String(l[1])[0], why: 'Most house numbers here start with 1 or 2, so two holes got almost everything.' },
  { id: 'stamp', name: 'The colour of the stamp', labels: [...STAMPS, ...Array(6).fill('')], hole: (l, i) => (i * 3 + 1) % 4, blind: 1, why: 'The customers never saw the stamp, so they cannot tell you the colour.' },
  { id: 'back', name: 'The last digit of the house number', labels: TEN, hole: l => l[1] % 10, why: 'On this road, almost every house number ends in 0. A rule that was good for one bag can be bad for the next.' }];
const FACT = [
  ['A long counter', 'The counter for customers in this post office was 300 feet long. That is about as long as a football field.'],
  ['The falling letter', 'A letter in the post box fell down to the basement. A moving belt carried it about 60 metres to the sorting room.'],
  ['The tunnel', 'A tunnel ran under the road from the post office to the pier, to take the mail to the ships.'],
  ['28 districts', 'In 1950, Singapore was divided into 28 postal districts. Every address got a number with two digits.'],
  ['Almost airmail', 'The first airmail left Singapore in October 1928. It went to France by ship, and only then to London by air.'],
  ['The mail ship', 'The first mail steamer reached Singapore in 1845. Her name was Lady Mary Wood.'],
  ['Two slots', 'In 1971, new post boxes had two slots: one for Singapore, and one for other countries.'],
  ['Postwomen', 'The first postwomen in Singapore started work in 1974.'],
  ['Four digits', 'In 1979, the postal code grew from two digits to four.'],
  ['Six digits', 'Since 1995, the postal code has had six digits. That is enough for one million different places.']];
const HINTS = [
  'Miss Pereira: "A customer will tell you a name and an address. Can your rule work with only that?"',
  'Miss Pereira: "Every letter in a hole must be looked at, one by one. Which rule keeps the fullest hole small?"',
  'Miss Pereira: "Look at the house numbers in the bag. Which digit is different almost every time?"'];
const LOOK = [['#c98d5e', 'scarf', '#8a5bb0'], ['#f0c39a', 'short', '#3d84c9'], ['#8d5a3b', 'curly', '#3f9a55'], ['#f3cba6', 'bob', '#cf2233'], ['#dca577', 'glasses', '#ee7f2f']];
const HAIR = {
  scarf: '<path d="M20 46C16 14 84 14 80 46l6 44H14z" fill="#ffc42e" stroke="#17181c" stroke-width="3"/>', short: '<path d="M26 50c-6-36 54-36 48 0z" fill="#22222a"/>',
  curly: '<path d="M24 52c-10-10 0-28 10-26 6-12 26-12 32 0 10-2 20 16 10 26z" fill="#22222a"/>', bob: '<path d="M22 72c-8-60 64-60 56 0l-8 4H30z" fill="#6b6d75"/>', glasses: '<path d="M26 50c-6-36 54-36 48 0z" fill="#22222a"/>' };
function face(k) {
  const [skin, look, shirt] = LOOK[k % LOOK.length], t = document.createElement('template');
  t.innerHTML = `<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M12 130c0-30 14-40 38-40s38 10 38 40z" fill="${shirt}" stroke="#17181c" stroke-width="3"/><path d="M42 78v14l8 8 8-8V78z" fill="${skin}"/>${HAIR[look]}<ellipse cx="50" cy="57" rx="21" ry="25" fill="${skin}" stroke="#17181c" stroke-width="3"/>${look === 'scarf' || look === 'glasses' ? '' : '<path d="M29 48c4-14 38-14 42 0-10-6-32-6-42 0z" fill="' + (look === 'bob' ? '#6b6d75' : '#22222a') + '"/>'}<circle cx="42" cy="57" r="2.8"/><circle cx="58" cy="57" r="2.8"/><path d="M43 69q7 6 14 0" fill="none" stroke="#17181c" stroke-width="2.6" stroke-linecap="round"/>${look === 'glasses' ? '<g fill="none" stroke="#17181c" stroke-width="2.4"><circle cx="42" cy="57" r="8"/><circle cx="58" cy="57" r="8"/></g>' : ''}</svg>`;
  return t.content.firstChild;
}

/* The counter. holes[h] is a pile of letters, the last one on top */
const QUEUE = 5;
let bag = 0, rule, holes, phase, who, served, used, limit, seen, hints = 0, spent, start = 0;
const letters = () => BAGS[bag], addr = l => `${l[1]} ${l[2]}`;
function fill(r) { const h = Array.from({ length: 10 }, () => []); letters().forEach((l, i) => h[r.hole(l, i)].push(l)); return h; }
/* The customers that Q sends: always the letter that lies deepest */
function worst(h) {
  let pick = null, depth = 0;
  h.forEach(p => { if (p.length > depth) { depth = p.length; pick = p[0]; } });
  return [pick, depth];
}
function cost(r) { const h = fill(r); let t = 0; for (let i = 0; i < QUEUE; i++) { const [l, d] = worst(h); t += d; h.forEach(p => { const k = p.indexOf(l); if (k >= 0) p.splice(k, 1); }); } return t; }
function reset() {
  phase = 'rule'; rule = null; holes = null; who = null; served = 0; used = 0; spent = []; seen = []; clearFail(); how.off(false);
  limit = Math.min(...RULES.filter(r => !r.blind).map(cost)) + 1;
  fact(start); tell($('say'), bag ? 'A new bag has arrived, from a road where the houses are numbered in tens. Choose a rule for these letters.' : 'Choose a rule. It decides which hole each letter goes into.');
  draw();
}
function fact(i) { const f = FACT[i % FACT.length]; $('factyear').textContent = f[0]; $('factsay').textContent = f[1]; }
function choose(r) {
  rule = r; phase = 'sorted'; holes = fill(r); draw();
  const m = Math.max(...holes.map(h => h.length)), e = holes.filter(h => !h.length).length;
  tell($('say'), `The letters are in the wall. The fullest hole has ${plural(m, 'letter')}, and ${e ? plural(e, 'hole') + (e === 1 ? ' is' : ' are') + ' empty' : 'no hole is empty'}. Keep this rule, or try another one.`);
}
function openCounter() { phase = 'counter'; next(''); }
function next(text) {
  [who] = worst(holes); seen = []; draw();
  tell($('say'), `${text}${text ? ' ' : ''}Which hole would you look in for ${who[0]}, ${addr(who)}?`);
}
/* A rule that the customer cannot help with: the letter is always in the last place you look */
function dodge(h) {
  if (!rule.blind || !holes[h].includes(who)) return;
  for (let g = 0; g < 10; g++) if (g !== h && !seen.includes(g) && holes[g].length) { const a = holes[h], b = holes[g], i = a.indexOf(who); [a[i], b[0]] = [b[0], a[i]]; return; }
}
function look(h) {
  if (phase !== 'counter') return;
  if (seen.includes(h)) { tell($('say'), 'You have already looked there for this customer.'); return; }
  if (!holes[h].length) { seen.push(h); draw(); tell($('say'), 'That hole is empty, so it costs no ticket. ' + remind()); return; }
  dodge(h); seen.push(h);
  const pile = holes[h], at = pile.indexOf(who), need = at < 0 ? pile.length : pile.length - at, can = Math.min(need, limit - used);
  used += can; for (let i = 0; i < can; i++) spent.push(served);
  if (at >= 0 && can === need) {
    pile.splice(at, 1); served++; fact(start + served);
    const t = `${who[0]} has the letter after ${plural(need, 'look')}.`;
    if (served === QUEUE) { win(t); return; }
    if (used >= limit) { lose(t); return; }
    next(t); return;
  }
  if (used >= limit) { lose(at < 0 ? `The letter for ${who[0]} was not in that hole.` : `The letter for ${who[0]} is still under other letters.`); return; }
  draw(); tell($('say'), `You looked at ${plural(can, 'letter')} in that hole, and none was for ${who[0]}. ${remind()}`);
}
const remind = () => rule.blind ? 'Your rule does not help, because the customer cannot tell you more than a name and an address.' : `Your rule was: ${rule.name.toLowerCase()}. The address is ${addr(who)}.`;
function lose(text) {
  phase = 'over'; wrong(rule.id === 'any' ? 'any' : 'queue'); how.lost(); draw();
  tell($('say'), `${text} ${served ? plural(served, 'customer') + ' got a letter.' : 'Nobody got a letter.'} ${!rule.blind && cost(rule) <= limit ? 'The rule is good. Look only in the hole that the rule gives you.' : rule.why}`, 'no', 'Out of tickets');
  if (rule.id === 'any') failPic($('game'), '../img/4-any.jpg', 'Devi has pulled letters out of every hole and is still searching. Irfan holds his head.', [['Devi', 'It was in a brown hole.', '22%', '15%', '40%', '46%'], ['Irfan', 'They are all brown.', '62%', '32%', '35%', '74%']]);
  else failPic($('game'), '../img/4-queue.jpg', 'The people in the queue have fallen asleep. One has a very long beard, and there are cobwebs. Devi and Irfan are still going through a tall pile of letters.', [['Devi', 'Almost there!', '34%', '14%', '34%', '68%'], ['Irfan', 'You said that yesterday.', '58%', '32%', '40%', '34%']]);
}
function win(text) {
  phase = 'won'; if (!S.solved || S.solved.skipped) S.solved = { rule: rule.id, used }; if (bag) S.solved.two = 1; save(); draw(); reveal(); how.off(true);
  tell($('say'), `${text} You served ${QUEUE} people with ${plural(used, 'look')}, although Q always sent the hardest one. ` + (bag ? 'The best rule was a different one this time. A good rule depends on what you put into it.' : 'Read on, or try a new bag of letters.'), 'yes', 'The queue is moving');
}
function draw() {
  const heap = phase === 'rule', on = phase === 'counter', end = phase === 'over' || phase === 'won';
  $('heap').hidden = !heap; $('holes').hidden = heap; $('customer').hidden = !on;
  if (heap) $('heap').replaceChildren(...letters().map(l => { const d = el('li'); d.append(el('b', l[0]), el('span', addr(l))); return d; }));
  else $('holes').replaceChildren(...holes.map((p, h) => {
    const b = el('button', null, 'hole' + (seen.includes(h) ? ' looked' : '')), s = el('span', null, 'pile'); s.append(...p.map(() => el('i')));
    b.append(s, el('b', rule.labels[h] || '?')); b.disabled = !on;
    b.setAttribute('aria-label', `Hole ${rule.labels[h] || 'with no label, number ' + (h + 1)}, ${plural(p.length, 'letter')}`); b.addEventListener('click', () => look(h)); return b;
  }));
  if (on) { const t = el('p', null, 'talk4'); t.append('Any letter for ', el('b', who[0]), `, ${addr(who)}?`); $('customer').replaceChildren(face(letters().indexOf(who)), t); }
  $('rules').hidden = on || end; $('rules').replaceChildren(...RULES.map(r => { const b = el('button', r.name, 'plain'); b.setAttribute('aria-pressed', rule === r); b.addEventListener('click', () => choose(r)); return b; }));
  $('serve').hidden = phase !== 'sorted'; $('fact').hidden = !(on || end);
  $('stubs').hidden = $('left').hidden = heap || phase === 'sorted';
  $('stubs').replaceChildren(...Array.from({ length: limit }, (_, i) => el('li', i < used ? spent[i] + 1 : '', i < used ? 'used' : '')));
  $('left').textContent = `${plural(limit - used, 'ticket')} left, customer ${Math.min(served + 1, QUEUE)} of ${QUEUE}`;
  $('again').hidden = heap || phase === 'sorted'; $('again').textContent = phase === 'won' ? (bag ? 'Back to the first bag' : 'Open a new bag') : 'Choose another rule'; $('again').className = end ? 'go' : 'plain'; $('hint').hidden = end;
}
$('serve').addEventListener('click', openCounter);
$('again').addEventListener('click', () => { if (phase === 'won') bag = 1 - bag; start = (start + served) % FACT.length; reset(); });
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); if (hints >= HINTS.length) how.ready(); });
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Five customers have their letters. You never had to search the other holes.', begin: reset, end: reset,
  *steps() {
    const r = RULES.filter(x => !x.blind).sort((a, b) => cost(a) - cost(b))[0], last = r.id === 'back';
    const spot = () => `${who[0]} lives at number ${who[1]}. The ${last ? 'last' : 'first'} digit is ${r.hole(who)}, so look in hole ${r.hole(who)} and nowhere else.`;
    yield 'A customer tells you only a name and an address. So the stamp cannot help, and "any hole" cannot help either. The rule must use the name or the address.';
    choose(r); yield last ? 'Look at the house numbers in the bag. Many of them begin with 1 or 2, but they end in many different digits. So the last digit spreads the letters out well.' : 'Almost all of these house numbers end in 0, so the last digit is no use here. But they begin with many different digits.';
    openCounter(); yield 'The counter is open. Now use the same rule again, this time to find the letters.';
    for (let i = 0; i < 2; i++) { const t = spot(); look(r.hole(who)); yield t; }
    while (phase === 'counter') look(r.hole(who));
    return `It works in the same way for the other three. All five customers needed ${plural(used, 'look')}.`;
  }
});
$('skip').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = true;
  $('powers').replaceChildren(...['Halve', 'Stack Up', 'Line Up', 'Pigeonhole'].map((p, i) => el('li', p, i === 3 || window.KIT.read('wrongdsa-' + (i + 1)).solved ? 'on' : '')), ...Array.from({ length: 4 }, () => el('li', '?')));
}

/* How many holes? 1,000 letters, spread by a mixing rule, so the piles are uneven as in real life */
const N = 1000, mix = i => { let x = (i + 1) * 2654435761 >>> 0; x ^= x >>> 15; x = Math.imul(x, 2246822519) >>> 0; x ^= x >>> 13; return x >>> 0; };
const STEPS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000];
function size() {
  const m = STEPS[+$('many').value], c = new Array(m).fill(0); for (let i = 0; i < N; i++) c[mix(i) % m]++;
  const looks = c.reduce((a, n) => a + n * (n + 1) / 2, 0) / N, empty = c.filter(n => !n).length;
  $('manyout').textContent = plural(m, 'hole'); $('many').setAttribute('aria-valuetext', plural(m, 'hole'));
  const show = looks < 10 ? looks.toFixed(1) : num(Math.round(looks));
  $('looks').style.width = Math.max(1, 100 * Math.log10(looks * 1.05) / Math.log10(525)) + '%'; $('lookssay').textContent = `${show} looks for one letter, on average`;
  $('empties').style.width = Math.max(empty ? 1 : 0, 100 * empty / 5000) + '%'; $('emptysay').textContent = `${plural(empty, 'hole')} with nothing inside`;
  $('sizesay').textContent = m === 1 ? 'One hole is just a heap in a box.' : m < 500 ? 'More holes, shorter piles.' : m <= 1000 ? 'Now most letters need only one or two looks. Some holes are still empty, and some letters still share.' : 'You are paying for a lot of empty wood, and the looks hardly change any more.';
}
$('many').addEventListener('input', size); size();

/* What pigeonholes are bad at */
quiz($('mid'), [
  ['Put the 10 holes in order first.', 'They are in order already: 0, 1, 2 and so on. But house 41 is in hole 1, and house 42 is in hole 2, beside houses 12 and 92.'],
  ['Look in holes 4, 5 and 6 only.', 'Hole 4 holds the houses that end in 4, such as 14 and 94. House 41 is in hole 1.'],
  ['Look at every letter, in every hole.', 'The rule spreads neighbours over all the holes. That is why it finds one letter so fast, and why it is no help with "from 40 to 60". For that, Line Up is the better power.', 1],
  ['Use Halve on each of the holes.', 'Halve needs things in order, and the letters inside a hole are not in order.']]);

/* Good rule or bad rule? */
window.KIT.sorter($('sort'), ['Good rule', 'Bad rule'], [
  ['1,000 mobile phone numbers in Singapore. The rule: the first digit.', 0, 'Mobile numbers here start with 8 or 9, so two holes would get everything.', 'Think of the numbers in your own phone. How many different first digits do they have?'],
  ['The same 1,000 phone numbers. The rule: the last two digits.', 1, 'There are 100 possible endings. If they are used about equally often, each hole gets about 10.', 'The owner always knows the last two digits. How many different endings are there?'],
  ['Lost property at school. The rule: the day on which it was found.', 0, 'The owner knows when the bottle was lost, but not when somebody found it.', 'Who has to use the rule later? The owner does not know that day.'],
  ['Library books that are numbered one after another. The rule: the last two digits of the number.', 1, 'The number never changes. The endings repeat only after 100 books, so every hole gets about the same.', 'Write down ten numbers that follow each other. What do their last two digits look like?'],
  ['Students in a school hall. The rule: how tall they are today.', 0, 'Students grow. Next year the same rule sends the same student to another place.', 'What happens to this rule after the holidays?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: ten hooks. If a hook is taken, try the next one */
const BAGS1 = [12, 25, 32, 42, 13]; let hooks, nth, slips;
const place = n => { let h = n % 10; while (hooks[h] !== null) h = (h + 1) % 10; return h; };
function hookStart() { hooks = Array(10).fill(null); nth = 0; slips = 0; $('hook2').hidden = !S.locks[1]; drawHooks(); tell($('hooksay'), 'Hang up bag 12 first.'); }
function drawHooks() {
  $('hooks').replaceChildren(...hooks.map((n, h) => { const b = el('button', null, 'hook'); b.append(el('small', h), el('b', n === null ? '' : n, n === null ? 'free' : 'bag')); b.disabled = nth >= BAGS1.length; b.setAttribute('aria-label', `Hook ${h}, ${n === null ? 'empty' : 'bag ' + n}`); b.addEventListener('click', () => hang(h)); return b; }));
  $('bagnow').textContent = nth < BAGS1.length ? `Bag ${BAGS1[nth]}` : 'All five bags are up';
}
function hang(h) {
  const n = BAGS1[nth], want = place(n), first = n % 10;
  if (h !== want) { slips++; tell($('hooksay'), hooks[h] !== null ? `Hook ${h} already has a bag. Try the next hook.` : h === first ? '' : `Bag ${n} ends in ${first}, so start at hook ${first}. ${hooks[first] !== null ? 'It is taken, so take the next free hook after it.' : 'That hook is free.'}`, 'no', 'Not there'); return; }
  hooks[h] = n; nth++; drawHooks();
  if (nth === BAGS1.length) { tell($('hooksay'), `Bag 13 had to go to hook 6, because hooks 3, 4 and 5 were taken. One question is left before the lock opens.`, 'yes', 'All in place'); $('hook2').hidden = false; }
  else tell($('hooksay'), `${h === first ? `Bag ${n} is on hook ${h}.` : `Hook ${first} was taken, so bag ${n} is on hook ${h}.`} Now hang up bag ${BAGS1[nth]}.`);
  const f = $('hooks').children[h]; if (f && !f.disabled) f.focus({ preventScroll: true });
}
$('hookagain').addEventListener('click', hookStart);
quiz($('sign'), [
  ['Nothing. Bag 42 is still easy to find.', 'Follow the rule. Start at hook 2, which has bag 12. Then hook 3 is empty, so you stop and say that bag 42 is not here. But it is on hook 4.'],
  ['Hang a sign on hook 3: "Used before. Keep looking."', 'An empty hook means "stop looking". The sign means "go on", so bag 42 is found on hook 4. A new bag may take the place of the sign.', 1],
  ['Move every bag one hook to the left.', 'Then bag 25 would be on hook 4, before the hook where its search begins. Nobody would find it.'],
  ['Always look at all ten hooks, just to be sure.', 'That finds the bag. But then the rule saves no work at all.']], () => unlock(1));

/* Lock 2: ten lists. stores(...) does what Python does with these programs */
const GAP = { rule: ['house // 10', 'house % 10', 'len(letters)'], put: ['holes[n] = [house]', 'holes.append(house)', 'holes[n].append(house)'], find: ['wanted % 10', 'wanted', 'n'] };
const gap = id => window.KIT.gap(id, { rule: 'Rule that gives the number of the hole', put: 'Line that puts the letter into the hole', find: 'Hole to look in' }[id], GAP[id]);
$('code').append('holes = [[] for i in range(10)]\nfor house in letters:\n    n = ', gap('rule'), '\n    ', gap('put'), '\n\nfound = False\nfor house in holes[', gap('find'), ']:\n    if house == wanted:\n        found = True\nprint(found)');
const CASES = [[[12, 25, 32, 47], 32], [[12, 25, 32, 47], 12], [[8, 30, 71], 71], [[5, 115, 60], 115], [[14, 23], 34], [[9, 19, 29, 39], 19]];
function stores(ls, wanted, c) {
  const holes = Array.from({ length: 10 }, () => []); let n;
  const at = k => { const q = k < 0 ? k + holes.length : k; if (q >= holes.length || q < 0) throw new RangeError('list'); return q; };
  try {
    for (const h of ls) {
      n = c.rule === GAP.rule[0] ? Math.floor(h / 10) : c.rule === GAP.rule[1] ? h % 10 : ls.length;
      if (c.put === GAP.put[0]) holes[at(n)] = [h]; else if (c.put === GAP.put[1]) holes.push(h); else { const p = holes[at(n)]; p.push(h); }
    }
    const p = holes[at(c.find === 'wanted % 10' ? wanted % 10 : c.find === 'wanted' ? wanted : n)];
    if (!Array.isArray(p)) return { kind: 'type' };
    return { kind: p.includes(wanted) ? 'True' : 'False' };
  } catch (e) { if (!(e instanceof RangeError)) throw e; return { kind: 'index' }; }
}
const RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => tell($('runsay'), RUNSAY));
$('run').addEventListener('click', () => {
  const c = { rule: $('g-rule').value, put: $('g-put').value, find: $('g-find').value }, no = (t, h) => tell($('runsay'), t, 'no', h);
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  for (const [ls, w] of CASES) {
    const r = stores(ls, w, c), want = ls.includes(w) ? 'True' : 'False'; if (r.kind === want) continue;
    const where = `With letters for houses ${ls.join(', ')}, looking for ${w}`;
    if (r.kind === 'index') no(`${where}, Python stops with an IndexError. There are only 10 holes, from 0 to 9. Which gap can give a bigger number?`, 'No such hole');
    else if (r.kind === 'type') no(`${where}, Python stops with a TypeError. The program added the letter to the wall as a new hole, and a number is not a hole that you can look into.`, 'That is not a hole');
    else if (c.put === GAP.put[0] && c.rule === GAP.rule[1] && c.find === GAP.find[0]) { wrong('gone'); no(`${where}, the answer is False. The new letter did not join the pile. It replaced the pile.`, 'A letter has gone'); }
    else if (c.put === GAP.put[1]) no(`${where}, the answer is ${r.kind}. The ten holes are still empty. Where did the letters go?`, 'Not found');
    else no(`${where}, the answer is ${r.kind}. The letter must be looked for with the same rule that put it away.`, 'Wrong hole');
    return;
  }
  if (c.rule === GAP.rule[2]) { no('All six answers are right. But the rule gives the same hole to every letter, so the program still looks at all of them. That is Devi\'s rule.', 'One big heap'); return; }
  tell($('runsay'), 'All six searches are right. You have written a small hash table. Python\'s dictionaries and sets are built on the same idea.', 'yes'); unlock(2);
});

/* Lock 3 */
quiz($('why'), [
  ['Nobody has ever been able to write such a rule.', 'That only tells you about the past. A proof must also cover the rules that nobody has thought of yet.'],
  ['There are more possible names than holes, so two names must share.', 'Give each name its own hole, and after 10,000 names the holes are used up. The next name must share, whatever the rule is. This is called the pigeonhole principle.', 1],
  ['With 10,000 letters and 10,000 holes, there is no room left.', 'There is room: one hole for each letter. A lucky set of 10,000 names could fit exactly. The trouble is that the rule must work for every possible name.'],
  ['A rule that mixes well is random, and random rules always clash.', 'A rule is never random: the same name must always give the same hole. And with only a few letters, there may be no clash at all.']], () => unlock(3));

/* Lock 4: parcels pass one at a time. Ask the wall for the missing half */
const PARCELS = [340, 615, 275, 480, 150, 820, 505, 710, 385], SUM = 1000; let pn, over4;
function belt() { pn = 0; over4 = false; drawBelt(); tell($('beltsay'), 'The first parcel weighs 340 g. Nothing is in the wall yet, but you can still ask.'); }
function drawBelt() {
  $('belt').replaceChildren(...PARCELS.map((g, i) => el('li', i === pn && !over4 ? num(g) + ' g' : i < pn || over4 ? 'in the wall' : '?', i === pn && !over4 ? 'now' : i < pn || over4 ? 'past' : '')));
  $('ask4').disabled = $('gram').disabled = over4; $('beltleft').textContent = over4 ? '' : `Parcel ${pn + 1} of ${PARCELS.length}`;
}
$('beltform').addEventListener('submit', e => {
  e.preventDefault(); if (over4) return;
  const q = +$('gram').value, now = PARCELS[pn], was = PARCELS.slice(0, pn);
  if (!$('gram').value.trim() || !Number.isFinite(q)) { tell($('beltsay'), 'Type a weight in grams first.'); return; }
  if (was.includes(q) && q + now === SUM) { over4 = true; drawBelt(); tell($('beltsay'), `${q} g is in the wall, and ${q} + ${now} = 1,000. You asked ${PARCELS.length} questions. Comparing every parcel with every other could take ${PARCELS.length * (PARCELS.length - 1) / 2}.`, 'yes', 'Found the pair'); unlock(4); return; }
  const ans = was.includes(q) ? `Yes, a parcel of ${q} g has passed. But ${q} + ${now} = ${num(q + now)}, not 1,000.` : `No parcel of ${q} g has passed.`;
  $('gram').value = '';
  if (++pn >= PARCELS.length) { over4 = true; drawBelt(); tell($('beltsay'), `${ans} The belt is empty, and the pair has passed you. When a parcel arrives, you can work out the weight of its partner. Ask for exactly that.`, 'no', 'Too late'); return; }
  drawBelt(); tell($('beltsay'), `${ans} The next parcel weighs ${PARCELS[pn]} g. What do you want to ask?`); $('gram').focus({ preventScroll: true });
});
$('beltagain').addEventListener('click', belt);

/* The stamp. Letters count 1 to 26 */
const val = ch => ch.charCodeAt(0) - 64; let used2 = [], last2 = '';
function stamp(kind) {
  const w = $('word').value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 14);
  if (!w) { tell($('stampsay'), 'Type a name or a word first.'); return; }
  if (last2 !== kind) { used2 = []; last2 = kind; }
  let h = 0; for (const ch of w) h = kind === 'add' ? h + val(ch) : h * 3 + val(ch);
  const hole = h % 10, twin = used2.find(([x, y]) => x !== w && y === hole); used2 = used2.filter(([x]) => x !== w); used2.push([w, hole]); used2 = used2.slice(-8);
  $('stamped').replaceChildren(...used2.map(([x, y]) => { const l = el('li', null, y === hole ? 'on' : ''); l.append(el('b', y), ' ' + x); return l; }));
  const work = kind === 'add' ? `${[...w].map(val).join(' + ')} = ${h}` : `Start with 0. For each letter, multiply by 3 and add the letter's number. The result is ${num(h)}`;
  tell($('stampsay'), `${work}. The last digit is ${hole}, so ${w} goes into hole ${hole}.` + (twin ? ` ${twin[0]} is there too.` : '') + (kind === 'add' && twin && [...twin[0]].sort().join('') === [...w].sort().join('') ? ' They have the same letters, so adding will always give them the same hole.' : ''));
}
$('stampadd').addEventListener('click', () => stamp('add')); $('stampmix').addEventListener('click', () => stamp('mix'));

lockHints([
  ['Look only at the last digit of the bag. That is the hook where you start.', 'If the hook is taken, go to the next higher number, until a hook is free.', 'Bag 42 goes to hook 4, and bag 13 goes to hook 6. For the question: what would stop somebody at hook 3 who is looking for bag 42?'],
  ['There are ten holes, from 0 to 9. Which rule always gives a number from 0 to 9?', 'holes[n] is one list. The new letter must join the list, and the old letters must stay.', 'To find a letter, use the same rule that put it there. Use it on the house that is wanted.'],
  ['How many different names can there be? How many holes are there?', 'Imagine that every hole already has one name in it. Where does the next name go?'],
  ['A parcel of 300 g has just come. Which weight would make 1,000 g together with it?', 'You do not have to remember anything. For each parcel, ask for 1,000 minus its weight.', 'Do this for every parcel, in order. When the wall says yes, you have found the pair.']]);
hookStart(); belt(); reset();
if (S.solved) reveal();
if (S.solved && !S.solved.skipped) { tell($('say'), 'You have already served this queue. Do it again, or finish it to open a new bag.'); }
})();
