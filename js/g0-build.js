// Interactives for the third turn of G0: story maps, next words and cases. Loaded before js/g0.js.

/* ---------- Cases, one after another. Every choice has its own reply, and the right one is first.
   d: { cases: [{ p, fig, q, o: [[choice, reply], ..] }], end } ---------- */
USE.cases = (root, d, done) => {
  let i = 0;
  const slot = h('div', {});
  const fb = feedback();
  const draw = () => {
    const x = d.cases[i];
    if (!x) { slot.replaceChildren(para('**All done.** ' + d.end)); return done(); }
    const next = btn(i === d.cases.length - 1 ? 'Finish' : 'Next', () => { i++; fb.clear(); draw(); }, 'go');
    next.hidden = true;
    const box = h('div', { class: 'choices' }, ...shuffle(x.o).map((o) => h('button', { type: 'button', class: 'choice', 'aria-pressed': 'false', onclick: (e) => {
      box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === e.currentTarget)));
      const ok = o === x.o[0];
      fb[ok ? 'good' : 'hmm'](o[1]);
      if (ok) next.hidden = false;
    } }, h('span', { html: rich(o[0]) }))));
    slot.replaceChildren(para(`**${i + 1} of ${d.cases.length}.** ${x.p}`), figOf(x.fig) || '', para('**' + x.q + '**', 'ask'), box, h('p', { class: 'row' }, next));
  };
  draw();
  root.append(slot, fb);
};

/* ---------- Grow a story map from yes-or-no questions. A place is a path such as "YN".
   d: { asks: { path: question }, ends: { path: ending }, goals: [{ q, test({ ends, asks, paths }), why }, { q, a, hint, why }] } ---------- */
USE.storymap = (root, d, done) => {
  let asked = new Set(['']);
  let g = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const count = h('p', { class: 'mark', role: 'status' });
  const map = h('div', { class: 'storymap' });
  const inp = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'aria-label': 'Your answer', onkeydown: (e) => { if (e.key === 'Enter') check(); } });
  const num = h('p', { class: 'row short' }, inp, btn('Check', () => check(), 'go'));
  const endsOf = (p) => (asked.has(p) ? [...endsOf(p + 'Y'), ...endsOf(p + 'N')] : [p]);
  const press = (p, on) => {
    if (on) asked.add(p); else asked = new Set([...asked].filter((x) => !x.startsWith(p)));
    draw();
    const x = d.goals[g];
    if (x && x.test && x.test({ ends: endsOf(''), asks: asked.size })) { fb.good(x.why); g++; say_(); } else fb.clear();
    const b = map.querySelector(`[data-p="${p}"]`);
    if (b) b.focus({ preventScroll: true });
  };
  const check = () => {
    const x = d.goals[g];
    if (!inp.value.trim()) return fb.hmm('Type a number first.');
    if (+inp.value !== x.a) return fb.hmm(x.hint);
    fb.good(x.why); inp.value = ''; g++; say_();
  };
  const node = (p) => {
    if (!asked.has(p)) {
      const b = p in d.asks ? btn('Ask a question here', () => press(p, true), 'chip') : null;
      if (b) b.dataset.p = p;
      return h('div', { class: 'sm-end' }, h('b', {}, 'Ending'), h('span', {}, d.ends[p]), b);
    }
    const cut = p ? btn('Remove', () => press(p, false), 'quiet') : null;
    if (cut) cut.dataset.p = p;
    return h('div', { class: 'sm-ask' }, h('div', { class: 'sm-q' }, h('span', {}, d.asks[p]), cut), h('ul', {}, ...['Y', 'N'].map((k) => h('li', {}, h('i', {}, k === 'Y' ? 'Yes' : 'No'), node(p + k)))));
  };
  const draw = () => { map.replaceChildren(node('')); count.textContent = `Questions: ${asked.size}. Endings: ${endsOf('').length}.`; };
  const say_ = () => {
    const x = d.goals[g];
    ask.innerHTML = rich(x ? `**Task ${g + 1} of ${d.goals.length}.** ${x.q}` : `**All done.** ${d.end}`);
    num.hidden = !x || x.a === undefined;
    if (!x) done();
  };
  draw();
  say_();
  root.append(ask, num, fb, count, map);
};

