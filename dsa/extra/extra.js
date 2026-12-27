/* Wrong DSA, Extra Tickets: warm-ups, the mixed bag, a real job and contest jobs. Uses kit.js */
(() => {
const { $, el, num, tell, store } = window.KIT;
const [S, save] = store('wrongdsa-extra');
['last', 'plan', 'ok', 'real', 'hole'].forEach(k => { S[k] = S[k] || {}; });
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), one = a => a[rnd(0, a.length - 1)];
const mix = a => { a = a.slice(); for (let i = a.length - 1; i; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const some = (n, a, b) => { const s = new Set(); while (s.size < n) s.add(rnd(a, b)); return [...s]; };
const list = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];
const count = (n, thing) => `${num(n)} ${thing}${n === 1 ? '' : 's'}`;
const tiles = (a, cls) => { const u = el('ul', null, 'tiles'); u.append(...a.map(t => el('li', t, cls && cls(t)))); return u; };

/* ---------- Warm-ups ----------
   A question has: what (the words), art (an element to look at, or nothing), show (the answer and the reason), and one of
   labels + judge(numbers), for answers that the reader types, or opts: [text, reply, 1 if right], or place, for the cards.
   judge gives back [1 if right, reply] */
function middle() {
  const lo = rnd(2, 60) * 5 + rnd(0, 4), n = rnd(9, 60), hi = lo + n - 1, best = Math.floor(n / 2), sum = lo + hi;
  return {
    what: `A phone is ringing in a hotel, in one of the rooms ${lo} to ${hi}. At each door you can hear if it rings here, in a lower room or in a higher room. Which door do you go to first?`,
    labels: ['Room'],
    judge: ([v]) => {
      if (v < lo || v > hi) return [0, `The phone is in one of the rooms ${lo} to ${hi}. Room ${v} is not one of them.`];
      const worst = Math.max(v - lo, hi - v);
      return worst === best ? [1, `If you are unlucky, ${count(worst, 'room')} are left. No other door does better.`] : [0, `If you are unlucky, ${count(worst, 'room')} are left. There is a door that leaves only ${best}.`];
    },
    show: `Add the two ends and divide by 2: (${lo} + ${hi}) ÷ 2 = ${sum / 2}. ${sum % 2 ? `So ${(sum - 1) / 2} and ${(sum + 1) / 2} are equally good.` : `Go to room ${sum / 2}.`} If you are unlucky, ${best} rooms are left.`
  };
}
function whatLeft() {
  const lo = rnd(2, 60) * 5 + rnd(0, 4), hi = lo + rnd(12, 60), m = Math.floor((lo + hi) / 2), up = rnd(0, 1), a = up ? m + 1 : lo, b = up ? hi : m - 1;
  return {
    what: `The phone is in one of the rooms ${lo} to ${hi}. You stop at room ${m}. The sound comes from a ${up ? 'higher' : 'lower'} room. Which rooms are still possible?`,
    labels: ['From room', 'to room'],
    judge: ([x, y]) => {
      if (x === a && y === b) return [1, `Room ${m} and every ${up ? 'lower' : 'higher'} room are out. ${count(b - a + 1, 'room')} are left.`];
      if ((up && x === m && y === b) || (!up && y === m && x === a)) return [0, `You have just stood at room ${m}, and it was not there. Leave that room out too.`];
      if (up ? x === lo && y <= m : y === hi && x >= m) return [0, `That is the half that you can throw away. The sound comes from a ${up ? 'higher' : 'lower'} room.`];
      return [0, `Start with ${lo} to ${hi}. Then take away room ${m} and every room that is ${up ? 'lower' : 'higher'}.`];
    },
    show: `The room is ${up ? 'higher' : 'lower'} than ${m}. So the rooms from ${a} to ${b} are left. Room ${m} is out, because you have already been there.`
  };
}
const looks = n => { let k = 0; while (n) { n = Math.floor(n / 2); k++; } return k; };
function howMany() {
  const n = one([rnd(5, 15), rnd(20, 60), rnd(70, 250), rnd(300, 1000), rnd(1200, 5000)]), k = looks(n), chain = []; for (let i = n; i; i = Math.floor(i / 2)) chain.push(num(i));
  return {
    what: `A list has ${num(n)} names, in order from A to Z. Your name is one of them. You always look at the middle, and you are always unlucky. How many names must you look at, if you count the last one, where you find it?`,
    labels: ['Names'],
    judge: ([v]) => v === k ? [1, `After each look, at most half of the names are left: ${chain.join(', ')}. That is ${k} looks.`]
      : v < k ? [0, `With ${count(Math.max(v, 0), 'look')} you can be sure only if the list has ${num(Math.max(2 ** v - 1, 0))} names or fewer.`] : [0, v >= n / 2 && n > 15 ? 'That is closer to looking at the names one by one. How many are left after the first look?' : 'You would find it, but you need fewer looks. Halve the number until nothing is left, and count.'],
    show: `Halve the number, and forget any remainder, until you reach 1: ${chain.join(', ')}. That is ${k} looks.`
  };
}
function trace() {
  let ops, st, takes, first;
  do {
    ops = []; st = []; takes = 0; const next = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]); let i = 0;
    for (let k = rnd(7, 9); k; k--) if (st.length > 1 && Math.random() < .45) { ops.push('Take one'); st.pop(); takes++; } else { ops.push('Put ' + next[i]); st.push(next[i++]); }
    first = ops.filter(o => o !== 'Take one').map(o => +o.slice(4));
  } while (takes < 2 || !st.length || st[st.length - 1] === first[first.length - 1] || first.length > 9);
  const top = st[st.length - 1], lastIn = first[first.length - 1];
  return {
    what: 'You start with no plates. "Put" adds a plate to the top of the pile, and "Take one" removes the top plate. Do all the steps in order. Which plate is on top at the end?',
    art: tiles(ops, t => t === 'Take one' ? 'take' : ''), labels: ['Plate'],
    judge: ([v]) => v === top ? [1, `From the bottom to the top, the pile is now ${list(st)}.`]
      : v === lastIn ? [0, `Plate ${v} was the last one to go on, but it did not stay there.`]
        : v === first[takes] && !st.includes(v) ? [0, 'You took plates from the bottom. Here, only the top plate can go.']
          : st.includes(v) ? [0, `Plate ${v} is still in the pile, but there is something on top of it.`] : [0, first.includes(v) ? `Plate ${v} has already been taken away.` : `Plate ${v} was never in the pile.`],
    show: `Draw the pile and cross out the top plate each time. At the end it is ${list(st)}, from the bottom to the top. So plate ${top} is on top.`
  };
}
/* The moves that give this order, or the pair that makes it impossible */
function leave(order) {
  const st = [], says = []; let next = 1;
  for (const w of order) { while (next <= w) { st.push(next); says.push('put ' + next); next++; } if (st[st.length - 1] !== w) return { bad: w, over: st.slice(st.indexOf(w) + 1), after: order[order.indexOf(w) - 1] }; st.pop(); says.push('take ' + w); }
  return { says };
}
const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
const ORDERS = perms([1, 2, 3, 4]), NEVER = ORDERS.filter(o => leave(o).bad), CAN = ORDERS.filter(o => !leave(o).bad && o.join('') !== '1234' && o.join('') !== '4321');
function never() {
  const bad = one(NEVER), b = leave(bad), why = `When plate ${b.after} leaves, plate ${b.over[b.over.length - 1]} is still above plate ${b.bad}. So plate ${b.bad} cannot be next.`;
  return {
    what: 'Plates 1, 2, 3 and 4 go onto a pile in that order. At any moment, you may take the top plate away. In which order can the plates never leave?',
    opts: mix([[bad.join(', '), why, 1], ...mix(CAN).slice(0, 2).map(o => [o.join(', '), `This order can happen: ${leave(o).says.join(', ')}.`])]),
    show: `The order is ${bad.join(', ')}. ${why}`
  };
}
const OPEN = '([{', SHUT = ')]}';
function brackets() {
  let s, st;
  do { s = []; st = []; for (let k = rnd(5, 8); k; k--) if (st.length && Math.random() < .42) s.push(SHUT[st.pop()]); else { const b = rnd(0, 2); st.push(b); s.push(OPEN[b]); } } while (st.length < 2 || st[0] === st[st.length - 1] || !s.some(c => SHUT.includes(c)) || OPEN.includes(s[s.length - 1]));
  const t = st[st.length - 1], names = ['round', 'square', 'curly'];
  return {
    what: 'In a program, the bracket that opened last must close first. The next bracket has to close one of these. Which one is it?', art: tiles(s, () => 'mono'), small: 1,
    opts: [0, 1, 2].map(b => [SHUT[b], b === t ? `The newest bracket that is still open is ${OPEN[t]}, so it closes first.` : st.includes(b) ? `A ${names[b]} bracket is still open, but a newer one is open inside it.` : `No ${names[b]} bracket is open here.`, b === t]),
    show: `Cross out each pair that is already closed. These are still open: ${st.map(b => OPEN[b]).join(' ')}. The last one is ${OPEN[t]}, so the next bracket is ${SHUT[t]}.`
  };
}
const cards = () => ({ what: 'Take the red card and put it into its place, so that the line goes from small to large. Then do the same with the next one.', place: some(6, 10, 99) });
const insertion = (a, k) => [...a.slice(0, k).sort((x, y) => x - y), ...a.slice(k)];
function halfway() {
  let a, k, right, small, all;
  do { a = some(6, 10, 99); k = rnd(3, 4); right = insertion(a, k); all = a.slice().sort((x, y) => x - y); small = [...all.slice(0, k), ...a.filter(x => !all.slice(0, k).includes(x))]; } while (new Set([a, right, small, all].map(String)).size < 4);
  return {
    what: `A program puts these cards in order. It starts on the left, takes one card at a time, and puts it into its place among the cards before it. It has now dealt with the first ${k} cards. Which line do you see?`, art: tiles(a),
    opts: mix([[right.join(', '), `The first ${k} cards are in order among themselves. The program has not looked at the others yet.`, 1],
      [small.join(', '), `Here the ${k} smallest cards of all are in front. To do that, the program must already have looked at every card.`], [all.join(', '), 'This is the finished line. The last cards have not had their turn yet.']]),
    show: `Take the first ${k} cards, ${list(a.slice(0, k))}, and put them in order. Leave the other cards alone: ${right.join(', ')}.`
  };
}
function swaps() {
  let a, w; do { a = mix([1, 2, 3, 4, 5]).slice(0, 5); w = a.flatMap((x, i) => a.slice(i + 1).filter(y => y < x).map(y => `${x} and ${y}`)); } while (w.length < 2 || w.length > 7);
  return {
    what: 'You may only swap two cards that are side by side. What is the smallest number of swaps that puts these cards in order, from small to large?', art: tiles(a), labels: ['Swaps'],
    judge: ([v]) => v === w.length ? [1, `These pairs were the wrong way round: ${w.join('; ')}. One swap can only fix one pair.`]
      : v < w.length ? [0, 'That is too few. Count every pair in which the bigger card stands on the left, even if the two cards are far apart.'] : [0, 'You can do it with fewer. Never swap two cards that are already the right way round.'],
    show: `Count the pairs in which the bigger card is on the left: ${w.join('; ')}. That is ${w.length}. One swap of neighbours can only fix one pair, so you need ${w.length} swaps.`
  };
}
function remainder() {
  const h = rnd(6, 9), n = rnd(h * 2 + 1, 99), r = n % h, q = Math.floor(n / h);
  return {
    what: `A wall has ${h} holes, with the numbers 0 to ${h - 1}. The rule is: divide the number on the letter by ${h}, and use the remainder. Which hole does letter ${n} go into?`, labels: ['Hole'],
    judge: ([v]) => v === r ? [1, `${n} = ${q} × ${h} + ${r}. The remainder is ${r}.`] : v < 0 || v >= h ? [0, `There is no hole ${v}. The holes go from 0 to ${h - 1}.`]
      : v === q ? [0, `That is how many times ${h} goes into ${n}. The rule uses what is left over.`] : v === n % 10 ? [0, 'That is the last digit. This wall has a different rule.'] : [0, `Count up in steps of ${h} until you are just below ${n}. How much is left?`],
    show: `${h} goes into ${n} ${q === 1 ? 'once' : `${q} times`}, and that makes ${q * h}. ${n} - ${q * h} = ${r}. So letter ${n} goes into hole ${r}.`
  };
}
const piles = (a, rule) => { const p = {}; a.forEach(n => { (p[rule(n)] = p[rule(n)] || []).push(n); }); return p; }, most = p => Math.max(...Object.values(p).map(x => x.length));
function fullest() {
  let a, p, m, h; do { a = some(8, 11, 99); p = piles(a, n => n % 10); m = most(p); h = Object.keys(p).filter(k => p[k].length === m); } while (m < 2 || m > 4 || h.length > 1);
  return {
    what: 'These eight letters go into ten holes. The rule is the last digit. Later, somebody asks for one of them, and you are unlucky. How many letters do you have to look at?', art: tiles(a), labels: ['Letters'],
    judge: ([v]) => v === m ? [1, `Hole ${h[0]} is the fullest. It has ${list(p[h[0]])}, and the unlucky letter is the last one that you look at.`] : v === 8 ? [0, 'You do not need to look at all of them. The rule tells you which hole to open, and you leave the others shut.']
      : v < m ? [0, `That is not enough if the letter is in hole ${h[0]}. How many letters are in there?`] : [0, 'No hole has that many letters. Find the fullest one.'],
    show: `Group the letters by their last digit. The fullest hole is ${h[0]}, with ${list(p[h[0]])}. In the unluckiest case, you look at all ${m} of them.`
  };
}
function bestRule() {
  const dig = [n => Math.floor(n / 100), n => Math.floor(n / 10) % 10, n => n % 10], name = ['The first digit', 'The middle digit', 'The last digit']; let a, m, good;
  do {
    good = rnd(0, 2); const pool = [0, 1, 2].map(() => mix([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, rnd(2, 3))), sp = mix([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    a = [...new Set(Array.from({ length: 8 }, (_, i) => +[0, 1, 2].map(d => d === good ? sp[i] : one(pool[d])).join('')))];
    m = dig.map(f => most(piles(a, f)));
  } while (a.length < 8 || m.some((x, i) => i !== good && x < 3));
  return {
    what: 'You have ten holes, 0 to 9, for the letters of these eight houses. Which rule is the best one for this wall?', art: tiles(a),
    opts: dig.map((f, i) => { const p = piles(a, f), k = Object.keys(p).find(x => p[x].length === m[i]); return i === good ? [name[i], 'Every letter gets a hole of its own, so you only ever look at one.', 1] : [name[i], `Hole ${k} would get ${m[i]} of the 8 letters: ${list(p[k])}.`]; }),
    show: `Write down that digit for every house, and look for digits that come back. ${name[good]} is different for all eight houses.`
  };
}
const DRILL = [['Halve', '../', [middle, whatLeft, howMany]], ['Stack Up', '../bottom-box/', [trace, never, brackets]], ['Line Up', '../taller/', [cards, halfway, swaps]], ['Pigeonhole', '../holes/', [remainder, fullest, bestRule]]];
const tabs = [1, 2, 3, 4].map(i => $('w' + i)), nth = [0, 0, 0, 0]; let power = 0, run = 0, now, clean;
function solved() {
  S.last[power] = Date.now(); save(); $('showme').hidden = true; if (clean) run++;
  $('enough').hidden = run < 3; $('again').className = 'go';
}
function ask() {
  const kinds = DRILL[power][2], box = $('dbox'); now = kinds[nth[power]++ % kinds.length](); clean = true;
  tell($('dsay'), ''); box.replaceChildren(); $('what').textContent = now.what; $('showme').hidden = false; $('enough').hidden = true; $('again').className = 'plain';
  if (now.art) box.append(now.art);
  const mark = (ok, text) => { tell($('dsay'), text, ok ? 'yes' : 'no'); if (!ok) { clean = false; run = 0; } };
  if (now.labels) {
    const f = el('div', null, 'answer'), ins = now.labels.map(t => { const l = el('label', t), i = el('input'); i.type = 'number'; i.inputMode = 'numeric'; l.append(i); f.append(l); return i; }), b = el('button', 'Check', 'go');
    const check = () => {
      if (ins.some(i => i.value === '')) { tell($('dsay'), ins.length > 1 ? 'Type a number in both boxes first.' : 'Type a number first.'); return; }
      const [ok, text] = now.judge(ins.map(i => Math.round(+i.value))); mark(ok, text); if (ok) { b.disabled = true; ins.forEach(i => { i.disabled = true; }); solved(); }
    };
    now.stop = () => { b.disabled = true; ins.forEach(i => { i.disabled = true; }); };
    b.addEventListener('click', check); ins.forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter') check(); })); f.append(b); box.append(f);
  } else if (now.opts) {
    const o = el('div', null, now.small ? 'short opts' : 'opts');
    o.append(...now.opts.map(([t, why, ok]) => { const b = el('button', t); b.addEventListener('click', () => { mark(ok, why); b.classList.add(ok ? 'yes' : 'no'); if (ok) { now.stop(); solved(); } }); return b; }));
    now.stop = () => [...o.children].forEach(b => { b.disabled = true; }); box.append(o);
  } else {
    const line = [now.place[0]], left = now.place.slice(1), row = el('div', null, 'line'), hand = el('div', null, 'hand'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'The line');
    const at = c => line.filter(x => x < c).length;
    const draw = () => {
      const c = left[0]; row.replaceChildren(); hand.replaceChildren();
      line.forEach((x, i) => { if (c) row.append(hole(i, c)); row.append(el('b', x)); }); if (c) { row.append(hole(line.length, c)); hand.append('Your card:', el('b', c), el('span', left.length === 1 ? 'This is the last one.' : `${left.length - 1} more after this one.`)); }
    };
    const put = c => { line.splice(at(c), 0, c); left.shift(); draw(); if (left.length) { const h = row.querySelector('.here'); if (document.activeElement === document.body) h.focus({ preventScroll: true }); } };
    const hole = (i, c) => {
      const b = el('button', '+', 'here'); b.setAttribute('aria-label', !i ? `In front of ${line[0]}` : i === line.length ? `After ${line[i - 1]}` : `Between ${line[i - 1]} and ${line[i]}`);
      b.addEventListener('click', () => {
        if (i === at(c)) { put(c); if (left.length) tell($('dsay'), `${c} is in its place.`); else { mark(1, 'The line is in order. After every card, the line was already in order, so each new card had only one place.'); solved(); } }
        else mark(0, i && line[i - 1] > c ? `${c} would stand after ${line[i - 1]}, but ${c} is smaller.` : `${c} would stand in front of ${line[i]}, but ${c} is bigger.`);
      }); return b;
    };
    now.next = () => { const c = left[0], i = at(c); put(c); tell($('dsay'), `${c} goes ${!i ? 'to the front, because it is smaller than all the others' : i === line.length - 1 ? 'to the end, because it is bigger than all the others' : `between ${line[i - 1]} and ${line[i + 1]}`}.`); if (!left.length) $('showme').hidden = true; };
    draw(); box.append(hand, row);
  }
}
const pickTab = i => {
  power = i; run = 0; tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; }); $('drill').setAttribute('aria-labelledby', 'w' + (i + 1));
  $('dtitle').textContent = DRILL[i][0]; $('back').href = DRILL[i][1];
  const days = Math.floor((Date.now() - S.last[i]) / 864e5); $('since').hidden = !(days >= 7); $('since').textContent = $('since').hidden ? '' : `You last practised this ${days} days ago. Try it once before you read the episode again.`;
  ask();
};
tabs.forEach((t, i) => { t.addEventListener('click', () => pickTab(i)); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: 3 }[e.key]; if (d) { const j = (i + d) % 4; pickTab(j); tabs[j].focus(); } }); });
$('again').addEventListener('click', ask);
$('showme').addEventListener('click', () => { clean = false; run = 0; if (now.next) now.next(); else { tell($('dsay'), now.show); now.stop(); $('showme').hidden = true; $('again').className = 'go'; } });
/* An episode links to its own warm-up with #w1 to #w4 */
const byLink = () => { const m = /^#w([1-4])$/.exec(location.hash); if (m) { pickTab(m[1] - 1); $('warm').scrollIntoView({ behavior: 'instant' }); } return m; };
window.addEventListener('hashchange', byLink); if (!byLink()) pickTab(0);

/* ---------- The mixed bag ----------
   ep is the number of the right power. no: what to say about the other powers, by number (the rest get their own question back).
   irfan and turn: a question, and three answers: [text, reply, 1 if right] */
const POWER = [['Halve', 'After one look, can I throw half away?'], ['Stack Up', 'Must the newest thing come first?'], ['Line Up', 'Would it help if everything stood in order?'], ['Pigeonhole', 'Can a rule tell me where a thing is?'], ['Explore', 'Is this a graph, and do I want the fewest steps?'], ['Box in a Box', 'Is there a smaller copy of the same problem inside?'], ['Write It Down', 'Will I need the same small answer again?'], ['Prove It', 'Does somebody say that a rule is always true?']];
const JOB = [
  { ep: 0, story: 'Devi is learning the drums. Her volume dial goes from 1 to 40. At some level the neighbour starts to complain, and she complains at every louder level too. Find the loudest level that is safe, with as few tests as possible.',
    yes: 'Test level 20. If the neighbour complains, all the louder levels are out. If she does not, all the quieter ones are out.',
    no: { 1: 'Nothing is piled up here. Devi can test any level that she likes.', 2: 'The levels are already in order, from 1 to 40. There is nothing left to sort.', 3: 'Pigeonhole finds a thing that you can name. Here, you do not know which level you are looking for.' },
    irfan: ['Irfan wants to test level 1, then 2, then 3, and so on. What is wrong with his plan?', [['It gives a wrong answer if the safe level is very high.', 'It does find the right level in the end. Think about what it costs.'], ['It can take 40 tests, one for each level.', 'Each quiet test rules out only one level. A test in the middle rules out half of them, for the same price.', 1], ['He has to sort the levels first, and that takes too long.', 'The numbers 1 to 40 are already in order.']]],
    turn: ['The neighbour now takes naps, and nobody knows when. While she sleeps, she never complains. Devi tests level 20, and it stays quiet. What does she know?', [['Level 20 is safe, so the answer is 20 or louder.', 'What if the neighbour was asleep?'], ['The answer is below 20, because the neighbour is asleep.', 'She may be asleep, or she may be awake and happy. You cannot tell.'], ['Nothing yet. She may be asleep.', 'A quiet test can now mean two things, and Halve needs an answer that you can trust. First make sure that she is awake, and then Halve works again.', 1]]] },
  { ep: 0, story: 'A school play was filmed for two hours. At some moment, somebody pulled out the microphone, and after that the film has no sound at all. Find that moment. You can jump to any point of the film.',
    yes: 'Jump to the middle. If there is sound, the plug came out later. If there is none, it came out earlier.',
    no: { 1: 'Starting from the end works, but it is slow if the plug came out early. Is there a faster way?', 2: 'The minutes of a film are already in order.', 3: 'A rule for holes needs something that you know, and the moment is just what you do not know.' },
    irfan: ['Irfan plays the film backwards from the end until he hears something. When does this go badly?', [['When the plug came out near the beginning.', 'Then he sits through almost two hours of silence. His plan is right, but it is slow in the worst case.', 1], ['When the plug came out near the end.', 'Then he hears something very soon. That is his lucky case.'], ['Always, because he finds the wrong moment in the end.', 'He does find the right moment. The question is how long it takes.']]],
    turn: ['There are now five films from five cameras. Each camera lost its sound at a different moment. What is a good plan?', [['Join the five films into one, and use Halve once.', 'Then the long film has sound, silence, sound, silence. A silent moment no longer tells you which way to go.'], ['Use Halve on each film.', 'In each film, sound comes first and silence comes after it. So Halve works five times, and each time is short.', 1], ['Halve does not work any more, so watch all five films.', 'What do you know about one of the films, if you look at it alone?']]] },
  { ep: 1, story: 'Irfan packs for camp. His bag is long and narrow, with one opening at the top. When they arrive it will rain, so the tent must come out first, then the lamp, then the food. In which order should he pack?',
    yes: 'Pack the food, then the lamp, and the tent at the very end. The last thing in is the first thing out.',
    no: { 0: 'There is nothing to search for. He knows what he needs, and when.', 2: 'Putting the things in order helps, but which order? Something about the bag decides it.', 3: 'The bag has only one opening. He cannot reach the things one by one.' },
    irfan: ['Irfan wants to sort everything by weight, with the heaviest thing at the bottom. What goes wrong?', [['Sorting takes too long.', 'He has only a few things. Sorting them takes a minute.'], ['The heavy things will crush the light ones in the bag.', 'He puts the heavy things at the bottom, so nothing is crushed.'], ['The weight does not tell him what he needs first.', 'If the tent is heavy, it ends up at the bottom, under everything. The order must come from the job.', 1]]],
    turn: ['His sister finds a second zip at the bottom of the bag. What changes?', [['He can take things out from both ends.', 'The first thing in can now come out first as well. He may put the tent at the top or at the bottom, but not in the middle.', 1], ['Nothing, because the last thing in still comes out first.', 'It still can. But look at the thing that he packed first. How does it come out now?'], ['He can now take out any thing at any time.', 'What about the things in the middle?']]] },
  { ep: 1, story: 'Mr Devan works at the school office. While he stamps forms, the phone rings. While he is on the phone, a student comes in with a nosebleed. He always deals with the new thing at once, and then goes back. How can he remember what to go back to?',
    yes: 'He puts a note on a pile each time that he is interrupted. When he finishes something, the top note says where to go back.',
    no: { 0: 'He is not looking for one job among many. He needs to know which job comes next.', 2: 'By what would he sort the jobs? He goes back to the one that he left last.', 3: 'He could find any job quickly, but he would not know which one comes next.' },
    irfan: ['Irfan says: "Go back to the job that has waited longest." What goes wrong with the phone call?', [['The caller has waited longer than the forms.', 'The forms came first, so they have waited longer.'], ['The caller is still waiting on the line.', 'He goes back to the forms first. But the phone call interrupted the forms, so it must be finished before them.', 1], ['He forgets the forms.', 'The forms are the first thing that he goes back to. Who is forgotten?']]],
    turn: ['The principal makes a new rule: "Nobody may jump the queue. Finish each job before you start the next one." What does Mr Devan need now?', [['A pile of notes, as before.', 'With a pile, the newest person would go first. That is jumping the queue.'], ['A list of the jobs, sorted by the name of the person.', 'Then Aaron would always go before Zara, however long she has waited.'], ['A line, with the oldest job in front.', 'New jobs join at the end, and he takes the next one from the front. Programmers call this a queue.', 1]]] },
  { ep: 2, story: 'A basketball club has 40 players and 40 shirts of many sizes. A shirt fits if it is the right size or bigger. The coach wants everybody to get a shirt that fits, if that is possible at all.',
    yes: 'Line up the players by size, and the shirts by size. The smallest player gets the smallest shirt, and so on. If one pair does not fit, no other plan can work.',
    no: { 0: 'What is in order here? The players and the shirts are still mixed up.', 1: 'If each player takes the top shirt, a small player may take the only big one.', 3: 'A hole for each size finds one exact size quickly. But a bigger shirt is fine as well, so you would have to look into many holes.' },
    irfan: ['Irfan wants to give the biggest shirts to the first players who come. What goes wrong?', [['Nothing may be left for the tall players.', 'Small players use up the big shirts. Every shirt fits the first players, so the problem only appears at the end.', 1], ['The first players get shirts that do not fit.', 'A shirt that is too big still counts as fitting here.'], ['He has to look at every player and every shirt.', 'Every plan has to do that. It is not what goes wrong.']]],
    turn: ['Everybody is in line, and then one more player and one more shirt arrive. What is the least work?', [['Give the new shirt to the new player.', 'It may not fit. Perhaps everybody has to move by one.'], ['Mix everything up, and sort again from the beginning.', 'That works, but the lines were already in order. Do not throw that away.'], ['Find one place in each line for the new ones.', 'The player and the shirt each need a single place. Everything else is still in order.', 1]]] },
  { ep: 2, story: '500 people ran a race, and you have all their times. Which two runners finished closest together?',
    yes: 'Put the times in order. The closest two must then stand side by side, so you only compare neighbours.',
    no: { 0: 'The times are not in order yet. And what would the middle one tell you about a pair?', 1: 'The last time on the list has nothing to do with the closest pair.', 3: 'With a hole for each second, 59.9 and 60.0 land in different holes, although they are very close.' },
    irfan: ['Irfan wants to compare every runner with every other runner. What is wrong with that?', [['He may miss the closest pair.', 'He looks at every pair, so he cannot miss it.'], ['He needs almost 125,000 comparisons.', '500 × 499 ÷ 2 is 124,750. After sorting, 499 are enough.', 1], ['He can only compare runners who stand side by side.', 'He has a list of times, so he can compare any two of them.']]],
    turn: ['Now the organiser only wants to know who won. What do you do with the mixed list?', [['Look at each time once, and remember the best one so far.', 'That is 500 looks and no sorting. You need one runner, not the order of all of them.', 1], ['Sort the whole list, and then take the runner at the front.', 'That works, but you find a place for 499 runners that nobody asked about.'], ['Use Halve to find the fastest time.', 'The list is mixed. The middle runner says nothing about the others.']]] },
  { ep: 3, story: 'A bubble tea shop has 3,000 customers with a stamp card. A customer says a phone number, and the shop must find the number of stamps at once. New customers join all day.',
    yes: 'Use the last digits of the phone number as the rule. A new customer goes straight into a hole, and is found there again.',
    no: { 0: 'It works on a list that is in order. But new customers join all day, and each one has to be squeezed into the right place. Is there a power that needs no order?', 1: 'The newest customer would be on top. An old customer could be under 2,999 others.', 2: 'You could keep the list in order, but every new customer means more work. Is there a power that needs no order?' },
    irfan: ['Irfan wants to use the first digit of the phone number as the rule. What goes wrong?', [['Two customers can have the same first digit.', 'That happens with every rule, and a small pile is fine. How big are the piles here?'], ['Customers forget the first digit of their number.', 'They say the whole number, so they know every digit.'], ['Two of the holes get almost everybody.', 'Mobile numbers here start with 8 or 9. With about 1,500 customers in a hole, he is searching again.', 1]]],
    turn: ['The owner now wants a list of all customers, from the most stamps to the fewest. Does the wall of holes help?', [['No. Take all the customers out, and put them in order.', 'The rule spreads the customers out, and it knows nothing about stamps. Now you need Line Up.', 1], ['Yes. The fullest hole has the customers with the most stamps.', 'A full hole has many customers. It says nothing about their stamps.'], ['Yes. Read the holes from the first to the last.', 'Then you get the customers in the order of their last digits.']]] },
  { ep: 3, story: 'Mei is allergic to 200 different ingredients, and each one has a code. She wants an app that reads the 30 codes on a food packet, and warns her if one of them is on her list.',
    yes: 'Put her 200 codes into holes by a rule. Then use the rule once for each code on the packet, and look into one hole each time.',
    no: { 0: 'You could sort her list first, and then use Halve 30 times. That is good too. But there is a power that needs no order.', 1: 'Is the code that you need on top? You cannot know.', 2: 'If both lists are in order, you can walk along them together. That works, but there is a power that needs no order at all.' },
    irfan: ['Irfan puts each code into the next empty hole, and does not write anything down. What goes wrong?', [['The holes fill up unevenly.', 'He puts one code into each hole, so they fill up perfectly evenly.'], ['Later, nobody knows which hole to open.', 'A place is useful only if you can work it out again. The rule must use the code itself.', 1], ['He needs 200 holes, and that is too many.', '200 holes are no problem for a computer. Think about the moment when the app reads a packet.']]],
    turn: ['The app uses the last two digits of a code as the rule. On one packet, the last two digits are dirty and cannot be read. What now?', [['Use the first two digits as the rule for this code.', 'Her list was put away by the last two digits. With another rule, you open a wrong hole.'], ['The code cannot be on her list.', 'You do not know that, and with an allergy a wrong guess is dangerous.'], ['Look into every hole, as if there were no rule.', 'The rule needs something that you do not have. Search every hole for a code that fits the digits you can read.', 1]]] },
  { ep: 4, story: 'Devi has a jug for 3 litres, a jug for 5 litres, and a tap. She wants exactly 4 litres, with as few steps as possible. A step fills a jug, empties a jug, or pours one jug into the other.',
    yes: 'A place is the amount of water in both jugs, and a step leads to another place, so this is a graph. Look at everything that is one step away, then two steps, and stop when you see 4 litres.',
    no: { 0: 'A wrong try does not tell you which half of the other tries to throw away.', 1: 'With a pile, you would follow one idea as far as it goes. You would find a way, but perhaps not the shortest.', 5: 'What would the smaller copy be? Every step leads to another pair of amounts, and you want the shortest way.', 6: 'It does help to write down which amounts you have already seen. But which power finds the fewest steps?' },
    irfan: ['Irfan tries whatever step comes into his head, until he sees 4 litres. What goes wrong?', [['He can never get 4 litres in that way.', 'He may be lucky and get there. But he will not know if there was a shorter way.'], ['He may go round in circles, or miss a shorter way.', 'He follows one idea, and never sees the other steps that he could take from the same place.', 1], ['He wastes a lot of water, and that is not allowed here.', 'Nobody counts the water here. Count the steps.']]],
    turn: ['Water is now expensive. Filling the big jug costs more than filling the small one, and pouring is free. Devi wants the cheapest way. Does Explore still find it?', [['Yes, because fewer steps always cost less.', 'Two steps that fill a jug can cost more than four steps that only pour.'], ['Not always. It counts steps, not money.', 'A longer way can be cheaper. This needs a stronger power, which comes in Season 2.', 1], ['No, because now there are too many places.', 'The places are the same as before. What has changed is the price of a step.']]] },
  { ep: 5, story: '64 players enter a knockout tournament. Write instructions that make the full plan of matches. They should also work for 128 players, or 1,024.',
    yes: 'Cut the players into two halves. Each half is a smaller tournament, and the two winners play the final. With one player, there is nothing to do.',
    no: { 0: 'You do cut the players in half, but you keep both halves. Halve throws one of them away.', 4: 'You are not looking for the shortest way to a place. You are building a plan out of two smaller plans.', 6: 'Would you ever need the same small tournament twice? Each group of players appears only once.', 7: 'Nobody claims that a rule is always true. You have to build something.' },
    irfan: ['Irfan writes: "Cut the players in half, and ask a smaller you to plan each half." He stops there. What is missing?', [['When to stop, and what to do with the two winners.', 'Without a stop, the smaller copies never end. Without the final, there is no champion.', 1], ['The instructions for bigger tournaments, with 128 players.', 'The same card works for any size that can be halved. That is why it is so short.'], ['The names of the players.', 'The plan works for any names.']]],
    turn: ['One more player arrives, so there are 65. What has to change?', [['Nothing. The card already works for every number.', 'Try it with three players. What happens to the one who is left over?'], ['The whole card, because 65 cannot be cut into equal halves.', 'The halves do not have to be equal. The card needs one more thing.'], ['The halves can be 33 and 32, so sometimes a player goes on without a match.', 'The idea is the same. The card only has to say how to cut an odd number.', 1]]] },
  { ep: 6, story: 'Twelve durian stalls stand in a row, and each one gives you a different number of free pieces. But the sellers watch each other: if you take from a stall, you may not take from the one beside it. Get as many pieces as possible.',
    yes: 'For each stall, write down the most that you can have so far. Either you skip this stall, or you add it to the best answer from two stalls before.',
    no: { 2: 'If you sort the stalls, you lose who stands beside whom. And taking the biggest one first can be wrong.', 4: 'There are places here, but you do not want the fewest steps. You want the biggest total.', 5: 'You can do it with smaller copies, but the same small rows come back again and again. Which power helps with that?', 7: 'You do have to be careful with rules that look right. But which power finds the best total?' },
    irfan: ['Irfan always takes the biggest stall that is still allowed. The stalls give 5, 6 and 5. What happens?', [['He gets 6, but 10 was possible.', 'When he takes the 6, he loses both of the 5s. One small example breaks his rule.', 1], ['He gets 10, which is the best.', 'He takes the biggest one first. Which stalls does he lose?'], ['He gets 11, but he breaks the rule.', 'He only takes stalls that are allowed, so he never breaks it.']]],
    turn: ['The stalls now stand in a circle, so the first and the last are side by side too. What is a good plan?', [['Solve the row as before. If you used both ends, drop the smaller one.', 'If you may not use both ends, a completely different choice could be the best.'], ['Nothing changes, because it is still twelve stalls.', 'What if your best answer takes both the first stall and the last one?'], ['Solve it without the first stall, then without the last, and keep the better answer.', 'You can never use both ends. So one of these two rows holds the best answer, and both are the old problem.', 1]]] },
  { ep: 7, story: 'Irfan tells the whole class: "A longer password is always harder to guess." Can you show that he is wrong?',
    yes: 'Look for one long password that is easy to guess, such as "passwordpassword". One is enough.',
    no: { 0: 'You are not looking for a thing in a list. You are testing a sentence with "always" in it.', 2: 'You could put passwords in order of length. But what about the word "always"?', 3: 'There is nothing to put away and find again. Somebody has made a claim.', 4: 'There are no steps to count. Look at the word "always".' },
    irfan: ['Irfan tests ten long passwords, and all of them are hard to guess. What has he shown?', [['That he is right, because ten in a row cannot be luck.', 'He chose the ten himself. What about all the others?'], ['That he is wrong, because he tested only ten.', 'His tests did not break the rule. They just do not prove it.'], ['Only that these ten are hard to guess.', 'Tests that pass tell you about the things that you tested. One that fails breaks the rule.', 1]]],
    turn: ['Irfan changes his claim: "If you add one more random letter to a password, a computer that tries everything needs longer." What would you need now, to be sure?', [['One example in which it is true.', 'One example can break a rule, but it can never prove one.'], ['A reason that works for every password.', 'With one more letter, there are 26 times as many passwords to try. That is true for every length.', 1], ['One hundred examples in which it is true.', 'Irfan has tried that already. What about number 101?']]] }
];
let all = false, bag, at, tries, hard;
function choices(box, opts, done) {
  const o = el('div', null, 'opts'), r = el('p', '', 'reply'); r.setAttribute('aria-live', 'polite');
  o.append(...mix(opts).map(([t, why, ok]) => { const b = el('button', t); b.addEventListener('click', () => { tell(r, why, ok ? 'yes' : 'no'); b.classList.add(ok ? 'yes' : 'no'); if (ok) { [...o.children].forEach(x => { x.disabled = true; }); done(); } else tries++; }); return b; }));
  box.append(o, r);
}
function newBag() { const pool = JOB.filter(j => all || j.ep < 4), old = bag ? bag.map(j => j.story) : []; bag = mix(pool.filter(j => !old.includes(j.story))).slice(0, 4); at = 0; hard = new Set(); draw(); }
function draw() {
  const box = $('job'); box.className = 'bagjob'; box.replaceChildren();
  if (at === bag.length) {
    const again = [...hard]; box.append(el('h3', 'The bag is empty'));
    box.append(el('p', again.length ? `Some of these took more than one try. Have another look at ${list(again.map(i => `${POWER[i][0]} (Episode ${i + 1})`))}, and come back next week.` : 'You chose the right power every time, and nobody told you which one it was. That is what the comic was for.'));
    const b = el('button', 'Another bag', 'go'); b.addEventListener('click', () => { newBag(); b.blur(); }); box.append(b); return;
  }
  const j = bag[at], pick = el('div', null, 'pick'), say = el('p', '', 'reply'), more = el('div'); say.setAttribute('aria-live', 'polite'); tries = 0;
  box.append(el('h3', `Job ${at + 1} of ${bag.length}`), el('p', j.story, 'story'), el('h4', '1. Which power would you use?'), pick, say, more);
  pick.append(...POWER.slice(0, all ? 8 : 4).map(([name, q], i) => {
    const b = el('button'); b.append(el('b', name), el('span', q));
    b.addEventListener('click', () => {
      const ok = i === j.ep; b.classList.add(ok ? 'yes' : 'no'); tell(say, ok ? j.yes : j.no[i] || `${name} asks: "${q}" Try to answer that question for this job.`, ok ? 'yes' : 'no');
      if (!ok) { tries++; return; }
      [...pick.children].forEach(x => { x.disabled = true; });
      more.append(el('h4', '2. Why not another way?'), el('p', j.irfan[0]));
      choices(more, j.irfan[1], () => {
        const m2 = el('div'); more.append(m2); m2.append(el('h4', '3. Surprise!'), el('p', j.turn[0]));
        choices(m2, j.turn[1], () => { if (tries > 1) hard.add(j.ep); const n = el('button', at + 1 === bag.length ? 'Finish the bag' : 'Next job', 'go'); n.addEventListener('click', () => { at++; draw(); box.scrollIntoView({ block: 'start', behavior: 'instant' }); }); m2.append(n); });
      });
    }); return b;
  }));
}
const mode = x => { all = x; $('m4').setAttribute('aria-pressed', !x); $('m8').setAttribute('aria-pressed', x); newBag(); };
$('m4').addEventListener('click', () => mode(false)); $('m8').addEventListener('click', () => mode(true)); mode(false);

/* The twins. Each has the number of its pair */
const PAIR = [['Halve', 'One look tells you about everything on one side.'], ['Stack Up', 'The newest one must be dealt with first.'], ['Line Up', 'Put things in order first, and then you know where to look.'], ['Pigeonhole', 'A rule turns what you know into a place.']];
const TWIN = mix([[0, 'Find the lowest heat at which the milk boils over.'], [0, 'A website changed your password on some day. The old one failed ever since. Find the day.'], [1, 'You are lost in a maze. Go back to the last corner where you had a choice.'], [1, 'Friends tell stories, and each story interrupts the one before. Finish them all.'], [2, 'Find the two classmates whose birthdays are closest together.'], [2, '101 people guess the weight of a cake. Which guess is exactly in the middle?'], [3, 'The first letter of your name tells you which table to go to at the exam.'], [3, 'The number on your tag tells the cloakroom which hook your coat is on.']]);
let first = null, found = 0;
$('twins').replaceChildren(...TWIN.map(([p, t]) => {
  const b = el('button', t); b.setAttribute('aria-pressed', 'false');
  b.addEventListener('click', () => {
    if (first && first.b === b) { b.setAttribute('aria-pressed', 'false'); first = null; return; }
    b.setAttribute('aria-pressed', 'true'); if (!first) { first = { b, p }; return; }
    const pair = [first.b, b], ok = first.p === p; first = null; pair.forEach(x => { x.setAttribute('aria-pressed', 'false'); if (ok) { x.disabled = true; x.append(el('small', 'Twins: ' + PAIR[p][0])); } });
    if (ok) { tell($('twinsay'), PAIR[p][1], 'yes', 'Twins'); $('twinend').hidden = ++found < 4; } else tell($('twinsay'), 'These two need different ideas. In each one, ask: what do I know, and what am I looking for?', 'no', 'Not twins');
  }); return b;
}));

/* ---------- The real job ---------- */
const FIELD = ['things', 'rule', 'change', 'used', 'why', 'notused', 'whynot', 'b1', 'b2', 'b3', 'a1', 'a2', 'a3'];
const OURS = [['Blue water bottle', 'Drink'], ['Green water bottle', 'Drink'], ['Coffee cup', 'Drink'], ['Black umbrella', 'Rain'], ['Umbrella with cats', 'Rain'], ['Raincoat', 'Rain'], ['PE shirt, size M', 'Wear'], ['Grey jacket', 'Wear'], ['One left shoe', 'Wear'], ['Cap', 'Wear'], ['Calculator', 'Write'], ['Pencil case', 'Write'], ['Red file', 'Write'], ['House key', 'Small'], ['Earphones', 'Small'], ['Bus card', 'Small']];
['used', 'notused'].forEach(i => $(i).append(...['Choose a power', ...POWER.map(p => p[0])].map((t, k) => { const o = el('option', t); o.value = k ? t : ''; return o; })));
let R = S.real, H = S.hole;
const things = () => [...new Set($('things').value.split('\n').map(t => t.trim()).filter(Boolean))].slice(0, 60);
const mean = k => { const v = [1, 2, 3].map(i => +$(k + i).value).filter(x => x > 0); return v.length === 3 ? v.reduce((a, b) => a + b) / 3 : 0; };
function drawHoles() {
  const t = things(), h = {}; t.forEach(x => { const n = (H[x] || '').trim(), k = Object.keys(h).find(y => y.toLowerCase() === n.toLowerCase()) || n; if (n) (h[k] = h[k] || []).push(x); });
  const names = Object.keys(h).sort((a, b) => a.localeCompare(b)), done = names.reduce((s, n) => s + h[n].length, 0), big = names.length ? Math.max(...names.map(n => h[n].length)) : 0;
  $('holes').replaceChildren(...names.map(n => { const d = el('div'); d.append(el('b', n), el('p', h[n].join(', '))); return d; }));
  const full = names.find(n => h[n].length === big);
  $('holesay').textContent = !t.length ? 'Write your things in part 1 first.' : done < t.length ? `${count(t.length - done, 'thing')} still ${t.length - done === 1 ? 'needs' : 'need'} a hole.`
    : `In a heap of ${t.length}, the unluckiest owner looks at all ${t.length}. With your rule, the unluckiest owner looks at ${big}, in the hole "${full}". ` + (names.length === 1 ? 'One hole is still a heap. Can your rule cut it into parts?' : big * 2 >= t.length ? `But "${full}" has at least half of everything. Can you split it?` : names.length * 1.5 > t.length ? 'But you have almost as many holes as things. Will people remember all of them?' : 'The things are spread out well.');
}
function drawThings() {
  const t = things(); $('thingsay').textContent = !t.length ? '' : t.length < 12 ? `You have ${count(t.length, 'thing')}. ${count(12 - t.length, 'more thing')} to go.` : `You have ${t.length} things. That is enough to show a difference.`;
  $('labels').replaceChildren(...t.map(x => { const l = el('label', x), i = el('input'); i.type = 'text'; i.value = H[x] || ''; i.setAttribute('aria-label', 'Hole for ' + x); i.addEventListener('input', () => { H[x] = i.value; save(); drawHoles(); }); l.append(i); return l; })); drawHoles();
}
function drawBetter() {
  const b = mean('b'), a = mean('a'), f = x => String(Math.round(x * 10) / 10);
  $('better').textContent = !a || !b ? 'Fill in all three numbers here and in part 2 to compare them.' : `Before your rule, people touched ${f(b)} things on average. With your rule, they touch ${f(a)}. ` + (a < b ? 'Your rule helps. Would it still help with 100 things?' : 'Your rule does not help yet. Did they open the wrong hole, or was the hole too full?');
}
const fill = () => { FIELD.forEach(i => { $(i).value = R[i] || ''; }); drawThings(); drawBetter(); };
FIELD.forEach(i => $(i).addEventListener('input', () => { R[i] = $(i).value; save(); if (i === 'things') drawThings(); if (/^[ab]\d$/.test(i)) drawBetter(); }));
/* Our own box is only for trying things out. It is never saved, and the reader's own list comes back when it is closed */
$('example').addEventListener('click', () => {
  if (R !== S.real) { R = S.real; H = S.hole; $('example').textContent = 'Try it with our box first'; }
  else { R = { things: OURS.map(o => o[0]).join('\n'), rule: 'What is it used for?' }; H = Object.fromEntries(OURS); $('example').textContent = 'Go back to my own box'; }
  fill();
});
document.querySelectorAll('[data-ok]').forEach(c => { c.checked = !!S.ok[c.dataset.ok]; c.addEventListener('change', () => { S.ok[c.dataset.ok] = c.checked ? 1 : 0; save(); }); });
document.querySelectorAll('[data-plan]').forEach(t => { t.value = S.plan[t.dataset.plan] || ''; t.addEventListener('input', () => { S.plan[t.dataset.plan] = t.value; save(); }); });
$('copy').addEventListener('click', async () => {
  const v = i => $(i).value.trim() || '(not written yet)', t = things(), text = ['The lost property box', '', `Things: ${t.length}. ${t.map(x => H[x] ? `${x} (${H[x]})` : x).join(', ')}`, `My rule: ${v('rule')}`, '', `Before: ${['b1', 'b2', 'b3'].map(v).join(', ')}`, `After: ${['a1', 'a2', 'a3'].map(v).join(', ')}`, $('better').textContent, '', `The surprise: ${v('change')}`, `I used ${v('used')} because: ${v('why')}`, `I did not use ${v('notused')} because: ${v('whynot')}`, '', ...[...document.querySelectorAll('.ticks label')].map(l => `[${l.querySelector('input').checked ? 'x' : ' '}] ${l.textContent.trim()}`)].join('\n');
  try { await navigator.clipboard.writeText(text); $('copied').textContent = 'Copied. Paste it into a document or a message to your teacher.'; } catch (e) { $('copied').textContent = 'Your browser did not allow copying. Take a photo of the page.'; }
});
fill();
})();
