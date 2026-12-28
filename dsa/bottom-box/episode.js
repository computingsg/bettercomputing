/* Wrong DSA, episode 2: stacks. The yard is a real problem in ports. Moving a box only because it is in the way is called a reshuffle. */
(() => {
const { $, el, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-2');
const wrong = window.KIT.wall([
  ['buried', '../img/2-buried.jpg', 'You put a box on top of one that was needed sooner. Now you have to move it again.', 'Run out of tickets in the yard.'],
  ['under', '../img/2-under.jpg', 'You took the bottom box first. The boxes above it did not approve.', 'Hiding in Lock 2.'],
  ['empty', '../img/2-empty.jpg', 'You told the crane to lift a box when there were none left. It lifted something.', 'Also hiding in Lock 2.']], S, save);

/* The yard. A tower is written from the bottom to the top, and each box has the number of its lorry */
const COLOUR = ['', 'yellow', 'green', 'grey', 'teal', 'orange', 'red'], SPOTS = ['A', 'B', 'C'], FIRST = [6, 1, 4, 5, 2, 3];
const LOAD = [null,
  ['Toys', 'In 1992, a ship lost 28,800 bath toys in a storm. Yellow ducks from it washed up as far away as Hawaii and Scotland.'],
  ['Shoes', 'In 1990, about 61,000 sports shoes fell off a ship. After three years in the sea, people could still wear them.'],
  ['Chairs', 'The modern container was a lorry driver\'s idea. In 1956, Malcom McLean sent the first 58 by ship.'],
  ['Phones', 'In 2021, one container ship got stuck in the Suez Canal for six days. More than 350 ships had to wait.'],
  ['Bubble tea cups', 'The ship behind you brought 300 containers. In 2025, Singapore\'s port handled over 44 million, counted in standard 20-foot sizes.'],
  ['The packet of tissues', 'Before containers, workers carried sacks and crates off the ships by hand.']];
let piles, next, held, digs, log, limit, best, over, free = false, hints = 0, tower = FIRST;
const HINTS = [
  'Encik Rahim: "Box 1 is under four others. All four must move. So where you put them is the only thing that you can choose."',
  'Encik Rahim: "Before you put a box down, look at what is under it. Will a lorry want one of those first?"',
  'Encik Rahim: "Put 3 down, then 2 on top of it. Lorry 2 comes before lorry 3, so nothing is in the way. Now do the same with 5 and 4."'];
const top = p => p[p.length - 1], soonest = p => Math.min(99, ...p);

/* The shortest list of moves that can empty a tower, found by trying every move, one step at a time */
function fewest(t) {
  const load = (s, n) => { let go = true; while (go) { go = false; for (const p of s) if (p.length && top(p) === n) { p.pop(); n++; go = true; } } return n; };
  const key = (s, n) => s.map(p => p.join('')).sort().join('|') + n;
  const s0 = [t.slice(), [], []], n0 = load(s0, 1), seen = new Set([key(s0, n0)]);
  for (let level = [[s0, n0, []]]; level.length;) {
    const after = [];
    for (const [s, n, path] of level) {
      if (n > t.length) return path;
      for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) if (i !== j && s[i].length) {
        const c = s.map(p => p.slice()); c[j].push(c[i].pop());
        const m = load(c, n), k = key(c, m); if (!seen.has(k)) { seen.add(k); after.push([c, m, [...path, [i, j]]]); }
      }
    }
    level = after;
  }
}
function start(t) {
  tower = t; piles = [t.slice(), [], []]; next = 1; held = null; digs = 0; log = []; over = false; best = fewest(t).length; limit = best + 1; clearFail(); how.off(false);
  $('factyear').textContent = `6 lorries, ${limit} tickets`; $('factsay').textContent = 'Every box that you load comes back to 2027, with one true thing about containers.';
  tell($('say'), 'Tap spot A to lift its top box.'); draw();
}
const box = (n, cls) => { const b = el('span', null, `cbox c${n}${cls ? ' ' + cls : ''}`); b.append(el('b', n)); return b; };
function draw() {
  $('spots').replaceChildren(...piles.map((p, i) => {
    const b = el('button', null, 'spot' + (held === i ? ' held' : held !== null ? ' free' : ''));
    /* The label holds the words on the button in the same order (letter, then boxes from the bottom), so that a person who speaks to the computer can say what is on the screen. The spaces between the parts keep them apart as words. */
    b.setAttribute('aria-label', `Spot ${SPOTS[i]}: ${p.length ? p.join(', ') + ' from the bottom. On top: ' + p[p.length - 1] + ' ' + COLOUR[p[p.length - 1]] : 'empty'}${held === i ? '. The top box is on the hook' : ''}`);
    b.append(el('i', SPOTS[i], 'mark'), ...p.flatMap((n, j) => [' ', box(n, held === i && j === p.length - 1 ? 'up' : '')]));
    b.addEventListener('click', () => tap(i)); return b;
  }));
  const l = $('lorry'), done = next > 6; l.className = 'lorry l' + next; l.hidden = done;
  $('cab').textContent = next; l.setAttribute('aria-label', `Lorry ${next}. It wants box ${next}, ${COLOUR[next] || ''}.`);
  $('queue').replaceChildren(...(done ? [el('li', 'All six lorries have gone.', 'none')] : [1, 2, 3, 4, 5, 6].filter(n => n >= next).map(n => el('li', n, 'q' + n))));
  $('stubs').replaceChildren(...Array.from({ length: limit }, (_, i) => el('li', log[i] ? log[i].b : '', log[i] ? 'used' : '')));
  $('left').textContent = `${limit - digs} ${limit - digs === 1 ? 'ticket' : 'tickets'} left`;
  $('again').textContent = over ? (free ? 'Give me another tower' : 'Try again') : 'Start again'; $('again').className = over ? 'go' : 'plain';
  $('hint').hidden = over || free;
}
const focus = i => $('spots').children[i].focus({ preventScroll: true });
function tap(i) {
  if (over) return;
  if (held === null) {
    if (!piles[i].length) { tell($('say'), `Spot ${SPOTS[i]} is empty. There is nothing to lift.`); return; }
    held = i; const b = top(piles[i]); draw(); focus(i);
    tell($('say'), `Box ${b} is on the hook. ` + (b === next ? 'Tap the lorry to load it.' : 'Tap another spot to put it down there.')); return;
  }
  if (held === i) { held = null; draw(); focus(i); tell($('say'), 'You put it back. No ticket used.'); return; }
  const b = piles[held].pop(), under = soonest(piles[i]); piles[i].push(b); held = null; digs++; log.push({ b, on: under < b ? under : 0 }); draw(); focus(i);
  if (digs >= limit && !clear()) { lose(); return; }
  tell($('say'), `Box ${b} is in spot ${SPOTS[i]}. ` + (piles.some(p => top(p) === next) ? `Box ${next} is on top now. Tap the lorry.` : `Lorry ${next} is waiting for box ${next}.`));
}
/* Can the lorries take everything without another move? */
function clear() { const s = piles.map(p => p.slice()); let n = next, go = true; while (go) { go = false; for (const p of s) if (p.length && top(p) === n) { p.pop(); n++; go = true; } } return n > 6; }
$('lorry').addEventListener('click', () => {
  if (over) return;
  const from = held === null ? piles.findIndex(p => top(p) === next) : held;
  if (from < 0) { tell($('say'), `Lorry ${next} wants box ${next}, and something is on top of it.`); return; }
  if (top(piles[from]) !== next) { tell($('say'), `This is box ${top(piles[from])}. Lorry ${next} only takes box ${next}.`); return; }
  const b = piles[from].pop(); held = null; next++; drive(b);
  $('factyear').textContent = b === 6 ? 'Box 6: the packet' : `Box ${b}: ${LOAD[b][0].toLowerCase()}`; $('factsay').textContent = LOAD[b][1];
  if (next > 6) { win(); return; }
  draw(); $('lorry').focus({ preventScroll: true });
  tell($('say'), `${LOAD[b][0]} are back in 2027. Lorry ${next} is here.`);
});
function drive(n) { if (showing()) return; const l = $('lorry').cloneNode(true); l.removeAttribute('id'); l.className = `lorry gone l${n}`; l.setAttribute('aria-hidden', 'true'); l.tabIndex = -1; l.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); l.querySelector('b').textContent = n; l.querySelector('.bed').append(box(n)); $('road').append(l); setTimeout(() => l.remove(), 1100); }
const blame = l => { const bad = l.filter(m => m.on); if (!bad.length) return ''; const m = bad[0]; return `You put box ${m.b} on top of box ${m.on}. Lorry ${m.on} comes first, so box ${m.b} was in the way again.`; };
function lose() {
  over = true; wrong('buried'); how.lost(); draw();
  const p = piles.find(q => q.includes(next)), n = p.length - 1 - p.indexOf(next);
  tell($('say'), `Box ${next} still has ${n} ${n === 1 ? 'box' : 'boxes'} on top of it. ${blame(log)}`, 'no', 'Out of tickets');
  failPic($('game'), '../img/2-buried.jpg', 'Devi and Irfan sit worn out at the foot of a wobbly tower of containers. Six lorry drivers wait with folded arms.',
    [['Devi', 'At least it is tidy.', '8%', '5%', '40%', '76%'], ['Irfan', 'It is one tower again.', '36%', '42%', '34%', '56%']]);
}
function win() {
  over = true;
  const text = digs === best ? `You moved ${digs} ${digs === 1 ? 'box' : 'boxes'}, and nobody can do it with fewer.` : `You used ${digs} tickets. It can be done with ${best}.`;
  if (!free) { S.solved = { log, digs }; save(); }
  free = true; draw(); reveal(); how.off(true);
  tell($('say'), text + ' Read on, or try another tower.', 'yes', 'All loaded');
}
$('again').addEventListener('click', () => {
  if (!over || !free) { start(tower); return; }
  let t; do { t = [1, 2, 3, 4, 5, 6].map(n => [Math.random(), n]).sort((a, b) => a[0] - b[0]).map(x => x[1]); } while (fewest(t).length < 3);
  start(t); $('game').scrollIntoView({ block: 'nearest' });
});
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); if (hints >= HINTS.length) how.ready(); });
let wasFree;
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'All six lorries have gone, and every box moved as few times as possible.',
  begin() { wasFree = free; start(tower); }, end() { free = wasFree; start(tower); },
  *steps() {
    const load = () => { const got = []; while (next <= 6 && piles.some(p => top(p) === next)) { got.push(next); $('lorry').click(); } return got; };
    const say = a => a.length === 1 ? `Lorry ${a[0]} can take its box now.` : `Lorries ${a.slice(0, -1).join(', ')} and ${a[a.length - 1]} can take their boxes now, one after the other.`;
    const plan = fewest(tower), p = piles.find(q => q.includes(next)), n = p.length - 1 - p.indexOf(next);
    yield `Lorry ${next} is first. ${n ? `There ${n === 1 ? 'is 1 box' : `are ${n} boxes`} on top of box ${next}, so ${n === 1 ? 'it' : 'they'} must move.` : 'Its box is on top already.'} Before each move, ask: will this box cover one that is needed sooner?`;
    let got = load(); if (got.length) yield say(got);
    for (const [i, j] of plan) {
      const b = top(piles[i]), under = soonest(piles[j]), on = top(piles[j]); tap(i); tap(j);
      yield under === 99 ? `Box ${b} goes to spot ${SPOTS[j]}. The spot is empty, so box ${b} covers nothing.` : under > b ? `Box ${b} goes on top of box ${on}. Lorry ${b} comes before lorry ${under}, so box ${b} will be gone in time.` : `Box ${b} goes into spot ${SPOTS[j]}, on top of box ${under}, which is needed sooner. So box ${b} must move once more. With this tower, every plan has at least one move like that.`;
      got = load(); if (next > 6) return say(got) + ' Nothing was in the way.'; if (got.length) yield say(got);
    }
    return 'All the boxes are loaded.';
  }
});
$('skip').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });

