// The Explore pages of G0: missions at home, and ideas to look at again. The glossary is in js/g0-words.js.

/* ---------- Missions at home ---------- */
const missionKey = (m) => 'mission-' + m.id;
const missionText = (m) => (store.s.notes[missionKey(m)] || '').trim();
function missionCard(m, open) {
  const key = missionKey(m);
  const mark = h('span', { class: 'small' });
  const seen = () => { mark.textContent = missionText(m) ? ' Done' : ''; };
  seen();
  return h('details', { class: 'mission', id: 'm-' + m.id, open }, h('summary', {}, m.t, mark),
    para(`**With:** ${m.who}. **Time:** about ${m.mins} minutes.`), h('ol', { class: 'pts-list' }, ...m.do.map((t) => h('li', {}, t))),
    h('label', { class: 'saybox', for: 'n-' + key }, h('b', {}, m.ask), h('textarea', { id: 'n-' + key, rows: 3, maxlength: 1000, oninput: (e) => { store.s.notes[key] = e.target.value; store.save(); seen(); } }, store.s.notes[key] || '')),
    para(`Saved in your ${BOOK}. Write what you found, and leave out names and private things.`, 'small'));
}
function missionsPage() {
  const n = MISSIONS.filter(missionText).length;
  const list = h('div', { class: 'missions' }, ...MISSIONS.map((m) => missionCard(m)));
  const any = () => {
    const left = MISSIONS.filter((m) => !missionText(m));
    const el = list.querySelector('#m-' + pick(left.length ? left : MISSIONS).id);
    el.open = true;
    el.scrollIntoView({ block: 'center' });
    el.querySelector('summary').focus({ preventScroll: true });
  };
  return [band('', h('h1', {}, 'Missions at home'), para('Try a computing idea away from the screen, with people you know. Most missions take 10 to 20 minutes.', 'lead'), para('Ask before you use something that is not yours. Anybody may say no.'),
    n ? para(`You have written about ${n} of ${MISSIONS.length} missions.`) : null, h('p', { class: 'row' }, btn('Choose one for me', any, 'go')), list)];
}
const missionsAt = (id) => MISSIONS.filter((m) => m.at.includes(id));
const missionStrip = (id) => { const M = missionsAt(id); return M.length ? h('section', { class: 'wstrip', 'aria-label': 'Try this at home' }, h('h3', {}, 'Try this at home'), ...M.map((m) => missionCard(m))) : null; };
function ownMissions() {
  const M = MISSIONS.filter(missionText);
  return band('ownbook', h('h2', {}, 'My missions at home'), M.length ? h('dl', { class: 'saidlist' }, ...M.flatMap((m) => [h('dt', {}, m.t, h('small', {}, m.ask)), h('dd', {}, missionText(m))])) : h('p', {}, 'Nothing here yet. Choose one from ', h('a', { href: '#missions' }, 'Missions at home'), '.'));
}

/* ---------- Look at this again: a missed idea comes back after 1 day, then 3, then 7, each time with another question ----------
   store.s.again: { 'w:bit' or 'l:beat-2': { due: time, step: right answers in a row, k: which question comes next } } */
