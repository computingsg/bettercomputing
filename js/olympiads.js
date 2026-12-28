// The introduction to olympiads (olympiads.html): three small problems, and where to start learning. Nothing is saved.
const $ = (id) => document.getElementById(id);
const until = (d) => new Date(Date.now() + 288e5).toISOString().slice(0, 10) <= d; // today in Singapore
document.querySelectorAll('[data-until]').forEach((e) => { e.hidden = !until(e.dataset.until); });

// 1. Informatics: the order that makes the total waiting time as small as possible is the shortest lunch first.
(() => {
  const FOOD = [['Nasi lemak', 3], ['Laksa', 5], ['Dim sum', 1], ['Curry rice', 4], ['Soup', 2]];
  const BEST = 35;
  let order = [], tried = false;
  const box = $('p-inf');
  const picks = h('div', { class: 'ol-pick', role: 'group', 'aria-label': 'Lunches to heat next' });
  const rows = h('ol', { class: 'ol-wait' });
  const sum = h('p', { class: 'ol-sum' });
  const out = h('div', { class: 'ol-say' });
  const acts = h('p', { class: 'row' });
  const why = () => [
    h('p', {}, h('b', {}, '35 minutes. No order can do better.')),
    para('The rule is **shortest first**. Everyone still waiting has to wait for the lunch that is heating, so a quick lunch at the front costs the group less.'),
    para('Five lunches have only 120 orders, so you could check them all. With 20 lunches, a computer that checks a thousand million orders every second would need about 77 years. You need a rule, and a good reason to trust it. That is what informatics problems ask for.')];
  function draw() {
    picks.replaceChildren(...FOOD.map(([n, m], i) => h('button', { type: 'button', disabled: order.includes(i), onclick: () => { order.push(i); draw(); const next = picks.querySelector('button:not(:disabled)') || acts.querySelector('button'); if (next) next.focus({ preventScroll: true }); } }, h('b', {}, n), `${m} min`)));
    let t = 0, total = 0;
    rows.replaceChildren(...order.map((i) => {
      const [n, m] = FOOD[i], from = t;
      t += m; total += t;
      return h('li', {}, h('span', {}, n), h('div', { 'aria-hidden': 'true' }, h('i', { style: `width:${t / 15 * 100}%` }), h('u', { style: `left:${from / 15 * 100}%;width:${m / 15 * 100}%` })), h('span', {}, `${t} min`));
    }));
    const full = order.length === FOOD.length;
    sum.textContent = order.length ? `Waiting time ${full ? 'in total' : 'so far'}: ${total} minutes` : 'Which lunch goes in first?';
    out.className = 'ol-say';
    out.replaceChildren();
    if (full) {
      tried = true;
      if (total === BEST) { out.className = 'ol-say yes'; out.append(...why()); } else out.append(h('p', {}, order[0] === 2 ? 'It can be lower. Somewhere, a longer lunch went in just before a shorter one. What happens if you swap them?' : 'It can be lower. Look at your first lunch. How many people had to wait for it?'));
      say(sum.textContent + '. ' + out.textContent);
    }
    acts.replaceChildren(...[
      order.length ? btn(full ? 'Try another order' : 'Start again', () => { order = []; draw(); picks.querySelector('button').focus({ preventScroll: true }); }, 'chip') : null,
      tried && !(full && total === BEST) ? btn('Show me the best order', () => { order = [2, 4, 0, 3, 1]; draw(); }, 'quiet') : null].filter(Boolean));
  }
  box.replaceChildren(picks, rows, h('p', { class: 'ol-key' }, h('i'), 'heating', h('i', { class: 'w' }), 'waiting'), sum, acts, out);
  draw();
})();