function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = true;
  const s = S.solved, moves = s && s.log ? s.log : [{ b: 3 }, { b: 2 }, { b: 5 }, { b: 4 }], count = n => moves.filter(m => m.b === n).length;
  $('bars').replaceChildren(...[1, 2, 3, 4, 5, 6].map(n => {
    const d = el('div'), row = el('i', null, 'hops'); row.append(...moves.filter(m => m.b === n).map(() => box(n, 'mini')));
    d.append(el('span', 'Box ' + n), row, el('span', count(n) === 1 ? '1 move' : count(n) + ' moves')); return d;
  }));
  $('barsay').textContent = !(s && s.log) ? 'This is the best plan. Boxes 2, 3, 4 and 5 are above box 1, so each of them must move once.'
    : s.digs === 4 ? 'Boxes 2, 3, 4 and 5 are above box 1, so each of them must move at least once. You moved each of them only once. That is why 4 cannot be beaten.'
    : `Boxes 2, 3, 4 and 5 are above box 1, so each of them must move once. One of yours moved twice. ${blame(moves)}`;
  $('powers').replaceChildren(...['Halve', 'Stack Up'].map((p, i) => el('li', p, i || window.KIT.read('wrongdsa-1').solved ? 'on' : '')), ...Array.from({ length: 6 }, () => el('li', '?')));
}

