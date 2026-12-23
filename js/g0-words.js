// The G0 glossary: a short game, and a list of words that learners can try out. The words are in g0/words.js.
const wordById = (id) => WORDS.find((x) => x.id === id);
const placeOf = (id) => { const e = id.startsWith('ep-') ? TALES.flatMap((t) => t.episodes).find((x) => 'ep-' + x.id === id) : ALL.find((x) => x.id === id).l; return e.title || e.t; };

/* ---------- Small things to play with. Each one draws itself in `el`. ---------- */
const slide = (id, label, min, max, v, on) => h('label', { class: 'slide', for: 'wt-' + id }, h('span', {}, label), h('input', { id: 'wt-' + id, type: 'range', min, max, value: v, oninput: (e) => on(+e.target.value) }));
const switches = (el, n) => {
  const B = Array(n).fill(0);
  const out = para('');
  const row = h('p', { class: 'row bits' }, ...B.map((_, i) => btn('0', (e) => {
    B[i] ^= 1;
    e.currentTarget.textContent = B[i];
    e.currentTarget.setAttribute('aria-pressed', String(!!B[i]));
    draw();
  }, 'chip')));
  [...row.children].forEach((b, i) => { b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', n === 1 ? 'The bit' : `Bit worth ${2 ** (n - 1 - i)}`); });
  const draw = () => { out.innerHTML = rich(n === 1 ? (B[0] ? 'The bit is **1**. The lamp is on.' : 'The bit is **0**. The lamp is off.') : `These eight bits stand for the number **${parseInt(B.join(''), 2)}**. From left to right, they are worth 128, 64, 32, 16, 8, 4, 2 and 1.`); };
  draw();
  el.append(para(n === 1 ? 'Tap the bit to change it.' : 'Tap the bits. Can you make 65? What is the largest number?'), row, out);
};
const TOYS = {
  bit: (el) => switches(el, 1),
  byte: (el) => switches(el, 8),
  loop(el) {
    const out = para('', 'beats');
    const draw = (n) => { out.textContent = `repeat ${n}: ` + 'clap '.repeat(n); };
    el.append(slide('loop', 'How many times should it repeat?', 1, 12, 4, draw), out);
    draw(4);
  },
  condition(el) {
    const out = para('');
    const draw = (t) => { out.innerHTML = rich(`The temperature is ${t} °C. Is "temperature > 31" true? **${t > 31 ? 'True' : 'False'}**, so the program shows ${t > 31 ? 'a sun' : 'a water drop'}.`); };
    el.append(slide('cond', 'Change the temperature', 26, 36, 30, draw), out);
    draw(30);
  },
  variable(el) {
    let v = 0;
    const out = para('');
    const set = (x) => { v = x; out.innerHTML = rich(`score holds **${v}**`); };
    el.append(h('p', { class: 'row' }, btn('Add 1 to score', () => set(v + 1), 'chip'), btn('Add 5 to score', () => set(v + 5), 'chip'), btn('Set score to 0', () => set(0), 'chip')), out);
    set(0);
  },
  boundary(el) {
    const out = para('');
    const draw = (t) => { out.innerHTML = rich(`At ${t}, a rule that says **33 and above** gives **${t >= 33 ? 'high' : 'not high'}**. A rule that says **above 33** gives **${t > 33 ? 'high' : 'not high'}**.${t === 33 ? ' Here the two rules do not agree.' : ''}`); };
    el.append(para('Find the number where the two rules do not agree.'), slide('bound', 'Change the reading', 30, 36, 31, draw), out);
    draw(31);
  },
  pixel(el) {
    const c = h('canvas', { width: 256, height: 256, role: 'img' });
    const out = para('');
    const draw = (k) => {
      const n = 2 ** k;
      const x = c.getContext('2d');
      const s = 256 / n;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const a = (i + 0.5) / n - 0.5;
        const b = (j + 0.5) / n - 0.5;
        const r = Math.hypot(a, b);
        const eye = Math.hypot(Math.abs(a) - 0.16, b + 0.1) < 0.055;
        const smile = b > 0.06 && r > 0.23 && r < 0.3;
        x.fillStyle = r > 0.46 ? '#17325c' : eye || smile ? '#14233b' : '#ffc02e';
        x.fillRect(i * s, j * s, s, s);
      }
      c.setAttribute('aria-label', `A smiling face made of ${n} by ${n} pixels`);
      out.innerHTML = rich(`${n} by ${n} pixels. That is **${(n * n).toLocaleString('en')}** pixels in the picture.`);
    };
    el.append(slide('pix', 'Change the number of pixels', 2, 7, 4, draw), c, out);
    draw(4);
  },
  rgb(el) {
    const V = [255, 192, 46];
    const box = h('div', { class: 'wcol', role: 'img' });
    const out = para('');
    const draw = () => { box.style.background = `rgb(${V.join(',')})`; box.setAttribute('aria-label', `The colour ${V.join(', ')}`); out.innerHTML = rich(`This colour is **(${V.join(', ')})**.`); };
    el.append(para('Can you make white? Can you make purple?'), ...['Red', 'Green', 'Blue'].map((n, i) => slide('rgb' + i, n, 0, 255, V[i], (v) => { V[i] = v; draw(); })), box, out);
    draw();
  },
  unicode(el) {
    const out = para('');
    const inp = h('input', { id: 'wt-uni', type: 'text', value: 'Aa字🙂', maxlength: 12, autocomplete: 'off', oninput: () => draw() });
    const draw = () => { out.textContent = [...inp.value].map((c) => `${c === ' ' ? '(space)' : c} is ${c.codePointAt(0)}`).join(', ') || 'Type something.'; };
    el.append(h('p', { class: 'row' }, h('label', { for: 'wt-uni' }, 'Type letters or emoji'), inp), out);
    draw();
  },
  sample(el) {
    let n = 0;
    let got = 0;
    const out = para('Out of 100 sweets in the jar, some are red. Take a few and make a guess.');
    const take = (k) => { for (let i = 0; i < k; i++) { n++; if (Math.random() < 0.3) got++; } out.innerHTML = rich(`You looked at **${n}** sweets, and **${got}** were red. So your guess is about **${Math.round((100 * got) / n)}** red sweets out of 100.${n >= 200 ? ' The real number is 30.' : ''}`); };
    el.append(h('p', { class: 'row' }, btn('Take 5 sweets', () => take(5), 'chip'), btn('Take 100 sweets', () => take(100), 'chip'), btn('Start again', () => { n = got = 0; out.textContent = 'Take a few and make a guess.'; }, 'chip')), para('You look at one sweet at a time and put it back.', 'small'), out);
  },
  shift(el) {
    let k = 3;
    const out = para('');
    const inp = h('input', { id: 'wt-shift', type: 'text', value: 'CAT', maxlength: 24, autocomplete: 'off', oninput: () => draw() });
    const draw = () => { out.textContent = `With a shift of ${k}, it becomes: ` + inp.value.toUpperCase().replace(/[A-Z]/g, (c) => String.fromCharCode(((c.charCodeAt(0) - 65 + k) % 26) + 65)); };
    el.append(h('p', { class: 'row' }, h('label', { for: 'wt-shift' }, 'Your message'), inp), slide('key', 'Change the key', 1, 25, k, (v) => { k = v; draw(); }), out);
    draw();
  },
};

/* ---------- Yes or no: is this an example of the word? ---------- */
function wordCases(x) {
  const left = new Set(x.is);
  return h('ul', { class: 'wcases' }, ...shuffle([...x.is]).map((c) => {
    const fb = feedback();
    const ask = [['Yes', 1], ['No', 0]].map(([t, v]) => btn(t, (e) => {
      ask.forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      fb[v === c[1] ? 'good' : 'hmm']((c[1] ? '**Yes.** ' : '**No.** ') + c[2]);
      if (v !== c[1]) missed('w:' + x.id, 1);
      left.delete(c);
      if (!left.size) { store.s.done['word-' + x.id] = 1; store.save(); }
    }, 'chip'));
    ask.forEach((b) => b.setAttribute('aria-pressed', 'false'));
    return h('li', {}, para(c[0]), h('p', { class: 'row', role: 'group', 'aria-label': 'Does it fit the word?' }, ...ask), fb);
  }));
}
function wordCard(x) {
  const inside = h('div', { hidden: true, id: 'wi-' + x.id });
  const b = btn('Try it', () => open(inside.hidden), 'chip');
  b.setAttribute('aria-controls', 'wi-' + x.id);
  b.setAttribute('aria-label', 'Try it: ' + x.w);
  const open = (on) => {
    if (on && !inside.firstChild) {
      const toy = h('div', { class: 'wtoy' });
      if (x.toy) { toy.append(h('h4', {}, 'Play with it')); TOYS[x.toy](toy); }
      const key = 'word-' + x.id;
      inside.append(...[x.toy ? toy : null, h('h4', {}, 'Does it fit the word?'), wordCases(x),
        h('label', { class: 'saybox', for: 'n-' + key }, h('b', {}, 'Explain it in your own words, or give your own example'), h('textarea', { id: 'n-' + key, rows: 2, maxlength: 400, oninput: (e) => { store.s.notes[key] = e.target.value; store.save(); } }, store.s.notes[key] || '')),
        para(`Saved in your ${BOOK}.`, 'small'),
        h('p', { class: 'small' }, 'You can find this word in: ', ...x.at.flatMap((p, i) => [i ? ', ' : '', h('a', { href: '#' + p }, placeOf(p))]))].filter(Boolean));
    }
    inside.hidden = !on;
    b.setAttribute('aria-expanded', String(on));
    b.textContent = on ? 'Close' : 'Try it';
  };
  b.setAttribute('aria-expanded', 'false');
  const el = h('li', { class: 'wcard', id: 'w-' + x.id }, h('h3', { tabindex: '-1' }, x.w), para(x.m), para('**For example:** ' + x.eg), x.also ? para(x.also, 'small') : null, h('p', { class: 'row' }, b), inside);
  el.open = open;
  return el;
}
const toWord = (id) => { const el = document.getElementById('w-' + id); if (!el) return; el.open(true); el.scrollIntoView(); el.querySelector('h3').focus({ preventScroll: true }); };

/* ---------- Which word? Words that the learner has not found yet come first. ---------- */
function whichWord() {
  const N = 5;
  const box = h('div', { class: 'flash g0-body' });
  const start = () => {
    const mixed = shuffle([...WORDS]);
    const turn = [...mixed.filter((x) => !store.s.done['found-' + x.id]), ...mixed.filter((x) => store.s.done['found-' + x.id])].slice(0, N);
    let i = 0;
    let first = 0;
    const next = () => {
      if (i === N) {
        box.replaceChildren(h('p', { class: 'ask', tabindex: '-1' }, `You found ${first} of ${N} words on the first try.`), first < N ? para('Look for the others in the list below, and try them out.') : para('Now try to explain one of them to a friend, without saying the word.'), h('p', { class: 'row' }, btn('Play again', () => { start(); box.querySelector('.ask').focus(); }, 'go')));
        return;
      }
      const x = turn[i];
      const fb = feedback();
      let tries = 0;
      const on = h('p', { class: 'row', hidden: true }, btn(i === N - 1 ? 'See how it went' : 'Next word', () => { i++; next(); box.querySelector('.ask').focus(); }, 'go'));
      const opts = shuffle([x, ...shuffle(WORDS.filter((y) => y.g === x.g && y !== x)).slice(0, 3)]);
      box.replaceChildren(para(`Word ${i + 1} of ${N}`, 'small'), h('p', { class: 'ask', tabindex: '-1' }, x.m), h('div', { class: 'choices' }, ...opts.map((y) => btn(y.w, (e) => {
        e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
        if (y === x) {
          if (!tries) { first++; store.s.done['found-' + x.id] = 1; store.save(); }
          fb.good(`Yes, this is **${x.w}**. For example: ${x.eg}`);
          e.currentTarget.parentNode.querySelectorAll('button').forEach((b) => { b.disabled = true; });
          on.hidden = false;
        } else {
          if (!tries) missed('w:' + x.id, 0);
          fb.hmm(`**${y.w}** means something else: ${y.m.replace(/^./, (c) => c.toLowerCase())} Try again.`);
        }
        tries++;
      }, 'choice'))), fb, on);
    };
    next();
  };
  start();
  return box;
}
function wordsPage() {
  let g = -1;
  const list = h('ul', { class: 'wlist' }, ...[...WORDS].sort((a, b) => a.w.localeCompare(b.w)).map((x) => Object.assign(wordCard(x), { x })));
  const none = h('p', { hidden: true, role: 'status' }, 'No words match. Try fewer letters.');
  const show = () => {
    const f = inp.value.trim().toLowerCase();
    let n = 0;
    [...list.children].forEach((el) => { const x = el.x; el.hidden = !((g < 0 || x.g === g) && [x.w, x.m, x.also || ''].join(' ').toLowerCase().includes(f)); n += !el.hidden; });
    none.hidden = !!n;
  };
  const inp = h('input', { type: 'text', id: 'find', autocomplete: 'off', oninput: show });
  const tabs = h('p', { class: 'row', role: 'group', 'aria-label': 'Choose a group of words' }, ...['All', ...WORDGROUPS].map((t, i) => { const b = btn(t, () => { g = i - 1; [...tabs.children].forEach((c) => c.setAttribute('aria-pressed', String(c === b))); show(); }, 'chip'); b.setAttribute('aria-pressed', String(!i)); return b; }));
  return [band('', h('h1', {}, 'Glossary'), para(`Here are ${WORDS.length} computing words from the lessons and stories. Read what a word means, then try it out.`, 'lead'),
    h('h2', { class: 'gap' }, 'Which word is it?'), para('Read the meaning and find the word. There are 5 in each round.'), whichWord(),
    h('h2', { class: 'gap' }, 'All the words'), h('p', { class: 'row' }, h('label', { for: 'find' }, 'Find a word'), inp), tabs, none, list)];
}
// The words of one lesson or episode, at its end.
function wordStrip(id) {
  const W = WORDS.filter((x) => x.at.includes(id));
  return W.length ? h('section', { class: 'wstrip', 'aria-label': 'Words from this page' }, h('h3', {}, 'Words from this page'), ...W.map((x) => h('details', {}, h('summary', {}, x.w), para(x.m), para('**For example:** ' + x.eg), h('p', {}, h('a', { href: '#words/' + x.id }, 'Try it in the glossary'))))) : null;
}
// In the learner's book: the words that they have explained.
function ownWords() {
  const W = WORDS.filter((x) => (store.s.notes['word-' + x.id] || '').trim());
  return band('ownbook', h('h2', {}, 'Computing words, explained by me'), W.length ? h('dl', { class: 'saidlist' }, ...W.flatMap((x) => [h('dt', {}, h('a', { href: '#words/' + x.id }, x.w)), h('dd', {}, store.s.notes['word-' + x.id])])) : h('p', {}, 'Nothing here yet. Choose a word in the ', h('a', { href: '#words' }, 'glossary'), ' and explain it in your own words.'));
}
