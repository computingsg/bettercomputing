// Interactives for Act 3 of "Anything But the Stage". Loaded after js/g0-stage2.js.

/* ---------- What the cue program printed, as a row of lamps. ---------- */
const showCues = (el, text) => {
  const L = text.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 12);
  const know = L.map((x) => x.match(/^(standby|go|wait)\b[: ]*(?:for )?(.*)$/i));
  el.hidden = !know.some(Boolean);
  el.replaceChildren(h('p', { class: 'small' }, 'What the crew sees:'), h('ul', { class: 'cues' }, ...know.filter(Boolean).map((m) => h('li', { class: m[1].toLowerCase() }, h('b', {}, m[1]), h('span', {}, m[2])))));
};

/* ---------- Five jobs in the dark. Who does what? ---------- */
const JOBS = [['Sofa off', 20], ['Wall off', 20], ['Moon down', 15], ['Water cloth on', 20, 0], ['Boat on', 20, 1]];
const darkPlan = (T) => {
  const free = [0, 0, 0, 0];
  const end = [];
  const start = [];
  JOBS.forEach(([, secs, after], i) => {
    start[i] = Math.max(free[T[i]], after === undefined ? 0 : end[after]);
    end[i] = start[i] + secs;
    free[T[i]] = end[i];
  });
  return { start, end, total: Math.max(...end), teams: new Set(T).size };
};
USE.moves = (root, d, done, id) => {
  const T = [0, 0, 0, 0, 0];
  let r = null;
  const fig = h('div', { class: 'fig', role: 'status' });
  const t = tasks(root, [
    { q: 'At the first rehearsal, **one** team did everything, one job after another. Try it.', ok: () => r && r.teams === 1, hint: 'Leave every job with team 1, and press "Lights out".', why: '95 seconds. In the dark, that feels like a week. Somebody in the audience will begin to clap, or to cough.' },
    { q: 'Now use **two** teams, and get it down to **55 seconds** or less.', ok: () => r && r.teams === 2 && r.total <= 55, hint: 'Share out the seconds as evenly as you can. The cloth goes where the sofa stood, and the boat goes where the wall stood, so each of them has to wait.', why: 'Two teams work at the same time. That is not quite half of 95, because the jobs cannot be cut into pieces.' },
    { q: 'You may use up to **four** teams. How fast can it be? Find the shortest time, with **no more teams than you need**.', ok: () => r && r.total === 40 && r.teams === 3, hint: 'Try it with three teams first. Then ask whether a fourth one would help. Which job is waiting for which?', why: '40 seconds, with three teams. A fourth team would not help at all: the cloth must wait for the sofa, and the boat for the wall. Each of these pairs needs 40 seconds, however many people stand around.' },
  ], done, d.end);
  const COL = ['#1f7a72', '#c2572b', '#5b4bb3', '#8a6a12'];
  const draw = () => {
    const W = (s) => 170 + s * 4.6;
    fig.innerHTML = `<svg viewBox="0 0 640 230" role="img" aria-label="${r ? `Plan with ${r.teams} teams, ${r.total} seconds. ${JOBS.map((j, i) => `${j[0]}: from ${r.start[i]} to ${r.end[i]}`).join('. ')}` : 'No plan has been tried yet'}">${[0, 20, 40, 60, 80, 100].map((s) => `<path d="M${W(s)} 14V196" stroke="var(--line)"/><text x="${W(s)}" y="218" text-anchor="middle" font-size="15">${s} s</text>`).join('')}${JOBS.map((j, i) => `<text x="0" y="${38 + i * 36}" font-size="17">${j[0]}</text>${r ? `<rect x="${W(r.start[i])}" y="${18 + i * 36}" width="${j[1] * 4.6}" height="28" rx="5" fill="${COL[T[i]]}"/><text x="${W(r.start[i]) + 8}" y="${38 + i * 36}" fill="#fff" style="fill:#fff" font-size="15" font-weight="700">Team ${T[i] + 1}</text>` : ''}`).join('')}</svg>`;
  };
  const say_ = h('p', { class: 'mark', role: 'status' });
  const go = () => {
    r = darkPlan(T);
    draw();
    say_.textContent = `${r.total} seconds of darkness, with ${r.teams} ${r.teams === 1 ? 'team' : 'teams'}.`;
    if (t.n() === 2 && r.total === 40 && r.teams === 4) return t.fb.hmm('40 seconds. Would it be slower with only three teams?');
    return t.check();
  };
  draw();
  root.append(t.ask, h('div', { class: 'kit' }, ...JOBS.map((j, i) => pickBox(`mv-${id}-${i}`, `${j[0]} (${j[1]} s${j[2] === undefined ? '' : `, after "${JOBS[j[2]][0]}"`})`, ['Team 1', 'Team 2', 'Team 3', 'Team 4'], 0, (v) => { T[i] = v; r = null; t.fb.clear(); say_.textContent = ''; draw(); }))), h('p', { class: 'row' }, btn('Lights out', go, 'go'), t.hint), say_, t.fb, fig);
};

