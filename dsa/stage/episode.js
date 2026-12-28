/* Wrong DSA, Season 3, episode 2: trees. The reader takes a wooden stage down, branch by branch, with only two helpers who can hold a leaning part.
   Then one card with three lines does three jobs: build the stage, list its parts from left to right, and take it down */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints, lines } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-2'), IMG = '../img/s3-2-';
const wrong = window.KIT.wall([
  ['fall', IMG + 'fall.jpg', 'He pulled the pole that held up everything. He still has the pole.', 'Take a part that still carries something.'],
  ['lean', IMG + 'lean.jpg', 'Three leaning parts, and only two helpers.', 'Begin too many branches at the same time.'],
  ['air', IMG + 'air.jpg', 'The stage was ready first. Nobody had told the Big Pole.', 'Build something before the part below it.']], S, save);

/* A stage: each part with the parts that rest on it, from left to right */
const ON = { 'Big Pole': ['Back Wall', 'Floor'], 'Back Wall': ['Cloth', 'Sign'], Floor: ['Stand', 'Roof'], Stand: ['Drum', 'Gong'], Roof: ['Left Beam', 'Right Beam'], 'Left Beam': ['Flag', 'Bell'], 'Right Beam': ['Rope', 'Lamp Pole'], 'Lamp Pole': ['Lamp', 'Fan'] };
const on = p => ON[p] || [], PARTS = (function all(p) { return [p, ...on(p).flatMap(all)]; })('Big Pole'), under = p => PARTS.find(x => on(x).includes(p)), HELP = ['Devi', 'Old Irfan'];
const FACT = [['What does wayang mean?', 'It is the Malay word for a theatre show. The first record that uses it for Chinese street opera is from 1887.'], ['Two days up, less than two down', 'A wooden street stage takes about two days to build. After the last show, it is gone in about a day and a half.'], ['A free seat', 'People in the street probably did not pay. Businessmen, temples and associations paid the opera group.'], ['A red face', 'You can read a painted face. Red means brave and loyal.'], ['Where is the horse?', 'There is no horse on the stage. An actor who holds a whip is riding one.'], ['A wall made of silk', 'An embroidered cloth hangs across the stage. Behind it, the actors get ready.'], ['Please be quieter', 'In the 1970s, street operas could play only at certain places, because of the noise and the traffic.'], ['An empty first row', 'At getai shows in the seventh month, the first row stays empty. Those seats are for the ghosts.']];

/* Draws a stage as nested lists. The part at the bottom carries all the others. face(part) gives the button or the label */
const tree = (kids, part, face) => { const li = el('li'), k = kids(part); li.append(face(part)); if (k.length) { const u = el('ul'); u.append(...k.map(x => (x ? tree(kids, x, face) : el('li', 'nothing', 'none')))); li.append(u); } return li; };

