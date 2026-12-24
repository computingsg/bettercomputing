// Checks the entries of the professional development page, then keeps a dated copy of it as a plain page, pd/<month>.html.
// Run from anywhere, after you edit js/pd-list.js and js/pd-news.js:  node tools/pd-archive.js
// It writes only the newest edition. Copies of earlier months are never touched. Use --check to check without writing.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const box = {};
vm.runInNewContext(read('js/pd-list.js') + read('js/pd-news.js') + read('js/students-ways.js') + ';Object.assign(out, { PD, ORDERS, SEEN, TOPICS, PD_NEWS, STOPS, STEPS, PEOPLE });', { out: box });
const { PD, ORDERS, SEEN, TOPICS, PD_NEWS, STOPS, STEPS, PEOPLE } = box;
const now = PD_NEWS[0];

const faults = [];
const need = (ok, what) => { if (!ok) faults.push(what); };
const isDay = (d) => /^\d{4}-\d\d-\d\d$/.test(d) && new Date(d + 'T00:00:00Z').toISOString().slice(0, 10) === d;
const ids = new Set(PD.map((x) => x.id));
need(ids.size === PD.length, 'Two entries have the same id');
for (const x of PD) {
  need(x.n && x.by && x.t, `${x.id}: needs n, by and t`);
  need(/^https:\/\/[^\s"<>]+$/.test(x.u), `${x.id}: the link must start with https://`);
  need(['course', 'resource', 'people', 'student', 'event'].includes(x.k), `${x.id}: unknown k`);
  need(['sg', 'world'].includes(x.w), `${x.id}: unknown w`);
  need(['', 'online', 'person', 'both'].includes(x.how), `${x.id}: unknown how`);
  need(['free', 'paid', 'part', 'ask'].includes(x.cost), `${x.id}: unknown cost`);
  need(x.tp.length && x.tp.every((t) => TOPICS[t]), `${x.id}: unknown topic`);
  need(x.lv.length && x.lv.every((l) => ['sec1', 'sec3', 'jc'].includes(l)), `${x.id}: unknown level`);
  need(!x.unseen || ['list', 'blocked'].includes(x.unseen), `${x.id}: unknown unseen`);
  if (x.start) need((isDay(x.start) || /^\d{4}-\d\d$/.test(x.start)) && isDay(x.end || '') && x.start <= x.end, `${x.id}: check start and end`);
  if (x.s) {
    need(['enter', 'join', 'learn'].includes(x.s.g), `${x.id}: unknown s.g`);
    need(['self', 'teacher', 'either', 'ask'].includes(x.s.who), `${x.id}: unknown s.who`);
    need([0, 1, 2].includes(x.s.need), `${x.id}: s.need must be 0, 1 or 2`);
    need((x.s.m || []).every((m) => m >= 1 && m <= 12), `${x.id}: s.m must be months from 1 to 12`);
    need((x.s.lv || x.lv).every((l) => ['sec1', 'sec3', 'jc'].includes(l)), `${x.id}: unknown s.lv`);
  }
  if (x.by_) need(isDay(x.by_[1]), `${x.id}: check the date in by_`);
  need(!/\u2014/.test(JSON.stringify(x)), `${x.id}: has an em-dash`);
}
for (const [t, , steps] of ORDERS) for (const [id] of steps) need(ids.has(id), `"${t}" points to ${id}, which is not in the list`);
for (const id of [...STOPS.map((m) => m[2]), ...STEPS.flatMap((m) => m.ids), ...PEOPLE.flatMap((p) => p.stops.map((m) => m[0]))]) if (typeof id === 'string' && id) need(PD.some((x) => x.id === id && x.s), `js/students-ways.js names ${id}, which is not on the page for students`);
for (const e of PD_NEWS) need(/^\d{4}-\d\d$/.test(e.month) && isDay(e.on), `Edition ${e.month}: check month and on`);
PD_NEWS.forEach((e, i) => i && need(e.month < PD_NEWS[i - 1].month, 'Editions must be in order, newest first, one for each month'));
for (const id of [...now.added, ...now.changed.map((c) => c[0])]) need(ids.has(id), `The newest edition names ${id}, which is not in the list`);
need(isDay(SEEN), 'SEEN is not a date');
for (const e of PD_NEWS.slice(1)) need(fs.existsSync(path.join(ROOT, 'pd', e.month + '.html')), `The copy for ${e.month} is missing`);
if (faults.length) { console.error('The professional development page needs fixing:\n' + faults.join('\n')); process.exit(1); }
if (process.argv.includes('--check')) { console.log(`Checked ${PD.length} entries.`); process.exit(0); }

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const name = (m) => `${MONTHS[+m.slice(5, 7) - 1]} ${m.slice(0, 4)}`;
const day = (d) => (d.length < 10 ? name(d) : `${+d.slice(8)} ${name(d)}`);
const COST = { free: 'Free', part: 'Some of it is free', paid: 'Paid' };
const HOW = { online: 'Online', person: 'In person', both: 'Online and in person' };
const link = (x) => `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a>`;
const byId = (id) => PD.find((x) => x.id === id);
const mark = (x) => (now.added.includes(x.id) ? '<span class="pd-new">New</span> ' : now.changed.some((c) => c[0] === x.id) ? '<span class="pd-new was">Changed</span> ' : '');
const row = (x) => `<li>${mark(x)}<h3>${link(x)}</h3><p class="pd-by">${[x.by, x.place, HOW[x.how], COST[x.cost]].filter(Boolean).map(esc).join(' · ')}</p><p>${esc(x.t)}${x.note ? ' ' + esc(x.note) : ''}${x.unseen ? ' We had not opened its own page when we made this copy.' : ''}</p>${x.start ? `<p><b>${x.start === x.end || x.start.length < 10 ? day(x.start) : `${day(x.start)} to ${day(x.end)}`}</b>${x.by_ ? `. ${esc(x.by_[0])} ${day(x.by_[1])}` : ''}</p>` : ''}</li>`;
const live = PD.filter((x) => x.k !== 'event' || !x.end || x.end >= now.on);
const dated = live.filter((x) => x.start && x.end >= now.on).sort((a, b) => (a.start < b.start ? -1 : 1));
const rest = live.filter((x) => !dated.includes(x));
const group = (title, l) => (l.length ? `<section class="band"><div class="wrap"><h2>${title}</h2><ul class="pd-old-list">\n${l.map(row).join('\n')}\n</ul></div></section>` : '');
const news = now.added.length || now.changed.length || now.gone.length
  ? `<section class="band pd-soft"><div class="wrap"><h2>What was new</h2><ul class="pd-was">${now.added.map((id) => `<li><span class="pd-new">New</span> ${link(byId(id))}</li>`).join('')}${now.changed.map(([id, t]) => `<li><span class="pd-new was">Changed</span> ${link(byId(id))}. ${esc(t)}</li>`).join('')}${now.gone.map(([n, t]) => `<li><span class="pd-new gone">Removed</span> ${esc(n)}. ${esc(t)}</li>`).join('')}</ul></div></section>` : '';
const version = read('pd.html').match(/\?v=(\d+)/)[1];
const html = `<!DOCTYPE html>
<html lang="en-SG" data-edition="classic">
<head>
<meta charset="utf-8">
<!-- guard --><!-- /guard -->
<title>${name(now.month)}: professional development for Computing teachers | Better Computing</title>
<meta name="description" content="A copy of the professional development page for Computing teachers, as it was for ${name(now.month)}.">
<meta name="robots" content="noindex">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#17325c">
<link rel="icon" type="image/svg+xml" sizes="any" href="../img/icon/home.svg">
<link rel="stylesheet" href="../css/style.css?v=${version}">
<link rel="stylesheet" href="../css/classic.css?v=${version}">
<link rel="stylesheet" href="../css/pd.css?v=${version}">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="../"><img src="../img/otah.webp" alt="" width="30" height="50"><b>Better Computing</b></a>
  <nav aria-label="Main"><a href="../pd.html">Newest edition</a></nav>
</header>
<main id="main" tabindex="-1">
<section class="pd-then"><div class="wrap"><h1>${name(now.month)}</h1><p>This is a copy of the professional development page for Computing teachers, kept on ${day(now.on)}. Prices, dates and links may have changed since then.</p><p class="row"><a class="go" href="../pd.html">Go to the newest edition</a></p></div></section>
${news}
${group('With a date', dated)}
${[['Courses', 'course'], ['Resources', 'resource'], ['Communities', 'people'], ['For students', 'student'], ['Events without a new date', 'event']].map(([t, k]) => group(t, rest.filter((x) => x.k === k).sort((a, b) => (a.w === b.w ? 0 : a.w === 'sg' ? -1 : 1)))).filter(Boolean).join('\n')}
</main>
<footer><div><b>Better Computing</b><p>Computing courses for students in Singapore, and support for the people who teach them.</p><p class="made">Made with <span role="img" aria-label="love">❤️</span> by humans steering AI. Spot a hallucination? <span aria-hidden="true">✉️</span> <a href="mailto:hello@computing.sg">hello@computing.sg</a></p></div><a class="by" href="https://computing.sg/"><img src="../img/computingsg.svg" alt="ComputingSG" width="198" height="28"></a></footer>
</body>
</html>
`;
fs.mkdirSync(path.join(ROOT, 'pd'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'pd', now.month + '.html'), html);
console.log(`Wrote pd/${now.month}.html with ${live.length} entries. Now run python3 tools/pages.py with the next version number.`);
