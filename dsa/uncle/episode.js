/* Wrong DSA, Season 3, episode 6: winning a game by working backwards from its end. An uncle at the void deck always wins the tissue packet game, because he knows which numbers
   are bad for the player whose turn it is. Then the rule changes, and the reader works out a new table, one number at a time */
(() => {
const { $, el, num, tell, failPic, clearFail, quiz, sorter, guide, showing, lockHints } = window.KIT;
const squarePic = (...a) => { failPic(...a); const f = $('failpic'); if (f) f.firstChild.classList.remove('flat'); };
const [S, save] = window.KIT.store('wrongdsa-s3-6'), IMG = '../img/s3-6-';
const wrong = window.KIT.wall([
  ['first', IMG + 'first.jpg', 'He was so polite that they always started. That was the trick.', 'Start the first game yourself, and lose.'],
  ['three', IMG + 'three.jpg', 'Irfan always took three. The uncle always took one. Look at his table.', 'Take three packets in every turn, and lose.'],
  ['gift', IMG + 'gift.jpg', 'They left the last packets for him. He said thank you.', 'Let the uncle start, and lose all the same.']], S, save);

/* good(n, moves): can the player whose turn it is be sure to win with n packets? */
const table = (n, moves) => { const t = [false]; for (let i = 1; i <= n; i++) t.push(moves.some(m => m <= i && !t[i - m])); return t; };
const FACT = [['An empty floor', 'The first block of flats with a void deck was Block 26 at Jalan Klinik. It was built in 1963.'], ['Room for children', 'Since about 1973, new HDB blocks normally have an open ground floor. The minister wanted a place where children can play.'], ['Weddings and votes', 'Void decks are used for weddings, funerals and parties. In 1980, people voted there for the first time.'], ['A computer with one game', 'In 1951, visitors in London could play against a computer called Nimrod. It knew only one game, and it was a game like this one.'], ['A minister lost', 'Later that year, Nimrod went to Berlin. It is said to have beaten the German minister of economics three times in a row.'], ['Eighteen years of draughts', 'A team worked for 18 years to work out the game of draughts. If nobody makes a mistake, nobody wins.']];

/* One match. cfg: ids of the elements, the number of packets, the moves, the name of the box, and what happens at the end */
function match(o) {
  let n, mine, list, first, state, plan = null; const T = table(o.n, o.moves);
  const uncle = () => { const ok = o.moves.filter(m => m <= n), win = ok.filter(m => !T[n - m]), m = plan && plan.length ? plan.shift() : (win.length ? win : ok)[Math.floor(Math.random() * (win.length || ok.length))]; n -= m; list.push(['u', m, n]); return m; };
  function reset() { clearFail(); n = o.n; mine = []; list = []; first = null; state = 'who'; draw(); tell($(o.say), o.start); }
  function begin(me) { clearFail(); first = me; state = 'play'; let t = 'You start. How many packets do you take?'; if (!me) { const m = uncle(); t = `Uncle Lim smiles and takes ${m}. ${n} are left. Your turn.`; } draw(); tell($(o.say), t); }
  function take(m) {
    if (state !== 'play' || m > n) return; clearFail(); n -= m; mine.push(m); list.push(['m', m, n]);
    if (!n) { state = 'won'; draw(); o.won(); return; }
    const u = uncle(); if (!n) { state = 'lost'; draw(); o.lost({ first, mine, list }); return; }
    draw(); tell($(o.say), `You take ${m}, and Uncle Lim takes ${u}. ${n} ${n === 1 ? 'is' : 'are'} left. Your turn.`);
  }
  function draw() {
    const box = $(o.box), had = box.contains(document.activeElement), pile = el('div', null, 'pile'); pile.setAttribute('role', 'img'); pile.setAttribute('aria-label', `${n} packets of tissues on the table`); pile.append(...Array.from({ length: o.n }, (_, i) => el('i', null, i < n ? '' : 'gone')));
    const row = el('div', null, 'row takes'); if (state === 'who') { const a = el('button', 'I start', 'go'), b = el('button', 'After you, Uncle', 'go'); a.addEventListener('click', () => begin(true)); b.addEventListener('click', () => begin(false)); row.append(a, b); }
    else row.append(...o.moves.map(m => { const b = el('button', `Take ${m}`, 'go'); b.disabled = state !== 'play' || m > n; b.addEventListener('click', () => take(m)); return b; }));
    const log = el('ol', null, 'turns'); log.append(...list.map(([who, m, left]) => { const l = el('li', null, who); l.append(el('span', `${who === 'u' ? 'Uncle Lim' : 'You'} took ${m}`), el('b', left)); return l; }));
    box.replaceChildren(el('p', `${n} ${n === 1 ? 'packet' : 'packets'} on the table`, 'big'), pile, row, ...(list.length ? [el('p', 'What was left after each turn', 'lbl'), log] : []));
    if (had) { const b = row.querySelector('button:not(:disabled)') || $(o.again); b.focus({ preventScroll: true }); }
    $(o.again).className = state === 'won' || state === 'lost' ? 'go' : 'plain'; if (o.after) o.after(state, list);
  }
  $(o.again).addEventListener('click', reset);
  return { reset, begin, take, plan: x => { plan = x; }, left: () => n, state: () => state };
}

/* Game 1: 20 packets, take 1, 2 or 3 */
let hints = 0, lostGames = 0;
const PIC = {
  first: ['Uncle Lim sits behind a mountain of tissue packets and politely offers Irfan the first turn with an open hand. Irfan has no packets left. Devi stands between them with folded arms and looks at the uncle with narrow eyes.', [['Uncle Lim', 'Young people first.', '3%', '3%', '42%', '40%'], ['Irfan', 'But I went first!', '60%', '3%', '37%', '60%']]],
  three: ['Irfan holds an armful of tissue packets and laughs. Some fall to the ground. Uncle Lim takes just one packet with two fingers and smiles.', [['Irfan', 'More is better!', '3%', '3%', '38%', '45%'], ['Uncle Lim', 'One is enough.', '58%', '3%', '38%', '55%']]],
  gift: ['Two last packets lie on a plate. Irfan pushes them to Uncle Lim like a present. Uncle Lim bows. Devi holds her head with both hands.', [['Irfan', 'Only a few left!', '3%', '3%', '37%', '45%'], ['Uncle Lim', 'Thank you very much.', '55%', '3%', '41%', '55%']]] };
const g1 = match({ box: 'table', say: 'say', again: 'again', n: 20, moves: [1, 2, 3], start: '20 packets. Whoever takes the last one wins. "Young people first," says Uncle Lim. But you may choose.',
  after(state, list) { const f = FACT[(lostGames + list.length) % FACT.length]; $('fact').replaceChildren(el('b', f[0]), el('p', f[1])); $('hint').hidden = state === 'won'; },
  won() { how.off(true); tell($('say'), 'You take the last packet. Uncle Lim takes off his glasses, cleans them, and puts them on again. Read on.', 'yes', 'He has lost'); part2(); },
  lost({ first, mine, list }) {
    if (!showing()) lostGames++; how.lost(); const id = mine.length > 2 && mine.every(m => m === 3) ? 'three' : first ? 'first' : 'gift', his = list.filter(x => x[0] === 'u').map(x => x[2]);
    wrong(id); tell($('say'), `Uncle Lim takes the last packet. After his turns, these numbers were left: ${his.join(', ')}. ${lostGames > 1 ? 'Look at them again. Do you see something that is always the same?' : ''}`, 'no', 'You lose'); squarePic($('game'), IMG + id + '.jpg', ...PIC[id]);
  } });
$('hint').addEventListener('click', () => {
  tell($('say'), ['Devi: "Start at the end. If it is his turn and only 4 packets are left, what can he do?"', 'Devi: "With 4 packets, he must leave 1, 2 or 3, and then we take them all. So we want him to have 4. And which number before that?"', 'Devi: "4, 8, 12, 16, 20. Whoever must play from one of these numbers loses, if the other one makes no mistake. How many packets are on the table now?"'][hints++ % 3]);
  if (hints > 2) how.ready();
});
const how = guide({
  game: 'game', hint: 'hint', say: 'say', done: 'He could not do anything about it.', begin: g1.reset, end: g1.reset,
  *steps() {
    g1.plan([3, 1, 2, 3, 1]);
    yield 'We want him to have 4 packets when it is his turn. Before that 8, before that 12, 16 and 20. There are 20 packets now, so he should start.';
    g1.begin(false); yield 'He takes 3 and leaves 17. We want him to have 16.';
    g1.take(1); yield 'We took 1 and left 16. He took 1, so 15 are left. We want him to have 12.';
    g1.take(3); yield 'We took 3 and left 12. He took 2, so 10 are left. We need 8.';
    g1.take(2); yield 'We took 2 and left 8. He took 3. Do you see it? His number and our number always make 4.';
    g1.take(1); yield 'We took 1 and left 4. He took 1, so 3 are left. That is the end.';
    g1.take(3); return 'We take all 3. In every round, we made the two turns add up to 4. So the number that he had to play from was always 20, 16, 12, 8 or 4.';
  }
});

/* Game 2: the rule changes to 1, 3 or 4. First a table, from the end to the beginning, and then the match */
const NEW = [1, 3, 4], TOP = 18, TRUE = table(TOP, NEW); let at = 1, h2 = 0;
function draw2() {
  const can = at <= TOP ? NEW.filter(m => m <= at).map(m => at - m) : [];
  $('marks').replaceChildren(...TRUE.map((w, i) => { const l = el('li', null, (i >= at ? (i === at ? 'now' : '') : w ? 'win' : 'lose') + (can.includes(i) ? ' can' : '')); l.append(el('b', i), el('span', i >= at ? '?' : w ? 'win' : 'lose')); return l; }));
  const done = at > TOP; $('asknum').hidden = done; $('fill').hidden = done || at < 10; $('match2').hidden = !done; $('hint2').hidden = done;
  if (!done) { $('askn').textContent = `It is your turn, and there ${at === 1 ? 'is 1 packet' : `are ${at} packets`}. You can leave ${can.length > 1 ? `${can.slice(0, -1).join(', ')} or ${can[can.length - 1]}` : can[0]}. Are you sure to win?`; }
}
function answer(yes) {
  clearFail(); const w = TRUE[at], ms = NEW.filter(m => m <= at), good = ms.find(m => !TRUE[at - m]);
  if (yes !== w) { tell($('say2'), w ? `Take ${good}. Then he has ${at - good}, and that is a bad number for him. One such move is enough.` : `Every number that you can leave is marked "win". Then he wins, not you.`, 'no', 'Look again'); return; }
  tell($('say2'), w ? `Yes. Take ${good}, and he ${at - good ? `must play from ${at - good}` : 'has nothing left'}.` : `No. ${ms.length > 1 ? 'Whatever you take, he' : 'You can only take 1, and then he'} has a number that is good for him.`, 'yes'); at++; draw2(); if (at > TOP) ready2(); else $('yes').focus({ preventScroll: true });
}
$('yes').addEventListener('click', () => answer(true)); $('no').addEventListener('click', () => answer(false));
$('fill').addEventListener('click', () => { at = TOP + 1; draw2(); tell($('say2'), 'Q has filled in the rest. It took no time at all, because each number only looks at three numbers before it.'); ready2(); });
const ready2 = () => { g2.reset(); $('again2').focus({ preventScroll: true }); };
$('hint2').addEventListener('click', () => { tell($('say2'), ['Irfan: "The blue numbers are the ones that we can leave for him. Is one of them bad for him?"', 'Irfan: "If one of the blue numbers says lose, we give him that one. Then we win."', 'Irfan: "If all the blue numbers say win, we are in trouble."'][h2++ % 3]); });
const g2 = match({ box: 'table2', say: 'say3', again: 'again2', n: TOP, moves: NEW, start: '18 packets, and you may take 1, 3 or 4. Look at your table. Who should start?',
  won() { tell($('say3'), 'You have beaten him again, with his own new rule.', 'yes', 'He has lost again'); $('ask2').hidden = false; },
  lost({ first, list }) { const bad = list.find((x, i) => x[0] === 'm' && TRUE[x[2]]); tell($('say3'), first || !bad ? `18 is a good number for the player who starts. ${bad ? `But then you left ${bad[2]}, and your table says that he wins from there.` : ''}` : `He started from 18, and that is a good number. So he could always leave a bad number for you. Who should start?`, 'no', 'He is back'); } });
quiz($('next21'), [
  ['We start and take 4, because then only 17 packets are left.', 'From 17, he takes 1 and leaves 16. In the table, 16 says lose, and it would be our turn.'],
  ['We start and take 1, because then the number of packets is even.', 'From 20, he takes 4 and leaves 16. With this rule, even and odd do not decide who wins.'],
  ['He starts, because every number that he can leave is good for us.', 'He can leave 20, 18 or 17, and all of them say win. The table repeats after 7 numbers, and 21 is in the same place as 0, 7 and 14.', 1]], () => { S.solved = S.solved && !S.solved.skipped ? S.solved : { way: 1 }; save(); reveal(); });
$('skip').addEventListener('click', () => { part2(1); $('part2').scrollIntoView(); });
$('skip2').addEventListener('click', () => { S.solved = S.solved || { skipped: 1 }; save(); reveal(); $('found').scrollIntoView(); });
/* S.first says how the first game ended: 'played' or 'skipped' */
function part2(skip) { if (showing()) return; if (!S.half || !skip && S.first !== 'played') { S.half = 1; S.first = skip ? 'skipped' : 'played'; save(); } $('part2').hidden = false; $('skiprow').hidden = true; }
function reveal() { if (showing()) return; $('part2').hidden = $('rest').hidden = false; $('skiprow').hidden = $('skiprow2').hidden = true; }

/* All the games against one table */
quiz($('guess'), [
  ['20, because there are 20 packets on the table.', 'That is the number of packets. A game is a list of turns, such as 3, 1, 2, 2 and so on. How many lists are there?'],
  ['About 60, because there are 3 choices in each of up to 20 turns.', 'Choices do not add up like that. After two turns, there are already 3 × 3 = 9 ways, and after three turns 27.'],
  ['More than 120,000, because each turn can go on in up to 3 ways.', 'There are exactly 121,415 different games. But the table has only 21 numbers in it.', 1]], () => { $('grows').hidden = false; grow(); });
function grow() {
  const n = +$('many').value, t = [1]; for (let i = 1; i <= n; i++) t.push([1, 2, 3].reduce((a, m) => a + (i >= m ? t[i - m] : 0), 0)); const big = t[n];
  $('mv').textContent = n; $('ways').replaceChildren(...[['Look at every possible game', big < 1e9 ? num(big) : `${num(+(big / 1e9).toPrecision(2))} billion`, 'bad'], ['Work backwards, one number at a time', `${n + 1} numbers`, '']].map(([a, b, c]) => { const d = el('p', null, c); d.append(el('span', a), el('strong', b)); return d; }));
  $('growsay').textContent = n < 8 ? 'You could play them all in one afternoon.' : n < 25 ? 'Uncle Lim needed forty years.' : n < 45 ? 'Uncle Lim would need a few lives.' : 'There are not enough tissue packets in Singapore.';
}
$('many').addEventListener('input', grow);

sorter($('sort'), ['From the End', 'Something else'], [
  ['Two players move one chess piece on a small board, and both see everything. Who wins?', 1, 'Begin with the places where the game is over. Then mark the places one move before, and so on.', 'Is there an end from which you can work backwards?'],
  ['You play scissors, paper, stone against a stranger.', 0, 'Both players choose at the same moment, so there is no turn to answer. No table can tell you what to do.', 'Do you know what the other player does before you choose?'],
  ['School starts at 7.30. The bus takes 25 minutes, the walk takes 10, and breakfast takes 15. When must you get up?', 1, 'Begin at 7.30 and subtract. Working backwards is not only for games.', 'Which time do you know for certain, the first one or the last one?'],
  ['You are looking for the cheapest noodles in a list of 40 stalls.', 0, 'Look at each price once, and remember the lowest. Nobody plays against you.', 'Are there turns here, or an end that decides everything?'],
  ['A robot in a maze can only move right or down. From which squares can it still reach the exit?', 1, 'Begin at the exit. A square is good if one step leads to a good square.', 'For which square do you know the answer already?']], () => { $('sortend').hidden = false; });

/* The tin */
const unlock = window.KIT.tin(S, save);
$('lastgo').addEventListener('click', () => {
  const v = $('last').value; if (v === '') { tell($('lastsay'), 'Type a number first.'); return; }
  if (+v === 2) { tell($('lastsay'), 'Leave 21. Now the bad numbers are 1, 5, 9, 13, 17 and 21, because whoever has 1 packet must take it and loses. The other numbers are the same as before, only moved by one.', 'yes'); unlock(1); return; }
  tell($('lastsay'), +v === 3 ? 'That leaves 20. It was a bad number in the old game, but here it is a good one: he takes 3 and leaves 17.' : +v === 1 ? 'That leaves 22, and he takes 1 and leaves 21. Now you are in trouble.' : 'You may take only 1, 2 or 3.', 'no');
});
$('code2').append(window.PYEDIT.editor({
  code: `def best_move(packets, moves):
    # Whoever takes the last packet wins. Whoever cannot move loses.
    # Give back a winning move, or 0 if there is none.
    # good[n] is True if the player whose turn it is can win with n packets.
    good = [False]
    for n in range(1, packets + 1):
        can_win = False
        for m in moves:
            if m <= n and not good[____]:
                can_win = ____
        good.append(can_win)
    for m in moves:
        if m <= packets and ____:
            return m
    return 0

print(best_move(20, [1, 2, 3]))
print(best_move(23, [1, 2, 3]))
print(best_move(18, [1, 3, 4]))`,
  check: `def _good(_p, _ms):
    _g = [False]
    for _n in range(1, _p + 1):
        _g.append(any(_m <= _n and not _g[_n - _m] for _m in _ms))
    return _g
for _p, _ms in [(1, [1, 2, 3]), (3, [1, 2, 3]), (4, [1, 2, 3]), (20, [1, 2, 3]), (23, [1, 2, 3]), (18, [1, 3, 4]), (21, [1, 3, 4]), (2, [1, 3, 4]), (5, [1, 3, 4]), (1, [2, 3]), (6, [2, 3]), (30, [2, 5, 6]), (0, [1, 2])]:
    _g = _good(_p, _ms)
    _r = best_move(_p, list(_ms))
    _wins = [_m for _m in _ms if _m <= _p and not _g[_p - _m]]
    _what = "best_move(" + str(_p) + ", " + str(_ms) + ")"
    if _wins:
        assert _r in _wins, _what + ": a winning move is " + str(_wins[0]) + ", but your command gives " + str(_r) + "."
    else:
        assert _r == 0, _what + ": no move wins here, so the answer should be 0, but your command gives " + str(_r) + "."`,
  hints: ['If you take m packets from n, how many are left for the other player?', 'One move that leaves a bad number is enough. Then the player can win.', 'The last part asks the same question as the first part, but only for the packets that are on the table now.'],
  way: ['____', 'n - m', 'True', 'not good[packets - m]'], win: 'The program fills in the same table as you did, from 0 up to the number of packets. It works for every rule of this kind. If no move wins, the answer is 0, and you should be very polite and let the other player start.' }, S.code2, v => { S.code2 = v || undefined; save(); }, () => unlock(2)));
quiz($('why'), [
  ['20 is an even number, so the second player always gets the last turn of the game.', 'The number of turns is not fixed. The first player could take 3 each time, and the second player 1.'],
  ['The second player can copy every move, and the one who copies cannot lose.', 'After 3 and 3, 3 and 3, and 3 and 3 again, there are 2 packets left, and the first player takes them. So copying does not always work here.'],
  ['After every turn of the first player, the second one can make the two turns add up to 4.', 'From 1, 2 or 3 it is always possible: 3, 2 or 1. So the second player leaves 16, 12, 8, 4 and at last 0. This works against every opponent, also a perfect one.', 1],
  ['The second player has seen one move more, so this player knows more about the opponent.', 'Both players see everything all the time. Nobody has to guess what the other one thinks.']], () => unlock(3));
$('rowsgo').addEventListener('click', () => {
  const v = $('rows7').value; if (v === '') { tell($('rowssay'), 'Type a number first.'); return; }
  if (+v === 2) { tell($('rowssay'), 'That leaves 1, 4 and 5. Write them in binary: 001, 100 and 101. In each column, the number of ones is even. Whatever he does, at least one column becomes odd, and you can always make all of them even again. This works for any number of rows, and Charles Bouton proved it in 1901.', 'yes'); unlock(4); return; }
  tell($('rowssay'), +v === 6 ? 'That leaves 1, 4 and 1. He takes the whole row of 4, and then it is 1 and 1 with your turn.' : +v === 7 ? 'That leaves 1 and 4. He takes 3 from the row of 4, and then it is 1 and 1 with your turn.' : +v === 3 ? 'That leaves 1, 4 and 4. He takes the 1, and then he can copy every move that you make.' : +v > 7 || +v < 1 ? 'There are 7 packets in that row, and you must take at least one.' : 'After that, he has a winning answer. Try smaller rows first: with 1, 2 and 3, the player whose turn it is loses.', 'no');
});
quiz($('sureq'), [
  ['Take 1 or 2', 'The bad numbers are 0, 3, 6, 9 and so on. Q is right for this rule.'],
  ['Take 1, 2, 3 or 4', 'The bad numbers are 0, 5, 10, 15 and so on. Q is right for this rule.'],
  ['Take 1, 3 or 4', 'Q wants to leave 5. But from 5, you take 3 and leave 2, and that is a bad number. You cannot always make 5 in two turns, because nobody may take 2.', 1]]);

/* The game maker: choose the numbers that may be taken, and see the whole table up to 99 */
const rule = new Set([1, 2, 3]);
function maker() {
  $('rules').replaceChildren(...[1, 2, 3, 4, 5, 6, 7, 8, 9].map(m => { const b = el('button', m, 'plain'); b.setAttribute('aria-pressed', rule.has(m)); b.setAttribute('aria-label', `You may take ${m}`); b.addEventListener('click', () => { if (rule.has(m)) rule.delete(m); else rule.add(m); const i = m - 1; maker(); $('rules').children[i].focus({ preventScroll: true }); }); return b; }));
  const ms = [...rule].sort((a, b) => a - b), t = table(99, ms); $('grid').replaceChildren(...t.map((w, i) => el('i', i, w ? 'win' : 'lose')));
  let p = 0; if (ms.length) for (let k = 1; k < 45 && !p; k++) if (t.slice(0, 100 - k).every((x, i) => i < 10 || x === t[i + k])) p = k;
  const bad = t.map((w, i) => (w ? -1 : i)).filter(i => i >= 0); $('gridsay').textContent = !ms.length ? 'Choose at least one number.' : `Bad numbers: ${bad.slice(0, 7).join(', ')} and so on.${p ? ` The pattern repeats after ${p}.` : ''}`;
  $('grid').setAttribute('aria-label', `The numbers from 0 to 99. ${$('gridsay').textContent}`);
}
maker();

lockHints([
  ['Begin at the end again. With 1 packet, you must take it, and you lose. So 1 is a bad number.', 'From 2, 3 or 4, you can leave 1. From 5, you cannot. So the bad numbers are 1, 5, 9 and so on.', 'You have 23 packets, and you want to leave a bad number. Which one can you reach?'],
  [],
  ['He never said that he always takes the same number. What does he look at before he takes his packets?', 'If the first player takes 1, how many does Uncle Lim take? And if the first player takes 3?'],
  ['With two equal rows, the second player can copy every move and wins. So never leave two equal rows and one more row that he can take away.', 'Try to leave 1, 4 and 5. What can he do, and what would you answer?']]);
draw2(); tell($('say2'), 'With 0 packets, the other player has just taken the last one. So 0 says lose.'); g1.reset(); if (S.half) part2(1); if (S.solved) reveal();
})();
