// Interactives for Act 4 of "Anything But the Stage". Loaded after js/g0-stage3.js.

/* ---------- Six acts in a row: two ways to find an order. ---------- */
// name, votes, who is in it, needs a big set?
const ACTS6 = [['Twelve dancers', 88, ['Inez', 'Dewi'], false], ['The band', 79, ['Ravi'], true], ['The boat', 61, ['Inez', 'Ravi'], true], ['Comedy', 52, ['Dewi'], false], ['Zul\'s song', 47, ['Zul'], false], ['Little lions, aged 7', 35, ['Eight children'], false]];
const actTrouble = (o) => {
  const L = [];
  if (o.indexOf(5) > 2) L.push([o.indexOf(5), 'The little ones should be on their way home by eight. They must be among the first three.']);
  for (let i = 1; i < o.length; i++) {
    const [a, b] = [ACTS6[o[i - 1]], ACTS6[o[i]]];
    const both = a[2].filter((x) => b[2].includes(x));
    if (both.length) L.push([i, `${both.join(' and ')} would have to be in two acts in a row, and must change clothes.`]);
    if (a[3] && b[3]) L.push([i, 'Two big sets in a row: the crew cannot build that fast.']);
  }
  return L;
};
const allOrders = (L) => (L.length ? L.flatMap((x, i) => allOrders(L.filter((_, j) => j !== i)).map((r) => [x, ...r])) : [[]]);
USE.runorder = (root, d, done) => {
  let o = [2, 0, 4, 1, 5, 3];
  let tried = 0;
  const list = h('ol', { class: 'order acts6' });
  const say_ = h('p', { class: 'mark', role: 'status' });
  const best = h('p', { class: 'small', role: 'status' });
  const byVotes = () => o.join() === '0,1,2,3,4,5';
  const t = tasks(root, [
    { q: 'Method 1: **the vote decides.** Put the act with the most votes first, and look at what happens.', ok: () => byVotes(), hint: 'Press "Sort by votes".', why: 'One quick rule, and it looks fair. But Ravi has two acts in a row, the crew must build two big sets at once, and the seven-year-olds come on last, at a quarter to nine.' },
    { q: 'Method 2: **look at the troubles.** Move the acts until there are **none** left.', ok: () => !actTrouble(o).length, hint: 'Begin with the little lions, near the top. Then keep the band and the boat apart, and put Zul or the comedy between acts that share a person.', why: 'This takes longer, and it works for the people who are on the stage. There is more than one good order.' },
    { q: 'Method 3: **let the computer try every order**, and count the good ones.', ok: () => tried > 0, hint: 'Press "Try every order".', why: 'It tried 720 orders in no time, and **90** have no trouble. It never gets tired, and forgets none. With all nine acts there are 362,880 orders, and that still works. But with 20 acts, a computer that checks a million orders every second would need more than 70,000 years.' },
  ], done, d.end);
  const draw = () => {
    const L = actTrouble(o);
    list.replaceChildren(...o.map((a, i) => {
      const bad = L.filter((x) => x[0] === i);
      const mv = (by) => { const j = i + by; [o[i], o[j]] = [o[j], o[i]]; t.fb.clear(); draw(); const el = list.children[j].querySelectorAll('button'); (el[by > 0 ? 1 : 0].disabled ? el[by > 0 ? 0 : 1] : el[by > 0 ? 1 : 0]).focus({ preventScroll: true }); };
      return h('li', { class: bad.length ? 'off' : '' }, h('div', {}, h('span', {}, h('b', {}, ACTS6[a][0]), h('small', {}, ` ${ACTS6[a][1]} votes. ${ACTS6[a][2].join(', ')}${ACTS6[a][3] ? '. Big set' : ''}`), ...bad.map((x) => h('em', {}, x[1]))),
        h('button', { type: 'button', 'aria-label': `Move ${ACTS6[a][0]} up`, disabled: i === 0, onclick: () => mv(-1) }, '↑'), h('button', { type: 'button', 'aria-label': `Move ${ACTS6[a][0]} down`, disabled: i === o.length - 1, onclick: () => mv(1) }, '↓')));
    }));
    say_.textContent = `Troubles: ${L.length}`;
  };
  const every = btn('Try every order', () => {
    const A = allOrders([0, 1, 2, 3, 4, 5]);
    const good = A.filter((x) => !actTrouble(x).length);
    tried = A.length;
    best.textContent = `${A.length} orders tried. ${good.length} of them have no trouble.`;
    if (t.n() === 2) t.check(); else t.fb.hmm('That is Method 3. Do the task above first.');
  }, 'chip');
  draw();
  root.append(t.ask, h('p', { class: 'row' }, btn('Sort by votes', () => { o = [0, 1, 2, 3, 4, 5]; draw(); if (t.n() === 0) t.check(); else t.fb.clear(); }, 'chip'), every), say_, best, list, h('p', { class: 'row' }, btn('Check this order', () => t.check(), 'go'), t.hint), t.fb);
};

