// The G0 course: pages, and the interactives that only G0 uses. Content is in g0/units.js.
const main = document.getElementById('main');
const band = (cls, ...kids) => h('section', { class: 'band ' + cls }, h('div', { class: 'wrap' }, ...kids));
const ALL = G0.flatMap((u) => u.lessons.map((l, i) => ({ u, l, i, id: `${u.id}-${i + 1}` })));
const moreOf = (l) => [].concat(l.more || []);
const labsOf = (l) => [l, ...moreOf(l)];
const isDone = (x) => labsOf(x.l).every((_, k) => store.s.done[`${x.id}:${k}`]);

/* ---------- Beats ---------- */
const DRUM = 300; // high enough for a phone speaker
let player = 0;
const hush = () => { clearInterval(player); player = 0; };
// Plays a pattern of 1s and 0s. each(i, hit) is called on every beat, and end() after the last one.
function play(bits, each, end, gap = 320) {
  hush();
  let i = 0;
  const step = () => {
    if (i >= bits.length) { hush(); if (end) end(); return; }
    if (bits[i] === '1') beep(DRUM);
    each(i, bits[i] === '1');
    i++;
  };
  step();
  player = setInterval(step, gap);
}
// A row of boxes that the learner fills in. Returns { el, get, set, light, dark }.
function beatRow(n, onchange) {
  let bits = '0'.repeat(n);
  const cells = Array.from({ length: n }, (_, i) => h('button', { type: 'button', class: 'beat', onclick: () => { api.set(bits.slice(0, i) + (bits[i] === '1' ? '0' : '1') + bits.slice(i + 1)); if (onchange) onchange(); } }));
  const api = {
    el: h('div', { class: 'beats', role: 'group', 'aria-label': `${n} beats` }, ...cells),
    get: () => bits,
    set(b) { bits = b; cells.forEach((c, i) => { const on = b[i] === '1'; c.setAttribute('aria-pressed', String(on)); c.setAttribute('aria-label', `Beat ${i + 1}: ${on ? 'strike' : 'rest'}`); c.replaceChildren(h('small', {}, String(i + 1)), h('i', { 'aria-hidden': 'true' })); }); },
    light(i) { cells.forEach((c, k) => c.classList.toggle('now', k === i)); },
    dark() { api.light(-1); },
  };
  api.set(bits);
  return api;
}
const lampOf = () => {
  const el = h('div', { class: 'lamp', 'aria-hidden': 'true' }, h('i'), h('span'));
  return { el, on(i, hit) { el.classList.toggle('hit', hit); el.lastChild.textContent = `Beat ${i + 1}`; if (hit) setTimeout(() => el.classList.remove('hit'), 170); }, off() { el.classList.remove('hit'); el.lastChild.textContent = ''; } };
};
const wrongBeats = (a, b) => [...a].map((x, i) => (x === b[i] ? 0 : i + 1)).filter(Boolean);
const listOf = (a) => (a.length === 1 ? `beat ${a[0]}` : `beats ${a.slice(0, -1).join(', ')} and ${a.at(-1)}`);

// Listen to a pattern, then write it. d: { rounds: [bits] }
USE.echo = (root, d, done) => {
  let r = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const lamp = lampOf();
  const row = beatRow(8, () => fb.clear());
  const title = () => { ask.innerHTML = rich(r < d.rounds.length ? `**Rhythm ${r + 1} of ${d.rounds.length}.** Listen, then fill in the strikes.` : '**All the rhythms are written.** Make up your own, and play it.'); };
  const check = btn('Check my steps', () => {
    if (r >= d.rounds.length) return fb.good('This one is yours. There is nothing to check.');
    const bad = wrongBeats(row.get(), d.rounds[r]);
    if (bad.length) return fb.hmm(`${8 - bad.length} of 8 beats match. Listen again, and look at ${listOf(bad.slice(0, 1))} first.`);
    fb.good(['Exact. Anyone can play this from your boxes.', 'Two strikes next to each other sound fast. You wrote down the difference.', 'That one has uneven gaps, and it is the hardest to say in words.'][r]);
    r++;
    if (r === d.rounds.length) done(); else row.set('00000000');
    title();
  }, 'chip');
  root.append(ask, h('p', { class: 'row' }, btn('Listen', () => { row.dark(); play(d.rounds[Math.min(r, d.rounds.length - 1)], (i, hit) => lamp.on(i, hit), () => lamp.off()); }, 'go'), lamp.el), row.el,
    h('p', { class: 'row' }, btn('Play my boxes', () => { lamp.off(); play(row.get(), (i) => row.light(i), row.dark); }, 'chip'), check), fb);
  title();
};

// The same message under two codes. d: { rounds: [[bits, which digit means strike]] }
USE.codes = (root, d, done) => {
  let r = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const msg = h('p', { class: 'bits' });
  const row = beatRow(8, () => fb.clear());
  const real = (x) => [...x[0]].map((b) => (+b === x[1] ? '1' : '0')).join('');
  const show = () => {
    const x = d.rounds[Math.min(r, d.rounds.length - 1)];
    ask.innerHTML = rich(r < d.rounds.length ? `**Message ${r + 1} of ${d.rounds.length}.** In this group, **${x[1]} is a strike** and ${1 - x[1]} is a rest.` : '**All messages read.** The bits never told you which code to use. The people did.');
    msg.textContent = x[0];
    msg.setAttribute('aria-label', 'Message: ' + [...x[0]].join(' '));
  };
  root.append(ask, msg, row.el, h('p', { class: 'row' }, btn('Check', () => {
    if (r >= d.rounds.length) return;
    const x = d.rounds[r];
    const bad = wrongBeats(row.get(), real(x));
    if (bad.length === 8) return fb.hmm('Every beat is the opposite of what it should be. You used the other group\'s code.');
    if (bad.length) return fb.hmm(`Look again at ${listOf(bad)}. In this group, which digit is a strike?`);
    fb.good(['Now the other group receives exactly the same bits.', 'The same eight bits, and a different rhythm. Nothing was sent wrongly. Only the code was different.', 'You can now read either code.'][r]);
    r++;
    if (r === d.rounds.length) done(); else row.set('00000000');
    show();
  }, 'go'), btn('Play my boxes', () => play(row.get(), (i) => row.light(i), row.dark), 'chip')), fb);
  show();
};

