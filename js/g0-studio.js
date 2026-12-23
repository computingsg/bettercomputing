// The free-play studio of G0: a light show, a jacket patch and a beat. Nothing here is marked.
// A work is a short text, so that it fits in a link: #studio/light-..., #studio/patch-... or #studio/beat-...
// The link holds only the work, and never a name or other words.
const LIGHTS = ['#101a33', '#ffffff', '#ff4d5e', '#ffc02e', '#2fbf71', '#3d8bff'];
const PATCHPAL = ['#17325c', '#ffffff', '#e4572e', '#ffc02e', '#2a9d6f', '#3d8bff', '#8a4fd3', '#14141c'];
const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const pack = (cells, base) => cells.join('').match(/../g).map((p) => B64[+p[0] * base + +p[1]]).join('');
const unpack = (t, base) => [...t].flatMap((c) => { const n = B64.indexOf(c); return [Math.floor(n / base), n % base]; });
const LW = 12;
const LH = 8;
const PW = 16;
const TRACKS = [['Drum', 'kick'], ['Clap', 'clap'], ['Shaker', 'hat'], ['Bell', 'bell']];

// kind: { t, blank(), to(work): text, from(text): work or null, empty(work), draw(canvas, work) }
const KINDS = {
  light: {
    t: 'Light show',
    blank: () => ({ speed: 2, frames: [Array(LW * LH).fill(0)] }),
    to: (w) => w.speed + w.frames.map((f) => pack(f, 6)).join('.'),
    from(t) {
      if (!/^[123]/.test(t)) return null;
      const F = t.slice(1).split('.');
      if (F.length > 8 || F.some((f) => f.length !== (LW * LH) / 2 || !/^[\w-]+$/.test(f))) return null;
      const frames = F.map((f) => unpack(f, 6));
      return frames.flat().every((c) => c >= 0 && c < 6) ? { speed: +t[0], frames } : null;
    },
    empty: (w) => w.frames.flat().every((c) => !c),
    draw: (c, w, k = 0) => dots(c, w.frames[k], LW, LH, LIGHTS),
  },
  patch: {
    t: 'Jacket patch',
    blank: () => ({ pal: [...PATCHPAL], px: Array(PW * PW).fill(0) }),
    to: (w) => w.pal.map((c) => c.slice(1)).join('') + pack(w.px, 8),
    from(t) {
      const m = /^((?:[0-9a-f]{6}){8})([\w-]{128})$/.exec(t);
      return m ? { pal: m[1].match(/.{6}/g).map((c) => '#' + c), px: unpack(m[2], 8) } : null;
    },
    empty: (w) => w.px.every((c) => !c),
    draw: (c, w) => dots(c, w.px, PW, PW, w.pal),
  },
  beat: {
    t: 'Beat',
    blank: () => ({ bpm: 100, on: TRACKS.map(() => Array(16).fill(0)) }),
    to: (w) => w.on.map((r) => parseInt(r.join(''), 2).toString(16).padStart(4, '0')).join('') + w.bpm,
    from(t) {
      const m = /^([0-9a-f]{16})(\d{2,3})$/.exec(t);
      if (!m || +m[2] < 60 || +m[2] > 160) return null;
      return { bpm: +m[2], on: m[1].match(/.{4}/g).map((x) => [...parseInt(x, 16).toString(2).padStart(16, '0')].map(Number)) };
    },
    empty: (w) => w.on.flat().every((c) => !c),
    draw: (c, w) => dots(c, w.on.flatMap((r, i) => r.map((v) => (v ? i + 2 : 0))), 16, 4, LIGHTS),
  },
};
function dots(c, cells, w, h_, pal) {
  const s = 12;
  c.width = w * s;
  c.height = h_ * s;
  const x = c.getContext('2d');
  cells.forEach((v, i) => { x.fillStyle = pal[v]; x.fillRect((i % w) * s, Math.floor(i / w) * s, s, s); });
}
const studio = () => (store.s.studio ||= { draft: {}, kept: [] });
const draftOf = (kind) => KINDS[kind].from(String(studio().draft[kind] || '')) || KINDS[kind].blank();
const keptWorks = () => studio().kept.filter((x) => KINDS[x.kind] && KINDS[x.kind].from(String(x.w)));
const IDEAS = {
  light: ['Rain that turns into a sunny day', 'Something that walks across the lights', 'A heart that beats', 'Your name, one letter at a time', 'Fish in the sea', 'A show with only two colours'],
  patch: ['A patch for a club that does not exist yet', 'Your favourite food, seen from above', 'An animal that you saw this week', 'A pattern that looks the same from the left and the right', 'A picture with only three paints', 'A planet that nobody has found'],
  beat: ['A beat with only five sounds', 'Somebody walking, and then running', 'A clock that wakes up', 'A beat that you can clap with one hand', 'Rain on a roof', 'A beat for walking to school'],
};