// 2. AI: a model with one number, chosen on 12 afternoons and marked on 12 others. Times are minutes after 2 pm.
(() => {
  const OLD = { y: [5, 14, 22, 31, 40, 46, 60], n: [36, 52, 56, 75, 90] };
  const NEW = { y: [9, 18, 27, 34, 43, 57], n: [30, 45, 55, 63, 78, 88] };
  const TOP = 10; // the most that any single line gets right on OLD
  const right = (d, t) => d.y.filter((x) => x < t).length + d.n.filter((x) => x > t).length;
  const clock = (m) => `${2 + Math.floor(m / 60)}.${String(m % 60).padStart(2, '0')} pm`;
  let line = 80, shown = false, low = false;
  const NS = 'http://www.w3.org/2000/svg';
  const s = (tag, a, text) => { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (text) e.textContent = text; return e; };
  let W = 600; // drawn at the width of its box, so that the words stay readable on a phone
  const X = (m) => 14 + m * (W - 28) / 100;
  const svg = s('svg', { class: 'ol-plot', role: 'img' });
  const sum = h('p', { class: 'ol-sum' });
  const out = h('div', { class: 'ol-say' });
  const acts = h('p', { class: 'row' });
  const slide = h('input', { type: 'range', min: 0, max: 100, step: 1, value: line, oninput: (e) => { line = +e.target.value; low = false; draw(); } });
  const label = h('span');
  function draw() {
    const d = shown ? NEW : OLD, got = right(d, line);
    W = Math.min(720, svg.clientWidth || 600);
    svg.setAttribute('viewBox', `0 0 ${W} 214`);
    svg.setAttribute('aria-label', `${shown ? 'New' : 'Your'} afternoons. Seat found at ${d.y.map(clock).join(', ')}. No seat at ${d.n.map(clock).join(', ')}. The line is at ${clock(line)}.`);
    const dot = (x, seat, y) => {
      const ok = seat ? x < line : x > line;
      const g = s('g', {});
      g.append(s('circle', { cx: X(x), cy: y, r: W < 420 ? 8 : 11, fill: seat ? 'var(--k)' : 'var(--bg)', stroke: 'var(--k)', 'stroke-width': 4 }));
      if (!ok) g.append(s('path', { d: `M${X(x) - 7} ${y + 19}l14 14m0 -14l-14 14`, stroke: 'light-dark(#c2321d,#ff9c8a)', 'stroke-width': 4, 'stroke-linecap': 'round' }));
      return g;
    };
    svg.replaceChildren(
      s('rect', { x: 0, y: 26, width: X(line), height: 150, fill: 'color-mix(in srgb,var(--k) 14%,transparent)' }),
      s('text', { x: 6, y: 18 }, X(line) > 130 ? 'Model says: seat' : ''),
      s('text', { x: W - 6, y: 18, 'text-anchor': 'end' }, X(line) < W - 70 ? 'no seat' : ''),
      s('text', { x: 6, y: 48 }, 'Found a seat'), s('text', { x: 6, y: 120 }, 'No seat'),
      ...d.y.map((x) => dot(x, true, 68)), ...d.n.map((x) => dot(x, false, 140)),
      s('path', { d: `M${X(line)} 26V176`, stroke: 'var(--ink)', 'stroke-width': 4 }),
      ...[[0, '2 pm', 'start'], [30, '2.30', 'middle'], [60, '3 pm', 'middle'], [90, '3.30', 'middle']].map(([m, t, a]) => s('text', { x: X(m), y: 200, 'text-anchor': a }, t)));
    label.textContent = `Line at ${clock(line)}`;
    slide.setAttribute('aria-valuetext', clock(line));
    slide.disabled = shown;
    sum.textContent = `${shown ? 'On 12 new afternoons' : 'On your 12 afternoons'}: ${got} right, ${12 - got} wrong`;
    out.className = 'ol-say' + (shown ? ' yes' : '');
    out.replaceChildren(...(shown ? [
      h('p', {}, h('b', {}, `Your line got ${right(OLD, line)} of the old afternoons right, but only ${got} of the new ones.`)),
      para('This is common. A model is fitted to the examples that it learned from, so it often does a little worse on new ones. In an AI contest, only the new ones count, and they stay hidden from you.'),
      para('The time does not explain everything. Perhaps it rained, or exams were near. Better data can help more than a cleverer model.')]
      : low ? [h('p', {}, `One line can get ${TOP} of these right. Move it a little more, and watch the crosses.`)]
      : [h('p', {}, 'A cross marks each afternoon that the model gets wrong.')]));
    acts.replaceChildren(...(shown ? [btn('Go back to my 12 afternoons', () => { shown = false; draw(); acts.querySelector('button').focus({ preventScroll: true }); }, 'chip')] : [
      btn('Test it on 12 new afternoons', () => {
        if (got < TOP) { low = true; draw(); acts.querySelector('button').focus({ preventScroll: true }); say(out.textContent); return; }
        shown = true; low = false; draw(); acts.querySelector('button').focus({ preventScroll: true }); say(sum.textContent + '. ' + out.textContent);
      }, 'go'),
      low ? btn('Show me a good line', () => { line = 49; slide.value = 49; low = false; draw(); acts.querySelector('button').focus({ preventScroll: true }); say(sum.textContent); }, 'quiet') : null].filter(Boolean)));
  }
  $('p-ai').replaceChildren(svg, h('label', { class: 'ol-slide' }, label, slide), sum, acts, out);
  draw();
  addEventListener('resize', () => { if (Math.min(720, svg.clientWidth) !== W) draw(); });
})();