// Turn a small program of drum, rest and repeat into beats.
const beatsOf = (L) => L.map(([op, n, inner]) => (op === 'drum' ? '1' : op === 'rest' ? '0' : beatsOf(inner).repeat(n))).join('');
// Drawn with the blocks of Scratch's Music extension.
const beatBlocks = (script) => {
  const one = ([op, a, inner]) => (op === 'repeat' ? h('div', { class: 'bk c-control' }, h('div', { class: 'bk-h' }, 'repeat', h('b', {}, String(a))), h('div', { class: 'bk-in' }, ...inner.map(one)))
    : h('div', { class: 'bk c-ext' }, h('div', { class: 'bk-h' }, ...(op === 'drum' ? ['play drum', h('b', { class: 'dd' }, '(14) Conga'), 'for'] : ['rest for']), h('b', {}, '1'), 'beats')));
  return h('div', { class: 'script ro' }, h('div', { class: 'bk hat c-event' }, h('div', { class: 'bk-h' }, ...layout('when ⚑ clicked')), h('div', { class: 'bk-in' }, ...script[1].map(one))));
};
// Predict the beats of a program, then run it. d: { rounds: [script] }
USE.read = (root, d, done) => {
  let r = 0;
  let checked = false;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const code = h('div');
  const row = beatRow(8, () => { fb.clear(); });
  const out = h('div', { class: 'beats ran', 'aria-hidden': 'true' });
  const go = btn('Check my prediction', () => {
    if (checked) { r++; if (r < d.rounds.length) show(); return; }
    const want = beatsOf(d.rounds[r][1]);
    const guess = row.get();
    if (guess === '00000000') return fb.hmm('Predict first. Fill in every beat that you think will be a strike.');
    go.disabled = true;
    out.replaceChildren(...[...want].map((b, i) => h('span', { class: 'beat' }, h('small', {}, String(i + 1)))));
    play(want, (i, hit) => { row.light(i); if (hit) out.children[i].classList.add('on'); }, () => {
      row.dark();
      go.disabled = false;
      const bad = wrongBeats(guess, want);
      if (bad.length) return fb.hmm(`The program did something different at ${listOf(bad)}. The lower row shows what it played. Read the blocks again, correct your boxes, then check.`);
      fb.good(['Your prediction was right. The program did each block once, in order.', 'Right. Two blocks in a loop made eight beats.', 'Right. The loop ran twice, and then the program carried on below it.'][r]);
      checked = true;
      go.textContent = 'Next program';
      if (r === d.rounds.length - 1) { go.hidden = true; ask.innerHTML = rich('**All three programs read.**'); done(); }
    });
  }, 'go');
  const show = () => {
    checked = false;
    go.textContent = 'Check my prediction';
    ask.innerHTML = rich(`**Program ${r + 1} of ${d.rounds.length}.** What will it play?`);
    code.replaceChildren(beatBlocks(d.rounds[r]));
    row.set('00000000');
    out.replaceChildren();
    fb.clear();
  };
  root.append(h('div', { class: 'split' }, code, h('div', {}, ask, row.el, out, h('p', { class: 'row' }, go), fb)));
  show();
};

// Two parts of different lengths. d: { goals: [[a, b]] }
USE.meet = (root, d, done, id) => {
  let g = 0;
  let a = 4;
  let b = 6;
  const N = 24;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const lcm = (x, y) => { let k = x; while (k % y) k += x; return k; };
  const cells = Array.from({ length: N + 1 }, (_, i) => h('li', {}, h('small', {}, String(i)), h('i'), h('i')));
  const strip = h('ol', { class: 'meet', 'aria-label': 'Beats 0 to 24' }, ...cells);
  const clear = () => cells.forEach((c) => { c.className = ''; });
  const show = (i) => { const c = cells[i]; c.classList.toggle('a', i % a === 0); c.classList.toggle('b', i % b === 0); c.classList.add('now'); if (i) cells[i - 1].classList.remove('now'); };
  const pickN = (label, now, set) => h('label', {}, label + ' ', h('select', { onchange: (e) => { set(+e.target.value); hush(); clear(); } }, ...[2, 3, 4, 5, 6, 7, 8].map((n) => h('option', { value: n, selected: n === now }, `every ${n} beats`))));
  const A = pickN('Part one strikes', a, (v) => { a = v; });
  const B = pickN('Part two strikes', b, (v) => { b = v; });
  const inp = h('input', { type: 'text', inputmode: 'numeric', id: 'meet-' + id, size: 4, autocomplete: 'off' });
  const title = () => {
    if (g < d.goals.length) {
      [a, b] = d.goals[g];
      A.querySelector('select').value = a;
      B.querySelector('select').value = b;
      ask.innerHTML = rich(`**Pair ${g + 1} of ${d.goals.length}.** One part strikes every **${a}** beats and the other every **${b}**. They start together at 0. At which beat do they next strike together?`);
    } else ask.innerHTML = rich('**All three found.** Now choose any two numbers, predict, and press Play.');
  };
  root.append(ask, h('p', { class: 'row' }, h('label', { for: inp.id }, 'My prediction: beat'), inp, btn('Check', () => {
    if (g >= d.goals.length) { const n = lcm(a, b); return +inp.value === n ? fb.good(`Yes, beat ${n}.`) : fb.hmm(`Not ${inp.value || 'yet'}. Press Play and watch${n > N ? '. This pair meets after the end of the strip' : ''}.`); }
    const [x, y] = d.goals[g];
    const v = +inp.value;
    if (!v) return fb.hmm('Type a number first. A wrong prediction is useful too.');
    if (v !== lcm(x, y)) return fb.hmm(v % x && v % y ? `Neither part strikes on beat ${v}. Count in ${x}s, and then in ${y}s.` : v % x || v % y ? `Only one part strikes on beat ${v}.` : `They do meet on beat ${v}, but they also met before that.`);
    fb.good(`Yes. ${v} is the first number in both the ${x} times table and the ${y} times table.${g === 2 ? ' 6 × 8 is 48, but they meet much earlier, because 6 and 8 are both even.' : ''}`);
    g++;
    inp.value = '';
    clear();
    if (g === d.goals.length) done();
    title();
  }, 'go')), h('p', { class: 'row meetset' }, A, B, btn('Play', () => {
    clear();
    hush();
    let i = 0;
    const step = () => { if (i > N) { hush(); cells[N].classList.remove('now'); return; } show(i); if (i % a === 0) beep(DRUM); if (i % b === 0) beep(480); i++; };
    step();
    player = setInterval(step, 260);
  }, 'chip')), strip, h('p', { class: 'small' }, 'The upper mark is part one, and the lower mark is part two. A box with a border is a beat where they meet.'), fb);
  title();
};

// Compose sixteen beats and write notes for a stranger. Saved with the learner's work.
USE.compose = (root, d, done, id) => {
  const key = 'piece';
  const v = Object.assign({ bits: '0'.repeat(16), code: '', speed: '', times: '' }, store.s.notes[key]);
  const fb = feedback();
  const bits = h('p', { class: 'bits' });
  const keep = () => { v.bits = row.get(); store.s.notes[key] = v; store.save(); bits.textContent = v.bits.slice(0, 8) + ' ' + v.bits.slice(8); };
  const row = beatRow(16, keep);
  row.set(v.bits);
  const field = (k, label, eg) => h('label', { for: `c-${k}` }, h('b', {}, label), h('input', { type: 'text', id: `c-${k}`, value: v[k], placeholder: eg, autocomplete: 'off', oninput: (e) => { v[k] = e.target.value; keep(); } }));
  root.append(row.el, bits, h('p', { class: 'row' }, btn('Play', () => play(row.get(), (i) => row.light(i), row.dark), 'go')),
    h('div', { class: 'kit' }, field('code', 'What do 1 and 0 mean?', '1 is ... and 0 is ...'), field('speed', 'How fast?', 'One beat for each ...'), field('times', 'How many times, and how does it end?', 'Play it ... times, then ...')),
    h('p', { class: 'row' }, btn('Is it ready for a stranger?', () => {
      const n = v.bits.split('1').length - 1;
      if (n < 3) return fb.hmm('Your piece needs at least three strikes.');
      const miss = [['code', 'what 1 and 0 mean'], ['speed', 'how fast to play'], ['times', 'how many times to play it, and how to end']].filter(([k]) => v[k].trim().length < 3).map((x) => x[1]);
      if (miss.length) return fb.hmm(`A stranger would still have to guess ${miss.join(', and ')}.`);
      fb.good('Nothing important is missing. Now the real test: give it to someone, and watch without helping. It is saved in your ' + BOOK + '.');
      done();
    }, 'chip')), fb);
  keep();
};

