// Unit 6: Many values. A week of step counts.
Object.assign(ZERO.written, {
  20: {
    title: 'Keep many values together',
    know: '`steps = 6200` stores one value under one name.',
    after: 'keep many values in a list, and take one of them out',
    problem: {
      h: 'One name for every day',
      p: ['Mr Ong is 70. He has a new watch that counts his steps, and he wants to see how much he walks. His granddaughter Shi Min writes a program for him.', 'She uses a different name for each day. That is fine for three days, but for a month she would need 30 names.'],
      code: 'monday = 6200\ntuesday = 8100\nwednesday = 4900\nprint(monday, tuesday, wednesday)',
      sign: '6200 8100 4900',
      then: 'You will keep all the numbers under **one** name.',
    },
    walk: {
      p: 'Here are the same three numbers. The square brackets on line 1 are new.',
      code: 'steps = [6200, 8100, 4900]\nprint(steps[0])\nprint(steps[2])\nprint(len(steps))',
      steps: [
        { line: 1, names: { steps: [6200, 8100, 4900] }, say: ['Square brackets make a **list**. Python stores all three numbers, in this order, under the name `steps`.'] },
        { line: 2, names: { steps: [6200, 8100, 4900] }, out: '6200', say: ['`steps[0]` takes out one value. Python counts the places from 0, so place 0 is the first value.'] },
        { line: 3, names: { steps: [6200, 8100, 4900] }, out: '4900', say: ['Place 2 is the third value. The list itself has not changed.'] },
        { line: 4, names: { steps: [6200, 8100, 4900] }, out: '3', say: ['`len` is short for **length**. It tells you how many values are in the list.'] },
      ],
      key: ['A list has square brackets, with commas between the values.', 'The first value is at place 0, so the last place is one less than the length.', 'If you ask for a place that does not exist, such as `steps[3]` here, Python stops with an `IndexError`.', 'A list can hold text too: `["Mon", "Tue", "Wed"]`.'],
      word: ['index', 'The number of a place in a list. The first index is 0.'],
      scratch: 'Scratch has lists too, but it counts the places from 1. In Python, the first place is 0.',
    },
    predict: {
      p: 'This list has three values. Count the places the way Python does.',
      q: 'What will the screen show?',
      code: 'steps = [3000, 5000, 7000]\nprint(steps[1])',
      options: [
        { out: '5000', ok: 1, say: 'Place 0 is 3000, and place 1 is 5000.' },
        { out: '3000', say: '3000 is the first value, but its place is 0.' },
        { out: '[3000, 5000, 7000]', say: 'The square brackets after the name take out one value. `print(steps)` would show the whole list.' },
        { out: '1', say: 'The 1 is the place. Python shows the value that is at that place.' },
      ],
      steps: [
        { line: 1, names: { steps: [3000, 5000, 7000] }, say: ['Python stores the list. The places are 0, 1 and 2.'] },
        { line: 2, names: { steps: [3000, 5000, 7000] }, say: ['Start with place 0, and count on to place 1.'] },
      ],
    },
    change: {
      h: 'Change one number',
      story: 'The list has the steps from Monday to Friday. Shi Min wants to show the steps for Monday, but the screen shows the steps for Tuesday.',
      task: 'Change line 2, so that the screen shows the number for Monday.',
      steps: ['Press **Run**. The screen shows 8100, which is the number for Tuesday.', 'Monday is the first value in the list. Change the number in the square brackets on line 2.', 'Run it again.'],
      lines: ['Stores five numbers in a list, from Monday to Friday.', 'Shows the word `Monday:` and one value from the list.'],
      starter: 'steps = [6200, 8100, 4900, 7300, 5600]\nprint("Monday:", steps[1])\n',
      solution: 'steps = [6200, 8100, 4900, 7300, 5600]\nprint("Monday:", steps[0])\n',
      hint: 'The first place in a list is 0, so you need `steps[0]`.',
      help: { IndexError: 'There is no such place in the list. The places are 0, 1, 2, 3 and 4.', SyntaxError: 'Python could not read that line. Only the number in the square brackets needs to change.' },
      check: `row = " ".join(OUT.split()).lower()
assert "steps[" in CODE.replace(" ", ""), "Take the number out of the list, with the name of the list and square brackets."
assert row != "monday: 8100", "It still shows the number for Tuesday. Which place is the first one?"
assert row == "monday: 6200", "It should show: Monday: 6200"
`,
      win: 'The first value is at place 0.',
    },
    order: {
      p: 'The screen should show the steps for the second day, and how many days there are:',
      goal: 'Tuesday: 8100\nDays: 3',
      lines: ['print("Days:", len(steps))', 'print("Tuesday:", steps[2])', 'steps = [6200, 8100, 4900]', 'print("Tuesday:", steps[1])'],
      answer: [2, 3, 0],
      rules: [
        { err: 1, say: 'Python stopped, because nothing is stored under `steps` yet. Which line makes the list?' },
        { has: 'print("Tuesday:", steps[2])', say: '`steps[2]` is the third value, because Python counts from 0. Which line takes out the second value?' },
        { lacks: ['print("Tuesday:", steps[1])', 'print("Days:", len(steps))'], say: 'A line of the screen is missing. Which one?' },
        { say: 'The program runs, but the screen is not right yet. Which line should come first?' },
      ],
      good: 'That works. Place 1 is the second value, and `len` counts the values.',
    },
    write: {
      story: 'Mr Ong walked to three places this week: first to the `park`, then to the `market`, and last to the `library`.',
      task: 'Store the three places in a list called `places`. Then show the first place, the last place, and how many there are.',
      steps: ['Make the list `places`, with `"park"`, `"market"` and `"library"` in this order.', 'Show `First:` and the first value in the list.', 'Show `Last:` and the last value.', 'Show `Places:` and the number of values. Let `len` count them.'],
      starter: '',
      solution: 'places = ["park", "market", "library"]\nprint("First:", places[0])\nprint("Last:", places[2])\nprint("Places:", len(places))\n',
      hint: 'The places in the list are 0, 1 and 2. The first line to show is `print("First:", places[0])`.',
      help: { IndexError: 'There is no such place in the list. With three values, the places are 0, 1 and 2.', SyntaxError: 'Python could not read that line. A list needs square brackets, with a comma between the values.', NameError: 'Python looked up a name, but nothing is stored under it. Words in the list, such as `"park"`, need quotation marks.', TypeError: 'Check the brackets. A list uses square brackets, `[ ]`. `print` and `len` use round ones, `( )`.' },
      check: `mine = globals().get("places")
assert mine is not None, "Nothing is stored under places yet. Look at step 1."
assert isinstance(mine, list), "places should be a list. Put square brackets around the three values."
assert [str(x).strip().lower() for x in mine] == ["park", "market", "library"], "The list should have park, market and library, in this order. Each one needs its own quotation marks."
rows = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
assert rows, "The list is right. Now show the first place. Look at step 2."
assert "first: park" in rows, "It should show: First: park. Which place in the list is the first?"
assert "last: library" in rows, "It should show: Last: library. Which place in the list is the last?"
assert "places: 3" in rows, "It should show: Places: 3"
assert "len(places)" in CODE.replace(" ", ""), "Let Python count the values, with len(places)."
assert "places[" in CODE.replace(" ", ""), "Take the values out of the list, with places and square brackets."
`,
      win: 'One name holds three values, and you can still reach each one.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'days = ["Mon", "Tue", "Wed"]\nprint(days[1])', opts: ['Tue', 'Mon', 'Wed', '1'],
          say: 'Place 0 is `Mon`, and place 1 is `Tue`.',
          wrong: ['`Mon` is the first value, and its place is 0.', '`Wed` is at place 2.', 'The 1 is the place. Python shows the value that is there.'] },
        { q: 'A list has 7 values. What is the place of the last one?', opts: ['6', '7', '8', '1'],
          say: 'The places are 0, 1, 2, 3, 4, 5 and 6. That is seven places.',
          wrong: ['The length is 7, but the places start from 0, so there is no place 7.', 'The last place is one **less** than the length, not one more.', 'Place 1 is the second value.'] },
        { q: 'Which line stores a list?', mono: 1, opts: ['steps = [5, 8, 3]', 'steps = "5, 8, 3"', 'steps[5, 8, 3]', 'steps = [5 8 3]'],
          say: 'A list has square brackets around it, and commas between the values.',
          wrong: ['The quotation marks make this one piece of text.', 'Without `=`, this line does not store anything.', 'The commas between the values are missing, so Python cannot read the line.'] },
      ],
    },
  },

  21: {
    title: 'Visit every value',
    know: 'A list keeps many values under one name. `for lap in range(3):` repeats the lines below it, with a new number each time.',
    after: 'run the same lines for every value in a list',
    problem: {
      h: 'A line for every day',
      p: ['Mr Ong wants to see each number on a line of its own. This program writes a line for every place in the list.', 'After a month, the list will have 30 values, and the program would need 30 of these lines.'],
      code: 'steps = [6200, 8100, 4900]\nprint(steps[0])\nprint(steps[1])\nprint(steps[2])',
      sign: '6200\n8100\n4900',
      then: 'You will use a loop that goes through the list by itself.',
    },
    walk: {
      p: 'You know `for` with `range`. This time, a list comes after `in`. Watch the value of `count`.',
      code: 'steps = [6200, 8100, 4900]\nfor count in steps:\n    print(count)',
      steps: [
        { line: 1, names: { steps: [6200, 8100, 4900] }, say: ['Python stores the list.'] },
        { line: 2, names: { steps: [6200, 8100, 4900], count: 6200 }, say: ['Python takes the **first value** from the list and stores it under the name `count`.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], count: 6200 }, out: '6200', say: ['The line inside the loop shows `count`.'] },
        { line: 2, names: { steps: [6200, 8100, 4900], count: 8100 }, say: ['Python goes back up and takes the next value.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], count: 8100 }, out: '8100', say: ['The same line runs, with the new value.'] },
        { line: 2, names: { steps: [6200, 8100, 4900], count: 4900 }, say: ['Now the third value.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], count: 4900 }, out: '4900', say: ['The last value is on the screen.'] },
        { line: 2, names: { steps: [6200, 8100, 4900], count: 4900 }, say: ['The list has no more values, so the loop ends.'] },
      ],
      then: {
        p: 'You can put an `if` inside the loop. The line that belongs to the `if` then has **eight** spaces: four for the loop, and four more for the `if`. This program shows only the days with 8000 steps or more.',
        code: 'steps = [6200, 8100]\nfor count in steps:\n    if count >= 8000:\n        print(count)',
        steps: [
          { line: 1, names: { steps: [6200, 8100] }, say: ['There are two values this time.'] },
          { line: 2, names: { steps: [6200, 8100], count: 6200 }, say: ['`count` is 6200.'] },
          { line: 3, names: { steps: [6200, 8100], count: 6200 }, say: ['Is 6200 more than or equal to 8000? No, so Python does not run line 4 this time.'] },
          { line: 2, names: { steps: [6200, 8100], count: 8100 }, say: ['Back to the loop. `count` is now 8100.'] },
          { line: 3, names: { steps: [6200, 8100], count: 8100 }, say: ['Is 8100 more than or equal to 8000? Yes.'] },
          { line: 4, names: { steps: [6200, 8100], count: 8100 }, out: '8100', say: ['So line 4 runs.'] },
          { line: 2, names: { steps: [6200, 8100], count: 8100 }, say: ['There are no more values, so the loop ends.'] },
        ],
      },
      key: ['`for count in steps:` takes the values one at a time, from first to last.', 'The name after `for` holds **one value**. The name after `in` is the **whole list**.', 'It works for a list of any length.'],
    },
    predict: {
      p: 'There is an `if` inside this loop.',
      q: 'What will the screen show?',
      code: 'steps = [4000, 9000, 6500]\nfor count in steps:\n    if count >= 6000:\n        print(count)',
      options: [
        { out: '9000\n6500', ok: 1, say: 'Python tests each value. 4000 is too small, and the other two are not.' },
        { out: '4000\n9000\n6500', say: 'The loop visits all three values, but the `if` decides which ones appear. 4000 is less than 6000.' },
        { out: '9000', say: '9000 is the first value that passes the test, but the loop goes on to 6500 after it.' },
        { out: '4000', say: 'This is the only value that does **not** pass the test.' },
      ],
      steps: [
        { line: 1, names: { steps: [4000, 9000, 6500] }, say: ['Python stores the list.'] },
        { line: 2, names: { steps: [4000, 9000, 6500], count: 4000 }, say: ['The first value.'] },
        { line: 3, names: { steps: [4000, 9000, 6500], count: 4000 }, say: ['Is 4000 more than or equal to 6000?'] },
        { line: 2, names: { steps: [4000, 9000, 6500], count: 9000 }, say: ['The second value.'] },
        { line: 3, names: { steps: [4000, 9000, 6500], count: 9000 }, say: ['Is 9000 more than or equal to 6000?'] },
        { line: 4, names: { steps: [4000, 9000, 6500], count: 9000 }, say: ['The test was `True`, so this line runs.'] },
        { line: 2, names: { steps: [4000, 9000, 6500], count: 6500 }, say: ['The loop goes on to the third value.'] },
        { line: 3, names: { steps: [4000, 9000, 6500], count: 6500 }, say: ['Is 6500 more than or equal to 6000?'] },
        { line: 4, names: { steps: [4000, 9000, 6500], count: 6500 }, say: ['This line runs again.'] },
        { line: 2, names: { steps: [4000, 9000, 6500], count: 6500 }, say: ['There are no more values, so the loop ends.'] },
      ],
    },
    change: {
      h: 'Change one word',
      story: 'Shi Min wants a line for each day. Her program shows five lines, but every line has the whole list on it.',
      task: 'Change **one word** on line 3, so that each line shows one number.',
      steps: ['Press **Run** and look at one line of the screen.', 'Look at line 2. Which name holds one value, and which one is the whole list?', 'Change the name on line 3, and run it again.'],
      lines: ['Stores five numbers in a list.', 'Takes the values from the list, one at a time.', 'Shows something for each value.'],
      starter: 'steps = [6200, 8100, 4900, 7300, 5600]\nfor count in steps:\n    print(steps)\n',
      solution: 'steps = [6200, 8100, 4900, 7300, 5600]\nfor count in steps:\n    print(count)\n',
      hint: '`count` holds one value at a time. Show `count`, not `steps`.',
      help: { NameError: 'Python does not know that name. The names in this program are `steps` and `count`.', SyntaxError: 'Python could not read that line. Only one word on line 3 needs to change.', IndentationError: 'Line 3 needs four spaces in front, because it belongs to the loop.' },
      check: `rows = [x.strip() for x in OUT.splitlines() if x.strip()]
assert not any("[" in x for x in rows), "Each line still shows the whole list. Which name on line 2 holds one value?"
assert "count" not in rows, "It shows the word count. Take away the quotation marks, so that Python looks up the value."
assert rows == ["6200", "8100", "4900", "7300", "5600"], "It should show the five numbers in the list, one on each line."
`,
      win: 'The loop went through the list by itself. It would work just as well for 30 days.',
    },
    order: {
      p: 'The screen shows where Mr Ong should walk today:',
      goal: 'Walk to park\nWalk to market\nGo home',
      lines: ['    print("Walk to", places)', 'print("Go home")', 'for place in places:', '    print("Walk to", place)', 'places = ["park", "market"]'],
      answer: [4, 2, 3, 1],
      rules: [
        { err: 1, lacks: ['places = ["park", "market"]'], say: 'Python stopped, because nothing is stored under `places` yet. Which line makes the list?' },
        { err: 1, lacks: ['for place in places:'], say: 'Python stopped at a line with spaces in front. It must belong to a line that ends with a colon.' },
        { err: 1, say: 'Python stopped. Make the list first, then write the `for` line. The line with spaces goes straight below it.' },
        { has: '    print("Walk to", places)', say: 'One line shows `places`, which is the whole list. Use the line that shows one place.' },
        { lacks: ['print("Go home")'], say: 'The walk is right, but Mr Ong does not know how it ends.' },
        { say: 'The program runs, but the screen is not right yet. When should he go home?' },
      ],
      good: 'That works. `place` is one value, and `places` is the list.',
    },
    write: {
      story: 'Mr Ong wants to walk 7000 steps or more each day. The list with his steps for a week is already there.',
      task: 'Go through the list. For each day with 7000 steps or more, show `Good day`. For the other days, show `Short day`.',
      steps: ['Below the list, write a `for` line that takes each value from `steps`. Use the name `count`.', 'Inside the loop, with four spaces, test if `count` is 7000 or more.', 'Show `Good day` if it is. That line needs eight spaces.', 'Add an `else:` with four spaces, and show `Short day` below it with eight.'],
      starter: 'steps = [6200, 8100, 4900, 7300, 10200, 5300, 7000]\n',
      solution: 'steps = [6200, 8100, 4900, 7300, 10200, 5300, 7000]\nfor count in steps:\n    if count >= 7000:\n        print("Good day")\n    else:\n        print("Short day")\n',
      hint: 'The first two new lines are `for count in steps:` and, with four spaces, `if count >= 7000:`.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if` and `else` have four, because they are in the loop. The lines that show something have eight.', SyntaxError: 'Python could not read that line. Check for a colon after the `for` line, the `if` line and `else`.', TypeError: 'Python cannot compare a whole list with a number. Test `count`, which is one value.', NameError: 'Python looked up a name, but nothing is stored under it. Check that `count` has the same spelling everywhere.' },
      check: `rows = [x.strip().lower() for x in OUT.splitlines() if x.strip()]
assert rows, "The screen is empty. Look at step 1."
assert CODE.lower().count("good day") == 1 and CODE.lower().count("short day") <= 1, "Write each message only once, inside the loop."
assert "short day" in rows, "Now show Short day for the other days. Look at step 4."
assert len(rows) == 7, "There are 7 days, so the screen should show 7 lines. It shows " + str(len(rows)) + ". Check the spaces in front of if and else."
assert rows[6] == "good day", "The last day has exactly 7000 steps, so it is a good day. Check the sign in the test."
assert rows == ["short day", "good day", "short day", "good day", "good day", "short day", "good day"], "The messages are not right yet. The first day has 6200 steps, so it is a short day."
`,
      win: 'Python visited seven values and tested each one. The last day has exactly 7000 steps, and it counts.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'for name in ["Ali", "Bo"]:\n    print("Hi")', opts: ['Hi, two times', 'Hi Ali, and then Hi Bo', 'Ali, and then Bo', 'Hi, only once'],
          say: 'The list has two values, so the line runs twice. It does not use `name`.',
          wrong: ['The line shows only `Hi`. For the names, it should be `print("Hi", name)`.', '`name` holds each value, but the line does not show it.', 'The line runs once for each value, and there are two.'] },
        { q: 'What is the first value of `n` in this program?', code: 'for n in [12, 5, 9]:\n    print(n)', opts: ['12', '0', '5', '[12, 5, 9]'],
          say: 'The loop takes the values from the list, starting with the first.',
          wrong: ['`range` starts from 0. Here, the values come from the list.', '5 is the second value.', '`n` holds one value at a time, not the whole list.'] },
        { q: 'A list called `marks` has 40 values. You want to show each one. Which first line is right?', mono: 1, opts: ['for mark in marks:', 'for marks in mark:', 'for mark in 40:', 'if mark in marks:'],
          say: 'The new name comes after `for`, and the list comes after `in`.',
          wrong: ['The two names have changed places. The list must come after `in`.', 'Python cannot go through a number. Give it the list.', 'An `if` line does not repeat anything.'] },
      ],
    },
  },

  22: {
    title: 'Count and add up',
    know: '`total = total + 6` adds 6 to what is stored under `total`. `for count in steps:` visits every value in a list.',
    after: 'find the total of a list, or count some of its values',
    problem: {
      h: 'How many steps in all?',
      p: ['Mr Ong wants to know how many steps he took in three days. This program adds the three numbers by their places.', 'It is right today. Tomorrow there will be a fourth number in the list, and the program will leave it out.'],
      code: 'steps = [6200, 8100, 4900]\ntotal = steps[0] + steps[1] + steps[2]\nprint(total)',
      sign: '19200',
      then: 'You will start with 0, and add each value as the loop visits it.',
    },
    walk: {
      p: 'You have seen every one of these lines before. Watch how `total` grows.',
      code: 'steps = [6200, 8100, 4900]\ntotal = 0\nfor count in steps:\n    total = total + count\nprint(total)',
      steps: [
        { line: 1, names: { steps: [6200, 8100, 4900] }, say: ['Python stores the list.'] },
        { line: 2, names: { steps: [6200, 8100, 4900], total: 0 }, say: ['Nothing has been added yet, so the total starts at 0. This line comes **before** the loop.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], total: 0, count: 6200 }, say: ['The loop takes the first value.'] },
        { line: 4, names: { steps: [6200, 8100, 4900], total: 6200, count: 6200 }, say: ['0 + 6200 is 6200. Python stores it as the new total.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], total: 6200, count: 8100 }, say: ['The second value.'] },
        { line: 4, names: { steps: [6200, 8100, 4900], total: 14300, count: 8100 }, say: ['6200 + 8100 is 14300.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], total: 14300, count: 4900 }, say: ['The third value.'] },
        { line: 4, names: { steps: [6200, 8100, 4900], total: 19200, count: 4900 }, say: ['14300 + 4900 is 19200.'] },
        { line: 3, names: { steps: [6200, 8100, 4900], total: 19200, count: 4900 }, say: ['There are no more values, so the loop ends.'] },
        { line: 5, names: { steps: [6200, 8100, 4900], total: 19200, count: 4900 }, out: '19200', say: ['This line is after the loop, so it shows the total once.'] },
      ],
      key: ['Before the loop, start with `total = 0`.', 'Inside the loop, add the value: `total = total + count`.', 'After the loop, show the total.', 'To **count** things, add 1 each time and not the value: `days = days + 1`.'],
      scratch: 'This is **set total to 0**, and then **change total by** the value, inside a loop.',
    },
    predict: {
      p: 'This program adds 1, not the number of steps. And it does so only if a test is `True`.',
      q: 'What will the screen show?',
      code: 'steps = [9000, 4000, 8000]\ndays = 0\nfor count in steps:\n    if count >= 8000:\n        days = days + 1\nprint(days)',
      options: [
        { out: '2', ok: 1, say: 'Two of the values are 8000 or more, so Python adds 1 two times.' },
        { out: '3', say: 'The loop visits three values, but Python adds 1 only if the test is `True`. 4000 is too small.' },
        { out: '17000', say: 'That is 9000 + 8000. Line 5 adds 1, not `count`, so the program counts the days.' },
        { out: '1', say: '8000 is equal to 8000, and `>=` accepts it. So two days pass the test.' },
      ],
      steps: [
        { line: 1, names: { steps: [9000, 4000, 8000] }, say: ['Python stores the list.'] },
        { line: 2, names: { steps: [9000, 4000, 8000], days: 0 }, say: ['No days have been counted yet.'] },
        { line: 3, names: { steps: [9000, 4000, 8000], days: 0, count: 9000 }, say: ['The first value.'] },
        { line: 4, names: { steps: [9000, 4000, 8000], days: 0, count: 9000 }, say: ['Is 9000 more than or equal to 8000? Yes.'] },
        { line: 5, names: { steps: [9000, 4000, 8000], days: 1, count: 9000 }, say: ['`days` is now 1.'] },
        { line: 3, names: { steps: [9000, 4000, 8000], days: 1, count: 4000 }, say: ['The second value.'] },
        { line: 4, names: { steps: [9000, 4000, 8000], days: 1, count: 4000 }, say: ['Is 4000 more than or equal to 8000? No.'] },
        { line: 3, names: { steps: [9000, 4000, 8000], days: 1, count: 8000 }, say: ['The third value.'] },
        { line: 4, names: { steps: [9000, 4000, 8000], days: 1, count: 8000 }, say: ['Is 8000 more than or equal to 8000? Yes, because the two are equal.'] },
        { line: 5, names: { steps: [9000, 4000, 8000], days: 2, count: 8000 }, say: ['Python adds 1 again.'] },
        { line: 3, names: { steps: [9000, 4000, 8000], days: 2, count: 8000 }, say: ['There are no more values.'] },
        { line: 6, names: { steps: [9000, 4000, 8000], days: 2, count: 8000 }, say: ['Python shows what is stored under `days`.'] },
      ],
    },
    change: {
      story: 'Shi Min typed the program from memory. The screen should show 32100 for the five days, but it shows 5600.',
      task: 'Change line 4, so that each value is **added** to the total.',
      steps: ['Press **Run**. The number 5600 is the last value in the list.', 'Line 4 puts each value in place of the old total. Change it, so that it adds the value to the old total.', 'Run it again. The total should be 32100.'],
      lines: ['Stores five numbers in a list.', 'The total starts at 0.', 'Takes the values from the list, one at a time.', 'Stores the value as the total.', 'After the loop, shows the total.'],
      starter: 'steps = [6200, 8100, 4900, 7300, 5600]\ntotal = 0\nfor count in steps:\n    total = count\nprint(total)\n',
      solution: 'steps = [6200, 8100, 4900, 7300, 5600]\ntotal = 0\nfor count in steps:\n    total = total + count\nprint(total)\n',
      hint: 'The right side needs the old total and the value: `total + count`.',
      help: { NameError: 'Python does not know that name. The names in this program are `steps`, `total` and `count`.', TypeError: 'Python cannot add a whole list to a number. Add `count`, which is one value.', SyntaxError: 'Python could not read that line. It should have the same shape as `total = total + 6`.' },
      check: `rows = [x.strip() for x in OUT.splitlines() if x.strip()]
assert len(rows) == 1, "It should show one number, after the loop. Keep line 5 without spaces in front."
assert rows != ["5600"], "It still shows the last value. Line 4 should use the old total as well."
assert rows != ["5"], "It adds 1 each time, so it counts the days. Add count, not 1."
assert rows == ["32100"], "The total of the five values is 32100. Your program shows " + rows[0] + "."
`,
      win: 'The total is right now, and it will stay right if you add more days to the list.',
    },
    order: {
      p: 'Mr Ong drinks tea after his walks. The screen should show how many cups he had in three days:',
      goal: 'Cups: 6',
      lines: ['    total = total + cup', 'cups = [2, 3, 1]', 'print("Cups:", total)', '    total = 0', 'for cup in cups:', 'total = 0'],
      answer: [1, 5, 4, 0, 2],
      rules: [
        { has: '    total = 0', always: 1, say: 'One line sets the total back to 0 **inside** the loop, so the cups that were counted are lost. Use the line that has no spaces in front.' },
        { err: 1, lacks: ['cups = [2, 3, 1]', 'total = 0'], say: 'Python stopped at a name that has nothing stored under it. The list and the first total must come before the loop.' },
        { err: 1, lacks: ['for cup in cups:'], say: 'Python stopped at a line with spaces in front. It must belong to a line that ends with a colon.' },
        { err: 1, say: 'Python stopped. Store the list and the first total, and then write the `for` line, with the line that adds straight below it.' },
        { lacks: ['print("Cups:", total)'], say: 'Python has the total, but the screen is empty. Which line shows it?' },
        { say: 'The program runs, but the total is not right yet. The line that shows it should come after the loop.' },
      ],
      good: 'That works. Start at 0, add inside the loop, and show the total after it.',
    },
    write: {
      story: 'The watch also saves how many minutes Mr Ong walks each day. The list for five days is already there. On Wednesday he stayed at home.',
      task: 'Show the total number of minutes, and then on how many days he went for a walk.',
      steps: ['Below the list, store 0 under `total`, and 0 under `days`.', 'Write a loop that takes each value from `minutes`. Use the name `time`.', 'Inside the loop, add `time` to `total`. If `time` is more than 0, also add 1 to `days`.', 'After the loop, show `Total:` with the total, and `Days:` with the number of days.'],
      starter: 'minutes = [30, 45, 0, 60, 20]\n',
      solution: 'minutes = [30, 45, 0, 60, 20]\ntotal = 0\ndays = 0\nfor time in minutes:\n    total = total + time\n    if time > 0:\n        days = days + 1\nprint("Total:", total)\nprint("Days:", days)\n',
      hint: 'The loop has three lines inside: `total = total + time`, then `if time > 0:`, and below it `days = days + 1` with eight spaces.',
      help: { IndentationError: 'Check the spaces at the start of the lines. Lines in the loop have four. The line that belongs to the `if` has eight.', SyntaxError: 'Python could not read that line. Check for a colon after the `for` line and the `if` line.', NameError: 'Python looked up a name, but nothing is stored under it. Store 0 under `total` and under `days` before the loop.', TypeError: 'Python cannot add a whole list to a number. Add `time`, which is one value.' },
      check: `rows = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
assert rows, "The screen is empty. Do the steps one at a time, and show the total first."
assert any(x.startswith("total:") for x in rows), "Show the word Total: and the total."
assert len([x for x in rows if x.startswith("total:")]) == 1, "The total appears more than once. Put that line after the loop, with no spaces in front."
assert "total: 155" in rows, "The total should be 155. Start at 0 before the loop, and add each value inside it."
assert any(x.startswith("days:") for x in rows), "The total is right. Now count the days, and show Days: with the number."
assert "days: 5" not in rows, "It counts all five days, but on one day he walked 0 minutes. Test if time is more than 0."
assert "days: 155" not in rows, "To count the days, add 1 each time, not the minutes."
assert "days: 4" in rows, "He walked on 4 days. Check where days starts, and when you add 1 to it."
assert "for" in CODE, "Use a loop, so that the program works for any list."
`,
      win: 'One loop did two jobs. It added up the minutes, and counted the days.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'total = 10\nfor n in [1, 2]:\n    total = total + n\nprint(total)', opts: ['13', '3', '12', '10'],
          say: 'The total starts at 10. Then Python adds 1, and then 2.',
          wrong: ['This total starts at 10, not at 0.', 'The loop adds both values, first 1 and then 2.', 'The loop changes `total` twice before the program shows it.'] },
        { q: 'How many lines does this program show?', code: 'total = 0\nfor n in [5, 5, 5]:\n    total = total + n\n    print(total)', opts: ['3', '1', '15', '5'],
          say: 'The `print` line has four spaces, so it is in the loop. It shows 5, 10 and 15.',
          wrong: ['For one line, `print(total)` should have no spaces in front.', '15 is the last number that it shows, not the number of lines.', 'The list has three values, so the lines inside run three times.'] },
        { q: 'Why does `total = 0` come before the loop?', opts: ['The first sum needs a value for total', 'The first value in every list must be 0', 'It empties the list before the loop starts', 'It tells the loop to begin at place 0'],
          say: 'The first time that `total = total + n` runs, Python looks up `total`. Something must be stored there.',
          wrong: ['A list can start with any value.', 'It stores 0 under `total`. The list does not change.', 'The loop always begins with the first value. This line does not control it.'] },
      ],
    },
  },

  23: {
    title: 'Send an answer back',
    know: 'A function is a group of lines with a name. You can give it a value: `star_jumps(10)`.',
    after: 'write a function that works something out and gives the answer back',
    problem: {
      h: 'The answer is on the screen, but the program cannot use it',
      p: ['Mr Ong walked for 2 hours and 15 minutes. Shi Min has a function that changes hours into minutes, and it shows 120.', 'Now she wants to add the 15 minutes. She can read the 120 on the screen, but her program cannot. The function only **showed** the number, and did not give it back.'],
      code: 'def to_minutes(hours):\n    print(hours * 60)\n\nto_minutes(2)',
      sign: '120',
      then: 'You will write a function that hands its answer to the program.',
    },
    walk: {
      p: 'There is a new word on line 2. Watch what happens to the answer.',
      code: 'def to_minutes(hours):\n    return hours * 60\n\ntime = to_minutes(2)\nprint(time + 15)',
      steps: [
        { line: 1, names: {}, say: ['This makes a function called `to_minutes`, which will be given a value.'] },
        { line: 4, names: { hours: 2 }, say: ['Python starts with the right side. It runs `to_minutes` with the value 2. The left side has to wait for the answer.'] },
        { line: 2, names: { time: 120 }, say: ['Python works out 2 × 60. `return` **sends 120 back** to line 4, where the function was used.', 'Now line 4 can finish. It stores 120 under the name `time`. Nothing is on the screen yet.'] },
        { line: 5, names: { time: 120 }, out: '135', say: ['The program can use the answer. 120 + 15 is 135.'] },
      ],
      then: {
        p: 'A function can do more work before it sends the answer back. This one has the loop from the last lesson inside it. It adds up any list.',
        code: 'def add_up(steps):\n    total = 0\n    for count in steps:\n        total = total + count\n    return total\n\nweekend = add_up([5000, 3000])\nprint(weekend)',
        steps: [
          { line: 1, names: {}, say: ['This makes a function called `add_up`. It will be given a list.'] },
          { line: 7, names: { steps: [5000, 3000] }, say: ['Python runs `add_up`. The list goes in under the name `steps`.'] },
          { line: 2, names: { steps: [5000, 3000], total: 0 }, say: ['The total starts at 0.'] },
          { line: 3, names: { steps: [5000, 3000], total: 0, count: 5000 }, say: ['The first value.'] },
          { line: 4, names: { steps: [5000, 3000], total: 5000, count: 5000 }, say: ['0 + 5000 is 5000.'] },
          { line: 3, names: { steps: [5000, 3000], total: 5000, count: 3000 }, say: ['The second value.'] },
          { line: 4, names: { steps: [5000, 3000], total: 8000, count: 3000 }, say: ['5000 + 3000 is 8000.'] },
          { line: 3, names: { steps: [5000, 3000], total: 8000, count: 3000 }, say: ['There are no more values, so the loop ends.'] },
          { line: 5, names: { weekend: 8000 }, say: ['`return` sends 8000 back to line 7, which stores it under `weekend`. The names inside the function are gone.', 'This line has only four spaces, because it comes after the loop.'] },
          { line: 8, names: { weekend: 8000 }, out: '8000', say: ['The program shows the answer.'] },
        ],
      },
      key: ['`return` sends a value back to the line that used the function.', '`print` shows a value to a person. `return` gives a value to the program.', '`return` also ends the function. Lines after it do not run.', 'Store the answer, or use it straight away. If you do neither, it is lost.'],
      scratch: 'The blocks that you make in Scratch cannot send a value back, so this is new.',
    },
    predict: {
      p: 'Look closely at line 4. What happens to the answer?',
      q: 'What will the screen show?',
      code: 'def add_five(number):\n    return number + 5\n\nadd_five(10)\nprint("Done")',
      options: [
        { out: 'Done', ok: 1, say: 'The function sends 15 back, but line 4 does not store it or show it. So the 15 is lost.' },
        { out: '15\nDone', say: '`return` sends 15 back to line 4, but does not show it. For that, line 4 should be `print(add_five(10))`.' },
        { out: '15', say: '`return` does not show anything. And it ends only the function, so the program goes on to line 5.' },
        { t: 'An error message, because nothing uses the 15', say: 'Python does not mind. The answer is lost, and the program goes on.' },
      ],
      steps: [
        { line: 1, names: {}, say: ['This makes a function called `add_five`.'] },
        { line: 4, names: { number: 10 }, say: ['Python runs the function with the value 10.'] },
        { line: 2, names: { number: 10 }, say: ['Python works out 15 and sends it back to line 4. Does line 4 store it or show it?'] },
        { line: 5, names: {}, say: ['The function has ended, and the program goes on.'] },
      ],
    },
    change: {
      h: 'Change one word',
      story: 'Mr Ong wants to walk 500 steps more each day. The function works out the new number, but the last line of the screen says `Tomorrow: None`. **None** is what Python has when a function sends nothing back.',
      task: 'Change line 2, so that the function sends its answer back. The screen should show only `Tomorrow: 6700`.',
      steps: ['Press **Run** and read the two lines.', 'On line 2, put `return` in place of `print`. You do not need brackets after `return`.', 'Run it again.'],
      lines: ['Makes a function that will be given a number of steps.', 'Works out 500 more, and shows it.', 'Runs the function with 6200, and stores what it sends back.', 'Shows the word `Tomorrow:` and what was stored.'],
      starter: 'def next_goal(steps):\n    print(steps + 500)\n\ntomorrow = next_goal(6200)\nprint("Tomorrow:", tomorrow)\n',
      solution: 'def next_goal(steps):\n    return steps + 500\n\ntomorrow = next_goal(6200)\nprint("Tomorrow:", tomorrow)\n',
      hint: 'Line 2 becomes `return steps + 500`, with four spaces in front.',
      help: { SyntaxError: 'Python could not read that line. It should be `return`, a space, and then the sum.', IndentationError: 'Line 2 needs four spaces in front, because it belongs to the function.', NameError: 'Python does not know that name. Check the spelling of `return`: it has no quotation marks and no capital letters.' },
      check: `rows = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
assert "tomorrow: none" not in rows, "It still says None, so the function sends nothing back. Use return on line 2."
assert "tomorrow: 6700" in rows, "The last line should be: Tomorrow: 6700"
assert len(rows) == 1, "The answer is right, but 6700 also appears on a line of its own. The function should send it back, and not show it."
assert next_goal(100) == 600, "The function should work for any number. For 100 steps, it should send back 600."
`,
      win: 'The function sends the answer back, and the program decides what to do with it.',
    },
    order: {
      p: 'Mr Ong walks to the market and home again, so the program doubles the steps:',
      goal: 'There and back: 1800',
      lines: ['    return steps * 2', 'print("There and back:", both)', '    print(steps * 2)', 'def double(steps):', 'both = double(900)'],
      answer: [3, 0, 4, 1],
      rules: [
        { always: 1, has: '    print(steps * 2)', say: 'One line shows the answer and does not send it back. The program needs only the line with `return`.' },
        { err: 1, lacks: ['def double(steps):'], say: 'Python stopped. The program needs a `def` line, which makes the function.' },
        { err: 1, lacks: ['    return steps * 2'], say: 'Python stopped. The `def` line needs a line below it that sends the answer back.' },
        { err: 1, lacks: ['both = double(900)'], say: 'Python stopped, because nothing is stored under `both`. Which line stores the answer?' },
        { err: 1, say: 'Python stopped. Make the function first, then use it and store the answer, and then show it.' },
        { lacks: ['print("There and back:", both)'], say: 'The program has the answer, but the screen is empty. Which line shows it?' },
        { say: 'The program runs, but the screen is not right yet. Compare the two screens.' },
      ],
      good: 'That works. The function sends 1800 back, the next line stores it, and the last line shows it.',
    },
    write: {
      story: 'The average tells Mr Ong how many steps he takes on a normal day. To find it, add up all the numbers, and then divide by how many there are.',
      task: 'Write a function called `average` that is given a list and sends the average back. Then use it to show `Average: 7000.0` for the three days 6000, 8000 and 7000.',
      steps: ['Write a `def` line for `average`, with `numbers` in the brackets.', 'Inside, add up the values of `numbers`. You can copy the shape of `add_up` in step 2 of this lesson.', 'After the loop, send back `total / len(numbers)`.', 'Below the function, show `Average:` and `average([6000, 8000, 7000])`.'],
      starter: '',
      solution: 'def average(numbers):\n    total = 0\n    for number in numbers:\n        total = total + number\n    return total / len(numbers)\n\nprint("Average:", average([6000, 8000, 7000]))\n',
      hint: 'Inside the function there are four lines: `total = 0`, the `for` line, the line that adds, and the `return` line. The `return` line is level with `for`.',
      help: { IndentationError: 'Check the spaces at the start of the lines. Lines in the function have four. The line in the loop has eight.', SyntaxError: 'Python could not read that line. Check for a colon after the `def` line and the `for` line, and count the brackets.', NameError: 'Python looked up a name, but nothing is stored under it. Check the spelling of `numbers` and `total`.', TypeError: 'A value does not fit. Add one value at a time, not the whole list. Give `average` one list, with square brackets around the numbers.' },
      check: `assert callable(globals().get("average")), "There is no function called average yet. Look at step 1."
def ask_(values):
    try:
        return average(values)
    except TypeError:
        raise AssertionError("The function should be given one thing, a list. Look at step 1.")
got = ask_([2, 4])
assert got is not None, "The function sends nothing back. It needs a line with return. Look at step 3."
assert got != 6, "It sends back the total. Divide it by how many values there are: len(numbers)."
assert got != 1, "It stops after the first value, because return ends the function. Put return after the loop, with four spaces."
assert got == 3, "The average of 2 and 4 is 3. Your function sends back " + str(got) + "."
assert ask_([5]) == 5 and ask_([1, 2, 3, 6]) == 3, "It should work for a list of any length. Divide by len(numbers), not by a fixed number."
row = " ".join(OUT.split()).lower()
assert row, "The function works. Now use it, and show the answer. Look at step 4."
assert row == "average: 7000.0", "The screen should show: Average: 7000.0"
`,
      win: 'It was tested with four other lists as well. Dividing with `/` always gives a number with a decimal point, so 7000 appears as 7000.0.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'def add_one(n):\n    return n + 1\n\nx = add_one(4)\nprint(x * 2)', opts: ['10', '5', '8', '9'],
          say: 'The function sends 5 back, and `x` stores it. Then 5 × 2 is 10.',
          wrong: ['5 is what the function sends back. The last line doubles it.', 'That is 4 × 2. The function adds 1 first.', 'That is 4 × 2 + 1. Python adds 1 first here, and doubles the answer after that.'] },
        { q: 'What does `return` do that `print` does not?', opts: ['It gives a value back to the program', 'It shows a value on the screen', 'It stores the value in a list', 'It runs the function once more'],
          say: 'The program can store the value that comes back, or use it in a sum.',
          wrong: ['That is what `print` does.', 'The program must do the storing, with a name and `=`.', '`return` ends the function.'] },
        { q: 'What does this program show?', code: 'def double(n):\n    return n * 2\n    print("Hi")\n\nprint(double(3))', opts: ['6', '6, and then Hi', 'Hi, and then 6', 'Hi'],
          say: '`return` ends the function, so the line below it never runs.',
          wrong: ['The line with `Hi` is after `return`, so Python never reaches it.', 'Python reaches `return` first, and that ends the function.', 'The function sends 6 back, and the last line shows it.'] },
      ],
    },
  },
});

ZERO.together[6] = {
  title: 'The week on a watch',
  uses: 'a list, a for loop, if, totals, and a function with return',
  problem: {
    h: 'Three numbers for the whole week',
    p: ['Mr Ong now has a full week of steps. He wants three things on his watch: the total, the average for one day, and the number of days with 7000 steps or more.', 'For the week in the program below, the screen should look like this:'],
    sign: 'Total: 49000\nAverage: 7000.0\nGood days: 4',
    then: 'The total is needed twice, once to show it and once for the average. So a function can work it out.',
  },
  write: {
    h: 'Build the watch screen',
    story: 'Build the program a little at a time, and run it after every step. The list for the week is already there.',
    task: 'Write a program that shows the total, the average and the good days for the list `week`.',
    steps: ['Below the list, write a function called `add_up`. It is given a list, and sends the total back.', 'Use it for `week`, and store the answer under `total`. Then show `Total:` and the total.', 'Show `Average:`, and the total divided by the number of days. Let `len` count the days.', 'With a loop, count the days with 7000 steps or more. Then show `Good days:` and the number.'],
    starter: 'week = [6200, 8100, 4900, 7300, 10200, 5300, 7000]\n',
    solution: 'week = [6200, 8100, 4900, 7300, 10200, 5300, 7000]\n\ndef add_up(steps):\n    total = 0\n    for count in steps:\n        total = total + count\n    return total\n\ntotal = add_up(week)\nprint("Total:", total)\nprint("Average:", total / len(week))\n\ngood = 0\nfor count in week:\n    if count >= 7000:\n        good = good + 1\nprint("Good days:", good)\n',
    hint: 'The function is the same as `add_up` in lesson 23. The average is `total / len(week)`. For the good days, start at 0 and add 1 inside an `if`.',
    help: { IndentationError: 'Check the spaces at the start of the lines. A line needs four more spaces than the line it belongs to.', SyntaxError: 'Python could not read that line. Check for a colon after `def`, `for` and `if` lines, and count the brackets.', NameError: 'Python looked up a name, but nothing is stored under it. Check the spelling, and check that the value is stored before you use it.', TypeError: 'A value does not fit. If the message says `NoneType`, your function sends nothing back, so check its `return` line.' },
    check: `assert callable(globals().get("add_up")), "There is no function called add_up yet. Look at step 1."
got = add_up([1, 2, 3])
assert got is not None, "The function add_up sends nothing back. It needs a line with return."
assert got != 1, "The function stops after the first value. Put return after the loop, with four spaces in front."
assert got == 6, "For the list [1, 2, 3], add_up should send back 6. It sends back " + str(got) + "."
rows = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
assert "total: 49000" in rows, "The function works. Now show Total: with the total for week, which is 49000. Look at step 2."
assert "average: 7000.0" in rows or "average: 7000" in rows, "Next, show Average: with the total divided by the number of days. It should be 7000.0. Look at step 3."
assert any(x.startswith("good days:") for x in rows), "The total and the average are right. Now count the good days. Look at step 4."
assert "good days: 3" not in rows, "One day has exactly 7000 steps, and it counts as a good day. Check the sign in your test."
assert "good days: 4" in rows and len(rows) == 3, "The screen should show three lines, and the last one should be: Good days: 4"
`,
    win: 'You have used almost everything from this course in one program: a list, loops, a test, totals, and a function that sends its answer back.',
  },
  more: ['Show the difference between the first day and the last day.', 'Ask for a new goal in place of 7000, and count the good days for it.', 'Keep a list of your own for a week, such as hours of sleep, and write a program that tells you something about it.'],
  explain: ['Why does `add_up` use `return` and not `print`?', 'Why do the total and the number of good days both start at 0?', 'What would you have to change for a month of steps?'],
  back: [20, 21, 22, 23],
};