let gone, state, hints = 0, held;
const left = (p, g = gone) => on(p).filter(x => !g.has(x)), leaning = (g = gone) => PARTS.filter(p => !g.has(p) && on(p).length === 2 && left(p, g).length === 1);
/* The next part of a way that needs only two helpers, or null if there is none any more */
function next(g) {
  const dead = new Set(), key = s => PARTS.map(p => +s.has(p)).join('');
  const go = s => { if (s.size === PARTS.length) return ''; const k = key(s); if (dead.has(k)) return null; for (const p of PARTS.slice().reverse()) { if (s.has(p) || left(p, s).length) continue; const t = new Set(s).add(p); if (leaning(t).length <= HELP.length && go(t) !== null) return p; } dead.add(k); return null; };
  return go(g);
}
function reset() { clearFail(); how.off(false); gone = new Set(); held = [null, null]; state = 'play'; draw(); tell($('say'), 'The whole stage is standing. Both helpers have free hands.'); }
function draw() {
  const now = leaning(); held = held.map(p => (now.includes(p) ? p : null)); now.forEach(p => { const i = held.indexOf(null); if (!held.includes(p) && i >= 0) held[i] = p; });
  const focus = document.activeElement && document.activeElement.dataset.part;
  $('stage').replaceChildren(tree(on, 'Big Pole', p => {
    const b = el('button', p), k = held.indexOf(p); b.dataset.part = p; b.disabled = state !== 'play' || gone.has(p); b.className = gone.has(p) ? 'gone' : now.includes(p) ? 'leans' : '';
    if (gone.has(p)) b.setAttribute('aria-label', `${p}, already down`); else if (now.includes(p)) b.append(el('small', k >= 0 ? `${HELP[k]} holds it` : 'nobody holds it'));
    b.addEventListener('click', () => take(p)); return b;
  }));
  if (focus) { const b = [...$('stage').querySelectorAll('button')].find(x => x.dataset.part === focus && !x.disabled) || $('stage').querySelector('button:not(:disabled)'); if (b) b.focus({ preventScroll: true }); }
  $('hands').replaceChildren(...HELP.map((h, i) => { const d = el('li', null, held[i] ? 'busy' : ''); d.append(el('b', h), el('span', held[i] ? `holds the ${held[i]}` : 'has free hands')); return d; }));
  $('left').textContent = gone.size ? `${gone.size} of ${PARTS.length} parts are on the lorry.` : `${PARTS.length} parts, and an empty lorry.`;
  const f = FACT[Math.min(FACT.length - 1, Math.floor(gone.size / 2))]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1])); $('again').className = state === 'play' ? 'plain' : 'go'; $('hint').hidden = state !== 'play';
}
function take(p) {
  if (state !== 'play' || gone.has(p)) return; clearFail(); const top = left(p);
  if (top.length) { lose('fall', `The ${p} still carried the ${top.join(' and the ')}. What must be gone before you take it?`, 'Crash'); return; }
  gone.add(p); const l = leaning(), below = under(p);
  if (gone.size === PARTS.length) { win(); return; }
  if (l.length > HELP.length) { lose('lean', `Now the ${l.slice(0, -1).join(', the ')} and the ${l[l.length - 1]} all lean, and there are only two helpers. Which branch could you finish before you begin another one?`, 'No hands left'); return; }
  draw(); tell($('say'), left(below).length ? `The ${p} is on the lorry. The ${below} leans now, and somebody holds it.` : `The ${p} is on the lorry. Nothing rests on the ${below} any more, so nobody has to hold it.`);
}
$('again').addEventListener('click', reset);
function win() { state = 'won'; draw(); how.off(true); tell($('say'), `All ${PARTS.length} parts are on the lorry, and nobody has a pole on the head. The Big Pole came last. Read on.`, 'yes', 'All down'); part2(); }
const PIC = {
  fall: ['A big heap of poles and boards in a cloud of dust. Irfan sits in the middle, still holds the big pole in his arms and has a red cloth on his head. Devi looks at him with her hands on her hips.', [['Devi', 'Well, we have the pole.', '3%', '3%', '45%', '30%'], ['Irfan', 'Was it an important one?', '50%', '3%', '47%', '36%']]],
  lean: ['Devi holds a leaning pole with both hands, and the older Irfan holds another one with his back and one foot. A third pole falls towards Uncle Poh, who holds up his hands. Kopi watches.', [['Devi', 'I have no hands left!', '3%', '3%', '42%', '35%'], ['Uncle Poh', 'And who has this one?', '57%', '3%', '41%', '80%']]],
  air: ['A finished stage with a roof and lanterns hangs in the air with nothing below it. Irfan sits on its edge with a hammer and looks down. Devi and Uncle Poh stand far below with open mouths.', [['Irfan', 'Why is everybody so small?', '3%', '3%', '46%', '45%']]] };