/* ---------- A message from a bus to a sign ---------- */
USE.netout = (root, d, done) => {
  const P = [['radio', 'Bus radio', 'It sends out where the bus is.'], ['mast', 'Mobile mast', 'It picks up the radio signal.'], ['router', 'Router', 'It passes the message towards the right computer.'], ['server', 'Server', 'It works out the arrival time, and answers every sign.']];
  const on = { radio: 1, mast: 1, router: 1, server: 1, spare: 0, signA: 1, signB: 1 };
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const line = h('div', { class: 'path' });
  const out = h('p', { class: 'small', role: 'status' });
  const goals = [
    { q: 'Leave every part on, and send the message.', ok: (R) => R.A && R.B, hint: 'Turn every part on first.', why: 'The message passed through four parts before it reached the two signs.' },
    { q: 'Make **only Sign B** go dark. Turn off one part.', ok: (R, off) => R.A && !R.B && off === 1, hint: 'Which part is used by Sign B and by nothing else?', why: 'A fault in one sign affects one sign.' },
    { q: 'Let the message get **past the router**, but make **both** signs go dark. Turn off one part.', ok: (R, off) => R.stop === 'server' && off === 1, hint: 'Which part comes after the router, and is shared by both signs?', why: 'The bus, the mast and the router all did their jobs. Both signs still failed, because they share one server.' },
    { q: 'Keep the main server off. Make both signs work again.', ok: (R) => !on.server && R.A && R.B, hint: 'Is there a part that is waiting to be used?', why: 'A spare that takes over is called a **backup**. It costs money every day, so people must decide what is worth protecting.' },
  ];
  let g = 0;
  const title = () => { ask.innerHTML = rich(g < goals.length ? `**Task ${g + 1} of ${goals.length}.** ${goals[g].q}` : '**All tasks complete.** Turn parts off and explain each result to a partner.'); };
  const part = (k, name, what) => h('button', { type: 'button', class: 'part', 'data-k': k, 'aria-pressed': String(!!on[k]), onclick: (e) => { on[k] = on[k] ? 0 : 1; const b = e.currentTarget; b.setAttribute('aria-pressed', String(!!on[k])); b.querySelector('em').textContent = on[k] ? 'On' : 'Off'; reset(); } }, h('b', {}, name), h('span', {}, what), h('em', {}, on[k] ? 'On' : 'Off'));
  const reset = () => { root.querySelectorAll('.part').forEach((p) => p.classList.remove('lit', 'stop')); out.textContent = ''; fb.clear(); };
  line.append(...P.slice(0, 3).map((p) => part(...p)), h('div', { class: 'pair' }, part(...P[3]), part('spare', 'Spare server', 'It takes over if the main one is off.')), h('div', { class: 'pair' }, part('signA', 'Sign A', 'At Kaya\'s stop.'), part('signB', 'Sign B', 'At the next stop.')));
  let busy = false;
  const send = btn('Send the message', async () => {
    if (busy) return;
    busy = true;
    reset();
    const mark = (k, c) => root.querySelector(`[data-k=${k}]`).classList.add(c);
    let stop = '';
    for (const k of ['radio', 'mast', 'router', 'server']) {
      if (on[k]) mark(k, 'lit'); else if (k === 'server' && on.spare) mark('spare', 'lit'); else { mark(k, 'stop'); stop = k; break; }
      await wait(380);
    }
    const R = { stop, A: !stop && on.signA, B: !stop && on.signB };
    if (!stop) for (const k of ['signA', 'signB']) mark(k, on[k] ? 'lit' : 'stop');
    out.textContent = stop ? `The message stopped at the ${P.find((p) => p[0] === stop)[1].toLowerCase()}. Both signs show nothing new.` : `Sign A ${on.signA ? 'shows "3 min"' : 'is dark'}. Sign B ${on.signB ? 'shows "5 min"' : 'is dark'}.`;
    busy = false;
    if (g >= goals.length) return;
    const off = ['radio', 'mast', 'router', 'server', 'signA', 'signB'].filter((k) => !on[k]).length;
    if (goals[g].ok(R, off)) { fb.good(goals[g].why); g++; title(); if (g === goals.length) done(); } else fb.hmm(goals[g].hint);
  }, 'go');
  root.append(ask, line, h('p', { class: 'row' }, send), out, fb);
  title();
};

/* ---------- A written rule against a learner ---------- */
USE.arrive = (root, d, done, id) => {
  const DAYS = [
    { n: 'Dry school day', k: 'dry', real: 11, why: 'Both said 10, and the bus took 11. On an ordinary day, a simple rule is good enough.' },
    { n: 'Rainy school day', k: 'rain', real: 17, why: 'The rule cannot notice rain. The learner had three rainy examples, so it was closer.' },
    { n: 'Public holiday', k: 'hol', real: 8, why: 'The learner had **no** examples of a holiday. It used the average of all the days that it had, and was further away than the rule.' },
  ];
  const past = { dry: [10, 11, 9, 10], rain: [15, 17, 16], hol: [] };
  const NAME = { dry: 'Dry school days', rain: 'Rainy school days', hol: 'Public holidays' };
  const avg = (L) => Math.round(L.reduce((a, b) => a + b, 0) / L.length);
  const learn = (k) => avg(past[k].length ? past[k] : Object.values(past).flat());
  let now = 0;
  const seen = new Set();
  let end = false;
  const fb = feedback();
  const mem = h('ul', { class: 'mem' });
  const view = h('div', { class: 'versus', role: 'status' });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Kind of morning' });
  const ask = h('p', { class: 'ask' });
  const guess = h('p', { class: 'row' });
  const teach = h('p', { class: 'row', hidden: true }, btn('Give it three holiday journeys: 8, 7 and 9 minutes', () => { past.hol = [8, 7, 9]; teach.hidden = true; now = 2; end = true; draw(); reveal(); fb.good('Now the learner says 8. Nobody rewrote its instructions. Only its **examples** changed.'); ask.innerHTML = rich('**You taught it.** Look at the other mornings again if you like.'); done(); }, 'go'));
  const draw = () => {
    seg.replaceChildren(...DAYS.map((x, i) => h('button', { type: 'button', 'aria-pressed': String(i === now), onclick: () => { now = i; fb.clear(); draw(); } }, x.n)));
    mem.replaceChildren(...Object.entries(past).map(([k, L]) => h('li', { class: k === DAYS[now].k ? 'use' : '' }, h('b', {}, NAME[k] + ': '), L.length ? L.map((n) => n + ' min').join(', ') : 'no examples')));
    view.replaceChildren();
    if (end) return reveal();
    guess.replaceChildren(h('span', {}, 'Which will be closer?'), ...['The rule', 'The learner', 'They will be equal'].map((t, i) => btn(t, () => { reveal(); const x = DAYS[now]; const a = Math.abs(10 - x.real); const b = Math.abs(learn(x.k) - x.real); const win = a < b ? 0 : b < a ? 1 : 2; seen.add(now); fb[win === i ? 'good' : 'hmm'](`${win === i ? 'You predicted it.' : 'A useful surprise.'} ${x.why}`); if (seen.size === 3 && !past.hol.length) { ask.innerHTML = rich('**You have seen all three mornings.** The learner failed on the holiday. How could you help it, without writing a rule?'); teach.hidden = false; } }, 'chip')));
  };
  const reveal = () => {
    const x = DAYS[now];
    const bar = (t, n, c) => h('div', { class: c || '' }, h('span', {}, t), h('div', { 'aria-hidden': 'true' }, h('i', { style: `width:${n * 5}%` })), h('b', {}, n + ' min'));
    guess.replaceChildren();
    view.replaceChildren(bar('The rule: 5 stops × 2', 10), bar('The learner', learn(x.k)), bar('What really happened', x.real, 'real'));
  };
  ask.innerHTML = rich('Predict which one will be closer on **each** kind of morning. Then see what happened.');
  root.append(h('p', {}, h('b', {}, 'What the learner remembers')), mem, ask, seg, guess, view, fb, teach);
  draw();
};

