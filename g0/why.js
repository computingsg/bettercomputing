// The Why page of G0: why Python starts in Secondary 2. Check every row against its source once a year, and when
// England's new computing curriculum is final (due in 2027). Keep what is required apart from what is optional.
const WHY = {
  checked: 'December 2026',
  // [place, age, what students do, who it is for]
  places: [
    ['England', '11 to 14', 'The [curriculum in force](https://www.gov.uk/government/publications/national-curriculum-in-england-computing-programmes-of-study/national-curriculum-in-england-computing-programmes-of-study) asks for two or more programming languages, and at least one must be typed. It does not name Python, but in a [2024 survey of 108 schools](https://www.kcl.ac.uk/programming-education-in-englands-secondary-schools), over 90% used it at this age.', 'Required in state schools that follow the national curriculum. The [draft of the next curriculum](https://nationalcurriculum.uk/subjects/computing/by-keystage/ks3) would let schools choose blocks or typed code.'],
    ['Poland', '10 to 13', 'Students take their first steps in a typed language in [Years 4 to 6](https://zpe.gov.pl/podstawa-programowa/szkola-podstawowa/informatyka). In Years 7 and 8, they write programs with loops, functions and arrays.', 'Required, but no language is named. A new curriculum is replacing this one year by year from September 2026.'],
    ['Australia', '12 to 14', 'Students write and debug programs with functions in a ["general-purpose programming language"](https://www.australiancurriculum.edu.au/media/7736/v9-years-7-10-australian-curriculum-digital-tech.pdf). A national teaching site gives [Python and JavaScript](https://www.digitaltechnologieshub.edu.au/search/years-7-8-general-purpose-programming/) as examples.', 'Part of the national curriculum. The school chooses the language.'],
    ['China', '12 to 15', 'Since 2017, national guidance for Grades 7 to 9 has recommended a topic in which students learn variables, functions, choices and loops, and write and debug programs. The [Ministry of Education](http://www.moe.gov.cn/jyb_xxgk/xxgk_jyta/jyta_jiaocaiju/202012/t20201209_504364.html) described it in 2020. The [2022 standard](https://statics.scnu.edu.cn/pics/xxjs/2023/0615/1686822235566375.pdf) made information technology a subject of its own.', 'The subject is for every student. The programming topic was recommended, and no language is named.'],
    ['China: Zhejiang', '13 to 14', 'Textbooks introduced in 2020 brought Python into [Grade 8](https://www.ehangzhou.gov.cn/2020-07/24/c_270748.htm), for one semester.', 'One province, not the whole country.'],
    ['Israel', '12 to 15', 'Education ministry courses begin with [Scratch in Grade 7](https://meyda.education.gov.il/files/CSIT/syllabus-7.pdf), and use [Python in Grade 9](https://meyda.education.gov.il/files/CSIT/K7/Python-c.pdf).', 'We could not confirm how many schools offer these courses.'],
    ['India (CBSE)', '14 to 15', 'The Class 9 course in artificial intelligence has a [10-hour introduction to Python](https://www.cbseacademic.nic.in/web_material/Curriculum26/sec/417-AI-IX.pdf).', 'Only for students who choose this subject.'],
    ['France', '15 to 16', 'The digital science course in the first year of senior high school [names Python](https://education.gouv.fr/media/27383/download).', 'Part of the general and technological path.'],
  ],
};
const whyPage = () => [
  band('guide', h('h1', {}, 'Why does Python start in Secondary 2?'),
    para('Most G0 students are 13 or 14. At that age, students in several countries already type short programs. We think that a gentle start is within reach here too, and that it makes later courses easier to begin.', 'lead'),
    para('G0 does not start with Python. Students spend Secondary 1 with drum beats, flowcharts, blocks and sensors. They meet Python in Secondary 2, when they already know what a loop and a choice are.')),
  band('guide', h('h2', {}, 'When do students elsewhere start?'),
    para(`Look at the last column as well as the age. A few places ask every student to type code, some leave it to schools, and some offer it as an option. We checked these sources in ${WHY.checked}. Ages are approximate.`),
    h('table', { class: 'stack why' }, h('thead', {}, h('tr', {}, ...['Place', 'Age', 'What students do', 'Who it is for'].map((x) => h('th', { scope: 'col' }, x)))),
      h('tbody', {}, ...WHY.places.map(([a, b, c, d]) => h('tr', {}, h('th', { scope: 'row' }, a), h('td', { 'data-l': 'Age' }, b), h('td', { 'data-l': 'What students do', html: rich(c) }), h('td', { 'data-l': 'Who it is for', html: rich(d) }))))),
    h('h3', { class: 'gap' }, 'Is it blocks, then Python, then C++ in China?'),
    para('That is one possible path, but it is not a national rule.'),
    h('ul', { class: 'pts-list' }, ...[
      '**Primary school.** The [2025 national guide to AI education](https://www.cernet.edu.cn/xxh/focus/zc/202505/t20250513_2667990.shtml) mentions visual programming tools, which means blocks.',
      '**Every student, Grades 7 to 9.** The 2022 standard includes programs that read data from connected devices. It does not name Python, C++ or any other language.',
      '**Every student in senior high school.** The [national standard](https://www.esph.com.cn/docs/2025-07/9f356536bdca4dea885da9b8dd97f1ef.pdf) asks for the basics of one programming language, and does not say which.',
      '**Students who enter contests.** C++ belongs here. The national informatics contests [announced](https://www.noi.cn/gynoi/tlgd/2016-11-01/710444.shtml) that they would accept only C++ from 2022.'].map((x) => h('li', { html: rich(x) })))),
  band('guide', h('h2', {}, 'Is it within reach at 13 or 14?'),
    para('We think so, if the steps are small and nobody has to guess. Two studies support this kind of start.'),
    h('ul', { class: 'pts-list' }, ...[
      '**Read before you write.** In a [study in 13 schools](https://qmro.qmul.ac.uk/xmlui/handle/123456789/57800), 493 students aged 11 to 14 predicted what a program would do, ran it, studied it and changed it before they made their own. They did better in the final test than a comparison group.',
      '**Link the blocks to the words.** In a [study of 60 high school students](https://www.terpconnect.umd.edu/~weintrop/papers/Weintrop&Wilensky_2019_C&E.pdf), those who began with blocks were ahead after five weeks. After ten more weeks of typed code, the lead was gone. What students learn with blocks does not move across by itself.'].map((x) => h('li', { html: rich(x) }))),
    para('So the [first Python lesson](https://computing.sg/bettercomputing/g0/#badang-2) puts the same program side by side, in blocks and in Python. Students begin by matching lines and filling gaps, not with an empty page.')),
  band('guide', h('h2', {}, 'What does it prepare students for?'),
    h('ul', { class: 'pts-list' }, ...[
      '**G3 Computing** uses Python, and [one of its papers](https://moe.gov.sg/-/media/files/secondary/fsbb/syllabus/2024-g3-computing-syllabus.pdf) is a practical exam in it. A student who has met Python before has less that is new on the first day.',
      '**G1 and G2 Computing** on this site use blocks. The same ideas return there: loops, choices, variables and testing.',
      '**H2 Computing** at A-Level has a [three-hour practical paper](https://www.seab.gov.sg/files/A%20Level%20Syllabus%20Sch%20Cddts/2027/9569_y27_sy.pdf) that uses Python.',
      '**IB computer science** can be studied [in Python or in Java](https://ibo.org/university-admission/latest-curriculum-updates/computer-science-updates/).',
      '**Other subjects and hobbies.** Python is also useful for a science investigation, a set of data or a small game.'].map((x) => h('li', { html: rich(x) }))),
    para('Nobody needs G0 to take these courses. It is a chance to try programming before choosing subjects for Secondary 3.')),
  band('guide', h('h2', {}, 'What we do not know yet'),
    h('ul', { class: 'pts-list' }, ...[
      'No class has tried these lessons yet, so we cannot say how well they work. A curriculum elsewhere shows what is asked of students, not how much they learn.',
      'We did not find a country that requires Python by name for every student at 13 or 14.',
      'In Singapore, MOE offers Computing as a choice from Secondary 3, and [has no plans](https://www.moe.gov.sg/news/parliamentary-replies/20260910-offering-computing-in-secondary-schools-and-providing-institutional-support-and-dedicated-curriculum-and-pedagogical-resources) to make it a separate subject earlier. G0 is our own course, not an MOE syllabus.'].map((x) => h('li', { html: rich(x) })))),
];
