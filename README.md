# How Ah? and Better Computing

One computing course for Singapore secondary school learners, in two editions. A **Story | Classic** switch at the top of every page moves between them, landing on the matching idea in the other edition.

- **Story: "How Ah?"** A journey through ten everyday places. "How ah?" is Singlish for "how does it work?"
- **Classic: "Better G3 Computing"** Sixteen G3 topics in syllabus order, plus a guided project and practice papers. Each topic has notes, worked examples, working models, practice questions and structured questions with mark schemes.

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

Then open http://localhost:8000. Python labs download [Pyodide](https://pyodide.org) from a CDN the first time, so they need an internet connection.

## Where things are

| Path | What it holds |
| --- | --- |
| `content/stations.js` | The ten stops: all text, labs, questions and links |
| `content/guide.js` | The Tomorrow line, pathway, values, syllabus map and gaps |
| `content/topics.js` | The Classic topics and project: cases, notes, questions and key terms |
| `content/paper.js`, `content/practical.js` | The written and practical practice papers |
| `js/classic.js` | Classic pages, working models, practice generators and the edition switch |
| `<level>/paper.js`, `js/exam.js` | A level's own practice papers (G1, G2 and H2), and the page that runs and marks its practical |
| `js/classic-more.js` | Lookups, Goal Seek, charts, the project and the practice papers |
| `g1/`, `g2/`, `h2/` | The G1, G2 and H2 (A-Level) courses: `topics.js` holds the content, `level.js` the settings and Teachers page text |
| `g0/`, `js/g0.js`, `css/g0.css` | The G0 course (Secondary 1 and 2): `units.js` and `turn2.js` hold the lessons and the eight threads, `deep.js` holds the opening scene, prediction, explanation and recall questions of each lesson (put the right answer first in a recall question), `js/g0-more.js` holds the interactives for Turn 2, `level.js` the review date, the watch list and the change log |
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
| `js/app.js` | Pages, map and navigation |
| `img/` | Illustrations made for this site in Canva, Google Flow and ChatGPT |

## Keep G0 up to date

G0 follows a spiral of eight threads over four turns. Turns 1 and 2 (Secondary 1) are built, and so are Turn 3 (`g0/turn3.js`, `g0/turn3b.js`, `g0/turn3c.js`) and Turn 4 (`g0/turn4.js`, `g0/turn4b.js`, with `js/g0-judge.js`). Turn 3 has its interactives in `js/g0-build.js`. A Python lab with `ask: 1` may use `input()`, and its check can call `play("yes", "no")` to run the program with those answers. `steps: [..]` lists small steps under the task, and `____` in a starter is a gap that the page asks for before it runs anything. In Secondary 2, give the later task of a lesson steps, gaps or both, and keep anything harder optional. With `peek: 1`, the check also runs after three answers, when a loop will not stop asking (only for checks that use `play` alone). A check may name a cause only if it has tested for that cause; otherwise it says what the program did. A unit with `nopic` has no picture yet. The Teachers page shows when the course was last reviewed, what is being watched, and what changed.

1. When something changes in the world, change the lesson in `g0/units.js`, and add a line at the top of `changes` in `g0/level.js` that says what changed and why.
2. Update `reviewed` and `next` in `g0/level.js`.
3. Lessons with `live` are refreshed every term. Check the examples, then set `live` to the new month.
4. To write a planned unit, add it to `G0` and remove it from `AHEAD`.

Multiple-choice options, at every level, must not give the answer away:

- Each wrong option is a mistake that a learner could really make, and its reply answers that mistake. Leave out anything that common sense rules out.
- A topic quiz question in `topics.js` is `[question, [right, wrong, wrong, wrong], why, [reply, reply, reply]]`, with one reply for each wrong option, in the same order.
- The right option is the longest about as often as chance. `node tools/mcq.js` counts this, and `node tools/mcq.js g0 list` lists the questions to look at.
- Vary the place of the right option wherever options are shown in written order. Quick checks, papers, `shift` choices and the How Ah? predictions are shuffled by the page. In `kit`, every second row is shown in reverse, and each row starts on the choice shown first, so make sure that this starting set fails. Don't keep "because" for right options, or "always" and "never" for wrong ones.

## Add a stop

1. Add an object to `STATIONS` in `content/stations.js`, copying the shape of an existing stop.
2. Add `img/<id>.jpg` (1280 by 853) and `img/<id>-s.jpg` (480 by 320).
3. Pick a model that exists, or write a new one in `js/sims-b.js`.
4. Set `at`, its position on the map, and extend the matching line in `js/app.js` if needed.
5. Raise the `?v=` number in `index.html` so browsers fetch the new files.

## Add a Classic topic

1. Add an object to `TOPICS` and a case to `CASES` in `content/topics.js`, copying the shape of an existing topic.
2. Set `story` to the id of the matching Story stop, so the switch knows where to go.
3. Add `img/c-<id>.jpg` (1280 by 853) and `img/c-<id>-s.jpg` (480 by 320), then add the id to `PICS`. Until the id is in `PICS`, the topic shows a plain numbered tile.
4. Raise the `?v=` number in `index.html`.

## Privacy

Progress and reflections stay in the learner's own browser. The site has no accounts and no tracking. Fonts load from Google Fonts and Python from the jsDelivr CDN, so those two services receive ordinary web requests.

## Levels

The site root is the G3 course. Every other level has its own folder with `index.html`, `level.js` and `topics.js`, and shares the code in `js/` and `css/`. Progress is stored separately for each level, in the learner's own browser. To add a level, copy the `g2` folder, change those two scripts, and add a link to the `<nav class="levels">` bar in every `index.html`. Pictures for a level are named `img/c-<level>-<topic id>.jpg`, with a small `-s.jpg` copy.

## The stories in G1, G2 and H2

Each level subsite has its own story beside its Classic edition: "One Rubber Band" (G1), "Who Else Is Awake?" (G2) and "It Did Not Ring" (H2). All 55 episodes are written.

- `g1/story.js`, `g2/story.js`, `h2/story.js` hold one object, `SAGA`: the plan of all episodes, and the episodes that are written.
- `js/saga.js` turns it into pages, and holds the interactives made for the stories. `css/saga.css` gives each story its own colours.

To add an episode, add an object to `episodes` with the topic id of its Classic topic. Give it a `brief` of four plain sentences: where we are, who is there, what the problem is, and what the learner will do. Learners at G1, G2 and G3 are in upper secondary, so choose people and places that suit them. Explain every detail that the story uses, and never leave a reader to guess who or what is meant. The plan, the book and the Story | Classic switch pick it up. Give each episode a real Singapore place or practice that shapes the task, check its facts, and never reuse a case from another edition or level.

Two interactives in `js/saga.js` suit most episodes. `kit` lets learners choose a set of parts or rules, then shows what each choice causes. `shift` gives live decisions one after another, each with a consequence. Give a `kit` exactly one working combination where you can, and make sure that the default choice fails.

`kit` can also have a `budget`, in dollars or in any `unit`, such as seconds. `bands` shows a satellite picture in false colour: the learner chooses which measurement is shown as red, green and blue. `mural` turns a drawing into squares: the learner chooses how many squares and how many colours.