/* ---------- Sounds ---------- */
let mixer;
function hit(kind) {
  try {
    mixer ||= new AudioContext();
    if (mixer.state === 'suspended') mixer.resume();
    const t = mixer.currentTime;
    const g = mixer.createGain();
    g.connect(mixer.destination);
    const fade = (v, s) => { g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.001, t + s); };
    if (kind === 'kick' || kind === 'bell') {
      const o = mixer.createOscillator();
      o.frequency.setValueAtTime(kind === 'kick' ? 150 : 880, t);
      if (kind === 'kick') o.frequency.exponentialRampToValueAtTime(45, t + 0.12);
      fade(kind === 'kick' ? 0.6 : 0.15, kind === 'kick' ? 0.25 : 0.5);
      o.connect(g);
      o.start(t);
      o.stop(t + 0.5);
      return;
    }
    const n = mixer.createBuffer(1, mixer.sampleRate * 0.15, mixer.sampleRate);
    const d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const src = mixer.createBufferSource();
    src.buffer = n;
    const f = mixer.createBiquadFilter();
    f.type = kind === 'hat' ? 'highpass' : 'bandpass';
    f.frequency.value = kind === 'hat' ? 7000 : 1500;
    fade(kind === 'hat' ? 0.12 : 0.35, kind === 'hat' ? 0.06 : 0.14);
    src.connect(f).connect(g);
    src.start(t);
  } catch (e) { /* no sound on this device */ }
}

