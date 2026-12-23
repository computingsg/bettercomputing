// The Explore pages of G0: missions at home, ideas to look at again and "What's new?", and saving the work to a file.
// The glossary is in js/g0-words.js, and the studio in js/g0-studio.js.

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

/* ---------- What's new?: one item each Friday ---------- */
function newsItem(n) {
  const thought = h('p', { class: 'fb hmm', role: 'status', hidden: true });
  const key = 'new-' + n.id;
  const row = h('div', { class: 'choices' }, ...n.choose.o.map(([t, say], i) => {
    const b = btn(t, () => {
      [...row.children].forEach((c) => c.setAttribute('aria-pressed', String(c === b)));
      store.s.choices[key] = i;
      store.save();
      show(i);
    }, 'choice');
    b.setAttribute('aria-pressed', String(store.s.choices[key] === i));
    return b;
  }));
  const show = (i) => { thought.hidden = false; thought.innerHTML = rich(n.choose.o[i][1]); };
  if (n.choose.o[store.s.choices[key]]) show(store.s.choices[key]);
  return h('div', { class: 'g0-body news act' }, ...n.p.map((t) => para(t)), h('h3', {}, 'How does it work?'), para(n.how), h('p', { class: 'small' }, 'In the glossary: ', ...n.words.flatMap((w, i) => [i ? ', ' : '', h('a', { href: '#words/' + w }, wordById(w).w)])),
    h('h3', {}, 'What would you decide?'), para(n.choose.q), para('There is no single right answer. Choose one, and see what it could mean.', 'small'), row, thought,
    h('label', { class: 'saybox', for: 'n-' + key }, h('b', {}, n.ask), h('textarea', { id: 'n-' + key, rows: 3, maxlength: 1000, oninput: (e) => { store.s.notes[key] = e.target.value; store.save(); } }, store.s.notes[key] || '')), para(`Saved in your ${BOOK}.`, 'small'),
    h('p', { class: 'small' }, `Checked on ${n.checked}. Read more: `, ...n.src.flatMap(([t, u], i) => [i ? ', ' : '', h('a', { href: u, target: '_blank', rel: 'noopener' }, t)])));
}
const newsPage = () => [band('', h('h1', {}, 'What\'s new?'), para('Every Friday, there is something new from the world of computing, and a question to talk about.', 'lead'), h('p', { class: 'small' }, NEWS[0].day), h('h2', {}, NEWS[0].t), newsItem(NEWS[0])),
  NEWS.length > 1 ? band('', h('h2', {}, 'Earlier Fridays'), ...NEWS.slice(1).map((n) => { const box = h('details', { class: 'mission', id: 'new-' + n.id, ontoggle: () => { if (box.open && box.children.length === 1) box.append(newsItem(n)); } }, h('summary', {}, n.t, h('span', { class: 'small' }, ' ' + n.day))); return box; })) : null].filter(Boolean);
function ownNews() {
  const L = NEWS.filter((n) => (store.s.notes['new-' + n.id] || '').trim());
  return L.length ? band('ownbook', h('h2', {}, 'What I think about the news'), h('dl', { class: 'saidlist' }, ...L.flatMap((n) => [h('dt', {}, n.t, h('small', {}, n.ask)), h('dd', {}, store.s.notes['new-' + n.id])]))) : null;
}

