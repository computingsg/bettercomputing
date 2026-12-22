// Fast-moving topics and the teacher guide. Review the radar every term and change REVIEWED.
const REVIEWED = 'December 2026';

const RADAR = [
  { n: 'AI that takes actions', when: 'Here now', what: 'AI agents do more than answer: they click, book, buy and write code across many steps.', ask: 'If your agent buys the wrong ticket, who is responsible: you, the maker, or nobody?', under: 'durian', test: 'Write the one instruction you would never let an agent carry out without asking you first.' },
  { n: 'Driverless shuttles', when: 'Here now', what: 'Punggol\'s autonomous shuttles [opened for public rides on 1 April 2026](https://www.lta.gov.sg/content/ltagov/en/newsroom/2026/3/news-releases/autonomous-shuttle-services-in-punggol-open-for-public-rides-fro.html).', ask: 'What should a shuttle do when its sensors disagree?', under: 'canal', test: 'Stand at a junction for ten minutes. List everything a shuttle must notice that a rulebook would miss.' },
  { n: 'Pictures and voices that never happened', when: 'Here now', what: 'Anyone can make a convincing fake voice or video. Some cameras and apps now attach signed records of where a picture came from.', ask: 'How would you prove that a real photo is real?', under: 'tiles', test: 'Agree a family code word for emergency phone calls.' },
  { n: 'Locks for the quantum age', when: 'Arriving', what: 'Large quantum computers could break some of today\'s locks. New standards were [finalised in 2024](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards), and Singapore has published a [migration handbook](https://www.csa.gov.sg/resources/publications/quantum-safe-handbook-and-quantum-readiness-index/).', ask: 'Which of today\'s secrets must still be secret in 20 years?', under: 'message', test: 'List five things you send online. Rank them by how long they must stay private.' },
  { n: 'Small AI, close to you', when: 'Arriving', what: 'Compact models run on a phone, a watch or a sensor by the canal without sending data away.', ask: 'What would you trust a private, smaller, less capable AI with?', under: 'stall', test: 'Turn on flight mode. Which clever features still work, and why?' },
  { n: 'Digital twins', when: 'Arriving', what: 'A digital twin is a live model of a building, a port or a city, fed by sensors, where people can test an idea before doing it for real.', ask: 'What does the twin leave out, and who notices?', under: 'trains', test: 'Model your classroom\'s air flow with string and a fan. Compare it with a drawing.' },
  { n: 'Robots with hands', when: 'Growing', what: 'Robots are learning to handle soft, messy, unpredictable things such as laundry and fruit.', ask: 'Which jobs should stay human even if a robot could do them?', under: 'lift', test: 'Fold a shirt with gloves on and one eye closed. Write down what your body knew.' },
  { n: 'Computing that costs less Earth', when: 'Growing', what: 'Data centres need power and cooling, which is hard in the tropics. Lighter code and better timing can help.', ask: 'Is this feature worth its electricity?', under: 'library', test: 'Compare the size of a video with its transcript. When is the transcript enough?' },
];

const PASSES = [
  { n: 'Notice', who: 'Lower secondary', t: 'Meet the idea in daily life. Use the picture, the guess, the main model and the heart check. No code needed.' },
  { n: 'Tinker', who: 'Upper secondary, first look', t: 'Return to the same stop. Change the model, explain why it behaves so, complete the second activity.' },
  { n: 'Build', who: 'Upper secondary, G2 to G3 depth', t: 'Write and test the Python. Meet the formal words, notation and edge cases. Adapt the program to a new problem.' },
  { n: 'Stretch', who: 'Curious learners, IB and pre-university', t: 'Open "Go deeper". Prove, measure, compare, research. Propose a new stop.' },
];

const VALUES = [
  ['Respect', 'Skilled people and the makers of culture come before the tool.', 'kopitiam'],
  ['Harmony', 'Shared systems need rules that different people accept as fair.', 'lift, library'],
  ['Integrity', 'Credit the maker, own your words, admit what a machine cannot know.', 'tiles, durian'],
  ['Resilience', 'Bugs, broken phones and storms are met with patience and a next step.', 'stall, canal'],
  ['Responsibility', 'Collect less data, warn others, answer for what you build.', 'hawker, message'],
  ['Care', 'Design starts with the person whose journey is hardest.', 'trains'],
];

