/* Wrong DSA, Season 2, episode 1: running totals (prefix sums). The reader chooses which notes to write for 31 days of rain, and then answers six
   customers. With running totals, every answer needs two notes at most. Then one number turns out to be wrong */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, guide, showing, lockHints } = window.KIT;
const [S, save] = window.KIT.store('wrongdsa-s2-1'), IMG = '../img/s2-1-';
const wrong = window.KIT.wall([
  ['add', IMG + 'add.jpg', 'She has added the same week five times. It is still raining.', 'Run out of tickets.'],
  ['off', IMG + 'off.jpg', 'One day too many went away, and so did one sleeve.', 'Take away one day too many.'],
  ['most', IMG + 'most.jpg', 'He knows the wettest day. Nobody asked for the wettest day.', 'Choose notes that cannot answer the question.']], S, save);
const RAIN = [12, 0, 5, 31, 8, 0, 0, 14, 3, 22, 9, 6, 0, 17, 40, 2, 0, 11, 7, 25, 0, 4, 13, 0, 19, 8, 0, 35, 6, 1, 10];
const TOTAL = RAIN.reduce((a, r) => { a.push(a[a.length - 1] + r); return a; }, [0]), sum = (a, b) => TOTAL[b] - TOTAL[a - 1];
const WEEK = RAIN.map((_, i) => sum(i - i % 7 + 1, i + 1)), MOST = RAIN.map((_, i) => Math.max(...RAIN.slice(0, i + 1)));
const KINDS = [['The rain of that day', RAIN], ['The most rain on one day so far', MOST], ['All the rain since Monday', WEEK], ['All the rain since day 1', TOTAL.slice(1)]];
const PEOPLE = [['Mr Lim', 'three white shirts', 4, 6], ['Nurul', 'one school uniform', 1, 9], ['Uncle Bala', 'eleven bath towels', 10, 20], ['Auntie Swee Lian', 'her best curtains, and then she forgot them', 3, 28], ['The football captain', 'one sock', 15, 15], ['The bride', 'a wedding dress. The wedding is tomorrow', 8, 31]];
const TICKETS = 14;
const FACT = [
  ['A bucket for a year', 'In a normal year, about 2,113 mm of rain falls at Changi. If it all stayed where it fell, it would be more than two metres deep.'],
  ['Half a metre in a day', 'On 2 December 1978, 512.4 mm of rain fell at Paya Lebar in one day. This is still the record.'],
  ['Almost nothing', 'In February 2014, only 0.2 mm of rain fell at Changi in the whole month. It is the driest month on record.'],
  ['27 dry days', 'From 13 January to 8 February 2014, there was hardly any rain for 27 days in a row.'],
  ['What is a dry spell?', 'The weather service calls it a dry spell when less than 1 mm of rain falls in more than 14 days.'],
  ['He counted wet days', 'William Farquhar wrote down the rainy days in Singapore from 1820 to 1823. He had no app.'],
  ['Rain and doctors', 'Regular rain records began in 1869. The medical department kept them, because it wanted to know if rain and cholera were linked.'],
  ['The wettest month', 'In December 2006, 996.3 mm of rain fell at Buangkok. No other month in Singapore has had more.'],
  ['A wet year', 'In 2025, about 2,834 mm of rain fell at Changi. That is a third more than normal.'],
  ['Eyes in the sky', 'Singapore got its first weather radar in 1951. It can see rain that is still on its way.']];
const fact = i => { const [t, s] = FACT[i % FACT.length]; $('fact').replaceChildren(el('b', t), el('p', s)); };

