// Small helpers shared by every page: DOM builder, saved progress, celebration.
const KEY = window.LEVEL ? 'howah1-' + LEVEL.id : 'howah1'; // each level keeps its own progress
const store = (() => {
  const blank = { done: {}, notes: {}, choices: {}, gems: [], ideas: [], code: {}, top: {}, plan: {}, paper: null, prac: null, edition: 'classic' };
  let s = blank;
  try {
    s = Object.assign({}, blank, JSON.parse(localStorage.getItem(KEY) || '{}'));
  } catch (e) {
    s = blank;
  }
  // A browser can refuse to keep anything, for example in private mode. Say so once, before the learner loses work.
  let warned = false;
  const warn = () => {
    if (warned || !document.body) return;
    warned = true;
    document.body.prepend(h('p', { class: 'nosave', role: 'alert' }, 'This browser is not saving your work, so it will be lost when you close or reload this page. Copy or print anything that you want to keep.'));
  };
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(s));
    } catch (e) { warn(); }
  };
  return {
    get s() { return s; },
    save,
    reset() {
      s = JSON.parse(JSON.stringify({ done: {}, notes: {}, choices: {}, gems: [], ideas: [], code: {}, top: {}, plan: {}, paper: null, prac: null, edition: 'classic' }));
      save();
    },
  };
})();

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // only ever given text written in this site's own files
    else if (k === 'value') el.value = v;
    else if (k === 'style') el.style.cssText = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid);
  }
  return el;
}

// Light markup for authored text: **bold**, `code`, [words](https://link)
function rich(t) {
  return t
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
const para = (t, cls) => h('p', { class: cls, html: rich(t) });
const btn = (label, onclick, cls) => h('button', { type: 'button', class: cls || '', onclick }, label);
const say = (t) => { document.getElementById('live').textContent = t; };
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, still() ? Math.min(ms, 60) : ms));
const shuffle = (a) => {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// A feedback line that sits under every activity.
function feedback() {
  const el = h('p', { class: 'fb', role: 'status', hidden: true });
  el.good = (t) => { el.hidden = false; el.className = 'fb good'; el.innerHTML = rich(t); };
  el.hmm = (t) => { el.hidden = false; el.className = 'fb hmm'; el.innerHTML = rich(t); };
  el.clear = () => { el.hidden = true; };
  return el;
}

// A useful mistake becomes a "wisdom" line in the passport.
function gem(station, text) {
  if (store.s.gems.some((g) => g.t === text)) return;
  store.s.gems.push({ s: station, t: text });
  store.save();
}

const PARTS = [
  ['look', 'Look'],
  ['play', 'Play'],
  ['hood', 'Under the hood'],
  ['make', 'Make'],
  ['heart', 'Heart check'],
  ['home', 'Take it home'],
];
const partsDone = (id) => PARTS.filter(([p]) => store.s.done[id + ':' + p]).length;

function markDone(id, part) {
  const k = id + ':' + part;
  if (store.s.done[k]) return;
  store.s.done[k] = 1;
  store.save();
  document.querySelectorAll(`.steps [data-p="${part}"]`).forEach((a) => a.classList.add('ok'));
  say(PARTS.find((p) => p[0] === part)[1] + ' done');
  if (partsDone(id) === PARTS.length) celebrate(id);
}

function celebrate(id) {
  const st = STATIONS.find((s) => s.id === id);
  const i = STATIONS.indexOf(st);
  const next = STATIONS[i + 1];
  const d = h('dialog', { class: 'cheer', 'aria-label': 'Stop complete' });
  const close = () => { d.close(); d.remove(); };
  d.append(
    h('img', { src: '../img/cheer.webp', alt: 'Kaya jumping for joy' }),
    h('div', {},
      stamp(st, true),
      h('h2', {}, 'Stamp earned!'),
      para(`You opened up ${st.place} and saw how it works. ${st.cheer}`),
      h('p', { class: 'row' },
        next ? h('a', { class: 'go', href: '#' + next.id, onclick: close }, 'Next: ' + next.place) : h('a', { class: 'go', href: '#tomorrow', onclick: close }, 'Ride the Tomorrow line'),
        btn('Stay here', close, 'quiet'))));
  document.body.append(d);
  d.addEventListener('cancel', () => d.remove());
  d.showModal();
}

function stamp(st, on) {
  return h('span', { class: 'stamp' + (on ? ' on' : ''), style: `--c:${st.color}` },
    h('i', { style: `background-image:url(../img/${st.id}-s.jpg)` }),
    h('b', {}, st.place),
    h('small', {}, on ? st.value : 'Not yet'));
}

// Otah, on the browser tab, falls asleep when you leave the page, and wakes when you come back.
document.addEventListener('visibilitychange', () => {
  const icon = document.querySelector('link[rel=icon][type="image/svg+xml"]');
  if (icon) icon.href = icon.href.replace(/(-nap)?\.svg$/, document.hidden ? '-nap.svg' : '.svg');
});