/* ---------- Write a sentence by counting which word comes next. d: { lines: ['Badang caught the spirit.'], first } ---------- */
USE.nextword = (root, d, done) => {
  const toks = (s) => s.toLowerCase().replace(/\./g, ' .').split(/\s+/);
  const after = {};
  d.lines.map(toks).forEach((t) => t.slice(0, -1).forEach((w, i) => { (after[w] = after[w] || {})[t[i + 1]] = (after[w][t[i + 1]] || 0) + 1; }));
  const top = (w) => Object.entries(after[w]).sort((a, b) => b[1] - a[1]);
  const nice = (t) => { const s = t.join(' ').replace(/ \./, '.').replace(/badang/g, 'Badang').replace(/singapore river/g, 'Singapore River'); return s[0].toUpperCase() + s.slice(1); };
  const first = d.first.toLowerCase();
  let made = [first];
  let free = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const line = h('p', { class: 'nextline', role: 'status' });
  const opts = h('div', { class: 'turns' });
  const log = h('ol', { class: 'nightlog' });
  const src = h('ol', { class: 'pts-list srclines' });
  const mark = (w) => src.replaceChildren(...d.lines.map((l) => { const t = toks(l); const p = l.replace('.', ' .').split(' '); return h('li', {}, ...p.flatMap((x, i) => (i && t[i - 1] === w ? [i ? (x === '.' ? '' : ' ') : '', h('mark', {}, x)] : (i && x !== '.' ? ' ' : '') + x))); }));
  const same = (s) => d.lines.includes(s);
  const step = () => {
    const w = made.at(-1);
    line.textContent = nice(made) + (w === '.' ? '' : ' ...');
    if (w === '.') {
      mark('');
      fb.good(d.after);
      ask.innerHTML = rich('**The machine wrote a sentence.** Look for it in the source sentences. Now let it choose at random instead, with common words more likely. Do this three times.');
      return opts.replaceChildren(btn('Write another sentence', another, 'go'));
    }
    mark(w);
    ask.innerHTML = rich(`**The last word is "${w === 'badang' ? 'Badang' : w}".** In the source sentences, which word follows it most often?`);
    const T = top(w);
    opts.replaceChildren(...shuffle(T).map(([x, n]) => btn(x === '.' ? 'full stop' : x, () => {
      if (n < T[0][1]) return fb.hmm(`"${x === '.' ? 'full stop' : x}" follows it ${n === 1 ? 'once' : n + ' times'}. Another word follows it more often. Count the marked words again.`);
      fb.good(`Yes. It follows ${n} times.`);
      made.push(x);
      step();
    }, 'chip')));
  };
  const another = () => {
    let t;
    for (let k = 0; k < 60; k++) {
      t = [first];
      while (t.at(-1) !== '.' && t.length < 14) { const L = top(t.at(-1)); let r = Math.random() * L.reduce((s, x) => s + x[1], 0); t.push(L.find((x) => (r -= x[1]) < 0)[0]); }
      if (t.at(-1) === '.' && t.length > 4 && ![...log.children].some((x) => x.dataset.t === nice(t))) break;
    }
    const s = nice(t);
    log.append(h('li', { class: same(s) ? 'ok' : 'bad', 'data-t': s }, h('b', {}, s), h('span', {}, same(s) ? 'This is one of the source sentences, by chance.' : 'No source sentence says this. The machine did not check, and it cannot tell you.')));
    if (++free === 3) { fb.good(d.end); done(); }
  };
  step();
  root.append(h('b', {}, 'Source sentences'), src, ask, line, opts, fb, log);
};

/* ---------- Check a text claim by claim. d: { text, table: sources, bins, items, end } ---------- */
USE.claims = (root, d, done, id) => {
  root.append(h('blockquote', { class: 'msg' }, h('b', {}, 'The answer'), d.text), h('div', { class: 'gap' }, block({ table: d.table })));
  const box = h('div', { class: 'gap' });
  root.append(box);
  USE.bins(box, d, done, id);
};

/* ---------- The shift code. d: { goals: [{ q, a: text, key, hint, why }, { q, plain, key, hint, why }], end }
   A goal with `plain` shows a coded message. The learner moves the slider until it can be read. ---------- */
