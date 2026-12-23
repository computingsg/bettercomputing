// Unit 3: Decide. Faris works at the ticket counter of a cinema. In Singapore, NC16 films are for people aged 16 and above, and M18 films for 18 and above.
Object.assign(ZERO.written, {
  9: {
    title: 'True or False?',
    know: 'You can store a number under a name, as in `total = 120`, and `print` shows the answer to a sum that has no quotation marks.',
    after: 'compare two values, and say if the answer is `True` or `False`',
    problem: {
      h: 'Old enough for this film?',
      p: ['Faris sells tickets at a cinema. Tonight\'s film is rated **NC16**, so it is only for people aged 16 and above.', 'He asks himself the same question for each person: is their age 16 or more? The answer is always yes or no.'],
      sign: 'NC16: age 16\nand above',
      then: 'You will write that question so that Python can answer it. Python says `True` for yes, and `False` for no.',
    },
    walk: {
      p: 'The person at the counter is 15. Press the button to run one line at a time.',
      code: 'age = 15\nprint(age >= 16)\nprint(age == 15)',
      steps: [
        { line: 1, names: { age: 15 }, say: ['Python stores the number 15 under the name `age`.'] },
        { line: 2, names: { age: 15 }, out: 'False', say: ['`>=` means "is more than, or equal to". Type `>` and then `=`.', 'Python asks: is 15 more than or equal to 16? The answer is no, so it shows `False`.'] },
        { line: 3, names: { age: 15 }, out: 'True', say: ['`==` means "is the same as". Python asks: is the value of `age` the same as 15? It is, so it shows `True`.', 'There are two signs here because one `=` already has a job: it stores a value.'] },
      ],
      then: {
        p: 'The next person is exactly 16. Compare lines 2 and 3 now.',
        code: 'age = 16\nprint(age >= 16)\nprint(age > 16)',
        steps: [
          { line: 1, names: { age: 16 }, say: ['Now `age` is 16. This is the exact age where the answer changes, so it is the best one to test.'] },
          { line: 2, names: { age: 16 }, out: 'True', say: ['16 is equal to 16, so `>=` gives `True`. This person can watch the film.'] },
          { line: 3, names: { age: 16 }, out: 'False', say: ['`>` means "is more than". 16 is not more than 16, so the answer is `False`. One missing `=` would turn this person away.'] },
        ],
      },
      key: ['`>=` is more than or equal to. `<=` is less than or equal to.', '`>` is more than. `<` is less than.', '`==` is the same as. `!=` is not the same as.'],
      word: ['Boolean', 'A value that can only be `True` or `False` is called a **Boolean**, after George Boole, who studied logic.'],
    },
    predict: {
      p: 'This film is rated M18. The person is exactly 18, so look closely at the signs on lines 2 and 3.',
      q: 'What will the screen show?',
      code: 'age = 18\nprint(age > 18)\nprint(age >= 18)',
      options: [
        { out: 'False\nTrue', ok: 1, say: '18 is not more than 18, so line 2 is `False`. It is equal to 18, so line 3 is `True`.' },
        { out: 'True\nTrue', say: 'Line 3 is right. Line 2 asks if 18 is **more than** 18. It is not.' },
        { out: 'False\nFalse', say: 'Line 2 is right. Line 3 also accepts a value that is equal, and 18 is equal to 18.' },
        { out: 'True\nFalse', say: 'The two are the other way round. `>` needs more than 18, and `>=` also accepts exactly 18.' },
      ],
      steps: [
        { line: 1, names: { age: 18 }, say: ['Python stores 18 under the name `age`.'] },
        { line: 2, names: { age: 18 }, say: ['The sign is `>`. Ask: is 18 more than 18?'] },
        { line: 3, names: { age: 18 }, say: ['The sign is `>=`. Ask: is 18 more than 18, or equal to it?'] },
      ],
    },
    change: {
      h: 'Change the test',
      story: 'This program tests ages for an NC16 film. The next film is rated M18, for people aged 18 and above.',
      task: 'Change the test so that it gives `True` for people aged 18 and above.',
      steps: ['Press **Run** and type 17. The program says `True`, which is wrong for an M18 film.', 'Change the number in the test on line 2.', 'Run it with 17, and then with exactly 18.'],
      lines: ['Asks for an age, and stores it as a number.', 'Tests if the age is 16 or more, and shows the answer.'],
      ask: 1, said: ['17'],
      starter: 'age = int(input("Age? "))\nprint("Old enough:", age >= 16)\n',
      solution: 'age = int(input("Age? "))\nprint("Old enough:", age >= 18)\n',
      hint: 'Only the number 16 has to change. Keep the sign `>=`, so that someone who is exactly 18 can watch.',
      check: `a, b, c = play("17"), play("18"), play("30")
assert "still waiting" not in a, "It asks more than one question. You need only one."
assert "True" in a or "False" in a, "It should show True or False. Keep the test inside the brackets, without quotation marks."
assert "True" not in a, "For someone aged 17, it says True. The film is for 18 and above, so change the number in the test."
assert "False" not in b, "For someone who is exactly 18, it says False. They are old enough, so check the sign in the test."
assert "True" in c, "For someone aged 30, it should say True."
`,
      win: 'It was tested with 17, 18 and 30. The ages 17 and 18 matter most, because the answer changes between them.',
    },
    order: {
      p: 'There are 3 seats left. The screen should show this:',
      goal: 'Seats left: True\nFull: False',
      lines: ['print("Full:", seats == 0)', 'print("Seats left:", "seats > 0")', 'print("Seats left:", seats > 0)', 'seats = 3'],
      answer: [3, 2, 0],
      rules: [
        { has: 'print("Seats left:", "seats > 0")', say: 'In one of your lines, the test is between quotation marks. So Python shows it as text, and does not answer it. Take that line out.' },
        { err: 1, lacks: ['seats = 3'], say: 'Python stopped, because nothing is stored under `seats`. Which line stores the number of seats?' },
        { err: 1, say: 'Python stopped, because nothing is stored under `seats` yet. Python needs the number before it can test it.' },
        { lacks: ['print("Full:", seats == 0)', 'print("Seats left:", seats > 0)'], say: 'The program runs, but part of the screen is missing. Compare the two screens.' },
        { say: 'Both lines are there, but in the wrong order. Compare the two screens.' },
      ],
      good: 'That works. Each test asks a question about the number, and Python answers `True` or `False`.',
    },
    write: {
      story: 'Another film is rated **R21**, for people aged 21 and above.',
      task: 'Write a program that asks for an age, and shows `True` if the person can watch an R21 film, or `False` if they cannot.',
      steps: ['Ask `Age? `, turn the answer into a number, and store it under the name `age`.', 'Show the words `Can watch:` and the test on one line.', 'Run it with 20, and then with exactly 21.'],
      ask: 1, said: ['20'],
      starter: '',
      solution: 'age = int(input("Age? "))\nprint("Can watch:", age >= 21)\n',
      hint: 'Line 1 has the same shape as `people = int(input("How many people? "))`. The test goes inside the brackets of `print`, after a comma, without quotation marks.',
      help: { TypeError: 'Python cannot compare text with a number. Turn the answer into a number with `int` on line 1.', SyntaxError: 'Python could not read that line. Check the brackets and the comma, and check that you typed `>` before `=`.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
a, b, c = play("20"), play("21"), play("50")
assert "still waiting" not in a, "It asks more than one question. You need only one."
assert "True" in a or "False" in a, "It does not show True or False yet. Look at step 2, and put no quotation marks round the test."
assert "True" not in a, "For someone aged 20, it says True. An R21 film is for 21 and above."
assert "False" not in b, "For someone who is exactly 21, it says False. They can watch the film, so check the sign."
assert "True" in c, "For someone aged 50, it should say True. Check the direction of the sign."
`,
      win: 'It was tested with 20, 21 and 50, and all three answers were right.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'price = 10\nprint(price < 10)', opts: ['False', 'True', '10', 'price < 10'],
          say: '10 is not less than 10, so the answer is `False`. The sign `<=` would give `True`.',
          wrong: ['`<` does not accept an equal value. 10 is not less than 10.', 'Python shows the answer to the test, not the number.', 'There are no quotation marks, so Python answers the test.'] },
        { q: 'Which test is `True` for everyone aged 13 and above, and for nobody else?', mono: 1, opts: ['age >= 13', 'age > 13', 'age = 13', 'age <= 13'],
          say: '`>=` accepts 13 itself, and every age above it.',
          wrong: ['This leaves out people who are exactly 13.', 'One `=` stores 13 under `age`. It does not ask a question.', 'This is `True` for people aged 13 and below.'] },
        { q: 'What does this program show?', code: 'row = 4\nprint(row == 5)', opts: ['False', 'True', '5', 'row == 5'],
          say: '`==` asks if the two values are the same. 4 is not the same as 5.',
          wrong: ['The answer is `True` only when both values are the same.', '`==` does not store 5 under `row`. It only compares.', 'There are no quotation marks, so Python answers the test.'] },
      ],
    },
  },

  10: {
    title: 'Do it only if it is true',
    know: 'Python can answer a test such as `age >= 16`. The answer is `True` or `False`.',
    after: 'run some lines only when a test is `True`',
    problem: {
      h: 'Sorry for everyone',
      p: ['Faris wants a screen at the counter that tells people when they are too young for the NC16 film.', 'This program shows the same message to every person. A man of 40 has just been told that he is too young.'],
      code: 'age = 40\nprint("Sorry, this film is NC16.")\nprint("Next, please.")',
      sign: 'Sorry, this film is NC16.\nNext, please.',
      then: 'You will make Python show the first message **only if** the person is under 16.',
    },
    walk: {
      p: 'The first person is 14. Press the button to run one line at a time.',
      code: 'age = 14\nif age < 16:\n    print("Sorry, this film is NC16.")\nprint("Next, please.")',
      steps: [
        { line: 1, names: { age: 14 }, say: ['Python stores 14 under the name `age`.'] },
        { line: 2, names: { age: 14 }, say: ['This is the new line. It has the word `if`, then a test, then a **colon** `:`', 'Is 14 less than 16? The answer is `True`, so Python will run the line below that starts with spaces.'] },
        { line: 3, names: { age: 14 }, out: 'Sorry, this film is NC16.', say: ['The four spaces at the start show that this line **belongs to the `if`**. It runs only when the test is `True`.'] },
        { line: 4, names: { age: 14 }, out: 'Next, please.', say: ['This line has no spaces at the start, so it does not belong to the `if`. It runs for everybody.'] },
      ],
      then: {
        p: 'The next person is 40. Watch which lines Python runs now.',
        code: 'age = 40\nif age < 16:\n    print("Sorry, this film is NC16.")\nprint("Next, please.")',
        steps: [
          { line: 1, names: { age: 40 }, say: ['Now `age` is 40.'] },
          { line: 2, names: { age: 40 }, skip: [3], say: ['Is 40 less than 16? The answer is `False`, so Python **skips** the line that belongs to the `if`.'] },
          { line: 4, names: { age: 40 }, out: 'Next, please.', say: ['The program does not stop. It goes on with the next line that has no spaces at the start.'] },
        ],
      },
      key: ['An `if` line has a test, and it ends with a colon `:`', 'Lines that start with four spaces belong to the `if`. They run only when the test is `True`.', 'After that, Python goes on with the rest of the program.'],
      word: ['condition', 'The test after `if` is called a **condition**.'],
      scratch: 'This is like the **if then** block. The lines with four spaces are the blocks inside it.',
    },
    predict: {
      p: 'This person is exactly 16. Answer the test on line 2 first, and then decide which lines will run.',
      q: 'What will the screen show?',
      code: 'age = 16\nif age < 16:\n    print("Too young")\nprint("Enjoy the film")',
      options: [
        { out: 'Enjoy the film', ok: 1, say: '16 is not less than 16, so the test is `False` and Python skips line 3. Line 4 does not belong to the `if`, so it runs.' },
        { out: 'Too young\nEnjoy the film', say: 'Line 3 would run only if the test were `True`. 16 is not less than 16.' },
        { out: 'Too young', say: 'The test is `False`, so line 3 is skipped. Line 4 has no spaces at the start, so it always runs.' },
        { out: 'False\nEnjoy the film', say: 'You answered the test correctly. `if` uses the answer to decide, but does not show it. Only `print` shows things.' },
      ],
      steps: [
        { line: 1, names: { age: 16 }, say: ['Python stores 16 under the name `age`.'] },
        { line: 2, names: { age: 16 }, skip: [3], say: ['Is 16 less than 16? If the answer is `False`, Python skips the line that belongs to the `if`.'] },
        { line: 4, names: { age: 16 }, say: ['Does this line start with spaces? If it does not, it runs for everybody.'] },
      ],
    },
    change: {
      h: 'Change the test',
      story: 'The next film is rated M18, for people aged 18 and above. This program is still set for an NC16 film.',
      task: 'Change the program so that it is right for an M18 film.',
      steps: ['Press **Run** and type 17. The program does not say sorry, but it should.', 'Change the number in the test, and change `NC16` in the message.', 'Run it with 17, and then with exactly 18.'],
      lines: ['Asks for an age, and stores it as a number.', 'Tests if the age is less than 16.', 'Belongs to the `if`. Runs only when the test is `True`.', 'Runs for everybody.'],
      ask: 1, said: ['17'],
      starter: 'age = int(input("Age? "))\nif age < 16:\n    print("Sorry, this film is NC16.")\nprint("Next, please.")\n',
      solution: 'age = int(input("Age? "))\nif age < 18:\n    print("Sorry, this film is M18.")\nprint("Next, please.")\n',
      hint: 'There are two changes: 16 becomes 18 on line 2, and NC16 becomes M18 on line 3. Keep the sign `<`, the colon and the four spaces.',
      help: { IndentationError: 'The spaces at the start of a line have changed. The line that belongs to the `if` needs four spaces, and the last line needs none.', SyntaxError: 'Python could not read that line. Check that the `if` line ends with a colon.' },
      check: `a, b, c = play("17"), play("18"), play("40")
assert "Sorry" in a, "For someone aged 17, it does not say sorry. Change the number in the test."
assert "Sorry" not in b, "Someone who is exactly 18 can watch the film, but it says sorry. Check the sign and the number in the test."
assert "Sorry" not in c, "For someone aged 40, it says sorry. Does the message still belong to the if? It needs four spaces at the start."
assert "NC16" not in a, "The test is right. Now change NC16 in the message."
assert "M18" in a, "The test is right. The message should say M18."
assert "Next, please." in a and "Next, please." in b, "Next, please. should appear for everybody. It needs no spaces at the start."
`,
      win: 'It was tested with 17, 18 and 40. Only the person aged 17 saw the message.',
    },
    order: {
      p: 'All the seats are sold. The screen should show this:',
      goal: 'Sold out\nThank you',
      lines: ['    print("Sold out")', 'if seats = 0:', 'print("Thank you")', 'seats = 0', 'if seats == 0:'],
      answer: [3, 4, 0, 2],
      rules: [
        { has: 'if seats = 0:', say: 'One line uses a single `=` in a test. One `=` stores a value, and two compare, so Python cannot read that line. Take it out.' },
        { err: 1, lacks: ['if seats == 0:'], say: 'The line with spaces at the start must belong to something. Which line should be just above it?' },
        { err: 1, lacks: ['seats = 0'], say: 'Python stopped, because nothing is stored under `seats`. Which line stores the number?' },
        { err: 1, lacks: ['    print("Sold out")'], say: 'The line below an `if` must start with spaces, so that Python knows what to do when the test is `True`.' },
        { err: 1, say: 'Python stopped. Check two things. The number must be stored before the test, and the line with spaces must come straight after the `if`.' },
        { lacks: ['    print("Sold out")', 'if seats == 0:', 'print("Thank you")'], say: 'The program runs, but part of the screen is missing. Compare the two screens.' },
        { say: 'The program runs, but the order is different. Compare the two screens.' },
      ],
      good: 'That works. If there were seats left, Python would skip `Sold out` and still show `Thank you`.',
    },
    write: {
      story: 'Anyone who buys 4 tickets or more gets free popcorn.',
      task: 'Write a program that asks how many tickets the person wants. It shows `Free popcorn` only for 4 or more. It shows `Enjoy the film` to everybody.',
      steps: ['Ask `How many tickets? `, and store the answer as a number under the name `tickets`.', 'Write an `if` line that tests for 4 or more. End it with a colon.', 'On the next line, start with four spaces, and show `Free popcorn`.', 'On the last line, start with no spaces, and show `Enjoy the film`.'],
      ask: 1, said: ['4'],
      starter: '',
      solution: 'tickets = int(input("How many tickets? "))\nif tickets >= 4:\n    print("Free popcorn")\nprint("Enjoy the film")\n',
      hint: 'The test is `tickets >= 4`. The box adds four spaces for you after a line that ends with a colon. Delete them before you write the last line.',
      help: { IndentationError: 'Check the spaces at the start of the lines. The line below the `if` needs four, and the last line needs none.', SyntaxError: 'Python could not read that line. Check for the colon at the end of the `if` line, and count the brackets.', TypeError: 'Python cannot compare text with a number. Turn the answer into a number with `int` on line 1.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
low, edge, high = (play(x).lower() for x in ("3", "4", "9"))
assert "still waiting" not in low, "It asks more than one question. You need only one."
assert "free popcorn" in high, "Someone who buys 9 tickets should see Free popcorn."
assert "free popcorn" in edge, "Someone who buys exactly 4 should also see Free popcorn. Check the sign in your test."
assert "free popcorn" not in low, "Someone who buys 3 tickets sees Free popcorn. That line should belong to the if, and the test should need 4 or more."
assert "enjoy the film" in high, "Someone who buys 9 tickets should also see Enjoy the film."
assert "enjoy the film" in low, "Someone who buys 3 tickets does not see Enjoy the film. That line should have no spaces at the start."
assert high.index("free popcorn") < high.index("enjoy the film"), "Both messages work. Show Free popcorn first."
`,
      win: 'It was tested with 3, 4 and 9 tickets. The number 4 matters most, because that is where the answer changes.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'tickets = 2\nif tickets > 5:\n    print("Group price")\nprint("Done")', opts: ['Done', 'Group price, then Done', 'False, then Done', 'Nothing'],
          say: '2 is not more than 5, so Python skips the line that belongs to the `if`. Then it goes on to the last line.',
          wrong: ['`Group price` appears only if the test is `True`. 2 is not more than 5.', '`if` uses the answer, but does not show it.', 'A test that is `False` does not stop the program. The last line still runs.'] },
        { q: 'Which line starts an `if` for people under 12?', mono: 1, opts: ['if age < 12:', 'if age < 12', 'if age < 12 then:', 'if age <= 12:'],
          say: 'It has `if`, a test and a colon. "Under 12" does not include 12 itself.',
          wrong: ['The colon is missing at the end, so Python cannot read it.', 'Python does not use the word `then`. The colon does that job.', 'This also includes people who are exactly 12.'] },
        { q: 'What do the four spaces at the start of a line tell Python?', opts: ['The line belongs to the if above it', 'The line should run last', 'The line should move to the right', 'The line can be skipped at any time'],
          say: 'Python uses the spaces to see which lines depend on the test.',
          wrong: ['Python still goes from top to bottom. The spaces do not change the order.', 'The spaces are not only for looks. They change what the program does.', 'The line is skipped only when the test above it is `False`.'] },
      ],
    },
  },

  11: {
    title: 'Otherwise',
    know: 'Lines with four spaces below an `if` run only when its test is `True`. When it is `False`, Python skips them.',
    after: 'choose between two things with `if` and `else`',
    problem: {
      h: 'No message for the others',
      p: ['Faris\'s program says sorry to people who are too young. Everyone else sees only an empty screen, and they do not know what to do.', 'Each person should see one of two messages: sorry, or where to get their ticket.'],
      code: 'age = 20\nif age < 16:\n    print("Sorry, this film is NC16.")',
      sign: '',
      then: 'You will tell Python what to do **otherwise**, when the test is `False`.',
    },
    walk: {
      p: 'The first person is 14. Press the button to run one line at a time.',
      code: 'age = 14\nif age < 16:\n    print("Sorry, this film is NC16.")\nelse:\n    print("Here is your ticket.")',
      steps: [
        { line: 1, names: { age: 14 }, say: ['Python stores 14 under the name `age`.'] },
        { line: 2, names: { age: 14 }, skip: [4, 5], say: ['Is 14 less than 16? The answer is `True`, so Python will run the line that belongs to the `if`.'] },
        { line: 3, names: { age: 14 }, out: 'Sorry, this film is NC16.', say: ['The message appears. Now look at `else:`. It means "otherwise". Python has already run the line for `True`, so it skips the line that belongs to the `else`.'] },
      ],
      then: {
        p: 'The next person is 20. The program is the same.',
        code: 'age = 20\nif age < 16:\n    print("Sorry, this film is NC16.")\nelse:\n    print("Here is your ticket.")',
        steps: [
          { line: 1, names: { age: 20 }, say: ['Now `age` is 20.'] },
          { line: 2, names: { age: 20 }, skip: [3], say: ['Is 20 less than 16? The answer is `False`, so Python skips line 3 and goes to the `else`.'] },
          { line: 5, names: { age: 20 }, out: 'Here is your ticket.', say: ['This line belongs to the `else`, so it runs when the test is `False`. Each person sees exactly one message.'] },
        ],
      },
      key: ['`else:` means "otherwise". Its lines run when the test is `False`.', '`else` has no test of its own. It has a colon, and it lines up with the `if`.', 'Python runs one part or the other, and never both.'],
      scratch: 'This is like the **if then else** block. The lines below `else:` are the blocks in its second gap.',
    },
    predict: {
      p: 'Three of these lines use `print`. Two of them depend on the test, and one does not.',
      q: 'What will the screen show?',
      code: 'seats = 3\nif seats > 0:\n    print("Seats left")\nelse:\n    print("Sold out")\nprint("Next, please.")',
      options: [
        { out: 'Seats left\nNext, please.', ok: 1, say: '3 is more than 0, so Python runs the line below `if` and skips the one below `else`. The last line has no spaces, so it always runs.' },
        { out: 'Seats left\nSold out\nNext, please.', say: 'Python never runs both parts. The test is `True`, so it skips the part that belongs to `else`.' },
        { out: 'Sold out\nNext, please.', say: '`Sold out` belongs to `else`, which runs when the test is `False`. 3 is more than 0, so the test is `True`.' },
        { out: 'Seats left', say: 'The first line is right. The last `print` has no spaces at the start, so it does not belong to the `else`. It runs for everybody.' },
      ],
      steps: [
        { line: 1, names: { seats: 3 }, say: ['Python stores 3 under the name `seats`.'] },
        { line: 2, names: { seats: 3 }, skip: [4, 5], say: ['Is 3 more than 0? If it is, Python runs the part below `if` and skips the part below `else`.'] },
        { line: 3, names: { seats: 3 }, say: ['This line belongs to the `if`.'] },
        { line: 6, names: { seats: 3 }, say: ['Does this line start with spaces? If not, it does not belong to the `if` or to the `else`.'] },
      ],
    },
    change: {
      h: 'Add an else',
      story: 'This program is for an M18 film. People aged 18 and above see nothing at all.',
      task: 'Make it show `Enjoy the film.` to everyone who is old enough, and to nobody else.',
      steps: ['Press **Run** and type 20. After the question, the screen shows nothing.', 'On a new line 4, write `else:` with no spaces in front of it.', 'On line 5, start with four spaces, and show `Enjoy the film.`'],
      lines: ['Asks for an age, and stores it as a number.', 'Tests if the age is less than 18.', 'Belongs to the `if`. Runs only when the test is `True`.'],
      ask: 1, said: ['20'],
      starter: 'age = int(input("Age? "))\nif age < 18:\n    print("Sorry, this film is M18.")\n',
      solution: 'age = int(input("Age? "))\nif age < 18:\n    print("Sorry, this film is M18.")\nelse:\n    print("Enjoy the film.")\n',
      hint: 'Add two lines at the end: `else:` and then a `print` with four spaces in front of it. The `else` has no test.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. `else` needs a colon, no spaces in front of it, and no test after it.' },
      check: `a, b, c = (play(x).lower() for x in ("17", "18", "40"))
assert "enjoy the film" in c, "For someone aged 40, it does not show Enjoy the film. Look at steps 2 and 3."
assert "enjoy the film" in b, "For someone who is exactly 18, it does not show Enjoy the film. Check the test on line 2."
assert "sorry" in a, "For someone aged 17, it should say sorry. Put lines 2 and 3 back as they were."
assert "enjoy the film" not in a, "Someone aged 17 sees both messages. The second one should belong to an else."
assert "sorry" not in b and "sorry" not in c, "Someone who is old enough sees the sorry message too. That line should belong to the if."
assert "else:" in CODE.replace(" ", ""), "It works. Now do it with else, so that Python needs only one test."
`,
      win: 'It was tested with 17, 18 and 40. Each person saw exactly one message.',
    },
    order: {
      p: 'A ticket costs $8, and this person has $10. If they had less, the program should say so. This is what the screen shows for $10:',
      goal: 'Ticket bought',
      lines: ['else:', '    print("Not enough money")', 'cash = 10', '    print("Ticket bought")', 'if cash >= 8:'],
      answer: [2, 4, 3, 0, 1],
      rules: [
        { err: 1, lacks: ['cash = 10'], say: 'Python stopped, because nothing is stored under `cash`. Which line stores the money?' },
        { err: 1, lacks: ['if cash >= 8:'], say: 'An `else` and the lines with spaces need an `if` above them. Which line starts it?' },
        { err: 1, say: 'Python stopped. Check two things. The `else` must come after the `if` part, and each of the two needs one line with spaces straight after it.' },
        { always: 1, lacks: ['else:', '    print("Not enough money")'], say: 'It is right for $10. But someone with $5 would see nothing. Add the lines that tell them.' },
        { say: 'The program runs, but the message is wrong for someone with $10. Which message belongs to the `if`, and which to the `else`?' },
      ],
      good: 'That works for everybody. Someone with $5 would see `Not enough money`.',
    },
    write: {
      story: 'The popcorn stall sells two kinds: sweet and salty.',
      task: 'Ask which one the person wants. If they type `sweet`, show `Sweet popcorn`. Otherwise, show `Salty popcorn`.',
      steps: ['Ask `Sweet or salty? `, and store the answer under the name `kind`. It is text, so you do not need `int`.', 'Write an `if` line that tests if `kind` is the same as `"sweet"`.', 'Show `Sweet popcorn` below the `if`, and `Salty popcorn` below an `else`.'],
      ask: 1, said: ['sweet'],
      starter: '',
      solution: 'kind = input("Sweet or salty? ")\nif kind == "sweet":\n    print("Sweet popcorn")\nelse:\n    print("Salty popcorn")\n',
      hint: 'To compare text, use `==` and put quotation marks round the word: `kind == "sweet"`. Both the `if` line and the `else` line end with a colon.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. In a test, use two signs: `==`. Check that `if` and `else` each end with a colon.', NameError: 'Python looked up a name, but nothing is stored under it. The word `"sweet"` needs quotation marks, because it is text.', ValueError: 'This answer is text, not a number, so take away `int`.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
a, b = play("sweet"), play("salty")
assert "still waiting" not in a, "It asks more than one question. You need only one."
ra, rb = " ".join(a.lower().splitlines()[1:]), " ".join(b.lower().splitlines()[1:])
assert ra or rb, "It asks the question, but shows nothing afterwards. Look at steps 2 and 3."
assert "sweet popcorn" in ra, "When the person types sweet, it should show Sweet popcorn."
assert "salty popcorn" not in ra, "When the person types sweet, it shows Salty popcorn too. That line should belong to the else."
assert "salty popcorn" in rb, "When the person types salty, it should show Salty popcorn."
assert "sweet popcorn" not in rb, "When the person types salty, it shows Sweet popcorn too. That line should belong to the if."
`,
      win: 'It was tested with both answers. Now type `Sweet` with a capital S. Python thinks that it is a different word. You will learn how to deal with that in lesson 17.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'laps = 5\nif laps > 5:\n    print("Well done")\nelse:\n    print("Keep going")', opts: ['Keep going', 'Well done', 'Well done, then Keep going', 'Nothing'],
          say: '5 is not more than 5, so the test is `False` and the `else` part runs.',
          wrong: ['`>` does not accept an equal value. 5 is not more than 5.', 'Python runs one part or the other, and never both.', 'With an `else`, one of the two parts always runs.'] },
        { q: 'When do the lines below `else:` run?', opts: ['When the test is False', 'When the test is True', 'After the if part, every time', 'When there is an error'],
          say: '`else` means "otherwise": the test was not `True`.',
          wrong: ['When the test is `True`, the lines below the `if` run.', 'Python skips the `else` part if it has run the `if` part.', 'An error stops the program. `else` is only about the test.'] },
        { q: 'Which of these is a correct `else` line?', mono: 1, opts: ['else:', 'else', 'else age >= 16:', 'else if:'],
          say: '`else` needs a colon, and it has no test. It covers everything that the `if` did not.',
          wrong: ['The colon is missing.', '`else` does not have a test of its own.', '`else` stands alone. Lesson 12 shows how to add a second test.'] },
      ],
    },
  },

  12: {
    title: 'More than two choices',
    know: '`if` and `else` choose between two things. Python runs one part and skips the other.',
    after: 'choose between three or more things with `elif`',
    problem: {
      h: 'Two films, three messages',
      p: ['Tonight the cinema shows two films. One is rated NC16, and the other is rated M18.', 'Someone who is 18 can watch both. Someone who is 17 can watch only the NC16 film. Someone who is 15 can watch neither. This program has only two messages, so it is wrong for the person who is 17.'],
      code: 'age = 17\nif age >= 18:\n    print("Both films")\nelse:\n    print("Neither film")',
      sign: 'Neither film',
      then: 'You will add a **second test** between the `if` and the `else`.',
    },
    walk: {
      p: 'The first person is 17. Press the button to run one line at a time.',
      code: 'age = 17\nif age >= 18:\n    print("Both films")\nelif age >= 16:\n    print("NC16 film only")\nelse:\n    print("Neither film")',
      steps: [
        { line: 1, names: { age: 17 }, say: ['Python stores 17 under the name `age`.'] },
        { line: 2, names: { age: 17 }, skip: [3], say: ['Is 17 more than or equal to 18? No. Python skips line 3 and goes to the next test.'] },
        { line: 4, names: { age: 17 }, skip: [6, 7], say: ['This is the new line. `elif` is short for "else if". It means: otherwise, try **this** test.', 'Is 17 more than or equal to 16? Yes.'] },
        { line: 5, names: { age: 17 }, out: 'NC16 film only', say: ['The test was `True`, so this line runs. Python skips the `else` part.'] },
      ],
      then: {
        p: 'The next person is 20. Both tests would be `True` for them, so watch what Python does with the second one.',
        code: 'age = 20\nif age >= 18:\n    print("Both films")\nelif age >= 16:\n    print("NC16 film only")\nelse:\n    print("Neither film")',
        steps: [
          { line: 1, names: { age: 20 }, say: ['Now `age` is 20.'] },
          { line: 2, names: { age: 20 }, skip: [4, 5, 6, 7], say: ['Is 20 more than or equal to 18? Yes. Python will run line 3.'] },
          { line: 3, names: { age: 20 }, out: 'Both films', say: ['Python has found a test that is `True`, so it **stops testing**. It does not look at the `elif`, even though 20 is also more than 16.'] },
        ],
      },
      key: ['`elif` adds another test. You can have as many as you need.', 'Python tries the tests from top to bottom, and runs only the first part whose test is `True`.', 'If no test is `True`, the `else` part runs.'],
    },
    predict: {
      p: 'This program chooses a ticket price. Start with the first test, and stop at the first one that is `True`.',
      q: 'What will the screen show?',
      code: 'age = 65\nif age >= 60:\n    print("Senior ticket")\nelif age >= 18:\n    print("Adult ticket")\nelse:\n    print("Student ticket")',
      options: [
        { out: 'Senior ticket', ok: 1, say: '65 is more than 60, so the first test is `True`. Python runs that part and skips the rest.' },
        { out: 'Senior ticket\nAdult ticket', say: '65 is also more than 18, but Python stops testing once it has found a test that is `True`.' },
        { out: 'Adult ticket', say: 'Python starts at the top. The first test is already `True`, so it never reaches the `elif`.' },
        { out: 'Student ticket', say: 'The `else` part runs only if every test is `False`. Here the first one is `True`.' },
      ],
      steps: [
        { line: 1, names: { age: 65 }, say: ['Python stores 65 under the name `age`.'] },
        { line: 2, names: { age: 65 }, skip: [4, 5, 6, 7], say: ['Is 65 more than or equal to 60? If it is, Python runs the line below and does not look at the other tests.'] },
        { line: 3, names: { age: 65 }, say: ['This part belongs to the first test that was `True`.'] },
      ],
    },
    change: {
      h: 'Add a middle choice',
      story: 'This is the program from the start of the lesson. It is wrong for people aged 16 and 17.',
      task: 'Add a second test, so that people aged 16 and 17 see `NC16 film only`.',
      steps: ['Press **Run** and type 17. The program says `Neither film`.', 'Make two new lines between line 3 and the `else`.', 'Write the `elif` line with its test and a colon. Below it, start with four spaces and show the message.'],
      lines: ['Asks for an age, and stores it as a number.', 'Tests if the age is 18 or more.', 'Runs when that test is `True`.', 'Otherwise:', 'Runs when the test is `False`.'],
      ask: 1, said: ['17'],
      starter: 'age = int(input("Age? "))\nif age >= 18:\n    print("Both films")\nelse:\n    print("Neither film")\n',
      solution: 'age = int(input("Age? "))\nif age >= 18:\n    print("Both films")\nelif age >= 16:\n    print("NC16 film only")\nelse:\n    print("Neither film")\n',
      hint: 'The two new lines are `elif age >= 16:` and, below it with four spaces, the `print`. They go after `print("Both films")`.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if`, `elif` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. `elif` needs a test and a colon, and it must come before the `else`.' },
      check: `t = {n: play(str(n)).lower() for n in (15, 16, 17, 18, 40)}
assert "nc16 film only" in t[17], "For someone aged 17, it should show NC16 film only. Look at steps 2 and 3."
assert "nc16 film only" in t[16], "For someone who is exactly 16, it should show NC16 film only. Check the sign in your new test."
assert "both films" in t[18], "For someone who is exactly 18, it should still show Both films."
assert "neither film" in t[15] and "nc16" not in t[15], "For someone aged 15, it should show only Neither film."
assert "nc16" not in t[40] and "neither" not in t[40], "For someone aged 40, it should show only Both films."
assert "neither" not in t[17] and "both" not in t[17], "Someone aged 17 sees more than one message. Use elif, so that Python runs only one part."
`,
      win: 'It was tested with 15, 16, 17, 18 and 40. Each person saw exactly one message.',
    },
    order: {
      p: 'There are 2 seats left. The program should also be right when there are none, and when there are many. This is what the screen shows for 2 seats:',
      goal: 'Nearly full',
      lines: ['    print("Sold out")', 'else:', 'elif seats < 5:', 'seats = 2', '    print("Seats left")', 'if seats == 0:', '    print("Nearly full")'],
      answer: [3, 5, 0, 2, 6, 1, 4],
      rules: [
        { err: 1, lacks: ['seats = 2'], say: 'Python stopped, because nothing is stored under `seats`. Which line stores the number?' },
        { err: 1, lacks: ['if seats == 0:'], say: 'An `elif` or an `else` needs an `if` above it. Which line starts it?' },
        { err: 1, say: 'Python stopped. The order is `if`, then `elif`, then `else`, and each of them needs one line with spaces straight after it.' },
        { always: 1, lacks: ['    print("Sold out")', 'else:', 'elif seats < 5:', '    print("Seats left")', '    print("Nearly full")'], say: 'The program runs, but some lines are missing, so it cannot answer for no seats, a few seats and many seats. Use them all.' },
        { say: 'The program runs, but the message is wrong for 2 seats. Which message belongs to each test?' },
      ],
      good: 'That works for 2 seats. Now check the other two answers in your head: what would it show for 0 seats, and for 50?',
    },
    write: {
      story: 'The popcorn stall chooses the size of the box from the number of people who will share it.',
      task: 'Ask how many people there are. Show `Small` for 1, `Medium` for 2 or 3, and `Large` for 4 or more.',
      steps: ['Ask `How many people? `, and store the answer as a number under the name `people`.', 'Write an `if` that tests for 4 or more, and show `Large`.', 'Write an `elif` that tests for 2 or more, and show `Medium`.', 'Write an `else`, and show `Small`.'],
      ask: 1, said: ['2'],
      starter: '',
      solution: 'people = int(input("How many people? "))\nif people >= 4:\n    print("Large")\nelif people >= 2:\n    print("Medium")\nelse:\n    print("Small")\n',
      hint: 'You need seven lines, in the same shape as the cinema program: `if`, `elif` and `else`, each with a line below it that starts with four spaces.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if`, `elif` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. Check that `if`, `elif` and `else` each end with a colon, and that `else` has no test.', TypeError: 'Python cannot compare text with a number. Turn the answer into a number with `int` on line 1.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
assert "still waiting" not in play("2"), "It asks more than one question. You need only one."
for n, want in ((1, "small"), (2, "medium"), (3, "medium"), (4, "large"), (9, "large")):
    got = [x.strip().lower() for x in play(str(n)).splitlines()[1:]]
    assert got, "For " + str(n) + " people, it shows nothing. It should show " + want.capitalize() + "."
    assert len(got) == 1, "For " + str(n) + " people, it shows more than one size. Use if, elif and else, so that only one part runs."
    assert got[0] == want, "For " + str(n) + " people, it should show " + want.capitalize() + ". Yours shows " + got[0].capitalize() + "."
`,
      win: 'It was tested with 1, 2, 3, 4 and 9 people. The numbers 2 and 4 matter most, because that is where the size changes.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'score = 90\nif score >= 50:\n    print("Pass")\nelif score >= 75:\n    print("Merit")', opts: ['Pass', 'Merit', 'Pass, then Merit', 'Nothing'],
          say: 'Python runs the first part whose test is `True`. 90 is more than 50, so it never reaches the second test. The harder test should come first.',
          wrong: ['90 is more than 75, but the first test is already `True`, so Python stops there.', 'Only one part runs, even when both tests would be `True`.', '90 is more than 50, so the first part runs.'] },
        { q: 'When does Python look at the test on an `elif` line?', opts: ['When every test above it is False', 'When the test above it is True', 'Every time the program runs', 'After it has run the else part'],
          say: '`elif` means "otherwise, try this test". Python gets there only if nothing above it was `True`.',
          wrong: ['If a test above it is `True`, Python runs that part and skips the `elif`.', 'Python often skips it, because an earlier test was `True`.', 'The `else` part is the last choice. It runs only when every `elif` is `False`.'] },
        { q: 'A program must choose between five different messages. How many `elif` lines can it have?', opts: ['As many as it needs', 'Only one', 'One for each else', 'Two at most'],
          say: 'Five messages need one `if`, three `elif` lines and one `else`.',
          wrong: ['There can be only one `if` and one `else`, but any number of `elif` lines between them.', 'There is only one `else`, and it can have many `elif` lines above it.', 'Python does not have a limit.'] },
      ],
    },
  },

  13: {
    title: 'Two tests at once',
    know: 'An `if` line has one test, such as `age < 18` or `kind == "sweet"`. The lines below it run when the test is `True`.',
    after: 'join two tests with `and` or `or`',
    problem: {
      h: 'Too young for which film?',
      p: ['The counter now sells tickets for every film. A girl aged 16 asks for a ticket to a film rated PG. She is allowed to watch it, but the program says sorry.', 'It looks only at her age. It should say sorry only if she is under 18 **and** the film is rated M18.'],
      code: 'rating = "PG"\nage = 16\nif age < 18:\n    print("Sorry, this film is M18.")',
      sign: 'Sorry, this film is M18.',
      then: 'You will put two tests on one `if` line.',
    },
    walk: {
      p: 'This person is 16 and wants to watch an M18 film. Press the button to run one line at a time.',
      code: 'rating = "M18"\nage = 16\nif rating == "M18" and age < 18:\n    print("Sorry, this film is M18.")\nprint("Next, please.")',
      steps: [
        { line: 1, names: { rating: 'M18' }, say: ['Python stores the text `M18` under the name `rating`.'] },
        { line: 2, names: { rating: 'M18', age: 16 }, say: ['Python stores the number 16 under the name `age`.'] },
        { line: 3, names: { rating: 'M18', age: 16 }, say: ['There are two tests here, with `and` between them. With `and`, **both** must be `True`.', 'Is the rating the same as `M18`? Yes. Is 16 less than 18? Yes. Both are `True`, so the line below will run.'] },
        { line: 4, names: { rating: 'M18', age: 16 }, out: 'Sorry, this film is M18.', say: ['This line belongs to the `if`.'] },
        { line: 5, names: { rating: 'M18', age: 16 }, out: 'Next, please.', say: ['This line runs for everybody.'] },
      ],
      then: {
        p: 'The next person is also 16, but the film is rated PG.',
        code: 'rating = "PG"\nage = 16\nif rating == "M18" and age < 18:\n    print("Sorry, this film is M18.")\nprint("Next, please.")',
        steps: [
          { line: 1, names: { rating: 'PG' }, say: ['Now the rating is `PG`.'] },
          { line: 2, names: { rating: 'PG', age: 16 }, say: ['The age is 16 again.'] },
          { line: 3, names: { rating: 'PG', age: 16 }, skip: [4], say: ['Is the rating the same as `M18`? No. The two tests are not both `True`, so Python skips line 4.'] },
          { line: 5, names: { rating: 'PG', age: 16 }, out: 'Next, please.', say: ['Nobody says sorry to this person. The program is right for both films now.'] },
        ],
      },
      key: ['With `and`, both tests must be `True`.', 'With `or`, it is enough if one of them is `True`. For example: `day == "Saturday" or day == "Sunday"`.', 'Each side needs a whole test. Python cannot read `age >= 13 and <= 15`.'],
      scratch: 'Scratch has **and** and **or** blocks too. They work in the same way.',
    },
    predict: {
      p: 'This program uses `or`. Answer each of the two tests first, and then join the answers.',
      q: 'What will the screen show?',
      code: 'day = "Sunday"\nif day == "Saturday" or day == "Sunday":\n    print("Weekend price")\nelse:\n    print("Weekday price")',
      options: [
        { out: 'Weekend price', ok: 1, say: 'The first test is `False`, but the second is `True`. With `or`, one is enough.' },
        { out: 'Weekday price', say: 'This would be right with `and`, because the day cannot be both. With `or`, it is enough if one test is `True`.' },
        { out: 'Weekend price\nWeekday price', say: 'One test is `False` and one is `True`, but `or` turns them into a single answer. Then only one part runs.' },
        { out: 'False\nTrue', say: 'Those are the right answers to the two tests. `if` uses them to decide, but does not show them.' },
      ],
      steps: [
        { line: 1, names: { day: 'Sunday' }, say: ['Python stores `Sunday` under the name `day`.'] },
        { line: 2, names: { day: 'Sunday' }, skip: [4, 5], say: ['Is the day the same as `Saturday`? Is it the same as `Sunday`? With `or`, one yes is enough.'] },
        { line: 3, names: { day: 'Sunday' }, say: ['This line belongs to the `if`.'] },
      ],
    },
    change: {
      h: 'Add a second test',
      story: 'Faris stands at the door of the NC16 film. People need to be 16 or above, and they need a ticket. This program asks about both, but tests only the age.',
      task: 'Change line 3 so that people see `Come in` only if they are 16 or above **and** they typed `yes` for the ticket.',
      steps: ['Press **Run**. Type 20, and then `no`. The program says `Come in`, which is wrong.', 'On line 3, add `and` and a second test before the colon.', 'Run it again with 20 and `no`, and then with 20 and `yes`.'],
      lines: ['Asks for an age, and stores it as a number.', 'Asks about the ticket, and stores the answer as text.', 'Tests if the age is 16 or more.', 'Runs when the test is `True`.', 'Otherwise:', 'Runs when the test is `False`.'],
      ask: 1, said: ['20', 'no'],
      starter: 'age = int(input("Age? "))\nticket = input("Ticket, yes or no? ")\nif age >= 16:\n    print("Come in")\nelse:\n    print("Sorry")\n',
      solution: 'age = int(input("Age? "))\nticket = input("Ticket, yes or no? ")\nif age >= 16 and ticket == "yes":\n    print("Come in")\nelse:\n    print("Sorry")\n',
      hint: 'The second test compares text: `ticket == "yes"`. Put it after the first test, with `and` between them, and keep the colon at the end.',
      help: { SyntaxError: 'Python could not read that line. Check for two signs, `==`, in the ticket test, and for the colon at the end.', NameError: 'Python looked up a name, but nothing is stored under it. The word `"yes"` needs quotation marks, because it is text.' },
      check: `both, no_ticket, young, neither = play("20", "yes"), play("20", "no"), play("15", "yes"), play("15", "no")
assert "Come in" in both, "Someone aged 20 with a ticket should see Come in."
assert "Come in" in play("16", "yes"), "Someone who is exactly 16, with a ticket, should see Come in."
assert not ("Come in" in no_ticket and "Come in" in young), "Someone aged 15 with a ticket sees Come in, and so does someone aged 20 without one. Both tests must be True, so which word do you need between them?"
assert "Come in" not in no_ticket, "Someone aged 20 without a ticket still sees Come in. Add a test for the ticket."
assert "Come in" not in young, "Someone aged 15 with a ticket sees Come in. Keep the test for the age as well."
assert "Sorry" in neither and "Sorry" in young and "Sorry" in no_ticket, "Everyone who cannot come in should see Sorry. Keep the else part."
`,
      win: 'It was tested with all four kinds of people: old enough or not, with a ticket or without. Only one kind can come in.',
    },
    order: {
      p: 'On Mondays, people under 18 pay the student price. This person is 15, and it is Monday, so the screen should show this:',
      goal: 'Student price',
      lines: ['    print("Full price")', 'if age < 18 and day == "Monday":', 'day = "Monday"', 'if age < 18 and "Monday":', 'else:', 'age = 15', '    print("Student price")'],
      answer: [5, 2, 1, 6, 4, 0],
      rules: [
        { always: 1, has: 'if age < 18 and "Monday":', say: 'One `if` line has only the word `"Monday"` after `and`. That is not a test, because it does not compare the word with anything. Python would accept any day. Take that line out.' },
        { err: 1, lacks: ['day = "Monday"', 'age = 15'], say: 'Python stopped at a name that has nothing stored under it. One of the first two values is missing.' },
        { err: 1, lacks: ['if age < 18 and day == "Monday":'], say: 'An `else` and the lines with spaces need an `if` above them. Which line starts it?' },
        { err: 1, say: 'Python stopped. Store both values first. After that come the `if` and the `else`, each with one line with spaces below it.' },
        { always: 1, lacks: ['else:', '    print("Full price")'], say: 'It is right for this person. But someone who pays the full price would see nothing. Add the lines for them.' },
        { say: 'The program runs, but the message is wrong for this person. Which price belongs to the `if`?' },
      ],
      good: 'That works. Both tests are `True` for this person. If one were `False`, they would pay the full price.',
    },
    write: {
      story: 'The cinema has a new offer. Tickets are cheap for people aged 60 or above. They are also cheap for everybody on Tuesdays.',
      task: 'Ask for the age and the day. Show `Cheap ticket` if one of the two is right, or if both are. Otherwise, show `Full price`.',
      steps: ['Ask `Age? `, and store the answer as a number under the name `age`.', 'Ask `Day? `, and store the answer as text under the name `day`.', 'Write an `if` line with two tests. Decide if you need `and` or `or`.', 'Show one message below the `if`, and the other below an `else`.'],
      ask: 1, said: ['70', 'Friday'],
      starter: '',
      solution: 'age = int(input("Age? "))\nday = input("Day? ")\nif age >= 60 or day == "Tuesday":\n    print("Cheap ticket")\nelse:\n    print("Full price")\n',
      hint: 'One of the two is enough, so join the tests with `or`. The second test compares text: `day == "Tuesday"`.',
      help: { IndentationError: 'Check the spaces at the start of the lines. `if` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. Check for `==` in the test for the day, and for a colon after `if ...` and after `else`.', TypeError: 'Python cannot compare text with a number. Turn the age into a number with `int`.', NameError: 'Python looked up a name, but nothing is stored under it. The word `"Tuesday"` needs quotation marks.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
assert "still waiting" in play("30"), "It asks only one question. Look at step 2."
old, tue, no, both = (play(a, d).lower() for a, d in (("70", "Friday"), ("30", "Tuesday"), ("30", "Friday"), ("70", "Tuesday")))
assert "still waiting" not in no, "It asks more than two questions. You need only two."
assert "cheap ticket" in both, "Someone aged 70 on a Tuesday should see Cheap ticket."
assert "cheap ticket" in old or "cheap ticket" in tue, "It gives a cheap ticket only when both tests are True. One should be enough, so which word do you need between them?"
assert "cheap ticket" in old, "Someone aged 70 on a Friday should see Cheap ticket. Check the test for the age."
assert "cheap ticket" in tue, "Someone aged 30 on a Tuesday should see Cheap ticket. Check the test for the day."
assert "cheap ticket" not in no, "Someone aged 30 on a Friday should not see Cheap ticket. Check that both sides are whole tests."
assert "full price" in no, "Someone aged 30 on a Friday should see Full price."
assert "full price" not in old + tue + both, "Someone sees both messages. Put Full price below an else."
assert "cheap ticket" in play("60", "Friday").lower(), "Someone who is exactly 60 should see Cheap ticket. Check the sign."
`,
      win: 'It was tested with every mix of age and day. Only one mix pays the full price.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'a = 5\nprint(a > 3 and a < 5)', opts: ['False', 'True', '5', 'True False'],
          say: '5 is more than 3, but 5 is not less than 5. With `and`, both must be `True`.',
          wrong: ['The first test is `True`, but the second is not. 5 is not less than 5.', 'Python shows the answer to the tests, not the number.', '`and` joins the two answers into one.'] },
        { q: 'Which test is `True` for ages 13, 14 and 15 only?', mono: 1, opts: ['age >= 13 and age <= 15', 'age >= 13 or age <= 15', 'age >= 13 and <= 15', 'age > 13 and age < 15'],
          say: 'The age must be at least 13, and also at most 15. Both tests must be `True`.',
          wrong: ['With `or`, one is enough. Every age is at least 13 or at most 15, so this is always `True`.', 'The second side is not a whole test. It must say `age` again.', 'This leaves out 13 and 15, so it is `True` only for 14.'] },
        { q: 'When is `rain or haze` a yes, if each word is a test?', opts: ['When at least one is True', 'Only when both are True', 'Only when exactly one is True', 'When the first one is True'],
          say: 'With `or`, one `True` is enough. Two are fine too.',
          wrong: ['That is how `and` works.', 'In everyday speech, "or" can mean one but not both. In Python, both is also fine.', 'It does not matter which side is `True`.'] },
      ],
    },
  },
});

