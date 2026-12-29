# Better Computing

Computing courses for students in Singapore: G0 (Secondary 1 and 2), G1, G2 and G3 (Secondary 3 and 4) and H2 (A-Level). The front page, `index.html`, shows them all beside the [IB course](https://computing.sg/ibcs/), which has its own repository. Every course has its own folder.

G3 comes in two editions, and a **Story | Classic** switch at the top of every page moves between them:

- **Story: "How Ah?"** A journey through ten everyday places. "How ah?" is Singlish for "how does it work?"
- **Classic: "Better G3 Computing"** Seventeen G3 topics in syllabus order, plus a guided project and practice papers. Each topic has notes, worked examples, working models, practice questions and structured questions with mark schemes.

## The Story edition

Kaya, 15, and Otah the otter open up ten ordinary places, from a kopitiam to a durian stall, to see the computing inside. Each stop has a picture to explore, two activities, a Python lab, a values question and something to try at home.

## The Classic edition

Each topic opens with a real case, such as a vaccine freezer or a car park, and none of the cases repeat the Story ones. The mark schemes are written for this site and are not official ones.

Teachers: the pathway, the syllabus map (SEC G1 to G3, IB) and what is not covered yet are on the site's **Teachers** page.

## Run it

There is no build step and nothing to install.

```
python3 -m http.server
```

Then open http://localhost:8000. Python labs run on the copy of [Pyodide](https://pyodide.org) in `lib/pyodide/`. Labs that use NumPy, scikit-learn or SQLite download those packages from a CDN the first time, so they need an internet connection.

## Where things are

| Path | What it holds |
| --- | --- |
| `g3/stations.js` | The ten stops: all text, labs, questions and links |
| `g3/guide.js` | The Tomorrow line, pathway, values, syllabus map and gaps |
| `g3/topics.js` | The Classic topics and project: cases, notes, questions and key terms |
| `g3/paper.js`, `g3/practical.js` | The written and practical practice papers |
| `js/classic.js` | Classic pages, working models, practice generators and the edition switch |
| `<level>/paper.js`, `js/exam.js` | A level's own practice papers (G1, G2 and H2), and the page that runs and marks its practical |
| `g3/full.js`, `js/files.js` | The full-length G3 practical, and the code that saves and opens .py and .xlsx files |
| `tasks/`, `js/tasks.js`, `css/tasks.css` | One independent task for each level, with its marking guide. The files, the answers and the drawings all come from a set number. Pictures are `img/t-<level>.jpg`, with a small `-s` copy |
| `tools/marks.js` | Checks that marking and the spreadsheet are right. Run it after a change to either |
| `js/classic-more.js` | Lookups, Goal Seek, charts, the project and the practice papers |
| `g1/`, `g2/`, `h2/` | The G1, G2 and H2 (A-Level) courses: `topics.js` holds the content, `level.js` the settings and Teachers page text |
| `g0/`, `js/g0.js`, `css/g0.css` | The G0 course (Secondary 1 and 2): `units.js` and `turn2.js` hold the lessons and the eight threads, `deep.js` holds the opening scene, prediction, explanation and recall questions of each lesson (put the right answer first in a recall question), `js/g0-more.js` holds the interactives for Turn 2, `level.js` the review date, the watch list and the change log |
| `python/`, `js/zero.js`, `css/zero.css` | Python from zero, a beginner path. `lessons.js` holds the plan and lesson 3, and `unit1.js` to `unit6.js` hold the others. `tools/zero.py` checks them |
| `dsa/` | Wrong DSA, a comic adventure in data structures and algorithms, linked from Other Productions on the front page. `dsa/index.html` is the overview: what DSA is, why to learn it, why it feels hard, both lists of episodes, and what to try afterwards. Each episode has its own folder inside it (`cats/` is Episode 1, then `bottom-box/`, `taller/`, `holes/`, `hippo/`, `merlion/`, `first-train/`, `coins/`, and Season 2 from `rain/` on). `kit.js` holds what the episodes share, `episode.js` the games of one episode, `years.js` one true fact for each year, and `img/` the pictures |
| `js/sub.js` | Page router and Teachers page for the level courses |
| `js/blocks.js` | Block programming, with a sprite stage and a simulated micro:bit. The words, shapes and categories follow the real editors: `DEF` for Scratch 3 (package `scratch-blocks`), `MCDEF` for MakeCode (package `pxt-microbit`). Scratch blocks use that editor's high contrast colours. Text such as `Score: [score]` is drawn as a join block. Check both packages before you add a block. Blocks can be dragged (mouse, touch or grip), pressed, or moved with the keyboard: keep all three. The list of blocks must stay in view beside a long program (on a phone, it is docked at the bottom). A Scratch block with a mouth closes round the blocks below the place where it is dropped |
| `js/media.js` | Interactives for spreadsheets, vector, raster, video, documents and forms |
| `css/blocks.css` | The level bar, the block editor and the media interactives |
| `js/higher.js` | Interactives for H2: call stacks, queues, linked lists, trees, hashing, sorting, web pages, routing and clustering |
| `js/sql.js` | A small teaching version of SQL, and its interactive |
| `css/classic.css` | The Classic look, and print styles |
| `js/sims-a.js`, `js/sims-b.js` | The working models |
| `js/widgets.js` | Shared activities: sort, match, guess, heart check |
| `js/python.js` | The Python editor and runner |
| `js/app.js` | G3 pages, map and navigation |
| `index.html`, `css/overview.css`, `js/overview.js` | The front page, with its "teach a computer" activity and its animation (off when a device asks for reduced motion). Its figures link to their sources: check them once a year. It also sends old G3 links, such as `#topic-data`, to `g3/` |
| `lib/pyodide/`, `css/fonts/` | Our own copies of Python for the browser and of the fonts, with their licences |
| `tools/secure.py` | Checks the security rules in [SECURITY.md](SECURITY.md). Run it before you push |
| `tools/pages.py` | Writes the G1, G2 and H2 `index.html` files, the level bar, the security policy, the version number, and the words that WhatsApp and Telegram show for a link |
| `img/share-<level>.jpg`, `img/icon/` | Link preview pictures (1200 by 630, under 300 KB, with the subject inside the middle square), and the Otah icons. `-nap` is Otah asleep, shown while the tab is hidden |
| `pd.html`, `js/pd-list.js`, `js/pd-news.js`, `js/pd-share.js`, `js/pd.js`, `css/pd.css`, `pd/` | The professional development page for teachers. Every entry is in `js/pd-list.js`, and the notes at the top of that file explain how to write one |
| `img/` | Illustrations made for this site in Canva, Google Flow and ChatGPT |
| `404.html` | What GitHub Pages shows for an address that does not exist, at any depth. All its links begin with `/bettercomputing/` |
| `img/computingsg.svg` | The ComputingSG logo from computing.sg in white and mango, for the dark footer. Every page's footer has it and the "Made with ❤️ by humans steering AI" line; G1, G2 and H2 get them from `tools/pages.py`, and the monthly copies from `tools/pd-archive.js` |

## The page for students

`students.html` lists contests, programmes and courses for students. The front page links to it twice: from a slide in the spotlight, and from the banner under "Which course is for me?".

It has no list of its own. It shows the entries in `js/pd-list.js` that have an `s`, so a contest is corrected once for both pages. `js/students.js` fills each section by its id, so sections can be moved in `students.html`.

Students choose one of three ways through it: a year on a map, one step at a time, or following a person. Their words and their choice of entries are in `js/students-ways.js`. If you remove an entry from the list, take it out there too. `node tools/pd-archive.js` tells you where. A teacher can share one way, such as `students.html#people-tricia`.

The SG NOAI Prep banner (`.promo`) is written in `students.html` and `pd.html`. On the front page it is a slide in the spotlight at the top (`.spot` in `index.html`). Its `data-until` line hides itself after that date. When the olympiad's next dates are out, change the words on all three pages.

Every entry says who signs up, who may join and what it costs. If the organiser's page does not say, the entry says so. Leave out commercial coding classes. The page must not ask students for anything about themselves.

## The introduction to olympiads

`olympiads.html` introduces NOI, IOI, NOAI, IOAI, IAIO, NCO and ICO to beginners. `students.html` links to it. The words are in the page itself, and `js/olympiads.js` holds the three small problems, the learning resources (`R`) and the three suggested for each starting point (`PLAN`).

Check it in January, and again in October. Open every link under Official sites and References, then change the dates and the two "28 December 2026" lines. Lines with `data-until` hide themselves after that day. Say "we could not find" when an official site gives no date, and do not use dates from tuition or news sites.

## Keep the professional development page up to date

Events leave the page by themselves when they are over. On the second-last day of each month:

1. Open the links in `js/pd-list.js`, and correct prices, dates and anything that has closed.
2. Look for new dates for the entries with `last`. When one is announced, add `start`, `end` and `place`.
3. Set `SEEN` to the day you finished. After 120 days without a check, the page tells teachers that its dates may be old.
4. Add an edition for the coming month at the top of `js/pd-news.js`, with what you added, changed and removed. The page marks these.
5. Run `node tools/pd-archive.js`. It checks the entries and writes `pd/<month>.html`, a plain copy of the page for that month. Never edit or delete the copies of earlier months.
6. Run `python3 tools/pages.py` with the next version number, and then `python3 tools/secure.py`.

Say what a page says, and no more: use `cost: 'ask'` when it does not give a price. Never change an `id`, because saved plans use it.

## Keep G0 up to date

G0 follows a spiral of eight threads over four turns. Turns 1 and 2 (Secondary 1) are built, and so are Turn 3 (`g0/turn3.js`, `g0/turn3b.js`, `g0/turn3c.js`) and Turn 4 (`g0/turn4.js`, `g0/turn4b.js`, with `js/g0-judge.js`). Turn 3 has its interactives in `js/g0-build.js`. A Python lab with `ask: 1` may use `input()`, and its check can call `play("yes", "no")` to run the program with those answers. `steps: [..]` lists small steps under the task, and `____` in a starter is a gap that the page asks for before it runs anything. In Secondary 2, give the later task of a lesson steps, gaps or both, and keep anything harder optional. With `peek: 1`, the check also runs after three answers, when a loop will not stop asking (only for checks that use `play` alone). A check may name a cause only if it has tested for that cause; otherwise it says what the program did. A unit with `nopic` has no picture yet. The Teachers page shows when the course was last reviewed, what is being watched, and what changed.

1. When something changes in the world, change the lesson in `g0/units.js`, and add a line at the top of `changes` in `g0/level.js` that says what changed and why.
2. Update `reviewed` and `next` in `g0/level.js`.
3. Lessons with `live` are refreshed every term. Check the examples, then set `live` to the new month.
4. To write a planned unit, add it to `G0` and remove it from `AHEAD`.
5. The Why page (`g0/why.js`) says when other countries start Python. Check each source once a year, and when England's new curriculum is final, and change `checked`. Keep what is required of every student apart from what is optional.

Multiple-choice options, at every level, must not give the answer away:

- Each wrong option is a mistake that a learner could really make, and its reply answers that mistake. Leave out anything that common sense rules out.
- A topic quiz question in `topics.js` is `[question, [right, wrong, wrong, wrong], why, [reply, reply, reply]]`, with one reply for each wrong option, in the same order.
- Every code editor shows its code. After any change to styles for `textarea`, run `node tools/editors.js`, which opens every page and finds editors that cover their own text.
- One open question at a time (G0 stories). Say plainly everything that is not the puzzle. The brief names one problem, and the job says "First ... Then ...". Answer each question in the episode that asks it: no mystery or hint runs on to the next episode, because students may open any episode on its own.
- The right option is the longest about as often as chance. `node tools/mcq.js` counts this, and `node tools/mcq.js g0 list` lists the questions to look at.
- Vary the place of the right option wherever options are shown in written order. Quick checks, papers, `shift` choices and the How Ah? predictions are shuffled by the page. In `kit`, every second row is shown in reverse, and each row starts on the choice shown first, so make sure that this starting set fails. Don't keep "because" for right options, or "always" and "never" for wrong ones.

## Python from zero

`python/` is for people who have never written Python. It has 23 lessons with one new idea each. Each of its six units ends with a practice page. The front page, G0 Unit 5 and the G3 Python topics link to it.

- A learner who has done only the earlier lessons must be able to explain every line. `python3 tools/zero.py` checks this for every program, and checks that walks, predictions and tasks match what Python really does. Run it after any change in `python/`. If a lesson uses a new kind of Python, add it to `ideas()` there, with the number of the lesson that teaches it.
- Each lesson has the same seven steps: a problem, the new line explained, a prediction, a change, lines to put in order, a short program to write, and three questions.
- In the lines to put in order, the spare line must look different from the others and show a real mistake, such as `if` in place of `while`. Never use the same line with other spaces. Its reply says why it is wrong.
- Explain the new line before you ask about it. Every question has a way to say "I am not sure", which leads to an explanation.

## Add a stop

1. Add an object to `STATIONS` in `g3/stations.js`, copying the shape of an existing stop.
2. Add `img/<id>.jpg` (1280 by 853) and `img/<id>-s.jpg` (480 by 320).
3. Pick a model that exists, or write a new one in `js/sims-b.js`.
4. Set `at`, its position on the map, and extend the matching line in `js/app.js` if needed.
5. Raise the version, as below.

## Add a Classic topic

1. Add an object to `TOPICS` and a case to `CASES` in `g3/topics.js`, copying the shape of an existing topic.
2. Set `story` to the id of the matching Story stop, so the switch knows where to go.
3. Add `img/c-<id>.jpg` (1280 by 853) and `img/c-<id>-s.jpg` (480 by 320), then add the id to `PICS`. Until the id is in `PICS`, the topic shows a plain numbered tile.
4. If the topic replaces or splits an older one, keep the old topic's id, and give a lab that moved its old `sid` and a new lab its own `id`, so that saved programs stay with their task. `js/classic.js` moves the ticks (see `store.s.split`).
5. Raise the version, as below.

## Wrong DSA

`dsa/` holds the comic. Episode 1 teaches binary search: the reader visits years from 1965 to 2027 to find the one where the cats stopped. Episode 2, `dsa/bottom-box/`, teaches stacks: the reader empties a tower of boxes with a crane that can only lift the top one. Episode 3, `dsa/taller/`, teaches sorting: the reader lines up six marchers by height, comparing two people at a time. Episode 4, `dsa/holes/`, teaches hashing: the reader chooses a rule that puts letters into pigeonholes, and uses it to find them again. Episode 5, `dsa/hippo/`, teaches breadth-first search: the reader explores a hidden map to find the shortest route to a hippo. Episode 6, `dsa/merlion/`, teaches recursion: the reader writes one card of three lines that moves any stack of boxes. Episode 7, `dsa/first-train/`, teaches dynamic programming: the reader writes the best total on each seat of a train and follows the notes back to the best walk. Episode 8, `dsa/coins/`, teaches counterexamples and proof: the reader finds the amount of change that breaks the rule "biggest coin first", and then the six swaps that prove it when all the coins are there. The answers always leave as many places open as they can, so a good plan is needed, not luck.

- A stuck reader must always have a way on. Every main game needs a `KIT.guide`, which plays the solution in the real game one step at a time and gives a reason for each step ("Show me how"). It appears after two lost games, or when the hints run out: call `how.lost()` and `how.ready()`. Nothing is saved while it runs, so `reveal()` and anything else that opens the next part must stop when `KIT.showing()` is true. Every page needs "Skip this puzzle for now", and every lock needs its hints in `KIT.lockHints`.
- The overview (`dsa/index.html`, `overview.css`, `overview.js`) is the only page that says what DSA is before the reader plays. The front page must not give it away. Episode 1 lived at `dsa/` until version 162, so `overview.js` sends old links such as `dsa/#p1` on to `dsa/cats/`. Every claim about research on the page links to its source. Keep the wording as careful as the sources are.
- Episodes can be read in any order, except that Episode 7 needs Episode 6. The lists are `#episodes` and `#season2` on the overview, with small pictures `dsa/img/<number>-small.jpg`. Add new episodes there.
- Episode 5 is where "graph", "node" and "edge" get their names, after the main game, as every episode names its idea only after the reader has used it. Do not use these words in earlier episodes. Season 2 needs them for ordering, groups and cheapest routes.
- `dsa/clues/` is Listen for the Clue: a game that asks for the sentence that matters and then the power (`JOBS` in `clues.js`, one for each power), a card for each of the 23 powers, and a table that shows how O(1) to O(n!) grow. A new power needs a job and a card. Eight episodes have a closed note (`details.grown`) that names Big-O after the game and links to `clues/#grow`.
- `dsa/review/` is Which Power Was That?, a short review after every four episodes (`REVIEWS` in `review.js`, addresses `#r1` to `#r6`). It never teaches anything new. Every job offers only powers that the reader has met by then, and one job in each review has a different kind of answer: an older power, or no power at all.
- `dsa/python/` is Tell It to Q, optional Python for the eight powers of Season 1 (`powers.js`, addresses `#p1` to `#p8`). Each power has a program to read, one to repair and one to finish. `explain.js` has one text for every line of every program, so change both files together. It runs Python with `PY` from `js/python.js`, so `tools/pages.py` gives it a security policy that allows this. The editor itself is `dsa/editor.js` and `dsa/editor.css`.
- A check in Python must count the work in every way that a learner could write it, such as `in` and `index`, and must test the last case of a range. Say in the task what the input can be. Do not use a big number for "not known": test if the name is there.
- `dsa/extra/` is Extra Tickets, the optional practice page: warm-ups for all eight episodes (`DRILL` in `extra.js`, 24 kinds of question with new numbers each time), a mixed bag (`JOB`, 12 jobs, each with a choice of power, a wrong plan and a surprise), one real job, and contest problems on CSES. No scores, no timers, nothing locked. Each episode ends with one quiet link to it. In `JOB`, keep the right answers from being the longest. The contest problems are described in our own words: check them on CSES before changing them.
- Season 2, "Now Serving", teaches eight new powers, each grown from one of Season 1: `dsa/rain/` (prefix sums) is the first. The other folders follow the same shape, and `serving.css` holds the styles that they share. Pictures are `dsa/img/s2-<number>-<name>.jpg`, and progress is saved under `wrongdsa-s2-<number>`. In every episode the first game needs no code, the job changes halfway, and the name of the idea comes only after the games. The Python locks get harder: read and fill gaps in Episodes 1 to 3, repair a program in 4 to 6, and put lines in order in 7 and 8.
- Season 3, "Please Wait", has seven episodes and a letter that is torn into seven pieces. `dsa/parade/` (linked lists), `dsa/stage/` (trees and traversals), `dsa/library/` (binary search trees), `dsa/canteen/` (quicksort, merge sort and chance), `dsa/hawker/` (hard problems and good-enough answers), `dsa/uncle/` (games won by working backwards) and `dsa/schools/` (stable matching) are all live. Pictures are `dsa/img/s3-<number>-<name>.jpg`, and progress is kept under `wrongdsa-s3-<number>`. A page that uses the Python editor must be in `PYDSA` in `tools/pages.py`, load `editor.css`, `js/python.js` and `editor.js`, and give an empty list for that lock in `KIT.lockHints`, because the editor has its own hints. Facts about the first Chingay parade come from [NLB Infopedia](https://eresources.nlb.gov.sg/infopedia/articles/SIP_44_2004-12-27.html), the [Chingay timeline](https://www.chingay.gov.sg/about-us/the-chingay-timeline) and the [National Archives](https://corporate.nas.gov.sg/media/collections-and-research/first-chingay-street-parade). Facts about street opera come from [NLB Infopedia](https://eresources.nlb.gov.sg/infopedia/articles/SIP_1218_2011-06-28.html), [Esplanade](https://www.esplanade.com/offstage/arts/setting-the-stage-makeshift-charm-meets-technical-theatre) and [Roots](https://www.roots.gov.sg/ich-landing/ich/getai). Facts about the old National Library come from [BiblioAsia](https://biblioasia.nlb.gov.sg/vol-21/issue-2/jul-sep-2025/national-library-stamford-road-photos/) and NLB Infopedia. Facts about country erasers come from [SG101](https://www.sg101.gov.sg/resources/connexionsg/countryerasers/), [Little Day Out](https://www.littledayout.com/how-to-play-flag-erasers-battle-your-way-to-the-top/) and [Roots](https://www.roots.gov.sg/stories-landing/stories/old-school-daze). Facts about hawker centres come from [Roots](https://www.roots.gov.sg/stories-landing/stories/Serving-Up-a-Legacy) and [NLB](https://curiocity.nlb.gov.sg/digital-stories/our-hawkers-through-time/hawkers-after-independence/), and the tour of UK pubs from the [University of Waterloo](https://www.math.uwaterloo.ca/tsp/uk/). Facts about void decks come from [NLB Infopedia](https://eresources.nlb.gov.sg/infopedia/articles/SIP_2015-01-27_191959.html), and about the Nimrod computer from [History of Information](https://www.historyofinformation.com/detail.php?entryid=4471). `dsa/schools/` uses invented schools and must not say how places are given out in Singapore. Its facts about matching come from the [Nobel Prize](https://nobelprize.org/prizes/economic-sciences/2012/popular-information) and about Direct School Admission from [NLB Infopedia](https://eresources.nlb.gov.sg/infopedia/articles/SIP_2018-12-19_094426.html).
- To add an episode, copy the folder of the last one, give it its own storage key, and add the page to `SHARE` and `DSA` in `tools/pages.py`. Add a share picture, `img/share-dsa-<folder>.jpg` (1200 by 630), a small picture for the list on the overview, and a link from the end of the episode before it.
- A number of tickets is a claim. Check with a search of every possible move that the fewest moves is what the page says, and that the tickets given are enough.

- Speech bubbles sit inside the pictures. In `index.html`, `--x`, `--y` and `--w` place a bubble, and `--t` slides its tail towards the speaker, all in per cent. Keep the top 40% of a new picture calm, and keep bubbles short, because they must also fit a phone.
- `ERAS` in Episode 1's `episode.js` gives the background for each group of years. The stool stands in exactly the same place in all of them, because the cat and the packet are cut-out pictures placed on it (`.scene .on` in `episode.css`).
- Every line in `years.js` must be true. Look it up before you add or change one, and update 2026 and 2027 as the years pass.
- Show a right or wrong answer with `tell(box, text, 'yes' or 'no', title)` from `kit.js`: a green block with a tick or a red block with a cross, always with a word. Leave out the kind for a clue or a step, which is neither right nor wrong.
- The front page and link previews say only "DSA". What it stands for is a surprise that Episode 1 gives away, so do not explain it anywhere before that.
- Only Episode 1's opening says "Wrong DSA". Every later episode opens with its own title about its topic (`<header class="cover own">`).
- Tease queues, forms and portfolios, never the students who enter a school by Direct School Admission.

## Raise the version

After any change to CSS or JavaScript, run `python3 tools/pages.py <number>` with the next number. It raises `?v=` on every page, so that browsers fetch the new files. Edit the G1, G2 and H2 `index.html` files in that script, because it writes them again each time.

## Keep it fast

Many students open the site on a phone or on shared school Wi-Fi.

- Give every `<script src>` the word `defer`. A browser does not read ahead on a page that has its security policy in a `<meta>` tag. Without `defer`, it fetched the 39 scripts of G0 one after another.
- Save new pictures as JPEG at quality 80 with mozjpeg, no wider than they are shown (1280 for a wide one, 980 for a comic panel). For example: `sharp(file).jpeg({ mozjpeg: true, quality: 80 })`. Most should be under 300 KB.
- Give the first picture of a page `fetchpriority="high"`, and every later one `loading="lazy"`. Always write its width and height, so that nothing jumps.

## Privacy

Progress and reflections stay in the learner's own browser. The site has no accounts. Fonts and Python are served from this site. Two other services receive ordinary web requests: the jsDelivr CDN, when a lab uses NumPy, scikit-learn or SQLite, and Cloudflare, which carries the traffic of computing.sg and adds its own visitor count (Cloudflare Web Analytics) to every page.

## Levels

Every level has its own folder, and shares the code in `js/`, `css/` and `img/`. Progress is stored separately for each level, in the learner's own browser. G3 uses the storage key `howah1`, from when it was the only course: keep it, or learners lose their work. To add a level, copy the `g2` folder, change `level.js` and `topics.js`, add the level to `tools/pages.py`, and add a card to the front page. Pictures for a level are named `img/c-<level>-<topic id>.jpg`, with a small `-s.jpg` copy.

## The story in G0

"Players Online: 2" is the Story edition of G0: 16 episodes in four acts, set in Neon Kampong, an invented online game. The 56 lessons are the Classic edition.

- `g0/story.js` holds `SAGA` and episodes 1 to 8. `g0/story2.js` adds episodes 9 to 16. `js/g0-story.js` holds the activities made for them. `js/g0.js` switches between the editions.
- Each episode names two of the eight threads in `threads`, so each act meets all eight, and the Classic lessons with the same ideas in `lessons`. The switch and the end of the episode use that list.
- A scene can have an `idea`, a title and paragraphs. It stays hidden until the scene is done, so learners meet the idea before its name.
- `likes` in `SAGA` lists the ways in by interest on the first page. A `lab` can have `show(stage, text)`, which draws what the learner's program printed; set that text only through `h()`.
- Invent every game, band and brand. Real ones belong to other people, and they date quickly.
- Pictures are `img/s-g0-<episode id>.jpg`, with a small `-s.jpg` copy for the map.
- `lampu` is shown as a plan in everyday words in episode 16 (`words` in `USE.readcode`). If you change it, check the line numbers in the questions.

## The Brain Log in G0

One page, `#book`, collects what a student writes in Classic and in both stories. Its name is `BOOK` in `g0/level.js`: in a sentence, write `' + BOOK + '`. The old address `#logbook` leads to the same page. Answers are in `store.s.notes`, so never rename the ids of lessons, episodes or `page` keys.

## The G0 glossary

`#words` is the glossary, and `#words/bit` opens one word. `g0/words.js` holds the words and `js/g0-words.js` the page.

- Each word has a meaning, an example and three or four cases to judge. A case needs a reason, right or wrong. Mix the number of right cases, so that learners cannot guess from the pattern.
- `toy` names a small thing to play with. Lessons and episodes in `at` list the word at their end.
- A meaning can be simpler than at G1 to H2, but it must stay true there. If a word has two meanings, `also` gives the second one. Look at `terms` in the topics of the other levels before you add or change a word. In `terms`, a third part is a note that says why another level explains the word in a different way.

## Explore in G0

`#more` lists five pages that belong to both editions: `EXPLORE` in `js/g0-extra.js`. Each part shows a piece of the real thing: this week's question, the learner's own studio work (or a sample), one mission, and some words. The weekly news item appears there by itself.

- **What's new?** (`#new`): `g0/new.js`, one item each Friday, the newest first. Keep the older items. Open every source first, and say when it was checked. Choose news that a 13-year-old can connect with, explain it in plain words, link two or three glossary words, and give three choices with no single right answer. Do not use sad or frightening news, or advertise a product.
- **Look at this again** (`#again`): a wrong answer to a question saves its idea in `store.s.again`. It comes back after 1, 3 and 7 days, each time with another question. Lessons use their two `recall` questions, and words use their cases and meanings.
- **Free-play studio** (`#studio`): `js/g0-studio.js`. A work is a short text, so a link can hold it. The link never holds words that a learner typed. The light show changes at most 3 times a second, because fast flashing can make people ill.
- **Missions at home** (`#missions`): `g0/missions.js`. Each names the units and episodes that show it at their end. A mission must not need a phone, an account or money, and must not repeat one from How Ah?.
- **Glossary** (`#words`): see above.

The Brain Log can save the work to a file and open it again (`saveWork` and `readWork`). If you add something to `store.s`, add its name to `SAVED`.

## Python in G0

Learners are 13 to 14, and many have never typed a program. They must never have to guess what a line does.

- Every task has `lines`: one plain sentence for each line of the starter that is not blank. The page shows them above the task. Any level may use this field.
- A starter has at most 14 lines, and one or two gaps. Most have 3 to 8 lines.
- Classic brings ideas in this order: `print`, variables, `input`, `if` and `else`, `elif`, a function with one parameter, `while` to ask again, `.lower()`, `for` over text and lists, and then start at 0, loop, add. Only the shift code uses `index`, a place in brackets and `%`.
- Story episodes can be opened in any order, so their tasks assume no Python at all.
- Not in G0: `return`, functions that call functions, lists inside lists, unpacking, `append`, `range(len(...))`, `//` and tuples. They belong to Python from zero and to G3.
- Check with `node tools/g0code.js`.

## The second story in G0

G0 has two stories that teach the same ideas in different worlds, so that learners can choose. The second is "Anything But the Stage", behind the curtain of a school show. `#stories` is the page where they choose, `#story` opens the first and `#stage` the second.

- `g0/stage.js` holds `STAGE`, in the same form as `SAGA`, and Act 1. Acts 2 to 4 are in `g0/stage2.js`, `g0/stage3.js` and `g0/stage4.js`. `js/g0-stage.js` to `js/g0-stage4.js` hold their activities. `js/g0.js` points `SAGA` at the story that is open, and remembers it.
- Episode ids must be unique across both stories, because progress is saved by id. Pictures are `img/s-g0-<episode id>.jpg` for both.
- Episodes that are in `plan` but not yet in `episodes` show as "Being written".

## The stories in G1, G2 and H2

Each level subsite has its own story beside its Classic edition: "One Rubber Band" (G1), "Who Else Is Awake?" (G2) and "It Did Not Ring" (H2). All 55 episodes are written.

- `g1/story.js`, `g2/story.js`, `h2/story.js` hold one object, `SAGA`: the plan of all episodes, and the episodes that are written.
- `js/saga.js` turns it into pages, and holds the interactives made for the stories. `css/saga.css` gives each story its own colours.

To add an episode, add an object to `episodes` with the topic id of its Classic topic. Give it a `brief` of four plain sentences: where we are, who is there, what the problem is, and what the learner will do. Learners at G1, G2 and G3 are in upper secondary, so choose people and places that suit them. Explain every detail that the story uses, and never leave a reader to guess who or what is meant. The plan, the book and the Story | Classic switch pick it up. Give each episode a real Singapore place or practice that shapes the task, check its facts, and never reuse a case from another edition or level.

Two interactives in `js/saga.js` suit most episodes. `kit` lets learners choose a set of parts or rules, then shows what each choice causes. `shift` gives live decisions one after another, each with a consequence. Give a `kit` exactly one working combination where you can, and make sure that the default choice fails.

`kit` can also have a `budget`, in dollars or in any `unit`, such as seconds. `bands` shows a satellite picture in false colour: the learner chooses which measurement is shown as red, green and blue. `mural` turns a drawing into squares: the learner chooses how many squares and how many colours.

## Licence

CC BY-NC-SA 4.0, except Pyodide, the fonts and other people's material, which keep their own licences. See `LICENSE`. `tools/pages.py` writes the licence line at the bottom of G1, G2, H2 and the comic. The other pages have their own copy of it.
