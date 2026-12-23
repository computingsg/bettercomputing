// Unit 2: Numbers and answers. Hui Min and her friends work out the bill at a steamboat dinner.
Object.assign(ZERO.written, {
  5: {
    title: 'Let Python do the sums',
    know: 'You can store text under a name, as in `flavour = "yam"`, and show words and a value on one line, as in `print("Today:", flavour)`.',
    after: 'store numbers and let Python work with them',
    problem: {
      h: 'What will dinner cost?',
      p: ['Hui Min and four friends are having steamboat. Each person pays $24, so she types the sum on her tablet.', 'The tablet shows the sum, but not the answer. The sum is between quotation marks, so Python thinks it is only text.'],
      code: 'print("24 * 5")',
      sign: '24 * 5',
      then: 'You will write a sum that Python can work out. On a keyboard, `*` means multiply.',
    },
    walk: {
      p: 'Press the button to run one line at a time. Look at what Python stores on line 1.',
      code: 'total = 24 * 5\nprint("Total:", total)',
      steps: [
        { line: 1, names: { total: 120 }, say: ['There are no quotation marks, so `24` and `5` are **numbers**, and Python can work with them.', 'Python does the right side first: 24 times 5 is 120. Then it stores `120` under the name `total`. It stores the answer, not the sum.'] },
        { line: 2, names: { total: 120 }, out: 'Total: 120', say: ['Python looks up `total`, as it does with text, and shows `120`.'] },
      ],
      key: ['Numbers have no quotation marks. With quotation marks, `"24"` is text.', 'Use `+` to add, `-` to subtract, `*` to multiply and `/` to divide.', 'Python works out the right side first, and then stores the answer.'],
    },
    predict: {
      p: 'Look for quotation marks on lines 2 and 3. They decide whether Python sees text or a sum.',
      q: 'What will the screen show?',
      code: 'price = 8\nprint("price * 3")\nprint(price * 3)',
      options: [
        { out: 'price * 3\n24', ok: 1, say: 'Line 2 has quotation marks, so Python shows the text. Line 3 has none, so Python looks up `price` and works out 8 times 3.' },
        { out: '24\n24', say: 'Line 3 is right. Line 2 has quotation marks, so Python shows that text and does no sum.' },
        { out: 'price * 3\n8 * 3', say: 'Line 2 is right. On line 3, Python does not stop when it has looked up `price`. It works out the sum too, and shows 24.' },
        { out: '8 * 3\n24', say: 'Line 3 is right. On line 2, Python does not look up anything between quotation marks, so the word `price` stays.' },
      ],
      steps: [
        { line: 1, names: { price: 8 }, say: ['Python stores the number 8 under the name `price`.'] },
        { line: 2, names: { price: 8 }, say: ['Are there quotation marks round `price * 3`? If there are, it is only text.'] },
        { line: 3, names: { price: 8 }, say: ['Are there quotation marks here? If there are none, Python looks up `price` and then does the sum.'] },
      ],
    },
    change: {
      story: 'Two more friends are coming, so there will be seven people. The price has not changed.',
      task: 'Make the program show the total for seven people. Change **only one line**.',
      steps: ['Press **Run** first, to see the total for five.', 'Find the line that stores the number of people.', 'Change that number, and press **Run** again.'],
      lines: ['Stores the price for one person, in dollars.', 'Stores the number of people.', 'Multiplies the two numbers, and stores the answer under `total`.', 'Shows the word and the total.'],
      starter: 'price = 24\npeople = 5\ntotal = price * people\nprint("Total:", total)\n',
      solution: 'price = 24\npeople = 7\ntotal = price * people\nprint("Total:", total)\n',
      hint: 'Line 2 stores the number of people. Write 7 there, without quotation marks.',
      check: `assert "people" in globals() and "price" in globals() and "total" in globals(), "Keep the names price, people and total."
assert not isinstance(people, str), "You put quotation marks round the number, so Python sees text. Take them away."
assert people != 5, "It still works out the total for five people. Which line stores the number of people?"
assert people == 7, "There should be seven people. Your program has " + str(people) + "."
assert price == 24, "The price for one person is still 24. Put it back."
assert "168" in OUT, "The total for seven people should be 168. Line 3 should still say total = price * people."
assert "price*people" in CODE.replace(" ", "") or "people*price" in CODE.replace(" ", ""), "The total is right, but you changed more than one line. Line 3 should still say total = price * people."
`,
      win: 'You changed one number, and Python worked out the new total. Names make a sum easy to change.',
    },
    order: {
      p: 'The friends buy six drinks at $2 each. The screen should show this:',
      goal: 'Drinks: 12',
      lines: ['print("Drinks:", cost)', 'cost = "cups * 2"', 'cups = 6', 'cost = cups * 2'],
      answer: [2, 3, 0],
      rules: [
        { always: 1, has: 'cost = "cups * 2"', say: 'In `cost = "cups * 2"`, the sum is between quotation marks. So Python stores the text, and does not work it out. Take that line out.' },
        { err: 1, lacks: ['cups = 6', 'cost = cups * 2'], say: 'Python stopped at a name that has nothing stored under it. One of the lines with `=` is missing.' },
        { err: 1, say: 'Python stopped at a name that has nothing stored under it yet. Python can use a number only after the line that stores it.' },
        { lacks: ['print("Drinks:", cost)'], say: 'The program runs, but it does not show anything. Which line shows the cost?' },
        { say: 'The program runs, but the screen is not the same. Compare the two screens.' },
      ],
      good: 'That works. Python needs the number of cups before it can work out the cost.',
    },
    write: {
      story: 'The friends order plates of noodles. Each plate costs $3, and they want four plates.',
      task: 'Write a program that works out the cost of the noodles and shows it.',
      steps: ['Store the price of one plate under the name `price`.', 'Store the number of plates under the name `plates`.', 'Multiply them, and store the answer under the name `cost`.', 'Show the word `Noodles:` and the cost on one line.'],
      starter: '',
      solution: 'price = 3\nplates = 4\ncost = price * plates\nprint("Noodles:", cost)\n',
      hint: 'You need four lines. The third looks like `total = price * people`, with your own names. Numbers have no quotation marks.',
      help: { NameError: 'Python looked up a name, but nothing is stored under it. Check that the names are spelt the same on every line.', TypeError: 'Python cannot multiply these two. Check that neither number has quotation marks.' },
      check: `for name, step in (("price", "1"), ("plates", "2"), ("cost", "3")):
    assert name in globals(), "Nothing is stored under the name " + name + " yet. Look at step " + step + "."
assert not isinstance(price, str) and not isinstance(plates, str), "One of your numbers has quotation marks, so Python sees text. Take the quotation marks away."
assert price == 3 and plates == 4, "Check the two numbers. One plate costs 3, and there are 4 plates."
assert cost == 12, "The cost should be 12. Yours is " + str(cost) + ". Multiply the price by the number of plates."
assert "12" in OUT, "The cost is right, but the screen does not show it. Look at step 4."
assert "noodles" in OUT.lower(), "Show the word Noodles: before the cost."
assert "price*plates" in CODE.replace(" ", "") or "plates*price" in CODE.replace(" ", ""), "The answer is right. Now let Python work it out: use the names price and plates in step 3."
`,
      win: 'Python did the sum. Change the number of plates, run it again, and check the answer in your head.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'left = 10 - 3\nprint(left)', opts: ['7', '10 - 3', 'left', '10'],
          say: 'Python works out the right side first, and stores 7 under the name `left`.',
          wrong: ['Python stores the answer, not the sum, because there are no quotation marks.', 'There are no quotation marks round `left` on line 2, so Python looks up the name.', 'Python works out the whole right side, not only the first number.'] },
        { q: 'Which line works out 3 times 15 and stores it under the name total?', mono: 1, opts: ['total = 3 * 15', 'total = "3 * 15"', 'total = 3 x 15', '3 * 15 = total'],
          say: 'The name goes on the left. The sum goes on the right, without quotation marks and with `*`.',
          wrong: ['With quotation marks, Python stores the text and does no sum.', 'Python uses `*` to multiply. It cannot read the letter x here.', 'This is the wrong way round. The name goes on the left of `=`.'] },
        { q: 'What does this program show?', code: 'cups = 5\nbowls = cups + 2\nprint(cups)', opts: ['5', '7', '2', 'cups'],
          say: 'Line 2 uses the value of `cups`, but does not change it. The answer 7 is stored under `bowls`.',
          wrong: ['7 is stored under `bowls`. The program shows `cups`.', 'The 2 is only used in the sum on line 2.', 'There are no quotation marks round `cups` on line 3, so Python looks up the name.'] },
      ],
    },
  },

  6: {
    title: 'Change a value',
    know: 'Python works out the right side of `=` first, and then stores the answer under the name on the left, as in `total = 24 * 5`.',
    after: 'change a stored number by adding to it or taking away from it',
    problem: {
      h: 'One more plate',
      p: ['The bill was $120. Then Hui Min ordered a plate of prawns for $6.', 'She added a line with a new name for the new total. If they order ten more things, she will need ten more names.'],
      code: 'total = 120\nnew_total = total + 6\nprint("Total:", new_total)',
      sign: 'Total: 126',
      then: 'You will keep **one name**, and change the number stored under it.',
    },
    walk: {
      p: 'Press the button to run one line at a time. Watch the number stored under `total`, most of all on line 3.',
      code: 'total = 120\nprint("Total:", total)\ntotal = total + 6\nprint("Total:", total)',
      steps: [
        { line: 1, names: { total: 120 }, say: ['Python stores 120 under the name `total`.'] },
        { line: 2, names: { total: 120 }, out: 'Total: 120', say: ['The screen shows 120, because that is stored under `total` now.'] },
        { line: 3, names: { total: 126 }, say: ['This is the new line. Start with the **right side**. Python looks up `total`, which is 120, and adds 6. The answer is 126.', 'Then Python stores 126 under the same name. The old value, 120, is gone.', 'The `=` does not say that the two sides are equal. It means "store this under that name".'] },
        { line: 4, names: { total: 126 }, out: 'Total: 126', say: ['This line is the same as line 2, but `total` has changed, so the screen shows 126.'] },
      ],
      key: ['`total = total + 6` means: take the value of `total`, add 6, and store the answer as the new `total`.', 'A name keeps only its newest value.'],
      scratch: '`total = total + 6` does the same job as **change total by 6**.',
    },
    predict: {
      p: 'The same name is on both sides of line 2. Do the right side first.',
      q: 'What will the screen show?',
      code: 'bowls = 3\nbowls = bowls + 2\nprint(bowls)',
      options: [
        { out: '5', ok: 1, say: 'Python takes the old value, 3, and adds 2. It stores 5 as the new value of `bowls`.' },
        { out: '3', say: '3 was the first value. Line 2 stores a new one in its place, and line 3 runs after that.' },
        { out: '2', say: 'Line 2 does not store 2. It adds 2 to the old value, which was 3.' },
        { out: '3\n5', say: 'Both numbers were stored at some time, but a name keeps only the newest one. There is also only one `print`.' },
      ],
      steps: [
        { line: 1, names: { bowls: 3 }, say: ['Python stores 3 under the name `bowls`.'] },
        { line: 2, names: { bowls: 5 }, say: ['Python does the right side first. It takes the old value and adds 2. Then it stores the answer under `bowls`. Look at the box.'] },
        { line: 3, names: { bowls: 5 }, say: ['Python looks up `bowls`. Which value is stored there now?'] },
      ],
    },
    change: {
      h: 'Add one line',
      story: 'The prawns are on the bill. Now the friends order drinks for $4.',
      task: 'Add **one new line** that adds 4 to the total. Leave the other lines as they are.',
      steps: ['Press **Run** first, to see the total with the prawns.', 'Make a new line after line 2, and before the `print`.', 'On the new line, add 4 to `total`. Then press **Run** again.'],
      lines: ['Stores 120 under the name `total`.', 'Adds 6 for the prawns, and stores the new total.', 'Shows the total.'],
      starter: 'total = 120\ntotal = total + 6\nprint("Total:", total)\n',
      solution: 'total = 120\ntotal = total + 6\ntotal = total + 4\nprint("Total:", total)\n',
      hint: 'The new line looks like line 2, with 4 in place of 6.',
      check: `assert "total" in globals(), "Keep the name total."
c = CODE.replace(" ", "")
assert total != 126, "The total is still 126. Add a line that adds 4."
assert total != 124, "The drinks are on the bill, but the prawns are not. Put total = total + 6 back, and add a new line for the drinks."
assert total != 4, "Your new line stores only 4, and the old total is lost. Start the right side with total."
assert total == 130, "The total should be 130. Yours is " + str(total) + "."
assert "126" not in OUT, "The total is right, but the screen shows it too early. Put your new line before the print."
assert "130" in OUT, "The total is right, but the screen does not show it. Keep the print line at the end."
assert "total=total+4" in c or "total=4+total" in c, "The answer is right. Now do it with a new line of its own that adds 4 to total."
`,
      win: 'One name kept the total for the whole evening. Each line took the old value and stored a new one.',
    },
    order: {
      p: 'The friends share a $10 voucher, so they pay less. The screen should show this:',
      goal: 'To pay: 90',
      lines: ['total - 10', 'print("To pay:", total)', 'total = total - 10', 'total = 100'],
      answer: [3, 2, 1],
      rules: [
        { always: 1, has: 'total - 10', say: 'The line `total - 10` works out an answer, but it does not store it anywhere. So `total` does not change. Take that line out.' },
        { err: 1, lacks: ['total = 100'], say: 'Python stopped, because nothing is stored under `total`. Which line gives it its first value?' },
        { err: 1, say: 'Python stopped, because nothing is stored under `total` yet. The line that gives `total` its first value must come first.' },
        { lacks: ['print("To pay:", total)'], say: 'The program runs, but it does not show anything. Which line shows the total?' },
        { say: 'The program runs, but the number is not 90. The voucher must come off after the total is stored, and before it is shown.' },
      ],
      good: 'That works. The value is stored, then changed, then shown.',
    },
    write: {
      story: 'There are 12 fish balls in the pot. Zul takes 3 of them.',
      task: 'Write a program that shows how many are left. Use only one name, `left`.',
      steps: ['Store 12 under the name `left`.', 'Take 3 away from `left`, and store the answer under the same name.', 'Show the word `Left:` and the number on one line.'],
      starter: '',
      solution: 'left = 12\nleft = left - 3\nprint("Left:", left)\n',
      hint: 'Line 2 looks like `total = total + 6`. Use the name `left`, and take away in place of adding.',
      help: { NameError: 'Python looked up a name, but nothing is stored under it yet. Check the spelling of `left`, and check that the line that stores 12 comes first.' },
      check: `assert "left" in globals(), "Nothing is stored under the name left yet. Look at step 1."
assert left != 12, "There are still 12 left. Look at step 2, and store the answer under left."
assert left != 15, "You added 3. Zul took them away, so use - and not +."
assert left == 9, "There should be 9 left. Yours is " + str(left) + "."
c = CODE.replace(" ", "")
assert "left=left-3" in c, "The number is right. Now let Python work it out: take 3 away from left on a line of its own."
assert "9" in OUT, "The number is right, but the screen does not show it. Look at step 3."
assert "left" in OUT.lower(), "Show the word Left: before the number."
`,
      win: 'You stored a value and then changed it. Add another line in which someone takes 2 more.',
    },
    check: {
      qs: [
        { q: 'What does this program show?', code: 'score = 7\nscore = score + 1\nscore = score + 1\nprint(score)', opts: ['9', '8', '7', '2'],
          say: 'Each of the two lines adds 1 to the newest value: 7, then 8, then 9.',
          wrong: ['Both lines run, even though they are the same. Each one adds 1.', 'Lines 2 and 3 store new values in place of 7.', 'The two lines add 1 to the old value. They do not start again from 0.'] },
        { q: 'Which line makes the number stored under `total` smaller by 5?', mono: 1, opts: ['total = total - 5', 'total - 5', 'total = -5', 'total = 5 - total'],
          say: 'Python takes the old value, subtracts 5, and stores the answer under the same name.',
          wrong: ['This works out an answer, but does not store it. `total` stays the same.', 'This stores the number -5, and the old value is lost.', 'This takes the total away from 5. The order matters when you subtract.'] },
        { q: 'What does this program show?', code: 'red = 10\nblue = red\nred = red + 1\nprint(blue)', opts: ['10', '11', '1', 'red'],
          say: 'Line 2 stores 10 under `blue`. Line 3 changes only `red`, so `blue` is still 10.',
          wrong: ['Line 3 changes `red`. `blue` does not follow it.', 'The 1 is added to `red`. `blue` still has the value from line 2.', 'Line 2 stores the value of `red`, which is 10. It does not store the word.'] },
      ],
    },
  },

  7: {
    title: 'Ask the user',
    know: 'You can store a value under a name and show it with other words, as in `print("Today:", flavour)`.',
    after: 'ask a question, and use the answer in your program',
    problem: {
      h: 'A program that knows only one name',
      p: ['The restaurant has a tablet at the door. It should say hello to each person by name.', 'This program says hello to Hui Min, whoever is standing there. Nobody wants to change the program for each person.'],
      code: 'name = "Hui Min"\nprint("Hello", name)',
      sign: 'Hello Hui Min',
      then: 'You will let **the person** type the name, while the program is running.',
    },
    walk: {
      p: 'Press the button to run one line at a time. On line 1, the program will wait for someone to type.',
      code: 'name = input("Your name? ")\nprint("Hello", name)',
      said: ['Ravi'],
      steps: [
        { line: 1, names: { name: 'Ravi' }, out: 'Your name? Ravi', say: ['`input` shows the question, and then the program **waits**. This time, Ravi types his name and presses Enter.', 'Python stores what he typed under `name`. It stores the answer, not the question.'] },
        { line: 2, names: { name: 'Ravi' }, out: 'Hello Ravi', say: ['Python looks up `name`, as it always does.'] },
      ],
      then: {
        p: 'Run the same program again. Nothing in it has changed, but this time Mei types her name.',
        code: 'name = input("Your name? ")\nprint("Hello", name)',
        said: ['Mei'],
        steps: [
          { line: 1, names: { name: 'Mei' }, out: 'Your name? Mei', say: ['It is the same question with a different answer, so a different value is stored.'] },
          { line: 2, names: { name: 'Mei' }, out: 'Hello Mei', say: ['One program now works for everyone who comes to the door.'] },
        ],
      },
      key: ['`input` shows a question and waits for an answer.', 'What the person types is stored under the name on the left of `=`.', 'The space after the question mark leaves a gap before the answer.'],
      word: ['input', 'Information that goes into a program is called **input**. What the program shows is called output.'],
      scratch: 'This is like the **ask and wait** block. Scratch puts every answer in one place called **answer**. In Python, you choose the name.',
    },
    predict: {
      p: 'The person will type an answer on line 1. Decide what is stored under `dip`, and then read line 2.',
      q: 'What will the screen show when the program ends?',
      code: 'dip = input("Which dip? ")\nprint("One", dip, "coming")',
      said: ['chilli'],
      options: [
        { out: 'Which dip? chilli\nOne chilli coming', ok: 1, say: 'The answer `chilli` is stored under `dip`, so line 2 shows it.' },
        { out: 'Which dip? chilli\nOne dip coming', say: 'On line 2, `dip` has no quotation marks. Python looks it up, and finds the answer.' },
        { out: 'Which dip? chilli\nOne Which dip? coming', say: 'Python stores what the person types. The question is only shown.' },
        { out: 'Which dip? chilli\nOne coming', say: 'The answer is not lost. `input` gives it to the name on the left of `=`, and line 2 looks it up.' },
      ],
      steps: [
        { line: 1, names: { dip: 'chilli' }, say: ['Python shows the question and waits. The person types `chilli`. Look at what is stored under `dip`.'] },
        { line: 2, names: { dip: 'chilli' }, say: ['There are three things inside the brackets. Which one does Python look up?'] },
      ],
    },
    change: {
      h: 'Ask one more question',
      story: 'The tablet should also find out which soup each person wants.',
      task: 'Ask a second question, and show the answer with the person\'s name. For example: `Mei wants miso`.',
      steps: ['Press **Run**, type a name in the box that appears, and press Enter.', 'On a new line 3, ask `Which soup? ` with `input`, and store the answer under the name `soup`.', 'On a new line 4, show the name, the word `wants`, and the soup.'],
      lines: ['Asks for a name, and stores the answer under `name`.', 'Shows `Hello` and the name.'],
      ask: 1, said: ['Ana', 'miso'],
      starter: 'name = input("Your name? ")\nprint("Hello", name)\n',
      solution: 'name = input("Your name? ")\nprint("Hello", name)\nsoup = input("Which soup? ")\nprint(name, "wants", soup)\n',
      hint: 'Line 3 looks like line 1, with the name `soup` and a different question. Line 4 has three things inside the brackets, with commas between them.',
      help: { NameError: 'Python looked up a name, but nothing is stored under it. Check that `name` and `soup` are spelt the same on every line, and that `wants` has quotation marks.' },
      check: `one = play("Ana")
assert "still waiting" in one, "It asks only one question. Look at step 2."
t = play("Ana", "miso")
assert "still waiting" not in t, "It asks more than two questions. You need only two."
rows = [" ".join(x.split()) for x in t.splitlines()]
assert "Hello Ana" in rows, "Keep line 2, which says hello."
last = rows[-1]
assert "miso" in last and "?" not in last, "It asks for the soup, but does not show the answer afterwards. Look at step 3."
assert "Ana" in last, "The last line shows the soup, but not the person's name. Use name inside the brackets."
assert last == "Ana wants miso", "The last line should look like this: Ana wants miso. Yours says: " + last
`,
      win: 'The program asks two questions, and uses both answers. Run it again with different answers.',
    },
    order: {
      p: 'The tablet should ask for a name, and then show which table is ready. For Ravi, it should look like this:',
      goal: 'Your name? Ravi\nTable for Ravi',
      said: ['Ravi'],
      lines: ['print("Table for", name)', 'input("Your name? ")', 'name = input("Your name? ")'],
      answer: [2, 0],
      rules: [
        { has: 'input("Your name? ")', say: 'The line without `name =` asks the question, but does not store the answer. Python needs a name to store it under. Take that line out.' },
        { err: 1, lacks: ['name = input("Your name? ")'], say: 'Python stopped, because nothing is stored under `name`. Which line asks for it and stores it?' },
        { err: 1, say: 'Python stopped, because nothing is stored under `name` yet. Ask for the name before you use it.' },
        { say: 'The program runs, but the screen is not the same. After the question, which line should show the table?' },
      ],
      good: 'That works. The program asks, stores the answer, and then uses it.',
    },
    write: {
      story: 'Write a program that asks people about their favourite food.',
      task: 'Ask one question, store the answer, and use it in a reply. For example: `I like laksa too`.',
      steps: ['Use `input` to ask `Favourite food? `, and store the answer under the name `food`.', 'Show a reply that has the answer in it.', 'Run it, and type an answer in the box that appears.'],
      ask: 1, said: ['laksa'],
      starter: '',
      solution: 'food = input("Favourite food? ")\nprint("I like", food, "too")\n',
      hint: 'Line 1 looks like `name = input("Your name? ")`. Line 2 is a `print` with words and the name `food`, and a comma between each thing.',
      help: { NameError: 'Python looked up a name, but nothing is stored under it. Check that `food` is spelt the same on both lines, and that your words have quotation marks.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
assert "food" in globals(), "It asks a question, but nothing is stored under the name food. Look at step 1."
t = play("laksa")
assert "still waiting" not in t, "It asks more than one question. You need only one."
rows = t.splitlines()
assert len(rows) > 1, "It asks the question, but does not reply. Look at step 2."
assert "laksa" in " ".join(rows[1:]), "It replies, but the answer is not in the reply. Use the name food, without quotation marks."
`,
      win: 'Your program replies to whatever people type. Ask a friend to try it.',
    },
    check: {
      qs: [
        { q: 'A person types `nuts` and presses Enter. What is stored under the name `snack`?', code: 'snack = input("Which snack? ")', opts: ['nuts', 'Which snack?', 'Which snack? nuts', 'snack'],
          say: '`input` gives back what the person typed, and Python stores it under `snack`.',
          wrong: ['That is the question. Python shows it, but does not store it.', 'Both appear on the screen, but only the answer is stored.', '`snack` is the name. The value stored under it is what the person typed.'] },
        { q: 'Which line asks for a town and stores the answer?', mono: 1, opts: ['town = input("Town? ")', 'input("Town? ")', 'town = "Town? "', 'input(town)'],
          say: 'It has a name to store the answer under, then `=`, then `input` with the question.',
          wrong: ['This asks the question, but the answer is not stored anywhere.', 'This stores the question as text, and does not ask anything.', 'This tries to look up `town` to use it as the question, and does not store the answer.'] },
        { q: 'When does Python run line 2 of this program?', code: 'colour = input("Colour? ")\nprint("Thank you")', opts: ['After the person presses Enter', 'As soon as the question appears', 'As soon as the person starts to type', 'Only if the person types a colour'],
          say: '`input` waits until the person presses Enter. Then Python goes on to line 2.',
          wrong: ['Python waits at line 1 while the question is on the screen.', 'The answer is not finished until the person presses Enter.', 'Python does not check the answer. Any answer will do, even an empty one.'] },
      ],
    },
  },

  8: {
    title: 'Turn an answer into a number',
    know: '`input` stores what a person types. Python can do sums with numbers, and numbers have no quotation marks.',
    after: 'turn a typed answer into a number, and use it in a sum',
    problem: {
      h: 'Five drinks for $555',
      p: ['Each drink costs $3. This program asks how many drinks people want, and then multiplies by 3.', 'Hui Min types 5. The cost should be 15, but the screen shows 555.'],
      code: 'drinks = input("How many drinks? ")\nprint("Cost:", drinks * 3)',
      said: ['5'],
      sign: 'How many drinks? 5\nCost: 555',
      then: '`input` always stores **text**, even when the person types a number. You will turn the text into a number.',
    },
    walk: {
      p: 'Press the button to run one line at a time. Look at the small label beside each value. It says whether the value is text or a number.',
      code: 'answer = input("How many drinks? ")\ndrinks = int(answer)\nprint("Cost:", drinks * 3)',
      said: ['5'],
      steps: [
        { line: 1, names: { answer: '5' }, out: 'How many drinks? 5', say: ['The person types 5. `input` stores it as **text**. If Python multiplies this text by 3, it repeats it three times: 555.'] },
        { line: 2, names: { answer: '5', drinks: 5 }, say: ['This is the new line. `int` takes the text and gives back the **number** 5. Python stores the number under `drinks`.', 'The two values look the same, but only a number works in sums.'] },
        { line: 3, names: { answer: '5', drinks: 5 }, out: 'Cost: 15', say: ['`drinks` is a number, so Python works out 5 times 3.'] },
      ],
      then: {
        p: 'Most people put the first two lines together. This program does the same thing with one line fewer.',
        code: 'drinks = int(input("How many drinks? "))\nprint("Cost:", drinks * 3)',
        said: ['5'],
        steps: [
          { line: 1, names: { drinks: 5 }, out: 'How many drinks? 5', say: ['Python starts with the inside brackets. `input` asks the question and gives back the text.', 'Then `int` turns that text into a number, and Python stores the number. Notice the two closing brackets at the end: one for `input` and one for `int`.'] },
          { line: 2, names: { drinks: 5 }, out: 'Cost: 15', say: ['`drinks` is a number again, so the cost is right.'] },
        ],
      },
      key: ['`input` always gives text.', '`int( )` turns text such as `"5"` into a whole number, so that you can use it in sums.'],
      word: ['integer', 'A whole number is called an **integer**. That is where the word `int` comes from.'],
    },
    predict: {
      p: 'Read line 1 with care. Does it turn the answer into a number?',
      q: 'What will the screen show when the program ends?',
      code: 'bowls = input("Bowls? ")\nprint(bowls * 2)',
      said: ['4'],
      options: [
        { out: 'Bowls? 4\n44', ok: 1, say: 'There is no `int`, so `bowls` is text. Python repeats the text twice.' },
        { out: 'Bowls? 4\n8', say: 'This would be right with `int` round the `input`. Without it, `bowls` is text, and Python repeats the text.' },
        { out: 'Bowls? 4\n4', say: 'Python does use the 2. When it multiplies text, it repeats the text.' },
        { out: 'Bowls? 4\nbowls * 2', say: 'There are no quotation marks on line 2, so Python looks up `bowls` and finds the text that was typed.' },
      ],
      steps: [
        { line: 1, names: { bowls: '4' }, say: ['The person types 4. There is no `int` on this line. Look at the label beside the value.'] },
        { line: 2, names: { bowls: '4' }, say: ['Is `bowls` a number or text? If it is text, Python repeats it.'] },
      ],
    },
    change: {
      story: 'This program works out the bill for a table. Each person pays $24, but the total comes out wrong.',
      task: 'Make the total right. Change **only line 1**.',
      steps: ['Press **Run**, type 2, and press Enter. The total should be 48, but it is not.', 'On line 1, put `int(` in front of `input`.', 'Add one more closing bracket at the end of line 1. Run it again.'],
      lines: ['Asks how many people there are, and stores the answer as text.', 'Multiplies by 24, and shows the total.'],
      ask: 1, said: ['2'],
      starter: 'people = input("How many people? ")\nprint("Total:", people * 24)\n',
      solution: 'people = int(input("How many people? "))\nprint("Total:", people * 24)\n',
      hint: 'Line 1 should have the same shape as `drinks = int(input("How many drinks? "))`. Count the brackets: two open and two close.',
      help: { SyntaxError: 'Python could not read that line. Count the brackets on line 1. Two should open and two should close.', ValueError: '`int` can only change text that is a whole number, such as 5. Check what you typed, and check that `int` is round the whole of `input(...)`.' },
      check: `t = play("2")
assert "2" * 24 not in t, "The total is the text 2 repeated 24 times, so people is still text. Put int( ) round the input on line 1."
assert "still waiting" not in t, "It asks more than one question. You need only one."
assert "48" in t, "For 2 people, the total should be 48."
assert "120" in play("5"), "For 5 people, the total should be 120. Keep people * 24 on line 2."
`,
      win: 'The answer is now a number, so the sum is right for any number of people.',
    },
    order: {
      p: 'Eggs cost $2 each. When someone types 6, the screen should show this:',
      goal: 'How many eggs? 6\nCost: 12',
      said: ['6'],
      lines: ['cost = eggs * 2', 'eggs = input("How many eggs? ")', 'print("Cost:", cost)', 'eggs = int(input("How many eggs? "))'],
      answer: [3, 0, 2],
      rules: [
        { has: 'eggs = input("How many eggs? ")', say: 'One line stores the answer as text, because it has no `int`. Python would repeat the text and show 66. Take that line out.' },
        { err: 1, lacks: ['eggs = int(input("How many eggs? "))', 'cost = eggs * 2'], say: 'Python stopped at a name that has nothing stored under it. One of the lines with `=` is missing.' },
        { err: 1, say: 'Python stopped at a name that has nothing stored under it yet. First ask, then work out the cost, then show it.' },
        { lacks: ['print("Cost:", cost)'], say: 'The program asks its question, but does not show the cost. Which line shows it?' },
        { say: 'The program runs, but the screen is not the same. Compare the two screens.' },
      ],
      good: 'That works. The program asks for a number, uses it in a sum, and shows the answer.',
    },
    write: {
      story: 'A plate of noodles costs $5. Write a program that works out the cost for any number of plates.',
      task: 'Ask how many plates the person wants, and show the cost.',
      steps: ['Ask `How many plates? `, turn the answer into a number, and store it under the name `plates`.', 'Multiply by 5, and store the answer under the name `cost`.', 'Show the word `Cost:` and the cost on one line.'],
      ask: 1, said: ['3'],
      starter: '',
      solution: 'plates = int(input("How many plates? "))\ncost = plates * 5\nprint("Cost:", cost)\n',
      hint: 'Line 1 has the same shape as `drinks = int(input("How many drinks? "))`. Line 2 is a sum with `plates`.',
      help: { SyntaxError: 'Python could not read that line. Count the brackets. On line 1, two should open and two should close.', NameError: 'Python looked up a name, but nothing is stored under it. Check the spelling of `plates` and `cost` on every line.' },
      check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
t = play("3")
assert "still waiting" not in t, "It asks more than one question. You need only one."
assert "33333" not in t, "The screen shows 33333, so plates is still text. Put int( ) round the input."
rest = " ".join(t.splitlines()[1:])
assert rest, "It asks the question, but does not show a cost. Look at step 3."
assert "15" in rest, "For 3 plates, the cost should be 15."
assert "50" in " ".join(play("10").splitlines()[1:]), "It is right for 3 plates. For 10 plates, the cost should be 50. Use the name plates in your sum."
assert "cost" in rest.lower(), "Show the word Cost: before the number."
`,
      win: 'The program was tested with 3 plates and with 10, and both costs were right.',
    },
    check: {
      qs: [
        { q: 'A person types 14. What is stored under `age`?', code: 'age = input("Your age? ")', opts: ['The text 14', 'The number 14', 'The number 1 and then 4', 'Nothing, as 14 is not text'],
          say: '`input` always gives text, whatever the person types.',
          wrong: ['It looks like a number, but there is no `int` here, so it is text.', 'Python keeps the answer in one piece, as text.', 'A person can type anything. Python stores it as text.'] },
        { q: 'Which line stores the answer as a number?', mono: 1, opts: ['n = int(input("How many? "))', 'n = input(int("How many? "))', 'int(n) = input("How many? ")', 'n = input("How many? ")'],
          say: '`input` is on the inside, so it runs first. Then `int` turns its answer into a number.',
          wrong: ['This tries to turn the question into a number, not the answer.', 'The left side of `=` must be only a name. `int` goes on the right.', 'This stores the answer as text, because there is no `int`.'] },
        { q: 'What does this program show?', code: 'a = "3"\nprint(a * 2)', opts: ['33', '6', '32', 'a * 2'],
          say: '`"3"` has quotation marks, so it is text. When Python multiplies text by 2, it shows the text twice.',
          wrong: ['It would be 6 if `a` were a number. The quotation marks make it text.', 'Python does not put the 2 after the text. It repeats the text two times.', 'There are no quotation marks on line 2, so Python looks up `a`.'] },
      ],
    },
  },
});