/* Part 1: the queue */
let kind, who, used, terms, sign, state, asked = 0;
function reset() { clearFail(); how.off(false); kind = -1; who = 0; used = 0; terms = []; sign = 1; state = 'choose'; fact(0); draw(); tell($('say'), 'Choose the notes for tonight. You can start again and choose other notes as often as you like.'); }
function calendar(box, values, tag, press, cls) {
  box.replaceChildren(...values.map((v, i) => { const c = el(tag, null, cls ? cls(i) : ''); c.append(el('small', `Day ${i + 1}`), el('b', num(v))); if (press) { c.setAttribute('aria-label', `Day ${i + 1}, note ${v}`); c.addEventListener('click', () => press(i)); } return c; }));
}
const value = () => terms.reduce((a, [i, s]) => a + s * KINDS[kind][1][i], 0);
function draw() {
  $('choose').hidden = state !== 'choose'; $('serve').hidden = state === 'choose';
  $('kinds').replaceChildren(...KINDS.map(([t], i) => { const b = el('button', t); b.addEventListener('click', () => choose(i)); return b; }));
  $('stubs').replaceChildren(...Array.from({ length: TICKETS }, (_, i) => el('li', '', i < used ? 'used' : ''))); $('left').textContent = `${num(TICKETS - used)} of ${TICKETS} tickets left.`;
  $('again').className = state === 'lost' || state === 'won' ? 'go' : 'plain'; $('hint').hidden = state === 'lost' || state === 'won';
  if (kind < 0) return;
  const p = PEOPLE[Math.min(who, 5)], [name, what, a, b] = p;
  $('cust').replaceChildren(el('span', String(who > 5 ? 6 : who + 1), 'no-'), el('b', `${name}, ${what}`), el('p', a === b ? `Outside on day ${a} only.` : `Outside from day ${a} to day ${b}, both days included.`));
  calendar($('month'), KINDS[kind][1], 'button', i => { if (state !== 'serve') return; clearFail(); terms.push([i, sign]); if (sign > 0 && terms.length === 1 && kind > 1) sign = -1; draw(); tell($('say'), ''); $('month').children[i].focus({ preventScroll: true }); }, i => (i + 1 >= a && i + 1 <= b ? 'wash' : ''));
  $('plus').setAttribute('aria-pressed', sign > 0); $('minus').setAttribute('aria-pressed', sign < 0);
  $('sum').replaceChildren(...(terms.length ? [...terms.map(([i, s], k) => { const v = KINDS[kind][1][i], c = el('button', `${k || s < 0 ? (s < 0 ? '− ' : '+ ') : ''}${v}`); c.setAttribute('aria-label', `Remove ${v}`); c.addEventListener('click', () => { if (state !== 'serve') return; terms.splice(k, 1); draw(); }); return c; }), el('b', `= ${num(value())} mm`)] : [el('span', 'Tap the notes that you need.')]));
  $('answer').disabled = $('clear').disabled = !terms.length || state !== 'serve'; $('answer').textContent = terms.length ? `Give this answer (${terms.length} ${terms.length === 1 ? 'ticket' : 'tickets'})` : 'Give this answer';
}
function choose(i) { kind = i; state = 'serve'; draw(); tell($('say'), ['Every note is the rain of one day. The days with washing outside are yellow. Tap the notes that you want to add up.', 'Every note is the wettest day until then. Can you answer Mr Lim with these notes?', 'Every note is all the rain since the last Monday. Day 1, day 8, day 15, day 22 and day 29 are Mondays.', 'Every note is all the rain from day 1 to that day. The days with washing outside are yellow. You can add notes and take notes away.'][i]); }
$('plus').addEventListener('click', () => { sign = 1; draw(); }); $('minus').addEventListener('click', () => { sign = -1; draw(); }); $('clear').addEventListener('click', () => { terms = []; sign = 1; draw(); });
$('answer').addEventListener('click', () => {
  clearFail(); const [name, , a, b] = PEOPLE[who], got = value(), want = sum(a, b), cost = terms.length;
  if (used + cost > TICKETS) { tell($('say'), `This sum has ${cost} numbers, but you have only ${TICKETS - used} ${TICKETS - used === 1 ? 'ticket' : 'tickets'}.`); lose(); return; }
  used += cost;
  if (got !== want) {
    const days = a === b ? `day ${a}` : `days ${a} to ${b}`; let why = `Your sum is ${num(got)} mm, but that is not the rain of ${days}. Look at what each note holds, and try again.`;
    if (kind === 3 && got === TOTAL[b] - TOTAL[a]) { why = `You also took away day ${a}, but the washing was outside on that day. Which note stops just before it?`; wrong('off'); pic('off'); } else if (kind === 3 && got === TOTAL[b]) why = `This note holds all the rain since day 1. ${name} had nothing outside before day ${a}. What do you have to take away?`;
    else if (kind === 1) { why = `The wettest day tells you nothing about the other days. With these notes, you cannot answer ${name}. Start again, and choose other notes.`; wrong('most'); pic('most'); }
    terms = []; sign = 1; if (used >= TICKETS) { lose(); return; } draw(); tell($('say'), why, 'no'); return;
  }
  who++; terms = []; sign = 1; fact(who);
  if (who === PEOPLE.length) { win(); return; }
  if (used >= TICKETS) { lose(); return; }
  draw(); tell($('say'), `${num(want)} mm. Makcik Ros pays ${name === 'The football captain' ? 'for one sock' : name} $${(want / 10).toFixed(2)}. ${cost > 2 ? `That took ${cost} tickets.` : 'Next customer!'}`, 'yes');
});
function pic(k) {
  if (k === 'off') failPic($('game'), IMG + 'off.jpg', 'A puzzled customer holds up a shirt with only one sleeve. Makcik Ros covers her mouth, and Devi hides the missing sleeve behind her back.', [['Customer', 'Where is my first day?', '6%', '5%', '50%', '40%'], ['Devi', 'I took it away too.', '54%', '20%', '40%', '50%']]);
  else failPic($('game'), IMG + 'most.jpg', 'Irfan stands proudly next to one very full bucket and points at it. A long line of other buckets stands behind him, and the customers fold their arms.', [['Irfan', 'This was the wettest day!', '6%', '5%', '50%', '50%'], ['Customer', 'I asked about three days.', '50%', '21%', '46%', '60%']]);
}
function lose() {
  state = 'lost'; draw(); wrong('add'); how.lost();
  tell($('say'), kind === 3 ? `The tickets are gone, and ${6 - who} ${6 - who === 1 ? 'customer is' : 'customers are'} still waiting. Your notes are good. Two of them are enough for each customer.` : `The tickets are gone, and ${6 - who} ${6 - who === 1 ? 'customer is' : 'customers are'} still waiting. ${kind === 1 ? 'These notes cannot answer the question.' : 'You added many days again and again.'} Which notes would already hold a long sum?`, 'no', 'Out of tickets');
  if (kind !== 1) failPic($('game'), IMG + 'add.jpg', 'Devi is asleep on a mountain of paper strips full of sums. Kopi sleeps on her head. The queue of customers behind her is longer than before.', [['Makcik Ros', 'She was so fast this morning.', '6%', '5%', '54%', '55%'], ['Irfan', 'We need better notes.', '56%', '17%', '40%', '55%']]);
}
function win() {
  state = 'won'; draw(); how.off(true); tell($('say'), `You served all six customers with ${used} tickets. The bride had 24 days of washing outside, and Mr Lim had three. ${kind === 3 ? 'Both of them needed only two notes.' : 'Try it once more with other notes. You can do it with two for each customer.'} Read on.`, 'yes', 'The queue is empty'); part2();
}
$('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  const [, , a, b] = PEOPLE[Math.min(who, 5)];
  const H = kind === 3 ? [`Irfan: "The note of day ${b} holds all the rain since day 1. What is in it that you do not want?"`, a > 1 ? `Irfan: "Take away everything before day ${a}. One note holds exactly that."` : 'Irfan: "This washing was outside from day 1. So nothing has to go away."', a > 1 ? `Irfan: "Day ${a} must stay. So take away the note of day ${a - 1}."` : `Irfan: "The note of day ${b} is already the answer."`]
    : ['Irfan: "We add the same days for every customer. Which notes would already hold a long sum?"', 'Irfan: "I would like a note that is already a total. Then we could take something away from it."', 'Irfan: "Start again, and write all the rain since day 1."'];
  tell($('say'), H[asked++ % 3]); if (asked > 3) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Six customers, and only 11 tickets.', begin: reset, end: reset,
  *steps() {
    const go = (...t) => { t.forEach(([d, s]) => { sign = s; $('month').children[d - 1].click(); }); }, ok = () => $('answer').click();
    yield 'Adding day by day is too slow, because long stretches need many numbers. A note that is already a total saves all that work.';
    choose(3); yield 'So choose all the rain since day 1. Every note is the note before it plus the rain of one more day.';
    go([6, 1]); yield 'Mr Lim: day 4 to day 6. The note of day 6 holds the rain of days 1 to 6. That is too much.';
    go([3, -1]); yield 'Days 1, 2 and 3 have to go. The note of day 3 holds exactly those. Day 4 must stay, so do not take away the note of day 4.';
    ok(); go([9, 1]); yield 'Nurul: day 1 to day 9. Nothing comes before day 1, so one note is enough.';
    ok(); go([20, 1], [9, -1]); yield 'Uncle Bala: day 10 to day 20. Take the note of day 20, and take away the note of day 9.';
    ok(); go([28, 1], [2, -1]); yield 'Auntie Swee Lian: day 3 to day 28. That is 26 days, but it still needs only two notes.';
    ok(); go([15, 1], [14, -1]); yield 'One sock on day 15. The note of day 15 and the note of day 14 differ by the rain of one day.';
    ok(); go([31, 1], [7, -1]); yield 'The bride: day 8 to day 31. Take the last note, and take away the note of day 7.';
    ok(); return 'It is the same two steps every time: the note of the last day, minus the note of the day before the first one.';
  }
});