/* ---------- A camera that should see people. Two numbers for each: how much they stand out, and how tall they look. ---------- */
const CAMX = { none: [[0.6, 6], [0.9, 7], [0.4, 3], [1.3, 8], [0.3, 1.5]], dancers: [[7, 7], [8, 6.5], [7.6, 7.4], [8.6, 6]], crew: [[2.2, 7], [2.6, 6.2], [1.9, 6.6], [2.4, 5.4]] };
const CAMT = [
  ['Dancers', [[7.2, 6.6], [8.1, 7.2], [6.4, 6], [8.8, 6.8], [7.7, 5.9], [6.9, 7.5], [8.3, 6.1], [7.4, 7.1], [5.9, 6.4], [8, 7.6]]],
  ['Children in costume', [[7.8, 3.6], [8.2, 4], [7.1, 3.4], [6.6, 3.9], [8.5, 3.2], [7.3, 4.2], [6.9, 3], [7.9, 3.8], [8.1, 3.5], [7, 4.1]]],
  ['Crew in black', [[2, 6.8], [1.7, 6], [2.5, 7.2], [2.8, 6.6], [1.3, 6.9], [2.3, 5.8], [1.2, 5.2], [2.1, 7.4], [2.6, 6], [1.9, 5]]],
  ['Nobody, only the curtain', [[0.5, 5], [1.1, 7.6], [0.7, 2], [1.8, 8], [0.4, 6.4], [1.9, 7.1], [0.9, 4], [0.2, 3], [1.4, 6.6], [0.6, 7]]],
];
const camTest = (crew, tape) => {
  const lift = (p) => (tape ? [p[0] + 3, p[1]] : p);
  const E = [...CAMX.none.map((p) => [p, 0]), ...CAMX.dancers.map((p) => [p, 1]), ...(crew ? CAMX.crew.map((p) => [lift(p), 1]) : [])];
  return CAMT.map(([n, L], g) => { const says = L.map((p) => { const q = g === 2 ? lift(p) : p; return E.map(([e, y]) => [Math.hypot(e[0] - q[0], e[1] - q[1]), y]).sort((a, b) => a[0] - b[0])[0][1]; }); return [n, says.filter((s) => s === (g === 3 ? 0 : 1)).length]; });
};
USE.edgecam = (root, d, done, id) => {
  let [crew, tape] = [false, false];
  let r = null;
  const fig = h('div', { class: 'fig' });
  const bars = h('div', { class: 'cambars', role: 'status' });
  const t = tasks(root, [
    { q: 'The makers taught it with pictures of **dancers**, and of an **empty stage**. Train it as they did, and test it on 40 new pictures.', ok: () => r && !crew && !tape, hint: 'Leave both boxes empty, and press "Train and test".', why: '30 out of 40, which is 75%. That sounds all right. But look at the groups: the crew scores **0 out of 10**. These are the very people who walk along the edge in the dark.' },
    { q: 'Now add pictures of the **crew**, and train it again.', ok: () => r && crew && !tape, hint: 'Tick the first box only.', why: 'Better: 8 of 10. But two of the crew are still invisible, and now it sounds the alarm twice when only the curtain moves. In these numbers, a dark person and a dark curtain look almost the same.' },
    { q: 'You cannot make the camera better. What else can you change? Get **all four** groups to 10 out of 10.', ok: () => r && r.every((x) => x[1] === 10), hint: 'Look at the second box. It does not change the program at all.', why: 'A strip of tape for two dollars does what more data could not do. Sometimes you should not change the model, but the **world** in front of it. And 10 out of 10 in a test is still no promise for the evening.' },
  ], done, d.end);
  const draw = () => {
    const X = (v) => 60 + v * 54;
    const Y = (v) => 250 - v * 26;
    const lift = (p) => (tape ? [p[0] + 3, p[1]] : p);
    const dot = (p, c, s) => (s ? `<rect x="${X(p[0]) - 6}" y="${Y(p[1]) - 6}" width="12" height="12" fill="${c}"/>` : `<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="7" fill="${c}"/>`);
    fig.innerHTML = `<svg viewBox="0 0 640 300" role="img" aria-label="Examples that the camera learned from, by how much they stand out and how tall they look"><path d="M60 20V250H610" fill="none" stroke="currentColor" stroke-width="2"/><text x="335" y="288" text-anchor="middle" font-size="16">Stands out from the dark →</text><text x="20" y="140" font-size="16" transform="rotate(-90 20 140)" text-anchor="middle">Height →</text>${CAMX.none.map((p) => dot(p, '#8b90a0', true)).join('')}${CAMX.dancers.map((p) => dot(p, '#c2572b')).join('')}${crew ? CAMX.crew.map((p) => dot(lift(p), '#1f7a72')).join('') : ''}<text x="${X(0.2)}" y="${Y(9)}" font-size="15">Empty stage</text><text x="${X(7)}" y="${Y(8.3)}" font-size="15">Dancers</text>${crew ? `<text x="${X(tape ? 4.6 : 2.2)}" y="${Y(4.2)}" font-size="15">Crew</text>` : ''}</svg>`;
    bars.replaceChildren(...(r || CAMT.map((x) => [x[0], null])).map(([n, v]) => h('div', { class: v === null ? '' : v === 10 ? 'yes' : 'no' }, h('span', {}, n), h('i', {}, h('u', { style: `width:${(v || 0) * 10}%` })), h('b', {}, v === null ? 'not tested' : `${v} of 10 right`))));
  };
  const box = (label, on, set) => h('label', {}, h('input', { type: 'checkbox', checked: on, id: `ec-${id}-${label.length}`, onchange: (e) => { set(e.target.checked); r = null; t.fb.clear(); draw(); } }), h('span', {}, ' ' + label));
  draw();
  root.append(t.ask, h('div', { class: 'ticks' }, box('Teach it with pictures of the crew in black, too', false, (v) => { crew = v; }), box('The crew wears a strip of bright tape that only the camera can see', false, (v) => { tape = v; })), h('p', { class: 'row' }, btn('Train and test', () => { r = camTest(crew, tape); draw(); t.check(); }, 'go'), t.hint), t.fb, bars, fig);
};

