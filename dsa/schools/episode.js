/* Wrong DSA, Season 3, episode 7: stable matching. The reader matches four students and four invented schools by hand, so that no student and school would both rather have each other.
   Then the reader plays the rule of Gale and Shapley with five of each, and sees that the side that asks gets the better result */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-7'), IMG = '../img/s3-7-';
const wrong = window.KIT.wall([
  ['chair', IMG + 'chair.jpg', 'Everybody got the first wish. There was only one chair.', 'Give every student the first wish.'],
  ['away', IMG + 'away.jpg', 'Two of them had found each other. Nobody had asked them.', 'Ask the hall while two of them would rather leave together.'],
  ['round', IMG + 'round.jpg', 'They repaired one pair, and broke another one. And again.', 'Ask the hall three times before the match holds.']], S, save);
const WISH = ['', 'first', 'second', 'third', 'fourth', 'fifth'];

/* The rule itself. asks and keeps are lists of lists, with the best one first. Gives back the partner of each asker */
function matchUp(asks, keeps) {
  const n = asks.length, held = Array(n).fill(-1), at = Array(n).fill(0), wait = asks.map((_, i) => i), rank = keeps.map(l => { const r = []; l.forEach((x, i) => { r[x] = i; }); return r; }), out = [];
  while (wait.length) { const a = wait.pop(), k = asks[a][at[a]++], h = held[k]; if (h < 0) held[k] = a; else if (rank[k][a] < rank[k][h]) { held[k] = a; wait.push(h); } else wait.push(a); }
  held.forEach((a, k) => { out[a] = k; }); return out;
}

