// Pages for the level subsites (G1, G2 and H2). Each has its own topics.js and uses the Classic pages.
const main = document.getElementById('main');
const band = (cls, ...kids) => h('section', { class: 'band ' + cls }, h('div', { class: 'wrap' }, ...kids));
if (typeof PRACTICAL === 'undefined') delete classicPages.practical;
classicPages.syllabus = () => [
  band('guide', h('h1', {}, `Teaching ${LEVEL.name} Computing`), ...LEVEL.teach.map((t) => para(t)), h('p', {}, h('a', { href: `../tasks/#${LEVEL.id}-guide` }, 'An independent task for this level, with files and a marking guide')), h('p', {}, h('a', { href: '../pd.html' }, 'Courses, events and resources for Computing teachers')),
    h('div', { class: 'cols' }, ...LEVEL.notes.map(([a, l]) => h('div', {}, h('h3', {}, a), h('ul', {}, ...l.map((x) => h('li', { html: rich(x) }))))))),
  ...(LEVEL.runs ? [band('guide', h('h2', {}, LEVEL.runs.title), para(LEVEL.runs.text), block({ table: LEVEL.runs.rows }), para(LEVEL.runs.after))] : []),
  band('guide', h('h2', {}, 'Syllabus match'), para(LEVEL.match), h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...['Topic', LEVEL.name + ' Computing', 'The case'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...TOPICS.map((t, i) => h('tr', {}, h('td', { 'data-l': 'Topic' }, h('a', { href: '#topic-' + t.id }, `${i + 1}. ${t.title}`)), h('td', { 'data-l': LEVEL.name + ' Computing' }, t.ref), h('td', { 'data-l': 'The case' }, CASES[t.id].t))))),
    h('h2', { class: 'gap' }, 'Not covered yet'), h('ul', { class: 'pts-list' }, ...LEVEL.gaps.map((g) => h('li', { html: rich(g) })))),
];
const NAVS = {
  classic: [['topics', 'Topics'], ['paper', 'Papers'], ['glossary', 'Glossary'], ['progress', 'Progress'], ['syllabus', 'Teachers']],
  story: [['story', 'The story'], ['book', SAGA.book.title.replace('My ', '').replace(/^./, (c) => c.toUpperCase())], ['syllabus', 'Teachers']],
};
document.documentElement.dataset.level = LEVEL.id;
function dress(ed) {
  document.documentElement.dataset.edition = ed;
  document.querySelector('.brand b').textContent = ed === 'story' ? SAGA.title : LEVEL.title;
  document.querySelector('.brand').setAttribute('href', ed === 'story' ? '#story' : '#topics');
  for (const at of ['.top nav', '#foot-links']) document.querySelector(at).replaceChildren(...NAVS[ed].map(([a, b]) => h('a', { href: '#' + a }, b)));
  document.querySelectorAll('.edition button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ed === ed));
}
// A switch lands on the same topic in the other edition, where that episode is written.
document.querySelectorAll('.edition button').forEach((b) => b.addEventListener('click', () => {
  const now = document.documentElement.dataset.edition;
  if (b.dataset.ed === now) return;
  const id = (location.hash.slice(1) || 'topics').replace(/^(topic|ep)-/, '').replace(/\/\d+$/, '');
  location.hash = b.dataset.ed === 'story' ? (epById(id) ? 'ep-' + id : 'story') : topicById(id) ? 'topic-' + id : 'topics';
}));
function route() {
  const [id, scene] = (location.hash.slice(1) || 'topics').split('/');
  const e = id.startsWith('ep-') ? epById(id.slice(3)) : null;
  const t = id.startsWith('topic-') ? topicById(id.slice(6)) : null;
  const tale = e || id.startsWith('ep-') || sagaPages[id];
  const page = classicPages[id] ? id : 'topics';
  if (id !== 'syllabus' || !document.documentElement.dataset.edition) dress(tale ? 'story' : 'classic');
  main.replaceChildren(...(e ? episodePage(e) : tale ? (sagaPages[id] || sagaPages.story)() : t ? topicPage(t) : classicPages[page]()));
  document.title = tale ? (e ? e.title + ' | ' : '') + SAGA.title : (t ? t.title + ' | ' : page !== 'topics' ? page[0].toUpperCase() + page.slice(1) + ' | ' : '') + LEVEL.title;
  document.querySelectorAll('.top nav a').forEach((a) => (a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (e && scene) toScene(scene - 1);
  else if (route.ran) main.focus({ preventScroll: true });
  route.ran = true;
}
addEventListener('hashchange', route);
route();