// 3. Cybersecurity: a ZIP file with the wrong name, then letters stored as numbers (ASCII, in hexadecimal).
(() => {
  const KINDS = [['FF D8 FF', 'JPEG photo'], ['89 50 4E 47', 'PNG picture'], ['25 50 44 46', 'PDF document'], ['50 4B 03 04', 'ZIP, a packet with other files inside']];
  const box = $('p-cyb');
  const out = h('div', { class: 'ol-say' });
  const files = h('div', { class: 'ol-files', role: 'group', 'aria-label': 'How four kinds of file begin' }, ...KINDS.map(([b, n], i) => h('button', { type: 'button', onclick: (e) => {
    if (i !== 3) { out.replaceChildren(h('p', {}, `A ${n} begins with ${b}. Compare that with the start of holiday.jpg.`)); say(out.textContent); return; }
    e.currentTarget.classList.add('hit');
    files.querySelectorAll('button').forEach((x) => { x.disabled = true; });
    open();
  } }, h('code', {}, b), h('span', {}, n))));
  function open() {
    const reply = h('div', { class: 'ol-say' });
    const word = h('input', { type: 'text', maxlength: 12, autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false' });
    const done = () => {
      reply.className = 'ol-say yes';
      reply.replaceChildren(h('p', {}, h('b', {}, 'SATAY. You found your first flag.')),
        para('You checked what the file was, not what it was called. Harmful files are often sent under harmless names, so this check is a real one that security staff use.'),
        para('In a contest, nobody tells you which check to try. That is the hard part, and it is what practice teaches.'));
      say(reply.textContent);
    };
    const check = () => {
      const v = word.value.toUpperCase().replace(/FLAG|[^A-Z]/g, '');
      if (v === 'SATAY') return done();
      reply.className = 'ol-say';
      reply.replaceChildren(h('p', {}, v ? 'Not yet. Take one number at a time. Find 53 in the table first.' : 'Type the word that the five numbers make.'));
      say(reply.textContent);
    };
    const step = h('div', { tabindex: '-1' },
      h('p', {}, h('b', {}, 'Yes, it is a ZIP file.'), ' You rename it ', h('code', {}, 'holiday.zip'), ' and open it. Inside is a note with five numbers:'),
      h('p', {}, h('code', { class: 'ol-bytes' }, '53 41 54 41 59')),
      h('p', {}, 'A computer stores each letter as a number. Use the table to read the word. That word is the flag.'),
      h('ul', { class: 'ol-abc' }, ...[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map((c) => h('li', {}, h('b', {}, c), h('code', {}, c.charCodeAt(0).toString(16).toUpperCase())))),
      h('div', { class: 'ol-word' }, h('label', {}, 'The flag', word), btn('Check', check, 'go'), btn('Show me', () => { word.value = 'SATAY'; done(); }, 'quiet')), reply);
    word.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    out.replaceWith(step);
    step.focus({ preventScroll: true });
  }
  box.replaceChildren(files, out);
})();

// 4. Where to start. Each resource is written once, in R. PLAN picks three for each subject and starting point.
const R = {
  zero: ['Python from zero', 'python/', '23 short lessons on this site, one new idea at a time.'],
  bebras: ['Bebras Computing Challenge', 'https://bebras.simcc.org/register/', 'Short puzzles that need no programming. The next one is from 15 to 24 February 2027. It is free for MOE schools, so ask your teacher.'],
  algo: ['Algorithms, in our G3 course', 'g3/#topic-algorithms', 'How to search and sort, with working models and practice.'],
  cses: ['CSES Problem Set', 'https://cses.fi/problemset/', '400 problems, checked as soon as you send your program. Begin with "Weird Algorithm".'],
  usaco: ['USACO Guide', 'https://usaco.guide/', 'Lessons and problems for programming contests. Begin with Bronze.'],
  cpp: ['LearnCpp', 'https://www.learncpp.com/', 'C++ from the beginning. IOI recommends it, and some NOI tasks accept only C++.'],
  breaker: ['Past NOI problems on Codebreaker', 'https://codebreaker.xyz/group/noi', 'Problems from 2012 to 2026. Begin with a "Qualification Contest", which is the first round.'],
  book: ["Competitive Programmer's Handbook", 'https://cses.fi/book/book.pdf', 'A free book that covers most of what NOI needs.'],
  teach: ['Teach a computer your secret sign', './#try', 'A short activity on our front page. Teach an AI, fool it, then fix it.'],
  elements: ['Elements of AI', 'https://www.elementsofai.com/', 'Begin with "Introduction to AI". It needs no programming or difficult maths.'],
  noaip: ['SG NOAI Prep', 'https://computing.sg/noaip/', 'Study guides, quizzes and mock papers for NOAI. We made it, and the organisers do not endorse it.'],
  crash: ['Machine Learning Crash Course', 'https://developers.google.com/machine-learning/crash-course', 'Google\'s lessons and exercises on how machines learn.'],
  kaggle: ['Kaggle Learn', 'https://www.kaggle.com/learn', 'Short lessons in Python and machine learning that you do in the browser.'],
  noair: ['NOAI learning resources', 'https://noai.aisingapore.org/learning-resources/', 'The courses that AI Singapore suggests, from beginner to advanced.'],
  ioai: ['Past IOAI tasks and resources', 'https://ioai-official.org/resources/', 'Real tasks from 2024 to 2026. They are hard, so read one before you try to solve it.'],
  bandit: ['Bandit', 'https://overthewire.org/wargames/bandit/', 'A game for complete beginners. You type commands to find the way into each next level.'],
  ycep: ['Youth Cyber Exploration Programme', 'https://www.csa.gov.sg/our-programmes/talent-and-skills-development/sg-cyber-talent/sg-cyber-youth/youth-cyber-exploration-programme/', 'A boot camp for students who are new to cybersecurity. Join the mailing list to hear about 2027.'],
  sec: ['Security, in our G3 course', 'g3/#topic-security', 'Common attacks, and the ways to defend against them.'],
  cylab: ['CyLab Security Academy', 'https://picoctf.org/', 'Capture the Flag practice from Carnegie Mellon University. It used to be called picoCTF.'],
  blahaj: ['BlahajCTF', 'https://www.blahaj.sg/', 'A contest in Singapore with a training division for beginners. The last one was in December 2026.'],
  grey: ['NUS Greyhats', 'https://github.com/NUSGreyhats', 'Challenges from past contests, by a student group at NUS. NCO points to them for practice.'],
};
const SUBJECTS = { inf: ['Informatics', ['zero', 'bebras', 'algo', 'cses', 'usaco', 'cpp', 'breaker', 'book']], ai: ['AI', ['teach', 'elements', 'zero', 'noair', 'crash', 'kaggle', 'noaip', 'ioai']], cyb: ['Cybersecurity', ['bandit', 'zero', 'ycep', 'sec', 'cylab', 'blahaj', 'grey']] };
const NOW = { none: 'I have never programmed', some: 'I know some Python', able: 'I write programs on my own' };
const PLAN = {
  inf: { none: ['zero', 'bebras', 'algo'], some: ['algo', 'cses', 'usaco'], able: ['cpp', 'breaker', 'book'] },
  ai: { none: ['teach', 'elements', 'zero'], some: ['noaip', 'crash', 'kaggle'], able: ['noaip', 'noair', 'ioai'] },
  cyb: { none: ['bandit', 'zero', 'ycep'], some: ['bandit', 'cylab', 'blahaj'], able: ['cylab', 'blahaj', 'grey'] },
};
(() => {
  let sub = 'inf', now = 'none';
  const plan = h('div', { class: 'ol-path' });
  const group = (title, names, get, set) => {
    const row = h('div', { class: 'row', role: 'group', 'aria-label': title }, ...Object.entries(names).map(([k, n]) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(get() === k), onclick: (e) => { set(k); row.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget))); draw(); say('The three suggestions have changed.'); } }, n)));
    return h('div', {}, h('h3', {}, title), row);
  };
  const item = (k) => { const [n, u, t] = R[k]; return h('li', {}, h('a', { href: u }, n), t); };
  function draw() { plan.replaceChildren(h('h3', {}, `${SUBJECTS[sub][0]}: do these in order`), h('ol', {}, ...PLAN[sub][now].map(item))); }
  $('p-start').replaceChildren(h('div', { class: 'ol-ask' },
    group('Which subject?', Object.fromEntries(Object.entries(SUBJECTS).map(([k, v]) => [k, v[0]])), () => sub, (k) => { sub = k; }),
    group('What can you do now?', NOW, () => now, (k) => { now = k; })), plan);
  draw();
  $('p-lists').replaceChildren(...Object.entries(SUBJECTS).map(([k, [n, ids]]) => h('div', { class: k }, h('h4', {}, n), h('ul', {}, ...ids.map(item)))));
})();