/* Game 1: four students and four schools. Exactly one of the 24 ways holds */
const ST = ['Aisha', 'Ben', 'Chloe', 'Farid'], SC = ['Hornbill', 'Mynah', 'Pangolin', 'Otter', 'Sunbird'];
const SL = [[0, 2, 3, 1], [3, 0, 1, 2], [3, 2, 1, 0], [3, 0, 2, 1]], CL = [[2, 3, 0, 1], [3, 2, 1, 0], [1, 0, 3, 2], [2, 1, 3, 0]];
const FACT = [['Two friends and a question', 'In 1962, David Gale and Lloyd Shapley asked whether such a match always exists. They proved that it does, for any number of people and any lists.'], ['A Nobel Prize', 'In 2012, Lloyd Shapley and Alvin Roth received the Nobel Prize in economics for their work on matching.'], ['Young doctors', 'In the United States, new doctors and hospitals write lists of each other. A program matches more than 20,000 places every year.'], ['New York, 2003', 'About 30,000 students a year were sent to a school that was not on their list. After a new rule in 2003, it was 90 percent fewer.'], ['The other DSA', 'Direct School Admission began in Singapore in 2004, with seven schools.'], ['More than marks', 'Since 2018, every secondary school in Singapore can give up to 20 percent of its Secondary 1 places through Direct School Admission.']];
let got, asked = 0, hints = 0, won = false, pair = null;
const at = c => got.map((x, i) => (x === c ? i : -1)).filter(i => i >= 0);
/* All pairs that would both rather have each other */
const leaving = m => { const out = [], inv = []; m.forEach((c, s) => { inv[c] = s; }); m.forEach((c, s) => SL[s].slice(0, SL[s].indexOf(c)).forEach(d => { if (CL[d].indexOf(s) < CL[d].indexOf(inv[d])) out.push([s, d]); })); return out; };
function draw() {
  const act = document.activeElement, key = act && act.dataset ? act.dataset.k : null;
  $('students').replaceChildren(...ST.map((name, s) => { const d = el('div', null, 'who' + (pair && pair[0] === s ? ' off' : '')), ol = el('ol');
    ol.append(...SL[s].map((c, i) => { const l = el('li'), b = el('button', SC[c]); b.dataset.k = `${s}-${c}`; b.setAttribute('aria-pressed', got[s] === c); b.setAttribute('aria-label', `${name} to ${SC[c]}, ${i + 1} on ${name}’s list`); b.disabled = won; b.append(' ', el('small', i + 1)); b.addEventListener('click', () => put(s, c)); l.append(b); return l; })); d.append(el('h3', name), ol); return d; }));
  $('schools').replaceChildren(...CL.map((list, c) => { const d = el('div', null, 'who sc' + (pair && pair[1] === c ? ' off' : '')), ol = el('ol');
    ol.append(...list.map((s, i) => { const l = el('li', ST[s], got[s] === c ? 'here' : ''); l.append(el('small', got[s] === c ? 'here' : i + 1)); return l; })); d.append(el('h3', SC[c]), ol); return d; }));
  if (key) { const b = $('students').querySelector(`[data-k="${key}"]`); if (b) b.focus({ preventScroll: true }); }
  const f = FACT[(asked + got.filter(x => x >= 0).length) % FACT.length]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1]));
  $('askhall').disabled = $('hint').disabled = won;
}
function reset() { clearFail(); got = [-1, -1, -1, -1]; won = false; pair = null; draw(); tell($('say'), 'Nobody has a school yet. Touch a school on each of the four lists at the top.'); }
function put(s, c) {
  if (won) return; clearFail(); pair = null; got[s] = got[s] === c ? -1 : c; draw(); const two = got[s] === c && at(c).filter(x => x !== s);
  tell($('say'), got[s] < 0 ? `${ST[s]} has no school now.` : two.length ? `${ST[s]} goes to ${SC[c]}. But ${two.map(x => ST[x]).join(' and ')} ${two.length > 1 ? 'are' : 'is'} there too, and there is only one place.` : `${ST[s]} goes to ${SC[c]}. That is the ${WISH[SL[s].indexOf(c) + 1]} wish.`);
}
const PIC = {
  chair: ['Three students sit on top of each other on one small chair, and the chair bends. A principal holds the chair with both hands and looks shocked. Devi counts the students with one finger.', [['Principal', 'One place! One!', '3%', '3%', '37%', '45%'], ['Devi', 'But they are all so happy.', '51%', '3%', '46%', '58%']]],
  away: ['A student and a principal run away hand in hand and laugh, and papers fly behind them. Irfan stands beside an empty chair and stares after them.', [['Irfan', 'You had a school!', '3%', '3%', '39%', '40%'], ['Student', 'Now I have a better one!', '46%', '3%', '50%', '18%']]],
  round: ['Students and principals run in a circle around a table and pull each other. Irfan stands on the table in the middle and is dizzy. Mdm Rose drops her long list. Kopi runs with them.', [['Irfan', 'Stop! One more swap!', '3%', '3%', '45%', '84%'], ['Principal', 'You said that yesterday.', '52%', '3%', '45%', '84%']]] };
const fail = (id, text, title) => { how.lost(); wrong(id); tell($('say'), text, 'no', title); squarePic($('game'), IMG + id + '.jpg', ...PIC[id]); };
function ask() {
  clearFail(); const free = got.findIndex(x => x < 0), full = [0, 1, 2, 3].find(c => at(c).length > 1);
  if (full !== undefined) { const w = at(full); fail('chair', `${w.map(x => ST[x]).join(', ').replace(/, ([^,]*)$/, ' and $1')} all sit at ${SC[full]}, and it has one place. ${w.length > 2 ? 'Three first wishes do not fit on one chair.' : 'One of them must go somewhere else.'}`, 'One chair is not enough'); return; }
  if (free >= 0) { tell($('say'), `${ST[free]} has no school yet.`, 'no', 'Not yet'); return; }
  const out = leaving(got); if (!showing()) asked++;
  if (!out.length) { won = true; how.off(true); draw(); tell($('say'), 'Not everybody has the first wish. But whoever wants another school finds out that this school does not want to change. So all of them stay. Read on.', 'yes', 'Nobody gets up'); part2(); return; }
  const [s, c] = pair = out[0], b = got.indexOf(c); draw();
  fail(asked % 3 ? 'away' : 'round', `${ST[s]} would rather be at ${SC[c]} than at ${SC[got[s]]}. And ${SC[c]} would rather have ${ST[s]} than ${ST[b]}. ${out.length > 1 ? `There ${out.length === 2 ? 'is one more pair' : `are ${out.length - 1} more pairs`} like this.` : 'It is the only pair like this.'}`, `${ST[s]} and ${SC[c]} leave together`);
}
$('askhall').addEventListener('click', ask); $('again').addEventListener('click', reset);
$('hint').addEventListener('click', () => {
  tell($('say'), ['Devi: "Three students want Otter first. But Otter has a list, too. Whom does Otter want?"', 'Devi: "Chloe and Otter have put each other first. Those two will never leave. So we can fix them, and cross both of them out on all the other lists."', 'Devi: "Now do the same with the lists that are left. Look for two who put each other first."'][hints++ % 3]);
  if (hints > 2) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'Nobody in the hall gets up.', begin: reset, end: reset,
  *steps() {
    yield 'We look for a student and a school that have put each other first. Nobody can ever pull these two apart.';
    put(2, 3); yield 'Chloe wants Otter most, and Otter wants Chloe most. They stay together. Now we do not look at Chloe and Otter any more.';
    put(3, 0); yield 'Without Otter, Hornbill is the best one for Farid. Without Chloe, Farid is the best one for Hornbill. So they stay together, too.';
    put(1, 1); yield 'Otter and Hornbill are gone, so Mynah is now the best one for Ben. Mynah wanted Farid or Chloe, but they are gone. So Ben is the best one for Mynah.';
    put(0, 2); yield 'Aisha and Pangolin are left. It is her second wish, but Hornbill has Farid and will not change.';
    ask(); return 'Every student who wants another school hears the same answer there: "We already have somebody that we like more."';
  }
});