const shiftText = (t, k) => t.replace(/[A-Z]/g, (c) => String.fromCharCode(65 + (((c.charCodeAt(0) - 65 + k) % 26) + 26) % 26));
USE.cipher = (root, d, done, id) => {
  let g = 0;
  let key = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const strip = h('ol', { class: 'abc' });
  const out = h('p', { class: 'coded', role: 'status' });
  const show = h('output', {}, '0');
  const bar = h('input', { type: 'range', id: `k-${id}`, min: 0, max: 25, value: 0, oninput: (e) => set(+e.target.value) });
  const inp = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'characters', spellcheck: 'false', 'aria-label': 'Your answer', onkeydown: (e) => { if (e.key === 'Enter') check(); } });
  const row = h('p', { class: 'row short' }, inp, btn('Check', () => check(), 'go'));
  const read = h('p', { class: 'row' }, btn('I can read it now', () => { const x = d.goals[g]; if (key === x.key) right(); else fb.hmm(x.hint); }, 'go'));
  const right = () => { fb.good(d.goals[g].why); g++; inp.value = ''; draw(); if (g === d.goals.length) done(); };
  const check = () => {
    const x = d.goals[g];
    const v = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!v) return fb.hmm('Type your answer first.');
    if (v === String(x.a)) right(); else fb.hmm(x.hint);
  };
  const set = (k) => {
    key = (k + 26) % 26;
    bar.value = key;
    show.textContent = key;
    strip.replaceChildren(...Array.from({ length: 26 }, (_, i) => h('li', {}, h('b', {}, String.fromCharCode(65 + i)), h('small', {}, i), h('i', {}, shiftText(String.fromCharCode(65 + i), key)))));
    const x = d.goals[g];
    out.hidden = !(x && x.plain);
    if (x && x.plain) out.replaceChildren(h('small', {}, 'It arrived as'), h('span', {}, shiftText(x.plain, x.key)), h('small', {}, `Moved back by ${key}`), h('strong', {}, shiftText(x.plain, x.key - key)));
  };
  const draw = () => {
    const x = d.goals[g];
    ask.innerHTML = rich(x ? `**Task ${g + 1} of ${d.goals.length}.** ${x.q}` : `**All done.** ${d.end}`);
    row.hidden = !x || !!x.plain;
    read.hidden = !x || !x.plain;
    set(x && x.plain ? 0 : key);
  };
  root.append(ask, h('div', { class: 'keyrow' }, h('label', { for: `k-${id}` }, 'Shift: ', show), btn('−', () => set(key - 1), 'mini'), bar, btn('+', () => set(key + 1), 'mini')), out, row, read, fb, h('p', { class: 'small' }, 'Each box shows a letter, its number, and the letter that takes its place.'), strip);
  draw();
};

/* ---------- Packets, first without numbers and then with them. d: { plain: { parts, ways: [order, order] }, sent: { parts, arrive, lost }, end } ---------- */
USE.packets = (root, d, done) => {
  let step = 0;
  let row = [];
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const inbox = h('div', { class: 'tray' });
  const line = h('div', { class: 'packline', role: 'status' });
  const go = btn('Read the message', () => check(), 'go');
  const P = () => (step === 0 ? d.plain.parts : d.sent.parts);
  const have = () => (step === 0 ? d.plain.arrive : step === 1 ? d.sent.arrive : [...d.sent.arrive, d.sent.lost]);
  const card = (k, press) => h('button', { type: 'button', class: 'pack', onclick: press }, step ? h('small', {}, `${k + 1} of ${P().length}`) : null, h('b', {}, P()[k]));
  const text = (o, parts) => o.map((k) => parts[k]).join(' ');
  const draw = () => {
    const T = ['**Part 1 of 3.** These packets have just arrived. They have **no numbers**. Press them in the order that you think is right, then read the message.', '**Part 2 of 3.** This time, the sender put a number on every packet. **One has been lost.** Which one should you ask for again?', '**Part 3 of 3.** It was sent again, and here it is. Put the message together.', `**Message complete.** ${d.end}`];
    ask.innerHTML = rich(T[step]);
    const ask1 = step === 1;
    inbox.replaceChildren(...(step === 3 ? [] : have().filter((k) => !row.includes(k)).map((k) => (ask1 ? h('div', { class: 'pack still' }, h('small', {}, `${k + 1} of ${P().length}`), h('b', {}, P()[k])) : card(k, () => { row.push(k); fb.clear(); draw(); })))));
    line.replaceChildren(...(ask1 ? P().map((_, k) => btn(`Packet ${k + 1}`, () => { if (k !== d.sent.lost) return fb.hmm(`Packet ${k + 1} is here. Go through the numbers from 1, and look for the gap.`); fb.good('You asked for one packet, and not for the whole message.'); step = 2; draw(); }, 'chip')) : row.length ? row.map((k) => card(k, () => { row = row.filter((x) => x !== k); fb.clear(); draw(); })) : [h('span', { class: 'small' }, 'Your message will appear here. Press a packet in it to take it out again.')]));
    go.hidden = step === 1 || step === 3;
  };
  const check = () => {
    if (row.length < have().length) return fb.hmm('Use every packet that arrived.');
    if (step === 0) {
      const W = d.plain.ways.map((o) => text(o, P()));
      const me = text(row, P());
      if (!W.includes(me)) return fb.hmm('Does it read like a sentence? Press a packet to take it out, and try again.');
      fb.good(`Your message: "${me}" It makes sense. But so does this: "${W.find((x) => x !== me)}" Which one was sent? Nobody can tell.`);
      row = [];
      step = 1;
      return draw();
    }
    if (row.some((k, i) => k !== i)) return fb.hmm('Follow the numbers, and not the order in which they arrived.');
    fb.good(`"${text(row, P())}"`);
    step = 3;
    draw();
    done();
  };
  draw();
  root.append(ask, inbox, line, h('p', { class: 'row' }, go), fb);
};

