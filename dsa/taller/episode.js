/* Wrong DSA, episode 3: sorting. Each new person finds a place in a line that is already in order, so Halve works again.
   The sergeant answers in the way that leaves the most places open, so luck never helps. */
(() => {
const { $, el, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-3');
const wrong = window.KIT.wall([
  ['mixed', '../img/3-mixed.jpg', 'You asked everybody, one by one. The parade left without you.', 'Run out of tickets on the field.'],
  ['back', '../img/3-back.jpg', 'You lined them up perfectly, the wrong way round.', 'Hiding in Lock 2.'],
  ['lost', '../img/3-lost.jpg', 'One person is in the line twice, and somebody else has disappeared.', 'Also hiding in Lock 2.']], S, save);
const tickets = n => `${n} ${n === 1 ? 'ticket' : 'tickets'}`;

/* The marchers: name, skin, hair and what is on the head */
const FOLK = [['Siti', '#c98d5e', 'scarf'], ['Boon', '#f0c39a', 'short'], ['Ravi', '#8d5a3b', 'curly'], ['Mei', '#f3cba6', 'bob'], ['Joe', '#dca577', 'glasses'], ['Zul', '#b97d50', 'short'], ['Lina', '#d49a6a', 'plaits'], ['Kumar', '#7c4d32', 'glasses']];
const FACT = [
  ['23,000 people', 'About 23,000 men, women and children took part in the first parade. The march-past took 90 minutes.'],
  ['Four ministers', 'Four ministers marched as well, dressed as officer cadets.'],
  ['60 dancers', '60 lion and dragon dancers ended the show. Seven minutes after they left, it began to rain.'],
  ['The sea dragon', 'That night, a lit-up dragon floated along the shore. It was 152 metres long and had 12,500 light bulbs.'],
  ['The storm', 'In 1968, a thunderstorm hit the parade. The parade went on.'],
  ['The evening', 'The parade started in the morning until 1973. That year, it moved to the evening for the first time.'],
  ['The flag', 'In 1970, a helicopter flew the state flag over the parade for the first time. The flag was 3 metres by 2.'],
  ['13 parades', 'In 1975, there was not one parade but 13, all over Singapore.']];
const HAIR = {
  scarf: '<path d="M22 44C20 20 80 20 78 44l6 44H16z" fill="#fff" stroke="#17181c" stroke-width="3"/>',
  short: '<path d="M27 46c-4-26 50-26 46 0l-3 8H30z" fill="#22222a"/>',
  curly: '<path d="M24 48c-8-10 2-26 12-24 8-8 20-8 28 0 10-2 20 14 12 24l-4 8H28z" fill="#22222a"/>',
  bob: '<path d="M23 68c-6-52 60-52 54 0l-8 4H31z" fill="#22222a"/>',
  glasses: '<path d="M27 46c-4-26 50-26 46 0l-3 8H30z" fill="#22222a"/>',
  plaits: '<path d="M27 46c-4-26 50-26 46 0l5 40-9 2-5-32H36l-5 32-9-2z" fill="#22222a"/>' };
function face(k) {
  const [, skin, look] = FOLK[k], t = document.createElement('template');
  t.innerHTML = `<svg viewBox="0 0 100 130" aria-hidden="true"><path d="M14 130c0-30 14-40 36-40s36 10 36 40z" fill="#fff" stroke="#17181c" stroke-width="3"/><path d="M24 98l12-6 44 38H62z" fill="#e0263c" stroke="#17181c" stroke-width="2"/><path d="M42 78v14l8 8 8-8V78z" fill="${skin}"/>${HAIR[look]}<ellipse cx="50" cy="56" rx="${look === 'scarf' ? 19 : 21}" ry="25" fill="${skin}" stroke="#17181c" stroke-width="3"/><circle cx="42" cy="55" r="2.8"/><circle cx="58" cy="55" r="2.8"/><path d="M43 67q7 6 14 0" fill="none" stroke="#17181c" stroke-width="2.6" stroke-linecap="round"/>${look === 'glasses' ? '<g fill="none" stroke="#17181c" stroke-width="2.4"><circle cx="42" cy="55" r="8"/><circle cx="58" cy="55" r="8"/></g>' : ''}<path d="M26 38c0-22 48-22 48 0z" fill="#fff" stroke="#17181c" stroke-width="3"/><path d="M22 38h56" stroke="#17181c" stroke-width="5" stroke-linecap="round"/></svg>`;
  return t.content.firstChild;
}

/* The field. row holds the people in line, shortest first. The new person fits into one of the gaps from lo to hi */
let row, now, lo, hi, used, spent, size = 6, limit, best, over, free = false, hints = 0, pair = null;
const need = k => Math.ceil(Math.log2(k + 1));
const HINTS = [
  'Sergeant Lim: "You do not have to ask everybody. The people in the line are already in order. What does that tell you?"',
  'Sergeant Lim: "If the new person is taller than Siti, then the new person is also taller than everyone on Siti\'s left. That is one ticket for many answers."',
  'Sergeant Lim: "Ask the person in the middle of the places that are left. It is your first power. Halve."'];
function start() {
  row = [0]; now = 1; lo = 0; hi = 1; used = 0; spent = [0]; over = false; pair = null; clearFail(); how.off(false);
  best = 0; for (let k = 1; k < size; k++) best += need(k);
  limit = best + 1;
  fact(0); tell($('say'), 'Siti is first in the line. Boon is next. Tap Siti to stand them back to back.'); draw();
}
function fact(i) { $('factyear').textContent = FACT[i][0]; $('factsay').textContent = FACT[i][1]; }
function draw() {
  const done = now >= size;
  $('field').classList.toggle('done', done);
  $('line').replaceChildren(...row.map((k, i) => {
    const out = !done && (i < lo || i >= hi), b = el('button', null, 'man' + (out ? ' out' : '') + (pair && pair.k === k ? ' asked' : ''));
    b.style.setProperty('--s', done ? 0.62 + 0.38 * i / (size - 1) : 0.8);
    b.setAttribute('aria-label', `${FOLK[k][0]}, place ${i + 1} from the left${done ? '' : out ? `. You already know the answer for ${FOLK[now][0]}` : `. Compare with ${FOLK[now][0]}`}`);
    b.disabled = done || over; b.append(face(k), el('b', FOLK[k][0])); b.addEventListener('click', () => ask(i)); return b;
  }));
  const d = $('duel'); d.replaceChildren(); d.hidden = done;
  if (!done) {
    const one = (k, big, cls) => { const s = el('span', null, 'who ' + cls + (big === null ? '' : big ? ' big' : ' small')); s.append(face(k), el('b', FOLK[k][0])); return s; };
    d.append(one(now, pair ? pair.taller : null, 'new'));
    if (pair) d.append(one(pair.k, !pair.taller, 'old'));
    else d.append(el('p', `Where does ${FOLK[now][0]} stand?`));
  }
  $('stubs').replaceChildren(...Array.from({ length: limit }, (_, i) => { let n = i, p = 1; while (p < spent.length && n >= spent[p]) n -= spent[p++]; return el('li', i < used ? FOLK[p][0] : '', i < used ? 'used' : ''); }));
  $('left').textContent = tickets(limit - used) + ' left';
  $('again').textContent = over ? (free ? 'Again, with 8 people' : 'Try again') : 'Start again'; $('again').className = over ? 'go' : 'plain'; $('hint').hidden = over;
}
function ask(i) {
  if (over) return;
  const me = FOLK[now][0], him = FOLK[row[i]][0]; let taller, known = false;
  if (i < lo) { taller = true; known = true; } else if (i >= hi) { taller = false; known = true; }
  else { const right = hi - i, left = i - lo + 1; taller = right === left ? Math.random() < 0.5 : right > left; if (taller) lo = i + 1; else hi = i; }
  used++; spent[now] = (spent[now] || 0) + 1; pair = { k: row[i], taller };
  let text = `${me} is ${taller ? 'taller' : 'shorter'} than ${him}.` + (known ? ' You could have worked that out without a ticket.' : '');
  if (lo === hi) {
    row.splice(lo, 0, now); fact(now); now++;
    text += ` There is only one place left, so ${me} steps into the line.`;
    if (now >= size) { win(); return; }
    lo = 0; hi = row.length; pair = null; text += ` Now find a place for ${FOLK[now][0]}.`;
  }
  if (used >= limit) { lose(text); return; }
  draw(); tell($('say'), text);
  const f = $('line').children[Math.min(Math.floor((lo + hi) / 2), row.length - 1)]; if (f) f.focus({ preventScroll: true });
}
function lose(text) {
  over = true; wrong('mixed'); how.lost(); draw();
  const n = size - now;
  const most = spent.reduce((m, v, p) => p && v - need(p) > m[0] ? [v - need(p), p] : m, [0, 0])[1];
  tell($('say'), `${text} ${n === 1 ? 'One person is' : n + ' people are'} still not in the line.` + (most ? ` ${FOLK[most][0]} used ${tickets(spent[most])}, and ${need(most)} would have been enough.` : ''), 'no', 'Out of tickets');
  failPic($('game'), '../img/3-mixed.jpg', 'The parade marches away in the distance. Devi, Irfan and one last marcher are left behind on an empty field.',
    [['Devi', 'I asked everybody!', '24%', '8%', '36%', '58%'], ['Irfan', 'That was the problem.', '50%', '24%', '42%', '14%']]);
}
function win() {
  over = true; pair = null;
  if (!free) { S.solved = { spent, used }; save(); }
  free = true; draw(); reveal(); how.off(true);
  tell($('say'), (used === best ? `You used ${used} tickets, and nobody can be sure of doing it with fewer in this way.` : `You used ${used} tickets. It can be done with ${best}.`) + ' Read on, or try a longer line.', 'yes', 'Everybody is in line');
}
$('again').addEventListener('click', () => { if (over && free) size = 8; start(); });
$('hint').addEventListener('click', () => { tell($('say'), HINTS[Math.min(hints++, HINTS.length - 1)]); if (hints >= HINTS.length) how.ready(); });
let wasFree;
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Everybody is in the line. Each new person needed only a few tickets, because the line was always in order.',
  begin() { wasFree = free; start(); }, end() { free = wasFree; start(); },
  *steps() {
    yield 'The people in the line are always in order, so one answer tells you about many people. The plan: count the places that are still possible, and ask the person in the middle.';
    while (!over) {
      const k = now, me = FOLK[k][0], asked = [];
      while (!over && now === k) {
        const a = lo, b = hi, i = (a + b) >> 1, him = FOLK[row[i]][0], places = b - a + 1; ask(i); asked.push(him);
        if (over && now >= size) return `${asked.length === 1 ? `Ask ${him}` : `Ask ${asked.slice(0, -1).join(', ')} and then ${him}`}, and ${me} has a place too. That was ${tickets(used)} for the whole line.`;
        if (k > 3) continue;
        const left = now === k ? hi - lo + 1 : 1;
        yield `${me} has ${places} possible places, and ${him} is in the middle of them. The answer leaves ${left === 1 ? `only 1 place, so ${me} steps into the line` : `${left} places`}.`;
      }
      if (k > 3) yield `${me} had ${k + 1} possible places. It is the same plan: ask ${asked.length === 1 ? asked[0] : asked.slice(0, -1).join(', ') + ' and then ' + asked[asked.length - 1]}. That is ${tickets(asked.length)} for a line of ${k} people.`;
    }
    return 'Everybody is in the line.';
  }
});
$('skip').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });

function reveal() {
  if (showing()) return;
  $('rest').hidden = false; $('skiprow').hidden = true;
  const s = S.solved, mine = s && s.spent ? s.spent : [0, 1, 2, 2, 3, 3], sum = mine.reduce((a, b) => a + b, 0);
  $('bars').replaceChildren(...mine.slice(1).map((n, i) => {
    const d = el('div'), r = el('i', null, 'hops'); r.append(...Array.from({ length: Math.max(n, i + 1) }, (_, j) => el('span', null, j < n ? 'tick' : 'tick off')));
    d.append(el('span', FOLK[i + 1][0]), r, el('span', `${n} of ${i + 1}`)); return d;
  }));
  $('barsay').textContent = `${s && s.spent ? 'You' : 'A good plan'} used ${sum} tickets. Asking everybody in the line, every time, could use 15. With 100 people, it is about 570 tickets against 4,950.`;
  $('powers').replaceChildren(...['Halve', 'Stack Up', 'Line Up'].map((p, i) => el('li', p, i === 2 || window.KIT.read('wrongdsa-' + (i + 1)).solved ? 'on' : '')), ...Array.from({ length: 5 }, () => el('li', '?')));
}

/* Halve on a longer line */
quiz($('mid'), [
  ['1', 'One answer only cuts the line in two. Devi could still belong in about 16 places.'],
  ['5', 'There are 32 places where she could stand. Each ticket halves them: 32, 16, 8, 4, 2, 1. It works only because the line is already in order.', 1],
  ['16', 'That is half of the line. But after the first ticket you can halve again, and again.'],
  ['31', 'That is asking everybody. The line is in order, so one answer tells you about many people.']]);

