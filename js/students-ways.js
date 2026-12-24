// The three ways through the page for students. Each names entries in js/pd-list.js by id, and node tools/pd-archive.js checks that they exist.
const WAYS = {
  year: ['A year on a map', 'See what happens in each month, and plan ahead.', 'img/trains-s.jpg'],
  steps: ['One step at a time', 'Try it, make it, enter it, then help somebody else.', 'img/c-g0-made-s.jpg'],
  people: ['Follow a person', 'Pick the one who is most like you, and see what they did.', 'img/tomorrow-s.jpg'],
};

// A year on a map: a note for each month, something small to do in it, and an entry for that if there is one.
// An entry appears at the month of its date. One without a date appears at the months in its s.m, when it usually happens.
const STOPS = [
  ['', 'Choose something you have made, however small, and get it ready to show.', 'coolest'],
  ['', 'Solve one contest problem a week. Start with the easiest level.', 'usacoguide'],
  ['There is a week of school holidays.', 'Use the holiday to play the first few levels of a security game.', 'bandit'],
  ['', 'Make a phone app for one person you know.', 'appinv'],
  ['', 'Give a friend something you made. Watch them use it, and do not help.', ''],
  ['The long school holidays are in June.', 'Learn enough Python to make something of your own.', 'cs50p'],
  ['', 'Find out how AI works, a little each week.', 'elements'],
  ['', 'Write down three things at school that annoy you. One of them could be your next project.', ''],
  ['There is a week of school holidays.', 'Go back to a project you left unfinished, and finish one part.', ''],
  ['Many schools have exams.', 'Take a break from projects. Keep a list of ideas for later.', ''],
  ['For many students, the holidays begin.', 'Start a longer course while you have the time.', 'cs50x'],
  ['It is the school holidays.', 'Choose two things for next year. If one needs a teacher, write to them early in January.', ''],
];

// One step at a time: where the student is now, what to do next, entries, and how to know that it is time to move on.
const STEPS = [
  { at: 'I have not started', to: 'Try something in an afternoon', t: 'You do not have to finish it, or be good at it. You are finding out what you enjoy.', ids: ['appinv', 'bandit', 'elements'], own: ['Python from zero', 'python/', 'Our own short lessons, one small idea at a time. No account needed.'],
    on: 'Move on when you want to change something in it.' },
  { at: 'I have tried something', to: 'Make something of your own', t: 'Make it for one real person, even if that person is you. A course or a group helps if you get stuck.', ids: ['coolest', 'pip', 'bitbybit', 'hackclub', 'swiftacc', 'cs50p'],
    on: 'Move on when somebody else has used what you made.' },
  { at: 'I have made something', to: 'Enter something with friends', t: 'Taking part is enough for this step. You do not need to win.', ids: ['technovation', 'fll', 'perse', 'blahaj', 'nsc', 'cyberthon', 'sil', 'nrc', 'wro', 'picoctf', 'hackroll', 'conquest'],
    on: 'Move on when you can say what you would do differently next time.' },
  { at: 'I have entered something', to: 'Help others start', t: 'You remember what was confusing at the beginning. That makes you a good person to ask.', ids: ['hackclub', 'bblocs'],
    does: ['Sit with one friend for 20 minutes while they try the first thing that you tried. Let them hold the mouse.', 'Ask your teacher if you may run a short session for your class or CCA.', 'Write down the three places where you got stuck, and give the list to somebody who is starting.'],
    on: 'There is no last step. You can always go back and try something new.' },
];