/* ---------- A relay in the middle reads and changes a message. The last mode uses real AES encryption from the browser. ---------- */
USE.relay = (root, d, done) => {
  const MODES = ['No protection', 'Shift code, key 3', 'Encryption'];
  const seen = new Set();
  let mode = 0;
  let sent = null;
  const fb = feedback();
  const inp = h('input', { type: 'text', id: 'relay-m', value: d.msg, maxlength: 60, autocomplete: 'off' });
  const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'Protection' }, ...MODES.map((t, i) => h('button', { type: 'button', onclick: () => { mode = i; sent = null; fb.clear(); draw(); } }, t)));
  const wire = h('div', { class: 'wires' });
  const acts = h('p', { class: 'row' });
  const tally = h('p', { class: 'mark', role: 'status' });
  const b64 = (u) => btoa(String.fromCharCode(...new Uint8Array(u)));
  const side = (who, what, note) => h('div', {}, h('b', {}, who), h('p', { class: 'wiretext' }, what), h('small', {}, note));
  const mark = (k) => { seen.add(k); tally.textContent = `Tests done: ${seen.size} of 6.`; if (seen.size === 6) { fb.good(d.end); done(); } };
  const send = async () => {
    const m = inp.value.trim().toUpperCase();
    if (!m) return fb.hmm('Type a message first.');
    fb.clear();
    if (mode < 2) sent = { m, w: mode ? shiftText(m, 3) : m };
    else {
      if (!window.crypto || !crypto.subtle) return fb.hmm('This browser cannot encrypt here. Open the site with https, and try again.');
      const key = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const data = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, new TextEncoder().encode(m)));
      sent = { m, w: b64(data), key, iv, data };
    }
    draw();
    mark(`${mode}s`);
  };
  const change = async () => {
    let got;
    if (mode < 2) {
      const at = sent.w.search(/\d/);
      const i = at < 0 ? sent.w.search(/[A-Z]/) : at;
      const c = sent.w[i];
      const n = i < 0 ? '?' : /\d/.test(c) ? String((+c + 2) % 10) : shiftText(c, 1);
      sent.w = i < 0 ? sent.w + '?' : sent.w.slice(0, i) + n + sent.w.slice(i + 1);
      got = [mode ? shiftText(sent.w, -3) : sent.w, 'It looks normal. The friend has no reason to doubt it.'];
    } else {
      sent.data[0] ^= 1;
      sent.w = b64(sent.data);
      try { await crypto.subtle.decrypt({ name: 'AES-GCM', iv: sent.iv }, sent.key, sent.data); got = ['?', '']; } catch (e) { got = ['This message was changed on the way. It cannot be opened.', 'The app noticed. It throws the message away and asks for it again.']; }
    }
    sent.got = got;
    draw();
    mark(`${mode}c`);
  };
  const guess = () => { const L = Array.from({ length: 25 }, (_, k) => shiftText(sent.w, -(k + 1))); sent.tried = L.slice(0, 4); draw(); };
  const draw = () => {
    [...seg.children].forEach((b, i) => b.setAttribute('aria-pressed', String(i === mode)));
    wire.replaceChildren(...(sent ? [
      side('Kaya types', sent.m, MODES[mode]),
      side('The relay sees', sent.w, `And in every case: Kaya's phone sent ${sent.w.length} characters to the chat service, just now.`),
      side('Her friend reads', sent.got ? sent.got[0] : sent.m, sent.got ? sent.got[1] : 'The message arrived unchanged.')] : [h('p', { class: 'small' }, 'Press Send to see what each of them gets.')]),
    ...(sent && sent.tried ? [h('div', { class: 'tried' }, h('b', {}, 'The relay tries each key'), h('ol', {}, ...sent.tried.map((t) => h('li', {}, t))), h('small', {}, 'It could read the message at the third try. There are only 25 keys to try.'))] : []));
    acts.replaceChildren(btn('Send', send, 'go'), ...(sent ? [btn('Relay: change one character', change, 'chip'), mode === 1 ? btn('Relay: try every key', guess, 'chip') : ''] : []));
  };
  tally.textContent = 'Tests done: 0 of 6.';
  draw();
  root.append(h('label', { class: 'saybox', for: 'relay-m' }, h('b', {}, 'The message'), inp), h('p', { class: 'small' }, 'For each kind of protection, send the message, and then let the relay change it.'), seg, acts, wire, tally, fb);
};