/* Is it worth sorting? */
window.KIT.sorter($('sort'), ['Sort first', 'Just look'], [
  ['Find your own worksheet, once, in a messy pile of 30.', 0, 'You need to look at 30 sheets at most, and then you are finished. Sorting them takes longer than that.', 'You would touch every sheet many times to save one short search.'],
  ['A library lends out thousands of books every day.', 1, 'Sorting is slow once, and then every search is fast. The library gets its time back on the first day.', 'With no order, every reader would have to walk past every shelf.'],
  ['Find the tallest person in your class.', 0, 'Remember the tallest so far, and look at everybody once. You do not need to know who is second.', 'That works, but you would find a place for everybody when you only need one person.'],
  ['Check if any two of 1,000 students have the same phone number.', 1, 'After sorting, equal numbers stand next to each other. You only have to compare neighbours.', 'Without sorting, you may have to compare every student with every other. That is almost 500,000 pairs.'],
  ['Check that every fan in the classroom is off.', 0, 'You must look at every fan anyway, and the order does not matter.', 'Putting the fans in order will not turn them off.']], () => { $('sortend').hidden = false; });

/* Two sorts, one after the other. Python's sort is stable too: people who tie keep the order that they had */
const BAND = [['Drummers', 158, 'g1'], ['Scouts', 149, 'g2'], ['Drummers', 141, 'g1'], ['Nurses', 163, 'g3'], ['Scouts', 170, 'g2'], ['Nurses', 146, 'g3'], ['Drummers', 166, 'g1'], ['Scouts', 155, 'g2']];
let band, twice = false, last;
const rising = a => a.every((p, i) => !i || a[i - 1][1] < p[1]), grouped = a => a.every((p, i) => !i || a[i - 1][0] <= p[0]);
const neat = a => grouped(a) && a.every((p, i) => !i || a[i - 1][0] !== p[0] || a[i - 1][1] < p[1]);
function drawBand() { $('band').replaceChildren(...band.map(([g, h, c]) => { const l = el('li', null, c); l.append(el('b', h), el('span', g)); return l; })); }
function sortBand(by, col) {
  band = band.slice().sort((a, b) => a[col] < b[col] ? -1 : a[col] > b[col] ? 1 : 0); drawBand();
  if (neat(band)) {
    tell($('bandsay'), 'You sorted by height first and by group last. The last sort decides the groups. People in the same group stay in the order that they already had, so they are still in order of height.', 'yes', 'Ready to march'); twice = true;
  } else if (rising(band)) tell($('bandsay'), last === 'group' ? 'Now the heights are in order, but the groups are mixed up again. The last sort is the one that you see.' : 'The heights are in order. The groups are not together yet.');
  else tell($('bandsay'), 'The groups are together. But look at the heights inside each group.');
  last = by;
}
$('byheight').addEventListener('click', () => sortBand('height', 1));
$('bygroup').addEventListener('click', () => sortBand('group', 0));
function mix() { band = BAND.slice(); last = null; drawBand(); tell($('bandsay'), 'You have only two buttons. Which one should you press last?'); }
$('bandagain').addEventListener('click', mix);

