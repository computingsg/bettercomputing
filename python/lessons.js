// Python from zero: the plan of all lessons, and the lessons that are written.
// Lesson 3 is here, and is the model for the others. They are in unit1.js to unit6.js, one file for each unit.
// The rule for every lesson: a learner who has done only the earlier lessons can explain every line. tools/zero.py checks this.
window.LEVEL = { id: 'python', name: 'Python from zero' };

const ZERO = {
  units: [
    {
      title: 'Show and store', place: 'The sign on an ice cream cart', scene: 'cart', noun: 'sign',
      lessons: [
        ['Show a message', 'print("Hello")'],
        ['Read an error message', 'SyntaxError, and its line number'],
        ['Give a value a name', 'flavour = "durian"'],
        ['Words and values on one line', 'print("Today:", flavour)'],
      ],
    },
    {
      title: 'Numbers and answers', place: 'The bill at a steamboat dinner', scene: 'pot', noun: 'screen',
      lessons: [
        ['Let Python do the sums', 'total = 24 * 5'],
        ['Change a value', 'total = total + 6'],
        ['Ask the user', 'name = input("Your name? ")'],
        ['Turn an answer into a number', 'people = int(input("How many? "))'],
      ],
    },
    {
      title: 'Decide', place: 'Age ratings at the cinema', scene: 'cinema', noun: 'screen',
      lessons: [
        ['True or False?', 'age >= 16'],
        ['Do it only if it is true', 'if age >= 16:'],
        ['Otherwise', 'else:'],
        ['More than two choices', 'elif age >= 18:'],
        ['Two tests at once', 'rating == "M18" and age < 18'],
      ],
    },
    {
      title: 'Name a job', place: 'A morning workout in the park', scene: 'park', noun: 'board',
      lessons: [
        ['Make your own command', 'def warm_up():'],
        ['Give your command a value', 'def star_jumps(count):'],
      ],
    },
    {
      title: 'Repeat', place: 'Six laps of the 2.4 km run', scene: 'track', noun: 'board',
      lessons: [
        ['Ask again until it makes sense', 'while answer != "yes":'],
        ['Accept capital letters', 'answer.lower()'],
        ['Repeat a set number of times', 'for lap in range(6):'],
        ['Use the number of the lap', 'print("Lap", lap + 1)'],
      ],
    },
    {
      title: 'Many values', place: 'A week of step counts', scene: 'watch', noun: 'screen',
      lessons: [
        ['Keep many values together', 'steps = [6200, 8100, 4900]'],
        ['Visit every value', 'for day in steps:'],
        ['Count and add up', 'total = total + day'],
        ['Send an answer back', 'return total'],
      ],
    },
  ],

  together: {}, // the practice page at the end of each unit, by unit number
  written: {
    3: {
      title: 'Give a value a name',
      know: 'You need one thing from lesson 1: `print("Hello")` shows the words between the quotation marks, exactly as they are typed.',
      after: 'store a value under a name, and show it with `print`',

      problem: {
        h: 'The durian has run out',
        p: ['Mr Rahim sells ice cream from a cart. A short Python program writes the words on his sign. The flavour of the day is on the sign twice.', 'The durian has just run out, so he will sell yam. With this program, he has to find the word `durian` and change it in two places. On a longer sign, it is easy to miss one.'],
        code: 'print("Flavour of the day:")\nprint("durian")\nprint("Free taste today:")\nprint("durian")',
        sign: 'Flavour of the day:\ndurian\nFree taste today:\ndurian',
        then: 'In this lesson, you will write the flavour **once**, and use it as often as you like.',
      },

      walk: {
        h: 'Meet the new line',
        p: 'Press the button to run one line at a time. Watch what Python stores and what the sign shows.',
        code: 'flavour = "durian"\nprint("Flavour of the day:")\nprint(flavour)',
        steps: [
          { line: 1, names: { flavour: 'durian' }, say: ['This is the new line. Python stores the text `durian` and gives it the name `flavour`.', 'The `=` means "store this under that name". The name is on the left, and the value is on the right.', 'The sign is still empty, because storing a value does not show it.'] },
          { line: 2, names: { flavour: 'durian' }, out: 'Flavour of the day:', say: ['You know this one. The words are between quotation marks, so Python shows them exactly.'] },
          { line: 3, names: { flavour: 'durian' }, out: 'durian', say: ['There are **no quotation marks** round `flavour`. So Python does not show the word "flavour". It looks up that name, finds `durian`, and shows that.'] },
        ],
        key: ['With quotation marks, Python shows the words themselves.', 'Without quotation marks, Python looks up the name and shows the value stored there.'],
        word: ['variable', 'A name with a value stored under it is called a **variable**. Here, `flavour` is a variable.'],
      },

      predict: {
        h: 'Say what it will show',
        p: 'Now the flavour is yam. Read all three lines before you choose. Two of the lines look almost the same, so check them for quotation marks.',
        q: 'What will the sign show?',
        code: 'flavour = "yam"\nprint("flavour")\nprint(flavour)',
        options: [
          { out: 'flavour\nyam', ok: 1, say: 'Line 2 has quotation marks, so it shows the word itself. Line 3 has none, so Python looks up the name and finds `yam`.' },
          { out: 'yam\nyam', say: 'This would be right if quotation marks made no difference. Line 2 has them, so Python shows the word `flavour` and does not look anything up.' },
          { out: 'flavour\nflavour', say: 'This would be right if `print` always showed the word that you type. Line 3 has no quotation marks, so Python looks up the name and shows `yam`.' },
          { out: 'yam\nflavour', say: 'You saw that the two lines do different things, but they are the other way round. The line **with** quotation marks shows the word itself.' },
        ],
        steps: [
          { line: 1, names: { flavour: 'yam' }, say: ['Python stores `yam` under the name `flavour`. Nothing is shown yet.'] },
          { line: 2, names: { flavour: 'yam' }, say: ['Are there quotation marks round `flavour` on this line? If there are, Python shows the word itself.'] },
          { line: 3, names: { flavour: 'yam' }, say: ['Are there quotation marks on this line? If there are none, Python looks up the name. The box shows what is stored there.'] },
        ],
      },

      change: {
        h: 'Change one line',
        story: 'Now the yam has run out too. Mr Rahim will sell mango.',
        task: 'Make the sign say `mango` in both places. Change **only one line**.',
        steps: ['Press **Run** first, to see the sign as it is now.', 'Find the line that stores the flavour.', 'Change the flavour on that line, and press **Run** again.'],
        lines: ['Stores the text `yam` under the name `flavour`.', 'Shows these words.', 'Looks up `flavour`, and shows what is stored there.', 'Shows these words.', 'Looks up `flavour` again.'],
        starter: 'flavour = "yam"\nprint("Flavour of the day:")\nprint(flavour)\nprint("Free taste today:")\nprint(flavour)\n',
        solution: 'flavour = "mango"\nprint("Flavour of the day:")\nprint(flavour)\nprint("Free taste today:")\nprint(flavour)\n',
        help: { NameError: 'The message gives a name that Python looked up, but nothing is stored under it. If you meant text, put quotation marks round it. If you meant a name, check that the spelling is the same on every line.' },
        hint: 'Line 1 stores the flavour. Change the word between its quotation marks, and leave the other four lines as they are.',
        check: 'shown = [x.strip().lower() for x in OUT.splitlines()]\nassert shown.count("yam") != 2, "The sign still says yam. Which line stores the flavour?"\nassert shown.count("yam") == 0, "The sign says yam in one place. Put print(flavour) back on both lines, and change line 1."\nassert shown.count("mango") == 2, "The sign should say mango in two places. Yours says it in " + str(shown.count("mango")) + "."\nassert CODE.replace(" ", "").count("print(flavour)") == 2, "The sign is right, but you changed more than one line. Put print(flavour) back on both lines, and change line 1."\n',
        win: 'You changed one line, and the sign changed in two places. Both `print(flavour)` lines look up the same name.',
      },

      order: {
        h: 'Put the lines in order',
        p: 'Mr Rahim also wants a sign that tells people when he closes. It should look like this:',
        goal: 'We close at:\n6 pm',
        q: 'Tap the lines in the order that Python should run them. One line is not needed.',
        lines: ['print(closing)', 'print("closing")', 'closing = "6 pm"', 'print("We close at:")'],
        answer: [2, 3, 0],
        rules: [
          { err: 1, lacks: ['closing = "6 pm"'], say: 'Python stopped at `print(closing)`, because nothing is stored under the name `closing`. Which line stores it?' },
          { err: 1, say: 'Python reads from top to bottom. It reached `print(closing)` before anything was stored under the name `closing`, so it stopped. Which line must come earlier?' },
          { has: 'print("closing")', say: '`print("closing")` has quotation marks, so it shows the word closing and not the time. Tap that line to take it out.' },
          { lacks: ['print(closing)', 'print("We close at:")'], say: 'The program runs, but part of the sign is missing. Compare the two signs.' },
          { say: 'Both parts are there, but in the wrong order. `print` lines show their words from top to bottom.' },
        ],
        good: 'That works. The line that stores the time must come before the line that looks it up.',
      },

      write: {
        h: 'Write your own',
        story: 'Write a sign for a stall of your own. You can sell anything.',
        task: 'Write three lines. This time the box is empty, but you have used each kind of line already.',
        steps: ['Store the thing that you sell under the name `item`. It is text, so put it between quotation marks.', 'Show the words `Today we have:`', 'Show the value stored under `item`.'],
        starter: '',
        solution: 'item = "sardine puffs"\nprint("Today we have:")\nprint(item)\n',
        help: { NameError: 'The message gives a name that Python looked up, but nothing is stored under it. If you meant text, put quotation marks round it. If you meant a name, check that the spelling is the same on every line.' },
        hint: 'Line 1 looks like `flavour = "yam"`, with the name `item`. Line 2 needs quotation marks, because it shows words. Line 3 needs none, because it looks up a name.',
        check: 'shown = [x.strip() for x in OUT.splitlines()]\nassert "item" in globals(), "Nothing is stored under the name item yet. Look at step 1."\nassert str(item).strip(), "The name item is there, but its text is empty. Write what you sell between the quotation marks."\nassert any(x.lower().startswith("today we have") for x in shown), "The sign does not show the words Today we have: yet. Look at step 2."\nassert str(item).strip() in shown or "item" not in shown, "Your sign shows the word item, because it has quotation marks. Take them away, so that Python looks up the name."\nassert str(item).strip() in shown, "The sign does not show what you sell yet. Look at step 3."\nassert "print(item)" in CODE.replace(" ", ""), "The sign is right. Now show it by its name: use item inside the brackets, without quotation marks."\nassert [x.lower().startswith("today we have") for x in shown].index(True) < shown.index(str(item).strip()), "Both parts are there. Show Today we have: first, then the thing that you sell."\n',
        win: 'You wrote a whole program. Change line 1 to sell something else, and run it again.',
      },

      check: {
        h: 'Check yourself',
        p: 'Three questions with new examples. If you are not sure, say so. You will see the reason, and it is better than a guess.',
        qs: [
          { q: 'What does this program show?', code: 'city = "Ipoh"\nprint("city")',
            opts: ['city', 'Ipoh', '"city"', '"Ipoh"'],
            say: 'There are quotation marks inside the brackets, so Python shows the word itself: `city`. The marks are not shown.',
            wrong: ['`Ipoh` would appear if there were no quotation marks: `print(city)`.', 'The quotation marks tell Python where the text starts and ends. They are not shown.', 'The marks are never shown, and `print("city")` does not look up the name.'] },
          { q: 'Which line stores the text red under the name colour?',
            opts: ['colour = "red"', '"red" = colour', 'colour = red', '"colour" = "red"'],
            say: 'The name goes on the left without quotation marks. The text goes on the right, with them.', mono: 1,
            wrong: ['This is the wrong way round. The name goes on the left of `=`.', 'Without quotation marks, Python looks for something with the name `red`, and there is none.', 'A name never has quotation marks. With them, `"colour"` is only text.'] },
          { q: 'What happens when Python runs this program?', code: 'print(snack)\nsnack = "muruku"',
            opts: ['It stops at line 1 with an error.', 'It shows muruku, then stops.', 'It shows the word snack.', 'It shows an empty line.'],
            say: 'Python runs line 1 first. At that moment, nothing is stored under the name `snack`, so Python stops with an error.',
            wrong: ['Python does not read ahead. At line 1, it has not reached the line that stores `muruku`.', 'There are no quotation marks, so Python looks up the name. It does not show the word.', 'Python does not leave a gap for a missing name. It stops and reports an error.'] },
        ],
      },
    },
  },
};