const DAY = 86400000;
const GAPS = [1, 3, 7];
const againAll = () => (store.s.again ||= {});
const validIdea = (key) => (key[0] === 'w' ? !!wordById(key.slice(2)) : ALL.some((x) => x.id === key.slice(2)));
// The count is by calendar day, so an idea missed in the evening is ready the next morning.
const inDays = (n) => new Date(new Date().setHours(0, 0, 0, 0) + n * DAY + DAY / 6).setHours(0, 0, 0, 0);
function missed(key, k = 0) {
  if (!validIdea(key)) return;
  againAll()[key] = { due: inDays(GAPS[0]), step: 0, k };
  store.save();
}
const againKeys = () => Object.keys(againAll()).filter(validIdea).sort((a, b) => againAll()[a].due - againAll()[b].due);
const againDue = () => againKeys().filter((key) => againAll()[key].due <= Date.now());
// A question about a word: which case fits, or which word has this meaning.
function wordQuestion(x, k) {
  if (k % 2) return { p: 'Read this meaning.', q: x.m, o: [[x.w, `Yes. For example: ${x.eg}`], ...shuffle(WORDS.filter((y) => y.g === x.g && y !== x)).slice(0, 2).map((y) => [y.w, `**${y.w}** means something else: ${y.m.replace(/^./, (c) => c.toLowerCase())}`])] };
  const yes = shuffle(x.is.filter((c) => c[1]));
  const no = shuffle(x.is.filter((c) => !c[1]));
  const fits = no.length > 1;
  const L = fits ? [yes[0], ...no] : [no[0], ...yes];
  return { p: `The word is **${x.w}**.`, q: fits ? 'Which one fits the word?' : 'Which one does NOT fit the word?', o: L.map((c, i) => [c[0], (i ? (fits ? 'This one does not fit. ' : 'This one fits. ') : 'Yes. ') + c[2]]) };
}
const ideaOf = (key) => {
  const id = key.slice(2);
  const { k } = againAll()[key];
  if (key[0] === 'w') { const x = wordById(id); return { from: 'From the glossary: ', name: x.w, href: '#words/' + id, d: wordQuestion(x, k) }; }
  const x = ALL.find((y) => y.id === id);
  return { from: 'From the lesson: ', name: x.l.t, href: '#' + id, d: DEEP[id].recall[k % 2] };
};
function againPage() {
  const box = h('div', { class: 'g0-body again' });
  const turn = againDue().slice(0, 5);
  let i = 0;
  let right = 0;
  const rest = () => {
    const K = againKeys();
    if (!K.length) return para('There is nothing to look at again. When a question catches you out, its idea will come back here on another day.');
    const day = new Date(againAll()[K[0]].due);
    return para(againDue().length ? `${againDue().length} more ${againDue().length === 1 ? 'idea is' : 'ideas are'} ready.` : `${K.length} ${K.length === 1 ? 'idea' : 'ideas'} will come back later. The next one is ready on ${day.toLocaleDateString('en-SG', { weekday: 'long', day: 'numeric', month: 'long' })}.`);
  };
  const next = () => {
    if (i >= turn.length) {
      box.replaceChildren(...[turn.length ? h('p', { class: 'ask', tabindex: '-1' }, `You knew ${right} of ${turn.length}.`) : null, turn.length && right < turn.length ? para('The others will come back tomorrow with another question.') : null, rest(), h('p', { class: 'row' }, againDue().length ? btn('Go on', route, 'go') : null, h('a', { class: 'chip', href: '#more' }, 'Explore something else'))].filter(Boolean));
      return;
    }
    const key = turn[i];
    const it = againAll()[key];
    const X = ideaOf(key);
    let first = true;
    const on = h('p', { class: 'row', hidden: true }, btn(i === turn.length - 1 ? 'Finish' : 'Next idea', () => { i++; next(); (box.querySelector('[tabindex]') || box).focus(); }, 'go'));
    const answered = (ok) => {
      on.hidden = false;
      if (!first) return;
      first = false;
      if (!ok) { againAll()[key] = { due: inDays(GAPS[0]), step: 0, k: it.k + 1 }; } else {
        right++;
        if (it.step + 1 >= GAPS.length) delete againAll()[key]; else againAll()[key] = { due: inDays(GAPS[it.step + 1]), step: it.step + 1, k: it.k + 1 };
      }
      store.save();
    };
    box.replaceChildren(h('p', { class: 'small', tabindex: '-1' }, `Idea ${i + 1} of ${turn.length}. ${X.from}`, h('a', { href: X.href }, X.name)), ask1(X.d, answered), on);
  };
  next();
  return [band('', h('h1', {}, 'Look at this again'), para('These are ideas that caught you out before. Everybody forgets, and it helps to try again a few days later. The question is a new one.', 'lead'), box)];
}
const againNote = () => { const n = againDue().length; return n ? h('section', { class: 'band again-note' }, h('div', { class: 'wrap' }, h('p', {}, h('b', {}, `${n} ${n === 1 ? 'idea is' : 'ideas are'} ready to look at again. `), h('a', { href: '#again' }, 'It takes a few minutes.')))) : null; };
// When a choice turns out to be wrong anywhere in a lesson or an episode, remember its idea.
document.getElementById('main').addEventListener('click', (ev) => {
  const c = ev.target.closest('.choice');
  if (!c || c.closest('.again,.flash')) return;
  const part = c.closest('.recall,.act');
  const at = location.hash.slice(1).split('/')[0];
  if (!part) return;
  setTimeout(() => {
    if (!part.querySelector('.fb.hmm:not([hidden])')) return;
    if (part.classList.contains('recall')) { const id = part.querySelector('.from a').getAttribute('href').slice(1); const k = +part.dataset.k; return missed('l:' + id, k + 1); }
    if (ALL.some((x) => x.id === at)) return missed('l:' + at, 0);
    const e = epById(at.replace(/^ep-/, ''));
    const sc = c.closest('.sg-scene');
    if (!e || !sc) return;
    const idea = ((e.scenes[+sc.id.slice(3)] || {}).idea || [''])[0].toLowerCase();
    const W = WORDS.filter((x) => x.at.includes(at));
    const x = W.find((y) => idea.includes(y.w.toLowerCase())) || W[0];
    if (x) missed('w:' + x.id, 0);
  }, 0);
}, true);

/* ---------- Explore: the way into all of these ---------- */
const EXPLORE = [
  ['again', 'Look at this again', () => { const n = againDue().length; return n ? `${n} ${n === 1 ? 'idea is' : 'ideas are'} ready for you today.` : 'Ideas that caught you out come back here a few days later, with a new question.'; }],
  ['missions', 'Missions at home', () => 'Try a computing idea with your family, away from the screen.'],
  ['words', 'Glossary', () => `Find out what ${WORDS.length} computing words mean, and play with them.`],
];
const morePage = () => [band('', h('h1', {}, 'Explore'), para('You can do these in any order, at any time.', 'lead'), h('div', { class: 'explore' }, ...EXPLORE.map(([id, t, say]) => h('a', { href: '#' + id }, h('b', {}, t), h('span', {}, say())))))];
