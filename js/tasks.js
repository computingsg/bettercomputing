// Independent tasks: one for each level, done alone and marked by a teacher. Each task makes its files and its answers from a set number,
// so a teacher can give a class numbers that are not printed anywhere else. The set number is never written into a file.
// A task: { id, level, title, time, from (what learners need to know), why, brief: [part], hand (what to hand in), make(set) -> { files, key }, marks, ask, slips }.
const dice = (seed) => {
  let a = (seed + 1) * 2654435761 >>> 0;
  const next = () => { a = a + 0x6d2b79f5 >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  const int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1));
  const mix = (list) => { const b = list.slice(); for (let i = b.length - 1; i > 0; i--) { const j = int(0, i); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  return { int, mix, pick: (l) => l[int(0, l.length - 1)] };
};
const csv = (rows) => rows.map((r) => r.join(',')).join('\n') + '\n';
const pc = (a, b) => (100 * a / b).toFixed(1) + '%';

const TASKS = [
  {
    id: 'g0', level: 'G0', title: 'Bring in the washing', time: '60 minutes', from: 'After Turn 3, when learners have met rules, tables of results and Python. They may write the rule in Scratch, in MakeCode or in Python.',
    why: 'Can a learner compare two rules with evidence, choose one for a real person, and say what the evidence does not show?',
    brief: [
      'Mdm Salmah hangs her washing on poles outside her kitchen window. She wants a small device that tells her when to bring it in. The file `readings.csv` holds 16 readings from her window. Each row shows how damp the air was (0 to 100), how light the sky was (0 is dark, 100 is bright), and whether it rained in the next half hour.',
      { table: [['Rule', 'It gives a warning when'], ['A', 'the damp number is 85 or more'], ['B', 'the damp number is 85 or more, **and** the light number is less than 40']] },
      { ol: ['For every reading, write down what rule A does and what rule B does.', 'For each rule, count the **missed rain** (it rained, and there was no warning) and the **false alarms** (a warning, and no rain).', 'Mdm Salmah is at home all day, and her window is two steps away. Her neighbour Mr Koh lives alone and walks with a frame, so getting to the window is hard work. Choose a rule for each of them. Give a reason that uses your counts.', 'Make one of the rules as a program. It takes a damp number and a light number, and it says "Bring it in" or "Leave it out".', 'Test your program with at least four readings that you make up. Write down what you expect **before** you run each one. Include a reading that is exactly on the edge of the rule.', 'Write two sentences: one thing that these 16 readings cannot tell you, and what you would do to find out.'] },
    ],
    hand: ['Your table and your counts', 'Your two choices, with reasons', 'Your program, and your list of tests', 'Your two sentences'],
    make(set) {
      const R = dice(set * 7 + 3);
      const dark = () => R.int(8, 34);
      const bright = () => R.int(46, 90);
      const row = (damp, light, rain) => [damp, light, rain ? 'yes' : 'no'];
      const k = R.int(1, 2);
      const f = R.int(3, 5);
      const m = R.int(0, 1);
      const rows = [row(85, dark(), true)];
      for (let i = 0; i < 4 - k; i++) rows.push(row(R.int(87, 97), dark(), true));
      for (let i = 0; i < k; i++) rows.push(row(R.int(86, 94), bright(), true));
      for (let i = 0; i < m; i++) rows.push(row(R.int(72, 82), dark(), true));
      for (let i = 0; i < f; i++) rows.push(row(R.int(86, 93), bright(), false));
      rows.push(row(R.int(87, 92), dark(), false));
      while (rows.length < 16) rows.push(row(R.int(58, 83), R.pick([dark, bright, bright])(), false));
      const all = R.mix(rows).map((r, i) => [i + 1, ...r]);
      const count = (rule) => ({ miss: all.filter((r) => r[3] === 'yes' && !rule(r)).length, fuss: all.filter((r) => r[3] === 'no' && rule(r)).length, on: all.filter(rule).map((r) => r[0]) });
      const A = count((r) => r[1] >= 85);
      const B = count((r) => r[1] >= 85 && r[2] < 40);
      return {
        files: { 'readings.csv': csv([['reading', 'damp', 'light', 'rain_soon'], ...all]) },
        key: [{ table: [['Rule', 'Warnings on readings', 'Missed rain', 'False alarms'], ['A', A.on.join(', '), String(A.miss), String(A.fuss)], ['B', B.on.join(', '), String(B.miss), String(B.fuss)]] },
          `Reading ${all.find((r) => r[1] === 85)[0]} is exactly 85, so both rules warn. It tells you who read "85 or more" with care.`,
          'Rule A misses less rain, and rule B gives fewer false alarms. A strong choice compares the harm of each mistake for that person. The usual choice is A for Mdm Salmah and B for Mr Koh, but accept any choice that is argued from the counts and the person.'],
      };
    },
    marks: [
      ['Evidence', 'No counts, or counts that do not come from the table.', 'One rule is counted correctly.', 'Both rules are counted, with one slip.', 'All four counts are correct, and the table shows where they come from.'],
      ['Choice', 'A choice without a reason.', 'A reason about the person or the counts, but not both.', 'One choice links the counts with the person.', 'Both choices do, and one says what the person gives up.'],
      ['Program', 'It does not run.', 'It runs, but one side of the rule is wrong.', 'The rule is right, but fails exactly on the edge.', 'The rule is right everywhere, including on the edge.'],
      ['Tests', 'No tests.', 'Tests without expected results.', 'Four tests with expected results, all of an ordinary kind.', 'Four or more, with a reading on the edge and one for each answer.'],
      ['Limits', 'Nothing, or "it is accurate".', 'A limit that would fit any project.', 'A limit of these readings, such as one window or 16 readings.', 'That limit, and a sensible way to find out more.'],
    ],
    ask: ['Show me a reading where the two rules disagree. Which rule was right that time?', 'Change your program so that it warns at 80. What happens to the false alarms? Why?', 'Which of your tests could have shown you a mistake?'],
    slips: ['They count all wrong answers together, and do not separate missed rain from false alarms.', 'They call the rule with fewer mistakes "the best", whoever uses it.', 'They write > 85 in place of >= 85.'],
  },
  {
    id: 'g1', level: 'G1', title: 'Story morning', time: '75 minutes', from: 'After the topics on presentations, pictures, spreadsheets, and safe and fair use.',
    why: 'Can a learner turn untidy information into something correct, clear and safe to publish?',
    brief: [
      'Volunteers run a story morning for young children at a void deck. They tell stories in four languages. The organiser, Mr Selvam, has sent you his messages in `messages.txt`, a list of pictures in `pictures.txt`, and a shopping list in `shopping.xlsx`. The plan changed more than once, and not everything in the messages is for parents.',
      { ol: ['Make **three slides** for the screen beside the lift. Parents read them while they wait, so they have about ten seconds for each slide.', 'The slides must tell parents what the event is, when and where it is, what to bring, and how to sign up.', 'Use at least one picture from the list. Use only pictures that you are allowed to use, and give credit where it is needed. You may draw a simple picture in its place if you do not have the file.', 'Leave out anything that should not be shown in public. On a separate line, write what you left out and why.', 'In the workbook, use formulas to find the cost of each item and the total. In one more cell, use a formula that shows "Within budget" or "Over budget".', 'Check your slides against the messages. Write down one thing that you corrected when you checked.'] },
    ],
    hand: ['Your three slides', 'Your workbook', 'Your note: what you left out and why, and what you corrected'],
    make(set) {
      const R = dice(set * 11 + 5);
      const [was, now] = R.pick([['Saturday 13 March', 'Saturday 20 March'], ['Sunday 14 March', 'Sunday 21 March'], ['Saturday 3 April', 'Saturday 10 April']]);
      const [t1, t2] = R.pick([['9.30 am', '10 am'], ['10 am', '10.30 am'], ['9 am', '9.30 am']]);
      const [b1, b2] = R.pick([['Block 214', 'Block 216'], ['Block 87', 'Block 89'], ['Block 541', 'Block 545']]);
      const name = R.pick(['Aisha', 'Kai Xin', 'Nathan', 'Durga']);
      const items = [['Floor mats', R.int(6, 9), R.pick([3, 4])], ['Picture cards (set)', R.int(4, 6), 2.5], ['Packets of crayons', R.int(8, 12), 1.8], ['Cartons of water', 2, R.pick([5.5, 6])]];
      const total = items.reduce((n, [, q, p]) => n + q * p, 0);
      const over = R.int(0, 1) === 1;
      const budget = Math.round(total) + (over ? -R.int(2, 6) : R.int(2, 6));
      const cells = { A1: 'Budget', B1: String(budget), A3: 'Item', B3: 'How many', C3: 'Price of one', D3: 'Cost', A9: 'Total', A10: 'Check' };
      items.forEach(([n, q, p], i) => { cells['A' + (4 + i)] = n; cells['B' + (4 + i)] = String(q); cells['C' + (4 + i)] = String(p); });
      return {
        files: {
          'messages.txt': `From Mr Selvam, Monday\nHello! Story morning is on ${was}, ${t1}, at the void deck of ${b1}. Stories in English, Mandarin, Malay and Tamil. It is free, for children aged 4 to 7. An adult must stay with each child.\n\nFrom Mr Selvam, Tuesday\nLast year ${name} cried because of the loud drum. Please tell people that ${name} from unit 05-118 is coming again, so we need a quiet corner.\n\nFrom Mr Selvam, Wednesday\nThe other void deck is being painted. We move to ${b2}. Same day, same time.\n\nFrom Mr Selvam, Thursday\nParents should bring a cushion and a water bottle. We have mats for the floor.\n\nFrom Mr Selvam, Friday\nSorry, one more change. The Tamil storyteller cannot come that week, so we do it one week later: ${now}. And we start at ${t2}, because the mats arrive late. To sign up, parents put their name on the list at the Residents' Network corner before the Wednesday of that week. If they ask, my own mobile is 9XXX 4821, but that is only for you.\n`,
          'pictures.txt': 'A. A drawing of children around an open book. Made by Lim Hui Min. Free to use if you give her name.\nB. A photograph from last year. It shows the faces of five children. Nobody has asked their parents.\nC. A picture of a famous cartoon bear, found with a search engine. No information about who made it.\nD. A drawing of an orange cushion and a stack of books. The maker says that anyone may use it for anything, without credit.\n',
          'shopping.xlsx': { cells, wide: { A: 24 } },
        },
        key: [{ table: [['Fact', 'Right', 'Out of date'], ['Day', now, was], ['Time', t2, t1], ['Place', `Void deck of ${b2}`, b1], ['Also needed', 'Ages 4 to 7, free, an adult stays, four languages, cushion and water bottle, sign up at the Residents\' Network corner before the Wednesday', '']] },
          `**Leave out:** ${name}'s name, unit number and story, and Mr Selvam's mobile number. "There is a quiet corner" is safe, and useful to other parents.`,
          '**Pictures:** A with credit to Lim Hui Min, and D without credit. B shows children without consent. C has an unknown owner, and is very probably protected by copyright.',
          `**Workbook:** the total is $${total.toFixed(2)} and the budget is $${budget}, so the check shows "${total > budget ? 'Over budget' : 'Within budget'}". Change B1 to see whether the check is a real formula.`],
      };
    },
    marks: [
      ['Correct facts', 'The old day, time or place is on the slides.', 'One of the three is out of date.', 'Day, time and place are right, but something that parents need is missing.', 'Everything that parents need is there, and right.'],
      ['Clear slides', 'Whole messages are copied.', 'The words are shorter, but hard to read from a distance.', 'Easy to read, but the day, time and place do not stand out.', 'A parent can find the day, time and place in ten seconds.'],
      ['Safe and fair', 'It shows private details or picture B.', 'No private details, but picture C, or A without credit.', 'All choices are right, without reasons.', 'All choices are right, and the note explains why.'],
      ['Workbook', 'Typed numbers, no formulas.', 'The costs are formulas, and the total is typed.', 'The costs and the total are formulas. The check is typed, or wrong when B1 changes.', 'Every result is a formula, and the check still works when B1 changes.'],
      ['Checking', 'No check.', '"I checked it", without an example.', 'One real correction is named.', 'A real correction, and how the learner found it.'],
    ],
    ask: ['Which message told you the day? How do you know that it is the latest?', 'I change the number of mats to 20. What will the workbook show, and why?', 'A parent asks who the child in the quiet corner was. What do you say?'],
    slips: ['They stop at the Wednesday message, and miss the last change.', 'They write "Over budget" by hand.', 'They think that a picture is free to use because a search engine shows it.'],
  },
  {
    id: 'g2', level: 'G2', title: 'The guzheng cupboard', time: '90 minutes, in one or two lessons', from: 'After the topics on microcontrollers, spreadsheets and video. Learners use MakeCode with a micro:bit, or its simulator.',
    why: 'Can a learner choose a threshold from data, build a working prototype, test it, and explain it to somebody who has never seen it?',
    brief: [
      'A school music room keeps its guzheng in a cupboard, because changes from dry to damp air can crack the wood. People forget to shut the door. Build an alarm with a micro:bit that sits inside the cupboard. When the door is open, light comes in.',
      'The file `light.csv` holds light levels that a micro:bit measured in the cupboard, on days with bright and dull weather. The file `needs.txt` says how long the door may stay open.',
      { ol: ['Use a spreadsheet to choose a **threshold**: the light level that separates "open" from "shut". Write down the number, and how the data led you to it.', 'Build the program in MakeCode. It must count how long the door has been open, warn when it has been open for too long, stop as soon as the door is shut, and be ready for the next time.', 'The warning must also work for a person who cannot hear it.', 'Fill in `tests.csv`. Write what you expect before you run each test. Include the threshold itself, the exact time limit, and a door that opens twice for a short time.', 'Record a video of **20 to 30 seconds** that shows the music teacher how to use the alarm. Show the screen or the board, not faces.', 'Write three sentences: how the alarm could fail in this cupboard, who would notice, and what you would change first.'] },
    ],
    hand: ['Your spreadsheet, with the threshold', 'Your MakeCode project (the .hex file or a link)', 'Your completed tests.csv', 'Your video and your three sentences'],
    make(set) {
      const R = dice(set * 13 + 1);
      const top = R.int(14, 24);
      const low = top + R.int(18, 30);
      const secs = R.pick([15, 20, 25, 30]);
      const shut = [top, ...Array.from({ length: 11 }, () => R.int(0, top - 2))];
      const open = [low, ...Array.from({ length: 11 }, () => R.int(low + 4, 210))];
      const rows = R.mix([...shut.map((v) => ['shut', v]), ...open.map((v) => ['open', v])]);
      return {
        files: {
          'light.csv': csv([['door', 'light'], ...rows]),
          'needs.txt': `The door may stay open for ${secs} seconds, so that somebody can take an instrument out.\nAfter that, the alarm must warn until the door is shut.\nThe alarm runs on two AAA batteries.\nThe music teacher, Mr Rozario, does not program.\n`,
          'tests.csv': csv([['what_i_do', 'light', 'seconds', 'what_i_expect', 'what_happened', 'passed'], ...Array.from({ length: 6 }, () => ['', '', '', '', '', ''])]),
        },
        key: [{ table: [['From the data', 'Value'], ['Brightest reading with the door shut', String(top)], ['Darkest reading with the door open', String(low)], ['A threshold that separates them', `"${top + 1} or more" up to "${low} or more". About ${Math.round((top + low) / 2)}, in the middle, is the safest choice.`], ['Time limit', `${secs} seconds`]] },
          `**The timer must start again** each time the door opens. Test it: open for ${secs - 5} seconds, shut, then open for ${secs - 5} seconds again. There must be no warning.`,
          'An average of all the readings is not a good reason for a threshold. It moves with the weather on the days that were measured, and has nothing to do with the gap between the groups.',
          'Failures to accept: the music room is dark in the evening, somebody covers the sensor, the batteries run out, or the door is only partly open.'],
      };
    },
    marks: [
      ['Threshold', 'A guess.', 'It separates most of the data, but not all.', 'It separates all the data.', 'It separates all the data, and MIN and MAX (or a sorted list) show why, with room on both sides.'],
      ['Program', 'It does not react to light.', 'It warns at once, without counting the time.', 'It counts the time and stops when the door is shut, but the next opening goes wrong.', 'It works each time, and warns by sight as well as by sound.'],
      ['Tests', 'No table.', 'Tests of the ordinary cases only.', 'The threshold or the time limit is tested at its exact value.', 'Both are, and so are two short openings. A failed test led to a change, or every result is explained.'],
      ['Video', 'None, or faces are shown without need.', 'It shows the alarm, but not what to do.', 'A teacher could use the alarm after seeing it.', 'So could a teacher who sees it once: one step at a time, readable text, 20 to 30 seconds.'],
      ['Failure', 'Nothing.', 'A failure that would fit any device.', 'A failure that fits this cupboard.', 'That failure, who would notice it, and a change that would help.'],
    ],
    ask: ['Point to the block that starts the time again. What happens without it?', 'It is evening, and the music room is dark. What does your alarm do?', 'Show me a test that failed. What did you change?'],
    slips: ['They use one long pause, so the alarm cannot notice that the door was shut in the meantime.', 'They take the average of all readings as the threshold.', 'The time is never set back to 0, so two short openings set off the alarm.'],
  },
  {
    id: 'g3', level: 'G3', title: 'Three claims about umbrellas', time: '90 minutes', from: 'After files, lists, dictionaries and validation in Python.',
    why: 'Can a learner write a program for untidy data without a starter, check that it is right, and correct a claim fairly?',
    brief: [
      'A school keeps umbrellas in stands at three places. Anyone may borrow one and put it back in any stand. The student council has made a poster with three claims. Before it is printed, you check the claims.',
      { ul: ['"Nine out of ten umbrellas come back!"', '"Most umbrellas are borrowed on rainy days."', '"The canteen stand lends the most umbrellas."'] },
      'The file `loans.csv` holds every loan of one term. A dash in `returned_to` means that the umbrella never came back. The data was typed by hand, and some rows are wrong.',
      { ol: ['Look at the file. Write down what is wrong with it, and what you will do with each kind of wrong row. Give a reason.', 'Write a Python program that reads the file and prints the results you need for the three claims. Do not type results into the program. It should still work with next term\'s file.', 'Also find the average number of days for the umbrellas that came back.', 'Check one result in a different way, such as with a spreadsheet or by hand on a small file. Write down what you did.', 'For each claim, write **true**, **false** or **cannot say**, with the number. Rewrite any false claim so that it is true and still fits on a poster.', 'Write two sentences: something that the council might want to conclude, but that this data does not show.'] },
    ],
    hand: ['Your program (.py)', 'Your notes on the wrong rows', 'Your check', 'Your three results, the new wording and your two sentences'],
    make(set) {
      for (let turn = 0; ; turn++) {
        const R = dice(set * 17 + 9 + turn * 1009);
        const back = R.int(74, 95);
        const wet = R.int(42, 78);
        const stands = R.mix(['Canteen', 'Hall', 'Gate']);
        const loans = [];
        for (let i = 0; i < 60; i++) loans.push([1001 + i, R.int(1, 100) <= wet ? 'Rain' : 'Dry', stands[R.pick([0, 0, 0, 1, 1, 2])], R.int(1, 100) <= back ? R.pick(stands) : '-', 0]);
        for (const l of loans) l[4] = l[3] === '-' ? '-' : R.int(0, 6);
        const home = loans.filter((l) => l[3] !== '-');
        const odd = home[R.int(5, home.length - 5)];
        odd[4] = -R.int(1, 3);
        const twice = R.mix(loans.filter((l) => l !== odd)).slice(0, 3);
        const rows = [];
        for (const l of loans) { rows.push(l); if (twice.includes(l)) rows.push(l); }
        const n = loans.length;
        const came = home.length;
        const rain = loans.filter((l) => l[1] === 'Rain').length;
        const by = Object.fromEntries(['Canteen', 'Hall', 'Gate'].map((s) => [s, loans.filter((l) => l[2] === s).length]));
        const sorted = Object.values(by).sort((a, b) => b - a);
        // Leave out sets where a claim is too close to call.
        if (sorted[0] - sorted[1] < 4 || Math.abs(came / n - 0.9) < 0.02 || Math.abs(rain / n - 0.5) < 0.05) continue;
        const good = home.filter((l) => l !== odd);
        const days = good.reduce((t, l) => t + l[4], 0);
        const most = Object.keys(by).find((s) => by[s] === sorted[0]);
        const say = (ok) => (ok ? '**True**' : '**False**');
        return {
          files: { 'loans.csv': csv([['loan', 'weather', 'taken_from', 'returned_to', 'days'], ...rows]) },
          key: [`**Wrong rows:** loans ${twice.map((l) => l[0]).sort().join(', ')} are typed twice, and loan ${odd[0]} has ${odd[4]} days. The file has ${rows.length} rows, for ${n} different loans.`,
            { table: [['Claim', 'Result', 'Number'], ['Nine out of ten come back', say(came / n >= 0.9), `${came} of ${n}, ${pc(came, n)}`], ['Most are borrowed on rainy days', say(rain / n > 0.5), `${rain} of ${n}, ${pc(rain, n)}`], ['The canteen lends the most', say(most === 'Canteen'), Object.entries(by).map(([s, c]) => `${s} ${c}`).join(', ')]] },
            `**Average time:** ${(days / good.length).toFixed(2)} days (${days} ÷ ${good.length}), without loan ${odd[0]}. With that loan, it is ${((days + odd[4]) / came).toFixed(2)}. Accept another way to treat the wrong rows, if the learner says what they did and applies it everywhere. It changes the numbers a little.`,
            'A dash means that an umbrella had not come back when the file was made. "It was stolen" does not follow. Nor does the number of loans show how many different people borrowed one.'],
        };
      }
    },
    marks: [
      ['Wrong data', 'Not noticed.', 'One kind is noticed.', 'Both kinds are noticed and treated.', 'Both are treated with a reason, and the program does it, not the learner by hand.'],
      ['Program', 'It does not run, or it prints typed results.', 'It reads the file, and one result is right.', 'All results are right for this file.', 'All are right, and it works with a new file. It is easy to read, with functions and clear names.'],
      ['Check', 'No check.', 'The program was run twice, or read again.', 'One result was found in a different way.', 'It was, and the learner explains a difference, or tests a small file with a known answer.'],
      ['Claims', 'Claims are judged without numbers.', 'One is judged correctly, with a number.', 'All three are judged correctly.', 'All three, and the new wording is true, short and fair to the council.'],
      ['Limits', 'Nothing.', 'A limit that would fit any data.', 'Something that this file cannot show.', 'That, and what data would show it.'],
    ],
    ask: ['What does your program do with a line that has only four values?', 'Show me where a repeated loan is left out. What would the results be without that?', 'The council says, "The loans show that students forget umbrellas when it stops raining." What do you answer?'],
    slips: ['They count rows, not loans.', 'They treat a dash as 0 days, and the average drops.', 'They say "false" and give no new wording, which leaves the council with nothing to print.'],
  },
  {
    id: 'h2', level: 'H2', title: 'Water on the roof', time: '2 hours, or two lessons', from: 'After databases, Python with files, and the topic on machine learning.',
    why: 'Can a learner design a small database, evaluate a model beyond its accuracy, and turn the result into a decision that people can live with?',
    brief: [
      'Mosquitoes that carry dengue breed in still water. A town council flies a drone over its blocks. A model gives each photograph a score from 0 to 1: how likely it is that the photograph shows still water. Officers then climb up and look. For a trial, they visited **every** place, so we know the truth.',
      'The file `photos.csv` holds the trial. `water_found` is 1 if the officer found water. In normal weeks, the officers can visit no more than the number of places given in `limits.txt`.',
      { ol: ['Design a database for this data in third normal form. Write the `CREATE TABLE` statements with keys, and say which dependency made you split the file.', 'Write a Python program that loads the file into SQLite. Values must go into the queries as parameters.', 'Write **one SQL query** that gives, for each kind of surface, the number of places with water and how many of them had a score of 0.5 or more.', 'Write a function that takes a threshold and returns the precision and the recall. It must deal with a threshold that no photograph reaches. Report the results for 0.3, 0.5 and 0.7.', 'Recommend a threshold to the town council in at most 150 words, for a reader who does not know the words precision and recall. Use the limit on visits, and say who carries the risk when the model is wrong.', 'Test your function with a small example that you worked out by hand.'] },
    ],
    hand: ['Your SQL and your Python program', 'Your query and its result', 'Your table for the three thresholds', 'Your recommendation, and your test'],
    make(set) {
      for (let turn = 0; ; turn++) {
        const R = dice(set * 19 + 2 + turn * 1013);
        const blocks = R.mix([101, 104, 107, 112, 115, 118, 120, 123]).slice(0, 6).sort((a, b) => a - b).map((b) => [b, R.pick(['North', 'South']), R.pick([1986, 1994, 2003, 2011])]);
        const list = [];
        for (let i = 0; i < 60; i++) {
          const roof = i % 2 === 0;
          const wet = R.int(1, 100) <= 32;
          const score = wet ? (roof ? R.int(48, 97) : R.int(18, 78)) : R.int(3, R.pick([40, 40, 66, 76]));
          list.push([i + 1, ...R.pick(blocks), roof ? 'roof' : 'drain', (score / 100).toFixed(2), wet ? 1 : 0]);
        }
        const at = (t, only) => {
          const l = list.filter((r) => !only || r[4] === only);
          const hit = l.filter((r) => +r[5] >= t);
          return { tp: hit.filter((r) => r[6]).length, all: hit.length, wet: l.filter((r) => r[6]).length };
        };
        const T = [0.3, 0.5, 0.7].map((t) => [t, at(t)]);
        const [roof, drain] = ['roof', 'drain'].map((s) => at(0.5, s));
        const cap = Math.floor((T[0][1].all + T[1][1].all) / 2);
        if (blocks.every((b) => b[1] === blocks[0][1]) || roof.wet < 7 || drain.wet < 7 || roof.tp / roof.wet - drain.tp / drain.wet < 0.3 || T[0][1].all - T[1][1].all < 6 || T[2][1].tp < 2 || T[2][1].tp === T[1][1].tp) continue;
        return {
          files: { 'photos.csv': csv([['photo', 'block', 'zone', 'built', 'surface', 'score', 'water_found'], ...list]), 'limits.txt': `The officers can visit at most ${cap} places in one round. One round covers as many photographs as the trial did.\nA missed place can stay wet until the next round, two weeks later.\n` },
          key: ['**Design:** zone and built depend on block, not on photo. So there are two tables: Block (block, zone, built), with the key block, and Photo (photo, block, surface, score, water_found), with the key photo, where block is a foreign key.',
            { table: [['Threshold', 'Visits', 'Water found', 'Precision', 'Recall'], ...T.map(([t, x]) => [String(t), String(x.all), String(x.tp), `${x.tp} of ${x.all}, ${pc(x.tp, x.all)}`, `${x.tp} of ${x.wet}, ${pc(x.tp, x.wet)}`])] },
            { table: [['Surface, at 0.5', 'Places with water', 'Score 0.5 or more', 'Recall'], ['drain', String(drain.wet), String(drain.tp), pc(drain.tp, drain.wet)], ['roof', String(roof.wet), String(roof.tp), pc(roof.tp, roof.wet)]] },
            `**Decision:** ${T[0][1].all} visits at 0.3 are more than the limit of ${cap}. At 0.5 there are ${T[1][1].all}. So 0.5 fits, and finds more water than 0.7. The overall recall hides that the model misses more water in drains. A strong answer says so, and proposes something: a lower threshold for drains, or some routine visits there. A learner may also find a threshold between 0.3 and 0.5 that fits the limit.`,
            'The trial tells us the truth about every place. In normal weeks, officers visit only what the model flags. The council will then never learn what the model misses, unless officers also visit some places that it did not flag.'],
        };
      }
    },
    marks: [
      ['Design', 'One table, as in the file.', 'Two tables, but a key is missing or the wrong dependency is named.', 'Right tables and keys.', 'Right tables and keys, and the dependency is stated exactly.'],
      ['Program and query', 'The data does not load.', 'It loads, but values are joined into the SQL text, or the query is wrong.', 'Parameters are used, and the query is right.', 'Also, the query uses GROUP BY and one pass, and the program can be run twice without doubling the data.'],
      ['Evaluation', 'Only accuracy, or wrong counts.', 'Precision or recall is right.', 'Both are right for all three thresholds.', 'Also, the function handles a threshold with no visits, and says why the result has no meaning there.'],
      ['Decision', 'A threshold without a reason.', 'A reason that uses the numbers, but not the limit.', 'The limit and the cost of a miss are both used, in plain words.', 'Also, it sees that drains do worse, and says what to do about it.'],
      ['Testing', 'None.', 'The program was run on the full file only.', 'A small example with a result worked out by hand.', 'Also a boundary: a score equal to the threshold, or no places with water.'],
    ],
    ask: ['The model has high accuracy if it always says "no water". Why is that no use here?', 'In your function, what happens if the score is exactly 0.5?', 'After six months, how would the council know that the model had become worse?'],
    slips: ['They mix up the two fractions: precision divides by the visits, and recall by the places with water.', 'They put WHERE score >= 0.5 in the query, and lose the places that the model missed.', 'They recommend 0.3 because its recall is best, and forget the limit on visits.'],
  },
];

// What each task looks like on the page. lead: one line for the overview. peek: [file, what it holds].
const LOOK = {
  g0: { color: '#0b7a75', lead: 'Will it rain on the washing? Compare two rules, then choose one for each person.', alt: 'Kaya holds a small sensor at a kitchen window while Mdm Salmah brings in washing on bamboo poles, with dark rain clouds behind', peek: { 'readings.csv': '16 readings from one window' }, fig: 'Each dot is one reading. Blue means that it rained soon after.' },
  g1: { color: '#a8482a', lead: 'Four languages, one void deck, and plans that keep changing. Tell parents what they need to know.', alt: 'A volunteer reads to young children on cushions at a void deck, while Kaya sets up a blank screen beside the lift', peek: { 'messages.txt': 'Five messages from Mr Selvam', 'pictures.txt': 'Four pictures, and who made them', 'shopping.xlsx': 'A shopping list with a budget' }, fig: 'Three slides, with ten seconds for each.' },
  g2: { color: '#3f7434', lead: 'An open door can crack the wood. Build an alarm that knows when somebody forgot to shut it.', alt: 'Kaya fixes a small circuit board inside a wooden cupboard that holds two guzhengs, as light falls through the open door', peek: { 'light.csv': '24 light levels, with the door open or shut', 'needs.txt': 'What the music teacher needs', 'tests.csv': 'An empty table for your tests' }, fig: 'Light in the cupboard. Yellow means that the door was open.' },
  g3: { color: '#96601a', lead: '"Nine out of ten umbrellas come back!" Is the poster right? Find out before it is printed.', alt: 'Kaya checks a stand of bright umbrellas at a school canteen while it rains outside', peek: { 'loans.csv': 'Every loan of one term, typed by hand' }, fig: 'Each square is one loan. Hollow means that the umbrella had not come back.' },
  h2: { color: '#35579e', lead: 'A drone looks for still water where mosquitoes breed. Decide where the officers should climb.', alt: 'Kaya, now 17, stands on a rooftop with a town council officer and looks at a tablet, while a small drone flies above the flats', peek: { 'photos.csv': '60 photographs, each with a score from the model', 'limits.txt': 'How many places the officers can visit' }, fig: 'Each dot is one photograph, placed by its score. Blue means that there was water.' },
};
const rowsOf = (text) => text.trim().split('\n').slice(1).map((l) => l.split(','));
// Small drawings of the data. With key, they also show the answer, for the marking guide.
const DRAW = {
  g0(files, key) {
    const x = (d) => 40 + (d - 55) * 9.6;
    const y = (l) => 200 - l * 1.85;
    return svg(480, 240, (key ? `<rect x="${x(85)}" y="12" width="${470 - x(85)}" height="188" fill="#ffc02e" opacity=".22"/><rect x="${x(85)}" y="${y(40)}" width="${470 - x(85)}" height="${200 - y(40)}" fill="#ffc02e" opacity=".5"/>` : '')
      + `<path d="M40 12V200H470" class="ax"/><text x="255" y="230" text-anchor="middle">damp</text><text x="18" y="106" text-anchor="middle" transform="rotate(-90 18 106)">light</text>`
      + rowsOf(files['readings.csv']).map(([, d, l, r]) => `<circle cx="${x(d)}" cy="${y(l)}" r="8" class="${r === 'yes' ? 'on' : 'off'}"/>`).join('')
      + (key ? `<text x="470" y="6" text-anchor="end" class="b">Rule A warns</text><text x="470" y="220" text-anchor="end" class="b">Both rules warn</text>` : ''), key ? -10 : 0);
  },
  g1: () => svg(480, 170, [0, 1, 2].map((i) => `<g transform="translate(${6 + i * 160} 8)"><rect width="148" height="96" rx="8" class="sl"/>${[`<circle cx="38" cy="50" r="22" fill="#ffc02e"/><path d="M72 36h58M72 54h42" class="ln"/>`, `<rect x="16" y="22" width="40" height="42" rx="5" fill="#d9481c"/><path d="M16 34h40" stroke="#fff" stroke-width="3"/><path d="M72 32h58M72 50h34M16 80h114" class="ln"/>`, `<path d="M18 30h10M18 52h10M18 74h10" stroke="#2fbf71" stroke-width="8" stroke-linecap="round"/><path d="M46 30h84M46 52h60M46 74h72" class="ln"/>`][i]}<rect y="116" width="148" height="8" rx="4" class="tr"/><rect y="116" width="${148 * [1, 0.6, 0.15][i]}" height="8" rx="4" fill="#2f80d0"/><text x="0" y="150">10 seconds</text></g>`).join('')),
  g2(files, key) {
    const list = rowsOf(files['light.csv']).map(([d, v]) => [d, +v]);
    if (key) list.sort((a, b) => a[1] - b[1]);
    const h1 = (v) => Math.max(3, v * 0.78);
    const [top, low] = [Math.max(...list.filter((r) => r[0] === 'shut').map((r) => r[1])), Math.min(...list.filter((r) => r[0] === 'open').map((r) => r[1]))];
    return svg(480, 200, (key ? `<rect x="6" y="${180 - h1(low)}" width="468" height="${h1(low) - h1(top)}" fill="#2fbf71" opacity=".35"/><text x="12" y="${174 - h1(low)}" class="b">The threshold goes in here</text>` : '')
      + list.map(([d, v], i) => `<rect x="${8 + i * 19.4}" y="${180 - h1(v)}" width="14" height="${h1(v)}" rx="3" fill="${d === 'open' ? '#ffc02e' : '#2f80d0'}"/>`).join('') + '<path d="M4 181H476" class="ax"/>');
  },
  g3(files) {
    const list = [...new Map(rowsOf(files['loans.csv']).map((r) => [r[0], r])).values()];
    return svg(480, 200, list.map((r, i) => `<rect x="${7 + (i % 12) * 39.5}" y="${8 + Math.floor(i / 12) * 38}" width="31" height="30" rx="7" class="${r[3] === '-' ? 'gone' : 'back'}"/>`).join(''));
  },
  h2(files, key) {
    const list = rowsOf(files['photos.csv']);
    const seen = {};
    const x = (s) => 20 + s * 445;
    const dot = (r) => { const k = r[4] + Math.round(r[5] * 25); seen[k] = (seen[k] || 0) + 1; return `<circle cx="${x(r[5])}" cy="${(r[4] === 'roof' ? 92 : 192) - (seen[k] - 1) * 15}" r="5.8" class="${r[6] === '1' ? 'on' : 'off'}"/>`; };
    return svg(480, 232, `<path d="M14 101H472M14 201H472" class="ax"/><text x="14" y="18" class="b">Roofs</text><text x="14" y="124" class="b">Drains</text>` + list.map(dot).join('')
      + (key ? [0.3, 0.5, 0.7].map((t) => `<path d="M${x(t)} 26V206" stroke="#d9481c" stroke-width="2.5" stroke-dasharray="6 5"/><text x="${x(t)}" y="225" text-anchor="middle">${t}</text>`).join('') : '<text x="20" y="225">0</text><text x="465" y="225" text-anchor="end">1</text>'));
  },
};
function svg(w, hgt, inside, top = 0) { return `<svg viewBox="0 ${top} ${w} ${hgt - top}" aria-hidden="true">${inside}</svg>`; }

if (typeof document !== 'undefined') {
  const main = document.getElementById('main');
  const wrap = (cls, ...kids) => h('section', { class: 'band ' + cls }, h('div', { class: 'wrap' }, ...kids));
  const grid = ([heads, ...rows]) => h('div', { class: 'scroll' }, h('table', { class: 'stack ref' }, h('thead', {}, h('tr', {}, ...heads.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((c, i) => h('td', { 'data-l': heads[i] }, h('span', { html: rich(c) }))))))));
  const part = (b) => (typeof b === 'string' ? para(b) : b.table ? grid(b.table) : h(b.ul ? 'ul' : 'ol', { class: 'pts-list' }, ...(b.ul || b.ol).map((x) => h('li', { html: rich(x) }))));
  const plain = (t) => t.replace(/\*\*|`/g, '');
  const cap = (t) => t[0].toUpperCase() + t.slice(1);
  const RULES = [['Work alone', 'You may use your own notes, the lessons on this site, and the help pages of your software.'], ['No AI, no classmates', 'Do not use an AI assistant, and do not ask a classmate. This is about what you can do.'], ['Stuck? Write it down', 'Write down what you tried. That is worth more than a blank page.']];
  const sheetText = (t) => [`${t.title.toUpperCase()}`, `Time: ${t.time}`, '', ...t.brief.flatMap((b) => (typeof b === 'string' ? [plain(b), ''] : b.table ? [...b.table.slice(1).map((r) => plain(r.join(': '))), ''] : [...(b.ul || b.ol).map((x, i) => (b.ol ? `${i + 1}. ` : '- ') + plain(x)), ''])), 'HAND IN', ...t.hand.map((x) => '- ' + x), '', 'Work alone. You may use your own notes, the lessons on the site and the help pages of your software. Do not use an AI assistant or ask a classmate.', 'If you are stuck, write down what you tried. That is worth more than a blank page.', ''].join('\n');
  const pack = async (t, set) => {
    const files = { 'task.txt': sheetText(t) };
    for (const [n, x] of Object.entries(t.make(set).files)) files[n] = typeof x === 'string' ? x : new Uint8Array(await FILES.workbook(x.cells, x.wide).arrayBuffer());
    FILES.save(`${t.title.toLowerCase().replace(/\W+/g, '-')}.zip`, FILES.zip(files));
  };
  const picture = (name, alt, first) => h('img', { src: `../img/${name}.jpg`, srcset: `../img/${name}-s.jpg 640w, ../img/${name}.jpg 1280w`, sizes: '(max-width:760px) 100vw, 50vw', alt, width: 1280, height: 853, loading: first ? 'eager' : 'lazy' });
  const badge = (t) => h('span', { class: 't-level', style: `background:${LOOK[t.id].color}` }, t.level);
  const drawing = (t, set, key, words = LOOK[t.id].fig) => h('figure', { class: 't-fig' }, h('div', { html: DRAW[t.id](t.make(set).files, key) }), words ? h('figcaption', {}, words) : '');
  const steps = (list) => h('ol', { class: 't-path' }, ...list.map(([a, b]) => h('li', {}, h('b', {}, a), h('span', { html: rich(b) }))));

  const home = () => {
    let set = 1;
    const g3 = TASKS.find((t) => t.id === 'g3');
    const shown = h('div', {});
    const label = h('b', { class: 't-big', role: 'status' });
    const redraw = () => {
      label.textContent = `Set ${set}`;
      shown.replaceChildren(drawing(g3, set));
    };
    redraw();
    return [
      h('section', { class: 't-hero' }, h('div', {}, h('h1', {}, 'What can you do on your own?'), para('Five tasks, one for each level. Each comes with real files, somebody who needs an answer, and no hints.'),
        h('p', { class: 'row' }, ...TASKS.map((t) => h('a', { class: 'chip', href: '#' + t.id }, t.level)))), picture('t-hero', 'Kaya works alone at a library table in the late afternoon, with a laptop, a notebook and blank cards', true)),
      wrap('t-rows', ...TASKS.map((t) => h('article', {}, picture('t-' + t.id, LOOK[t.id].alt), h('div', {}, badge(t), h('h2', {}, t.title), para(LOOK[t.id].lead), h('div', { class: 't-proof' }, drawing(t, 0)), h('p', { class: 'row' }, h('a', { class: 'go', href: '#' + t.id }, 'Open the task'), h('a', { class: 'chip', href: `#${t.id}-guide` }, 'Marking guide'), h('span', { class: 't-time' }, cap(t.time))))))),
      h('section', { class: 'band t-deep', id: 'teachers' }, h('div', { class: 'wrap' }, h('h2', {}, 'How to run a task with a class'), para('Give it after the topics that it needs. The marking guide names them.'),
        steps([['Choose a set', 'Type any number from 1 to 999 in the marking guide. The files and the answers change with it.'], ['Give out the files', 'Learners work alone, with their own notes and the lessons. They do not use an AI assistant.'], ['Write down the help', 'If somebody is stuck, give one prompt and note it. "Correct, with two prompts" tells you more than a lower mark.'], ['Ask one question', 'Each guide has three. Two minutes are enough to hear whether the work is theirs.']]))),
      wrap('t-soft', h('div', { class: 't-two' }, h('div', {}, h('h2', {}, 'Same task, different numbers'), para('Anyone can open a marking guide. So give your class a set number that only you know. The files do not say which set they are.'), para('These are the umbrella loans of the G3 task. Change the set, and watch the loans change.'),
        label, h('p', { class: 'row' }, btn('Try another set', () => { set = 1 + Math.floor(Math.random() * 999); redraw(); }, 'go'))), shown),
        para('The tasks and the marking guides were written for this site. They are not from an exam board, and no class has tried them yet. Please try a task yourself before you give it to a class.', 'small')),
    ];
  };

  // The first lines of a file, as a learner would see them.
  const peek = (name, x) => {
    if (typeof x !== 'string') {
      const c = x.cells;
      return h('table', {}, h('tbody', {}, ...[3, 4, 5, 6, 7].map((r) => h('tr', {}, ...['A', 'B', 'C', 'D'].map((l) => h(r === 3 ? 'th' : 'td', {}, c[l + r] || '\u00a0'))))));
    }
    const lines = x.trim().split('\n');
    if (!name.endsWith('.csv')) return h('p', {}, lines.slice(0, 2).join(' '));
    return h('table', {}, h('tbody', {}, ...lines.slice(0, 5).map((l, i) => h('tr', {}, ...l.split(',').map((c) => h(i ? 'td' : 'th', {}, c.replace(/_/g, ' ') || '\u00a0'))))));
  };
  const after = (t) => TASKS[(TASKS.indexOf(t) + 1) % TASKS.length];
  const learner = (t) => {
    const at = t.brief.findIndex((b) => b.ol);
    const files = t.make(0).files;
    return [
      h('section', { class: 't-hero' }, h('div', {}, h('p', { class: 't-top' }, h('a', { href: '#' }, 'All tasks'), badge(t)), h('h1', {}, t.title), para(LOOK[t.id].lead),
        h('p', { class: 'row' }, btn('Download the practice files (.zip)', () => pack(t, 0), 'go'), h('b', {}, cap(t.time)))), picture('t-' + t.id, LOOK[t.id].alt, true)),
      wrap('', h('div', { class: 't-two t-high' }, h('div', { class: 't-brief' }, h('h2', {}, 'The problem'), ...t.brief.slice(0, at).map(part)),
        h('div', {}, h('h2', {}, 'Your files'), h('ul', { class: 't-files' }, ...Object.entries(LOOK[t.id].peek).map(([n, words]) => h('li', {}, h('b', {}, n), h('span', {}, words), h('div', { class: 't-peek' }, peek(n, files[n]))))), para('If your teacher gave you files, use those. Their numbers are different.', 'small')))),
      wrap('t-soft', h('h2', {}, 'What to do'), h('ol', { class: 't-steps' }, ...t.brief[at].ol.map((x) => h('li', { html: `<p>${rich(x)}</p>` }))), ...t.brief.slice(at + 1).map(part)),
      wrap('', h('h2', {}, 'What to hand in'), para('Tick each one when it is ready. The ticks are not saved.', 'noprint'), h('div', { class: 't-hand' }, ...t.hand.map((x) => h('label', {}, h('input', { type: 'checkbox' }), h('span', {}, x))))),
      h('section', { class: 'band t-deep' }, h('div', { class: 'wrap' }, h('h2', {}, 'Three rules'), h('ul', { class: 't-rules' }, ...RULES.map(([a, b]) => h('li', {}, h('h3', {}, a), para(b)))))),
      h('section', { class: 'band noprint' }, h('div', { class: 'wrap row' }, btn('Print this task', () => window.print(), 'chip'), h('a', { class: 'chip', href: '#' + after(t).id }, `Next: ${after(t).level}, ${after(t).title}`), h('a', { class: 'quiet', href: `#${t.id}-guide` }, 'For teachers: marking guide'))),
    ];
  };

  const guide = (t) => {
    let set = 0;
    const key = h('div', { class: 't-key' });
    const pick = h('input', { id: 'set', type: 'number', min: '1', max: '999', step: '1', inputmode: 'numeric', placeholder: '1 to 999' });
    const note = h('p', { role: 'status' });
    const show = () => {
      key.replaceChildren(h('div', {}, ...t.make(set).key.map(part)), ...(t.id === 'g1' ? [] : [drawing(t, set, true, t.id === 'g3' ? 'Each square is one loan. Hollow means that the umbrella had not come back.' : t.id === 'g2' ? 'The readings in order of size. Yellow is open, and blue is shut.' : t.id === 'g0' ? 'Blue means that it rained soon after. The yellow parts show where each rule warns.' : 'Blue means that there was water. A dot to the right of a line, or on it, is a visit at that threshold.')]));
      note.textContent = set ? `These are the answers for set ${set}. Keep this number, so that you can come back to them.` : 'These are the answers for the practice files, which every learner can see. Type a set number for your class.';
    };
    pick.addEventListener('input', () => { const n = Math.trunc(+pick.value); set = n >= 1 && n <= 999 ? n : 0; show(); });
    show();
    const got = t.marks.map(() => null);
    const sum = h('p', { class: 't-sum', role: 'status' });
    const count = () => { const n = got.filter((x) => x !== null).length; sum.replaceChildren(h('b', {}, `${got.reduce((a, x) => a + (x || 0), 0)} of 15`), h('span', {}, n === got.length ? 'All five lines are marked.' : `${n} of 5 lines marked`)); };
    const lines = t.marks.map(([name, ...levels], i) => {
      const cells = levels.map((words, k) => h('button', { type: 'button', 'aria-pressed': 'false', class: 'm' + k, onclick: () => { got[i] = got[i] === k ? null : k; cells.forEach((c, j) => c.setAttribute('aria-pressed', got[i] === j)); count(); } }, h('b', {}, String(k)), h('span', {}, words)));
      return h('div', { class: 't-line', role: 'group', 'aria-label': name }, h('h3', {}, name), ...cells);
    });
    count();
    const clear = btn('Clear for the next learner', () => { got.fill(null); lines.forEach((l) => l.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', 'false'))); count(); }, 'chip');
    return [
      h('section', { class: 'band t-deep t-guide' }, h('div', { class: 'wrap t-two' }, h('div', {}, h('p', { class: 't-top' }, h('a', { href: '#' }, 'All tasks'), badge(t)), h('h1', {}, `Marking guide: ${t.title}`), para(t.why), para(`**When.** ${t.from} Allow ${t.time}.`), h('p', {}, h('a', { href: '#' + t.id }, 'See the task as learners see it'))),
        h('div', { class: 't-set' }, h('h2', {}, 'Choose a set'), h('p', { class: 'row' }, h('label', { for: 'set' }, 'Set number'), pick), note, btn('Download the files for this set (.zip)', () => pack(t, set), 'go')))),
      wrap('', h('h2', {}, 'The answers for this set'), key),
      wrap('t-soft', h('h2', {}, 'Marks'), para('Five lines, 0 to 3 marks for each. Read from the right, and stop at the first description that fits. Choose it to add up the marks.'), h('div', { class: 't-marks' }, ...lines), h('div', { class: 't-total noprint' }, sum, clear)),
      wrap('', h('div', { class: 't-two t-high' }, h('div', {}, h('h2', {}, 'Ask the learner'), h('ol', { class: 't-steps one' }, ...t.ask.map((x) => h('li', { html: `<p>${rich(x)}</p>` })))), h('div', {}, h('h2', {}, 'Slips to look for'), h('ul', { class: 't-slips' }, ...t.slips.map((x) => h('li', { html: rich(x) })))))),
      wrap('t-soft', h('h2', {}, 'Write down the help you gave'), para('Print this page to use the table. Keep names and marks in your own school system. This page does not store anything.'), h('div', { class: 't-log' }, grid([['Learner', 'Prompts given (what you said)', 'Marks out of 15', 'Next step'], ...Array.from({ length: 4 }, () => ['\u00a0', '\u00a0', '\u00a0', '\u00a0'])])), h('p', { class: 'row noprint' }, btn('Print', () => window.print(), 'chip'), h('a', { class: 'chip', href: `#${after(t).id}-guide` }, `Next guide: ${after(t).level}, ${after(t).title}`))),
    ];
  };
  const route = () => {
    const id = location.hash.slice(1);
    const t = TASKS.find((x) => x.id === id.replace('-guide', ''));
    main.replaceChildren(...(!t ? home() : id.endsWith('-guide') ? guide(t) : learner(t)));
    document.title = (t ? (id.endsWith('-guide') ? 'Marking guide: ' : '') + t.title + ' | ' : '') + 'Independent tasks | Better Computing';
    document.querySelectorAll('.top nav a').forEach((a) => (a.getAttribute('href') === '#' + (t ? '-' : id) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    const spot = id === 'teachers' && document.getElementById(id);
    if (spot) spot.scrollIntoView({ behavior: 'instant' }); else scrollTo({ top: 0, behavior: 'instant' });
    if (route.ran) main.focus({ preventScroll: true });
    route.ran = true;
  };
  addEventListener('hashchange', route);
  route();
}
