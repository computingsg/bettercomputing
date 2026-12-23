// Unit 1: Show and store. Lesson 3 is in lessons.js, and is the model for the others.
Object.assign(ZERO.written, {
  1: {
    title: 'Show a message',
    know: 'You do not need to know anything yet. Python is a language for giving instructions to a computer. In this lesson, you will write your first ones.',
    after: 'show words with `print`',
    problem: {
      h: 'The sign is blank',
      p: ['Mr Rahim sells ice cream from a cart. He has bought an electronic sign, but it shows nothing. People walk past, because they do not know what he sells.', 'The sign has a small computer inside. It shows only what a program tells it to show.'],
      sign: '',
      then: 'You will write a program that puts words on the sign.',
    },
    walk: {
      h: 'Meet your first line',
      p: 'This program has two lines. Press the button to run one line at a time, and watch the sign.',
      code: 'print("Hello!")\nprint("Ice cream here")',
      steps: [
        { line: 1, out: 'Hello!', say: ['`print` tells Python to show something. What it should show goes inside the brackets.', 'The quotation marks tell Python where the words start and where they end. The sign does not show them.'] },
        { line: 2, out: 'Ice cream here', say: ['Python goes on to line 2. This is another `print`, so the words go on a new line of the sign.'] },
      ],
      key: ['Python runs the lines from top to bottom, one at a time.', '`print` shows the words between the quotation marks, exactly as they are typed.'],
      word: ['program', 'A **program** is a list of instructions for a computer. This one has two instructions.'],
      scratch: 'This is like the **say** block. The words go between the quotation marks.',
    },
    predict: {
      p: 'Read both lines first. Think about where each word will appear, and whether the quotation marks will appear too.',
      q: 'What will the sign show?',
      code: 'print("Corn")\nprint("Yam")',
      options: [
        { out: 'Corn\nYam', ok: 1, say: 'Python runs line 1 and then line 2. Each `print` starts a new line on the sign.' },
        { out: '"Corn"\n"Yam"', say: 'The quotation marks are for Python. They show where the words start and end, and they do not appear on the sign.' },
        { out: 'Corn Yam', say: 'Each `print` puts its words on a line of their own, so Yam goes below Corn.' },
        { out: 'Yam\nCorn', say: 'New words go below the old ones. Python runs line 1 first, so Corn is at the top.' },
      ],
      steps: [
        { line: 1, say: ['Which word is between the quotation marks? Python shows that word, without the marks.'] },
        { line: 2, say: ['This is a second `print`. Its word goes on a new line, below the first.'] },
      ],
    },
    change: {
      story: 'Mr Rahim wants the second line of the sign to tell people when he closes.',
      task: 'Make the second line of the sign say `Open until 6 pm`. Leave the first line as it is.',
      steps: ['Press **Run** first, to see the sign as it is now.', 'On line 2, change only the words between the quotation marks.', 'Press **Run** again.'],
      lines: ['Shows `Hello!`', 'Shows `Ice cream here` on the next line.'],
      starter: 'print("Hello!")\nprint("Ice cream here")\n',
      solution: 'print("Hello!")\nprint("Open until 6 pm")\n',
      hint: 'Keep `print`, both brackets and both quotation marks. Change only `Ice cream here`.',
      help: { SyntaxError: 'Python could not read that line. Check that it still has two brackets and two quotation marks.', NameError: 'Python could not use a word on that line. Check that the words are between quotation marks, and that `print` is in small letters.' },
      check: `shown = [x.strip() for x in OUT.splitlines()]
assert "Ice cream here" not in shown, "The sign still says Ice cream here. Change those words on line 2."
assert shown[:1] == ["Hello!"], "The first line of the sign should still say Hello!"
assert len(shown) == 2, "The sign should have two lines. Yours has " + str(len(shown)) + "."
assert shown[1].lower().replace(" ", "") == "openuntil6pm", "The second line should say Open until 6 pm. Yours says " + shown[1] + "."
`,
      win: 'You changed the words, and Python shows the new ones. `print` works in the same way for any words.',
    },
    order: {
      p: 'Mr Rahim wants a sign for the morning. It should look like this:',
      goal: 'Good morning\nWelcome\nCorn or yam?',
      lines: ['print("Welcome")', 'print("Corn or yam?")', 'print("welcome")', 'print("Good morning")'],
      answer: [3, 0, 1],
      rules: [
        { has: 'print("welcome")', say: 'One line has a small w in `welcome`. Python shows exactly what is typed, so the sign does not match. Tap that line to take it out.' },
        { lacks: ['print("Welcome")', 'print("Corn or yam?")', 'print("Good morning")'], say: 'The program runs, but part of the sign is missing. Compare the two signs.' },
        { say: 'All the words are there, but in the wrong order. Python runs the top line first, so its words are at the top of the sign.' },
      ],
      good: 'That works. The order of the lines is the order of the words on the sign.',
    },
    write: {
      story: 'Write a sign for a stall of your own. You can sell anything.',
      task: 'Write a sign with at least two lines. The box is empty, so you will type everything yourself.',
      steps: ['On line 1, use `print` to welcome people.', 'On line 2, use `print` to say what you sell.', 'Press **Run**. Add more lines if you like.'],
      starter: '',
      solution: 'print("Welcome!")\nprint("Fish balls, freshly made")\n',
      hint: 'Each line looks like `print("Hello!")`. It has the word `print`, an opening bracket, your words between quotation marks, and a closing bracket.',
      help: { SyntaxError: 'Python could not read that line. Check for two brackets and two quotation marks.', NameError: 'Python could not use a word on that line. Check that your words are between quotation marks, and that `print` is in small letters.' },
      check: `shown = [x for x in OUT.splitlines() if x.strip()]
assert len(shown) > 0, "The sign is still empty. Write a line that starts with print."
assert len(shown) >= 2, "The sign has one line. Add another print on the next line."
`,
      win: 'You wrote a program from an empty box. Change the words and run it as often as you like.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'print("2 + 3")', opts: ['2 + 3', '5', '"2 + 3"', '23'],
          say: '`print` shows what is between the quotation marks, exactly as it is typed. It does not work out the sum.',
          wrong: ['With quotation marks, `2 + 3` is only text. You will meet sums in lesson 5.', 'The quotation marks are not shown.', 'Python does not join or change what is between the marks.'] },
        { q: 'Which line shows the words Mind the step?', mono: 1, opts: ['print("Mind the step")', 'print(Mind the step)', '"Mind the step"', 'show("Mind the step")'],
          say: 'It needs the word `print`, two brackets, and quotation marks round the words.',
          wrong: ['The quotation marks are missing, so Python cannot tell that these are words to show.', 'These are words, but there is no `print` to show them.', 'Python does not know the word `show`. The instruction is called `print`.'] },
        { q: 'What does this program show, from top to bottom?', code: 'print("Tea")\nprint("Milk")\nprint("Tea")', opts: ['Tea, Milk, Tea', 'Tea, Tea, Milk', 'Tea, Milk', 'Milk, Tea, Milk'],
          say: 'Python runs all three lines in order. It does not matter that two of them are the same.',
          wrong: ['Python does not put the same words together. It follows the order of the lines.', 'Python does not leave out a line because it has seen it before.', 'Python starts at the top line, which shows Tea.'] },
      ],
    },
  },

  2: {
    title: 'Read an error message',
    know: 'You need two things from lesson 1. `print("Hello")` shows the words between the quotation marks, and Python runs the lines from top to bottom.',
    after: 'use an error message to find a mistake and fix it',
    problem: {
      h: 'The sign shows something strange',
      p: ['Mr Rahim typed three lines for his sign this morning. The words did not appear. The sign shows a message about line 2, and he thinks that he has broken it.', 'The sign is not broken. Python could not read one of his lines, and the message says which line to look at.'],
      code: 'print("Open today")\nprint("Corn)\nprint("Yam")',
      sign: 'Line 2. SyntaxError',
      then: 'You will learn to read the message and fix the line. Everyone who writes programs sees messages like this.',
    },
    walk: {
      h: 'Meet the message',
      p: 'This is his program. Press the button to run it, and read the whole message.',
      code: 'print("Open today")\nprint("Corn)\nprint("Yam")',
      steps: [
        { line: 2, err: 'Line 2. SyntaxError: unterminated string literal (detected at line 2)', say: ['**Line 2** tells you where to look.', '**SyntaxError** means that Python could not read the line. The rest gives a reason in technical words. Here, `unterminated string literal` means that some text has no closing quotation mark.', 'Look at line 2. There is a mark before Corn, but none after it. Python reads every line before it runs the first one, so the sign shows none of the words.'] },
      ],
      then: {
        p: 'Mr Rahim adds the missing quotation mark on line 2. Run the program again.',
        code: 'print("Open today")\nprint("Corn")\nprint("Yam")',
        steps: [
          { line: 1, out: 'Open today', say: ['Python can read every line now, so it starts at line 1.'] },
          { line: 2, out: 'Corn', say: ['Line 2 has both quotation marks. It works.'] },
          { line: 3, out: 'Yam', say: ['There was nothing wrong with line 3. It could not run before, because line 2 stopped the whole program.'] },
        ],
      },
      key: ['Read the line number first, and look at that line.', 'Then check three things: two quotation marks, two brackets, and the spelling of `print`.'],
      word: ['bug', 'A mistake in a program is called a **bug**. Finding it and fixing it is called debugging.'],
    },
    predict: {
      h: 'Find the line',
      p: 'One line of this program has a mistake. On each line, count the quotation marks and the brackets. There should be two of each.',
      q: 'Which line will the message name?',
      code: 'print("Cash or card")\nprint("Two scoops"\nprint("Thank you")',
      options: [
        { t: 'Line 1', say: 'Line 1 has two quotation marks and two brackets, so Python can read it. Line 2 has no closing bracket.' },
        { t: 'Line 2', ok: 1, say: 'Line 2 has an opening bracket but no closing one. The message says that `(` was never closed.' },
        { t: 'Line 3', say: 'Line 3 is complete. The closing bracket is missing from line 2.' },
        { t: 'No line, because it will run', say: 'It cannot run yet. Line 2 has no closing bracket, so Python cannot read it.' },
      ],
      steps: [
        { line: 1, say: ['Count the quotation marks, and then the brackets. Are there two of each?'] },
        { line: 2, say: ['Count again on this line. Look at the very end of it.'] },
        { line: 3, say: ['Count once more. Which of the three lines had something missing?'] },
      ],
    },
    change: {
      h: 'Fix two mistakes',
      story: 'This program has two mistakes. Python tells you about one at a time.',
      task: 'Fix the program so that the sign shows all three lines.',
      steps: ['Press **Run**, and read the line number in the message.', 'Fix that line, and press **Run** again.', 'A new message is not a step back. It means that you fixed the first mistake. Now fix the second.'],
      starter: 'print("Open today")\nprint("Corn or yam)\nprnt("Free taste")\n',
      solution: 'print("Open today")\nprint("Corn or yam")\nprint("Free taste")\n',
      hint: 'Line 2 needs a closing quotation mark after `yam`. On line 3, compare the first word with the first word on line 1.',
      help: { SyntaxError: 'Read the line number, and look at that line. Does it have two quotation marks and two brackets?', NameError: 'Python can read every line now, but it does not know a word on this line. Compare its first word with the first word on line 1.' },
      check: `shown = [x.strip() for x in OUT.splitlines()]
assert len(shown) == 3, "The sign should have three lines. Yours has " + str(len(shown)) + ". Fix the lines, and do not delete them."
assert shown == ["Open today", "Corn or yam", "Free taste"], "The words have changed. The sign should say Open today, then Corn or yam, then Free taste."
`,
      win: 'You used two messages to fix two mistakes: a missing quotation mark, and a word that was spelt wrongly.',
    },
    order: {
      p: 'Some of the lines below have a mistake. Use only the lines that Python can read, to make this sign:',
      goal: 'Now open\nCorn or yam\nThank you',
      q: 'Tap the lines in the right order. Two lines are not needed.',
      lines: ['print("Corn or yam)', 'print("Thank you")', 'print("Now open")', 'print("Thank you"', 'print("Corn or yam")'],
      broken: 1,
      answer: [2, 4, 1],
      rules: [
        { has: 'print("Corn or yam)', say: 'One of your lines has no closing quotation mark. The message on the sign names it. Take that line out.' },
        { has: 'print("Thank you"', say: 'One of your lines has no closing bracket. The message on the sign helps you to find it. Take that line out.' },
        { lacks: ['print("Now open")', 'print("Corn or yam")', 'print("Thank you")'], say: 'Python can read all your lines, but part of the sign is missing. Compare the two signs.' },
        { say: 'Python can read all your lines, but the order is different. Compare the two signs.' },
      ],
      good: 'That works. Each of your lines has two quotation marks and two brackets.',
    },
    write: {
      story: 'Now write a longer sign of your own. The longer it is, the more likely you are to meet a message.',
      task: 'Write a sign with at least four lines. If a message appears, use it to find the mistake.',
      steps: ['Write four lines that start with `print`.', 'Press **Run**.', 'If there is a message, read the line number, fix that line, and run the program again.'],
      starter: '',
      solution: 'print("Welcome!")\nprint("Hand-made kites")\nprint("Ask to try one")\nprint("We close at 5 pm")\n',
      hint: 'Every line looks like `print("Welcome!")`. Check each line for `print`, two brackets and two quotation marks.',
      help: { SyntaxError: 'Read the line number, and look at that line. Does it have two quotation marks and two brackets?', NameError: 'Python does not know a word on this line. Check the spelling of `print`, and check that your words are between quotation marks.' },
      check: `shown = [x for x in OUT.splitlines() if x.strip()]
assert len(shown) > 0, "The sign is still empty. Write a line that starts with print."
assert len(shown) >= 4, "The sign needs at least four lines. Yours has " + str(len(shown)) + "."
`,
      win: 'Your program runs. To practise, take out one bracket on purpose, run it, and read the message. Then put the bracket back.',
    },
    check: {
      qs: [
        { q: 'You see a message that starts with Line 4. SyntaxError. What should you do first?', opts: ['Look closely at line 4', 'Check from line 1 again', 'Delete line 4 and go on', 'Run the program again'],
          say: 'The line number tells you where to look. Check the quotation marks, the brackets and the spelling on that line.',
          wrong: ['You can save time. Python has told you which line to look at.', 'Then you lose what the line should do. The mistake is often one missing mark.', 'Nothing has changed, so the same message will appear.'] },
        { q: 'What is missing from this line?', code: 'print("Mango lassi)', opts: ['A quotation mark', 'A bracket', 'A capital letter', 'Nothing'],
          say: 'There is a quotation mark before Mango, but none after lassi.',
          wrong: ['Both brackets are there. Count the quotation marks.', 'Capital letters between the marks do not matter to Python. Count the quotation marks.', 'Count the quotation marks. There should be two.'] },
        { q: 'Line 3 of this program has no closing quotation mark. What will the sign show?', code: 'print("Red")\nprint("Green")\nprint("Blue)', opts: ['Only the message', 'Red, Green, then the message', 'Red and Green only', 'Red, Green and Blue'],
          say: 'Python reads every line before it runs the first one. It cannot read line 3, so it runs nothing.',
          wrong: ['Python finds this kind of mistake before it runs line 1, so Red and Green are not shown.', 'Python does not leave out a line that it cannot read. It stops and tells you.', 'Python does not repair the line. It needs the closing mark.'] },
      ],
    },
  },

  4: {
    title: 'Words and values on one line',
    know: 'You need one thing from lesson 3. `print("flavour")` shows the word itself, and `print(flavour)` shows the value stored under that name.',
    after: 'show words and stored values on one line, with commas between them',
    problem: {
      h: 'The sign is full',
      p: ['Mr Rahim\'s sign has room for four lines. He now sells two flavours, and each one takes up two lines.', 'He would like to add a price, but there is no space left.'],
      code: 'first = "corn"\nsecond = "yam"\nprint("On the left:")\nprint(first)\nprint("On the right:")\nprint(second)',
      sign: 'On the left:\ncorn\nOn the right:\nyam',
      then: 'You will put words and a stored value on **the same line**, so that the sign needs two lines and not four.',
    },
    walk: {
      p: 'Press the button to run one line at a time. Look closely at the brackets on line 2.',
      code: 'flavour = "corn"\nprint("Today:", flavour)',
      steps: [
        { line: 1, names: { flavour: 'corn' }, say: ['You know this line. Python stores `corn` under the name `flavour`.'] },
        { line: 2, names: { flavour: 'corn' }, out: 'Today: corn', say: ['There are two things inside the brackets, with a **comma** between them.', 'The first has quotation marks, so Python shows the words. The second has none, so Python looks up the name and shows `corn`.', 'Python puts a space between the two things. You do not have to type it.'] },
      ],
      key: ['A comma separates the things that `print` should show.', 'Python shows them on one line, with a space between them.'],
    },
    predict: {
      p: 'There are three things inside the brackets this time. For each one, ask: does it have quotation marks?',
      q: 'What will the sign show?',
      code: 'flavour = "yam"\nprint("Free", flavour, "today")',
      options: [
        { out: 'Free yam today', ok: 1, say: '`Free` and `today` have quotation marks, so Python shows them. `flavour` has none, so Python looks it up. A space goes between each.' },
        { out: 'Free flavour today', say: '`flavour` has no quotation marks here, so Python looks up the name and shows `yam`.' },
        { out: 'Freeyamtoday', say: 'You chose the right words. Python also puts a space wherever there is a comma.' },
        { out: 'Free, yam, today', say: 'You chose the right words. The commas are for Python. It shows a space in their place.' },
      ],
      steps: [
        { line: 1, names: { flavour: 'yam' }, say: ['Python stores `yam` under the name `flavour`.'] },
        { line: 2, names: { flavour: 'yam' }, say: ['Go through the three things, one by one. Which ones have quotation marks? Which one does Python look up?', 'Then remember what Python puts between them.'] },
      ],
    },
    change: {
      h: 'Turn two lines into one',
      story: 'This program uses two lines of the sign for one flavour.',
      task: 'Make the sign show `Today: mango` on **one line**.',
      steps: ['Press **Run** first, to see the sign as it is now.', 'Inside the brackets on line 2, add a comma and then `flavour`.', 'Delete line 3, because you do not need it now.'],
      lines: ['Stores `mango` under the name `flavour`.', 'Shows the word `Today:`', 'Looks up `flavour`, and shows what is stored there.'],
      starter: 'flavour = "mango"\nprint("Today:")\nprint(flavour)\n',
      solution: 'flavour = "mango"\nprint("Today:", flavour)\n',
      hint: 'Line 2 should look like the new line that you met: words between quotation marks, then a comma, then a name.',
      help: { SyntaxError: 'Python could not read that line. Check for the comma between the two things, and for two brackets.' },
      check: `shown = [" ".join(x.split()) for x in OUT.splitlines() if x.strip()]
assert shown != ["Today:", "mango"], "The sign still uses two lines. Put both things inside the brackets on line 2."
assert shown != ["Today: mango", "mango"], "Line 2 is right. The sign shows mango a second time, so delete line 3."
assert "flavour" not in " ".join(shown), "The sign shows the word flavour. Take away the quotation marks round it, so that Python looks up the name."
assert shown == ["Today: mango"], "The sign should show Today: mango on one line."
assert "print(" in CODE and "flavour" in CODE.split("print(", 1)[1], "The sign is right, but you typed the word mango. Use the name flavour, so that the sign changes when the flavour does."
`,
      win: 'One `print` now shows the words and the value. If the flavour changes, the sign will still be right.',
    },
    order: {
      p: 'Mr Rahim wants the sign to look like this:',
      goal: 'We close at 6 pm\nTomorrow: corn',
      lines: ['print("Tomorrow:", flavour)', 'closing = "6 pm"', 'print("We close at closing")', 'flavour = "corn"', 'print("We close at", closing)'],
      answer: [1, 3, 4, 0],
      rules: [
        { has: 'print("We close at closing")', say: 'In `print("We close at closing")`, the word closing is between the quotation marks. So Python shows the word, and not the time. Take that line out.' },
        { err: 1, lacks: ['closing = "6 pm"', 'flavour = "corn"'], say: 'Python stopped at a name that has nothing stored under it. One of the lines with `=` is missing.' },
        { err: 1, say: 'Python stopped at a name that has nothing stored under it yet. The line that stores a value must come before the line that shows it.' },
        { lacks: ['print("Tomorrow:", flavour)', 'print("We close at", closing)'], say: 'The program runs, but part of the sign is missing. Compare the two signs.' },
        { say: 'Both parts are there, but in the wrong order. Compare the two signs.' },
      ],
      good: 'That works. Each value is stored before the line that shows it.',
    },
    write: {
      story: 'Write a sign for your own stall that shows what you sell and what it costs, on one line.',
      task: 'Write three lines. The sign should show something like `Fish balls cost $2`.',
      steps: ['Store the thing that you sell under the name `item`.', 'Store its price under the name `price`. Write it as text, such as `"$2"`.', 'Use one `print` to show the item, the word `cost`, and the price.'],
      starter: '',
      solution: 'item = "Fish balls"\nprice = "$2"\nprint(item, "cost", price)\n',
      hint: 'Line 3 has three things inside the brackets, with commas between them: a name, a word with quotation marks, and a name.',
      help: { NameError: 'Python looked up a name, but nothing is stored under it. Check that the names on line 3 are spelt as they are on lines 1 and 2, and that `cost` has quotation marks.', SyntaxError: 'Python could not read that line. Check for a comma between each thing, and for two of each quotation mark and bracket.' },
      check: `assert "item" in globals(), "Nothing is stored under the name item yet. Look at step 1."
assert "price" in globals(), "Nothing is stored under the name price yet. Look at step 2."
shown = [" ".join(x.split()) for x in OUT.splitlines() if x.strip()]
a, b = " ".join(str(item).split()), " ".join(str(price).split())
assert a and b, "One of your values is empty. Write something between its quotation marks."
assert shown, "The sign is still empty. Look at step 3."
assert any(a in x for x in shown), "The sign does not show your item. Use the name item inside the brackets, without quotation marks."
assert any(b in x for x in shown), "The sign does not show your price. Use the name price inside the brackets, without quotation marks."
assert any(a in x and b in x for x in shown), "The item and the price are on different lines. Put both inside the same brackets, with a comma between them."
assert any("cost" in x for x in shown), "Add the word cost between the item and the price. It needs quotation marks."
assert "print(item," in CODE.replace(" ", ""), "The sign is right. Now use the names item and price inside the brackets, so that the sign changes when they do."
`,
      win: 'The sign puts two stored values and a word on one line. Change the price on line 2, and run it again.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'seat = "B12"\nprint("Seat", seat)', opts: ['Seat B12', 'Seat seat', 'SeatB12', 'Seat, B12'],
          say: 'Python shows the word `Seat`, then a space, then the value stored under `seat`.',
          wrong: ['The second `seat` has no quotation marks, so Python looks it up.', 'Python puts a space where the comma is.', 'The comma itself is not shown. Python puts a space there.'] },
        { q: 'The name `friend` stores the text Ravi. Which line shows Hello Ravi?', mono: 1, opts: ['print("Hello", friend)', 'print("Hello friend")', 'print("Hello" friend)', 'print("Hello, friend")'],
          say: 'The word has quotation marks, the name has none, and a comma separates them.',
          wrong: ['Here `friend` is between the quotation marks, so Python shows the word friend.', 'There is no comma between the two things, so Python cannot read the line.', 'The comma is between the quotation marks, so it is only part of the text.'] },
        { q: 'What does this program show?', code: 'day = "Monday"\nprint(day, "special")', opts: ['Monday special', 'day special', 'special Monday', 'Monday "special"'],
          say: 'Python shows the things in the order that you write them. A stored value can come first.',
          wrong: ['`day` has no quotation marks, so Python looks up the name.', 'Python keeps the order inside the brackets. `day` comes first.', 'The quotation marks are not shown.'] },
      ],
    },
  },
});