/* The tin */
const unlock = window.KIT.tin(S, save);

/* Lock 1: neighbours change seats */
const SEATS = [4, 1, 5, 2, 3], SWAPS = 5, inOrder = a => a.every((v, i) => !i || a[i - 1] < v);
let seats, swaps;
function cinema() { seats = SEATS.slice(); swaps = 0; $('cin2').hidden = !S.locks[1]; tell($('cinsay'), `You have ${SWAPS} swaps. Tap the arrows between two friends to swap them.`); drawSeats(); }
function drawSeats() {
  const end = swaps >= SWAPS || inOrder(seats);
  $('seats').replaceChildren(...seats.flatMap((n, i) => {
    const s = el('span', n, 'seat'); if (i === seats.length - 1) return [s];
    const b = el('button', '⇄', 'swap'); b.setAttribute('aria-label', `Swap friend ${n} and friend ${seats[i + 1]}`); b.disabled = end; b.addEventListener('click', () => swap(i)); return [s, b];
  }));
}
function swap(i) {
  const a = seats[i], b = seats[i + 1]; seats[i] = b; seats[i + 1] = a; swaps++; drawSeats();
  if (inOrder(seats)) { tell($('cinsay'), 'Each swap put one pair into the right order. There were 5 pairs in the wrong order, so 5 swaps is the fewest. One question is left before the lock opens.', 'yes'); $('cin2').hidden = false; return; }
  if (swaps >= SWAPS) { tell($('cinsay'), 'The lights are going out, and the friends are still not in order. At least one swap put a bigger number in front of a smaller one. That swap has to be undone later.', 'no', 'No swaps left'); return; }
  tell($('cinsay'), a > b ? `${b} is now in front of ${a}. ${SWAPS - swaps} ${SWAPS - swaps === 1 ? 'swap' : 'swaps'} left.` : `${b} is now in front of ${a}, but ${a} should come first. ${SWAPS - swaps} ${SWAPS - swaps === 1 ? 'swap' : 'swaps'} left.`);
  const f = $('seats').querySelectorAll('.swap')[i]; if (f) f.focus({ preventScroll: true });
}
$('cinagain').addEventListener('click', cinema);
quiz($('most'), [
  ['5', 'That was enough for the friends above. But they were not in the worst order.'],
  ['10', 'In the order 5, 4, 3, 2, 1, every pair is wrong. Each of the 5 friends makes a pair with 4 others, and that counts every pair twice. 5 x 4 / 2 = 10.', 1],
  ['20', 'Each of the 5 friends makes a pair with 4 others. But that counts the pair 1 and 2, and also the pair 2 and 1.'],
  ['25', '5 x 5 also counts each friend paired with themselves.']], () => unlock(1));