/* Halve meets a stack */
quiz($('mid'), [
  ['None. He can go straight to it.', 'He could do that with years, because Q can jump to any year. A crane cannot reach the middle of a tower.'],
  ['1', 'There are more than that above it. Count the boxes that are on top of box 5.'],
  ['4', 'Boxes 1, 2, 3 and 4 must come off first. Halve needs to reach the middle in one step, and a stack only lets you reach the top. How you store things decides which powers you can use.', 1],
  ['8', 'That would clear the whole tower except one box. The boxes below box 5 can stay where they are.']]);

/* Undo and redo are two stacks */
const EXTRA = ['Moustache', 'Crown', 'Glasses', 'Whiskers'];
let undo, redo, presses, fixed = false;
function doodle() { undo = ['Moustache', 'Crown', 'Glasses']; redo = []; presses = 0; tell($('certsay'), 'Remove the crown. Keep the moustache and the glasses.'); drawCert(); }
function drawCert() {
  EXTRA.forEach(x => { document.querySelector(`#cert [data-x="${x}"]`).style.display = undo.includes(x) ? '' : 'none'; });
  const list = (id, a) => $(id).replaceChildren(...(a.length ? a.map(x => el('li', x)) : [el('li', 'Empty', 'none')]));
  list('undos', undo); list('redos', redo);
  $('undo').disabled = !undo.length; $('redo').disabled = !redo.length;
  $('adds').replaceChildren(...EXTRA.map(x => { const b = el('button', x, 'plain'); b.disabled = undo.includes(x); b.addEventListener('click', () => { undo.push(x); redo = []; step(); }); return b; }));
}
function step() {
  presses++; drawCert();
  const now = undo.join(), goal = undo.length === 2 && undo.includes('Moustache') && undo.includes('Glasses');
  if (goal && !fixed) { fixed = true; tell($('certsay'), `${presses} presses. The crown was under the glasses, so the glasses had to come off first, like a box in the yard. Now look at the redo stack. It is empty, because adding something new clears it.`, 'yes', 'Ma will never know'); $('certfree').hidden = false; }
  else if (!fixed) tell($('certsay'), !undo.includes('Crown') && !undo.includes('Glasses') ? 'The crown is gone, but so are the glasses. Add them again.' : !undo.length ? 'Everything is off now.' : `On the certificate: ${undo.join(', ').toLowerCase()}. The crown must go. The glasses must stay.`);
  else tell($('certsay'), now ? 'Undo takes from the top of one stack and puts it on the other. Redo does the opposite.' : 'A clean certificate. Irfan can breathe again.');
}
$('undo').addEventListener('click', () => { redo.push(undo.pop()); step(); });
$('redo').addEventListener('click', () => { undo.push(redo.pop()); step(); });
$('certagain').addEventListener('click', () => { fixed = false; $('certfree').hidden = true; doodle(); });