function lose(k, text, title) { state = 'lost'; draw(); wrong(k); how.lost(); tell($('say'), text, 'no', title); squarePic($('game'), IMG + k + '.jpg', ...PIC[k]); }
$('hint').addEventListener('click', () => {
  const n = next(gone), k = hints++;
  tell($('say'), n === null ? 'Uncle Poh: "Two helpers cannot finish it from here. Start again, and look for the branch that needs the most hands."'
    : k % 3 === 0 ? 'Uncle Poh: "Every half-finished branch keeps one helper busy. So finish the branch that you have begun."'
      : k % 3 === 1 ? 'Uncle Poh: "One side is small, and the other side is big. Do the big one first, while everybody still has free hands."'
        : `Uncle Poh: "I would take the ${n} next. Can you see why?"`);
  if (hints > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Two helpers were enough.', begin: reset, end: reset,
  *steps() {
    const go = (...a) => a.forEach(take);
    yield 'Before we touch anything, we look for the side that needs more hands. The Floor carries much more than the Back Wall. So we do the Floor first.';
    yield 'The Floor carries the Stand and the Roof. The Roof is the bigger one, and on the Roof, the Right Beam is bigger than the Left Beam. So we begin at the very top on the right.';
    go('Lamp', 'Fan'); yield 'The Lamp first, and then the Fan. The Lamp Pole leaned only for a moment. Now it is free, and nobody has to hold it.';
    go('Lamp Pole', 'Rope', 'Right Beam'); yield 'We finish this branch: the Lamp Pole, the Rope, and then the Right Beam itself. Now the Roof leans, and one helper holds it.';
    go('Flag', 'Bell', 'Left Beam'); yield 'We do the same on the left: the Flag, the Bell, and then the Left Beam. For a moment, both helpers were busy.';
    go('Roof'); yield 'Nothing rests on the Roof any more, so it comes down. Now the Floor leans.';
    go('Drum', 'Gong', 'Stand', 'Floor'); yield 'The Drum, the Gong, the Stand, and then the Floor. The big side is finished. Now the Big Pole leans, and one helper holds it.';
    go('Cloth', 'Sign', 'Back Wall'); yield 'The small side is easy, even with one busy helper: the Cloth, the Sign, and the Back Wall.';
    go('Big Pole'); return 'And now that pole. At every part, we did the same: first the two branches on it, and then the part itself.';
  }
});

/* Part 2: one card with three lines, for three jobs. null stands for a branch that is not there */
const SMALL = { 'Big Pole': ['Floor', 'Back Wall'], Floor: ['Drum', 'Roof'], Roof: ['Lamp', 'Flag'], 'Back Wall': ['Cloth', null] }, two = p => SMALL[p] || [];
$('small').append(tree(two, 'Big Pole', p => el('span', p)));
const CARD = ['Do this part.', 'Give this card to somebody for the left branch.', 'Give this card to somebody for the right branch.'], order = lines($('card'), CARD, [1, 0, 2]);
const walk = (o, p) => (p ? o.flatMap(k => (k === 0 ? [p] : walk(o, two(p)[k - 1]))) : []);
const JOBS = { build: ['Build it', 'fits'], list: ['List it', 'fits'], down: ['Take it down', 'fits'] };
const smallUnder = p => Object.keys(SMALL).find(x => SMALL[x].includes(p));
S.card = S.card || {};
function marks() { [...$('three').children].forEach(li => li.classList.toggle('ok', !!S.card[li.dataset.job])); if (Object.keys(JOBS).every(j => S.card[j])) $('ask2').hidden = false; }
function follow(job) {
  clearFail(); const w = walk(order(), 'Big Pole'); let bad = -1;
  if (job === 'build') bad = w.findIndex((p, i) => smallUnder(p) && !w.slice(0, i).includes(smallUnder(p)));
  if (job === 'down') bad = w.findIndex((p, i) => two(p).some(x => x && !w.slice(0, i).includes(x)));
  if (job === 'list') { const right = walk([1, 0, 2], 'Big Pole'); bad = w.findIndex((p, i) => p !== right[i]); }
  $('went').replaceChildren(...w.slice(0, bad < 0 ? w.length : bad + 1).map((p, i) => el('li', p, i === bad ? 'bad' : '')));
  if (bad < 0) { S.card[job] = 1; save(); marks(); const n = Object.keys(JOBS).filter(j => !S.card[j]).length;
    tell($('say2'), `${{ build: 'Every part had something to stand on.', list: 'This is the order in which you see the parts, from left to right.', down: 'Nothing fell, and the Big Pole came last.' }[job]}${n ? ` ${n === 1 ? 'One job is' : 'Two jobs are'} left.` : ''}`, 'yes', 'It works'); return; }
  const p = w[bad];
  if (job === 'list') { tell($('say2'), bad === 0 ? `The list begins with the ${p}. Which part is on the far left in the picture?` : `The ${p} is too early here. Look at the picture: which part comes after the ${w[bad - 1]}, if you go to the right?`, 'no', 'Not in this order'); return; }
  if (job === 'build') { wrong('air'); tell($('say2'), `The ${p} is ready, but the ${smallUnder(p)} is still on the lorry. What should it stand on?`, 'no', 'In the air'); squarePic($('game2'), IMG + 'air.jpg', ...PIC.air); return; }
  wrong('fall'); tell($('say2'), `Somebody took the ${p}, and it still carried the ${two(p).filter(x => x && !w.slice(0, bad).includes(x)).join(' and the ')}.`, 'no', 'Crash'); squarePic($('game2'), IMG + 'fall.jpg', ...PIC.fall);
}
[...$('three').children].forEach(li => li.querySelector('button').addEventListener('click', () => follow(li.dataset.job)));
let h2 = 0; $('hint2').addEventListener('click', () => tell($('say2'), ['Devi: "Read the card for the Big Pole first. When does the Big Pole itself get its turn: at the start, in the middle or at the end?"', 'Devi: "To build, a part must stand before its branches can. To take it down, it is the other way round."', 'Devi: "For the list, everything on the left comes before the part, and everything on the right comes after it."'][h2++ % 3]));
quiz($('cardq'), [
  ['Which branch is done first, the left one or the right one.', 'For building and for taking down, you may swap the two branches, and it still works. Try it. So this is not what makes the difference.'],
  ['When the part itself gets its turn: before, between or after its branches.', 'The two lines about the branches can stay in the same order all the time. Only one line moves.', 1],
  ['How many people get a card, because building needs more hands.', 'In all three jobs, every part gets exactly one card.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* How many cards wait at the same time */
quiz($('guess'), [
  ['1,023, because every part gets a card.', 'Every part gets one, but not at the same time. A card is thrown away as soon as its part and its branches are done.'],
  ['512, because half of the parts are at the top.', 'There are 512 parts at the top, but you do them one after the other.'],
  ['10, because the stage has ten levels.', 'Only the parts on the way from the bottom to where you are now have a card that is not finished. That is one for each level.', 1]], () => { $('levels').hidden = false; grow(); });
function grow() {
  const k = +$('high').value, tall = $('tall').checked, n = 2 ** k - 1, w = [['Parts, and so the work', n], ['Cards that are not finished, at the same time', tall ? n : k]];
  $('hv').textContent = num(n); $('ways').replaceChildren(...w.map(([t, v], i) => { const d = el('div', null, i ? 'tree' : ''), b = el('i'); b.style.width = `${Math.max(1, v / n * 100)}%`; d.append(el('span', t), b, el('strong', num(v))); return d; }));
  $('growsay').textContent = tall ? 'Now every part carries only one other part. The stage is one very tall tower, and no card can be finished before you reach the top.' : `With ${k} levels, ${num(n)} parts need only ${k} open cards. One more level doubles the parts, but it adds only one card.`;
}
$('high').addEventListener('input', grow); $('tall').addEventListener('change', grow);

sorter($('sort'), ['Branch by Branch', 'Something else'], [
  ['A laptop shows how big a folder is, with all the folders inside it.', 1, 'First the folders inside, and then the folder itself, as when you take the stage down.', 'Can you know the size of a folder before you know the sizes of the folders inside it?'],
  ['Find the MRT trip with the fewest stops, on a map with circles.', 0, 'You can reach a station in many ways, so this is not a tree. Explore looks at the map ring by ring.', 'In a tree, there is only one way to each part. Is that true for the MRT map?'],
  ['Show every reply in a long chat right below the message that it answers.', 1, 'First the message, and then its replies, each with its own replies. That is the order for building.', 'A reply can have replies, and those can have replies too. What does that look like?'],
  ['Find the cheapest of 40 drinks on a menu.', 0, 'Nothing rests on anything here. Look at each drink once and remember the cheapest.', 'Does any drink belong to another drink?'],
  ['Work out (3 + 4) × (8 − 2), piece by piece.', 1, 'The × carries two smaller sums. Both must be finished before the × gets its turn.', 'What must you know before you can multiply?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
const LQ = [['How big is the folder Computing?', 22, 'It holds one file and one folder. Work out the folder inside it first.'], ['How big is the folder School?', 37, 'Add the timetable, the folder Maths and the folder Computing.'], ['Devi swaps cat.jpg for a bigger picture. How many folders now have a different size?', 3, 'Begin at the picture, and go down to School. Which folders do you pass?']];
$('lockq').append(...LQ.map(([t], i) => { const l = el('label', t), n = el('input'); n.type = 'number'; n.id = 'lq' + i; n.inputMode = 'numeric'; l.append(n); return l; }));
$('lockgo').addEventListener('click', () => {
  for (let i = 0; i < 3; i++) { const v = $('lq' + i).value; if (v === '') { tell($('locksay'), `"${LQ[i][0]}" still needs an answer.`); return; } if (+v !== LQ[i][1]) { tell($('locksay'), `"${LQ[i][0]}" It is not ${v}. ${LQ[i][2]}`, 'no'); return; } }
  tell($('locksay'), 'Pictures is 19, Computing is 22, Maths is 13, and School is 37. Each folder waited for the folders inside it. And after a change, only the folders on one way down to School need a new number.', 'yes'); unlock(1);
});
$('code2').append(window.PYEDIT.editor({
  code: `def take_down(stage, part, done):
    # Write the names into the list done. Every part comes after the parts that rest on it.
    for top in stage[part]:
        ____
    done.append(____)

def levels(stage, part):
    # How many levels are there, if you count from this part upwards?
    highest = 0
    for top in stage[part]:
        highest = max(highest, ____)
    return ____

stage = {"Big Pole": ["Floor", "Wall"], "Floor": ["Drum"], "Wall": [], "Drum": []}
done = []
take_down(stage, "Big Pole", done)
print(done)
print(levels(stage, "Big Pole"))`,
  check: `def _t(_s, _p):
    _d = []
    take_down(_s, _p, _d)
    return _d
_a = {"A": []}
_b = {"A": ["B", "C"], "B": ["D", "E"], "C": [], "D": [], "E": ["F"], "F": []}
assert _t(_a, "A") == ["A"], "take_down: a stage with only the part A should give ['A'], but it gives " + str(_t(_a, "A")) + "."
_r = _t(_b, "A")
assert sorted(map(str, _r)) == list("ABCDEF"), "take_down: every part should be in the list once. A test with the parts A to F gives " + str(_r) + "."
assert _r == list("DFEBCA"), "take_down: a test should give D, F, E, B, C, A, but it gives " + ", ".join(_r) + "."
assert levels(_a, "A") == 1, "levels: a stage with only one part has 1 level, but your command says " + str(levels(_a, "A")) + "."
assert levels(_b, "A") == 4, "levels: a test with 4 levels gives " + str(levels(_b, "A")) + ". Which branch is the highest one, and does the part itself count too?"
assert levels({"A": ["B", "C"], "B": [], "C": ["D"], "D": []}, "A") == 3, "levels: the highest branch can also be the last one."
_c = {"A": ["B", "C", "D"], "B": [], "C": [], "D": ["E"], "E": []}
assert _t(_c, "A") == list("BCEDA"), "take_down: here, three parts rest on A. The list should be B, C, E, D, A, but it is " + ", ".join(map(str, _t(_c, "A"))) + "."
assert levels(_c, "A") == 3, "levels: a test with three branches should give 3, but it gives " + str(levels(_c, "A")) + "."`,
  hints: ['A command can use itself. In the first gap, give the same card to somebody for the branch top.', 'take_down(stage, top, done) writes the names of one branch into the list. After all the branches, the part itself comes to the end.', 'levels(stage, top) says how high one branch is. The part itself adds one level to the highest branch.'],
  way: ['____', 'take_down(stage, top, done)', 'part', 'levels(stage, top)', 'highest + 1'], win: 'You did not write how to do the whole stage. You wrote what to do at one part, and the command uses itself for the branches. It works for any number of branches, not only for two.' }, S.prog2, v => { S.prog2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['The building list and the taking-down list, because one of them begins with the Big Pole and the other one ends with it.', 'Take a stage with two parts: the Drum rests on the Floor. Both lists are the same, whether the Drum is on the left or on the right. So you cannot tell.'],
  ['The building list alone, because every part comes after the part that it stands on.', 'Floor, Drum, Gong. Does the Gong rest on the Drum or on the Floor? This list fits both.'],
  ['The building list and the left-to-right list, because one shows what carries, and the other one shows the sides.', 'The first name in the building list carries everything. Find it in the other list: all the parts before it are on its left, and the rest are on its right. Then do the same for each side.', 1],
  ['The left-to-right list alone, because it shows the parts as you see them in the picture.', 'It does not say what carries what. Drum, Floor, Gong could also be a tower with the Drum at the bottom.']], () => unlock(3));

/* Lock 4: a tree of poles. UP[i] is the joint below joint i */
const NS = 'http://www.w3.org/2000/svg', UP = [-1, 0, 0, 1, 1, 2, 2, 3, 3, 7, 9, 10, 4, 4, 13, 14];
{ const s = $('poles'), kids = i => UP.flatMap((u, j) => (u === i ? [j] : [])), pos = []; let col = 0;
  const put = (i, d) => { const k = kids(i); if (!k.length) pos[i] = [col++, d]; else { k.forEach(j => put(j, d + 1)); pos[i] = [k.reduce((a, j) => a + pos[j][0], 0) / k.length, d]; } }; put(0, 0);
  const x = i => 40 + pos[i][0] * 64, y = i => 330 - pos[i][1] * 49, mk = (t, o) => { const e = document.createElementNS(NS, t); Object.entries(o).forEach(([k, v]) => e.setAttribute(k, v)); s.append(e); };
  s.setAttribute('viewBox', `0 0 ${80 + (col - 1) * 64} 360`);
  UP.forEach((u, i) => { if (u >= 0) mk('line', { x1: x(i), y1: y(i), x2: x(u), y2: y(u) }); }); UP.forEach((u, i) => mk('circle', { cx: x(i), cy: y(i), r: i ? 9 : 13, class: i ? '' : 'root' })); }
$('lampgo').addEventListener('click', () => {
  const v = $('lamps').value; if (v === '') { tell($('lampsay'), 'Type a number first.'); return; }
  if (+v === 9) { tell($('lampsay'), 'The longest string does not touch the big joint at the bottom. At every joint, add the two highest branches, and keep the best sum that you have seen. A program does it in one walk, from the top down to the bottom, because each joint needs only the heights of its branches.', 'yes'); unlock(4); return; }
  tell($('lampsay'), +v === 8 ? 'That is the longest string through the big joint at the bottom. Must the string go through that joint?' : +v === 6 ? 'That is one way from the bottom to the top. The string may also go down again on another side.' : +v > 9 ? 'That is too long. Remember that the string cannot use a pole twice.' : 'There is a longer one. Choose a joint, and look for the two highest branches on it.', 'no');
});
quiz($('sureq'), [
  ['For a stage with only one part, because there is nothing to turn around.', 'One part backwards is still one part. Both lists are the same.'],
  ['For a tower, in which every part carries only one other part.', 'Taking it down goes from the top to the bottom. Backwards, that is from the bottom to the top, and that is the building list.'],
  ['For a stage in which some part carries two others.', 'Backwards, the right branch comes before the left one. You can still build with it, because every part has something to stand on. But it is not the same list.', 1],
  ['For none of them, because building is always taking down backwards.', 'Try it with three parts: a Floor with a Drum on the left and a Gong on the right.']]);

/* The tree that one card draws */
const c = $('grown'), g = c.getContext('2d'); let wind = 0, live = 0;
function branch(x, y, a, len, k, t) {
  if (!k) return; const b = a + wind * .05 * (t + 1), X = x + Math.cos(b) * len, Y = y + Math.sin(b) * len;
  g.beginPath(); g.moveTo(x, y); g.lineTo(X, Y); g.lineWidth = Math.max(1.2, len / 8); g.strokeStyle = k < 3 ? '#0b7a45' : '#5a3417'; g.stroke();
  if (k === 1) { g.beginPath(); g.arc(X, Y, 5, 0, 7); g.fillStyle = t % 2 ? '#e2352f' : '#22a45d'; g.fill(); }
  const s = +$('wide').value / 100; branch(X, Y, b - s, len * .76, k - 1, t + 1); branch(X, Y, b + s * .85, len * .76, k - 1, t + 1);
}
function paint() {
  const k = +$('deep').value; g.fillStyle = '#cfe8ff'; g.fillRect(0, 0, 900, 460); g.save(); if (S.flip) { g.translate(0, 460); g.scale(1, -1); } g.lineCap = 'round'; g.fillStyle = '#8bcf6b'; g.fillRect(0, 436, 900, 24); branch(450, 440, -Math.PI / 2, 104, k, 0); g.restore();
  $('grownsay').textContent = `${num(2 ** k - 1)} ${k === 1 ? 'branch' : 'branches'}, and still one card with three lines.${S.flip ? ' This is how programmers draw a tree. Perhaps they have not been outside for a while.' : ''}`; $('flip').textContent = S.flip ? 'Draw it like a gardener' : 'Draw it like a programmer';
}
const blow = w => { wind = Math.max(-2, Math.min(2, w)); if (!live) live = requestAnimationFrame(() => { live = 0; paint(); }); };
c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); blow(((e.clientX - r.left) / r.width - .5) * 4); }); c.addEventListener('pointerleave', () => blow(0));
['deep', 'wide'].forEach(i => $(i).addEventListener('input', paint)); $('flip').addEventListener('click', () => { S.flip = S.flip ? 0 : 1; save(); paint(); }); paint();

lockHints([
  ['The folder Pictures holds 12 and 7. That makes 19.', 'Computing is game.py and Pictures together: 3 and 19.', 'When a file grows, the folder around it grows, and so does the folder around that one.'],
  [],
  ['Try each answer with the smallest stages that you can think of: two parts, and three parts.', 'Which list tells you that a part is on the left side and not on the right side?'],
  ['How high are the two highest branches at the bottom joint? Add them, and remember the sum.', 'Now do the same at the joint on the left, one pole above the bottom.']]);
reset(); marks(); if (S.half) part2(1); if (S.solved) reveal();
})();