/* Lock 2: insertion sort with three gaps. sorts(...) does what Python does with these lines */
const GAP = { cond: ['line[j - 1] > person', 'j > 0 and line[j - 1] < person', 'j > 0 and line[j - 1] > person'], step: ['j + 1', 'j - 1', 'i - 1'], put: ['line[j] = person', 'line[i] = person', 'line[j - 1] = person'] };
const gap = id => window.KIT.gap(id, { cond: 'Condition of the inner loop', step: 'New value of j', put: 'Last line of the loop' }[id], GAP[id]);
$('code').append('for i in range(1, len(line)):\n    person = line[i]\n    j = i\n    while ', gap('cond'), ':\n        line[j] = line[j - 1]\n        j = ', gap('step'), '\n    ', gap('put'), '\nprint(line)');
function sorts(input, c) {
  const a = input.slice(), n = a.length, t = []; let steps = 0;
  const at = k => { const q = k < 0 ? k + n : k; if (q < 0 || q >= n) throw new RangeError('line'); return q; };
  try {
    for (let i = 1; i < n; i++) {
      const person = a[i]; let j = i;
      const holds = () => c.cond === GAP.cond[0] ? a[at(j - 1)] > person : j > 0 && (c.cond === GAP.cond[1] ? a[at(j - 1)] < person : a[at(j - 1)] > person);
      while (holds()) {
        a[at(j)] = a[at(j - 1)]; j = c.step === 'j + 1' ? j + 1 : c.step === 'j - 1' ? j - 1 : i - 1;
        if (++steps > 200) return { kind: 'forever', t, a };
      }
      a[at(c.put === 'line[i] = person' ? i : c.put === 'line[j] = person' ? j : j - 1)] = person;
      t.push(`i = ${i}   line: ${a.join(' ')}`);
    }
  } catch (e) { if (!(e instanceof RangeError)) throw e; return { kind: 'error', t, a }; }
  return { kind: 'done', t, a };
}
const LINES = [[150, 165, 142, 171, 158], [140, 150, 160, 170], [170, 160, 150, 140], [160, 150, 160, 145], [155], []];
const up = a => a.slice().sort((x, y) => x - y), same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
function judge(c) {
  for (const l of LINES) {
    const r = sorts(l, c), want = up(l);
    if (r.kind === 'done' && same(r.a, want)) continue;
    if (r.kind !== 'done') return { kind: r.kind, l, r };
    return { kind: !same(up(r.a), want) ? 'lost' : same(r.a, want.slice().reverse()) ? 'back' : 'mixed', l, r };
  }
  return { kind: 'ok' };
}
const RUNSAY = $('runsay').textContent;
$('code').addEventListener('change', () => { tell($('runsay'), RUNSAY); $('trace').replaceChildren(); });
$('run').addEventListener('click', () => {
  const c = { cond: $('g-cond').value, step: $('g-step').value, put: $('g-put').value }, no = (t, h) => tell($('runsay'), t, 'no', h);
  $('trace').replaceChildren();
  if (Object.values(c).includes('____')) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  const v = judge(c);
  if (v.kind === 'ok') { tell($('runsay'), 'All six lines are in order. Look at the inner loop again. Everybody who is taller moves one place to the right, and the new person steps into the space. This is called an insertion sort.', 'yes'); unlock(2); return; }
  const where = `With the line ${v.l.join(', ')}`, now2 = v.r.a.join(', ');
  if (v.kind === 'forever') no(`${where}, the program never stops. The inner loop moves j, and j must get closer to the front of the line each time.`, 'Going nowhere');
  else if (v.kind === 'error') no(c.step === 'j + 1' ? `${where}, j gets bigger until it is past the end of the line. Python stops with an IndexError. Which way is the front of the line?` : `${where}, the new person is the shortest, and j reaches 0. Then line[j - 1] is line[-1], which in Python means the last person. The program walks off the front and carries on from the back, until it stops with an IndexError.`, 'Off the end of the line');
  else if (v.kind === 'back') { wrong('back'); no(`${where}, the result is ${now2}. Everybody is in order, from tallest to shortest. Who should move to the right, taller people or shorter people?`, 'Wrong way round'); }
  else if (v.kind === 'lost') { wrong('lost'); no(`${where}, the result is ${now2}. Somebody has gone, and somebody else is there twice. Which place is empty when the inner loop stops?`, 'Somebody is missing'); }
  else no(`${where}, the result is ${now2}. Everybody is still there, but not in order.`, 'Still mixed up');
  $('trace').append(...v.r.t.slice(0, 4).map(x => el('li', x)));
});

