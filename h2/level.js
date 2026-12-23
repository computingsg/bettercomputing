// Settings for the H2 course, read by js/classic.js and js/sub.js.
window.LEVEL = {
  id: 'h2', name: 'H2', title: 'Better Computing H2', root: '../', pic: 'h2-',
  lead: 'Structures, algorithms, databases, networks, security and machine learning, for A-Level Computing.',
  teach: ['Each topic opens with a real situation and a question. Notes, worked examples, interactives, a Python lab and exam-style questions follow. The units are arranged for teaching, so their order differs slightly from the syllabus. Topics can also be taught on their own.', 'The Python labs run in the browser and check themselves. They test whether the code works, not how it is written, so please read the code as well.'],
  notes: [
    ['One topic, four lessons', ['Lesson 1: the case and its question, then the notes with the interactives.', 'Lesson 2: the worked examples by hand, then the practice questions.', 'Lesson 3: the Python lab, in pairs, followed by its extension.', 'Lesson 4: structured questions under timed conditions, with peer marking.']],
    ['Use the real tools too', ['Work in an editor such as IDLE or VS Code, and in a notebook, as well as in the browser.', 'Databases: repeat the shelter queries in SQLite, and then from Python with sqlite3.', 'Web: build the repair cafe with Flask, HTML, CSS and SQLite, and test it on a local server.']],
    ['Talk about it', ['Security and ethics topics need discussion. Allow silence before the first answer.', 'Ask who is missing from the data, the design team or the room.']],
  ],
  match: 'Numbers are the module numbers used on this site, based on the H2 Computing syllabus 9569 for 2027: 1 programming, 2 data structures and algorithms, 3 data, 4 networks, 5 security and ethics, 6 emerging technologies. The match and the mark schemes are ours, for planning. They have not been endorsed by any exam board, so please check them before a class relies on them.',
  gaps: ['More than one version of each practice paper. A teacher should check the papers and their mark schemes.', 'Running Flask and SQLite in the browser. The labs teach the ideas, and learners need a computer with Python for the real thing.', 'Reading and writing text files, which is in the G3 course.', 'A complete project, from requirements to evaluation, at this level.'],
};
