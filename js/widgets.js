// Reusable activities. Each takes (root, data, done, stationId).
const W = {};

// Tap an item, then tap the group it belongs to. Works with touch, mouse and keyboard.
W.bins = (root, d, done, sid) => {
  const fb = feedback();
  const items = shuffle(d.items);
  let held = null;
  let left = items.length;
  const tray = h('div', { class: 'tray' });
  const bins = h('div', { class: 'bins' });
  const pick = (b, it) => {
    tray.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', 'true');
    held = { b, it };
  };
  for (const it of items) {
    const b = btn(it.t, () => pick(b, it), 'chip');
    b.innerHTML = `<span>${rich(it.t)}</span>`;
    b.setAttribute('aria-pressed', 'false');
    tray.append(b);
  }
  d.bins.forEach((name, i) => {
    const list = h('ul');
    const drop = h('button', { type: 'button', class: 'bin', onclick: () => {
      if (!held) return fb.hmm('Pick a card above first, then tap a group.');
      const { b, it } = held;
      if (it.b === i) {
        list.append(h('li', { html: rich(it.t) }));
        b.remove();
        held = null;
        left--;
        fb.good(it.why);
        if (!left) {
          fb.good(it.why + ' **All sorted.** ' + d.end);
          done();
        }
      } else {
        fb.hmm(it.hint || 'Think again: ' + it.why);
        gem(sid, it.why);
      }
    } }, h('b', {}, name), d.sub ? h('span', {}, d.sub[i]) : null, list);
    bins.append(drop);
  });
  root.append(tray, bins, fb);
};

// Match left to right by tapping one of each.
W.match = (root, d, done, sid) => {
  const fb = feedback();
  let a = null;
  let left = d.pairs.length;
  const L = h('div', {});
  const R = h('div', {});
  const tap = (side, i, b) => {
    if (side === 'l') {
      L.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      a = { i, b };
      return;
    }
    if (!a) return fb.hmm('Pick one on the left first.');
    const p = d.pairs[a.i];
    if (a.i === i) {
      for (const x of [a.b, b]) {
        x.disabled = true;
        x.classList.add('paired');
      }
      a = null;
      left--;
      fb.good(p[2] + (left ? '' : ' **All matched.** ' + (d.end || '')));
      if (!left) done();
    } else {
      fb.hmm(d.hint || 'Those two would not work together. What does the thing on the left need to notice?');
      gem(sid, p[2]);
    }
  };
  shuffle(d.pairs.map((_, i) => i)).forEach((i) => {
    const b = btn(d.pairs[i][0], () => tap('l', i, b), 'chip');
    b.innerHTML = `<span>${rich(d.pairs[i][0])}</span>`;
    b.setAttribute('aria-pressed', 'false');
    L.append(b);
  });
  shuffle(d.pairs.map((_, i) => i)).forEach((i) => {
    const b = btn(d.pairs[i][1], () => tap('r', i, b), 'chip');
    b.innerHTML = `<span>${rich(d.pairs[i][1])}</span>`;
    R.append(b);
  });
  root.append(h('div', { class: 'match' }, L, R), fb);
};

// Guess before you play. No right or wrong lock: the sim settles it.
W.guess = (root, d) => {
  const out = h('p', { class: 'guess-out', role: 'status' });
  const row = h('div', { class: 'row' });
  shuffle(d.options.map((o, i) => [o, i])).forEach(([o, i]) => {
    const b = btn(o, () => {
      row.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      out.textContent = i === d.a ? 'Good instinct. ' + d.why : 'Many people think so. ' + d.why;
    }, 'chip');
    b.setAttribute('aria-pressed', 'false');
    row.append(b);
  });
  root.append(h('div', { class: 'guess' }, h('p', {}, h('b', {}, 'Guess first. '), d.q), row, out));
};

// A values question with no single right answer.
W.heart = (root, d, done, sid) => {
  const out = h('div', { class: 'heart-out', role: 'status' });
  const show = (i) => {
    const o = d.options[i];
    out.replaceChildren(
      para('**What this protects.** ' + o.good),
      para('**What it may cost.** ' + o.cost),
      para('**Kaya wonders:** ' + o.ask));
  };
  const row = h('div', { class: 'choices' });
  d.options.forEach((o, i) => {
    const b = btn(o.t, () => {
      row.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
      store.s.choices[sid] = i;
      store.save();
      show(i);
      done();
    }, 'choice');
    b.setAttribute('aria-pressed', store.s.choices[sid] === i);
    row.append(b);
  });
  if (store.s.choices[sid] != null) show(store.s.choices[sid]);
  root.append(row, out);
};