/* Game 2: the rule. The reader chooses who asks, and answers for the schools */
const ST2 = ['Hana', 'Imran', 'Jia', 'Kumar', 'Lena'], N = 5;
const SL2 = [[3, 0, 1, 2, 4], [3, 2, 4, 0, 1], [1, 2, 0, 3, 4], [0, 1, 4, 2, 3], [3, 0, 1, 4, 2]], CL2 = [[2, 0, 1, 4, 3], [0, 3, 1, 2, 4], [0, 4, 2, 3, 1], [1, 4, 0, 3, 2], [3, 1, 2, 4, 0]];
let next, held, now, count, h2 = 0;
const waits = () => ST2.map((_, i) => i).filter(i => !held.includes(i));
function draw2(focus) {
  const box = $('ask'), btn = (t, cls, f) => { const b = el('button', t, cls); b.addEventListener('click', f); return b; }, row = el('div', null, 'row'), w = waits();
  if (now !== null) {
    const c = SL2[now][next[now]], h = held[c];
    box.replaceChildren(el('p', `${ST2[now]} asks ${SC[c]}. ${h < 0 ? `The place at ${SC[c]} is free.` : `${SC[c]} keeps ${ST2[h]} for now.`} What does ${SC[c]} say?`), el('p', `The list of ${SC[c]}: ${CL2[c].map((x, i) => `${i + 1} ${ST2[x]}`).join(', ')}`, 'list'), row);
    row.append(...(h < 0 ? [btn(`Keep ${ST2[now]} for now`, 'go', () => decide(now)), btn(`Promise ${ST2[now]} the place`, 'plain', () => decide(-1))] : [btn(`Keep ${ST2[h]}, send ${ST2[now]} away`, 'go', () => decide(h)), btn(`Keep ${ST2[now]}, send ${ST2[h]} away`, 'go', () => decide(now))]));
  } else if (w.length) { box.replaceChildren(el('p', 'Who asks next?'), row); row.append(...w.map(s => btn(`${ST2[s]} asks ${SC[SL2[s][next[s]]]}`, 'go', () => { now = s; tell($('say2'), `You are ${SC[SL2[s][next[s]]]} now.`); draw2(true); }))); }
  else box.replaceChildren(el('p', `Nobody is waiting. The students have asked ${count} times.`));
  $('hint2').disabled = !w.length;
  $('keeps').replaceChildren(...ST2.map((name, s) => { const d = el('div', null, 'who'), ol = el('ol'), mine = held.indexOf(s); ol.append(...SL2[s].map((c, i) => { const l = el('li', SC[c], c === mine ? 'here' : i < next[s] ? 'gone' : ''); l.append(el('small', c === mine ? (w.length ? 'for now' : 'yes') : i < next[s] ? 'no' : i + 1)); return l; })); d.append(el('h3', name), ol); return d; }),
    ...CL2.map((list, c) => { const d = el('div', null, 'who sc' + (now !== null && SL2[now][next[now]] === c ? ' off' : '')), ol = el('ol'); ol.append(...list.map((s, i) => { const l = el('li', ST2[s], held[c] === s ? 'here' : ''); l.append(el('small', held[c] === s ? (w.length ? 'for now' : 'yes') : i + 1)); return l; })); d.append(el('h3', SC[c]), ol); return d; }));
  if (focus) { const b = box.querySelector('button') || $('turn'); b.focus({ preventScroll: true }); }
}
function reset2() { next = Array(N).fill(0); held = Array(N).fill(-1); now = null; count = 0; draw2(); tell($('say2'), 'All five students are waiting. Each one starts with the first name on the list.'); }
function decide(keep) {
  const s = now, c = SL2[s][next[s]], h = held[c], r = x => CL2[c].indexOf(x);
  if (keep === -1) { const better = CL2[c].find(x => x !== s); tell($('say2'), r(s) ? `${ST2[better]} is higher on the list of ${SC[c]} and may still come. Then ${SC[c]} would be sorry, and the two would want to leave together. So do not promise anything yet.` : `${ST2[s]} is first on the list of ${SC[c]}, so this place will not change any more. But the rule must work without looking ahead. Say "for now", and it costs nothing.`, 'no', 'Too early'); return; }
  if (h >= 0 && r(keep) > r(keep === s ? h : s)) { tell($('say2'), `${SC[c]} has put ${ST2[keep === s ? h : s]} above ${ST2[keep]}. If ${SC[c]} keeps ${ST2[keep]}, two of them will want to leave together.`, 'no', 'Look at the list'); return; }
  count++; now = null; const out = h < 0 ? -1 : keep === s ? h : s; if (keep === s) held[c] = s; if (out >= 0) next[out]++;
  if (!waits().length) { draw2(true); tell($('say2'), 'Now every "for now" is a yes. Nobody had to look at all the pairs. If you play again in another order, everybody ends up at the same school. Try it, if you do not believe it.', 'yes', 'It holds'); S.half = S.half || 1; save(); $('cmp').hidden = false; return; }
  draw2(true); tell($('say2'), out < 0 ? `${SC[c]} keeps ${ST2[s]} for now.` : `${SC[c]} keeps ${ST2[held[c]]} for now. ${ST2[out]} crosses out ${SC[c]} and can ask ${SC[SL2[out][next[out]]]} next.`);
}
$('again2').addEventListener('click', reset2);
$('hint2').addEventListener('click', () => { tell($('say2'), ['Irfan: "It does not matter who asks next. Just take anybody who is waiting."', 'Irfan: "Two students and one place? Look at the list of that school. The one who is higher up stays."', 'Irfan: "Whoever is sent away is not lost. There are more schools on the list."'][h2++ % 3]); });
$('turn').addEventListener('click', () => {
  const a = matchUp(SL2, CL2), inv = matchUp(CL2, SL2), b = ST2.map((_, s) => inv.indexOf(s)), t = $('cmptable'), tr = (...c) => { const r = el('tr'); r.append(...c); return r; }, th = (x, sc) => { const h = el('th', x); h.scope = sc; return h; };
  const wa = a.map((c, s) => SL2[s].indexOf(c) + 1), wb = b.map((c, s) => SL2[s].indexOf(c) + 1);
  t.replaceChildren(tr(th('Student', 'col'), th('The students ask', 'col'), th('The schools ask', 'col')), ...ST2.map((n, s) => tr(th(n, 'row'), el('td', `${SC[a[s]]}, ${WISH[wa[s]]} wish`, wa[s] < wb[s] ? 'better' : ''), el('td', `${SC[b[s]]}, ${WISH[wb[s]]} wish`, wb[s] < wa[s] ? 'better' : ''))));
  $('both').hidden = false; $('turn').disabled = true;
});
quiz($('who'), [
  ['The schools, because then the best school will come to me by itself.', 'Look at the table. If the schools ask, four of the five students get a later wish, and nobody gets a better one.'],
  ['It makes no difference, because in both answers nobody wants to leave.', 'Both answers hold, but they are not the same. Hana gets her second wish in one and her third wish in the other.'],
  ['The students, because then each one gets the best school that is possible.', 'If the students ask, each student gets the best school that is possible in any answer that holds. For the schools, it is the other way round: they get their best result if they ask.', 1]], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* All the ways against the questions of the rule */
quiz($('guess'), [
  ['100, because each of the 10 students can go to 10 schools.', 'That is the number of pairs. But a way to match them is a choice for all 10 students at the same time.'],
  ['1,024, because the number doubles with each new student.', 'It grows faster than doubling. The first student has 10 schools to choose from, the next one 9, then 8, and so on.'],
  ['More than 3 million, because you multiply 10 × 9 × 8 and so on.', 'There are exactly 3,628,800 ways. With the rule, the students ask at most 91 times.', 1]], () => { $('grows').hidden = false; grow(); });
function grow() {
  const n = +$('many').value; let lg = 0, f = 1; for (let i = 2; i <= n; i++) { lg += Math.log10(i); f *= i; } const digits = Math.floor(lg) + 1;
  $('mv').textContent = n; $('ways').replaceChildren(...[['Try every way', digits < 13 ? num(f) : `a number with ${num(digits)} digits`, 'bad'], ['Ask, and keep only for now', `at most ${num(n * (n - 1) + 1)} questions`, '']].map(([a, b, c]) => { const d = el('p', null, c); d.append(el('span', a), el('strong', b)); return d; }));
  $('growsay').textContent = n < 5 ? 'You can do this on paper.' : n < 9 ? 'Now you need a lot of paper.' : n < 25 ? 'Mdm Rose would not finish before the holidays.' : n < 300 ? 'Nobody will ever finish trying every way, not even Q.' : 'For Q, the questions take less than a second.';
}
$('many').addEventListener('input', grow);

sorter($('sort'), ['Only for Now', 'Something else'], [
  ['Every pupil lists the CCAs from best to worst. Every CCA lists the pupils after a trial and has 10 places.', 1, 'Both sides have wishes. Each CCA keeps the best ten for now, and sends somebody away when a better one asks.', 'Who has wishes here? Only the pupils, or the CCAs as well?'],
  ['Forty people want seats in a cinema. The seats do not care who sits on them.', 0, 'Only one side has wishes. No seat will ever get up and leave with somebody else. A queue is enough.', 'Does a seat have a list?'],
  ['Six friends share three double rooms at a camp. Everybody could share with everybody.', 0, 'There is only one group here, and nobody is "the other side". With some lists, no answer holds at all.', 'Which side asks, and which side keeps?'],
  ['New doctors want to work in hospitals, and each hospital wants certain doctors.', 1, 'This is a famous use of the rule. Many thousands of doctors get their first job like this.', 'Do both sides have a list?'],
  ['A teacher divides 30 exercise books among 30 pupils.', 0, 'All the books are the same, so nobody has a wish. Just hand them out.', 'Would anybody want to swap?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
$('holdsgo').addEventListener('click', () => {
  const v = $('holds').value; if (v === '') { tell($('holdssay'), 'Type a number first.'); return; }
  if (+v === 3) { tell($('holdssay'), 'It holds if all the students get their best school. It holds if all the schools get their best student. And there is one in the middle, where everybody gets the second wish. In the other three ways, two of them leave together.', 'yes'); unlock(1); return; }
  tell($('holdssay'), +v === 1 ? 'One is right for sure: every student gets the best school. But are the others all wrong? Look at the wishes of the schools.' : +v === 2 ? 'You have probably found the one where the students are happiest and the one where the schools are happiest. Is there one in between?' : +v === 6 ? 'Try Mei at Lion, Nadia at Bear and Omar at Tiger. Omar would rather be at Lion, and Lion would rather have Omar.' : 'Write down all six ways and check them one by one.', 'no');
});
$('code2').append(window.PYEDIT.editor({
  code: `def match(students, schools):
    # students["Mei"] is the list of Mei, with the best school first.
    # schools["Lion"] is the list of Lion, with the best student first.
    # place["Lion"]["Mei"] is the place of Mei on the list of Lion. 0 is the best one.
    place = {}
    for school in schools:
        place[school] = {}
        for i in range(len(schools[school])):
            place[school][schools[school][i]] = i
    # keeps[school] is the student that the school keeps for now.
    keeps = {}
    asked = {}
    for name in students:
        asked[name] = 0
    waiting = list(students)
    while waiting:
        student = waiting.pop()
        school = students[student][asked[student]]
        asked[student] = ____
        if school not in keeps:
            keeps[school] = student
        elif place[school][student] < place[school][____]:
            waiting.append(keeps[school])
            keeps[school] = student
        else:
            waiting.append(____)
    return keeps

students = {"Mei": ["Lion", "Tiger", "Bear"],
            "Nadia": ["Lion", "Bear", "Tiger"],
            "Omar": ["Lion", "Tiger", "Bear"]}
schools = {"Lion": ["Nadia", "Mei", "Omar"],
           "Tiger": ["Omar", "Mei", "Nadia"],
           "Bear": ["Mei", "Omar", "Nadia"]}
print(match(students, schools))`,
  check: `import random as _r
def _right(_s, _c):
    _k, _a, _w = {}, dict.fromkeys(_s, 0), list(_s)
    while _w:
        _x = _w.pop(0)
        _y = _s[_x][_a[_x]]
        _a[_x] += 1
        if _y not in _k:
            _k[_y] = _x
        elif _c[_y].index(_x) < _c[_y].index(_k[_y]):
            _w.append(_k[_y])
            _k[_y] = _x
        else:
            _w.append(_x)
    return _k
_r.seed(5)
for _n in [1, 2, 3, 3, 4, 5, 5, 6, 8]:
    _p = ["Mei", "Nadia", "Omar", "Hana", "Imran", "Jia", "Kumar", "Lena"][:_n]
    _q = ["Lion", "Tiger", "Bear", "Otter", "Mynah", "Hornbill", "Pangolin", "Sunbird"][:_n]
    _s = {_x: _r.sample(_q, _n) for _x in _p}
    _c = {_y: _r.sample(_p, _n) for _y in _q}
    _want = _right(_s, _c)
    _got = match({_x: list(_s[_x]) for _x in _s}, {_y: list(_c[_y]) for _y in _c})
    assert isinstance(_got, dict), "The command should give back a dictionary with a student for each school."
    for _y in _q:
        assert _got.get(_y) == _want[_y], "With " + str(_n) + " students, " + _y + " should keep " + _want[_y] + ", but your command gives " + str(_got.get(_y)) + "."`,
  hints: ['After a student has asked a school, the next question goes to the next place on the list. How does the number change?', 'The school compares two students: the one who asks now, and the one that it keeps for now.', 'If the school does not want the new student, who is waiting again?'],
  way: ['____', 'asked[student] + 1', 'keeps[school]', 'student'], win: 'The program works like the hall. As long as somebody is waiting, somebody asks. It does not matter whether waiting is a stack or a queue, because the answer is always the same.' }, S.prog2, v => { S.prog2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['Kumar has never asked Hornbill, so Hornbill does not know that he wants to come.', 'Kumar asks from the top of his list. If he would rather be at Hornbill, he asked there before he asked at Mynah.'],
  ['Hornbill sent Kumar away for somebody better, and it has only changed to better ones since.', 'A school lets somebody go only for a student who is higher on its list. So at the end, Hornbill has somebody that it likes more than Kumar. This is true for every student and every school.', 1],
  ['Hornbill has promised its place, and a promise must be kept even if both are sorry.', 'Then the match would not hold. In this rule, a school promises nothing before the end.'],
  ['Mynah is a better school than Hornbill, so in the end Kumar will be happy there.', 'There is no better or worse school here. There are only lists, and Kumar has put Hornbill higher.']], () => unlock(3));
$('mostgo').addEventListener('click', () => {
  const v = $('most').value; if (v === '') { tell($('mostsay'), 'Type a number first.'); return; }
  if (+v === 21) { tell($('mostsay'), 'The rule ends when the last free school is asked for the first time. So this school is asked only once. The other 4 schools can each be asked by all 5 students, but only once by each. That makes 4 × 5 + 1 = 21, and with some lists it really takes all 21.', 'yes'); unlock(4); return; }
  tell($('mostsay'), +v === 25 ? 'All 5 students would have to ask all 5 schools. But what happens when the last free school is asked for the first time?' : +v === 20 ? 'Very close. You have counted 4 schools and 5 students. What about the last school?' : +v > 25 ? 'No student asks the same school twice. So it cannot be more than 5 × 5.' : +v < 5 ? 'Every student must ask at least once.' : 'It can be more. Try 2 students and 2 schools first, and then 3 and 3. There, the most is 3 and 7.', 'no');
});
quiz($('sureq'), [
  ['Somebody at the end of the queue may find that all the schools are full.', 'There are as many places as students, so the last one still gets the last place. It may be the worst one on the list, but that alone does not break a match.'],
  ['A school gets an early student, but it wanted a later one who also wants to come.', 'Those two leave together. Q never asked the schools. A queue is only fair when the other side has no wishes.', 1],
  ['It takes much longer, because every student has to look at the whole list.', 'It is even a little faster than asking. The problem is not the time, but the answer.']]);

/* The match maker: random lists, and the average wish that each side gets */
const sum = { n: 0, runs: 0, v: [0, 0, 0, 0] };
const shuffled = n => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function deal(times) {
  const n = +$('size').value; if (sum.n !== n) { sum.n = n; sum.runs = 0; sum.v = [0, 0, 0, 0]; }
  for (let t = 0; t < times; t++) {
    const a = Array.from({ length: n }, () => shuffled(n)), b = Array.from({ length: n }, () => shuffled(n)), one = matchUp(a, b), two = matchUp(b, a);
    one.forEach((c, s) => { sum.v[0] += (a[s].indexOf(c) + 1) / n; sum.v[2] += (b[c].indexOf(s) + 1) / n; }); two.forEach((s, c) => { sum.v[1] += (a[s].indexOf(c) + 1) / n; sum.v[3] += (b[c].indexOf(s) + 1) / n; }); sum.runs++;
  }
  bars();
}
function bars() {
  const n = +$('size').value, v = sum.v.map(x => x / (sum.runs || 1)), top = Math.max(...v, 1), line = (t, i, bad) => { const p = el('p', null, bad ? 'bad' : ''), g = el('i'); g.style.width = `${v[i] / top * 100}%`; p.append(el('span', t), g, el('b', v[i].toFixed(1))); return p; };
  $('sizev').textContent = n; if (sum.n !== n || !sum.runs) { $('bars').replaceChildren(); $('barsay').textContent = ''; return; }
  $('bars').replaceChildren(el('h3', 'The students ask'), line('Students get wish', 0, v[0] > v[1]), line('Schools get wish', 2, v[2] > v[3]), el('h3', 'The schools ask'), line('Students get wish', 1, v[1] > v[0]), line('Schools get wish', 3, v[3] > v[2]));
  $('barsay').textContent = `Average of ${sum.runs === 1 ? 'one match' : `${sum.runs} matches`} with ${n} students and ${n} schools. ${v[0] <= v[1] ? 'The students do better when they ask.' : ''}`;
}
$('size').addEventListener('input', bars); $('deal').addEventListener('click', () => deal(1)); $('deal50').addEventListener('click', () => deal(50));

lockHints([
  ['There are only six ways, so you can check all of them. Begin with the one where every student gets the best school.', 'In that way, no student wants to leave, so no two can leave together. When is it the same for the schools?', 'Now give everybody the second wish. Who would like to change, and does the other side want it too?'],
  [],
  ['In which order does Kumar ask? Where was he before he came to Mynah?', 'Hornbill said no to Kumar, at once or later. When does a school say no?'],
  ['Can a student ask the same school twice?', 'Think about the school that is asked last. When it is asked for the first time, is anybody else still waiting?', 'So one school is asked only once. How often can each of the other four be asked?']]);
reset(); reset2(); bars(); if (S.half) part2(1); if (S.solved) reveal();
})();