const BORROWED = [
  ['Singapore', 'Python and spreadsheets as working tools, G1 to G3 pathways, nearest neighbour, the micro:bit and project spirit', 'Every stop has a model and a lab. Four passes replace three separate tracks, so any learner can go further at any stop.', 'https://www.seab.gov.sg/secondary-education-certificate-sec/syllabus-for-school-candidates/'],
  ['England and Wales', 'Trace tables, algorithm comparison, on-screen programming exams; a broader Computing GCSE with AI and digital literacy is planned', 'Compare three lift rules or two searches on the same data, and run real code with instant tests.', 'https://www.computingatschool.org.uk/forum-news-blogs/2026/february/new-computing-curriculum-will-teach-ai-awareness-and-digital-literacy/'],
  ['International Baccalaureate', 'Machine learning as a core topic, a changing case study, one substantial computational solution', 'The Tomorrow line is a living case study. Learners propose and build a new stop as their own solution.', 'https://ibo.org/university-admission/latest-curriculum-updates/computer-science-updates/'],
  ['China', 'Six threads from primary to secondary (data, algorithms, networks, information processing, information security, AI) and cross-subject themes', 'Lines that run through many stops, and a "Connects to" list at every stop. Things that sense get a full stop, the canal.', 'https://cit.bnu.edu.cn/docs/2022-07/20220729161612868330.pdf'],
  ['Europe', 'Informatics for All adds design, digital creativity, modelling and empowerment to the usual list. Estonia is careful about giving young pupils AI tools', 'Tiles for creativity, trains and canal for modelling. AI is taught by opening it up, with no chatbot needed.', 'https://www.informaticsforall.org/the-informatics-reference-framework-for-school-online-en/'],
  ['United States', 'The 2026 CSTA standards name dispositions: creativity, critical thinking, curiosity, persistence, reflectiveness, resourcefulness, belonging', 'Guess first, useful mistakes kept in the passport, a reflection at every stop, a cast that looks like our classrooms.', 'https://csteachers.org/2026-csta-pk-12-computer-science-standards/'],
  ['OECD and European Commission', 'AI literacy in four domains: engage with AI, create with AI, manage AI, shape AI', 'The durian stop covers all four, including when not to use AI.', 'https://ailiteracyframework.org/blog/empowering-learners-for-the-age-of-ai-literacy-framework/'],
];

const COVER = [
  ['kopitiam', '2.1, 2.2, 2.3 functions, 2.4 validation, 2.5 decomposition', 'Programming', 'B1, B2'],
  ['lift', '1.3 logic gates, 2.3 selection, 2.4 test cases', 'Programming', 'A1, B2'],
  ['tiles', '1.2 data representation, 5.2 intellectual property', 'Media software, responsible use', 'A1, B2'],
  ['stall', '1.1 architecture and storage, 2.3 loops', 'Computing fundamentals', 'A1'],
  ['hawker', '3.1 references, 3.2 functions, 2.5 minimum, 4.3 PDPA', 'Spreadsheets', 'A3, B2'],
  ['library', '2.5 searching; binary search and sorting go beyond', 'Beyond the syllabus', 'B1, B2'],
  ['trains', '2.3 dictionaries, 2.5 adapting solutions; graphs go beyond', 'Impact of computing (transport)', 'B1, B4 (HL)'],
  ['message', '4.1 protocols and errors, 4.2 addresses, 4.3 security', 'Networking, responsible use', 'A2'],
  ['canal', 'Hardware mini project, 2.3 selection, 5.1 impact', 'Microcontrollers (G2)', 'B1, B2'],
  ['durian', '5.3 falsehoods (in part), 5.4 AI, nearest neighbour, bias', 'AI and emerging technology', 'A4'],
];

const GAPS = [
  'Python file reading and writing, and longer string handling',
  'Spreadsheet lookups, charts, Goal Seek and data validation as hands-on tasks',
  'Trace tables as an exercise, and the full set of validation checks',
  'Software licences and the laws on online falsehoods, in full',
  'Building a home network from router, switch, modem and access point',
  'Vector graphics, video, document processing and visual (block) programming for G1 and G2',
  'Hands-on SQL, object-oriented programming and abstract data types for IB and A-Level depth',
  'Timed, exam-style practice',
];
