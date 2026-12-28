// Pages and routing. Each page is a function that returns elements for <main>.
const main = document.getElementById('main');
const byId = (id) => STATIONS.find((s) => s.id === id);
const band = (cls, ...kids) => h('section', { class: 'band ' + cls }, h('div', { class: 'wrap' }, ...kids));
const isOk = (id) => partsDone(id) === PARTS.length;

function mapView() {
  const P = (id) => byId(id).at;
  const line = (pts, c, dash) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"${dash ? ' stroke-dasharray="4 24"' : ''}/>`;
  const wide = h('div', { class: 'net-map' });
  wide.innerHTML = `<svg viewBox="0 0 1200 520" aria-hidden="true">
    ${line([P('kopitiam'), P('lift'), P('library'), P('trains'), [925, 110], P('durian')], LINES.think.color)}
    ${line([P('lift'), P('tiles'), [310, 290], P('stall'), P('message'), P('canal')], LINES.machine.color)}
    ${line([P('tiles'), P('hawker'), [735, 265], P('canal'), [925, 420], P('durian')], LINES.data.color)}
    ${line([P('durian'), [1080, 480], [1010, 512]], '#8a63c9', true)}</svg>`;
  const link = (s, i) => h('a', { href: '#' + s.id, class: isOk(s.id) ? 'ok' : '', style: `--c:${s.color};left:${s.at[0] / 12}%;top:${s.at[1] / 5.2}%` },
    h('i', { style: `background-image:url(../img/${s.id}-s.jpg)` }), h('span', {}, `${i + 1}. ${s.place}`));
  wide.append(...STATIONS.map(link), h('a', { class: 'end', href: '#tomorrow', style: 'left:83.5%;top:97%' }, 'Tomorrow line, being built'));
  const lineOf = { kopitiam: 'think', lift: 'machine', tiles: 'machine', stall: 'machine', hawker: 'data', library: 'think', trains: 'think', message: 'machine', canal: 'data', durian: 'data' };
  const trail = h('ol', { class: 'trail' }, ...STATIONS.map((s, i) => h('li', { style: `--l:${LINES[lineOf[s.id]].color}` },
    h('a', { href: '#' + s.id, class: isOk(s.id) ? 'ok' : '', style: `--c:${s.color}` }, h('i', { style: `background-image:url(../img/${s.id}-s.jpg)` }),
      h('span', {}, h('b', {}, `${i + 1}. ${s.place}`), s.title)))));
  const legend = h('p', { class: 'legend' }, ...Object.values(LINES).map((l) => h('span', {}, h('i', { style: `--c:${l.color}` }), l.name)), h('span', {}, h('i', { style: '--c:#8a63c9' }), 'Tomorrow line'));
  return [wide, trail, legend];
}

