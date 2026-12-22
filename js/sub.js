// Pages for the level subsites (G1, G2 and H2). Each has its own topics.js and uses the Classic pages.
const main = document.getElementById('main');
const band = (cls, ...kids) => h('section', { class: 'band ' + cls }, h('div', { class: 'wrap' }, ...kids));
delete classicPages.practical;
classicPages.syllabus = () => [
  band('guide', h('h1', {}, `Teaching ${LEVEL.name} Computing`), ...LEVEL.teach.map((t) => para(t)),
    h('div', { class: 'cols' }, ...LEVEL.notes.map(([a, l]) => h('div', {}, h('h3', {}, a), h('ul', {}, ...l.map((x) => h('li', { html: rich(x) }))))))),
  band('guide', h('h2', {}, 'Syllabus match'), para(LEVEL.match), h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...['Topic', LEVEL.name + ' Computing', 'The case'].map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...TOPICS.map((t, i) => h('tr', {}, h('td', { 'data-l': 'Topic' }, h('a', { href: '#topic-' + t.id }, `${i + 1}. ${t.title}`)), h('td', { 'data-l': LEVEL.name + ' Computing' }, t.ref), h('td', { 'data-l': 'The case' }, CASES[t.id].t))))),
    h('h2', { class: 'gap' }, 'Not covered yet'), h('ul', { class: 'pts-list' }, ...LEVEL.gaps.map((g) => h('li', { html: rich(g) })))),
];
const NAV = [['topics', 'Topics'], ['paper', 'Papers'], ['glossary', 'Glossary'], ['progress', 'Progress'], ['syllabus', 'Teachers']];
document.documentElement.dataset.edition = 'classic';
for (const at of ['.top nav', '#foot-links']) document.querySelector(at).replaceChildren(...NAV.map(([a, b]) => h('a', { href: '#' + a }, b)));
function route() {
  const id = location.hash.slice(1) || 'topics';
  const t = topicById(id.slice(6));
  const page = classicPages[id] ? id : 'topics';
  main.replaceChildren(...(t ? topicPage(t) : classicPages[page]()));
  document.title = (t ? t.title + ' | ' : page !== 'topics' ? page[0].toUpperCase() + page.slice(1) + ' | ' : '') + LEVEL.title;
  document.querySelectorAll('.top nav a').forEach((a) => (a.getAttribute('href') === '#' + id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (route.ran) main.focus({ preventScroll: true });
  route.ran = true;
}
addEventListener('hashchange', route);
route();
