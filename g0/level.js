// Settings for the G0 course (Secondary 1 and 2), read by js/core.js, js/classic.js and js/g0.js.
// The book in which a student's own words are kept, for Classic and both stories. This is the only place that holds its name.
const BOOK = 'Brain Log';

window.LEVEL = {
  id: 'g0', name: 'G0', title: 'G0 Computing (The Missing Years)', root: '../', pic: 'g0-',
  reviewed: 'December 2026', next: 'January 2027',
  // Add a line at the top each time the course changes because something changed in the world.
  changes: [
    ['December 2026', 'Explore: missions at home, ideas to look at again, a free-play studio and "What\'s new?", which has a new item every Friday. The Brain Log can be saved to a file and opened on another computer.'],
    ['December 2026', 'A glossary with 68 computing words to try out. The meanings of resolution, prototype and iteration now fit the ones used at G1 to H2.'],
    ['December 2026', 'The three books in which students kept their answers are now one, the Brain Log, with a section for Classic and for each story. Saved answers are still there.'],
    ['December 2026', 'All Python tasks made shorter after feedback, so that nobody has to guess. Every line of a program is explained beside it. Functions that return a value, and lists inside lists, are no longer part of G0.'],
    ['December 2026', 'A second story published: "Anything But the Stage", behind the curtain of a school show, for learners whom a game world does not reach. All four acts are ready: 16 episodes.'],
    ['December 2026', 'The Story edition published: "Players Online: 2", 16 episodes set in an invented online game. It covers all eight threads in each of its four acts. Refresh Mystery Alley and the Mirror Hall when Singapore\'s new rules on blind boxes and social media are announced.'],
    ['December 2026', 'The course is complete: Unit 7, Unit 8 and Heat Watch 4 published. Unit 7 ends with a hearing about AI agents, and uses the framework that Singapore published in January 2026. The later Python tasks in Secondary 2 were made easier, with smaller steps.'],
    ['December 2026', 'Heat Watch 3 published, which completes the first half of Secondary 2. It uses the public heat stress limits (31 and 33 °C WBGT), and MOE\'s rule that phones stay away during school hours.'],
    ['December 2026', 'Unit 6, "The screenshot that travelled", published. Its last lesson uses the call pattern that the police warned about in May 2026, and the scam figures for the first half of 2026.'],
    ['December 2026', 'Secondary 2 begins: Unit 5, "What would Badang do?". Learners move from blocks to Python, build a story game, and check an AI-style answer against library and museum sources.'],
    ['December 2026', 'Answer options rewritten after feedback. The right answer no longer stands out by its length or its place, and wrong options now hold mistakes that learners really make.'],
    ['December 2026', 'Block programs now use the words, shapes and colours of Scratch 3 and of MakeCode for the micro:bit. Every unit has its own picture.'],
    ['December 2026', 'All 28 lessons rewritten after feedback. Each recall question now carries its own context, predictions need a reason and are tested before the answer is shown, and every lesson explains its idea in full.'],
    ['December 2026', 'Second half of Secondary 1 published: Unit 3, Unit 4 and Heat Watch 2. The sleep unit uses the figures that MOE gave Parliament in September 2026.'],
    ['December 2026', 'First half-year published: Unit 1, Unit 2 and Heat Watch 1. Planned with England\'s draft computing curriculum of 30 November 2026 in view. That draft is open for comment until 7 February 2027, and it may still change.'],
  ],
  watch: [
    ['England', 'The [draft key stage 3 computing curriculum](https://nationalcurriculum.uk/subjects/computing/by-keystage/ks3). The final version is due in 2027.'],
    ['Singapore', 'MOE announcements on digital literacy and Code for Fun, and the [SEC computing syllabuses](https://www.seab.gov.sg/secondary-education-certificate-sec/syllabus-for-school-candidates/).'],
    ['AI literacy', 'The framework from the European Commission and the OECD, and PISA 2029.'],
    ['Elsewhere', 'Curriculum changes in the United States, China, South Korea, Hong Kong, Estonia and the IB.'],
    ['This term', 'New kinds of scams, for the lesson "Keep your keys", and new claims about sleep, for the lesson "One page for parents".'],
  ],
};
