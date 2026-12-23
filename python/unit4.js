// Unit 4: Name a job. A morning workout in the park.
Object.assign(ZERO.written, {
  14: {
    title: 'Make your own command',
    know: '`print` and `input` are commands that Python already has. Lines with spaces in front belong to the line above them.',
    after: 'give some lines a name, and run them by writing the name',
    problem: {
      h: 'The same moves, written twice',
      p: ['On Saturday mornings, Coach Hana leads a workout in the park. A board shows each move, so that people at the back know what to do.', 'The group warms up before the jog and again after it. Coach Hana wants to add a third move to the warm-up. With this program, she would have to add it in two places, and it is easy to forget one.'],
      code: 'print("Reach up")\nprint("Touch toes")\nprint("Jog")\nprint("Reach up")\nprint("Touch toes")',
      sign: 'Reach up\nTouch toes\nJog\nReach up\nTouch toes',
      then: 'You will write the warm-up **once**, and give it a name.',
    },
    walk: {
      p: 'Lines 1 to 3 give the warm-up a name. The empty line does nothing. It only makes the program easier to read.',
      code: 'def warm_up():\n    print("Reach up")\n    print("Touch toes")\n\nwarm_up()\nprint("Jog")\nwarm_up()',
      steps: [
        { line: 1, say: ['`def` is short for **define**. It says: here is a new command called `warm_up`.', 'Python remembers the two lines below it, but it does not run them yet. The board is still empty.'] },
        { line: 5, say: ['This line has the name and the brackets, so Python **runs** the command. It goes up to the first line inside `warm_up`.'] },
        { line: 2, out: 'Reach up', say: ['This is the first line inside `warm_up`.'] },
        { line: 3, out: 'Touch toes', say: ['This is the last line inside `warm_up`. Python now goes back to where it was, and carries on with the next line.'] },
        { line: 6, out: 'Jog', say: ['Python is back in the main part of the program.'] },
        { line: 7, say: ['The name and the brackets are here again, so Python runs `warm_up` a second time.'] },
        { line: 2, out: 'Reach up', say: ['The same line runs again.'] },
        { line: 3, out: 'Touch toes', say: ['There are no more lines, so the program ends.'] },
      ],
      key: ['`def warm_up():` ends with brackets and a colon. The lines that belong to it have four spaces in front.', '`def` only makes the command. `warm_up()` runs it.', 'Write the `def` part first. Python must know a command before a line can use it.'],
      word: ['function', 'A group of lines with a name. Running it is also called **calling** the function.'],
      scratch: 'This is like **Make a Block**. The `def` line is the "define" block, and `warm_up()` is your new block in the program.',
    },
    predict: {
      p: 'Be careful with the order here. Where does the program start to show something?',
      q: 'What will the board show?',
      code: 'def cool_down():\n    print("Breathe")\n\nprint("Walk")\ncool_down()',
      options: [
        { out: 'Walk\nBreathe', ok: 1, say: 'Lines 1 and 2 only make the command. The first line that shows something is line 4.' },
        { out: 'Breathe\nWalk', say: '`Breathe` is written first, but `def` does not run it. It waits until line 5 uses the name.' },
        { out: 'Breathe\nWalk\nBreathe', say: '`cool_down` runs only once, at line 5. The `def` line makes the command but does not run it.' },
        { out: 'Walk', say: 'Line 5 has the name and the brackets, so it runs the line inside `cool_down`.' },
      ],
      steps: [
        { line: 1, say: ['`def` makes a command called `cool_down`. Does it run line 2 now?'] },
        { line: 4, say: ['This line has no spaces in front, so it is in the main part of the program.'] },
        { line: 5, say: ['The name with brackets runs the command. Python goes up to the line inside it.'] },
        { line: 2, say: ['This is the line inside `cool_down`.'] },
      ],
    },
    change: {
      h: 'Add one line',
      story: 'Here is the program for the board. Coach Hana wants a third move, `Roll shoulders`, at the end of each warm-up.',
      task: 'Add **one** line, so that `Roll shoulders` appears after `Touch toes` both times.',
      steps: ['Press **Run** and read the board.', 'Click at the end of line 3 and press Enter. Add a line that shows `Roll shoulders`. It needs four spaces in front, like the lines above it.', 'Run it again. The new move should appear twice.'],
      lines: ['Makes a new command called `warm_up`.', 'The first line inside `warm_up`.', 'The second line inside `warm_up`.', 'Runs `warm_up`.', 'Shows `Jog`.', 'Runs `warm_up` again.'],
      starter: 'def warm_up():\n    print("Reach up")\n    print("Touch toes")\n\nwarm_up()\nprint("Jog")\nwarm_up()\n',
      solution: 'def warm_up():\n    print("Reach up")\n    print("Touch toes")\n    print("Roll shoulders")\n\nwarm_up()\nprint("Jog")\nwarm_up()\n',
      hint: 'The new line is `print("Roll shoulders")`, with four spaces in front. It goes below `print("Touch toes")`.',
      help: { IndentationError: 'Check the spaces at the start of your new line. It needs four, like the two lines above it.', SyntaxError: 'Python could not read that line. Check for two brackets and two quotation marks.', NameError: 'Python does not know that name. Check that the words in your new line have quotation marks.' },
      check: `rows = [x.strip().lower() for x in OUT.splitlines() if x.strip()]
assert "roll shoulders" in rows, "The board does not show Roll shoulders yet. Look at step 2."
assert CODE.lower().count("roll shoulders") == 1, "It works, but you wrote the new move in more than one place. Write it once, inside warm_up."
assert rows.count("roll shoulders") == 2, "The new move appears only once. Put it inside warm_up, with four spaces in front."
assert rows == ["reach up", "touch toes", "roll shoulders", "jog", "reach up", "touch toes", "roll shoulders"], "The new move is there, but the order has changed. It should come straight after Touch toes."
`,
      win: 'You wrote one line, and the board changed in two places. That is why the warm-up has a name.',
    },
    order: {
      p: 'Coach Hana wants a command called `squat`. The program should use it once, and then show `Rest`:',
      goal: 'Go down\nStand up\nRest',
      lines: ['squat', '    print("Stand up")', 'squat()', 'def squat():', 'print("Rest")', '    print("Go down")'],
      answer: [3, 5, 1, 2, 4],
      rules: [
        { always: 1, has: 'squat', say: 'One line has the name `squat` but no brackets. Without brackets, Python finds the command but does not run it. Take that line out.' },
        { err: 1, lacks: ['def squat():'], say: 'Python stopped. The program needs a `def` line, which makes the command.' },
        { err: 1, lacks: ['    print("Go down")', '    print("Stand up")'], say: 'Python stopped. The `def` line needs the lines that belong to it straight below.' },
        { err: 1, say: 'Python stopped. Put the `def` line first and its two lines straight below it. The line that runs `squat` comes after them.' },
        { lacks: ['squat()'], say: 'The command is made, but nothing runs it. Which line runs it?' },
        { say: 'The program runs, but the board is not right yet. Compare the two boards from the top.' },
      ],
      good: 'That works. The `def` part comes first, and `squat()` runs it.',
    },
    write: {
      story: 'It is a hot morning, so the group stops for water after every move. The board should show these six lines: `Push-ups`, `Drink water`, `Rest`, `Sit-ups`, `Drink water`, `Rest`.',
      task: 'Make a command called `water_break` for the two lines that repeat. Then use it twice.',
      steps: ['Write the line `def water_break():`', 'Below it, write two lines with four spaces in front. They show `Drink water` and `Rest`.', 'Below that, with no spaces, show `Push-ups`, run `water_break`, show `Sit-ups`, and run `water_break` again.'],
      starter: '',
      solution: 'def water_break():\n    print("Drink water")\n    print("Rest")\n\nprint("Push-ups")\nwater_break()\nprint("Sit-ups")\nwater_break()\n',
      hint: 'The first part has the same shape as `warm_up` in step 2. To run your command, write `water_break()` on a line of its own.',
      help: { IndentationError: 'Check the spaces at the start of the lines. The `def` line has none. The two lines that belong to it have four.', SyntaxError: 'Python could not read that line. A `def` line needs brackets and a colon at the end, as in `def warm_up():`.', NameError: 'Python does not know that name. Check that the spelling is the same in the `def` line and in the lines that use it.' },
      check: `rows = [x.strip().lower() for x in OUT.splitlines() if x.strip()]
assert callable(globals().get("water_break")), "There is no command called water_break yet. Look at step 1."
assert rows, "The command is made, but nothing runs it. Look at step 3."
assert "drink water" in rows and "rest" in rows, "The board should show Drink water and Rest. Look at step 2, and check that your program runs water_break()."
assert CODE.lower().count("drink water") == 1, "Write Drink water only once, inside water_break. Then run water_break() twice."
assert rows.count("drink water") == 2 and rows.count("rest") == 2, "Drink water and Rest should each appear twice. Run water_break() after each move."
assert rows == ["push-ups", "drink water", "rest", "sit-ups", "drink water", "rest"], "All the parts are there, but the order is not right. It should be: Push-ups, Drink water, Rest, Sit-ups, Drink water, Rest."
`,
      win: 'You made your own command and used it twice. If Coach Hana wants a longer break, she can change it in one place.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'def hello():\n    print("Hi")', opts: ['Nothing', 'Hi', 'hello', 'An error message'],
          say: 'The program makes a command but never runs it. It needs a line with `hello()`.',
          wrong: ['The line that shows `Hi` belongs to `hello`, and no line runs `hello`.', 'That is only the name of the command.', 'Nothing is wrong with the program. A command may be made and not used.'] },
        { q: 'Which line runs the command `stretch`?', mono: 1, opts: ['stretch()', 'def stretch():', 'stretch', 'print("stretch")'],
          say: 'The name with brackets runs the command.',
          wrong: ['This line makes the command. It does not run it.', 'Without brackets, Python finds the command but does not run it.', 'This shows the word `stretch` on the screen.'] },
        { q: 'A program uses the command `lunge()` in four places. You want to change one word that `lunge` shows. How many lines do you change?', opts: ['1', '4', '5', '2'],
          say: 'The word is written once, inside the command. All four places use the new word.',
          wrong: ['The four lines have only the name of the command. The word is not in them.', 'The four lines that use the command stay the same.', 'The `def` line stays the same, because the name has not changed.'] },
      ],
    },
  },

  15: {
    title: 'Give your command a value',
    know: 'A function is a group of lines with a name. `warm_up()` runs the lines that belong to `warm_up`.',
    after: 'write one function that works with different values',
    problem: {
      h: 'Two commands that are almost the same',
      p: ['New members do 10 star jumps, and the others do 20. Coach Hana has made a command for each group.', 'Only the number is different. Next week, a third group wants to do 15, so she would need another command.'],
      code: 'def ten_jumps():\n    print("Star jumps:", 10)\n\ndef twenty_jumps():\n    print("Star jumps:", 20)\n\nten_jumps()\ntwenty_jumps()',
      sign: 'Star jumps: 10\nStar jumps: 20',
      then: 'You will write **one** command, and give it the number each time you use it.',
    },
    walk: {
      p: 'There is now a name inside the brackets on line 1. Watch what Python stores under it.',
      code: 'def star_jumps(count):\n    print("Star jumps:", count)\n\nstar_jumps(10)\nstar_jumps(20)',
      steps: [
        { line: 1, names: {}, say: ['This makes a command called `star_jumps`. The name `count` in the brackets is for a value that will come later.'] },
        { line: 4, names: { count: 10 }, say: ['This line runs `star_jumps` and gives it the value 10. Python stores 10 under the name `count`.'] },
        { line: 2, names: { count: 10 }, out: 'Star jumps: 10', say: ['`count` has no quotation marks, so Python looks it up. It finds 10.'] },
        { line: 5, names: { count: 20 }, say: ['The first run has ended, and its `count` is gone. This line runs `star_jumps` again with 20, so `count` is 20 this time.'] },
        { line: 2, names: { count: 20 }, out: 'Star jumps: 20', say: ['The same line runs, but the value is different.'] },
      ],
      key: ['The name in the brackets of the `def` line is for the value that will come.', 'The value goes in the brackets when you run the function: `star_jumps(15)`.', 'The name works only inside the function. When the function ends, it is gone.'],
      word: ['parameter', 'The name in the brackets of the `def` line, such as `count`.'],
      scratch: 'This is like a block with an **input**. The value goes into the white space on the block.',
    },
    predict: {
      p: 'In this exercise, people step forward with one leg and then the other. The number is for each leg.',
      q: 'What will the board show?',
      code: 'def lunges(count):\n    print("Each leg:", count)\n    print("In all:", count * 2)\n\nlunges(6)',
      options: [
        { out: 'Each leg: 6\nIn all: 12', ok: 1, say: 'Line 5 gives 6 to the function, so `count` is 6 on both lines.' },
        { out: 'Each leg: 6\nIn all: 6', say: 'The first line is right. On the second, Python works out `count * 2`, which is 6 × 2.' },
        { out: 'Each leg: count\nIn all: count * 2', say: '`count` has no quotation marks, so Python looks up its value.' },
        { t: 'An error message, because no line says count = 6', say: 'You do not need such a line. Python stores 6 under `count` when line 5 runs the function.' },
      ],
      steps: [
        { line: 1, names: {}, say: ['This makes a command called `lunges`. It will be given a value.'] },
        { line: 5, names: { count: 6 }, say: ['This runs `lunges` with the value 6. Under which name is it stored?'] },
        { line: 2, names: { count: 6 }, say: ['Python looks up `count`.'] },
        { line: 3, names: { count: 6 }, say: ['Python looks up `count` again, and works out `count * 2`.'] },
      ],
    },
    change: {
      story: 'In a plank, people hold their body straight and still. New members hold it for 20 seconds, and the others for 45. The board shows 20 for everybody.',
      task: 'Change line 2, so that the board shows the number that was given to `plank`.',
      steps: ['Press **Run**. Both lines say 20 seconds.', 'Look at line 1. Under which name is the number stored?', 'On line 2, put that name in place of the 20.'],
      lines: ['Makes a command called `plank`, which will be given a value.', 'Shows words and the number 20.', 'Runs `plank` with the value 20.', 'Runs `plank` with the value 45.'],
      starter: 'def plank(seconds):\n    print("Hold for", 20, "seconds")\n\nplank(20)\nplank(45)\n',
      solution: 'def plank(seconds):\n    print("Hold for", seconds, "seconds")\n\nplank(20)\nplank(45)\n',
      hint: 'The name is `seconds`. Write it without quotation marks, so that Python looks up its value.',
      help: { SyntaxError: 'Python could not read that line. Check for a comma on each side of the name.', NameError: 'Python does not know that name. Use the name that is in the brackets on line 1.', TypeError: 'The brackets on line 1 should have one name in them, because each command below gives one value.' },
      check: `rows = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
assert len(rows) == 2, "The board should show two lines, one for each time that plank runs."
assert rows[1] != "hold for seconds seconds", "It shows the word seconds in place of the number. Take the quotation marks off the name."
assert rows[1] != "hold for 20 seconds", "The second line still says 20. Which name holds the number that was given to plank?"
assert rows[0] != "hold for 45 seconds", "Now both lines say 45. Use the name, not a number."
assert rows == ["hold for 20 seconds", "hold for 45 seconds"], "It should show: Hold for 20 seconds, and then: Hold for 45 seconds."
`,
      win: 'One command now works for both groups, and for any other number of seconds.',
    },
    order: {
      p: 'The board should show two sets of push-ups:',
      goal: 'Push-ups: 5\nPush-ups: 8',
      lines: ['push_ups(8)', '    print("Push-ups:", "count")', 'def push_ups(count):', 'push_ups(5)', '    print("Push-ups:", count)'],
      answer: [2, 4, 3, 0],
      rules: [
        { has: '    print("Push-ups:", "count")', say: 'One line has `"count"` with quotation marks, so it shows the word and not the number. Use the other line.' },
        { err: 1, lacks: ['def push_ups(count):'], say: 'Python stopped. The program needs a `def` line, which makes the command.' },
        { err: 1, lacks: ['    print("Push-ups:", count)'], say: 'Python stopped. The `def` line needs a line below it that shows something.' },
        { err: 1, say: 'Python stopped. Make the command first: the `def` line, with its own line straight below. Then use the command.' },
        { lacks: ['push_ups(5)', 'push_ups(8)'], say: 'The board needs two sets. Run the command twice, with a different number each time.' },
        { say: 'The program runs, but the board is not right yet. Which number comes first?' },
      ],
      good: 'That works. The command is made once and used twice.',
    },
    write: {
      story: 'Coach Hana likes to welcome each person by name. The board should show `Good morning, Siti` and then `Good morning, Ravi`.',
      task: 'Write a function called `greet` that is given a name. Then use it for Siti and for Ravi.',
      steps: ['Write a `def` line for `greet`, with `name` in the brackets.', 'Below it, with four spaces, show `Good morning,` and the value of `name`.', 'With no spaces in front, run `greet` with `"Siti"`, and then with `"Ravi"`.'],
      starter: '',
      solution: 'def greet(name):\n    print("Good morning,", name)\n\ngreet("Siti")\ngreet("Ravi")\n',
      hint: 'The first line is `def greet(name):`. To run it for Siti, write `greet("Siti")`. Her name is text, so it needs quotation marks.',
      help: { IndentationError: 'Check the spaces at the start of the lines. The line that belongs to `def` needs four. The others need none.', SyntaxError: 'Python could not read that line. A `def` line needs brackets with a name inside, and a colon at the end.', NameError: 'Python looked up a name, but nothing is stored under it. Names of people, such as `"Siti"`, need quotation marks.', TypeError: 'The brackets do not match. The `def` line needs one name in its brackets, and each line that runs `greet` gives one value.' },
      check: `import io, contextlib
assert callable(globals().get("greet")), "There is no function called greet yet. Look at step 1."
rows = [" ".join(x.replace(",", ", ").split()).lower() for x in OUT.splitlines() if x.strip()]
assert rows, "The function is made, but nothing runs it. Look at step 3."
seen = io.StringIO()
with contextlib.redirect_stdout(seen):
    try:
        greet("Zul")
    except TypeError:
        raise AssertionError("The brackets of the def line should have one name in them: name.")
assert "zul" in seen.getvalue().lower(), "It should work for any person. Inside greet, use name without quotation marks."
assert "good morning, siti" in rows, "The board should show: Good morning, Siti. Check the words, the comma and step 3."
assert "good morning, ravi" in rows, "The board should also show: Good morning, Ravi. Run greet again with his name."
assert rows == ["good morning, siti", "good morning, ravi"], "The board should show two lines only, with Siti first."
`,
      win: 'It was also tested with a third name, Zul. Your function works for people that you did not think of.',
    },
    check: {
      qs: [
        { q: 'What is the last thing that this program shows?', code: 'def jog(minutes):\n    print("Jog", minutes)\n\njog(5)\njog(3)', opts: ['Jog 3', 'Jog 5', 'Jog minutes', 'Jog 8'],
          say: 'The last line gives 3 to the function, so `minutes` is 3 that time.',
          wrong: ['That is what the first run shows. The second run is given 3.', '`minutes` has no quotation marks, so Python looks up its value.', 'The two runs are separate. Python does not add the values.'] },
        { q: 'This program stops with an error. Why?', code: 'def rest(seconds):\n    print("Rest", seconds)\n\nrest()', opts: ['The last line gives no value for seconds', 'Nothing was stored with seconds = first', 'The def line needs a number, not a name', 'A function must be used at least twice'],
          say: 'The function expects one value, for example `rest(30)`.',
          wrong: ['You do not need such a line. The value comes from the brackets when the function runs.', 'The name on the `def` line is right. The number belongs on the last line.', 'Using it once is fine, or not at all.'] },
        { q: 'You want `sit_ups` to work with any number. Which first line is right?', mono: 1, opts: ['def sit_ups(count):', 'def sit_ups(10):', 'def sit_ups():', 'sit_ups(count):'],
          say: 'The `def` line needs a name for the value that will come.',
          wrong: ['A `def` line needs a name in the brackets. The number comes later, when you run it.', 'With empty brackets, the function cannot be given a value.', 'This line needs `def` at the start to make a function.'] },
      ],
    },
  },
});