const pages = {
  home() {
    const started = STATIONS.find((s) => partsDone(s.id) && !isOk(s.id)) || STATIONS.find((s) => !isOk(s.id)) || STATIONS[0];
    const fresh = !Object.keys(store.s.done).length;
    return [
      h('section', { class: 'hero' },
        h('div', {}, h('h1', {}, 'How ah?'), h('p', {}, 'Everything around you is running on an idea. Kaya cannot rest until she has opened it up and seen how it works.'),
          h('p', { class: 'row' }, h('a', { class: 'go', href: '#' + started.id }, fresh ? 'Start with breakfast' : 'Continue: ' + started.place))),
        h('img', { fetchpriority: 'high', src: '../img/hero.jpg', alt: 'Kaya and Otah the otter on a hill, looking at a miniature Singapore lifted open to show trains, pipes and glowing cables underneath', width: 1800, height: 1012 })),
      h('section', { class: 'band', id: 'map' }, h('div', { class: 'wrap' }, h('h2', {}, 'Ten places. Ten secrets.'),
        para('Ride in order, or get off wherever you are curious. Where two lines cross, two big ideas meet.'), ...mapView())),
      band('mango', h('div', { class: 'meet' }, h('img', { src: '../img/kaya.webp', alt: 'Kaya, a girl in a teal jacket and yellow backpack, holding up a magnifying glass' }),
        h('div', {}, h('h2', {}, 'Meet Kaya'),
          para('Kaya is 15. Her real name is on her EZ-Link card, but she has put kaya on everything since she was three, so the name stuck. She takes things apart. Most of them go back together.'),
          para('She wants to understand the world from the bottom up, and then use what she knows to make somebody\'s day easier. Usually her Ah Ma\'s.'),
          para('**Otah** is a smooth-coated otter from the canal downstairs. He carries a screwdriver, asks the awkward questions, and does most things the slow way first so that Kaya can find a better one.')))),
      band('', h('h2', {}, 'What happens at every stop'),
        h('ol', { class: 'six' }, ...[
          ['Look', 'Tap a cutaway picture and find the parts that matter.'],
          ['Play', 'Make a guess, then test it on a working model.'],
          ['Under the hood', 'Meet the idea by name, and try it a second way.'],
          ['Make', 'Finish a short Python program that runs right here.'],
          ['Heart check', 'Face a real choice where good people disagree.'],
          ['Take it home', 'Leave the screen. Try it with your family or neighbourhood.'],
        ].map(([a, b]) => h('li', {}, h('b', {}, a), b)))),
      h('a', { href: '#tomorrow', 'aria-label': 'Go to the Tomorrow line' }, h('img', { class: 'wide-pic', src: '../img/tomorrow.jpg', alt: 'Kaya and three friends fit colourful blocks into an unfinished train track at sunrise, with Otah in a safety helmet', loading: 'lazy' })),
      band('deep', h('h2', {}, 'The last line is not finished'), para('New technology keeps arriving, so this map keeps growing. The Tomorrow line follows it, and learners help to build it.'), h('a', { class: 'go', href: '#tomorrow' }, 'Ride the Tomorrow line')),
    ];
  },

  tomorrow() {
    const saved = h('div', {});
    const show = () => saved.replaceChildren(...store.s.ideas.map((t, i) => h('div', { class: 'quote' }, h('p', {}, t),
      h('p', { class: 'row' }, copyBtn(() => t), btn('Remove', () => { store.s.ideas.splice(i, 1); store.save(); show(); }, 'quiet')))));
    const f = [['q', 'Your "How ah?" question', 'How does the bus know when I will reach home?'], ['w', 'Where in daily life do you meet it?', 'At the bus stop, every morning'], ['m', 'What could someone play with to understand it?', 'Drag buses along a road and watch the arrival times change'], ['h', 'What is the values question inside it?', 'Should the bus wait for one running passenger?']];
    const fields = f.map(([k, l, p]) => [h('label', { for: 'i-' + k }, l), h('input', { id: 'i-' + k, type: 'text', placeholder: p, maxlength: 200 })]);
    const fb = feedback();
    show();
    return [
      h('img', { class: 'wide-pic', src: '../img/tomorrow.jpg', alt: 'Kaya and friends building an unfinished train track at sunrise' }),
      band('', h('h1', {}, 'The Tomorrow line'), para(`These ideas move fast, so treat this page as a snapshot from ${REVIEWED}. The clever part: each one rests on something you have already opened up.`),
        h('div', { class: 'radar' }, ...RADAR.map((r) => h('article', {}, h('p', { class: 'when' }, r.when), h('h3', {}, r.n), para(r.what), para('**Ask:** ' + r.ask), para('**Try:** ' + r.test),
          h('p', {}, 'The idea underneath: ', h('a', { href: '#' + r.under }, byId(r.under).place)))))),
      band('mango', h('h2', {}, 'Propose a new stop'), para('What makes you say "how ah?" Fill this in, then show it to a teacher or a friend. It is saved only in this browser.'),
        h('div', { class: 'form' }, ...fields.flat(), h('p', { class: 'row' }, btn('Save my idea', () => {
          const v = fields.map(([, i]) => i.value.trim());
          if (!v[0]) return fb.hmm('Start with the question. The rest can wait.');
          store.s.ideas.push(f.map(([, l], i) => (v[i] ? l + ': ' + v[i] : '')).filter(Boolean).join('\n'));
          store.save();
          fields.forEach(([, i]) => { i.value = ''; });
          show();
          fb.good('Saved. Now build the smallest version you can, on paper or in Python.');
        }, 'go'))), fb, saved),
    ];
  },

  passport() {
    const n = STATIONS.filter((s) => isOk(s.id)).length;
    const notes = STATIONS.filter((s) => store.s.notes[s.id]);
    const ask = h('p', { class: 'row', hidden: true }, 'This clears every stamp, answer and note in this browser.', btn('Yes, clear everything', () => { store.reset(); route(); }, 'go'), btn('Keep it', () => { ask.hidden = true; }, 'quiet'));
    return [
      band('', h('h1', {}, 'Your passport'), para(n ? `${n} of ${STATIONS.length} stamps earned.` : 'No stamps yet. Finish all six parts of a stop to earn one.'),
        h('div', { class: 'stamps' }, ...STATIONS.map((s) => h('a', { href: '#' + s.id }, stamp(s, isOk(s.id)), h('p', { class: 'small', style: 'text-align:center' }, partsDone(s.id) + ' of 6 parts'))))),
      band('mango', h('h2', {}, 'Useful mistakes'), store.s.gems.length ? h('ul', { class: 'gems' }, ...store.s.gems.map((g) => h('li', {}, g.t))) : para('When a wrong turn teaches you something, it is kept here. An empty list only means you have not explored enough yet.')),
      band('', h('h2', {}, 'What you wrote'), ...(notes.length ? notes.map((s) => h('div', { class: 'quote' }, h('b', {}, s.place), h('p', {}, store.s.notes[s.id]))) : [para('Your reflections from "Take it home" will gather here.')]),
        h('p', { class: 'row' }, copyBtn(() => ['My How Ah? passport', ...STATIONS.filter((s) => isOk(s.id)).map((s) => 'Stamp: ' + s.place), ...notes.map((s) => `\n${s.place}\n${store.s.notes[s.id]}`), store.s.gems.length ? '\nUseful mistakes' : '', ...store.s.gems.map((g) => '- ' + g.t)].filter(Boolean).join('\n'), 'Copy everything'), btn('Start afresh', () => { ask.hidden = false; }, 'quiet')), ask),
    ];
  },

  teachers() {
    const table = (heads, rows) => h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...heads.map((t) => h('th', { scope: 'col' }, t)))),
      h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((c, i) => h('td', { 'data-l': heads[i] }, c))))));
    const passBody = h('div', { class: 'passes' });
    const passNote = para('');
    const showPass = (i) => {
      const p = PASSES[i];
      passNote.innerHTML = rich(`**${p.who}.** ${p.t}`);
      passBody.replaceChildren(...STATIONS.map((s) => h('div', {}, h('b', {}, s.place), h('span', {}, s.passes[i]))));
    };
    showPass(0);
    return [
      band('guide', h('h1', {}, 'For teachers'), h('p', {}, h('a', { href: '../tasks/#g3-guide' }, 'An independent task for this level, with files and a marking guide')), h('p', {}, h('a', { href: '../pd.html' }, 'Courses, events and resources for Computing teachers')),
        para('Prefer a course that goes topic by topic? Switch to **Classic** at the top of any page. It covers the syllabus in the usual order, with notes, worked examples and exam-style practice. This Story edition goes place by place. Each stop starts with a question a 15 year old might really ask, opens the thing up, and ends with a choice about people. The computing is rigorous; the way in is familiar.'),
        h('div', { class: 'cols' },
          h('div', {}, h('h2', {}, 'Four commitments'), h('ul', {}, ...['Play comes before explanation, and a guess comes before play.', 'Every idea is built from first principles. No step is "just magic".', 'Every stop has a person in it, and a values question without a tidy answer.', 'Progress is never timed or ranked. Mistakes are kept because they are useful.'].map((t) => h('li', {}, t)))),
          h('div', {}, h('h2', {}, 'One stop, two lessons'), h('ul', {}, ...['Lesson 1: Look, guess, Play, then share what surprised you.', 'Lesson 2: Under the hood, Make in pairs, Heart check as a class discussion.', 'Between lessons: Take it home. Open the next lesson with what families said.', 'No laptops? Look, Play and Heart check work well on one phone between two.'].map((t) => h('li', {}, t)))))),
      band('deep', h('h2', {}, 'The pathway: same places, four passes'), para('Learners come back to the same stop and see more in it each time. A pass describes depth, not a child. Anyone may go further at a stop they love.'),
        picker('Pass', PASSES.map((p, i) => [i, p.n]), 0, (v) => showPass(+v)), passNote, passBody),
      band('', h('h2', {}, 'Values run through everything'), h('div', { class: 'passes' }, ...VALUES.map(([a, b, c]) => h('div', {}, h('b', {}, a), h('span', {}, b + ' ', ...c.split(', ').flatMap((id, i) => [i ? ', ' : 'See ', h('a', { href: '#' + id }, byId(id).place)]), '.'))))),
      band('guide', h('h2', {}, 'How it maps to syllabuses'), para('G3 numbers follow the 2027 SEC syllabus K349 (7155 in 2026). G1 is K127 and G2 is K237. IB codes are from the course first assessed in 2027. The match is ours, for planning, and has not been endorsed by any exam board.'),
        table(['Stop', 'G3 Computing', 'G1 and G2 Computing', 'IB'], COVER.map(([id, ...r]) => [h('a', { href: '#' + id }, byId(id).place), ...r])),
        h('h3', { style: 'margin-top:36px' }, 'Not covered yet'), para('The Classic edition fills many gaps in this one, including files, trace tables, validation, licences and home networks. Still to build in either edition:'), h('ul', { class: 'gems' }, ...GAPS.map((g) => h('li', {}, g)))),
      band('mango guide', h('h2', {}, 'Good ideas we borrowed'), table(['From', 'The idea', 'Where it lives here'], BORROWED.map(([a, b, c, u]) => [h('a', { href: u, target: '_blank', rel: 'noopener' }, a), b, c]))),
      band('guide', h('h2', {}, 'How to watch dispositions grow'), para('Listen for these. They matter as much as a correct program.'),
        table(['Disposition', 'You might hear', 'Try asking'], [
          ['Curiosity', '"But how does it know?"', 'What would you need to open up to find out?'],
          ['Persistence', '"It broke in a new way."', 'What does this error rule out?'],
          ['Creative, divergent thinking', '"What if the lift could talk?"', 'Give me two more, one of them silly.'],
          ['Learning by doing', '"Let me just try."', 'What do you predict before you press it?'],
          ['Care', '"What about Mdm Lim?"', 'How could we find out instead of guessing?'],
        ]),
        h('h2', { style: 'margin-top:52px' }, 'How it stays current'),
        h('div', { class: 'cols' },
          h('div', {}, h('h3', {}, 'Every term'), para(`Review the Tomorrow line: retire, update or add. Check every linked fact. This page was last reviewed in ${REVIEWED}.`)),
          h('div', {}, h('h3', {}, 'Every year'), para('Turn the best learner proposal into a new stop. A stop is one block of plain text in `g3/stations.js`, a model and a picture.')),
          h('div', {}, h('h3', {}, 'What stays'), para('Decomposition, abstraction, logic, state, representation, feedback and learning from data. Technologies change on top of these.')))),
    ];
  },
};

