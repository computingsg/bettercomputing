// The front page activity: teach the computer two signs, fool it, then fix it.
// It is a real nearest-neighbour classifier. A drawing becomes 16 by 16 squares, and is compared with every example.
const N = 16;
const box = document.getElementById('teach');
const el = (tag, cls, text) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
};
const button = (text, cls, run) => {
  const b = el('button', cls, text);
  b.type = 'button';
  b.addEventListener('click', run);
  return b;
};
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const say = (t) => { document.getElementById('live').textContent = t; };

// A drawing is a list of strokes, and a stroke is a list of points from 0 to 1.
const bounds = (d) => {
  const p = d.flat();
  const xs = p.map((q) => q[0]);
  const ys = p.map((q) => q[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};
function centred(d) {
  const [x0, y0, x1, y1] = bounds(d);
  const k = 0.76 / Math.max(x1 - x0, y1 - y0, 0.02);
  return d.map((s) => s.map(([x, y]) => [0.5 + (x - (x0 + x1) / 2) * k, 0.5 + (y - (y0 + y1) / 2) * k]));
}
const place = (d, k, dx, dy) => d.map((s) => s.map(([x, y]) => [x * k + dx, y * k + dy]));

function trace(g, d, size) {
  for (const s of d) {
    g.beginPath();
    s.forEach(([x, y], i) => (i ? g.lineTo(x * size, y * size) : g.moveTo(x * size, y * size)));
    if (s.length === 1) g.lineTo(s[0][0] * size + 0.01, s[0][1] * size);
    g.stroke();
  }
}
const small = Object.assign(document.createElement('canvas'), { width: N, height: N }).getContext('2d', { willReadFrequently: true });
function squares(d) {
  small.clearRect(0, 0, N, N);
  Object.assign(small, { lineWidth: 1.5, lineCap: 'round', lineJoin: 'round' });
  trace(small, d, N);
  const a = small.getImageData(0, 0, N, N).data;
  return Array.from({ length: N * N }, (_, i) => a[i * 4 + 3] / 255);
}
// Spread each square a little into its neighbours, so that a slightly shaky hand still matches.
const soft = (v) => v.map((_, i) => {
  const x = i % N;
  const y = (i - x) / N;
  let sum = 0;
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (x + a >= 0 && x + a < N && y + b >= 0 && y + b < N) sum += v[(y + b) * N + x + a] * (a || b ? 0.5 : 1);
  return sum;
});
function match(a, b) {
  const dot = (p, q) => p.reduce((s, v, i) => s + v * q[i], 0);
  return dot(a, b) / (Math.sqrt(dot(a, a) * dot(b, b)) || 1);
}

const SIGNS = ['A', 'B'];
const KAYA = {
  A: [Array.from({ length: 25 }, (_, i) => [0.42 + 0.28 * Math.cos(i * Math.PI / 12), 0.5 + 0.17 * Math.sin(i * Math.PI / 12)]), [[0.68, 0.5], [0.88, 0.33], [0.88, 0.67], [0.68, 0.5]], [[0.27, 0.46]]],
  B: [[[0.5, 0.12], [0.14, 0.45], [0.86, 0.45], [0.5, 0.12]], [[0.24, 0.45], [0.24, 0.86], [0.76, 0.86], [0.76, 0.45]], [[0.44, 0.86], [0.44, 0.64], [0.57, 0.64], [0.57, 0.86]]],
};
let last = [0, 0];
let fresh = [0, 0, 0]; // new drawings after the fix: right, wrong, unsure
let taught, step, fix, drawing, target;

const pad = el('canvas', 'pad');
pad.width = pad.height = 640;
pad.setAttribute('role', 'img');
pad.setAttribute('aria-label', 'Drawing pad. If you cannot draw here, press "Let Kaya draw".');
const pen = pad.getContext('2d');
function paint() {
  pen.clearRect(0, 0, 640, 640);
  Object.assign(pen, { lineWidth: 26, lineCap: 'round', lineJoin: 'round', strokeStyle: '#14233b' });
  trace(pen, drawing, 640);
}
const at = (e) => {
  const r = pad.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
};
// Kaya draws a line at a time, and the fix slides the drawing into place.
let film = 0;
function play(ms, frame, done) {
  cancelAnimationFrame(film);
  if (calm.matches) return done();
  const from = performance.now();
  const tick = (now) => {
    const t = Math.min(1, Math.max(0, (now - from) / ms));
    if (t === 1) return done();
    drawing = frame(t);
    paint();
    film = requestAnimationFrame(tick);
  };
  film = requestAnimationFrame(tick);
}
const upTo = (d, t) => {
  let left = Math.ceil(d.flat().length * t);
  return d.map((s) => { const part = s.slice(0, Math.max(0, left)); left -= s.length; return part; }).filter((s) => s.length);
};
// Adds points along the straight lines, so that they are drawn at an even speed.
const fine = (d) => d.map((s) => s.flatMap((q, i) => {
  if (!i) return [q];
  const [x, y] = s[i - 1];
  const n = Math.max(1, Math.round(Math.hypot(q[0] - x, q[1] - y) / 0.03));
  return Array.from({ length: n }, (_, k) => [x + (q[0] - x) * (k + 1) / n, y + (q[1] - y) * (k + 1) / n]);
}));
let down = false;
pad.addEventListener('pointerdown', (e) => {
  if (step > 5 && step < 8) return;
  cancelAnimationFrame(film);
  down = true;
  pad.setPointerCapture(e.pointerId);
  drawing.push([at(e)]);
  paint();
});
pad.addEventListener('pointermove', (e) => {
  if (!down) return;
  drawing.at(-1).push(at(e));
  paint();
});
for (const end of ['pointerup', 'pointercancel']) pad.addEventListener(end, () => {
  if (!down) return;
  down = false;
  render();
});

function grid(d, label) {
  const f = el('figure', 'seen');
  const c = Object.assign(document.createElement('canvas'), { width: N, height: N });
  const g = c.getContext('2d');
  squares(d).forEach((v, i) => {
    g.fillStyle = `rgba(20,35,59,${v})`;
    g.fillRect(i % N, Math.floor(i / N), 1, 1);
  });
  c.setAttribute('role', 'img');
  c.setAttribute('aria-label', label);
  f.append(c, el('figcaption', '', label));
  return f;
}
const ready = (d) => (fix ? centred(d) : d);
function scores() {
  const v = soft(squares(ready(drawing)));
  return SIGNS.map((_, k) => Math.max(...taught.filter((t) => t.k === k).map((t) => match(v, soft(squares(ready(t.d)))))));
}
const verdict = (s) => (Math.max(...s) < 0.3 || Math.abs(s[0] - s[1]) < 0.05 ? -1 : s[0] > s[1] ? 0 : 1);
const words = (k) => (k < 0 ? 'I cannot tell.' : `I think it is sign ${SIGNS[k]}.`);

function go(n) {
  cancelAnimationFrame(film);
  step = n;
  if (n < 6 || n === 8) drawing = [];
  render();
}
function kaya() {
  const k = step < 4 ? Math.floor(step / 2) : step === 8 ? Math.round(Math.random()) : target;
  const j = () => (Math.random() - 0.5) * 0.05;
  const d = fine(step === 5 ? place(KAYA[SIGNS[k]], 0.27, 0.03, 0.04) : step === 8 ? place(KAYA[SIGNS[k]], 0.4 + j(), 0.3 + 6 * j(), 0.3 + 6 * j()) : place(KAYA[SIGNS[k]], 0.95 + j(), 0.025 + j(), 0.025 + j()));
  play(700, (t) => upTo(d, t), () => { drawing = d; render(); });
}
function start() {
  taught = [];
  last = [0, 0];
  fix = false;
  target = 1;
  go(0);
}

const brief = el('div', 'brief');
const panel = el('div', 'panel');
const tools = el('div', 'tools');
const left = el('div', 'left');
left.append(pad, tools);

function render() {
  paint();
  const has = drawing.length > 0;
  const out = [];
  const h = (t) => { const e = el('h3', '', t); out.push(e); };
  const p = (t) => out.push(el('p', '', t));
  const row = (...b) => { const r = el('p', 'row'); r.append(...b); out.push(r); };
  const guess = () => {
    const s = scores();
    const k = verdict(s);
    const g = el('div', 'guess');
    const bars = el('div', 'votes');
    SIGNS.forEach((n, i) => {
      const v = Math.round(Math.max(0, s[i]) * 100);
      const m = el('i', 'level');
      m.append(el('i'));
      m.firstChild.style.width = v + '%';
      if (!calm.matches && last[i] !== v) m.firstChild.animate([{ width: last[i] + '%' }, { width: v + '%' }], { duration: 500, easing: 'cubic-bezier(.2,.8,.2,1)' });
      last[i] = v;
      const line = el('div', k === i ? 'win' : '');
      line.append(el('span', '', `Like ${n}`), m, el('span', '', v + '%'));
      bars.append(line);
    });
    g.append(grid(ready(drawing), 'What it sees'), bars);
    out.push(el('p', 'verdict', words(k)), g, el('p', 'small', 'Each bar shows how closely your drawing matches an example of that sign. They are not chances, so both can be high.'));
    say(words(k));
    return k;
  };
  tools.replaceChildren();
  if (step < 6 || step === 8) {
    const clear = button('Clear', 'quiet', () => { cancelAnimationFrame(film); drawing = []; render(); });
    clear.disabled = !has;
    tools.append(clear, button('Let Kaya draw', 'quiet', kaya));
  }
  if (step < 4) {
    const n = SIGNS[Math.floor(step / 2)];
    h(step % 2 ? `Draw sign ${n} once more` : step ? 'Now invent sign B' : 'Invent a sign, and draw it big');
    p(step % 2 ? 'Make it about the same. Nobody draws a sign in exactly the same way twice, so the computer needs more than one example.' : step ? 'Make it look quite different from sign A.' : 'It can be anything: a fish, a lightning bolt, a mark that only you know. This is sign A.');
    const b = button(`Teach it: this is sign ${n}`, 'go', () => {
      taught.push({ k: Math.floor(step / 2), d: drawing });
      go(step + 1);
    });
    b.disabled = !has;
    row(b);
  } else if (step === 4) {
    h('Test it');
    p('Draw one of your signs. Do not say which.');
    if (has) {
      const k = guess();
      const right = button('It is right', 'go', () => { target = k; go(5); });
      right.disabled = k < 0;
      row(right, ...SIGNS.map((n, i) => (i === k ? '' : button(`No, that was ${n}`, 'quiet', () => { taught.push({ k: i, d: drawing }); say(`It has learned one more example of sign ${n}.`); go(4); }))));
    }
  } else if (step === 5) {
    h(`It works. Now fool it with sign ${SIGNS[target]}`);
    p(`Draw sign ${SIGNS[target]} again, but make it tiny and push it into a corner. A friend would still know it.`);
    if (has) {
      const k = guess();
      if (k === target) p('It got that one. Clear the pad, and try smaller or closer to the edge.');
      else row(button(k < 0 ? 'It is unsure. Show me why' : 'Fooled! Show me why', 'go', () => go(6)));
    }
  } else if (step === 6) {
    h('It never saw a sign. It saw squares.');
    const pair = el('div', 'pair');
    pair.append(grid(taught.find((t) => t.k === target).d, `You taught it this ${SIGNS[target]}`), grid(drawing, `Then you drew this ${SIGNS[target]}`));
    out.push(pair);
    p('It compares where the ink is, and nearby squares count a little too. Your tiny sign put its ink in other places. You could teach it a thousand tiny signs in every corner. Or you could think of something better.');
    row(button('Centre and stretch every drawing first', 'go', () => {
      const a = drawing;
      const b = centred(a);
      const ease = (t) => 1 - (1 - t) ** 3;
      play(900, (t) => a.map((st, i) => st.map(([x, y], j) => [x + (b[i][j][0] - x) * ease(t), y + (b[i][j][1] - y) * ease(t)])), () => { drawing = b; fix = true; go(7); });
    }));
  } else if (step === 8) {
    const n = fresh[0] + fresh[1] + fresh[2];
    h('Now test it fairly');
    p('Draw either sign, any size, anywhere. Better still, ask somebody else to draw it.');
    if (has) {
      const k = guess();
      const mark = (i) => () => { fresh[i]++; go(8); };
      if (k < 0) row(button('It was unsure. Next drawing', 'go', mark(2)));
      else row(button('Right. Next drawing', 'go', mark(0)), button('Wrong. Next drawing', 'quiet', mark(1)));
    }
    if (n) p(`New drawings so far: ${n}. Right: ${fresh[0]}. Wrong: ${fresh[1]}. Unsure: ${fresh[2]}.${n > 4 ? ' This tells you about these two signs and these drawings, and not about every sign.' : ''}`);
    p('When could it be a mistake to centre and stretch every drawing? Think of a sign whose size or place means something, such as a comma and an apostrophe.');
    const a = el('a', 'quiet', 'Choose a course');
    a.href = '#courses';
    row(a, button('Start again', 'quiet', start));
  } else {
    const k = verdict(scores());
    h(k === target ? 'One idea fixed it' : 'Better, but not solved');
    guess();
    p(k === target ? 'It now gets this drawing right. That is one drawing, and it is the one that you made the fix for. A fair test needs drawings that it has never met.' : 'Your idea helped it to see the shape, but these two signs still look alike in 16 by 16 squares. More examples would help, and so would signs that differ more. Engineers go round this loop many times.');
    p('Now imagine that the sign is a face, a voice or a name. Who might it get wrong?');
    const a = el('a', 'quiet', 'Choose a course');
    a.href = '#courses';
    row(button('Test it on new drawings', 'go', () => { fresh = [0, 0, 0]; go(8); }), a, button('Start again', 'quiet', () => { start(); pad.focus?.(); }));
  }
  if (taught.length && step < 6) {
    const t = el('div', 'taught');
    t.append(...taught.map((x) => grid(x.d, `Sign ${SIGNS[x.k]}`)));
    out.push(el('p', 'small', 'What it has learned so far'), t);
  }
  const dots = el('ol', 'dots');
  ['Teach', 'Test', 'Fool', 'Fix'].forEach((t, i) => {
    const li = el('li', '', t);
    if ((step < 4 ? 0 : step === 4 ? 1 : step === 5 ? 2 : 3) === i) li.setAttribute('aria-current', 'step');
    dots.append(li);
  });
  const note = el('p', 'small', 'Your drawings stay on this page. They are not saved or sent.');
  const top = step < 6 || step === 8 ? 2 : 1; // the heading, and what to do
  brief.replaceChildren(dots, ...out.slice(0, top));
  panel.replaceChildren(...out.slice(top), ...(step ? [] : [note]));
}
box.replaceChildren(brief, left, panel);
start();

// Each fact is a hundred dots, with the right number lit.
document.querySelectorAll('.dots100').forEach((d) => {
  d.append(...Array.from({ length: 100 }, (_, i) => {
    const dot = el('i', i < d.dataset.n ? 'on' : '');
    dot.style.setProperty('--i', i);
    return dot;
  }));
});
// Things move only while they can be seen.
const watch = new IntersectionObserver((list) => list.forEach((e) => {
  e.target.classList.toggle('live', e.isIntersecting);
  if (e.isIntersecting) e.target.classList.add('met');
}), { threshold: 0.15 });
document.querySelectorAll('.lifted,.dots100,.view,.spot').forEach((e) => watch.observe(e));

// A line with a closing date shows only until that day, in Singapore.
document.querySelectorAll('[data-until]').forEach((e) => { e.hidden = new Date(Date.now() + 288e5).toISOString().slice(0, 10) > e.dataset.until; });

// The spotlight. The line under a slide's name fills up, and then the next slide comes. It waits while somebody points at it, and stops once they choose.
const spot = document.querySelector('.spot');
const reel = spot.querySelector('.reel');
spot.querySelectorAll('.open[hidden],button[hidden]').forEach((e) => e.remove()); // a slide whose last day has passed
const slides = [...reel.children];
const nav = spot.querySelector('.reel-nav');
const names = [...nav.querySelectorAll('button:not(.hold)')];
const hold = nav.querySelector('.hold');
let shown = 0;
slides.forEach((s, n) => s.setAttribute('aria-label', `${n + 1} of ${slides.length}`));
function mark(i) {
  shown = i;
  slides.forEach((s, n) => { s.classList.toggle('on', n === i); s.inert = n !== i; });
  names.forEach((b, n) => b.setAttribute('aria-current', String(n === i)));
}
function auto(on) {
  spot.classList.toggle('auto', on);
  hold.textContent = on ? 'Pause' : 'Play';
}
function show(i) {
  mark(i);
  reel.scrollTo({ left: slides[i].offsetLeft - slides[0].offsetLeft, behavior: calm.matches ? 'auto' : 'smooth' });
}
names.forEach((b, i) => {
  b.onclick = () => { auto(false); show(i); };
  b.firstElementChild.onanimationend = () => show((i + 1) % slides.length);
});
hold.onclick = () => auto(!spot.classList.contains('auto'));
['touchstart', 'wheel'].forEach((t) => reel.addEventListener(t, (e) => { if (t === 'touchstart' || Math.abs(e.deltaX) > Math.abs(e.deltaY)) auto(false); }, { passive: true }));
let settle;
reel.addEventListener('scroll', () => {
  clearTimeout(settle);
  settle = setTimeout(() => { const i = Math.round(reel.scrollLeft / reel.clientWidth); if (i !== shown) mark(i); }, 150);
}, { passive: true });
hold.hidden = calm.matches;
nav.hidden = false;
mark(0);
auto(!calm.matches);

// Otah, on the browser tab, falls asleep when you leave the page, and wakes when you come back.
document.addEventListener('visibilitychange', () => {
  const icon = document.querySelector('link[rel=icon][type="image/svg+xml"]');
  if (icon) icon.href = icon.href.replace(/(-nap)?\.svg$/, document.hidden ? '-nap.svg' : '.svg');
});
