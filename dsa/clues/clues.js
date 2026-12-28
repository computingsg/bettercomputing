/* Listen for the Clue: find the sentence that matters, choose the power, and see how work grows. Uses kit.js */
(() => {
const { $, el, num, tell, quiz } = window.KIT;
/* season, the three sentences, which of them count as the clue, why, the power, why it fits, and two other powers with the reason against each */
const JOBS = [
  [1, ['A bakery has 4,000 cake orders in one long list.', 'The list is in the order in which the orders came in.', 'Find the first order after 3 pm.'], [1],
    'The list is already in order, so one look can rule out half of it.', 'Halve', 'About 12 looks are enough for 4,000 orders.',
    ['Pigeonhole', 'Holes find one exact name or number. Maybe no order came in at exactly 3 pm, and then there is no hole to look in.'], ['Line Up', 'The orders are in line already. Sorting them again is wasted work.']],
  [1, ['You are drawing on a tablet.', 'You have made 40 changes to the picture.', 'Undo must take away the newest change first.'], [2],
    'The newest one comes off first.', 'Stack Up', 'Put every change on top of the last one, and take the top one off.',
    ['Line Up', 'The changes are already in the order in which you made them.'], ['Pigeonhole', 'Undo does not ask for a change by its name. It wants the newest one.']],
  [1, ['A shop sells 300 pairs of shoes.', 'Customers want to see them from the cheapest to the dearest.', 'New shoes arrive every Monday.'], [1],
    '"From the cheapest to the dearest" is an order, and the shoes are not in it yet.', 'Line Up', 'Once they are in line, new shoes can go straight to their place.',
    ['Halve', 'Halving needs a list that is in order. That is still missing.'], ['Pigeonhole', 'Holes find one exact price quickly. They do not show all the shoes in order.']],
  [1, ['A car park has 900 cars in it, in no order.', 'A driver has forgotten where the car is.', 'The machine must find exactly the car number that the driver types.'], [2],
    'It is one exact number, and the machine should go straight to it.', 'Pigeonhole', 'A rule turns the car number into a hole, and the hole says where the car is.',
    ['Halve', 'These cars are in no order, so one look rules out only one car.'], ['Explore', 'Nothing here says which car is next to which.']],
  [1, ['Devi wants to meet a famous footballer.', 'She has a list of who knows whom.', 'Who can introduce her, with the fewest people in between?'], [1, 2],
    'There are two parts to this clue. The list links people to each other, and she wants the fewest steps along these links.', 'Explore', 'First ask everybody she knows, then everybody they know, one ring at a time.',
    ['Stack Up', 'A stack follows one friend as far as it can. It may find the footballer, but not with the fewest people.'], ['Halve', 'Friends are not in an order, so you cannot throw half of them away.']],
  [1, ['Your laptop is almost full.', 'A folder can hold files, and also more folders that hold folders.', 'How big is everything in the folder called School?'], [1],
    'A folder can have smaller things of the same kind inside.', 'Box in a Box', 'Ask each folder inside for its size, and add them up. A folder with only files can answer at once.',
    ['Line Up', 'Sorting the files does not open the folders inside.'], ['Halve', 'Every file counts here, so you cannot throw half of them away.']],
  [1, ['A staircase has 30 steps.', 'You may climb one or two steps at a time.', 'In how many different ways can you reach the top?'], [1, 2],
    'There are two parts to this clue. The question is "how many ways", and small moves bring you to the same step in many different ways.', 'Write It Down', 'Write down the answer for each step. You need only 30 notes for more than a million ways.',
    ['Explore', 'That finds the way with the fewest moves. This job counts all the ways.'], ['Stack Up', 'Nothing here has to come off in the opposite order.']],
  [1, ['A friend knows a short cut to school.', 'It was faster on Monday, Tuesday and Wednesday.', 'She says that it is always the fastest way.'], [2],
    '"Always" is a very big word. Three good days are not enough for it.', 'Prove It', 'Look for one day that breaks it, such as a day with a flood or a closed gate.',
    ['Explore', 'That could find a good way on one day. She is talking about every day.'], ['Line Up', 'Sorting three times does not tell you about the fourth day.']],
  [2, ['A canteen writes down how many bowls of noodles it sells each day.', 'The numbers of past days never change.', 'The principal asks for the total between two dates, again and again.'], [1, 2],
    'There are two parts to this clue. Somebody asks many times for a total from here to there, and the numbers stay the same.', 'Running Total', 'Write down the total since the first day. Then every answer is one take-away sum.',
    ['Two Fingers', 'Two fingers look for one best run of days. Here the principal chooses the dates.'], ['Most Urgent First', 'Nobody asks for the biggest day. They ask for totals.']],
  [2, ['Your playlist must stay in its order.', 'The bus ride takes 40 minutes.', 'What is the longest run of songs that fits into the ride?'], [0, 2],
    'There are two parts to this clue. It asks for the longest run, and the songs must stay side by side.', 'Two Fingers', 'One finger adds a song at the end. When the run is too long, the other finger takes one off the front.',
    ['Running Total', 'It gives you the time of one run quickly, but there are still very many runs to try.'], ['Best for Now', 'Taking the shortest songs first breaks the order of the playlist.']],
  [2, ['Ten cousins line up for a family photo.', 'Some of them have quarrelled and will not stand side by side.', 'Find any order that everybody accepts.'], [1],
    'Some things cannot go together, and you need only one plan that works.', 'Try and Take Back', 'Place one cousin at a time. When nobody fits, take back the last one and try another.',
    ['What Comes First?', 'That is for "A must come before B". The cousins only mind who is beside them.'], ['Best for Now', 'A choice that looks good now can leave two angry cousins for the end.']],
  [2, ['A home baker has one small oven.', 'Every cake has a time when it must go in and a time when it is done.', 'Bake as many of the cakes as possible today.'], [1, 2],
    'There are two parts to this clue. You want as many as possible, and each one needs the oven from one time to another.', 'Best for Now', 'Always take the cake that is done first. It leaves the most time for the others.',
    ['Try and Take Back', 'It would find the answer too, but it tries many plans that nobody needs.'], ['What Comes First?', 'No cake has to wait for another cake. They only share the oven.']],
  [2, ['A technician repairs lifts.', 'New calls come in all day.', 'The most dangerous lift must always be next.'], [1, 2],
    'There are two parts to this clue. The most dangerous one goes next, and new ones keep coming.', 'Most Urgent First', 'It keeps only the front of the line right, so a new call takes very little work.',
    ['What Comes First?', 'No repair has to wait for another repair to finish. Some are just more urgent.'], ['Stack Up', 'A stack gives you the newest call, and that is not always the most dangerous one.']],
  [2, ['You are cooking laksa for the first time.', 'You must blend the paste before you fry it, and heat the soup before you add the noodles.', 'Write down all the jobs in an order that works.'], [1],
    'One thing must be done before another.', 'What Comes First?', 'Start with a job that waits for nothing, cross it off, and look again.',
    ['Line Up', 'There is no size to sort by. You only know that some jobs come before some others.'], ['Most Urgent First', 'No job is more urgent. Some jobs simply cannot start yet.']],
  [2, ['A country has 50 small islands.', 'Workers finish one more bridge every month.', 'After each bridge, people ask if they can now drive from their island to another one.'], [1, 2],
    'Things keep joining, and people ask if two of them are together now.', 'Same Group?', 'Each group has one leader. Two islands are together if they have the same leader.',
    ['Explore', 'That gives a right answer, but it searches the whole map again for every question.'], ['Cheapest Way', 'Nobody asks how long the drive takes. They only ask if they can get there.']],
  [2, ['You want to go from Bedok to Jurong.', 'There are many roads and crossings between them.', 'Every road takes a different number of minutes.'], [2],
    'Every road has its own time.', 'Cheapest Way', 'Always go on from the place that you can reach soonest.',
    ['Explore', 'It finds the way with the fewest roads. That is not always the fewest minutes.'], ['Best for Now', 'The quickest road at each crossing can lead you away from Jurong.']],
  [3, ['On a screen, you add and take out beads right behind the bead where your finger is.', 'The necklace has 5,000 beads.', 'It is a birthday present for your grandmother.'], [0],
    'Things go in and out at a place where you already are.', 'Hand to Hand', 'Each bead knows only which one comes next. You change one or two cards, and no other bead has to move.',
    ['Halve', 'Halving finds a place in a list that is in order. Your finger is at the place already.'], ['Pigeonhole', 'Holes find one exact name quickly. They do not remember which bead comes next.']],
  [3, ['A company has 600 workers.', 'The director is above everybody, and all the others have exactly one boss.', 'A boss can write a report only when the reports of all the people below are finished.'], [1, 2],
    'There are two parts to this clue. Everybody has only one boss, so it is a tree, and the people below come first.', 'Branch by Branch', 'Finish everybody below a boss, and then the boss. The wayang stage came down in the same order.',
    ['Left or Right', 'That tree puts smaller things on the left and bigger ones on the right. This tree shows who works for whom.'], ['Explore', 'It goes ring by ring from the director, so every boss would write too early.']],
  [3, ['A cat show lasts all day.', 'New cats arrive in a mixed order, and each one is weighed and added to the list.', 'In between, the judges ask which cat is the next heavier one after Kopi.'], [1, 2],
    'There are two parts to this clue. The cats must be in order of weight, and new ones keep coming.', 'Left or Right', 'Every cat gets one place in the tree. Finding a cat and adding a cat are the same short walk.',
    ['Pigeonhole', 'It finds Kopi at once, but it cannot tell you which cat is the next heavier one.'], ['Most Urgent First', 'It keeps only the front right. It knows the heaviest cat, but not the one after Kopi.']],
  [3, ['A teacher has 800 exam scripts, and eight helpers who can each sort a part of them.', 'The scripts are in a big box in the staff room.', 'Tonight, there must be one pile in order of the names.'], [0, 2],
    'There are two parts to this clue. The big job can be cut into smaller ones, and two sorted piles are easy to join into one.', 'Split and Sort', 'To join two piles, look only at the top script of each and take the one that comes first.',
    ['Halve', 'Halving finds one script in a pile that is in order. These scripts are in no order yet.'], ['Good Enough', 'This job is big, but it is not too hard. A perfect order needs only a little work.']],
  [3, ['It is the last day before the holidays.', 'A driver must visit 60 houses, in any order, and wants a short trip.', 'The van must leave in five minutes.'], [1, 2],
    'There are two parts to this clue. There are far too many orders to try, and nobody can wait for the perfect one.', 'Good Enough', 'Begin with any trip. Then change a small part again and again, and keep each change that makes it shorter.',
    ['Cheapest Way', 'It finds the quickest way from one place to another. It does not choose the order of 60 houses.'], ['Try and Take Back', 'It would try so many orders that the van would never leave.']],
  [3, ['A counter stands on square 1 of a row of 50 squares.', 'You may move it one, four or six squares forward, and then it is your friend\'s turn.', 'Whoever lands exactly on square 50 wins. Can the player who starts be sure to win?'], [1, 2],
    'There are two parts to this clue. Two players take turns, and the last square is easy to judge.', 'From the End', 'Begin at the last square and go back. Mark each square as good or bad for the player who must move from it. Here, the player who starts can win, with a first move of 4.',
    ['Best for Now', 'The biggest move looks good now, but it may put the counter where your friend can win.'], ['Explore', 'It finds the fewest moves to the last square. It forgets that your friend wants to win, too.']],
  [3, ['Ten families visit an animal shelter with ten cats.', 'Every family has a list of favourite cats, and every cat has a list of favourite families.', 'Afterwards, no family and cat should both wish that they had each other.'], [1, 2],
    'There are two parts to this clue. Both sides have wishes, and nobody should want to swap afterwards.', 'Only for Now', 'The families ask, and each cat keeps the best one only for now. When no family is waiting, it is settled.',
    ['Best for Now', 'The first family would get its favourite cat at once, even if that cat likes another family more.'], ['Same Group?', 'It can tell you who is together now. It does not choose who should be together.']]];

const mix = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const story = $('story'), said = story.nextElementSibling, opts = $('opts');
let list, at;
function job() {
  const [, text, clue, why, power, fits, ...others] = list[at];
  $('count').textContent = `Job ${at + 1} of ${list.length}`;
  $('powers').hidden = $('nextjob').hidden = true; tell(said, ''); tell(opts.nextElementSibling, '');
  $('nextjob').textContent = at + 1 < list.length ? 'Next job' : 'Start again';
  story.replaceChildren(...text.map((t, i) => {
    const b = el('button', t);
    b.addEventListener('click', () => {
      const ok = clue.includes(i); b.classList.add(ok ? 'yes' : 'no');
      if (!ok) { tell(said, 'This is part of the story, but it does not tell you which power to use. Try another sentence.', 'no', 'Not this one'); return; }
      clue.forEach(c => story.children[c].classList.add('yes')); [...story.children].forEach(x => { x.disabled = true; });
      tell(said, why, 'yes', 'That is the clue'); $('powers').hidden = false; $('fits').focus({ preventScroll: true });
    });
    return b;
  }));
  quiz(opts, mix([[power, fits, 1], ...others]), () => { $('nextjob').hidden = false; });
}
function begin(seasons) {
  [1, 2, 3].forEach(n => $('set' + n).setAttribute('aria-pressed', n === seasons));
  list = mix(JOBS.filter(j => j[0] <= seasons)); at = 0; job();
}
[1, 2, 3].forEach(n => $('set' + n).addEventListener('click', () => begin(n)));
$('nextjob').addEventListener('click', () => { if (++at === list.length) { list = mix(list); at = 0; } job(); story.children[0].focus({ preventScroll: true }); $('jobbox').scrollIntoView({ block: 'nearest' }); });
begin(1);

/* How the work grows. k is the power of two, so log n is exactly k */
const PER = 1e8, YEAR = 31557600;
const time = s => {
  if (s < 1) return 'Less than a second';
  if (s > 1e6 * YEAR) return 'Millions of years or more';
  for (const [size, name] of [[60, 'second'], [3600, 'minute'], [86400, 'hour'], [YEAR, 'day'], [Infinity, 'year']]) {
    if (s < size) { const u = { second: 1, minute: 60, hour: 3600, day: 86400, year: YEAR }[name], v = Math.round(s / u); return `About ${num(v)} ${name}${v === 1 ? '' : 's'}`; }
  }
};
/* log10 of n!, by Stirling's formula with one correction */
const logFact = n => (n * Math.log(n) - n + Math.log(2 * Math.PI * n) / 2 + 1 / (12 * n)) / Math.LN10;
const fact = n => { let v = 1; for (let i = 2; i <= n && v < Infinity; i++) v *= i; return v; };
const KINDS = [
  ['O(1)', () => 1, 'Go straight to one pigeonhole'],
  ['O(log n)', (n, k) => k, 'Halve a list that is in order'],
  ['O(n)', n => n, 'Look at everything once'],
  ['O(n log n)', (n, k) => n * k, "Python's own sort"],
  ['O(n²)', n => n * n, 'Compare everybody with everybody'],
  ['O(2ⁿ)', n => 2 ** n, 'Move a stack of n boxes like the Merlion', n => n * Math.log10(2)],
  ['O(n!)', fact, 'Try every order of n hawker centres', logFact]];
const size = $('size');
function grow(asked) {
  const k = +size.value + 3, n = 2 ** k; $('n').textContent = num(n); size.setAttribute('aria-valuetext', `${num(n)} things`);
  $('rows').replaceChildren(...KINDS.map(([name, f, eg, log]) => {
    const v = f(n, k), big = !(v < 1e15), r = el('tr'), h = el('th', name); h.scope = 'row';
    r.append(h, el('td', big ? `A number with ${num(Math.floor(log(n)) + 1)} digits` : num(v)), el('td', time(v / PER)), el('td', eg));
    if (v / PER > 60) r.className = 'slow';
    return r;
  }));
  $('twice').disabled = +size.value === +size.max;
  $('growsay').textContent = asked ? `Twice as many things. In this table, O(log n) needs one more step, O(n) needs twice the work, O(n²) needs four times the work, and O(2ⁿ) needs the old number of steps times itself. O(n!) grows even faster than that.` : '';
}
size.addEventListener('input', () => grow(false));
$('twice').addEventListener('click', () => { size.value = +size.value + 1; grow(true); });
$('small').addEventListener('click', () => { size.value = 0; grow(false); });
grow(false);
})();