/* ---------- Save the work to a file, and open it on another computer ---------- */
const SAVED = ['done', 'notes', 'choices', 'gems', 'ideas', 'code', 'again', 'studio'];
const APP = 'better-computing-g0';
const sumOf = (t) => { let x = 5381; for (let i = 0; i < t.length; i++) x = ((x * 33) ^ t.charCodeAt(i)) >>> 0; return x; };
const dayName = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };
function giveFile(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function saveWork() {
  const s = JSON.stringify(Object.fromEntries(SAVED.filter((k) => store.s[k]).map((k) => [k, store.s[k]])));
  giveFile(new Blob([JSON.stringify({ app: APP, v: 1, sum: sumOf(s), work: s })], { type: 'application/json' }), `brain-log-${dayName()}.json`);
}
// Returns the work in a file, or null if the file is not ours, or was changed or cut short.
function readWork(text) {
  try {
    const f = JSON.parse(text);
    if (f.app !== APP || f.v !== 1 || typeof f.work !== 'string' || sumOf(f.work) !== f.sum) return null;
    const w = JSON.parse(f.work, (k, v) => (k === '__proto__' ? undefined : v));
    return SAVED.every((k) => !(k in w) || (w[k] && typeof w[k] === 'object')) ? w : null;
  } catch (e) { return null; }
}
const hasWork = () => ['done', 'notes', 'code', 'choices'].some((k) => Object.keys(store.s[k] || {}).length);
function workBox() {
  const note = h('p', { role: 'status', class: 'small' });
  const ask = h('div', {});
  const put = (w) => { store.reset(); SAVED.forEach((k) => { if (w[k]) store.s[k] = w[k]; }); store.save(); route(); say('Your saved work is open'); };
  const inp = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: async () => {
    const f = inp.files[0];
    inp.value = '';
    ask.replaceChildren();
    if (!f) return;
    const w = f.size < 5e6 ? readWork(await f.text()) : null;
    if (!w) { note.textContent = 'This file cannot be opened. Choose the file that you saved here. Its name begins with "brain-log".'; return; }
    note.textContent = '';
    if (!hasWork()) return put(w);
    ask.replaceChildren(para('**There is already some work in this browser.** If you open the file, it replaces that work. Save it to a file first if you want to keep it.'), h('p', { class: 'row' }, btn('Open the file and replace the work', () => put(w), 'go'), btn('Cancel', () => ask.replaceChildren(), 'chip')));
  } });
  const clear = btn('Remove all my work', () => {
    if (!clear.sure) { clear.sure = true; clear.textContent = 'This cannot be undone. Press again to remove'; return; }
    store.reset();
    route();
  }, 'quiet');
  return h('div', { class: 'noprint workbox' }, para('To go on with another computer, save your work to a file, and open the file there. On a shared computer, save a file first, and then remove your work.', 'small'),
    h('p', { class: 'row' }, btn('Save my work to a file', saveWork, 'chip'), btn('Open a saved file', () => inp.click(), 'chip'), clear), inp, note, ask);
}

