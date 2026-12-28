/* Which Power Was That? A short review after every four episodes. Nothing here is new. Uses kit.js */
(() => {
const { $, el, tell, quiz } = window.KIT;
const NONE = 'None of them. Just look once';
/* say: the question that each power asks, for remembering before the jobs. jobs: a story, then every option as [name, reply, 1 if right].
   turn: one job again, with one fact changed */
const REVIEWS = [
{ title: 'Season 1, Episodes 1 to 4', back: ['../holes/', 'Back to Episode 4'], next: ['../hippo/', 'Go on to Episode 5'],
  say: [['After one look, can I throw half away?', 'Halve', 'It needs things that are already in order.'], ['Must the newest thing come first?', 'Stack Up', 'The last one in is the first one out.'], ['Would it help if everything stood in order?', 'Line Up', 'Find the right place for one thing at a time.'], ['Can a rule tell me where a thing is?', 'Pigeonhole', 'Use the same rule to put it away and to find it again.']],
  jobs: [
    ['A room got warmer all day, and a sensor wrote down the temperature every minute. When did the room pass 30 degrees?', [
      ['Halve', 'The readings go up all day. If the middle one is below 30, the whole first half is out.', 1], ['Stack Up', 'You do not want the newest reading. You want the moment when it changed.'], ['Line Up', 'The readings are in order already, because the room only got warmer.'], ['Pigeonhole', 'You would have to look for exactly 30. The sensor may have jumped from 29.9 to 30.1.']]],
    ['You open a web page, then a second page from it, and then a third. The Back button must show the page that you have just left.', [
      ['Halve', 'You are not searching for a page. You already know that you want the last one.'], ['Stack Up', 'Each new page goes on top. Back takes the top one off.', 1], ['Line Up', 'The pages are in the right order already, which is the order in which you opened them.'], [NONE, 'One look at each page does not tell you which one was the last.']]],
    ['A choir has 30 singers. For the photo, nobody may stand to the left of a shorter singer.', [
      ['Halve', 'It can help you find a place in a line, but there is no line yet.'], ['Stack Up', 'The last singer who walked in is not always the tallest one.'], ['Line Up', 'Take one singer at a time, and find the right place among those who are standing there.', 1], [NONE, 'One look at each singer finds the tallest one, but not the place of all the others.']]],
    ['A cloakroom takes 500 bags. Every guest gets a number, and the guests come back in any order.', [
      ['Halve', 'With the bags in the order of their numbers, about nine looks are enough. That is good, but one look is better.'], ['Stack Up', 'The first guest who comes back may own the bag at the very bottom.'], ['Line Up', 'You could sort the bags, but the numbers already tell you where each one can go.'], ['Pigeonhole', 'Hang each bag on the hook with its number. Then you need only one look.', 1]]],
    ['There are 25 students in the room. Who is the youngest? You need to know it only once.', [
      ['Halve', 'The students are in no order, so one answer rules out only one student.'], ['Line Up', 'It works, but you would find a place for 24 students that nobody asked about.'], ['Pigeonhole', 'You do not know which birthday to look for.'], [NONE, 'Ask everybody once, and remember the youngest one so far. Not every job needs a power.', 1]]]],
  turn: ['Now the cloakroom has run out of paper. Guests get no number, and they say only their name. What is the best plan?', [
    ['Hang the bags in the order in which they come in.', 'Then nobody knows which hook belongs to which name.'], ['Use a rule that turns a name into the number of a hook.', 'You can work out the rule again when the guest comes back. If two names give the same hook, look at both bags.', 1], ['Sort all the bags by name for every guest who comes.', 'It works, but it is far too much work to do again for each guest.']]] },

{ title: 'Season 1, Episodes 5 to 8', back: ['../coins/', 'Back to Episode 8'], next: ['../rain/', 'Start Season 2'],
  say: [['Is this a graph, and do I want the fewest steps?', 'Explore', 'Look at everything one step away, then two steps, and so on.'], ['Is there a smaller copy of the same problem inside?', 'Box in a Box', 'There must be a smallest box that you can answer at once.'], ['Will I need the same small answer again?', 'Write It Down', 'Work it out once, and keep a note.'], ['Does somebody say that a rule is always true?', 'Prove It', 'One bad case is enough to break it.']],
  jobs: [
    ['There is no internet. A message can jump from one phone to another only if they are close together. How can it reach Grandma with the fewest jumps?', [
      ['Explore', 'First all the phones that are near you, then all the phones that are near those.', 1], ['Halve', 'Phones have no order, so you cannot throw half of them away.'], ['Pigeonhole', 'It finds her number in a list, but it does not bring the message to her.'], ['Prove It', 'Nobody has made a claim yet. First you need a way.']]],
    ['In a big company, every boss tells the news to the people directly below. How many people work below the top boss, on all levels?', [
      ['Halve', 'Everybody counts, so you cannot throw half of them away.'], ['Box in a Box', 'Each person below is the boss of a smaller company. Ask each one for the answer, and add them up.', 1], ['Line Up', 'Putting people in order does not count them.'], ['Prove It', 'Nobody says that something is always true. You have to count.']]],
    ['You cross a river on stones. You may jump to the next stone or over one stone. Dry stones give points, and wet stones take points away. What is the most that you can have on the other side?', [
      ['Explore', 'It finds the fewest jumps. This job wants the most points.'], ['Line Up', 'The stones cannot change places. You need to choose, not to sort.'], ['Write It Down', 'Note the best result for each stone. A new stone needs only the two notes before it.', 1], ['Stack Up', 'You never have to take off the newest thing first here.']]],
    ['A game company writes: "Our game never crashes. We played it for a week."', [
      ['Explore', 'What would be a place, and what would be a path? Look at the words "never crashes".'], ['Write It Down', 'The company has notes from one week. They say nothing about the cases that nobody tried.'], ['Box in a Box', 'There is no smaller copy of the problem here.'], ['Prove It', 'Look for one case that breaks it, such as an empty name or no internet.', 1]]],
    ['In a long corridor, all the lamps work up to some point. After it, all of them are dark. You can test any lamp. Where is the cable broken?', [
      ['Halve', 'Test the lamp in the middle. If it works, the break comes later. This is a power from Episode 1.', 1], ['Explore', 'Going lamp by lamp does work, but every test rules out only one lamp.'], ['Write It Down', 'You never need the same answer twice here.'], ['Stack Up', 'You could start at the far end, but that is slow if the break is near the beginning.']]]],
  turn: ['Think of the phones without internet again. Now some of them are very slow, and one jump can take a minute. You want the message to arrive as early as possible. Does Explore still find the best way?', [
    ['Yes, because the fewest jumps are always the fastest.', 'One slow jump can take longer than five fast ones.'], ['Not always, because it counts jumps and not minutes.', 'Explore needs every step to cost the same. Season 2 has a power for steps that do not.', 1], ['No, because it can no longer find any way.', 'It still finds a way. The question is whether that way is the fastest.']]] },

{ title: 'Season 2, Episodes 1 to 4', back: ['../hall/', 'Back to Episode 4'], next: ['../clinic/', 'Go on to Episode 5'],
  say: [['Does somebody ask for the total from here to there, again and again?', 'Running Total', 'Write down the total since the beginning, and take away.'], ['Do I want the best run of things that stand side by side?', 'Two Fingers', 'One finger adds, and the other one takes off.'], ['Do I need any plan that breaks no rule?', 'Try and Take Back', 'Give up on a bad start early.'], ['Can I take what looks best now, and never be sorry?', 'Best for Now', 'You must be able to say why the choice never hurts.']],
  jobs: [
    ['A counter wrote down the cars on a road for every hour of last year. All afternoon, a planner asks for the total from one hour to another, and she chooses the hours.', [
      ['Running Total', 'With the total since the first hour in your notes, each answer is one take-away sum.', 1], ['Two Fingers', 'Two fingers look for the best run. Here the planner has already chosen it.'], ['Best for Now', 'There is nothing to choose. She only wants totals.'], ['Halve', 'It finds a place in a list that is in order. A total is not a place in the list.']]],
    ['A family wrote down how much water it used each day. What is the shortest run of days in which it used at least 500 litres?', [
      ['Running Total', 'It checks one run quickly, but you would still have to choose which runs to check.'], ['Two Fingers', 'Add days until there are 500 litres. Then take days off the front for as long as it is still enough.', 1], ['Best for Now', 'The days with the most water may be far apart. A run needs days side by side.'], ['Line Up', 'Sorting the days breaks the run.']]],
    ['Fill in the empty squares of a Sudoku.', [
      ['Best for Now', 'A number that looks fine now can leave no number for the last square.'], ['Two Fingers', 'There is no run here. Every row, column and box has its own rules.'], ['Try and Take Back', 'Write a number that breaks no rule, and go on. When you are stuck, take the last one back.', 1], ['Running Total', 'The sum of a row is always 45, so totals do not help you choose.']]],
    ['A charging point can charge one phone at a time. Each phone comes and goes at a fixed time, and needs the point for all of that time. Charge as many phones as you can.', [
      ['Try and Take Back', 'It finds the answer, but it tries many plans that nobody needs.'], ['Best for Now', 'Always take the phone that leaves first. It keeps the point free for the most time.', 1], ['Two Fingers', 'The phones that you choose need not follow each other in the list.'], ['Running Total', 'You need to choose phones. A total does not tell you which ones.']]],
    ['A library machine reads the code of a book, and must show at once who has borrowed it.', [
      ['Running Total', 'Nobody asks for a total here.'], ['Best for Now', 'There is nothing to choose. The machine needs one book.'], ['Try and Take Back', 'Trying one book after another is much too slow.'], ['Pigeonhole', 'A rule turns the code into a place, and usually one look is enough. This is a power from Season 1.', 1]]]],
  turn: ['The counter made a mistake, and the number for hour 500 must be corrected. You have already written all the running totals. Which notes are now wrong?', [
    ['Only the note for hour 500.', 'The note for hour 501 also counts the cars of hour 500.'], ['The notes from hour 500 to the end.', 'All of them have the wrong number inside. This is why the power is best for numbers that do not change.', 1], ['All the notes from the first hour to the end.', 'The notes before hour 500 do not know anything about it, so they are still right.']]] },

{ title: 'Season 2, Episodes 5 to 8', back: ['../way/', 'Back to Episode 8'], next: ['../#after', 'See what comes after the comic'],
  say: [['Is the most urgent one always next, while more keep coming?', 'Most Urgent First', 'Only the front of the line has to be right.'], ['Must some things be done before others?', 'What Comes First?', 'Start with something that waits for nothing.'], ['Do things keep joining, and I ask if two of them belong together?', 'Same Group?', 'Every group has one leader.'], ['Does every path have its own cost?', 'Cheapest Way', 'Go on from the place that you can reach most cheaply.']],
  jobs: [
    ['Many planes want to land. The plane with the least fuel must always land next, and new planes keep arriving.', [
      ['Most Urgent First', 'It keeps the plane with the least fuel in front, and a new plane needs very little work.', 1], ['Line Up', 'Sorting once is fine if nothing changes. Here, new planes arrive all the time.'], ['Stack Up', 'It lets the newest plane land first, and that one may have plenty of fuel.'], ['What Comes First?', 'No plane has to wait for one special plane. They differ in how urgent they are.']]],
    ['To take some courses at a university, you must first pass others. Plan an order for all the courses.', [
      ['Cheapest Way', 'No cost is given, and you want to take all the courses, not to reach one.'], ['What Comes First?', 'Take a course that needs nothing, cross it off, and look at what is free now.', 1], ['Same Group?', 'It tells you which courses are linked, but not which one comes first.'], ['Line Up', 'You cannot compare any two courses. Many of them have nothing to do with each other.']]],
    ['After a storm, workers repair one power line after another. After each repair, families ask if their block is linked to the power station again.', [
      ['Explore', 'It gives the right answer, but it walks through the whole town again for every question.'], ['Cheapest Way', 'Nobody asks what it costs. They only want to know if there is a link.'], ['Same Group?', 'Each repair joins two groups. Then compare the leader of the block with the leader of the station.', 1], ['Most Urgent First', 'It could choose the next repair, but it does not answer this question.']]],
    ['Every flight has its own price. What is the cheapest way from Singapore to Iceland, if you may change planes?', [
      ['Explore', 'It finds the way with the fewest flights. That is not always the cheapest one.'], ['Best for Now', 'The cheapest first flight may bring you to a city with only expensive flights.'], ['Same Group?', 'It forgets the prices, and it also forgets which way a flight goes.'], ['Cheapest Way', 'Go on from the city that you can reach for the least money so far.', 1]]],
    ['A film has many advertisements in it. What is the longest part that you can watch with at most three of them?', [
      ['Two Fingers', 'Let the part grow. When there is a fourth one, move the start forward. This is a power from Episode 2.', 1], ['Most Urgent First', 'Nothing here is more urgent than anything else.'], ['What Comes First?', 'The order of the film is fixed. You are looking for a part of it.'], ['Cheapest Way', 'There is only one way through a film, from the beginning to the end.']]]],
  turn: ['An airline now pays you $50 to take a flight that nobody wants. So this flight costs less than nothing. What happens to Cheapest Way?', [
    ['It works as before, and only the total gets smaller.', 'It thinks that a city is finished once it has the lowest price. Can that price still go down now?'], ['Its answer may be wrong now.', 'A city that looked finished can become cheaper later. The power needs costs that are never below zero.', 1], ['It can no longer find any way to Iceland.', 'It still finds a way. You just cannot trust that it is the cheapest one.']]] }];

const mix = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const tabs = [1, 2, 3, 4].map(i => $('v' + i));
const ask = (text, opts, done) => { const d = el('div', null, 'job'), o = el('div', null, 'opts'), r = el('p', '', 'reply'); r.setAttribute('aria-live', 'polite'); d.append(el('p', text, 'story'), o, r); quiz(o, opts, done); return d; };
function show(i) {
  const v = REVIEWS[i];
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
  $('review').setAttribute('aria-labelledby', 'v' + (i + 1)); $('what').textContent = v.title;
  $('say').replaceChildren(...v.say.map(([q, name, more]) => { const d = el('details'), s = el('summary', q), p = el('p'); p.append(el('b', name), ' ', more); d.append(s, p); return d; }));
  $('jobs').replaceChildren(...mix(v.jobs).map(([text, opts]) => { const l = el('li'); l.append(ask(text, opts)); return l; }));
  $('turn').replaceChildren(ask(v.turn[0], mix(v.turn[1])));
  [['back', v.back], ['on', v.next]].forEach(([id, [href, text]]) => { $(id).href = href; $(id).textContent = text; });
}
tabs.forEach((t, i) => { t.addEventListener('click', () => { history.replaceState(null, '', '#r' + (i + 1)); show(i); }); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: 3 }[e.key]; if (d) { const j = (i + d) % 4; tabs[j].focus(); tabs[j].click(); } }); });
const from = () => { const m = /^#r([1-4])$/.exec(location.hash); show(m ? m[1] - 1 : 0); };
window.addEventListener('hashchange', from); from();
})();