/* ---------- The heat flowchart. d: { days: [{ t, a }] } ---------- */
const HEATQ = [['Is anyone', 'unwell?', 'stop', 'Stop. Get help.'], ['Is the level', 'high?', 'shade', 'Move somewhere cool.'], ['Is the level', 'moderate?', 'rest', 'Play, with more rest.']];
// The sample heat rule as a drawing. to: the box where the path ends, if it is to be lit.
function flowSvg(to) {
  const Q = HEATQ;
  const k = Q.findIndex((q) => q[2] === to);
  const last = to === 'play' ? 3 : k;
  const hot = (n) => (to && n <= last ? ' class="hot"' : '');
  return `<svg viewBox="0 0 440 530" role="img" aria-label="Flowchart. Is anyone unwell? If yes, stop and get help. If no, is the level high? If yes, move somewhere cool. If no, is the level moderate? If yes, play with more rest. If no, play."><path d="M110 34V50" class="wire"/><rect x="60" y="4" width="100" height="32" rx="16" class="cap"/><text x="110" y="26">Start</text>${Q.map((q, n) => { const y = 105 + n * 140; const yes = to === q[2]; return `<g${hot(n)}><path d="M110 ${y - 55}L212 ${y}L110 ${y + 55}L8 ${y}Z" class="dia"/><text x="110" y="${y - 3}">${q[0]}</text><text x="110" y="${y + 17}">${q[1]}</text></g><g${yes ? ' class="hot"' : ''}><path d="M212 ${y}H256" class="wire"/><text x="233" y="${y - 8}">Yes</text><rect x="256" y="${y - 25}" width="180" height="50" rx="6" class="act"/><text x="346" y="${y + 6}">${q[3]}</text></g><g${to && n < last ? ' class="hot"' : ''}><path d="M110 ${y + 55}V${y + 85}" class="wire"/><text x="132" y="${y + 75}">No</text></g>`; }).join('')}<g${to === 'play' ? ' class="hot"' : ''}><rect x="20" y="470" width="180" height="50" rx="6" class="act"/><text x="110" y="501">Play.</text></g></svg>`;
}
USE.heatflow = (root, d, done) => {
  const Q = HEATQ;
  const END = ['play', 'Play.'];
  let i = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const fig = h('div', { class: 'fig flowfig' });
  const draw = (to) => { fig.innerHTML = flowSvg(to); };
  const title = () => { ask.innerHTML = rich(i < d.days.length ? `**${d.days[i].t}** Where does the flowchart end?` : '**All four days done.** Look at Thursday again. Why did the low level not matter?'); };
  const acts = h('div', { class: 'row' }, ...[...Q.map((q) => [q[2], q[3]]), END].map(([k, t]) => btn(t, () => {
    if (i >= d.days.length) return draw(k);
    const x = d.days[i];
    if (k !== x.a) { draw(); return fb.hmm('Start at the top. Answer one question at a time, and follow the arrow.'); }
    draw(k);
    fb.good(['Three questions, three times "no". The class plays.', 'The second question sent you out. The third was never asked.', 'The third question caught it.', 'The first question caught it. The heat level was never even read.'][i]);
    i++;
    title();
    if (i === d.days.length) done();
  }, 'chip')));
  root.append(h('div', { class: 'split' }, fig, h('div', {}, ask, acts, fb)));
  draw();
  title();
};

/* ---------- Pages ---------- */
// A small drawing that belongs to a question, so that nobody has to remember an earlier page.
function figOf(f) {
  if (!f) return null;
  let el;
  if (f.msg) el = h('blockquote', { class: 'msg' }, h('b', {}, f.by), f.msg);
  else if (f.bits) el = h('div', { class: 'beats still', role: 'img', 'aria-label': `Eight boxes: ${f.bits.split('').join(' ')}` }, ...[...f.bits].map((b, i) => h('span', { class: 'beat' + (b === '1' ? ' on' : '') }, h('small', {}, String(i + 1)), h('i'))));
  else if (f.steps) el = h('ol', { class: 'stepbox' }, ...f.steps.map((t) => h('li', {}, t)));
  else if (f.blocks) el = /"(drum|rest)"/.test(JSON.stringify(f.blocks)) ? beatBlocks(f.blocks) : blockView(f.blocks);
  else if (f.py) el = h('pre', { class: 'answer pyfig', html: codeLines(f.py, true) });
  else if (f.twin) el = h('div', { class: 'twin' }, h('div', {}, h('b', {}, 'Scratch'), blockView(f.twin)), h('div', {}, h('b', {}, 'Python'), h('pre', { class: 'answer pyfig', html: codeLines(f.code, true) })));
  else if (f.table) el = block({ table: f.table, plain: f.plain });
  else if (f.flow) el = h('div', { class: 'flowfig small-flow', html: flowSvg() });
  else if (f.grid) el = h('div', { class: 'bigmini', role: 'img', 'aria-label': 'A smile made of 64 cards' }, miniFrame(f.grid.join('')));
  else if (f.chain) el = h('ol', { class: 'chainfig' }, ...f.chain.map((t) => h('li', {}, t)));
  else if (f.cards) el = h('div', { class: 'exs' }, ...f.cards.map(([t, b]) => h('div', {}, mini5(b), h('small', {}, t))));
  else if (f.bars) el = h('div', { html: barSvg(f.bars, f.from, f.top, f.unit) });
  const loop = f.blocks && (JSON.stringify(f.blocks).match(/"repeat",(\d+)/) || [])[1];
  return h('figure', { class: 'qfig' }, el, loop ? h('figcaption', {}, `"repeat ${loop}" means: run the blocks inside it ${loop} times, from top to bottom each time. Then carry on below.`) : null, f.cap ? h('figcaption', {}, f.cap) : null);
}
// One question for memory. d: { p, fig, q, o: [[choice, reply]] }. The first choice is right.
function ask1(d, told) {
  const fb = feedback();
  const box = h('div', { class: 'choices' }, ...shuffle(d.o).map((o) => h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', onclick: (e) => {
    box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
    fb[o === d.o[0] ? 'good' : 'hmm'](o[1]);
    if (told) told(o === d.o[0]);
  } }, h('span', { html: rich(o[0]) }))));
  return h('div', { class: 'dq' }, para(d.p), figOf(d.fig), para('**' + d.q.replace(/\*\*/g, '') + '**', 'ask'), box, fb);
}
// The prediction is kept until the activity is over. Then the learner compares it with what happened.
function prediction(x) {
  const d = DEEP[x.id].predict;
  const key = 'pre-' + x.id;
  const v = Object.assign({ k: -1, why: '', locked: false }, store.s.notes[key]);
  const keep = () => { store.s.notes[key] = v; store.save(); };
  const fb = feedback();
  const back = h('div', { class: 'lookback' });
  const box = h('div', { class: 'choices' }, ...d.o.map((o, k) => h('button', { type: 'button', class: 'choice', onclick: () => { if (v.locked) return; v.k = k; keep(); fb.clear(); draw(); } }, h('span', { html: rich(o[0]) }))));
  const why = h('textarea', { id: 'why-' + x.id, rows: 2, placeholder: 'I think so because ...', oninput: (e) => { v.why = e.target.value; keep(); } }, v.why);
  const lock = btn('Lock in my prediction', () => {
    if (v.k < 0) return fb.hmm('Choose the answer that you believe most. You are allowed to be wrong.');
    if (v.why.trim().split(/\s+/).filter(Boolean).length < 4) { why.focus(); return fb.hmm('Now give your reason in a sentence. The reason is what you will test.'); }
    v.locked = true; keep(); draw(); say('Prediction locked in');
  }, 'go');
  const again = btn('Change my prediction', () => { v.locked = false; keep(); fb.clear(); draw(); }, 'quiet');
  const seen = h('div', { hidden: true });
  const show = btn('Show what happened, and why', () => { seen.hidden = false; show.hidden = true; }, 'go');
  function draw() {
    [...box.children].forEach((b, k) => { b.setAttribute('aria-pressed', String(k === v.k)); b.disabled = v.locked && k !== v.k; });
    why.readOnly = v.locked;
    lock.hidden = v.locked;
    again.hidden = !v.locked;
    if (v.locked) fb.good('Locked in. You will not see the answer yet. Go and test your idea in part 3, then come back to it in part 4.');
    back.replaceChildren(h('h3', {}, 'Go back to your prediction'), para(d.q), v.locked ? h('div', { class: 'mine' }, h('p', {}, h('b', {}, 'You chose: '), h('span', { html: rich(d.o[v.k][0]) })), h('p', {}, h('b', {}, 'Your reason: '), v.why)) : para('You have not locked in a prediction. Scroll up to part 2 and make one first. It takes a minute, and it makes the answer much easier to remember.'), show, seen);
    seen.replaceChildren(v.locked ? para((v.k === d.a ? '**Your prediction was right.** ' : '**Your prediction was different from what happens.** ') + d.o[v.k][1], v.k === d.a ? 'fb good' : 'fb hmm') : '', para('**The answer:** ' + d.o[d.a][0].replace(/[.]$/, '') + '.'), para(d.why));
  }
  draw();
  return { front: [h('p', { class: 'small' }, 'One minute alone, two minutes with a partner who chose something else, and two minutes together.'), para(d.p), figOf(d.fig), para('**' + d.q.replace(/\*\*/g, '') + '**', 'ask'), box, h('label', { class: 'saybox', for: why.id }, h('b', {}, 'My reason'), why), h('p', { class: 'row' }, lock, again), fb], back };
}
// Spaced recall: one question from the last lesson, and a different one from three lessons ago.
const recallFor = (n) => [[n - 1, 0], [n - 3, 1]].filter(([k]) => k >= 0).map(([k, i]) => [ALL[k], DEEP[ALL[k].id].recall[i]]);
const learnBlock = (b) => (b.fig ? figOf(b.fig) : block(b));
const outText = (s) => s.split(' ').map((c) => THREADS[c[0]][0]).join(', ');
const tags = (l) => h('p', { class: 'tags' }, l.core ? h('span', { class: 'core' }, 'Core') : null, l.live ? h('span', { class: 'live' }, 'Refreshed every term') : null, h('span', {}, outText(l.out)));
const box = (k, label, rows = 3) => h('label', { class: 'saybox', for: 'n-' + k }, h('b', {}, label), h('textarea', { id: 'n-' + k, rows, oninput: (e) => { store.s.notes[k] = e.target.value; store.save(); } }, store.s.notes[k] || ''));
const sec = (id, no, title, mins, ...kids) => h('section', { class: 'c-sec', id: 's-' + id }, h('h2', {}, h('span', { class: 'no' }, no), title, h('small', {}, ` ${mins} min`)), ...kids);