ZERO.together[4] = {
  title: 'The workout board',
  uses: 'input, int, sums, and a function with a parameter',
  problem: {
    h: 'Two rounds for any group',
    p: ['Each group does two rounds of star jumps and squats. The second round has 5 more of each.', 'Every group starts with a different number, so the program asks for it. If the coach types 10, the board should look like this:'],
    sign: 'How many? 10\nStar jumps: 10\nSquats: 10\nStar jumps: 15\nSquats: 15',
    then: 'The two rounds have the same shape, so you need to write a round only once.',
  },
  write: {
    h: 'Build the board',
    story: 'Build the program a little at a time, and run it after every step.',
    task: 'Write a function called `one_round`, and use it for both rounds.',
    steps: ['Make a function called `one_round`, with `count` in the brackets. It has two lines. They show `Star jumps:` and `Squats:`, each with the value of `count`.', 'Below the function, ask `How many? ` and store the answer as a number under `start`.', 'Run `one_round` with `start`.', 'Run `one_round` again, with 5 more than `start`.'],
    ask: 1, said: ['10'],
    starter: '',
    solution: 'def one_round(count):\n    print("Star jumps:", count)\n    print("Squats:", count)\n\nstart = int(input("How many? "))\none_round(start)\none_round(start + 5)\n',
    hint: 'You can put a sum in the brackets: `one_round(start + 5)`. Python works it out first, and gives the answer to the function.',
    help: { IndentationError: 'Check the spaces at the start of the lines. The two lines inside `one_round` need four. The others need none.', SyntaxError: 'Python could not read that line. Check for a colon at the end of the `def` line, and count the brackets.', TypeError: 'A value does not fit. Did you turn the answer into a number with `int`? Does `one_round` have one name in its brackets?', NameError: 'Python looked up a name, but nothing is stored under it. Make the function first, and check the spelling of `start` and `count`.' },
    check: `assert callable(globals().get("one_round")), "There is no function called one_round yet. Look at step 1."
assert "still waiting" in play(), "The program does not ask anything yet. Look at step 2."
for n in (10, 3):
    text = play(str(n))
    assert "still waiting" not in text, "It asks more than one question. You need only one."
    rows = [" ".join(x.split()).lower() for x in text.splitlines()[1:] if x.strip()]
    first, both = ["star jumps: " + str(n), "squats: " + str(n)], ["star jumps: " + str(n + 5), "squats: " + str(n + 5)]
    assert rows, "It asks the question and then shows nothing. Look at step 3."
    assert rows[:2] == first, "For the answer " + str(n) + ", the first round should show Star jumps: " + str(n) + " and Squats: " + str(n) + "."
    assert len(rows) > 2, "The first round is right. Now add the second. Look at step 4."
    assert rows[2:4] == both, "For the answer " + str(n) + ", the second round should show " + str(n + 5) + "."
    assert len(rows) == 4, "There should be two rounds, with two lines each."
assert CODE.count("Squats") <= 1, "It works, but the word Squats is written twice. Write it once, inside one_round."
`,
    win: 'It was tested with 10 and with 3. A new move needs only one new line now.',
  },
  more: ['Add a third move to `one_round`, such as sit-ups.', 'Add a third round, with 10 more than the first.', 'Write a function for something that you do often, such as packing your bag for school.'],
  explain: ['What does the `def` line do, and what does it not do?', 'Where does the value of `count` come from?', 'Why is it better to write a round once?'],
  back: [7, 8, 14, 15],
};