ZERO.together[2] = {
  title: 'The bill for any table',
  uses: 'input, int, sums, and a total that changes',
  problem: {
    h: 'Work out the bill',
    p: ['The restaurant wants a program that works for any table. Each person pays $24. The table also pays $18 for one large jug of barley water, however many people there are.', 'For a table of 4, the screen should look like this:'],
    sign: 'How many people? 4\nFood: 96\nTotal: 114',
    then: 'The total starts as the cost of the food. Then the $18 is added to it.',
  },
  write: {
    h: 'Build the bill',
    story: 'Build the program a little at a time, and run it after every step.',
    task: 'Write a program that asks for the number of people, and shows the cost of the food and the total.',
    steps: ['Ask `How many people? `, turn the answer into a number, and store it under `people`.', 'Work out 24 for each person, and store it under `total`.', 'Show the word `Food:` and the total so far.', 'Add 18 to `total`. Show the word `Total:` and the new total.'],
    ask: 1, said: ['4'],
    starter: '',
    solution: 'people = int(input("How many people? "))\ntotal = people * 24\nprint("Food:", total)\ntotal = total + 18\nprint("Total:", total)\n',
    hint: 'You need five lines. The fourth looks like `total = total + 6`, with 18 in place of 6.',
    help: { TypeError: 'Python cannot add or multiply these two. Check that you turned the answer into a number with `int`.', NameError: 'Python looked up a name, but nothing is stored under it. Check the spelling of `people` and `total` on every line.' },
    check: `assert "still waiting" in play(), "The program does not ask anything yet. Look at step 1."
t = play("4")
assert "still waiting" not in t, "It asks more than one question. You need only one."
assert "4444" not in t, "The screen shows the text 4 many times, so people is still text. Put int( ) round the input."
rows = [" ".join(x.split()).lower() for x in t.splitlines()[1:]]
assert "food: 96" in rows, "For 4 people, one line should say Food: 96."
assert "total: 114" in rows, "For 4 people, the last line should say Total: 114. The jug adds 18, once for the whole table."
two = [" ".join(x.split()).lower() for x in play("10").splitlines()[1:]]
assert "food: 240" in two and "total: 258" in two, "It is right for 4 people. For 10 people, it should show Food: 240 and Total: 258."
assert "total=total+18" in CODE.replace(" ", "") or "total=18+total" in CODE.replace(" ", ""), "Both numbers are right. Now use one name for both: store the food under total, and then add 18 to total."
`,
    win: 'The bill is right for 4 people and for 10. Try it with 1 person, and check the answer yourself.',
  },
  more: ['Ask how many plates of prawns the table wants, at $6 each, and add them to the total.', 'Use the prices from a meal that you have shared with your family or friends.', 'Add a line at the end that thanks the person by name.'],
  explain: ['Why does line 1 need `int`?', 'What is stored under `total` after line 2, and after line 4?', 'What would the screen show if you put line 4 before line 3?'],
  back: [6, 7, 8],
};
