// The Why page of G0, in two parts: why everyone should learn computing, and why Python starts in Secondary 2. Check every row against its source once a year, and when
// England's new computing curriculum is final (due in 2027). Keep what is required apart from what is optional.
const WHY = {
  checked: 'December 2026',
  // [place, age, what students do, who it is for, 1 if every student must use a typed language]
  places: [
    ['England', '11 to 14', 'The [curriculum in force](https://www.gov.uk/government/publications/national-curriculum-in-england-computing-programmes-of-study/national-curriculum-in-england-computing-programmes-of-study) asks for two or more programming languages, and at least one must be typed. It does not name Python, but in a [2024 survey of 108 schools by King\'s College London](https://www.kcl.ac.uk/programming-education-in-englands-secondary-schools), over 90% used it at this age.', '**Required** in state schools that follow the national curriculum. The [draft of the next curriculum](https://nationalcurriculum.uk/subjects/computing/by-keystage/ks3) would let schools choose blocks or typed code.', 1],
    ['Poland', '10 to 13', 'Students take their first steps in a typed language in [Years 4 to 6](https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/informatyka). In Years 7 and 8, they write programs with loops, functions and arrays.', '**Required**, but no language is named. A [new curriculum](https://eli.gov.pl/eli/DU/2026/378/ogl/pol/pdf) is replacing this one year by year from September 2026.', 1],
    ['Australia', '12 to 14', 'Students write and debug programs with functions in a ["general-purpose programming language"](https://www.australiancurriculum.edu.au/media/7736/v9-years-7-10-australian-curriculum-digital-tech.pdf). A national teaching site gives [Python and JavaScript](https://www.digitaltechnologieshub.edu.au/search/years-7-8-general-purpose-programming/) as examples.', '**The school chooses.** It is part of the national curriculum, and the school chooses the language.'],
    ['China', '12 to 15', 'Since 2017, national guidance for Grades 7 to 9 has recommended a topic in which students learn variables, functions, choices and loops, and write and debug programs. The [Ministry of Education](http://www.moe.gov.cn/jyb_xxgk/xxgk_jyta/jyta_jiaocaiju/202012/t20201209_504364.html) described it in 2020. The [2022 standard](http://www.moe.gov.cn/srcsite/A26/s8001/202204/W020220420582361024968.pdf) made information technology a subject of its own.', '**Recommended.** The subject is for every student, but the programming topic was a suggestion, and no language is named. [Senior high schools](http://www.moe.gov.cn/srcsite/A26/s8001/202006/t20200603_462199.html) must teach one language of their choice. C++ is for students who enter the [national contests](https://www.noi.cn/gynoi/tlgd/2016-11-01/710444.shtml).'],
    ['China: Zhejiang', '13 to 14', 'Textbooks introduced in 2020 brought Python into [Grade 8](https://www.ehangzhou.gov.cn/2020-07/24/c_270748.htm), for one semester.', '**One province**, not the whole country.'],
    ['Israel', '12 to 15', 'Education ministry courses begin with [Scratch in Grade 7](https://meyda.education.gov.il/files/CSIT/syllabus-7.pdf), and use [Python in Grade 9](https://meyda.education.gov.il/files/CSIT/K7/Python-c.pdf).', '**Not confirmed.** We do not know how many schools offer these courses.'],
    ['India (CBSE)', '14 to 15', 'The Class 9 course in artificial intelligence has a [10-hour introduction to Python](https://www.cbseacademic.nic.in/web_material/Curriculum26/sec/417-AI-IX.pdf).', '**Optional.** Only for students who choose this subject.'],
    ['France', '15 to 16', 'The digital science course in the first year of senior high school [names Python](https://education.gouv.fr/media/27383/download).', '**One path.** Part of the general and technological path.'],
  ],
};
// The four reasons: [picture, its description, heading, text, proof, [button, lesson]]
const WHY_ALL = [
  ['badang', 'Kaya sits at a laptop and imagines Badang lifting a huge boulder', 'Using a computer is not the same as understanding it',
    'You may be quick with apps already. But being quick does not tell you how an app works, or whether what it shows you is true. Those skills have to be learnt.',
    () => h('div', { class: 'w-proof' }, h('div', { class: 'w-seven', 'aria-hidden': 'true' }, ...Array.from({ length: 7 }, (_, i) => h('i', { class: i < 6 ? 'down' : '' }))),
      para('**In 6 of 7 countries, the digital skills of Grade 8 students fell** between 2013 and 2023, while far more of them used computers at school every day. [IEA, ICILS 2023](https://www.iea.nl/sites/default/files/2026-02/Compass%2029%20Digital%20Natives%20ICILS%202023_0.pdf)')),
    ['Check an AI-style answer', 'badang-5']],
  ['shot', 'In the canteen, Kaya sits beside a sad boy whose phone lies face down', 'You can look after yourself and your family',
    'Scams, leaked passwords and shared screenshots can hurt anyone. When you know how a trick works, you have a better chance of noticing it, and of warning someone else.',
    () => h('div', { class: 'w-proof' }, h('b', { class: 'w-big' }, '$2,336'),
      para('**was the average loss of a scam victim aged 19 or below** in Singapore, in the first half of 2026. This age group made up 6.6% of victims. [Singapore Police Force, 2026](https://www.police.gov.sg/-/media/SPF/Media-Room/Statistics/Mid-Year-Scam-and-Cybercrime-Brief-2026/Mid-Year-Scam-and-Cybercrime-Brief-2026.pdf)')),
    ['Take a scam call apart', 'shot-6']],
  ['beat', 'Kaya writes in a notebook outside a music room, where four students play kompang', 'You practise working problems out',
    'You break a problem into parts, try an idea, find the mistake and try again. That is useful far away from a computer too.',
    () => h('div', { class: 'w-proof' }, h('b', { class: 'w-big' }, '105 studies'),
      para('**were reviewed together.** People who learnt to program also did better in tests of creative thinking and mathematics. The gains were smaller when the other group had different lessons instead of none, and school results changed the least. [Scherer and others, 2019](https://nifu.brage.unit.no/nifu-xmlui/handle/11250/2639856)')),
    ['Write a beat as code', 'beat']],
  ['heat3', 'Kaya sits with a laptop beside a glowing orange lamp while a teacher leads a class off a sunny field', 'You can make something that helps people',
    'A computer does what somebody decided it should do. That person can be you. Four times in G0, you return to one question for your school: is it too hot to play?',
    () => h('ol', { class: 'w-heat' }, ...['a flowchart', 'a sensor', 'a Python program', 'advice for the principal'].map((x, i) => h('li', {}, h('small', {}, `Heat Watch ${i + 1}`), x))),
    ['Begin Heat Watch', 'heat1']],
];
const G0_PATH = [
  ['Secondary 1', 'Notice', 'Drum beats, bus journeys and flowcharts'],
  ['Secondary 1', 'Tinker', 'Pictures, surveys, blocks and sensors'],
  ['Secondary 2', 'Build', 'The first Python, beside the same program in blocks', 1],
  ['Secondary 2', 'Judge', 'Testing an AI tool, and making something for a real person'],
];
// A bar on a scale from 10 to 16 years. The shaded part is the age of most G0 students.
const ageBar = (age, must) => {
  const [a, b] = age.split(' to ').map(Number);
  return h('div', { class: 'w-age' }, h('span', {}, age), h('div', { 'aria-hidden': 'true' }, h('i', { class: must ? 'must' : '', style: `left:${(a - 10) / 0.06}%;width:${(b - a) / 0.06}%` })));
};
const jump = (label, id) => btn(label, () => document.getElementById(id).scrollIntoView(), 'chip');
const whyPage = () => [
  h('section', { class: 'w-hero' }, h('div', {}, h('h1', {}, 'Why should everyone learn computing?'),
    para('You use computers every day, to message friends, take the bus and look things up. Computing shows you how they work, so that you can make better choices and build things of your own.'),
    h('p', { class: 'row' }, jump('Four reasons', 'why-four'), jump('Why start young?', 'why-young'), jump('Why Python in Secondary 2?', 'why-python'))),
  h('img', { src: '../img/c-g0-made.jpg', alt: 'At a school open house, Kaya and her friends hand a sheet of paper to a younger boy and his grandmother', width: 1280, height: 853 })),
  h('section', { class: 'band w-four', id: 'why-four' }, h('h2', { class: 'sr' }, 'Four reasons'), ...WHY_ALL.map(([pic, alt, t, p, proof, [go, to]]) => h('article', {},
    h('img', { src: `../img/c-g0-${pic}.jpg`, alt, loading: 'lazy', width: 1280, height: 853 }),
    h('div', {}, h('h3', {}, t), para(p), proof(), h('p', { class: 'row' }, h('a', { class: 'go', href: '#' + to }, go)))))),
  h('section', { class: 'band w-soft w-young', id: 'why-young' }, h('h2', {}, 'Why start young, and why everyone?'),
    h('h3', {}, 'Try it before you have to choose'),
    para('In schools that offer it, Computing is a subject that you can choose for Secondary 3. It is hard to choose something that you have never tried.'),
    para('[MOE aims to equip all students with foundational digital and AI literacy, and has no plans to introduce Computing as a standalone subject before upper secondary level.](https://www.moe.gov.sg/news/parliamentary-replies/20260910-offering-computing-in-secondary-schools-and-providing-institutional-support-and-dedicated-curriculum-and-pedagogical-resources) G0 Computing is a ground-up initiative to bridge this gap.'),
    h('div', { class: 'w-years' }, ...['Secondary 1', 'Secondary 2', 'Secondary 3', 'Secondary 4'].map((x) => h('b', { 'aria-hidden': 'true' }, x)),
      h('div', { class: 'all' }, h('b', {}, 'Digital and AI literacy'), h('span', {}, 'For every student, through school subjects and programmes such as Code for Fun')),
      h('div', { class: 'g0' }, h('b', {}, 'G0 Computing'), h('span', {}, 'Secondary 1 and 2, for anyone who wants to try')),
      h('div', { class: 'up' }, h('b', {}, 'G1, G2 or G3 Computing'), h('span', {}, 'Secondary 3 and 4, for those who choose it'))),
    h('div', { class: 'w-try' }, h('img', { src: '../img/c-g0-heat4.jpg', alt: 'Kaya shows a sheet of paper to the principal in her office, with the PE teacher beside her', loading: 'lazy', width: 1280, height: 853 }),
      h('div', {}, h('h3', {}, 'What you picture at 13 can stay with you'),
        para('You do not need to know your future job. But if you have never seen yourself solving a problem with computing, you may not think of it later.'),
        h('div', { class: 'w-proof' }, h('b', { class: 'w-big' }, '2 to 3 times'),
          para('**as likely to earn a science or engineering degree.** That was the result for American students who, in Grade 8 (about age 13 or 14), expected to work in science one day, compared with those who did not. The study looked at 3,359 students, all of whom finished university. It shows a link, not a cause, and it was about science, not only computing. [Tai and others, 2006](https://news.virginia.edu/node/133301)')))),
    h('h3', {}, 'There is a way in for everyone'),
    para('You do not have to love computers. Start with something that you already care about.'),
    h('ul', { class: 'w-people' }, ...[
      ['cards', 'Art and shows', 'Make a picture out of people, and find the same idea inside a screen.'],
      ['bus', 'Getting around', 'Work out how a bus stop sign knows what has not happened yet.'],
      ['sleep', 'Health', 'Find out if a class sleeps enough, without embarrassing anyone.'],
      ['name', 'Languages', 'Ask why a machine can say some names and not others.'],
    ].map(([id, t, p]) => h('li', {}, h('a', { href: '#' + id }, h('img', { src: `../img/c-g0-${id}.jpg`, alt: '', loading: 'lazy', width: 1280, height: 853 }), h('b', {}, t), h('span', {}, p))))),
    para('Work is like this too. More than half of the tech jobs in Singapore are outside the information and communications industry, as the [front page](https://computing.sg/bettercomputing/#numbers) shows.', 'w-after')),
  h('section', { class: 'band w-deep', id: 'why-python' }, h('h2', {}, 'Why does Python start in Secondary 2?'),
    para('G0 does not begin with Python. Most students are 13 or 14 when they meet it, and by then they already know what a loop and a choice are. Students in several countries type short programs at that age. We think that a gentle start is within reach here too.'),
    h('ol', { class: 'w-path' }, ...G0_PATH.map(([y, t, p, here]) => h('li', { class: here ? 'here' : '' }, h('small', {}, y), h('b', {}, t), h('span', {}, p))))),
  h('section', { class: 'band' }, h('h2', {}, 'When do students elsewhere start?'),
    para(`Some places ask every student to type code. Others leave it to schools, or offer it as an option. We checked these sources in ${WHY.checked}. Ages are approximate.`),
    h('ul', { class: 'w-key' }, h('li', {}, h('i', { class: 'must' }), 'Every student must use a typed language'), h('li', {}, h('i', {}), 'Recommended, chosen, or for some students'), h('li', {}, h('i', { class: 'g0' }), 'Age of most G0 students')),
    h('table', { class: 'stack why' }, h('thead', {}, h('tr', {}, ...['Place', 'Age', 'What students do', 'Who it is for'].map((x) => h('th', { scope: 'col' }, x)))),
      h('tbody', {}, ...WHY.places.map(([a, b, c, d, must]) => h('tr', {}, h('th', { scope: 'row' }, a), h('td', { 'data-l': 'Age' }, ageBar(b, must)), h('td', { 'data-l': 'What students do', html: rich(c) }), h('td', { 'data-l': 'Who it is for', html: rich(d) })))))),
  h('section', { class: 'band w-soft' }, h('h2', {}, 'Is it within reach at 13 or 14?'),
    para('We think so, if the steps are small and nobody has to guess. Two studies support this kind of start.'),
    h('div', { class: 'w-reach' }, h('div', {}, h('h3', {}, 'Read before you write'),
      para('In a [study in 13 schools](https://qmro.qmul.ac.uk/xmlui/handle/123456789/57800), 493 students aged 11 to 14 predicted what a program would do, ran it, studied it and changed it before they made their own. They did better in the final test than a comparison group.'),
      h('h3', {}, 'Link the blocks to the words'),
      para('In a [study of 60 high school students](https://www.terpconnect.umd.edu/~weintrop/papers/Weintrop&Wilensky_2019_C&E.pdf), those who began with blocks were ahead after five weeks. After ten more weeks of typed code, the lead was gone. What students learn with blocks does not move across by itself.')),
    h('div', {}, figOf({ twin: ['flag', [['set', 'hero', 'Badang'], ['set', 'fish', 0], ['change', 'fish', 3], ['say', 'hero']]], code: 'hero = "Badang"\nfish = 0\nfish = fish + 3\nprint(hero)', cap: 'So the first Python lesson shows one program twice. Students begin by matching lines and filling gaps, not with an empty page.' }),
      h('p', { class: 'row' }, h('a', { class: 'go', href: '#badang-2' }, 'See the first Python lesson'))))),
  h('section', { class: 'band' }, h('h2', {}, 'What does it prepare students for?'),
    para('Nobody needs G0 to take these courses. It is a chance to try programming before choosing subjects for Secondary 3.'),
    h('ul', { class: 'w-next' }, ...[
      ['g1', '../g1/', 'G1 and G2 Computing', 'On this site, both use blocks. The same ideas return: loops, choices, variables and testing.'],
      ['g3', '../g3/', 'G3 Computing', 'It uses Python, and [one of its papers](https://moe.gov.sg/-/media/files/secondary/fsbb/syllabus/2024-g3-computing-syllabus.pdf) is a practical exam. Students who have met Python have less that is new on the first day.'],
      ['h2', '../h2/', 'H2 Computing', 'At A-Level, a [three-hour practical paper](https://www.seab.gov.sg/files/A%20Level%20Syllabus%20Sch%20Cddts/2027/9569_y27_sy.pdf) uses Python.'],
      ['ib', 'https://computing.sg/ibcs/', 'IB computer science', 'Students can take it [in Python or in Java](https://ibo.org/university-admission/latest-curriculum-updates/computer-science-updates/).'],
    ].map(([pic, to, t, p]) => h('li', {}, h('img', { src: `../img/home-${pic}.jpg`, alt: '', loading: 'lazy', width: 880, height: 660 }), h('h3', {}, h('a', { href: to }, t)), para(p)))),
    para('Python is also useful for a science investigation, a set of data or a small game.')),
];