/* ---------- A live picture in packets: how long should the screen wait before it shows them? ---------- */
const LATE = [0, 1, 0, 3, 2, 0, 4, 1, 0, 2, 5, 1];
USE.stream = (root, d, done, id) => {
  let wait = 0;
  let low = 0;
  let ran = null;
  const late = () => LATE.map((x) => (low ? Math.min(1, Math.floor(x / 2)) : x));
  const lost = () => late().filter((x) => x > wait).length;
  const row = h('div', { class: 'streamrow', role: 'img' });
  const read = h('div', { role: 'status' });
  const out = h('output', {}, '0 s');
  const slide = h('input', { type: 'range', min: 0, max: 6, value: 0, id: `st-${id}`, oninput: (e) => { wait = +e.target.value; out.textContent = `${wait} s`; ran = null; t.fb.clear(); draw(); } });
  const t = tasks(root, [
    { q: 'Show every piece **at once**, without waiting, in **sharp** quality. That is how it was this morning.', ok: () => ran && !low && wait === 0, hint: 'Set the wait to 0, leave the picture sharp, and press "Watch".', why: '8 of 12 pieces came too late. The screen had nothing to show, so it kept the old picture. It looks frozen.' },
    { q: 'Nurul only wants to **watch**. Keep the picture sharp, and find the **shortest wait** at which nothing is missing.', ok: () => ran && !low && lost() === 0 && wait === 5, hint: 'The slowest piece is 5 seconds late. The screen must collect at least that much before it begins.', why: 'The screen collects 5 seconds in advance, and shows them while the next ones are on the way. Nurul sees everything 5 seconds later, and never notices.' },
    { q: 'Now she wants to **talk** to Zul. With 5 seconds between question and answer, that is no fun. Get the wait down to **1 second**, with nothing missing.', ok: () => ran && low && lost() === 0 && wait === 1, hint: 'The pieces must become smaller, so that they travel faster. What could you give up?', why: 'A less sharp picture needs less data, and gets there sooner. Video calls do this all the time: rather a blurred face than one that stands still.' },
  ], done, d.end);
  const draw = () => {
    row.setAttribute('aria-label', ran ? `${12 - lost()} of 12 pieces arrive in time` : 'Twelve pieces, not sent yet');
    row.replaceChildren(...late().map((x, i) => h('div', { class: ran ? (x > wait ? 'no' : 'yes') : '' }, h('small', {}, String(i + 1)), h('i', { class: low ? 'low' : '' }), h('b', {}, ran ? (x > wait ? 'too late' : 'shown') : ''), h('small', {}, ran ? `+${x} s` : ''))));
    if (!ran) read.replaceChildren();
  };
  const go = () => { ran = true; draw(); read.replaceChildren(meterRow([['Pieces shown', `${12 - lost()} of 12`], ['Behind the real hall', `${wait} s`], ['Picture', low ? 'less sharp' : 'sharp']])); t.check(); };
  draw();
  root.append(t.ask, h('div', { class: 'kit' }, h('label', { for: `st-${id}` }, h('b', {}, 'Collect pieces first, for '), out, slide), pickBox(`sq-${id}`, 'Picture', ['Sharp: large pieces', 'Less sharp: small pieces'], 0, (v) => { low = v; ran = null; t.fb.clear(); draw(); })), h('p', { class: 'row' }, btn('Watch', go, 'go'), t.hint), row, read, t.fb);
};

/* ---------- The old sign over the door: it knows only the codes 32 to 90. ---------- */
const showSign = (el, text) => {
  const L = text.split('\n').map((x) => x.trim()).filter(Boolean).slice(0, 4);
  el.hidden = !L.length;
  el.replaceChildren(h('p', { class: 'small' }, 'On the sign over the door:'), h('div', { class: 'oldsign' }, ...L.map((l) => h('div', {}, ...[...l.slice(0, 40)].map((c) => { const n = c.codePointAt(0); return n >= 32 && n <= 90 ? h('span', {}, c) : h('span', { class: 'dead', title: 'The sign does not know this character' }, '▒'); })))));
};