function copyBtn(get, label = 'Copy') {
  const b = btn(label, async () => {
    try {
      await navigator.clipboard.writeText(get());
      b.textContent = 'Copied';
    } catch (e) {
      b.textContent = 'Copying is blocked here. Select the text instead.';
    }
    setTimeout(() => { b.textContent = label; }, 2200);
  }, 'chip');
  return b;
}

function stationPage(s) {
  const i = STATIONS.indexOf(s);
  const ok = (p) => () => markDone(s.id, p);
  const sec = (p, ...kids) => h('section', { class: 'sec' + (p === 'heart' ? ' heart' : ''), id: 'part-' + p, style: `--c:${s.color}` }, h('div', { class: 'wrap' }, ...kids));

  // Look: numbered pins on the cutaway picture
  const seen = new Set();
  const tell = h('div', { class: 'tell', role: 'status' }, h('p', {}, h('b', {}, 'Tap the numbers'), ' to open things up.'));
  const pins = s.hot.map(([x, y, t, text], n) => {
    const b = h('button', { type: 'button', class: 'pin', style: `left:${x}%;top:${y}%`, 'aria-label': `${n + 1}: ${t}`, 'aria-expanded': 'false', onclick: () => {
      pins.forEach((p) => p.setAttribute('aria-expanded', p === b));
      b.classList.add('seen');
      seen.add(n);
      tell.replaceChildren(h('p', { html: `<b>${t}.</b> ` + rich(text) }));
      if (seen.size === s.hot.length) markDone(s.id, 'look');
    } }, n + 1);
    return b;
  });

  const steps = h('nav', { class: 'steps', 'aria-label': 'Parts of this stop' }, ...PARTS.map(([p, n]) => h('a', { href: '#' + s.id, 'data-p': p, class: store.s.done[s.id + ':' + p] ? 'ok' : '', onclick: (e) => {
    e.preventDefault();
    document.getElementById('part-' + p).scrollIntoView();
  } }, n)));

  const guess = h('div');
  W.guess(guess, s.guess);
  const play = h('div', { class: 'act' });
  SIMS[s.play.sim](play, ok('play'), s.id);
  const hood = h('div', { class: 'act' });
  if (s.hood.sim) SIMS[s.hood.sim](hood, ok('hood'), s.id);
  else W[s.hood.kind](hood, s.hood.data, ok('hood'), s.id);
  const lab = h('div', { class: 'act' });
  codeLab(lab, s.lab, ok('make'), s.id);
  const heart = h('div');
  W.heart(heart, s.heart, ok('heart'), s.id);

  const note = h('textarea', { id: 'note', rows: 5, placeholder: 'A sentence or two is plenty.' });
  note.value = store.s.notes[s.id] || '';
  const nfb = feedback();
  const keep = btn('Keep this', () => {
    const v = note.value.trim();
    if (v.length < 12) return nfb.hmm('Write a little more, so that future you will understand it.');
    store.s.notes[s.id] = v;
    store.save();
    nfb.good('Kept in your passport.');
    markDone(s.id, 'home');
  }, 'go');

  const prev = STATIONS[i - 1];
  const next = STATIONS[i + 1];
  return [
    h('section', { class: 'st-top', id: 'part-look', style: `--c:${s.color}` }, h('div', { class: 'wrap' },
      h('div', {}, h('p', { class: 'tag' }, `Stop ${i + 1}: ${s.place}`), h('h1', {}, s.title), h('p', { html: rich(s.lead), style: 'margin-top:16px' })),
      h('div', {}, h('figure', { class: 'scene' }, h('img', { src: `../img/${s.id}.jpg`, alt: s.alt, width: 1280, height: 853 }), ...pins), tell))),
    steps,
    sec('play', h('h2', {}, s.play.title), para(s.play.intro), guess, play),
    sec('hood', h('h2', {}, s.hood.title), para(s.hood.intro), hood,
      h('div', { class: 'ideas' }, ...s.explain.map((t) => para(t))),
      h('details', {}, h('summary', {}, 'Go deeper: ' + s.deeper.title), ...s.deeper.text.map((t) => para(t)))),
    sec('make', h('h2', {}, 'Make it in Python'), h('p', { class: 'small' }, 'These programs use functions. If you are new to Python, ', h('a', { href: '../python/' }, 'Python from zero'), ' starts at the very beginning.'), lab),
    sec('heart', h('div', {}, h('h2', {}, 'Heart check: ' + s.value), para(s.heart.story), h('p', {}, h('b', {}, 'What would you do?')), heart), h('img', { src: '../img/think.webp', alt: 'Kaya thinking, hand on chin', loading: 'lazy' })),
    sec('home', h('div', { class: 'home2' },
      h('div', {}, h('h2', {}, 'Take it home'), para(s.home.mission), h('p', {}, h('label', { for: 'note', html: '<b>' + rich(s.home.prompt) + '</b>' })), note, h('p', { class: 'row' }, keep), nfb),
      h('div', {}, h('h2', {}, 'Connects to'), h('ul', {}, ...s.links.map(([a, b]) => h('li', { html: `<b>${a}.</b> ` + rich(b) })))))),
    h('nav', { class: 'next', 'aria-label': 'Stops' }, prev ? h('a', { href: '#' + prev.id }, 'Back: ' + prev.place) : h('a', { href: '#map' }, 'Back to the map'), next ? h('a', { href: '#' + next.id }, 'Next: ' + next.place) : h('a', { href: '#tomorrow' }, 'Next: the Tomorrow line')),
  ];
}