ZERO.together[3] = {
  title: 'The ticket counter',
  uses: 'input, int, if, elif, else, and tests joined with and',
  problem: {
    h: 'One program for every film',
    p: ['Faris wants one program for the whole counter. It asks for the rating of the film and the age of the person, and then decides.', 'An M18 film is for 18 and above. An NC16 film is for 16 and above. Other films have no age limit here. For a person aged 17 who asks for an M18 film, the screen should look like this:'],
    sign: 'Rating? M18\nAge? 17\nSorry, you must be 18.',
    then: 'You will need three messages: one for M18, one for NC16, and one for everybody who can go in.',
  },
  write: {
    h: 'Build the counter',
    story: 'Build the program a little at a time, and run it after every step.',
    task: 'Write a program that shows `Sorry, you must be 18.`, `Sorry, you must be 16.` or `Enjoy the film.`',
    steps: ['Ask `Rating? ` and store the answer as text under `rating`. Then ask `Age? ` and store the answer as a number under `age`.', 'Write an `if` with two tests: the rating is `M18`, and the age is under 18. Show the message about 18.', 'Write an `elif` with two tests: the rating is `NC16`, and the age is under 16. Show the message about 16.', 'Write an `else` for everybody who can go in.'],
    ask: 1, said: ['M18', '17'],
    starter: '',
    solution: 'rating = input("Rating? ")\nage = int(input("Age? "))\nif rating == "M18" and age < 18:\n    print("Sorry, you must be 18.")\nelif rating == "NC16" and age < 16:\n    print("Sorry, you must be 16.")\nelse:\n    print("Enjoy the film.")\n',
    hint: 'The first test is `if rating == "M18" and age < 18:`. The `elif` has the same shape, with the other rating and the other age.',
    help: { IndentationError: 'Check the spaces at the start of the lines. `if`, `elif` and `else` need none, and the lines below them need four.', SyntaxError: 'Python could not read that line. Check for `==` in the tests, and for a colon at the end of `if`, `elif` and `else`.', TypeError: 'Python cannot compare text with a number. Turn the age into a number with `int`.', ValueError: '`int` was given text that is not a whole number. Ask for the rating first, as text, and then for the age.', NameError: 'Python looked up a name, but nothing is stored under it. Ratings such as `"M18"` need quotation marks.' },
    check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
assert "still waiting" in play("M18"), "It asks only one question. Look at step 1."
assert "still waiting" not in play("PG", "30"), "It asks more than two questions. You need only two."
for rating_, n, want in (("M18", 17, "18."), ("M18", 18, "enjoy"), ("NC16", 15, "16."), ("NC16", 16, "enjoy"), ("NC16", 17, "enjoy"), ("PG", 12, "enjoy"), ("M18", 12, "18.")):
    rows = [x.strip().lower() for x in play(rating_, str(n)).splitlines()[2:] if x.strip()]
    who = "For a " + rating_ + " film and someone aged " + str(n) + ", "
    full = {"18.": "Sorry, you must be 18.", "16.": "Sorry, you must be 16.", "enjoy": "Enjoy the film."}[want]
    assert rows, who + "it shows nothing. It should show: " + full
    assert len(rows) == 1, who + "it shows more than one message. Use if, elif and else."
    assert rows[0].rstrip(".") == full.lower().rstrip("."), who + "it should show: " + full
`,
    win: 'It was tested with seven people and three ratings. The program was right each time.',
  },
  more: ['Add R21 films, which are for people aged 21 and above.', 'Ask how many tickets the person wants, and work out the cost.', 'Write a program that helps people to choose something in your school, such as a CCA.'],
  explain: ['Why does each test need `and`, and not `or`?', 'What would happen if someone types `m18` with a small m?', 'Which ages would you use to test the program, and why?'],
  back: [10, 12, 13],
};