const ALT = {
  beat: 'Kaya writes in a notebook outside a music room, where four pupils play kompang',
  bus: 'Before sunrise, Kaya and four other people wait at a bus stop while a bus approaches',
  heat1: 'Kaya and her classmates stand in the shade beside a sunny field while their teacher checks a phone',
  cards: 'Kaya directs a stand full of pupils, whose red and white cards form a smile',
  sleep: 'A classmate drops a folded slip into a box that Kaya is holding, while another pupil yawns',
  heat2: 'Kaya puts a micro:bit in the shade of a corridor while a friend holds another in the sun',
  badang: 'Kaya sits at a desk with a laptop and imagines Badang lifting a huge boulder beside a river while villagers cheer',
  shot: 'In the canteen, Kaya sits beside a sad boy whose phone lies face down, while other pupils look at their phones',
  heat3: 'Kaya sits with a laptop beside a glowing orange lamp and a bell while a teacher leads a class off a sunny field',
  name: 'In the library, a puzzled boy speaks to a machine with a microphone while Kaya watches with a notebook',
  made: 'At a school open house, Kaya hands a sheet of paper to a younger boy who has come with his grandmother',
  heat4: 'Kaya shows a sheet of paper to the principal in her office, with the PE teacher beside her',
};
function unitCard(u) {
  const L = ALL.filter((x) => x.u === u);
  const n = L.filter(isDone).length;
  return h('a', { class: 'card', href: '#' + u.id }, u.nopic ? h('span', { class: 'nopic', 'aria-hidden': 'true' }, u.heat ? '33 °C' : u.no.replace('Unit ', '')) : h('img', { src: `../img/c-g0-${u.id}-s.jpg`, alt: '', loading: 'lazy', width: 480, height: 320 }), h('small', {}, `${u.no} · ${u.lessons.length} lessons`), h('b', {}, u.title), h('span', {}, u.q), h('small', {}, n ? `${n} of ${L.length} lessons done` : 'Not started'));
}
const spiral = () => h('table', { class: 'stack spiral' }, h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Thread'), ...TURNS.map((t, i) => h('th', { scope: 'col' }, `${i + 1}. ${t}`)))),
  h('tbody', {}, ...Object.values(THREADS).map(([n, q, o]) => h('tr', {}, h('th', { scope: 'row' }, n, h('small', {}, q)), ...o.map((t, i) => h('td', { 'data-l': TURNS[i], class: G0.some((u) => (u.turn || 0) === i) ? 'here' : '' }, t))))));