/* Stack or queue? */
window.KIT.sorter($('sort'), ['Newest first', 'Oldest first'], [
  ['The Undo button in a drawing app.', 1, 'The last thing that you did is the first thing it takes back.', 'If Undo took back your oldest work first, you would lose the start of the drawing to fix the end.'],
  ['The line at a chicken rice stall.', 0, 'The person who has waited longest is served first.', 'Serve the newest person first, and the one at the front will never eat.'],
  ['The Back button in a browser.', 1, 'It takes you to the page that you saw just before this one.', 'Oldest first would throw you back to the first page you opened, every time.'],
  ['Five classmates send their work to one printer.', 0, 'The work that arrived first is printed first.', 'With newest first, your work could wait all day while other people keep sending theirs.'],
  ['A full lift opens its doors, and everybody wants to get out.', 1, 'The last person in is standing at the door, so that person gets out first.', 'The first person in is at the back. Nobody can climb over six people and a bicycle.'],
  ['You type three messages with no signal. Then the signal comes back.', 0, 'They are sent in the order that you typed them.', 'With newest first, your friend would read the punchline before the joke.']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: a dead-end lane */
const WANT = [3, 2, 5, 4, 1];
let lane, out, come;
function vans() { lane = []; out = []; come = 1; $('lane1').hidden = !S.locks[1]; tell($('vansay'), 'The lane is empty. Van 1 is waiting to come in.'); drawVans(); }
function drawVans() {
  const row = (id, a, none) => $(id).replaceChildren(...(a.length ? a.map(n => el('li', n, 'van')) : [el('li', none, 'none')]));
  row('road1', [1, 2, 3, 4, 5].filter(n => n >= come), 'No more vans'); row('inlane', lane, 'Empty'); row('gone', out, 'None yet');
  $('vin').disabled = come > 5 || out.length === 5; $('vout').disabled = !lane.length;
}
$('vin').addEventListener('click', () => { lane.push(come++); drawVans(); tell($('vansay'), `Van ${top(lane)} is in the lane. It is the only one that can drive out now.`); });
$('vout').addEventListener('click', () => {
  const v = lane.pop(), need = WANT[out.length]; out.push(v); drawVans();
  if (v !== need) { $('vin').disabled = $('vout').disabled = true; tell($('vansay'), `Van ${v} came out, but it was the turn of van ${need}. Start again, and think about which vans must already be in the lane.`, 'no'); return; }
  if (out.length === 5) { tell($('vansay'), 'All five left in the right order. You never moved a van twice. One question is left before the lock opens.', 'yes'); $('lane1').hidden = false; $('vin').disabled = true; return; }
  tell($('vansay'), `Van ${v} has gone. Van ${WANT[out.length]} must be next.`);
});
$('vanagain').addEventListener('click', vans);
quiz($('never'), [
  ['3, 2, 1', 'This one works. Let all three in, and then let them all out.'],
  ['2, 1, 3', 'This one works. Let 1 and 2 in, let both out, and then send 3 in and out.'],
  ['3, 1, 2', 'For van 3 to leave first, vans 1 and 2 must both be waiting in the lane. Van 2 came in after van 1, so van 2 must leave before it.', 1],
  ['2, 3, 1', 'This one works. Let 1 and 2 in and 2 out. Then let 3 in and out, and 1 goes last.']], () => unlock(1));

/* Lock 2: three gaps, tested on seven towers. runs(...) does what Python does with these lines */
const GAP = { cond: ['stack[-1] != "red"', 'stack[-1] != "red" and len(stack) > 0', 'len(stack) > 0 and stack[-1] != "red"'], take: ['stack[-1]', 'stack.pop(0)', 'stack.pop()'], put: ['aside = box', 'aside.append(box)', 'aside.insert(0, box)'] };
const gap = id => window.KIT.gap(id, { cond: 'Condition of the loop', take: 'Which box to take', put: 'Where to put it' }[id], GAP[id]);
$('code').append('aside = []\nwhile ', gap('cond'), ':\n    box = ', gap('take'), '\n    ', gap('put'), '\nif len(stack) > 0:\n    stack.pop()\nwhile len(aside) > 0:\n    stack.append(aside.pop())\nprint(stack)');
function runs(tower2, c) {
  const st = tower2.slice(); let aside = [], n = 0; const t = [];
  const holds = () => {
    if (c.cond === GAP.cond[2]) return st.length > 0 && top(st) !== 'red';
    if (!st.length) throw new RangeError('stack');
    return top(st) !== 'red';
  };
  try {
    while (holds()) {
      const b = c.take === 'stack[-1]' ? top(st) : c.take === 'stack.pop(0)' ? st.shift() : st.pop();
      if (c.put === 'aside = box') aside = b; else if (c.put === 'aside.append(box)') aside.push(b); else aside.unshift(b);
      t.push([st.slice(), typeof aside === 'string' ? aside : aside.slice()]);
      if (++n > 50) return { kind: 'forever', t };
    }
  } catch (e) { return { kind: 'empty', t }; }
  if (st.length) st.pop();
  if (typeof aside === 'string') return { kind: 'word', t, aside };
  while (aside.length) st.push(aside.pop());
  return { kind: 'done', t, st };
}
const NAMES = ['yellow', 'teal', 'orange', 'green', 'grey'];
const TOWERS = [0, 1, 2, 3, 4, 5].map(i => [...NAMES.slice(0, i), 'red', ...NAMES.slice(i)]).concat([NAMES]);
function judge(c) {
  for (const t of TOWERS) {
    const r = runs(t, c), want = t.filter(x => x !== 'red');
    if (r.kind === 'done' && r.st.join() === want.join()) continue;
    if (c.take === 'stack.pop(0)') return { kind: 'under', t, r };
    return { kind: r.kind === 'done' ? 'mixed' : r.kind, t, r, want };
  }
  return { kind: 'ok' };
}
const RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => { tell($('runsay'), RUNSAY); $('trace').replaceChildren(); });
$('run').addEventListener('click', () => {
  const c = { cond: $('g-cond').value, take: $('g-take').value, put: $('g-put').value }, say = (t, k, h) => tell($('runsay'), t, k, h);
  $('trace').replaceChildren();
  if (Object.values(c).includes('____')) { say('There is still a gap to fill.'); return; }
  const v = judge(c), lines = r => $('trace').append(...r.t.slice(0, 3).map(([s, a]) => el('li', `stack: ${s.join(' ') || '(empty)'}   aside: ${typeof a === 'string' ? a : a.join(' ')}`)));
  if (v.kind === 'ok') { say('The red box is gone from every tower, and the others are back in the same order. A tower without a red box is left as it was.', 'yes'); unlock(2); return; }
  const where = v.t.includes('red') ? `With ${v.t.length - 1 - v.t.indexOf('red')} ${v.t.length - 1 - v.t.indexOf('red') === 1 ? 'box' : 'boxes'} above the red one` : 'When there is no red box';
  if (v.kind === 'under') { wrong('under'); say('stack.pop(0) takes the box at the start of the list. That is the bottom of the tower, and there are boxes on it. Which end of the list is the top?', 'no', 'Wrong end'); }
  else if (v.kind === 'empty') { wrong('empty'); say(`${where}, the crane lifts every box and then looks for one more. Python stops with "IndexError: list index out of range". The program must check that a box is there before it looks at it.`, 'no', 'Nothing left to lift'); }
  else if (v.kind === 'forever') { say(`${where}, the program never stops. stack[-1] only looks at the top box. It does not lift it, so the same box is there next time.`, 'no', 'Going nowhere'); lines(v.r); }
  else if (v.kind === 'word') { say(`${where}, aside ends up as the word "${v.r.aside}". It should be a list of boxes. Each new box wiped out the one before it.`, 'no', 'Boxes lost'); lines(v.r); }
  else { say(`${where}, the boxes go back in the wrong order: ${v.r.st.join(', ')}. They should be ${v.want.join(', ')}. Which box must go back first?`, 'no', 'Mixed up'); lines(v.r); }
});

/* Lock 3 */
quiz($('why'), [
  ['Most of the time, the inner loop runs only once or twice.', '"Most of the time" is not a proof. If the wanted order is the exact reverse, the inner loop runs 1,000 times in one go, for the last van.'],
  ['The lane gets shorter every time the inner loop runs.', 'That is true, and it shows that the inner loop always stops. But the next van makes the lane longer again, so it does not limit the total.'],
  ['Each van is added once, and it cannot leave more often than it came.', 'There are 1,000 appends, so there can be at most 1,000 pops in the whole run, however they are shared out. A loop inside a loop does not always mean n x n steps.', 1],
  ['The inner loop has a condition, so it cannot run every time.', 'A condition can still be true very often. To beat Devi, you need a limit on the total.']], () => unlock(3));

/* Lock 4: the nearest taller block on the left. Known answers are kept in low[a][b], which means that a is lower than b */
const H = [7, 4, 2, 3, 6, 1, 5, 8], ASKS = 14, N = H.length;
let low, at, asks, ends, lost;
function blocks() { low = H.map(() => H.map(() => false)); at = 1; asks = 0; ends = [-1]; lost = false; tell($('viewsay'), 'Block 1 is beside the sea, so nothing is in its way. Now find what blocks the view from block 2.'); drawBlocks(); }
function learn(a, b) { low[a][b] = true; for (let k = 0; k < N; k++) for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (low[i][k] && low[k][j]) low[i][j] = true; }
function settled(i) { for (let j = i - 1; j >= 0; j--) { if (low[i][j]) return j; if (!low[j][i]) return null; } return -1; }
function drawBlocks() {
  const done = at >= N;
  $('blocks').replaceChildren(...H.map((h, i) => {
    const b = el('button', null, 'hdb' + (i === at ? ' me' : '') + (i < at && !done ? (low[i][at] ? ' low' : low[at][i] ? ' high' : '') : ''));
    const e = ends[i], known = e === undefined ? '' : e < 0 ? 'Sea view' : `Block ${e + 1}`;
    b.style.setProperty('--f', done || lost ? h : 5); b.disabled = i >= at || done || lost;
    b.setAttribute('aria-label', `Block ${i + 1}${known ? '. ' + (e < 0 ? 'It has a sea view' : 'Its view is blocked by block ' + (e + 1)) : ''}${i < at && !done ? (low[i][at] ? `. Lower than block ${at + 1}` : low[at][i] ? `. Taller than block ${at + 1}` : '') : ''}`);
    b.append(el('span', null, 'flat'), el('b', i + 1), el('small', known)); b.addEventListener('click', () => measure(i)); return b;
  }));
  $('asks').textContent = done ? '' : `${ASKS - asks} ${ASKS - asks === 1 ? 'ticket' : 'tickets'} left`;
}
function measure(j) {
  if (at >= N || lost) return;
  const me = at, known = low[j][me] || low[me][j], taller = H[j] > H[me]; asks++;
  if (taller) learn(me, j); else learn(j, me);
  let text = `Block ${j + 1} is ${taller ? 'taller' : 'lower'} than block ${me + 1}.` + (known ? ' You could have worked that out from your earlier tickets.' : '');
  const e = settled(me);
  if (e !== null) { ends.push(e); at++; text += e < 0 ? ` Nothing blocks block ${me + 1}. It has a sea view.` : ` It is the first one in the way of block ${me + 1}.`; if (e !== j && e >= 0) text = text.replace('It is the first one', `Block ${e + 1} is the first one`); }
  if (at >= N) { drawBlocks(); tell($('viewsay'), `You used ${asks} tickets. The secret is to forget. When a taller block arrives, every lower block before it can never be the first one in the way again, so throw it off the stack. Only the blocks still on the stack are worth measuring. Contest programmers call this a monotonic stack.`, 'yes', 'Two sea views, six angry buyers'); unlock(4); return; }
  if (asks >= ASKS) { lost = true; drawBlocks(); tell($('viewsay'), `${text} Block ${at + 1} is not finished. Some of your tickets measured a block that could never be the first one in the way. Which blocks can you skip?`, 'no', 'Out of tickets'); return; }
  drawBlocks(); if (e !== null) text += ` Now block ${at + 1}.`; tell($('viewsay'), text);
  const f = $('blocks').children[Math.min(j, at - 1)]; if (f) f.focus({ preventScroll: true });
}
$('viewagain').addEventListener('click', blocks);

/* The claw: a trip inside a trip */
let trips = [2027];
function drawTrips() { $('trips').replaceChildren(...trips.map(y => el('li', y, 'van'))); $('home').disabled = trips.length < 2; }
$('deeper').addEventListener('click', () => {
  const y = +$('year').value;
  if (!Number.isInteger(y) || !window.YEARS[y]) { tell($('tripsay'), 'Choose a whole year from 1965 to 2027.'); return; }
  if (trips.length > 6) { tell($('tripsay'), 'Q is out of paper. Go back a few years first.'); return; }
  trips.push(y); drawTrips(); tell($('tripsay'), `${y}. ${window.YEARS[y][0]}`);
});
$('home').addEventListener('click', () => { const y = trips.pop(); drawTrips(); tell($('tripsay'), trips.length === 1 ? 'Home. You always pass through every year again, in reverse.' : `You leave ${y} and land in ${top(trips)}, because that is where you came from.`); });

lockHints([
  ['Van 3 must leave first. Which vans have to be in the lane at that moment?', 'Send vans 1, 2 and 3 in. Then let two vans out.', 'After 3 and 2 have left, send 4 and 5 in. Then let the last three out.'],
  ['One of the towers has no red box, so the stack can become empty. What must the program check before it looks at the top box?', 'Python checks the part before "and" first. If that part is false, Python does not look at the other part.', 'The crane takes the top box off with pop(), and puts it on top of the pile called aside with append().'],
  ['Do not count the loops. Count the vans that are taken out of the lane.', 'How many times can the same van enter the lane? So how many times can it leave?'],
  ['You do not have to measure every block. If a new block is taller than its neighbour, can that neighbour ever be the answer for a later block?', 'A block that is hidden behind a taller and later one never matters again. Take it off your stack.', 'For each new block, begin with the block just before it. If that one is lower, go straight to the answer that you found for it.']]);
start(FIRST); doodle(); vans(); blocks(); drawTrips();
if (S.solved && S.solved.skipped) reveal(); else if (S.solved) { free = true; reveal(); tell($('say'), 'You have loaded this tower before. Do it again, or finish it to get a new one.'); draw(); }
})();