/* ---------- One part fails. Tick everything that stops. d: { wires: [[id, name, [needs]]], see: [id], rounds: [{ off, q, hint, why }], end } ---------- */
USE.blackout = (root, d, done, id) => {
  const name = (k) => d.wires.find((w) => w[0] === k)[1];
  const dead = (off) => { const D = new Set([off]); for (let n = -1; n !== D.size;) { n = D.size; for (const [k, , need] of d.wires) if (need.some((x) => D.has(x))) D.add(k); } return D; };
  const mark = new Set();
  const boxes = h('div', { class: 'ticks two' });
  const t = tasks(root, d.rounds.map((g) => ({ ...g, ok: () => { const D = dead(g.off); return d.see.every((k) => D.has(k) === mark.has(k)); } })), done, d.end);
  const draw = () => boxes.replaceChildren(...d.see.map((k) => h('label', {}, h('input', { type: 'checkbox', id: `bo-${id}-${k}`, checked: mark.has(k), onchange: (e) => { mark[e.target.checked ? 'add' : 'delete'](k); t.fb.clear(); } }), h('span', {}, ' ' + name(k)))));
  const go = () => {
    const g = d.rounds[t.n()];
    if (!g) return;
    if (t.check(true)) { mark.clear(); return draw(); }
    const D = dead(g.off);
    const miss = d.see.filter((k) => D.has(k) && !mark.has(k)).length;
    const extra = d.see.filter((k) => !D.has(k) && mark.has(k)).length;
    t.fb.hmm(`${miss ? `${miss} more ${miss === 1 ? 'thing stops' : 'things stop'}.` : 'You have found everything that stops.'} ${extra ? `But ${extra} of your ticks ${extra === 1 ? 'still works' : 'still work'}.` : ''} Follow the wiring plan, line by line.`);
  };
  draw();
  root.append(h('div', { class: 'scroll' }, h('table', { class: 'plain' }, h('caption', {}, 'Mr Tay\'s wiring plan'), h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Part'), h('th', { scope: 'col' }, 'What it needs'))), h('tbody', {}, ...d.wires.map(([, n, need, own]) => h('tr', {}, h('td', {}, n), h('td', {}, need.length ? need.map(name).join(', ') : own)))))), t.ask, boxes, h('p', { class: 'row' }, btn('This is what stops', go, 'go'), t.hint), t.fb);
};

/* ---------- The credits. d: { L: [[who, what for]], must: count } ---------- */
USE.credits = (root, d, done, id) => {
  const on = new Set([0, 1, 2]);
  const fb = feedback();
  const who = h('input', { type: 'text', id: `cr-${id}`, maxlength: 40, autocomplete: 'off', placeholder: 'A first name or a nickname is enough' });
  const roll = h('div', { class: 'roll', hidden: true });
  const go = btn('Roll the credits', () => {
    const miss = d.L.length - on.size;
    if (miss) return fb.hmm(`${miss} ${miss === 1 ? 'is' : 'are'} still missing. Think of the sound, the light, the food, and the people outside the school.`);
    fb.good(d.good);
    roll.hidden = false;
    roll.replaceChildren(h('div', {}, h('h3', {}, STAGE.title), ...d.L.map(([n, w]) => h('p', {}, h('b', {}, n), h('span', {}, w))), h('p', {}, h('b', {}, who.value.trim() || 'You'), h('span', {}, d.you))));
    done();
    return undefined;
  }, 'go');
  root.append(h('div', { class: 'ticks two' }, ...d.L.map(([n, w], i) => h('label', {}, h('input', { type: 'checkbox', id: `cr-${id}-${i}`, checked: on.has(i), onchange: (e) => { on[e.target.checked ? 'add' : 'delete'](i); fb.clear(); } }), h('span', {}, ' ', h('b', {}, n), `, ${w}`)))),
    h('p', {}, h('label', { for: who.id }, h('b', {}, 'And your own name (it is not saved or sent anywhere)')), who), h('p', { class: 'row' }, go), fb, roll);
};