// The header, footer and colours change with the edition.
const FACE = {
  story: { name: 'How Ah?', home: '#home', nav: [['map', 'Map'], ['tomorrow', 'Tomorrow'], ['passport', 'Passport'], ['teachers', 'Teachers']], foot: 'A computing journey through everyday Singapore.' },
  classic: { name: 'Better G3 Computing', home: '#topics', nav: [['topics', 'Topics'], ['paper', 'Papers'], ['glossary', 'Glossary'], ['progress', 'Progress'], ['syllabus', 'Teachers']], foot: 'Computing for upper secondary students, topic by topic.' },
};
function setEdition(classic, id) {
  const ed = classic ? 'classic' : 'story';
  const f = FACE[ed];
  document.documentElement.dataset.edition = ed;
  if (store.s.edition !== ed) {
    store.s.edition = ed;
    store.save();
  }
  const brand = document.querySelector('.brand');
  brand.href = f.home;
  brand.querySelector('b').textContent = f.name;
  document.querySelector('.top nav').replaceChildren(...f.nav.map(([a, b]) => h('a', { href: '#' + a }, b)));
  document.getElementById('foot-name').textContent = f.name;
  document.getElementById('foot-line').textContent = f.foot;
  document.getElementById('foot-links').replaceChildren(...f.nav.map(([a, b]) => h('a', { href: '#' + a }, b)));
  document.querySelectorAll('.edition button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ed === ed));
}
document.querySelectorAll('.edition button').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.ed === document.documentElement.dataset.edition) return;
  const id = location.hash.slice(1) || (store.s.edition === 'story' ? 'home' : 'topics');
  location.hash = otherSide(id);
  say(b.dataset.ed === 'classic' ? 'Classic edition' : 'Story edition');
}));

function route() {
  const id = location.hash.slice(1) || (store.s.edition === 'story' ? 'home' : 'topics');
  const classic = isClassic(id);
  setEdition(classic, id);
  const s = byId(id);
  if (classic) {
    const t = topicById(id.slice(6));
    const page = classicPages[id] ? id : 'topics';
    main.replaceChildren(...(t ? topicPage(t) : classicPages[page]()));
    document.title = (t ? t.title + ' | ' : page !== 'topics' ? page[0].toUpperCase() + page.slice(1).replace('-', ' ') + ' | ' : '') + 'Better G3 Computing';
  } else {
    const page = pages[id] ? id : 'home';
    main.replaceChildren(...(s ? stationPage(s) : pages[page]()));
    document.title = (s ? s.place + ' | ' : page !== 'home' ? page[0].toUpperCase() + page.slice(1) + ' | ' : '') + 'How Ah? Computing';
  }
  document.querySelectorAll('.top nav a').forEach((a) => {
    if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  if (id === 'map') document.getElementById('map').scrollIntoView();
  else window.scrollTo({ top: 0, behavior: 'instant' });
  if (route.ran) main.focus({ preventScroll: true });
  route.ran = true;
}
addEventListener('hashchange', route);
route();