/* Lock 3 */
quiz($('why'), [
  ['Nobody has found a way to do it with 6 tickets.', 'Perhaps nobody has looked hard enough. A proof must show that no plan can work, not even one that nobody has thought of.'],
  ['There are 10 pairs of people, so with 6 tickets at least 4 pairs are never compared.', 'You do not have to compare every pair. If Boon is taller than Siti, and Ravi is taller than Boon, you know the third answer without a ticket.'],
  ['There are 120 possible lines, and 6 answers can only tell 64 of them apart.', 'Each answer has 2 results, so 6 answers have 2 x 2 x 2 x 2 x 2 x 2 = 64 results. At least two different lines must give the same answers, and then you cannot know which one is right. No plan can escape this.', 1],
  ['The last person to join the line can need 3 tickets.', 'That is true if you add people one at a time. But it says nothing about a completely different plan.']], () => unlock(3));

/* Lock 4: five people, seven tickets. left holds every line that still fits the answers */
const FIVE = 5, SEVEN = 7;
const perms = a => a.length < 2 ? [a] : a.flatMap((v, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [v, ...r]));
const ALL = perms([0, 1, 2, 3, 4]);  // p[k] is the height of person k
let lines, pick, cost;
const above = (a, b) => lines.every(p => p[a] > p[b]);
function five() { lines = ALL; pick = null; cost = 0; drawFive(); tell($('fivesay'), 'Tap two people to stand them back to back.'); }
function drawFive() {
  const ids = [0, 1, 2, 3, 4], lev = k => Math.max(0, ...ids.filter(j => j !== k && above(k, j)).map(j => lev(j) + 1)), L = ids.map(lev), done = lines.length === 1;
  const X = k => 50 + k * 100, Y = k => 258 - L[k] * 52, NS = 'http://www.w3.org/2000/svg', g = $('links'); g.replaceChildren();
  ids.forEach(a => ids.forEach(b => {
    if (a === b || !above(a, b) || ids.some(m => m !== a && m !== b && above(a, m) && above(m, b))) return;
    const l = document.createElementNS(NS, 'line'); Object.entries({ x1: X(a), y1: Y(a), x2: X(b), y2: Y(b) }).forEach(([k, v]) => l.setAttribute(k, v)); g.append(l);
  }));
  $('five').querySelectorAll('button').forEach(b => b.remove());
  ids.forEach(k => {
    const b = el('button', FOLK[k][0], 'peg' + (pick === k ? ' on' : '')); b.style.left = X(k) / 5 + '%'; b.style.top = Y(k) / 3 + '%'; b.disabled = done || cost >= SEVEN;
    b.setAttribute('aria-pressed', pick === k); b.addEventListener('click', () => tapFive(k)); $('five').append(b);
  });
  $('fiveleft').textContent = done ? '' : tickets(SEVEN - cost) + ' left';
}
function tapFive(k) {
  if (pick === null) { pick = k; drawFive(); tell($('fivesay'), `${FOLK[k][0]} is ready. Tap somebody else.`); $('five').querySelectorAll('button')[k].focus({ preventScroll: true }); return; }
  if (pick === k) { pick = null; drawFive(); tell($('fivesay'), 'Tap two people to stand them back to back.'); return; }
  const a = pick, b = k, A = FOLK[a][0], B = FOLK[b][0]; pick = null;
  if (above(a, b) || above(b, a)) { drawFive(); tell($('fivesay'), `You already know that ${above(a, b) ? A : B} is taller than ${above(a, b) ? B : A}. No ticket used.`); return; }
  const yes = lines.filter(p => p[a] > p[b]), no = lines.filter(p => p[a] < p[b]), taller = yes.length === no.length ? Math.random() < 0.5 : yes.length > no.length;
  lines = taller ? yes : no; cost++; drawFive();
  if (lines.length === 1) { tell($('fivesay'), `You did it with ${tickets(cost)}. Lock 3 shows that 6 can never be enough for certain, so no plan can beat yours. Adding people one at a time can need 8.`, 'yes', 'The best that anybody can do'); unlock(4); return; }
  if (cost >= SEVEN) { tell($('fivesay'), `${lines.length} different lines still fit your answers. A good question leaves about half of the possible lines, whatever the answer is. Try comparing two pairs first.`, 'no', 'Out of tickets'); return; }
  tell($('fivesay'), `${taller ? A : B} is taller than ${taller ? B : A}. ${lines.length} possible lines are left.`);
}
$('fiveagain').addEventListener('click', five);