const pages = {
  home() {
    const next = ALL.find((x) => !isDone(x));
    const any = ALL.some(isDone);
    return [
      h('section', { class: 'g0-hero' }, h('div', {}, h('p', { class: 'kick' }, 'Secondary 1 and 2'), h('h1', {}, 'Computing is all around us.'), para('You can find it in a drum beat, at a bus stop and even on a hot afternoon. You do not need any experience to begin.'), h('p', { class: 'row' }, h('a', { class: 'go', href: '#' + (next ? next.id : 'book') }, !next ? 'All lessons complete. Open your ' + BOOK : any ? `Continue: ${next.l.t}` : 'Start with unit 1'))), h('img', { fetchpriority: 'high', src: '../img/g0-kaya.webp', alt: 'Kaya, a Secondary 1 student with a yellow backpack, looking up and wondering', width: 485, height: 900 })),
      againNote(),
      ...TURNS.map((t, k) => [t, k, G0.filter((u) => (u.turn || 0) === k)]).filter((x) => x[2].length).map(([t, k, U]) => band('unit', h('h2', {}, `Turn ${k + 1}: ${t}`), para(OPENING[k]), h('div', { class: 'cards' }, ...U.map(unitCard)))),
      band('unit', h('h2', {}, 'The same ideas come back, and ask for more'), para('There are eight threads. You meet each of them four times in two years: first you **notice**, then you **tinker**, then you **build**, and then you **judge**. One question, "Is it too hot to play?", ends every turn, so you can see how far you have come.'),
        !AHEAD.length ? '' : h('div', { class: 'ahead' }, ...AHEAD.map((a) => h('div', {}, h('h3', {}, `Turn ${a.turn + 1}: ${TURNS[a.turn]}`), h('ul', {}, ...a.units.map(([t, q]) => h('li', {}, h('b', {}, t), h('span', {}, q)))), h('small', {}, 'Planned, not yet written')))),
        h('details', { class: 'spiralbox' }, h('summary', {}, 'See all eight threads'), spiral())),
    ];
  },
  book() {
    const L = ALL.filter((x) => (store.s.notes['say-' + x.id] || '').trim());
    const p = store.s.notes.piece;
    const heat = [['Turn 1, with a flowchart', 'say-heat1-2'], ['Turn 2, with a sensor and a chart', 'say-heat2-2'], ['Turn 3, with a Python program', 'say-heat3-2'], ['Turn 4, with a recommendation', 'say-heat4-2']].filter((x) => (store.s.notes[x[1]] || '').trim());
    const w = store.s.notes.show;
    const g = store.s.notes.page;
    // A story's section: one row for each episode with an answer, and then the longer pages.
    const tale = (t) => {
      const E = t.episodes.filter((e) => store.s.notes['ep-' + e.id]);
      const P = t.episodes.flatMap((e) => e.scenes).filter((s) => s.use === 'page' && store.s.notes[s.d.key]);
      return band('ownbook', h('h2', {}, t.title),
        E.length ? h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...t.book.heads.map((x) => h('th', { scope: 'col' }, x)))), h('tbody', {}, ...E.map((e) => h('tr', {}, ...[h('a', { href: '#ep-' + e.id }, e.book[0]), e.book[1], e.book[2], store.s.notes['ep-' + e.id]].map((c, i) => h('td', { 'data-l': t.book.heads[i] }, c)))))) : para('Nothing here yet. Each episode asks you to write a sentence or two, and your words will appear here.'),
        ...P.map((s) => h('div', {}, h('h3', { class: 'gap' }, s.h), ...s.d.fields.map(([f, a]) => h('p', {}, h('b', {}, a + (/[?.]$/.test(a) ? ' ' : ': ')), store.s.notes[s.d.key][f] || 'not written yet')))),
        h('p', { class: 'row' }, h('a', { class: 'quiet', href: '#' + t.home }, 'Open this story')));
    };
    return [band('ownbook', h('h1', {}, BOOK), para('This is where you explain ideas in your own words, so that you can look back and see how your thinking has changed.', 'lead'),
      para('Your words stay in this browser only. To show them to your teacher, print this page or save it as a PDF.', 'small'),
      h('p', { class: 'row' }, btn(`Print your ${BOOK}`, () => print(), 'chip')), workBox(),
      h('h2', { class: 'gap' }, 'My questions'), para('Curious people collect questions, even the ones that nobody can answer yet. Add one whenever something makes you wonder how it works.'), box('wall', 'I wonder...', 5)),
    ownWords(),
    ownMissions(),
    ownNews(),
    ownStudio(),
    band('ownbook', h('h2', {}, 'Classic lessons'),
      h('h3', {}, 'Is it too hot to play?'), ...(heat.length ? heat.map(([a, k]) => h('p', {}, h('b', {}, a + ': '), store.s.notes[k])) : [para('Your first answer will appear here after Heat Watch 1. More will join it in later turns.')]),
      p && p.bits.includes('1') ? h('div', {}, h('h3', { class: 'gap' }, 'My piece for strangers'), h('p', { class: 'bits' }, p.bits.slice(0, 8) + ' ' + p.bits.slice(8)), h('ul', { class: 'pts-list' }, ...[['Code', p.code], ['Speed', p.speed], ['Repeats', p.times]].map(([a, b]) => h('li', {}, h('b', {}, a + ': '), b || 'not written yet')))) : null,
      w && w.f.some((b) => b.includes('1')) ? h('div', {}, h('h3', { class: 'gap' }, 'My card show'), h('p', { class: 'row' }, ...w.f.map(miniFrame)), h('ul', { class: 'pts-list' }, ...[['For', w.who], ['Credit', w.credit], ['A viewer said', w.said], ['I changed', w.change]].map(([a, b]) => h('li', {}, h('b', {}, a + ': '), b || 'not written yet')))) : null,
      ...[['heatpage', 'My page for the principal'], ['handover', 'My letter to next year'], ['ailog', 'My log: what we asked AI, and what we kept']].map(([k, t]) => [k, t, store.s.notes[k]]).filter((x) => x[2]).map(([k, t, n]) => h('div', {}, h('h3', { class: 'gap' }, t), ...ALL.flatMap((x) => labsOf(x.l)).find((x) => x.d && x.d.key === k).d.fields.map(([f, a]) => h('p', {}, h('b', {}, a + (/\?$/.test(a) ? ' ' : ': ')), n[f] || 'not written yet')))),
      g ? h('div', {}, h('h3', { class: 'gap' }, 'My page for parents'), ...[['What we found', g.find], ['What our data cannot tell you', g.limit], ['How it compares with the news', g.compare], ['One small thing to try', g.do]].map(([a, b]) => h('p', {}, h('b', {}, a + ': '), b || 'not written yet'))) : null,
      h('h3', { class: 'gap' }, 'What I said in the lessons'), L.length ? h('dl', { class: 'saidlist' }, ...L.flatMap((x) => [h('dt', {}, h('a', { href: '#' + x.id }, `${x.u.no}: ${x.l.t}`), h('small', {}, x.l.say)), h('dd', {}, store.s.notes['say-' + x.id])])) : para('Nothing yet. Each lesson ends with one question for you.')),
    ...TALES.map(tale)].filter(Boolean);
  },
  words: () => wordsPage(),
  more: () => morePage(),
  missions: () => missionsPage(),
  again: () => againPage(),
  new: () => newsPage(),
  studio: () => studioPage(),
  why: () => whyPage(),
  teachers() {
    return [band('guide', h('h1', {}, 'Teaching G0 Computing'), h('p', {}, h('a', { href: '../tasks/#g0-guide' }, 'An independent task for this level, with files and a marking guide')), h('p', {}, h('a', { href: '../pd.html' }, 'Courses, events and resources for Computing teachers')),
      para('G0 is our name for a lower secondary course that leads to G1, G2 and G3 Computing. It is **not** an MOE subject or syllabus. It is designed for Secondary 1 and 2, as 56 one-hour lessons in four turns. All ' + ALL.length + ' are on this site.'),
      para('There are two editions. **Classic** is these lessons, for a class. **Story** offers two stories with the same ideas: "Players Online: 2", inside an invented game, and "Anything But the Stage", behind the curtain of a school show. Each is a set of episodes that a learner can follow alone, at home or in a club. One episode takes about 40 to 60 minutes. Each names the Classic lessons with the same ideas, so you can use an episode to open a unit, or to look at an idea again. Some episodes have short Python programs. They need no Python from before: each line is explained beside the code, and learners fill in a gap or two. In Classic, Python begins in Unit 5, and brings in one or two new ideas in a lesson. "Players Online: 2" talks about streaks, mystery boxes, impostors and unfair bans, so some learners may want to talk afterwards.'),
      para('Lessons marked **Core** make a shorter course for schools that have only a few hours. There are ' + ALL.filter((x) => x.l.core).length + ' of them.'),
      h('div', { class: 'cols' },
        h('div', {}, h('h3', {}, 'The shape of a lesson'), h('ul', {}, ...['**Remember**, 5 minutes: two questions from earlier lessons. Each has its own context, and a reply to every wrong answer.', '**Predict**, 5 minutes: learners choose, write a reason and lock it in. Pair up people who chose differently. Do not give the answer yet.', '**Investigate and change**, 20 minutes: on screen, in pairs.', '**Explain**, 10 minutes: go back to the prediction, then read the idea together.', '**Make**, 15 minutes: usually away from the screen.', '**Say it**, 5 minutes: one question, in the learner\'s own words, with a list of what a strong answer includes.'].map((x) => h('li', { html: rich(x) })))),
        h('div', {}, h('h3', {}, 'Care'), h('ul', {}, ...['Use invented names and invented travel records only. Never ask a learner to show their own.', 'Learners never need an account with an AI tool. In Turns 1 and 2, they meet the idea of a learning machine by being one, and then by teaching one. In Unit 5, they check a printed AI-style answer. In Units 7 and 8, only the teacher uses a real tool. If you show a real tool, use it yourself, on your own screen.', 'Learners do not need phones. One shared laptop or tablet for each pair is enough.', 'Unit 1 uses kompang vocabulary. If you can, invite a kompang player to hear the lesson and correct us.', 'In Unit 4, use the invented answers, or run a survey that nobody has to join. Watch for a learner who seems worried about sleep, and follow up quietly.', 'In Unit 7, never test a voice tool on the names of your own pupils. Use the invented list, or let the class invent one.', 'In Unit 8, a parent or teacher should know whom each team interviews, and be near when they meet.', 'Unit 6 is about a private message that was shared. Somebody in the room may have lived through this. Do not ask for real examples, and tell learners whom they can talk to.', 'Badang is enslaved at the start of Unit 5. Say plainly that this was wrong, and that real people in this region were enslaved too.', 'In Heat Watch, your school\'s own heat advice always comes first.'].map((x) => h('li', {}, x)))),
        h('div', {}, h('h3', {}, 'Habits: curiosity, then persistence'), h('ul', {}, ...['Keep a question wall in the room. Learners can also keep one in their ' + BOOK + '.', 'Praise a good question as you would praise a good answer.', 'Return to one question from the wall each week.', 'Start a Friday lesson with the item in "What\'s new?". It has a question with no single right answer.', 'Missions at home use everyday things, and need no phone or account. Offer them, and do not mark them.', 'In Turn 2, let learners share their favourite mistake, and what it taught them.'].map((x) => h('li', {}, x)))))),
    band('guide', h('h2', {}, 'Lesson plan'), h('table', { class: 'stack' }, h('thead', {}, h('tr', {}, ...['Lesson', 'Aim', 'You need', 'If learners need a start', 'If learners need more'].map((x) => h('th', { scope: 'col' }, x)))),
      h('tbody', {}, ...ALL.map((x) => h('tr', {}, h('td', { 'data-l': 'Lesson' }, h('span', {}, h('a', { href: '#' + x.id }, `${x.u.no}.${x.i + 1} ${x.l.t}`), x.l.core ? ' (Core)' : '', h('small', {}, outText(x.l.out)))), h('td', { 'data-l': 'Aim' }, x.l.aim), h('td', { 'data-l': 'You need' }, x.l.need), h('td', { 'data-l': 'Start', html: rich(x.l.start) }), h('td', { 'data-l': 'More', html: rich(x.l.further) })))))),
    band('guide', h('h2', {}, 'How each thread grows'), para('Each row is one thread. Turns 1 and 2 make up Secondary 1. Turns 3 and 4 make up Secondary 2.'), spiral()),
    band('guide', h('h2', {}, 'Kept up to date'), para(`Last reviewed: **${LEVEL.reviewed}**. Next review: **${LEVEL.next}**. These are the things we watch:`), h('ul', { class: 'pts-list' }, ...LEVEL.watch.map(([a, b]) => h('li', { html: `<b>${a}.</b> ` + rich(b) }))),
      h('h3', { class: 'gap' }, 'What changed, and why'), h('dl', { class: 'saidlist' }, ...LEVEL.changes.flatMap(([a, b]) => [h('dt', {}, a), h('dd', {}, b)])),
      h('h2', { class: 'gap' }, 'Not done yet'), h('ul', { class: 'pts-list' }, ...['A trial with a real class. The lesson times are estimates until then.', 'A check by a Computing teacher, and by a kompang player.',].map((x) => h('li', {}, x))))];
  },
};
function unitPage(u) {
  return [h('header', { class: 'c-head' }, h('p', { class: 'crumb' }, h('a', { href: '#home' }, 'Home'), ' / ', u.no), h('h1', {}, u.title), para(u.q, 'lead'), para('Works with ' + u.works + '.', 'small'), u.nopic ? null : h('img', { class: 'unitpic', src: `../img/c-g0-${u.id}.jpg`, alt: ALT[u.id], width: 1280, height: 853 })),
    band('', ...(Array.isArray(u.about) ? u.about : [u.about]).map((t) => para(t)), para(u.note, 'keypt'),
      h('ol', { class: 'lessons' }, ...ALL.filter((x) => x.u === u).map((x) => h('li', { class: isDone(x) ? 'ok' : '' }, h('a', { href: '#' + x.id }, h('b', {}, x.l.t), h('span', {}, x.l.aim), tags(x.l), h('em', {}, isDone(x) ? 'Done' : 'Open'))))))];
}
function lab(x, k, L) {
  const act = h('div', { class: 'act' });
  USE[L.use](act, L.d, () => { store.s.done[`${x.id}:${k}`] = 1; store.save(); say('Activity complete'); }, `${x.id}-${k}`);
  return h('div', { class: 'lab-box', 'data-use': L.use }, act);
}
function lessonPage(x) {
  const { u, l, i } = x;
  const n = ALL.indexOf(x);
  const past = recallFor(n);
  const next = ALL[n + 1];
  const D = DEEP[x.id];
  const P = prediction(x);
  return [h('header', { class: 'c-head' }, h('p', { class: 'crumb' }, h('a', { href: '#home' }, 'Home'), ' / ', h('a', { href: '#' + u.id }, `${u.no}: ${u.title}`)), h('h1', {}, l.t), para(l.aim, 'lead'), tags(l),
    h('nav', { class: 'hops', 'aria-label': 'Lessons in this unit' }, ...u.lessons.map((y, k) => h('a', { href: `#${u.id}-${k + 1}`, 'aria-label': `Lesson ${k + 1}: ${y.t}`, 'aria-current': k === i ? 'page' : null }, String(k + 1))))),
  h('div', { class: 'wrap c-body g0-body' },
    para(D.scene, 'scene'),
    past.length ? sec('recall', '1', 'Remember', 5, para('Answer from memory first. Look back at the earlier lesson only if you are stuck.', 'small'), ...past.map(([y, d]) => h('div', { class: 'recall', 'data-k': DEEP[y.id].recall.indexOf(d) }, h('p', { class: 'small from' }, 'Earlier lesson: ', h('a', { href: '#' + y.id }, y.l.t)), ask1(d)))) : sec('recall', '1', 'Look around', 5, para('Tap a rhythm on the table with one finger. Ask the person next to you to copy it. How do they know when to tap?')),
    sec('guess', '2', 'Predict', 5, ...P.front),
    sec('try', '3', 'Investigate and change', 20, ...l.p.map(learnBlock), lab(x, 0, l), ...moreOf(l).flatMap((m, k) => [h('h3', { class: 'gap' }, m.title), para(m.p), lab(x, k + 1, m)])),
    sec('learn', '4', 'Explain', 10, P.back, h('h3', { class: 'gap' }, 'The idea'), ...D.learn.map(learnBlock), l.live ? para(`The examples in this lesson were last checked in ${l.live}. They are replaced every term.`, 'small') : null),
    sec('make', '5', 'Make', 15, para(`**You need:** ${l.need}.`), h('ol', { class: 'pts-list' }, ...l.make.map((t) => h('li', { html: rich(t) }))), h('details', { class: 'ways' }, h('summary', {}, 'An easier start, or a harder end'), para('**Easier:** ' + l.start), para('**Harder:** ' + l.further))),
    sec('say', '6', 'Say it', 5, box('say-' + x.id, l.say), h('div', { class: 'strong' }, h('b', {}, 'A strong answer includes'), h('ul', {}, ...D.strong.map((t) => h('li', { html: rich(t) })))), para('This is saved in your ' + BOOK + '. It stays in this browser.', 'small')),
    wordStrip(x.id),
    i === u.lessons.length - 1 ? missionStrip(u.id) : null,
    h('p', { class: 'row next-l' }, next ? h('a', { class: 'go', href: '#' + next.id }, `Next: ${next.l.t}`) : h('a', { class: 'go', href: '#book' }, 'This is the last lesson. Open your ' + BOOK), h('a', { class: 'quiet', href: '#' + u.id }, 'Back to the unit')))];
}

