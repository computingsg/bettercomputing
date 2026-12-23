// Settings for the H2 course, read by js/classic.js and js/sub.js.
window.LEVEL = {
  id: 'h2', name: 'H2', title: 'Better H2 Computing', root: '../', pic: 'h2-',
  lead: 'Structures, algorithms, databases, networks, security and machine learning, for A-Level Computing.',
  teach: ['Each topic opens with a real situation and a question. Notes, worked examples, interactives and exam-style questions follow. Fifteen of the 18 topics also have a Python lab. Database design, SQL and ethics use other activities. The units are arranged for teaching, so their order differs slightly from the syllabus. Topics can also be taught on their own.', 'The Python labs run in the browser and check themselves. They test whether the code works, not how it is written, so please read the code as well.'],
  notes: [
    ['One topic, four lessons', ['Lesson 1: the case and its question, then the notes with the interactives.', 'Lesson 2: the worked examples by hand, then the practice questions.', 'Lesson 3: the Python lab, in pairs, followed by its extension.', 'Lesson 4: structured questions under timed conditions, with peer marking.']],
    ['Use the real tools too', ['Work in an editor such as IDLE or VS Code, and in a notebook, as well as in the browser.', 'Databases: repeat the shelter queries in SQLite, and then from Python with sqlite3.', 'Web: build the repair cafe with Flask, HTML, CSS and SQLite, and test it on a local server.']],
    ['Talk about it', ['Security and ethics topics need discussion. Allow silence before the first answer.', 'Ask who is missing from the data, the design team or the room.']],
  ],
  runs: {
    title: 'What runs where',
    text: 'Use this to plan devices. The last column needs a computer with Python and Flask installed.',
    rows: [['Skill', 'Lessons in the browser', 'Practical paper in the browser', 'On a computer with Python'],
      ['SQL', 'A small teaching version of SQL', 'Real SQLite, through Python and sqlite3', 'SQLite, with a database file'],
      ['A database that stays after the program ends', 'No', 'No. It is held in memory, and lost at the end', 'Yes. Close it, open it again and check the records'],
      ['Text files', 'No', 'Reading the files supplied with a task', 'Reading, writing and saving your own files'],
      ['Web pages', 'HTML and CSS, with a preview', 'HTML and CSS, with a preview', 'In a browser, from your own server'],
      ['Flask', 'Code to read, and a model of the routes', 'Python functions that build the page, with no server', 'A running server, with forms that reach it']],
    after: 'A good follow-up on a computer: load records from a text file into a database file, close it, open it again, send a search from a form to a Flask route, and check the result.',
  },
  match: 'Numbers are the module numbers used on this site, based on the H2 Computing syllabus 9569 for 2027: 1 programming, 2 data structures and algorithms, 3 data, 4 networks, 5 security and ethics, 6 emerging technologies. The match and the mark schemes are ours, for planning. They have not been endorsed by any exam board, so please check them before a class relies on them.',
  gaps: ['More than one version of each practice paper. A teacher should check the papers and their mark schemes.', 'A running Flask server, and a database file that is still there after the program ends. The table above shows what needs a computer with Python.', 'A lesson on reading and writing text files. The basics are in the G3 course, and the H2 practical paper uses them.', 'A complete project, from requirements to evaluation, at this level.'],
};