/* Part 2: one number was wrong */
let first = -1, h2 = 0;
function cat(done) {
  calendar($('month2'), TOTAL.slice(1), 'button', i => {
    if (S.cat) return;
    if (first < 0) { first = i; cat(); tell($('say2'), `First wrong note: day ${i + 1}. Now tap the last one that is wrong.`); return; }
    const [a, b] = [Math.min(first, i), Math.max(first, i)]; first = -1;
    if (a === 11 && b === 30) { S.cat = 1; save(); cat(); tell($('say2'), 'All 20 notes from day 12 to day 31 are 10 mm too low. Each of them has day 12 inside it. The notes before day 12 are still right.', 'yes'); $('ask2').hidden = false; $('hint2').hidden = true; return; }
    cat(); tell($('say2'), a > 11 ? 'The note of day 12 is wrong as well. The rain of day 12 is already in it.' : a < 11 ? `The note of day ${a + 1} was written before Kopi drank anything. Does it hold the rain of day 12?` : `And what about the note of day ${b + 2}? It was made from the note of day ${b + 1}.`, 'no');
  }, i => (S.cat ? (i > 10 ? 'bad' : '') : i === first ? 'at' : ''));
}
$('hint2').addEventListener('click', () => tell($('say2'), ['Irfan: "Which notes have the rain of day 12 inside them?"', 'Irfan: "Each note is made from the one before it. So a mistake never goes away again."', 'Irfan: "The first wrong note is day 12. Look at the last day of the month too."'][h2++ % 3]));
quiz($('catq'), [
  ['All the rain since day 1. It is the fastest way to answer.', 'It answers fast, but every morning you must correct up to 31 notes. That is a lot of work for a single question.'],
  ['The rain of each day. One correction changes one note, and one question is not much work.', 'Running totals are good when there are many questions and few changes. Here it is the other way round.', 1],
  ['Only the total of the whole month. It is the only one that anybody asks for.', 'It would work for the last day. But if Makcik Ros corrects day 5 twice, you no longer know what day 5 was before.']], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { cat: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* The two bars */
function cut() {
  let a = +$('from').value, b = +$('to').value; if (a > b) { if (document.activeElement === $('from')) b = $('to').value = a; else a = $('from').value = b; }
  $('fv').textContent = a; $('tv').textContent = b; const w = v => `${v / TOTAL[31] * 100}%`, bar = (t, v, c, off) => { const d = el('div', null, c), i = el('i'); i.style.width = w(v); i.style.marginLeft = w(off || 0); d.append(el('span', t), i, el('b', num(v))); return d; };
  $('cut').replaceChildren(bar(`Days 1 to ${b}`, TOTAL[b], 'all'), bar(a > 1 ? `Days 1 to ${a - 1}` : 'Before day 1', TOTAL[a - 1], 'gone'), bar(a === b ? `Day ${a}` : `Days ${a} to ${b}`, TOTAL[b] - TOTAL[a - 1], 'rest', TOTAL[a - 1]));
  $('cutsay').textContent = `${num(TOTAL[b])} − ${num(TOTAL[a - 1])} = ${num(TOTAL[b] - TOTAL[a - 1])} mm`; $('cut').setAttribute('aria-label', $('cutsay').textContent);
}
$('from').addEventListener('input', cut); $('to').addEventListener('input', cut); cut();

window.KIT.sorter($('sort'), ['Running Total', 'Something else'], [
  ['An online game keeps the points of every day last year. Players ask for their points between any two dates.', 1, 'Last year does not change, and there are many questions about stretches.', 'Will the points of last year change? And how many players will ask?'],
  ['Find the hottest day of last month.', 0, 'Look at each day once, and remember the hottest one. Taking away a total does not help you to find the biggest number.', 'You want the biggest number, not a sum. Can you take away the start and still know the hottest day?'],
  ['Signs along a cycling path show the distance from the start. How far is it from the sign at the bridge to the sign at the food centre?', 1, 'The signs are already running totals. Take one away from the other.', 'What does each sign show? It has already added up something for you.'],
  ['The price of every item in a shop changes every minute. Once a day, the owner wants the sum of ten prices.', 0, 'Just add the ten prices. The running totals would be wrong again after a minute.', 'The numbers change every minute. How often would you have to correct your notes?'],
  ['Find your own name in a list that is in order from A to Z.', 0, 'This is Halve, from Season 1. Nothing has to be added up.', 'Is there anything to add up here?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
const stops = (id, a, name) => $(id).append(...a.map((v, i) => { const d = el('div'); d.append(el('small', `${name} ${i + 1}`), el('b', v)); return d; }));
stops('stops', [5, 9, 9, 16, 20, 27], 'Stop');
const BUS = [['How many people got on at stop 4?', 7, 'Compare the counter after stop 4 with the counter just before it.'], ['How many people got on at stops 2, 3, 4 and 5 together?', 15, 'Stop 2 counts too. So what did the counter show just before stop 2?'], ['At which stop did nobody get on?', 3, 'If nobody gets on, the counter does not move.']];
$('busq').append(...BUS.map(([t], i) => { const l = el('label', t), n = el('input'); n.type = 'number'; n.id = 'bus' + i; n.inputMode = 'numeric'; l.append(n); return l; }));
$('busgo').addEventListener('click', () => {
  for (let i = 0; i < 3; i++) { const v = $('bus' + i).value; if (v === '') { tell($('bussay'), `"${BUS[i][0]}" still needs an answer.`); return; } if (+v !== BUS[i][1]) { tell($('bussay'), `"${BUS[i][0]}" It is not ${v}. ${BUS[i][2]}`, 'no'); return; } }
  tell($('bussay'), 'You took totals apart instead of adding them up. The counter never told you how many people got on at each stop, but you worked it out.', 'yes'); unlock(1);
});
/* Lock 2 */
$('code1').textContent = 'def notes(rain):\n    total = [0]\n    for mm in rain:\n        total.append(total[-1] + mm)\n    return total';
quiz($('readq'), [['[3, 3, 8]', 'The list already has a 0 in it before the loop begins. Nothing takes it out again.'], ['[0, 3, 0, 5]', 'This only copies the rain. Look at what append adds: total[-1] is the last note in the list.'], ['[0, 3, 3, 8]', 'It starts with 0. Then it adds 3, then 0, and then 5, always to the last note.', 1]], () => { $('write').hidden = false; });
const GAP = { a: ['last', 'last - 1', 'last + 1'], b: ['first', 'first - 1', 'first + 1'] };
$('code2').append('def rain_between(total, first, last):\n    return total[', window.KIT.gap('a', 'Which note to take', GAP.a), '] - total[', window.KIT.gap('b', 'Which note to take away', GAP.b), ']');
const TEST = [[4, 6], [1, 9], [10, 20], [15, 15], [8, 31]];
$('run').addEventListener('click', () => {
  const a = GAP.a.indexOf($('g-a').value), b = GAP.b.indexOf($('g-b').value); if (a < 0 || b < 0) { tell($('runsay'), 'There is still a gap to fill.'); return; }
  const at = i => TOTAL[i < 0 ? 32 + i : i];
  for (const [f, l] of TEST) {
    const x = at(l + [0, -1, 1][a]), y = at(f + [0, -1, 1][b]), want = sum(f, l), days = f === l ? `day ${f} only` : `day ${f} to day ${l}`;
    if (x === undefined || y === undefined) { tell($('runsay'), `For ${days}, the program stops with an IndexError. There is no note with the number ${x === undefined ? l + 1 : f + 1}.`, 'no', 'Error'); return; }
    if (x - y !== want) { tell($('runsay'), `For ${days}, the program says ${x - y} mm. The right answer is ${want} mm.${x - y === 0 && want ? ' It took away the same note that it started with.' : ''}`, 'no', 'Wrong answer'); return; }
  }
  tell($('runsay'), 'All five are right. The 0 at the front does a quiet job: when the washing was outside from day 1, the program takes away total[0], and nothing goes wrong.', 'yes'); unlock(2);
});
/* Lock 3 */
quiz($('why'), [
  ['Running totals need two steps in all, because every answer takes two notes.', 'Each answer takes two notes, but there are 100,000 answers. And somebody has to write the notes first.'],
  ['Adding day by day may need billions of steps. Running totals need about 300,000.', 'One step for each of the 100,000 notes, and two for each of the 100,000 people. Day by day, it could be 100,000 days for every one of the 100,000 people.', 1],
  ['Both ways need the same number of steps, but running totals do them the night before.', 'Writing the notes takes only 100,000 steps. Adding day by day repeats the same work for every person.'],
  ['Running totals only help if most of the stretches are short.', 'It is the other way round. For a stretch of two days, adding is just as fast. Long stretches are slow to add.']], () => unlock(3));
/* Lock 4 */
stops('seven', [5, 15, 0, 20, 10, 10, 5].map(v => v + ' mm'), 'Day');
$('go20').addEventListener('click', () => {
  const v = $('n20').value; if (v === '') { tell($('say20'), 'Type a number first.'); return; }
  if (+v === 5) { tell($('say20'), 'The running totals are 0, 5, 20, 20, 40, 50, 60 and 65. Five pairs of them are exactly 20 apart, and each pair is one stretch. If you put the old totals into pigeonholes, you find the partner of each new total at once. That works for a million days too.', 'yes'); unlock(4); return; }
  tell($('say20'), +v === 1 ? 'Day 4 alone has 20 mm. But several days together can also make 20 mm.' : +v < 5 ? 'There are more. A day with 0 mm can be inside a stretch, and it changes nothing about the sum. But it makes a new stretch.' : 'That is too many. Write down the running totals, beginning with 0, and look for pairs that are exactly 20 apart.', 'no');
});

/* The mountain pen */
const STEP = [1, 2, 1, -1, 2, 1, -2, -2, 1, 2, 2, -1, -2, -2, -1, -1]; let step = STEP.slice();
function peak() {
  let y = 0; const pts = [0]; step.forEach(s => { y += s; pts.push(y); }); const hi = Math.max(4, ...pts), lo = Math.min(-2, ...pts), X = i => 10 + i * 620 / 16, Y = v => 205 - (v - lo) / (hi - lo) * 185, NS = 'http://www.w3.org/2000/svg';
  const mk = (t, a) => { const e = document.createElementNS(NS, t); Object.entries(a).forEach(([k, v]) => e.setAttribute(k, v)); return e; }, line = pts.map((v, i) => `${X(i)},${Y(v)}`).join(' ');
  $('peak').replaceChildren(mk('polygon', { points: `10,${Y(0)} ${line} 630,${Y(0)}`, class: 'rock' }), mk('line', { x1: 0, x2: 640, y1: Y(0), y2: Y(0), class: 'ground' }), mk('polyline', { points: line, class: 'edge' }));
  $('steps').replaceChildren(...step.map((s, i) => { const b = el('button', s > 0 ? '+' + s : s < 0 ? '−' + -s : '0', s > 0 ? 'up' : s < 0 ? 'down' : ''); b.setAttribute('aria-label', `Step ${i + 1}: ${s}`); b.addEventListener('click', () => { step[i] = s === 2 ? -2 : s + 1; peak(); $('steps').children[i].focus({ preventScroll: true }); }); return b; }));
  $('peaksay').textContent = `The running totals are ${pts.slice(1).map(v => String(v).replace('-', '−')).join(', ')}. The top is at ${Math.max(...pts)}, and the pen ends at ${String(y).replace('-', '−')}.`;
}
$('wild').addEventListener('click', () => { step = STEP.map(() => Math.floor(Math.random() * 5) - 2); peak(); }); $('flat').addEventListener('click', () => { step = STEP.map(() => 0); peak(); }); peak();

lockHints([
  ['The counter shows everybody who got on since the first stop.', 'The people at one stop are the difference between two numbers that stand side by side.', 'For stops 2 to 5, take the number after stop 5, and take away the number after stop 1.'],
  ['total[-1] is the last thing in the list. The loop runs once for each day.', 'total[6] holds the rain of days 1 to 6. Which note holds only the days before day 4?', 'Test your gaps with one day only: first = 15 and last = 15. The answer must be the rain of day 15.'],
  ['Count the work of writing the notes, and the work of answering, one after the other.', 'Day by day, one long question can need 100,000 steps. How many questions are there?'],
  ['A stretch can be a single day, and it can also contain a day with 0 mm.', 'Write down the running totals, beginning with 0 before day 1. Two totals that are 20 apart make one stretch.', 'The totals are 0, 5, 20, 20, 40, 50, 60, 65. The number 20 is there twice, so count both.']]);
reset(); cat(); tell($('say2'), S.cat ? 'You have found them all: day 12 to day 31.' : 'These are the running totals that Devi wrote. Tap the first one that is wrong.'); $('ask2').hidden = !S.cat; $('hint2').hidden = !!S.cat;
if (S.half) part2(1);
if (S.solved) reveal();
})();