const NAVS = {
  classic: [['home', 'Units'], ['book', BOOK], ['more', 'Explore'], ['why', 'Why'], ['teachers', 'Teachers']],
  story: [['stories', 'Stories'], ['book', BOOK], ['more', 'Explore'], ['why', 'Why'], ['teachers', 'Teachers']],
};
// Two stories teach the same ideas in different worlds. The browser remembers which one was open last.
const TALES = [SAGA, STAGE];
const taleOf = (id) => TALES.find((t) => t.home === id || t.episodes.some((e) => 'ep-' + e.id === id));
function openTale(t) {
  SAGA = t;
  document.documentElement.dataset.tale = t.home;
  if (store.s.notes.tale !== t.home) { store.s.notes.tale = t.home; store.save(); }
}
const lastTale = () => taleOf(store.s.notes.tale) || TALES[0];
document.documentElement.dataset.level = LEVEL.id;
function dress(ed) {
  document.documentElement.dataset.edition = ed;
  document.querySelector('.brand b').textContent = ed === 'story' && location.hash !== '#stories' ? SAGA.title : LEVEL.title;
  document.querySelector('.brand').setAttribute('href', ed === 'story' ? '#' + SAGA.home : '#home');
  for (const at of ['.top nav', '#foot-links']) document.querySelector(at).replaceChildren(...NAVS[ed].map(([a, b]) => h('a', { href: '#' + a }, b)));
  document.querySelectorAll('.edition button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ed === ed));
}
// The first page of the Story edition: choose a story.
sagaPages.stories = () => [againNote(), band('tales', h('h1', {}, 'Choose your story'), para('Both stories teach the same ideas, so pick the one that you would rather be in. You can change at any time, and each keeps its own progress.'),
  h('ul', { class: 'talelist' }, ...TALES.map((t) => {
    const n = t.episodes.filter((e) => epDone(e) === e.scenes.length).length;
    return h('li', { class: 'tale-' + t.home }, h('a', { href: '#' + t.home }, h('img', { src: `../img/s-${LEVEL.pic}${t.cover}.jpg`, alt: '', width: 1280, height: 853 }), h('div', {}, h('h2', {}, t.title), para(t.pitch), para(`**You may like it if you like:** ${t.fans}`), h('p', { class: 'small' }, t.episodes.length < t.plan.length ? `The first ${t.episodes.length} of ${t.plan.length} episodes are ready.` : `${t.plan.length} episodes.`, n ? ` You have finished ${n}.` : ''), h('span', { class: 'go' }, n || t.episodes.some(epDone) ? 'Go on' : 'Start'))));
  })))];
// At the end of an episode: on to the next one, and the Classic lessons that teach the same ideas.
TALES[0].after = TALES[1].after = (e, next) => h('span', { class: 'sg-next' }, wordStrip('ep-' + e.id), missionStrip('ep-' + e.id), next && epById(next[0]) ? h('a', { class: 'go', href: '#ep-' + next[0] }, `Next: ${next[2]}`) : h('a', { class: 'go', href: '#' + SAGA.home }, SAGA.whole),
  h('span', {}, 'The same ideas in Classic: ', ...e.lessons.flatMap((id, i) => [i ? ', ' : '', h('a', { href: '#' + id }, ALL.find((x) => x.id === id).l.t)])));
// A switch lands on an episode or a lesson about the same idea, where there is one.
let cameFrom = null;
document.querySelectorAll('.edition button').forEach((b) => b.addEventListener('click', () => {
  if (b.dataset.ed === document.documentElement.dataset.edition) return;
  const id = location.hash.slice(1).split('/')[0];
  // Switching back returns to the page, and the place on it, where the learner was.
  if (cameFrom && cameFrom.to === id) {
    const { from, y } = cameFrom;
    cameFrom = null;
    addEventListener('hashchange', () => window.scrollTo({ top: y, behavior: 'instant' }), { once: true });
    location.hash = from;
    return;
  }
  const e = b.dataset.ed === 'story' ? lastTale().episodes.find((x) => x.lessons.includes(id)) : epById(id.replace(/^ep-/, ''));
  const to = b.dataset.ed === 'story' ? (e ? 'ep-' + e.id : 'stories') : e ? e.lessons[0] : 'home';
  cameFrom = { from: id || 'home', to, y: scrollY };
  location.hash = to;
}));
const SHARED = ['more', ...EXPLORE.map((x) => x[0])]; // pages that belong to both editions
function route() {
  hush();
  // The stories once had a book of their own, at this address.
  if (location.hash === '#logbook') history.replaceState(null, '', '#book');
  const [id, scene] = (location.hash.slice(1) || 'home').split('/');
  openTale(taleOf(id) || lastTale());
  const e = id.startsWith('ep-') ? epById(id.slice(3)) : null;
  const tale = e || id.startsWith('ep-') || taleOf(id) || id === 'stories';
  const x = ALL.find((y) => y.id === id);
  const u = G0.find((y) => y.id === id);
  const page = pages[id] ? id : 'home';
  if (!['teachers', 'why', 'book', ...SHARED].includes(id) || !document.querySelector('.top nav a')) dress(tale ? 'story' : 'classic');
  main.replaceChildren(...(e ? episodePage(e) : tale ? (sagaPages[id] || sagaPages.story)() : x ? lessonPage(x) : u ? unitPage(u) : pages[page]()).filter(Boolean));
  document.title = tale ? (e ? e.title + ' | ' : '') + (id === 'stories' ? 'Choose your story | ' + LEVEL.title : SAGA.title) : (x ? x.l.t + ' | ' : u ? u.title + ' | ' : page === 'home' ? '' : (NAVS.classic.find((y) => y[0] === page) || EXPLORE.find((y) => y[0] === page))[1] + ' | ') + LEVEL.title;
  const at = tale && !e ? id : SHARED.includes(page) ? 'more' : page;
  document.querySelectorAll('.top nav a').forEach((a) => (a.getAttribute('href') === '#' + at && !x && !u && !e ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (e && scene) toScene(scene - 1);
  else if (id === 'words' && scene) toWord(scene);
  else if (route.ran) main.focus({ preventScroll: true });
  route.ran = true;
}
addEventListener('hashchange', route);
route();