/* ---------- The three editors. Each gets the work, and calls keep() after a change. ---------- */
// A grid to paint on, by tapping, by drawing across it, or with the keyboard.
function paintGrid(w, n, label, get, put, pal) {
  const el = h('div', { class: 'pgrid', role: 'group', 'aria-label': label, style: `grid-template-columns:repeat(${w},1fr)` });
  const cells = Array.from({ length: n }, (_, i) => h('button', { type: 'button', 'aria-label': `Row ${1 + Math.floor(i / w)}, square ${1 + (i % w)}`, onclick: () => { put(i); show(); } }));
  const show = () => cells.forEach((c, i) => { c.style.background = pal()[get(i)]; });
  let on = false;
  const at = (e) => { const i = cells.indexOf(document.elementFromPoint(e.clientX, e.clientY)); if (i >= 0) { put(i); show(); } };
  el.addEventListener('pointerdown', (e) => { on = true; at(e); });
  el.addEventListener('pointermove', (e) => { if (on && e.buttons) at(e); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((x) => el.addEventListener(x, () => { on = false; }));
  el.append(...cells);
  el.show = show;
  show();
  return el;
}
function paintRow(pal, get, set) {
  const el = h('div', { class: 'paints', role: 'group', 'aria-label': 'Paints' });
  el.show = () => el.replaceChildren(...pal().map((c, i) => h('button', { type: 'button', 'aria-label': `Paint ${i + 1}`, 'aria-pressed': String(i === get()), style: `background:${c}`, onclick: () => { set(i); el.show(); el.children[i].focus(); } })));
  el.show();
  return el;
}
// Runs step() again and again until stop() is called, or until the learner leaves the page.
function ticker(el, gap, step, changed) {
  let id = 0;
  const T = { get on() { return !!id; }, stop() { clearTimeout(id); id = 0; changed(); }, start() { if (id) return; const go = () => { if (!el.isConnected) { id = 0; return; } id = setTimeout(go, gap()); step(); }; id = 1; go(); changed(); } };
  return T;
}
const EDIT = {
  light(w, keep) {
    let k = 0;
    let p = 3;
    const el = h('div', {});
    const no = h('p', { class: 'small', role: 'status' });
    const grid = paintGrid(LW, LW * LH, 'Lights, 12 across and 8 down', (i) => w.frames[k][i], (i) => { w.frames[k][i] = p; keep(); }, () => LIGHTS);
    const show = () => { grid.show(); no.textContent = `Picture ${k + 1} of ${w.frames.length}`; add.disabled = w.frames.length > 7; del.disabled = w.frames.length < 2; };
    const go = (n) => { T.stop(); k = (n + w.frames.length) % w.frames.length; show(); };
    const add = btn('Add a copy of this picture', () => { T.stop(); w.frames.splice(k + 1, 0, [...w.frames[k]]); k++; keep(); show(); }, 'chip');
    const del = btn('Remove this picture', () => { T.stop(); w.frames.splice(k, 1); k = Math.min(k, w.frames.length - 1); keep(); show(); }, 'chip');
    const playB = btn('Play', () => (T.on ? T.stop() : T.start()), 'go');
    // At most 3 pictures a second, because fast flashing can make some people ill.
    const T = ticker(el, () => 1000 / w.speed, () => { k = (k + 1) % w.frames.length; show(); }, () => { playB.textContent = T.on ? 'Stop' : 'Play'; });
    el.append(para('Each square is one person with a light. Paint a picture, add a copy, change it a little, and press Play.'), paintRow(() => LIGHTS, () => p, (i) => { p = i; }), grid, no,
      h('p', { class: 'row' }, playB, btn('Back', () => go(k - 1), 'chip'), btn('Next', () => go(k + 1), 'chip'), add, del), slide('speed', 'Pictures in one second', 1, 3, w.speed, (v) => { w.speed = v; keep(); }));
    show();
    return el;
  },
  patch(w, keep) {
    let p = 3;
    const el = h('div', {});
    const grid = paintGrid(PW, PW * PW, 'Patch, 16 by 16 squares', (i) => w.px[i], (i) => { w.px[i] = p; keep(); }, () => w.pal);
    const row = paintRow(() => w.pal, () => p, (i) => { p = i; mix(); });
    const sl = ['Red', 'Green', 'Blue'].map((n, i) => slide('st' + i, n, 0, 255, 0, (v) => { const c = w.pal[p].match(/[0-9a-f]{2}/g); c[i] = v.toString(16).padStart(2, '0'); w.pal[p] = '#' + c.join(''); keep(); row.show(); grid.show(); }));
    const mix = () => w.pal[p].match(/[0-9a-f]{2}/g).forEach((c, i) => { sl[i].querySelector('input').value = parseInt(c, 16); });
    mix();
    el.append(para('Choose a paint, and tap or draw on the patch. Paint 1 is the cloth.'), row, grid, h('details', { class: 'mission' }, h('summary', {}, 'Mix another colour for this paint'), ...sl),
      h('p', { class: 'row' }, btn('Save as a picture', () => { const c = h('canvas', {}); const big = h('canvas', { width: 1024, height: 1024 }); KINDS.patch.draw(c, w); const x = big.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, 1024, 1024); big.toBlob((b) => giveFile(b, 'my-patch.png')); }, 'chip')));
    return el;
  },
  beat(w, keep) {
    let at = -1;
    const el = h('div', {});
    const rows = TRACKS.map(([name, s], r) => h('div', { class: 'btrack', role: 'group', 'aria-label': name }, h('b', {}, name), h('div', {}, ...w.on[r].map((v, i) => { const b = h('button', { type: 'button', 'aria-label': `${name}, step ${i + 1}`, 'aria-pressed': String(!!v), onclick: () => { w.on[r][i] ^= 1; b.setAttribute('aria-pressed', String(!!w.on[r][i])); if (w.on[r][i] && !T.on) hit(s); keep(); } }); return b; }))));
    const light = () => rows.forEach((row) => [...row.lastChild.children].forEach((b, i) => b.classList.toggle('now', i === at)));
    const playB = btn('Play', () => (T.on ? T.stop() : T.start()), 'go');
    const T = ticker(el, () => 15000 / w.bpm, () => { at = (at + 1) % 16; TRACKS.forEach(([, s], r) => { if (w.on[r][at]) hit(s); }); light(); }, () => { playB.textContent = T.on ? 'Stop' : 'Play'; if (!T.on) { at = -1; light(); } });
    el.append(para('Each row is one sound, and time goes from left to right. Tap the squares to switch a sound on. The beat repeats until you stop it.'), ...rows, h('p', { class: 'row' }, playB), slide('bpm', 'Slower or faster', 60, 160, w.bpm, (v) => { w.bpm = v; keep(); }));
    return el;
  },
};

/* ---------- The page ---------- */
function studioPage() {
  const [, , link] = /^#studio(\/(.*))?$/.exec(location.hash) || [];
  const m = /^(light|patch|beat)-(.+)$/.exec(link || '');
  let kind = m ? m[1] : /^(light|patch|beat)$/.test(link || '') ? link : studio().last || 'light';
  const got = m && KINDS[kind].from(m[2]);
  const status = h('p', { class: 'small', role: 'status' });
  const keepIt = (name) => { const S = studio(); S.kept.unshift({ kind, name, w: S.draft[kind] }); S.kept.length = Math.min(S.kept.length, 30); store.save(); };
  if (m && !got) status.textContent = 'This link is not complete, so the work cannot be shown. Ask for the link again.';
  if (got) {
    const S = studio();
    const t = KINDS[kind].to(got);
    // Do not lose what the learner was making before opening the link.
    if (S.draft[kind] && S.draft[kind] !== t && !KINDS[kind].empty(draftOf(kind)) && !S.kept.some((x) => x.w === S.draft[kind])) keepIt('Before I opened a link');
    S.draft[kind] = t;
    store.save();
    status.textContent = 'This came from a link. You can change it and make it your own.';
  }
  if (link) history.replaceState(null, '', '#studio');
  const room = h('div', { class: 'g0-body studio' });
  const shelf = h('div', {});
  const tabs = h('p', { class: 'row', role: 'group', 'aria-label': 'What do you want to make?' }, ...Object.entries(KINDS).map(([k, x]) => h('button', { type: 'button', class: 'chip', 'data-k': k, onclick: () => { kind = k; status.textContent = ''; draw(); } }, x.t)));
  const draw = () => {
    studio().last = kind;
    [...tabs.children].forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.k === kind)));
    const w = draftOf(kind);
    const K = KINDS[kind];
    const save = () => { studio().draft[kind] = K.to(w); store.save(); };
    save();
    const idea = h('p', { role: 'status' });
    const name = h('input', { id: 'st-name', type: 'text', maxlength: 40, autocomplete: 'off' });
    const url = h('input', { id: 'st-link', type: 'text', readonly: true, hidden: true, 'aria-label': 'Link to this work' });
    room.replaceChildren(h('p', { class: 'row' }, btn('Give me an idea', () => { idea.textContent = 'You could try this: ' + pick(IDEAS[kind].filter((x) => !idea.textContent.endsWith(x))); }, 'chip'), btn('Start with an empty one', () => { if (!K.empty(w) && !studio().kept.some((x) => x.w === studio().draft[kind])) keepIt('Before I started again'); studio().draft[kind] = K.to(K.blank()); store.save(); draw(); }, 'chip')), idea,
      EDIT[kind](w, save),
      h('p', { class: 'row' }, h('label', { for: 'st-name' }, 'Name'), name, btn('Keep it', () => { keepIt(name.value.trim() || K.t); name.value = ''; shelve(); say('Kept'); }, 'go'), btn('Copy a link to it', async () => {
        url.value = location.href.split('#')[0] + `#studio/${kind}-${K.to(w)}`;
        try { await navigator.clipboard.writeText(url.value); share.textContent = 'The link is copied. It holds only your work, and not your name.'; } catch (e) { url.hidden = false; url.select(); share.textContent = 'Copy the link in the box. It holds only your work, and not your name.'; }
      }, 'chip')), share, url);
    share.textContent = '';
    shelve();
  };
  const share = h('p', { class: 'small', role: 'status' });
  const shelve = () => {
    const L = keptWorks();
    shelf.replaceChildren(...(L.length ? L.map((x) => { const c = h('canvas', { role: 'img', 'aria-label': `${KINDS[x.kind].t}: ${x.name}` }); KINDS[x.kind].draw(c, KINDS[x.kind].from(x.w)); return h('div', { class: 'swork' }, c, h('b', {}, String(x.name)), h('p', { class: 'row' }, btn('Open', () => { kind = x.kind; if (!KINDS[kind].empty(draftOf(kind)) && !studio().kept.some((y) => y.w === studio().draft[kind])) keepIt('Before I opened another one'); studio().draft[kind] = x.w; store.save(); draw(); tabs.scrollIntoView({ block: 'center' }); }, 'chip'), btn('Remove', () => { studio().kept = studio().kept.filter((y) => y !== x); store.save(); shelve(); }, 'quiet'))); }) : [para('Nothing here yet. Press "Keep it" when you like what you have made.')]));
  };
  draw();
  return [band('', h('h1', {}, 'Free-play studio'), para('Make anything you like. There is no right answer here, and nobody gives you a mark.', 'lead'), tabs, status, room), band('', h('h2', {}, 'What I have made'), h('div', { class: 'stshelf' }, shelf))];
}
function ownStudio() {
  const L = keptWorks();
  return L.length ? band('ownbook', h('h2', {}, 'What I have made in the studio'), h('div', { class: 'stshelf' }, h('div', {}, ...L.map((x) => { const c = h('canvas', { role: 'img', 'aria-label': `${KINDS[x.kind].t}: ${x.name}` }); KINDS[x.kind].draw(c, KINDS[x.kind].from(x.w)); return h('div', { class: 'swork' }, c, h('b', {}, String(x.name)), h('span', { class: 'small' }, KINDS[x.kind].t)); }))), h('p', { class: 'row noprint' }, h('a', { class: 'quiet', href: '#studio' }, 'Open the studio'))) : null;
}