// Follow a person. The people are made up, and the page says so. Each stop: an entry (or a title and link of our own), and what the person did or thought.
const PEOPLE = [
  { id: 'kaya', n: 'Kaya', likes: 'wonders why the computer said that', pic: 'kaya', alt: 'Kaya compares cat shapes on a laptop with a toy cat on a library table',
    t: ['Kaya taught a program to spot cats. It was right every time, until she showed it a toy cat.', 'It said "dog". She laughed, and then she wanted to know why. She had only ever shown it photos of real cats.'],
    stops: [[['Teach a computer your sign', './'], 'She began by fooling a small AI on our front page, and then fixing it.'], ['elements', 'She read about how AI works, a little at a time. There was no code in the first course.'], ['noai', 'She asked her teacher about the olympiad. It was harder than she expected, and she wrote down every topic she did not know.'], ['noaip', 'She worked through those topics here, and then tried a short mock paper against the clock.'], ['cs50ai', 'When her Python was good enough, she wrote the programs herself.']] },
  { id: 'kavin', n: 'Kavin', likes: 'wants to make apps that people use', pic: 'kavin', alt: 'Kavin shows two team mates an app on his phone beside a football field',
    t: ['Nobody in Kavin\'s football team could remember whose turn it was to bring the water. He made an app for it.', 'Nobody used it, because it took four taps to find a name. He cut it down to one screen, and then they did.'],
    stops: [['appinv', 'He made the first version with blocks, in two evenings.'], ['coolest', 'He entered the app as it was. Projects of any level are welcome.'], ['bblocs', 'He spent a week of the holidays making things with students from other schools.'], ['swiftacc', 'He applied for this when he wanted to make apps for a whole year.'], ['swiftchal', 'He is saving this one for when he can make an app alone, in Swift.']] },
  { id: 'tricia', n: 'Tricia', likes: 'cannot leave a locked door alone', pic: 'tricia', alt: 'Tricia grins at her laptop at night, beside a notebook full of arrows',
    t: ['Tricia was stuck on one level of a security game for two evenings. The answer was in a file whose name began with a dot, so it was hidden.', 'She now draws a map of what she has tried, so that she does not try it twice.'],
    warn: 'Practise only on sites that invite you to. Getting into somebody else\'s account or computer without permission is a crime in Singapore.',
    stops: [['bandit', 'She started here, with no idea what a command line was.'], ['sentinel', 'She took the test to join. You can apply in Secondary 1 or JC1.'], ['ycep', 'She put her name on the mailing list, to hear about the next boot camp.'], ['blahaj', 'She joined the training division with two friends.'], ['picoctf', 'She needed a parent\'s email address to register, so she asked first.'], ['nco', 'This is six hours alone. She is working up to it.']] },
  { id: 'ruien', n: 'Rui En', likes: 'would rather build it than read about it', pic: 'ruien', alt: 'Rui En laughs and holds a loose wheel beside a small brick robot on a workshop floor',
    t: ['Rui En\'s robot worked perfectly at home. At school, it drove straight off the mat, and a wheel came off.', 'The floor at school was smoother, so the wheels slipped. She now tests on every floor she can find.'],
    stops: [['fll', 'She joined a team first. One person built, one programmed, and they swapped.'], ['nytc', 'She heard about this from her Infocomm Media Club.'], ['nrc', 'Her team needed a coach, so they asked a teacher in the first term.'], ['wro', 'This one costs money for each team, so they asked the school before they said yes.'], ['coolest', 'She sent in the robot that fell off the mat, and told the story of the floor.']] },
  { id: 'syafiq', n: 'Syafiq', likes: 'enjoys a puzzle that takes all day', pic: 'syafiq', alt: 'Syafiq thinks over a puzzle of counters and lines with two friends at a void deck table',
    t: ['Syafiq solved one problem out of five in his first contest. He nearly stopped there.', 'Instead, he and two friends went through the other four together. Two of them needed the same idea, which he had never met before.'],
    stops: [['bebras', 'He started with puzzles that need no programming.'], ['usacoguide', 'He learned one new idea a week here, and wrote each one in his own words.'], ['usaco', 'He enters from home. In Bronze, he can take his time over a few problems.'], ['sil', 'He entered this with two friends, one of them from another school.'], ['noi', 'He is learning C++ for this, because some tasks accept nothing else.'], ['ccc', 'His teacher ran this at school.']] },
];