ZERO.together[1] = {
  title: 'A whole sign',
  uses: 'print, names for values, and commas',
  problem: {
    h: 'One sign for the weekend',
    p: ['Mr Rahim is going to a weekend market. He wants a new sign with his flavour, a free taste and his closing time.', 'He will sell out quickly and change the flavour many times. So the flavour must be stored once.'],
    sign: 'Flavour: durian\nFree taste of durian\nWe close at 9 pm',
    then: 'There is nothing new here. You have used every kind of line that you need.',
  },
  write: {
    h: 'Build the sign',
    story: 'Make the sign above.',
    task: 'Write a program that shows those three lines. Store the flavour and the closing time first.',
    steps: ['Store `durian` under the name `flavour`, and `9 pm` under the name `closing`.', 'Show the first line of the sign, using `flavour`. Run it.', 'Add the second line, which uses `flavour` again. Run it.', 'Add the last line, using `closing`.'],
    starter: '',
    solution: 'flavour = "durian"\nclosing = "9 pm"\nprint("Flavour:", flavour)\nprint("Free taste of", flavour)\nprint("We close at", closing)\n',
    hint: 'You need five lines: two that store values and three that start with `print`. The third looks like `print("Flavour:", flavour)`.',
    help: { NameError: 'Python looked up a name, but nothing is stored under it. Check the spelling, and check that the line that stores it comes first.', SyntaxError: 'Python could not read that line. Check the quotation marks, the brackets and the comma.' },
    check: `assert "flavour" in globals(), "Nothing is stored under the name flavour yet. Look at step 1."
assert "closing" in globals(), "Nothing is stored under the name closing yet. Look at step 1."
shown = [" ".join(x.split()).lower() for x in OUT.splitlines() if x.strip()]
f, c = str(flavour).strip().lower(), str(closing).strip().lower()
want = ["flavour: " + f, "free taste of " + f, "we close at " + c]
assert shown, "The sign is still empty. Look at step 2."
assert want[0] in shown, "The sign needs a line that says " + want[0].capitalize() + "."
assert want[1] in shown, "The sign needs a line that says " + want[1].capitalize() + "."
assert want[2] in shown, "The sign needs a line that says " + want[2].capitalize() + "."
assert shown == want, "All three lines are there. Check their order, and check for extra lines."
assert CODE.count("flavour") >= 3, "The sign is right. Now use the name flavour in both lines that show it, so that you can change it in one place."
`,
    win: 'The sign works. Now change the flavour on line 1. Both lines on the sign change with it.',
  },
  more: ['Add a price. Store it under a name first.', 'Make the sign advertise something that your own class could sell at a school fair.', 'Give your program to a friend. Can they change the flavour without help?'],
  explain: ['Why is the flavour stored once and used twice?', 'Which words have quotation marks, and which have none? Why?', 'What would happen if the first two lines were at the bottom?'],
  back: [1, 3, 4],
};