/* The whistle */
function blow(how) {
  const a = $('things').value.split(',').map(s => s.trim()).filter(Boolean).slice(0, 12);
  if (a.length < 2) { tell($('whistlesay'), 'Type at least two things, with commas between them.'); return; }
  if (how === 'numbers' && a.some(x => !Number.isFinite(+x))) { tell($('whistlesay'), `"${a.find(x => !Number.isFinite(+x))}" is not a number. Try "As words".`); return; }
  a.sort(how === 'numbers' ? (x, y) => x - y : (x, y) => x < y ? -1 : x > y ? 1 : 0);
  $('whistled').replaceChildren(...a.map(x => el('li', x, 'van')));
  const nums = a.every(x => Number.isFinite(+x)), odd = nums && how === 'words' && a.some((x, i) => i && +a[i - 1] > +x);
  tell($('whistlesay'), odd ? 'As words, Q compares the first character first. "1" comes before "9", so 100 comes before 9. This is why photo10 can appear before photo2 on a computer.' : how === 'numbers' ? 'In order of size.' : 'In the order of a computer\'s alphabet. Capital letters come before small ones.');
}
$('aswords').addEventListener('click', () => blow('words'));
$('asnumbers').addEventListener('click', () => blow('numbers'));

lockHints([
  ['Look at two friends who sit side by side. If the bigger number is on the left, they are in the wrong order.', 'Only swap two friends who are in the wrong order. Then no swap is wasted.', 'Friend 1 can move to the front with one swap. Then bring friend 2 forward, and then friend 3.'],
  ['The first person has nobody on the left. What must the program check before it looks at line[j - 1]?', 'Taller people move to the right. So the loop goes on while the person on the left is taller.', 'j moves one place to the left each time. At the end, place j is the empty one.'],
  ['Count two things: how many different lines are possible, and how many different sets of answers 6 tickets can give.', 'One ticket has 2 possible answers, two tickets have 4, and three have 8. How many do six have? Is that enough for all the lines of five people?'],
  ['Do not use the same person again too early. Compare two people, and then two others.', 'Next, compare the taller one of each pair. Now you have three people in order, and one who is shorter than one of them.', 'Place the fifth person among the three in order. Ask the middle one first. Two tickets are enough. Then do the same with the last person.']]);
start(); mix(); cinema(); five();
if (S.solved && S.solved.skipped) reveal(); else if (S.solved) { free = true; reveal(); tell($('say'), 'You have lined these people up before. Do it again, or finish it to get a longer line.'); }
})();
