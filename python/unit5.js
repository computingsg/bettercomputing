// Unit 5: Repeat. Six laps of the 2.4 km run.
Object.assign(ZERO.written, {
  16: {
    title: 'Ask again until it makes sense',
    know: '`answer == "yes"` tests if two things are the same. `!=` tests if they are **not** the same. An `if` line runs the lines below it once, or not at all.',
    after: 'repeat some lines for as long as a test is `True`',
    problem: {
      h: 'Go! But she is not ready',
      p: ['It is the day of the 2.4 km run. A board at the start asks if the runners are ready.', 'Mei Ling has an untied shoelace, so she types `no`. The board says `Go!` anyway.'],
      code: 'answer = input("Ready? ")\nprint("Go!")', said: ['no'],
      sign: 'Ready? no\nGo!',
      then: 'An `if` could ask her one more time, but she may need longer. The program should ask **again and again**, until she types `yes`.',
    },
    walk: {
      p: 'Mei Ling needs two more moments. Press the button to run one line at a time, and watch where Python goes after line 3.',
      code: 'answer = input("Ready? ")\nwhile answer != "yes":\n    answer = input("Ready now? ")\nprint("Go!")',
      said: ['no', 'wait', 'yes'],
      steps: [
        { line: 1, names: { answer: 'no' }, out: 'Ready? no', say: ['Python asks, and stores `no` under the name `answer`.'] },
        { line: 2, names: { answer: 'no' }, say: ['This is the new line. It says: **while** the answer is not `yes`, run the line below.', 'Is `no` different from `yes`? Yes, so the test is `True`.'] },
        { line: 3, names: { answer: 'wait' }, out: 'Ready now? wait', say: ['Python asks again. The new answer takes the place of the old one.'] },
        { line: 2, names: { answer: 'wait' }, say: ['Python has gone **back up** to the test. Is `wait` different from `yes`? Yes, so the line below runs again.'] },
        { line: 3, names: { answer: 'yes' }, out: 'Ready now? yes', say: ['This time she types `yes`.'] },
        { line: 2, names: { answer: 'yes' }, say: ['Back to the test. `yes` is not different from `yes`, so the test is `False`. Python stops repeating and goes on to line 4.'] },
        { line: 4, names: { answer: 'yes' }, out: 'Go!', say: ['The board says `Go!` only now.'] },
      ],
      key: ['`while` tests first. If the test is `True`, Python runs the lines below it, and then goes back to the test.', 'When the test is `False`, Python goes on with the rest of the program.', 'A line inside must be able to change the answer to the test. If not, the program never stops.'],
      word: ['loop', 'Lines that a program repeats.'],
      scratch: 'This is close to **repeat until**, but the test is the other way round. Scratch repeats **until** the answer is yes. Python repeats **while** the answer is not yes.',
    },
    predict: {
      p: 'This program counts the laps that are left. A runner does two laps, and then has a drink.',
      q: 'What will the board show?',
      code: 'laps = 4\nwhile laps > 0:\n    print("Laps left:", laps)\n    laps = laps - 2\nprint("Finish")',
      options: [
        { out: 'Laps left: 4\nLaps left: 2\nFinish', ok: 1, say: 'After the second time, `laps` is 0. The test `0 > 0` is `False`, so the loop stops.' },
        { out: 'Laps left: 4\nLaps left: 2\nLaps left: 0\nFinish', say: 'When `laps` is 0, the test `0 > 0` is `False`. The lines inside do not run again.' },
        { out: 'Laps left: 4\nFinish', say: 'That is what an `if` would do. With `while`, Python goes back to the test and may run the lines again.' },
        { t: 'It shows Laps left: 4 again and again, and never stops', say: 'Line 4 takes 2 away each time, so `laps` gets smaller and the test becomes `False`.' },
      ],
      steps: [
        { line: 1, names: { laps: 4 }, say: ['Python stores 4 under the name `laps`.'] },
        { line: 2, names: { laps: 4 }, say: ['Is 4 more than 0?'] },
        { line: 3, names: { laps: 4 }, say: ['This line is inside the loop.'] },
        { line: 4, names: { laps: 2 }, say: ['`laps` is now 2. This was the last line inside the loop, so Python goes back to the test.'] },
        { line: 2, names: { laps: 2 }, say: ['Is 2 more than 0?'] },
        { line: 3, names: { laps: 2 }, say: ['This line runs a second time.'] },
        { line: 4, names: { laps: 0 }, say: ['`laps` is now 0. Back to the test.'] },
        { line: 2, names: { laps: 0 }, say: ['Is 0 more than 0? The test decides if the loop goes on.'] },
        { line: 5, names: { laps: 0 }, say: ['This line is after the loop, so it runs once.'] },
      ],
    },
    change: {
      h: 'Change one word',
      story: 'A helper at the track types the number of the lap. There are only six laps. If the helper types a number that is too big, the program asks again, but only once.',
      task: 'Change **one word**, so that the program keeps asking until the number is 6 or less.',
      steps: ['Press **Run**. Type 9, and then 8. The program accepts lap 8, which does not exist.', 'Which word on line 2 makes Python test only once? Change it to the word that makes Python test again.', 'Run it again with 9, then 8, then 3.'],
      lines: ['Asks for the lap, and stores it as a number.', 'Tests if the number is more than 6.', 'Runs when the test is `True`. It asks again.', 'Shows the number of the lap.'],
      ask: 1, said: ['9', '8', '3'],
      starter: 'lap = int(input("Which lap? "))\nif lap > 6:\n    lap = int(input("Which lap, 1 to 6? "))\nprint("Lap", lap)\n',
      solution: 'lap = int(input("Which lap? "))\nwhile lap > 6:\n    lap = int(input("Which lap, 1 to 6? "))\nprint("Lap", lap)\n',
      hint: 'Change `if` to `while`. The rest of line 2 stays the same.',
      help: { SyntaxError: 'Python could not read that line. Line 2 needs one of the words `if` or `while` at the start, and a colon at the end.', ValueError: '`int` can only change text that is a whole number. Type digits only.' },
      check: `assert "Lap 3" in play("3"), "The number 3 is fine, so the program should show Lap 3 straight away."
assert "Lap 6" in play("6"), "There is a lap 6, so the program should accept 6."
once = play("9", "8")
assert "Lap 8" not in once, "It asks a second time, and then accepts 8. Change if to the word that makes Python go back to the test."
assert "still waiting" in once, "After 9 and 8, the program should ask again."
assert "Lap 3" in play("9", "8", "3"), "After 9, 8 and then 3, it should show Lap 3."
assert "Lap 1" in play("7", "20", "11", "1"), "It should keep asking for as long as the number is more than 6."
`,
      win: 'It was tested with up to three wrong numbers in a row. The program asked again each time.',
    },
    order: {
      p: 'The board counts down to the start of the race:',
      goal: '3\n2\n1\nGo!',
      lines: ['    count = count - 1', 'print("Go!")', 'while count > 0:', 'if count > 0:', 'count = 3', '    print(count)'],
      answer: [4, 2, 5, 0, 1],
      rules: [
        { has: 'if count > 0:', say: 'One line starts with `if`. An `if` tests only once, so the program cannot count down with it. Use the line that makes Python go back and test again.' },
        { err: 1, lacks: ['count = 3'], say: 'Python stopped, because nothing is stored under `count` yet. Which line stores the first number?' },
        { err: 1, lacks: ['while count > 0:'], say: 'Python stopped at a line with spaces in front. It must belong to a line that ends with a colon.' },
        { err: 1, say: 'Python stopped. Store the first number, then write the `while` line. The lines with spaces go straight below it.' },
        { lacks: ['print("Go!")'], say: 'It counts down, but the board does not say `Go!` yet.' },
        { say: 'The program runs, but the board is not right yet. Should it show the number before or after it takes 1 away?' },
      ],
      loop: 'The program did not stop, so it was stopped for you. `count` must get smaller inside the loop. Which line does that?',
      good: 'That works. When `count` is 0, the test is `False`, and Python goes on to `Go!`',
    },
    write: {
      story: 'After the run, a helper types each time in minutes. Nobody in the school can run 2.4 km in less than 5 minutes, so a smaller number must be a typing mistake.',
      task: 'Ask `Minutes? `, and ask again for as long as the number is less than 5. Then show `Saved:` and the number.',
      steps: ['Ask `Minutes? `, and store the answer as a number under the name `minutes`.', 'Write a `while` line that tests if `minutes` is less than 5.', 'Below it, with four spaces, ask again and store the new number under the same name.', 'With no spaces in front, show `Saved:` and the value of `minutes`.'],
      ask: 1, said: ['1', '12'],
      starter: '',
      solution: 'minutes = int(input("Minutes? "))\nwhile minutes < 5:\n    minutes = int(input("Minutes? "))\nprint("Saved:", minutes)\n',
      hint: 'The program has the same shape as the one that you changed in step 4. The test is `minutes < 5`.',
      help: { IndentationError: 'Check the spaces at the start of the lines. Only the line inside the loop has four.', SyntaxError: 'Python could not read that line. Check for a colon at the end of the `while` line, and count the brackets.', TypeError: 'Python cannot compare text with a number. Turn each answer into a number with `int`.', NameError: 'Python looked up a name, but nothing is stored under it. Check that `minutes` has the same spelling everywhere.', ValueError: '`int` can only change text that is a whole number. Type digits only.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
ok = play("12").lower()
assert "still waiting" not in ok, "The number 12 is fine, but the program asks again. Check the test on the while line."
assert "saved: 12" in ok, "After the answer 12, it should show: Saved: 12"
one = play("1").lower()
assert "saved: 1" not in one, "It saves a time of 1 minute. Add a loop that asks again. Look at steps 2 and 3."
two = play("1", "2").lower()
assert "saved: 2" not in two, "It asks again only once, and then saves 2. Use while, not if."
assert "saved: 5" in play("5").lower(), "A time of exactly 5 minutes is not less than 5, so it should be saved."
last = play("1", "2", "14").lower()
assert "saved: 14" in last, "After 1, 2 and then 14, it should show: Saved: 14"
assert last.count("saved") == 1, "Saved: should appear only once. Put that line after the loop, with no spaces in front."
`,
      win: 'It was tested with good times, and with one or two mistakes first. It saves only times that make sense.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'n = 1\nwhile n < 10:\n    n = n * 3\nprint(n)', opts: ['27', '9', '10', '3'],
          say: '`n` becomes 3, then 9, then 27. The test `27 < 10` is `False`, so the loop stops there.',
          wrong: ['When `n` is 9, the test `9 < 10` is still `True`, so the loop runs once more.', '`n` is multiplied by 3 each time, so it is never 10.', 'After 3, Python goes back to the test. `3 < 10` is `True`, so the loop goes on.'] },
        { q: 'What does this program do?', code: 'lap = 1\nwhile lap <= 6:\n    print(lap)', opts: ['It shows 1 again and again, and never stops', 'It shows the numbers from 1 to 6, then stops', 'It shows 1 a single time, and then it stops', 'It shows nothing, because lap starts at 1'],
          say: 'No line inside the loop changes `lap`, so the test is always `True`.',
          wrong: ['For that, a line inside the loop must add 1 to `lap`.', 'Python goes back to the test. `lap` is still 1, so the line runs again.', 'The test `1 <= 6` is `True`, so the line inside does run.'] },
        { q: 'A program should keep asking for a word until someone types `stop`. Which line is right?', mono: 1, opts: ['while word != "stop":', 'while word == "stop":', 'if word != "stop":', 'while word > "stop":'],
          say: 'It should go on while the word is **not** `stop`.',
          wrong: ['This goes on while the word **is** `stop`, which is the other way round.', 'An `if` tests only once, so it asks again only once.', '`>` means more than. To test for "not the same", use `!=`.'] },
      ],
    },
  },

  17: {
    title: 'Accept capital letters',
    know: '`while answer != "yes":` repeats the lines below it for as long as the answer is not `yes`.',
    after: 'accept an answer in capital or small letters',
    problem: {
      h: 'She said yes, but the board asks again',
      p: ['The next runner is Arjun. He is ready, and he types `Yes` with a capital Y. The board asks him again, so he types `YES`. It asks again.', 'To Python, `Y` and `y` are different. So `Yes`, `YES` and `yes` are three different texts.'],
      code: 'answer = input("Ready? ")\nwhile answer != "yes":\n    answer = input("Ready now? ")\nprint("Go!")', said: ['Yes', 'YES'],
      sign: 'Ready? Yes\nReady now? YES\nReady now?',
      then: 'You will turn every answer into small letters before the program tests it.',
    },
    walk: {
      p: 'First, a short program that asks only once. The new part is on line 2.',
      code: 'answer = input("Ready? ")\nanswer = answer.lower()\nif answer == "yes":\n    print("Go!")',
      said: ['YES'],
      steps: [
        { line: 1, names: { answer: 'YES' }, out: 'Ready? YES', say: ['Python stores the text just as Arjun typed it, in capital letters.'] },
        { line: 2, names: { answer: 'yes' }, say: ['`.lower()` gives a copy of the text in small letters. Then `=` stores the copy under the same name.'] },
        { line: 3, names: { answer: 'yes' }, say: ['Now the two texts are the same, so the test is `True`.'] },
        { line: 4, names: { answer: 'yes' }, out: 'Go!', say: ['The board says `Go!`'] },
      ],
      then: {
        p: 'You can also put `.lower()` straight after `input(...)`. Then the answer is in small letters before Python stores it. Here is the program with the loop.',
        code: 'answer = input("Ready? ").lower()\nwhile answer != "yes":\n    answer = input("Ready now? ").lower()\nprint("Go!")',
        said: ['No', 'Yes'],
        steps: [
          { line: 1, names: { answer: 'no' }, out: 'Ready? No', say: ['The person types `No`. Python makes the letters small, and then stores `no`.'] },
          { line: 2, names: { answer: 'no' }, say: ['`no` is not `yes`, so the loop runs.'] },
          { line: 3, names: { answer: 'yes' }, out: 'Ready now? Yes', say: ['The person types `Yes`, and Python stores `yes`.'] },
          { line: 2, names: { answer: 'yes' }, say: ['The two texts are the same now, so the loop stops.'] },
          { line: 4, names: { answer: 'yes' }, out: 'Go!', say: ['One small addition, and the board understands `yes`, `Yes` and `YES`.'] },
        ],
      },
      key: ['`.lower()` starts with a dot, and ends with empty brackets.', 'It gives a **copy** in small letters. Store the copy, or the change is lost.', 'Compare it with a word in small letters: `"yes"`, not `"Yes"`.'],
      scratch: 'In Scratch, `yes = YES` is true, because Scratch does not look at capital letters. Python does.',
    },
    predict: {
      p: 'Look for the line that stores something. Is there more than one?',
      q: 'What will the board show?',
      code: 'place = "TAMPINES"\nprint(place.lower())\nprint(place)',
      options: [
        { out: 'tampines\nTAMPINES', ok: 1, say: 'Line 2 shows a copy in small letters but does not store it. The text under `place` stays the same.' },
        { out: 'tampines\ntampines', say: '`.lower()` gives a copy. No line stores the copy, so `place` is still in capitals.' },
        { out: 'TAMPINES\nTAMPINES', say: 'Line 2 shows the copy that `.lower()` gives, which is in small letters.' },
        { out: 'Tampines\nTAMPINES', say: '`.lower()` makes **every** letter small, also the first one.' },
      ],
      steps: [
        { line: 1, names: { place: 'TAMPINES' }, say: ['Python stores the text under the name `place`.'] },
        { line: 2, names: { place: 'TAMPINES' }, say: ['`place.lower()` gives a copy in small letters, and `print` shows it. Has the stored text changed?'] },
        { line: 3, names: { place: 'TAMPINES' }, say: ['This shows what is stored under `place`.'] },
      ],
    },
    change: {
      story: 'Runners get a red shirt or a blue one. Each person types the colour of the shirt, and the program shows the team. Someone in a red shirt typed `Red`, and was sent to the wrong team.',
      task: 'Change line 1, so that `red`, `Red` and `RED` all give `Team A`.',
      steps: ['Press **Run** and type `Red`. The program says `Team B`, which is wrong.', 'Add `.lower()` at the end of line 1.', 'Run it again with `Red`, and then with `BLUE`.'],
      lines: ['Asks for the colour, and stores the answer.', 'Tests if the answer is `red`, in small letters.', 'Runs when the test is `True`.', 'Otherwise:', 'Runs when the test is `False`.'],
      ask: 1, said: ['Red'],
      starter: 'shirt = input("Red or blue? ")\nif shirt == "red":\n    print("Team A")\nelse:\n    print("Team B")\n',
      solution: 'shirt = input("Red or blue? ").lower()\nif shirt == "red":\n    print("Team A")\nelse:\n    print("Team B")\n',
      hint: 'Line 1 becomes `shirt = input("Red or blue? ").lower()`. The dot comes straight after the last bracket.',
      help: { SyntaxError: 'Python could not read that line. Check for the dot before `lower`, and for the empty brackets after it.', AttributeError: 'Python does not know that word after the dot. Check the spelling: `lower`.' },
      check: `assert "still waiting" not in play("red"), "It asks more than one question. You need only one."
assert "Team A" in play("red"), "For red it should show Team A. Keep the test on line 2 in small letters."
assert "Team A" in play("Red"), "For Red it still shows Team B. Did you add .lower() with its brackets, and is the copy stored?"
assert "Team A" in play("RED"), "For RED it should show Team A too."
assert "Team B" in play("blue") and "Team B" in play("BLUE"), "For blue and BLUE it should show Team B."
assert "Team B" not in play("Red"), "For Red it should show only Team A."
`,
      win: 'It was tested with `red`, `Red`, `RED`, `blue` and `BLUE`. Each one goes to the right team.',
    },
    order: {
      p: 'The program asks for a team and shows it in small letters:',
      goal: 'Team? RED\nred team\nWelcome',
      said: ['RED'],
      lines: ['print("Welcome")', 'team = team.lower()', 'print(team, "team")', 'team.lower()', 'team = input("Team? ")'],
      answer: [4, 1, 2, 0],
      rules: [
        { has: 'team.lower()', always: 1, say: 'One line makes a copy in small letters but does not store it, so the copy is lost. Take that line out.' },
        { err: 1, say: 'Python stopped, because nothing is stored under `team` yet. Which line asks for it?' },
        { lacks: ['team = team.lower()'], say: 'The team is still in capitals. Which line stores a copy in small letters?' },
        { lacks: ['print(team, "team")', 'print("Welcome")'], say: 'A line of the board is missing. Which one?' },
        { say: 'The program runs, but the board is not right yet. Make the letters small **before** you show them.' },
      ],
      good: 'That works. The copy is stored before the program shows it.',
    },
    write: {
      story: 'There is a table with water halfway round the track. A screen asks each runner if they want some. Runners are tired, so they may type capital letters by mistake.',
      task: 'Ask `Water? `. If the answer is `yes`, in small or capital letters, show `Take a cup`. Otherwise, show `Keep going`.',
      steps: ['Ask `Water? `, and store the answer in small letters under the name `answer`.', 'Test if `answer` is `yes`. If it is, show `Take a cup`.', 'Otherwise, show `Keep going`.'],
      ask: 1, said: ['Yes'],
      starter: '',
      solution: 'answer = input("Water? ").lower()\nif answer == "yes":\n    print("Take a cup")\nelse:\n    print("Keep going")\n',
      hint: 'The first line is `answer = input("Water? ").lower()`. After it come an `if` and an `else`, as in step 4.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. Check for `==` in the test, and for a colon after `if ...` and after `else`.', NameError: 'Python looked up a name, but nothing is stored under it. The word `"yes"` needs quotation marks.', AttributeError: 'Python does not know that word after the dot. Check the spelling: `lower`.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
assert "still waiting" not in play("yes"), "It asks more than one question. You need only one."
assert "take a cup" in play("yes").lower(), "For yes, it should show Take a cup."
assert "take a cup" in play("Yes").lower(), "For Yes, with a capital letter, it should show Take a cup too. Add .lower(), and compare with yes in small letters."
assert "take a cup" in play("YES").lower(), "For YES, it should show Take a cup too."
assert "keep going" in play("no").lower(), "For no, it should show Keep going."
assert "keep going" not in play("YES").lower() and "take a cup" not in play("No").lower(), "It shows both messages. Put one below the if and the other below an else."
`,
      win: 'It was tested with `yes`, `Yes`, `YES`, `no` and `No`. Capital letters no longer matter.',
    },
    check: {
      qs: [
        { q: 'What does `print("Bus" == "bus")` show?', opts: ['False', 'True', 'bus', 'An error message'],
          say: 'A capital `B` and a small `b` are different to Python, so the two texts are not the same.',
          wrong: ['They are the same word to us, but Python compares every letter.', '`==` gives `True` or `False`. It does not change the text.', 'Python can compare any two texts.'] },
        { q: 'What does this program show?', code: 'word = "HELLO"\nword.lower()\nprint(word)', opts: ['HELLO', 'hello', 'Hello', 'An error message'],
          say: 'Line 2 makes a copy in small letters, but does not store it. For that, it should be `word = word.lower()`.',
          wrong: ['The copy is in small letters, but no line stores it.', '`.lower()` makes all the letters small, and the copy is not stored here.', 'Python runs line 2 without an error. The copy is just lost.'] },
        { q: 'A program has the line `answer = input("Go on? ").lower()`. Which test can be `True`?', mono: 1, opts: ['answer == "yes"', 'answer == "Yes"', 'answer == "YES"', 'answer == yes'],
          say: 'The stored answer has only small letters, so compare it with small letters.',
          wrong: ['The stored answer never has a capital letter, so this is always `False`.', 'The stored answer never has capital letters, so this is always `False`.', 'Without quotation marks, Python looks for something stored under the name `yes`, and stops with an error.'] },
      ],
    },
  },

  18: {
    title: 'Repeat a set number of times',
    know: '`while` repeats lines for as long as a test is `True`. Lines with four spaces in front belong to the line above them.',
    after: 'repeat some lines as many times as you want',
    problem: {
      h: 'The same line, five times',
      p: ['For the 2.4 km run, everybody does six laps of the track. New runners practise with five. The board should show a line for each lap.', 'This program works, but it is long. For 25 laps, you would have to write 25 lines, and count them.'],
      code: 'print("Run a lap")\nprint("Run a lap")\nprint("Run a lap")\nprint("Run a lap")\nprint("Run a lap")',
      sign: 'Run a lap\nRun a lap\nRun a lap\nRun a lap\nRun a lap',
      then: 'You will write the line once, and tell Python **how many times** to run it.',
    },
    walk: {
      p: 'This program repeats a line three times, so that you can see every step.',
      code: 'for lap in range(3):\n    print("Run a lap")\nprint("Finish")',
      steps: [
        { line: 1, names: { lap: 0 }, say: ['This is the new line. `range(3)` says: three times.', 'Python keeps count by itself, under the name `lap`. It starts from 0. You will use this number in the next lesson.'] },
        { line: 2, names: { lap: 0 }, out: 'Run a lap', say: ['This line belongs to the `for`. It has run once.'] },
        { line: 1, names: { lap: 1 }, say: ['Python goes back up to the `for` line, and counts on to 1.'] },
        { line: 2, names: { lap: 1 }, out: 'Run a lap', say: ['It has run twice.'] },
        { line: 1, names: { lap: 2 }, say: ['Python counts on to 2.'] },
        { line: 2, names: { lap: 2 }, out: 'Run a lap', say: ['It has run three times.'] },
        { line: 1, names: { lap: 2 }, say: ['0, 1 and 2 are three numbers, so there are none left. Python leaves the loop.'] },
        { line: 3, names: { lap: 2 }, out: 'Finish', say: ['This line has no spaces in front, so it runs once, after the loop.'] },
      ],
      key: ['`for lap in range(6):` runs the lines below it six times. The line ends with a colon.', 'Use `for` when you know how many times. Use `while` when you do not know, such as when you wait for a good answer.', 'The name after `for` is your choice. Pick one that fits, such as `lap` or `day`.'],
      scratch: '`for lap in range(3):` does the same job as **repeat 3**. The lines with spaces are the blocks inside it.',
    },
    predict: {
      p: 'Two lines belong to this loop, and one does not.',
      q: 'What will the board show?',
      code: 'for lap in range(2):\n    print("Run")\n    print("Drink")\nprint("Finish")',
      options: [
        { out: 'Run\nDrink\nRun\nDrink\nFinish', ok: 1, say: 'Both lines run once, and then Python goes back and runs both again.' },
        { out: 'Run\nRun\nDrink\nDrink\nFinish', say: 'Python does not repeat one line at a time. It runs all the lines inside the loop, and then goes back.' },
        { out: 'Run\nRun\nDrink\nFinish', say: '`print("Drink")` also has four spaces, so it is inside the loop and runs twice.' },
        { out: 'Run\nDrink\nFinish\nRun\nDrink', say: 'The line with `Finish` has no spaces in front. Python reaches it only after the loop has ended.' },
      ],
      steps: [
        { line: 1, names: { lap: 0 }, say: ['`range(2)` means two times. This is the first.'] },
        { line: 2, names: { lap: 0 }, say: ['This line is inside the loop.'] },
        { line: 3, names: { lap: 0 }, say: ['So is this one. It is the last line inside the loop, so where does Python go next?'] },
        { line: 1, names: { lap: 1 }, say: ['Back to the `for` line, for the second time.'] },
        { line: 2, names: { lap: 1 }, say: ['The lines inside run again, from the first one.'] },
        { line: 3, names: { lap: 1 }, say: ['Now both have run twice.'] },
        { line: 1, names: { lap: 1 }, say: ['There are no more times, so Python leaves the loop.'] },
        { line: 4, names: { lap: 1 }, say: ['This line is after the loop.'] },
      ],
    },
    change: {
      h: 'Move one line into the loop',
      story: 'It is a hot day. Runners should drink water after **every** lap, but the board tells them only once, at the end.',
      task: 'Change line 3, so that `Drink water` appears after each of the six laps. `Finish` should still appear once.',
      steps: ['Press **Run** and look for `Drink water`.', 'Put four spaces in front of line 3, so that it belongs to the loop.', 'Run it again and count.'],
      lines: ['Repeats the lines that belong to it six times.', 'Belongs to the loop, so it runs six times.', 'Has no spaces in front, so it runs once, after the loop.', 'Runs once.'],
      starter: 'for lap in range(6):\n    print("Run a lap")\nprint("Drink water")\nprint("Finish")\n',
      solution: 'for lap in range(6):\n    print("Run a lap")\n    print("Drink water")\nprint("Finish")\n',
      hint: 'Click just before `print` on line 3, and press the space bar four times. The start of the line should be level with line 2.',
      help: { IndentationError: 'The spaces do not match. Line 3 needs the same number of spaces as line 2, which is four.', SyntaxError: 'Python could not read that line. Only the spaces at the start of line 3 need to change.' },
      check: `rows = [x.strip().lower() for x in OUT.splitlines() if x.strip()]
assert rows.count("run a lap") == 6, "There should be six laps. Keep line 1 and line 2 as they were."
assert rows.count("drink water") != 1, "Drink water still appears once. Put four spaces in front of line 3."
assert rows.count("finish") == 1, "Finish should appear once, at the end. Line 4 should have no spaces in front."
assert rows == ["run a lap", "drink water"] * 6 + ["finish"], "Drink water should come after every lap, with Finish at the end."
`,
      win: 'Four spaces changed the meaning of the program. They show what belongs to the loop.',
    },
    order: {
      p: 'After the run, everybody stretches. The board should show this:',
      goal: 'Left leg\nRight leg\nLeft leg\nRight leg\nSit down',
      lines: ['    print("Right leg")', 'for turn in range(2):', 'for turn in range(4):', 'print("Sit down")', '    print("Left leg")'],
      answer: [1, 4, 0, 3],
      rules: [
        { has: 'for turn in range(4):', say: 'One line repeats 4 times. The board has four lines about legs, but each time round the loop shows two of them, left and right. So how many times should it repeat?' },
        { err: 1, lacks: ['for turn in range(2):'], say: 'Python stopped at a line with spaces in front. It must belong to a line that ends with a colon.' },
        { err: 1, say: 'Python stopped. The lines with spaces go straight below the `for` line.' },
        { lacks: ['    print("Left leg")', '    print("Right leg")', 'print("Sit down")'], say: 'A line of the board is missing. Which one?' },
        { say: 'The program runs, but the board is not right yet. Which leg comes first?' },
      ],
      good: 'That works. The loop has two lines, and `Sit down` comes after it.',
    },
    write: {
      story: 'The board shows a message for everybody who is cheering at the side of the track.',
      task: 'Show `Go, go, go!` five times, and then `Well done!` once. Write each message only once in your program.',
      steps: ['Write a `for` line that repeats five times. You can use the name `turn`.', 'Below it, with four spaces, show `Go, go, go!`', 'With no spaces in front, show `Well done!`'],
      starter: '',
      solution: 'for turn in range(5):\n    print("Go, go, go!")\nprint("Well done!")\n',
      hint: 'The first line is `for turn in range(5):`. Remember the colon at the end.',
      help: { IndentationError: 'Check the spaces at the start of the lines. The line inside the loop needs four. The others need none.', SyntaxError: 'Python could not read that line. A `for` line looks like this: `for lap in range(3):`', NameError: 'Python does not know that name. Check the spelling of `range`, and check that the messages have quotation marks.', TypeError: 'The `for` line needs `range`. A number alone cannot be repeated: write `range(5)`, not `5`.' },
      check: `rows = [x.strip().lower().rstrip("!") for x in OUT.splitlines() if x.strip()]
assert rows, "The board is empty. Look at step 1."
assert "go, go, go" in rows, "The board should show Go, go, go! Check the words and the commas."
assert CODE.lower().count("go, go, go") == 1, "Write Go, go, go! only once, and let a for loop repeat it."
n = rows.count("go, go, go")
assert n == 5, "Go, go, go! should appear five times. It appears " + ("once." if n == 1 else str(n) + " times.")
assert "well done" in rows, "Now show Well done! after the loop. Look at step 3."
assert rows.count("well done") == 1, "Well done! should appear only once. Take away the spaces in front of that line."
assert rows == ["go, go, go"] * 5 + ["well done"], "Well done! should come at the end, after the five other lines."
`,
      win: 'Three lines of code show six lines on the board. For 50 cheers, you would change one number.',
    },
    check: {
      qs: [
        { q: 'How many lines does this program show?', code: 'for turn in range(3):\n    print("A")\nprint("B")', opts: ['4', '6', '3', '2'],
          say: '`A` appears three times. `B` is not in the loop, so it appears once.',
          wrong: ['Only one line has spaces in front. `B` is after the loop, so it appears once.', 'Those are the lines with `A`. There is also one with `B`.', 'The line with `A` runs three times, not once.'] },
        { q: 'For which job is `while` better than `for`?', opts: ['Ask for a PIN until it is right', 'Show the word Hello 20 times', 'Ask each of 8 runners for a name', 'Show a line for each of 12 months'],
          say: 'Nobody knows how many tries the person needs, so a test must decide.',
          wrong: ['You know the number, 20, so `for` fits.', 'You know the number, 8, so `for` fits.', 'You know the number, 12, so `for` fits.'] },
        { q: 'Which line repeats the lines below it 10 times?', mono: 1, opts: ['for day in range(10):', 'for day in range(9):', 'for day in 10:', 'for 10 in range(day):'],
          say: 'The number in the brackets of `range` says how many times.',
          wrong: ['This repeats 9 times. Python counts from 0 to 8.', 'Python cannot go through a number. It needs `range(10)`.', 'The name comes after `for`, and the number goes in the brackets.'] },
      ],
    },
  },

  19: {
    title: 'Use the number of the lap',
    know: '`for lap in range(3):` repeats the lines below it three times. Python keeps count under the name `lap`, starting from 0.',
    after: 'use the number that a loop counts with',
    problem: {
      h: 'Nobody runs lap 0',
      p: ['Runners often forget how many laps they have done, so the board should show the number of each lap.', 'This program uses the number that Python counts with. It shows `Lap 0` first, and it never shows `Lap 3`.'],
      code: 'for lap in range(3):\n    print("Lap", lap)',
      sign: 'Lap 0\nLap 1\nLap 2',
      then: 'You will use the number, and show it in the way that people count.',
    },
    walk: {
      p: 'Watch the value of `lap`, and compare it with the number on the board.',
      code: 'for lap in range(3):\n    print("Lap", lap + 1)',
      steps: [
        { line: 1, names: { lap: 0 }, say: ['Python counts from 0, so `lap` is 0 the first time.'] },
        { line: 2, names: { lap: 0 }, out: 'Lap 1', say: ['Python works out `lap + 1`, which is 1, and shows it. `lap` itself is still 0.'] },
        { line: 1, names: { lap: 1 }, say: ['Now `lap` is 1.'] },
        { line: 2, names: { lap: 1 }, out: 'Lap 2', say: ['`lap + 1` is 2.'] },
        { line: 1, names: { lap: 2 }, say: ['Now `lap` is 2.'] },
        { line: 2, names: { lap: 2 }, out: 'Lap 3', say: ['`lap + 1` is 3.'] },
        { line: 1, names: { lap: 2 }, say: ['There are no numbers left, so the loop ends.'] },
      ],
      key: ['`range(3)` gives the numbers 0, 1 and 2. That is three numbers, but 3 is not one of them.', 'Write `lap + 1` to show the number as people count it.', 'You can use the number in any sum, such as `lap * 2`.'],
      scratch: '**repeat 3** does not tell you which time it is. In Scratch, you make a variable and change it by 1. In Python, `for` does that for you.',
    },
    predict: {
      p: 'One lap of the track is 400 metres. This program shows how far a runner has gone at the **start** of each lap.',
      q: 'What will the board show?',
      code: 'for lap in range(3):\n    print(lap * 400)',
      options: [
        { out: '0\n400\n800', ok: 1, say: '`lap` is 0, then 1, then 2. At the start of the first lap, nobody has run yet.' },
        { out: '400\n800\n1200', say: 'That would be right if `lap` started from 1. It starts from 0, and 0 × 400 is 0.' },
        { out: '0\n400\n800\n1200', say: '`range(3)` gives three numbers: 0, 1 and 2. For 1200, `lap` would have to be 3.' },
        { out: '400\n400\n400', say: '`lap` has a new value each time, so the answer changes too.' },
      ],
      steps: [
        { line: 1, names: { lap: 0 }, say: ['The first value of `lap` is 0.'] },
        { line: 2, names: { lap: 0 }, say: ['Work out 0 × 400.'] },
        { line: 1, names: { lap: 1 }, say: ['The next value is 1.'] },
        { line: 2, names: { lap: 1 }, say: ['Work out 1 × 400.'] },
        { line: 1, names: { lap: 2 }, say: ['The next value is 2.'] },
        { line: 2, names: { lap: 2 }, say: ['Work out 2 × 400.'] },
        { line: 1, names: { lap: 2 }, say: ['That was three times, so the loop ends.'] },
      ],
    },
    change: {
      story: 'Now the board should show how far a runner has gone at the **end** of each lap: 400, 800, and so on up to 2400.',
      task: 'Change line 2, so that the six numbers go from 400 to 2400.',
      steps: ['Press **Run**. The numbers go from 0 to 2000.', 'At the end of the first lap, `lap` is 0, but the runner has done 1 lap. Change the sum on line 2 to match.', 'Run it again. The last number should be 2400, because 2.4 km is 2400 metres.'],
      lines: ['Repeats line 2 six times. `lap` is 0, 1, 2, 3, 4 and then 5.', 'Shows `lap` times 400.'],
      starter: 'for lap in range(6):\n    print(lap * 400)\n',
      solution: 'for lap in range(6):\n    print((lap + 1) * 400)\n',
      hint: 'Use `lap + 1` in place of `lap`. Put it in brackets, `(lap + 1) * 400`, because Python multiplies before it adds, as in maths.',
      help: { SyntaxError: 'Python could not read that line. Count the brackets. Each one that opens must close.', TypeError: 'Check the brackets. The whole sum must be inside the brackets of `print`.' },
      check: `rows = [x.strip() for x in OUT.splitlines() if x.strip()]
assert rows != ["0", "400", "800", "1200", "1600", "2000"], "It still starts from 0. Look at step 2."
assert rows != [str(n + 400) for n in range(6)], "It adds 400, but it does not multiply by it. Python multiplies first, so put lap + 1 in brackets: (lap + 1) * 400"
assert len(rows) == 6, "There should be six numbers, one for each lap. Keep line 1 as it was."
assert rows[0] == "400", "After the first lap, the runner has gone 400 metres. Your program shows " + rows[0] + "."
assert rows == ["400", "800", "1200", "1600", "2000", "2400"], "The numbers should be 400, 800, 1200, 1600, 2000 and 2400."
`,
      win: 'Six laps make 2400 metres, which is the 2.4 km run.',
    },
    order: {
      p: 'The board shows two laps, and then the end of the run:',
      goal: 'Start\nLap 1\nLap 2\nFinish',
      lines: ['print("Finish")', '    print("Lap", lap)', 'for lap in range(2):', 'print("Start")', '    print("Lap", lap + 1)'],
      answer: [3, 2, 4, 0],
      rules: [
        { has: '    print("Lap", lap)', say: 'One line shows `lap` as Python counts it, from 0. Use the line that shows it as people count.' },
        { err: 1, lacks: ['for lap in range(2):'], say: 'Python stopped at a line with spaces in front. It must belong to a line that ends with a colon.' },
        { err: 1, say: 'Python stopped. The line with spaces goes straight below the `for` line.' },
        { lacks: ['print("Start")', 'print("Finish")'], say: 'The laps are right, but a line at the start or at the end is missing.' },
        { say: 'The program runs, but the board is not right yet. Compare the two boards from the top.' },
      ],
      good: 'That works. `lap` is 0 and then 1, but the board shows 1 and then 2.',
    },
    write: {
      story: 'Aisyah wants to finish in 12 minutes, so each lap should take her 2 minutes. She wants a board that tells her when each lap should end.',
      task: 'Show six lines. The first is `Lap 1 by 2 minutes`, the next is `Lap 2 by 4 minutes`, and the last is `Lap 6 by 12 minutes`.',
      steps: ['Write a `for` line that repeats six times, with the name `lap`.', 'Below it, show the word `Lap`, the number of the lap, `by`, the minutes, and `minutes`. Put commas between them.', 'Run it, and check the first line and the last.'],
      starter: '',
      solution: 'for lap in range(6):\n    print("Lap", lap + 1, "by", (lap + 1) * 2, "minutes")\n',
      hint: 'The number of the lap is `lap + 1`. The minutes are two times that number: `(lap + 1) * 2`.',
      help: { IndentationError: 'Check the spaces at the start of the lines. The line inside the loop needs four.', SyntaxError: 'Python could not read that line. Check for a colon at the end of the `for` line, and for a comma between the things in the brackets.', NameError: 'Python does not know that name. Words such as `"by"` need quotation marks.', TypeError: 'Python cannot join text and a number with `+`. Use commas between the words and the numbers.' },
      check: `rows = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
want = ["lap " + str(n) + " by " + str(n * 2) + " minutes" for n in range(1, 7)]
assert rows, "The board is empty. Look at step 1."
assert len(rows) == 6, "There should be six lines, one for each lap. Yours shows " + str(len(rows)) + "."
assert not rows[0].startswith("lap 0"), "The first line says Lap 0. Show lap + 1 in place of lap."
assert rows[0] == want[0], "The first line should be: Lap 1 by 2 minutes. Yours is: " + OUT.strip().splitlines()[0]
assert rows == want, "The first line is right, but a later one is not. The last line should be: Lap 6 by 12 minutes."
assert "for" in CODE, "Use a for loop, so that you write the line only once."
`,
      win: 'You used one number in two ways: for the lap, and for the minutes.',
    },
    check: {
      qs: [
        { q: 'What is the last number that this program shows?', code: 'for n in range(4):\n    print(n)', opts: ['3', '4', '0', '1'],
          say: '`range(4)` gives 0, 1, 2 and 3.',
          wrong: ['There are four numbers, but they start from 0, so 4 is not one of them.', '0 is the first number. The loop goes on after it.', 'The loop runs four times, so it goes past 1.'] },
        { q: 'A program has the line `for n in range(10):`. Which line below it shows the numbers from 1 to 10?', mono: 1, opts: ['print(n + 1)', 'print(n)', 'print(10)', 'print(n) + 1'],
          say: '`n` goes from 0 to 9, so `n + 1` goes from 1 to 10.',
          wrong: ['This shows the numbers from 0 to 9.', 'This shows the number 10, ten times.', 'The sum must be inside the brackets. This line stops with an error.'] },
        { q: 'What does this program show?', code: 'for n in range(3):\n    print(5)', opts: ['5, three times', '5, 6 and 7', '0, 1 and 2', '5, only once'],
          say: 'The line inside always shows 5, and it runs three times.',
          wrong: ['`n` changes, but the line does not use `n`. It shows 5 each time.', 'Those are the values of `n`, but the line shows 5, not `n`.', 'The line belongs to the loop, so it runs three times.'] },
      ],
    },
  },
});

ZERO.together[5] = {
  title: 'The lap board',
  uses: 'input, int, a while loop, a for loop, and sums',
  problem: {
    h: 'A board for any number of laps',
    p: ['Not everybody runs six laps. Primary school pupils do four, and new runners start with two. So the board asks how many laps there are, and then shows a line for each one.', 'If the helper types 3, it should look like this:'],
    sign: 'How many laps? 3\nLap 1 ends at 400 m\nLap 2 ends at 800 m\nLap 3 ends at 1200 m\nFinish',
    then: 'If the helper types 0, or a number below 0, the board should ask again.',
  },
  write: {
    h: 'Build the board',
    story: 'Build the program a little at a time, and run it after every step.',
    task: 'Write a program that asks for the number of laps, checks it, and shows every lap.',
    steps: ['Ask `How many laps? `, and store the answer as a number under `laps`.', 'With `while`, ask again for as long as `laps` is less than 1.', 'With `for`, show a line for each lap, such as `Lap 1 ends at 400 m`. You can put a name in the brackets of `range`: `range(laps)`.', 'After the loop, show `Finish` once.'],
    ask: 1, said: ['0', '3'],
    starter: '',
    solution: 'laps = int(input("How many laps? "))\nwhile laps < 1:\n    laps = int(input("How many laps? "))\nfor lap in range(laps):\n    print("Lap", lap + 1, "ends at", (lap + 1) * 400, "m")\nprint("Finish")\n',
    hint: 'The first loop starts with `while laps < 1:`, and the second with `for lap in range(laps):`. The metres are `(lap + 1) * 400`.',
    help: { IndentationError: 'Check the spaces at the start of the lines. Each loop has one line inside, with four spaces.', SyntaxError: 'Python could not read that line. Check for a colon at the end of each loop line, and count the brackets.', TypeError: 'A value does not fit. Did you turn the answer into a number with `int`? Are there commas between the words and the numbers?', NameError: 'Python looked up a name, but nothing is stored under it. The names `lap` and `laps` are different, so check which one you need.', ValueError: '`int` can only change text that is a whole number. Type digits only.' },
    check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
for n in (3, 1, 6):
    text = play(str(n))
    assert "still waiting" not in text, "The number " + str(n) + " is fine, but the program asks again. Check the test on the while line."
    rows = [" ".join(x.split()).lower() for x in text.splitlines()[1:] if x.strip()]
    laps_ = [r for r in rows if r.startswith("lap")]
    assert laps_, "It asks the question, but shows no laps yet. Look at step 3."
    assert len(laps_) == n, "For the answer " + str(n) + ", it should show that many laps. It shows " + str(len(laps_)) + "."
    assert laps_[0] == "lap 1 ends at 400 m", "The first line after the question should be: Lap 1 ends at 400 m. Yours is: " + laps_[0]
    assert laps_[-1] == "lap " + str(n) + " ends at " + str(n * 400) + " m", "The last lap should be: Lap " + str(n) + " ends at " + str(n * 400) + " m"
    assert rows.count("finish") == 1 and rows[-1] == "finish", "Finish should appear once, after the last lap."
assert "still waiting" in play("0"), "The laps are right. Now do step 2: for 0, the program should ask again."
assert "still waiting" in play("0", "-2"), "It asks again only once. Use while, so that it keeps asking."
assert "lap 2 ends at 800 m" in play("0", "-2", "2").lower(), "After 0, -2 and then 2, it should show two laps."
`,
    win: 'It was tested with 1, 3 and 6 laps, and with numbers that make no sense. It has one loop of each kind.',
  },
  more: ['After every lap except the last, show how many metres are left.', 'Ask for the name of the runner, and show it with `Finish`.', 'Write a program that shows the times table for any number.'],
  explain: ['Why does the first loop use `while`, and the second one `for`?', 'Why do you need `lap + 1`?', 'How would the board change if `Finish` had four spaces in front?'],
  back: [16, 18, 19],
};