/* ---------- Explore: the way into all of these. Each part shows a piece of the real thing. ---------- */
const EXPLORE = [['new', 'What\'s new?'], ['studio', 'Free-play studio'], ['missions', 'Missions at home'], ['again', 'Look at this again'], ['words', 'Glossary']];
// The samples show until the learner has made something. One character is one square: 0 to 7 is the paint.
const HEART = ['000000000000001100110000011111111000011111111000001111110000000111100000000011000000000000000000', '000000000000000000000000000330330000000333330000000033300000000003000000000000000000000000000000'];
const CAT = ['0000000000000000', '0033000000003300', '0032300000032300', '0032233333322300', '0033333333333300', '0333333333333330', '0337733333377330', '0337133333371330', '0337733333377330', '0333333223333330', '0113333773333110', '0333373773733330', '0033337337333300', '0003333333333000', '0000000000000000', '0000000000000000'].join('');
const SAMPLE = {
  light: () => ({ speed: 2, frames: HEART.map((f) => [...f].map((c) => (c === '1' ? 2 : +c))) }),
  patch: () => ({ pal: ['#1f7a72', '#ffffff', '#f29ab0', '#ffb52e', '#2a9d6f', '#3d8bff', '#8a4fd3', '#14233b'], px: [...CAT].map(Number) }),
  beat: () => ({ bpm: 100, on: ['1000100010001000', '0000100000001010', '1010101010101010', '0000001000000010'].map((r) => [...r].map(Number)) }),
};
// Round lights on a dark background, large enough to stay sharp on every screen.
function bulbs(c, cells) {
  const s = 48;
  c.width = LW * s;
  c.height = LH * s;
  const x = c.getContext('2d');
  cells.forEach((v, i) => { x.fillStyle = v ? LIGHTS[v] : '#24345c'; x.beginPath(); x.arc((i % LW) * s + s / 2, Math.floor(i / LW) * s + s / 2, v ? 20 : 13, 0, 7); x.fill(); });
}
function studioTiles() {
  const work = (kind) => { const w = draftOf(kind); return KINDS[kind].empty(w) ? [SAMPLE[kind](), false] : [w, true]; };
  const tile = (kind, pic, mine, text, more) => h('li', {}, pic, h('h3', {}, KINDS[kind].t), para(mine ? 'This is the one that you are making.' : text), h('p', { class: 'row' }, h('a', { class: 'go', href: '#studio/' + kind }, mine ? 'Go on with it' : 'Make your own'), more));
  const [show, myShow] = work('light');
  const lights = h('canvas', { class: 'x-pic', role: 'img', 'aria-label': myShow ? 'Your light show' : 'A light show of a heart that beats' });
  let k = 0;
  bulbs(lights, show.frames[0]);
  if (show.frames.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const id = setInterval(() => { if (!lights.isConnected) { clearInterval(id); return; } k = (k + 1) % show.frames.length; bulbs(lights, show.frames[k]); }, 1000 / show.speed);
  }
  const [patch, myPatch] = work('patch');
  const cloth = h('canvas', { role: 'img', 'aria-label': myPatch ? 'Your jacket patch' : 'A jacket patch of an orange cat' });
  KINDS.patch.draw(cloth, patch);
  const [beat, myBeat] = work('beat');
  const cells = beat.on.map((r, i) => r.map((v) => h('i', { class: v ? 'on t' + i : '' })));
  const pads = h('div', { class: 'x-pic x-pads', role: 'img', 'aria-label': myBeat ? 'Your beat' : 'A beat with four sounds, on 16 steps' }, ...cells.flat());
  let at = -1;
  const light = () => cells.forEach((r) => r.forEach((c, i) => c.classList.toggle('now', i === at)));
  const play = btn('Play it', () => (T.on ? T.stop() : T.start()), 'chip');
  const T = ticker(pads, () => 15000 / beat.bpm, () => { at = (at + 1) % 16; TRACKS.forEach(([, s], r) => { if (beat.on[r][at]) hit(s); }); light(); }, () => { play.textContent = T.on ? 'Stop' : 'Play it'; if (!T.on) { at = -1; light(); } });
  return h('ul', { class: 'x-tiles' },
    tile('light', lights, myShow, 'Every light is one person in a stadium. Draw the pictures that they make.'),
    tile('patch', h('div', { class: 'x-pic x-cloth' }, cloth), myPatch, 'Paint a patch for a jacket, one square at a time.'),
    tile('beat', pads, myBeat, 'Switch sounds on and off, and listen to it repeat.', play));
}
function newsTaste() {
  const n = NEWS[0];
  const [, date, month] = n.day.split(' ');
  const key = 'new-' + n.id;
  const thought = h('p', { class: 'x-say', role: 'status' });
  const buttons = n.choose.o.map(([t], i) => btn(t, () => show(i), 'choice'));
  const show = (i) => { store.s.choices[key] = i; store.save(); buttons.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j))); thought.textContent = n.choose.o[i][1]; };
  buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(store.s.choices[key] === i)));
  if (store.s.choices[key] >= 0) show(store.s.choices[key]);
  return h('div', { class: 'x-news' },
    h('div', {}, h('p', { class: 'x-leaf' }, h('span', {}, 'Friday'), h('b', {}, date), h('span', {}, month)), h('h3', {}, n.t), para(n.p[0]), h('p', { class: 'row' }, h('a', { class: 'go', href: '#new' }, 'Read about it'))),
    h('div', { class: 'x-ask act' }, h('h3', {}, 'What would you decide?'), para(n.choose.q), para('There is no single right answer.', 'small'), h('div', { class: 'choices' }, ...buttons), thought));
}
function missionTaste() {
  const room = h('div', { role: 'status' });
  let m;
  const next = () => { m = pick(MISSIONS.filter((x) => x !== m)); room.replaceChildren(h('h3', {}, m.t), h('p', { class: 'x-facts' }, h('span', {}, `${m.mins} minutes`), h('span', {}, `With: ${m.who[0].toLowerCase() + m.who.slice(1)}`)), h('ol', {}, ...m.do.map((x) => h('li', {}, x)))); };
  next();
  return h('div', { class: 'x-card' }, room, h('p', { class: 'row' }, btn('Show me another', next, 'go'), h('a', { class: 'quiet', href: '#missions' }, `See all ${MISSIONS.length}`)));
}
function wordTaste() {
  const out = h('div', { class: 'x-mean', role: 'status' }, para('Choose a word to see what it means.'));
  const some = ['pixel', 'algorithm', 'bug', 'sensor', 'bit', 'loop', 'variable', 'data', 'system', 'function', 'flowchart', 'condition'].map(wordById).filter(Boolean);
  const wall = h('div', { class: 'x-wall', role: 'group', 'aria-label': 'Some words from the glossary' }, ...some.map((w) => { const b = btn(w.w, () => { [...wall.children].forEach((x) => x.setAttribute('aria-pressed', String(x === b))); out.replaceChildren(h('b', {}, w.w), para(w.m), para('For example: ' + w.eg), h('a', { href: '#words/' + w.id }, 'Try some cases')); }, 'x-word'); b.setAttribute('aria-pressed', 'false'); return b; }));
  return h('div', { class: 'x-words' }, wall, out);
}
const morePage = () => {
  const due = againDue().length;
  const part = (id, cls, say, ...body) => h('section', { class: 'band ' + cls, id: 'x-' + id }, h('h2', {}, EXPLORE.find((x) => x[0] === id)[1]), para(say, 'x-lead'), ...body);
  return [
    h('section', { class: 'w-hero x-hero' }, h('div', {}, h('h1', {}, 'Explore'), para('Here you can make things, try computing at home and find out what is new. You can do these in any order, at any time.'),
      h('p', { class: 'row' }, ...EXPLORE.map(([id, t]) => btn(t, () => document.getElementById('x-' + id).scrollIntoView(), 'chip')))),
    h('img', { src: '../img/s-g0-errand.jpg', alt: 'Kaya and a friend laugh and run along a wooden walkway at night, each with a drink', width: 1280, height: 853 })),
    part('new', '', 'Every Friday, there is something new from the world of computing, and a question to talk about.', newsTaste()),
    part('studio', 'w-deep', 'Make anything you like. There is no right answer, and nobody gives you a mark.', studioTiles()),
    part('missions', '', 'Try a computing idea with your family, away from the screen.', h('div', { class: 'x-two' }, h('img', { src: '../img/s-g0-loud.jpg', alt: 'At home in the evening, Kaya holds a small device at an open window, beside a boy with a notebook and his grandmother', loading: 'lazy', width: 1280, height: 853 }), missionTaste())),
    part('again', 'w-soft', 'When you miss a question, its idea comes back three times. Each time, you get another question.',
      h('ol', { class: 'x-days' }, ...[['Today', 'You miss a question'], ['1 day later', 'Try the idea again'], ['3 days later', 'See if you still know it'], ['7 days later', 'You are likely to remember it']].map(([a, b]) => h('li', {}, h('b', {}, a), h('span', {}, b)))),
      h('p', { class: 'row' }, h('a', { class: 'go', href: '#again' }, due ? `Look at ${due} ${due === 1 ? 'idea' : 'ideas'} now` : 'See your ideas'))),
    part('words', '', `Find out what ${WORDS.length} computing words mean, and play with them.`, wordTaste(), h('p', { class: 'row' }, h('a', { class: 'go', href: '#words' }, 'Open the glossary'))),
  ];
};
