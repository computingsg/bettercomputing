/* Wrong DSA: what every episode shares. Load it before episode.js. */
window.KIT = (() => {
const $ = id => document.getElementById(id);
const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e; };
const num = n => n.toLocaleString('en-SG');
/* A message. kind 'yes' is a green block with a tick, 'no' is a red block with a cross, and no kind is plain text */
const tell = (box, text, kind, title) => {
  box.classList.remove('yes', 'no');
  if (!kind) { box.textContent = text; return; }
  box.replaceChildren(el('b', title || (kind === 'yes' ? 'Right' : 'Wrong')), ' ', el('span', text));
  box.classList.add(kind);
};
/* While "Show me how" is running, nothing is saved, and nothing is added to the Wall of Wrong */
let showing = null, state, persist;
/* Progress, kept in this browser only */
const read = key => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; } };
function store(key) {
  const S = state = Object.assign({ wall: {}, locks: {}, solved: null, seen: {}, how: {} }, read(key));
  $('reset').addEventListener('click', () => { try { localStorage.removeItem(key); } catch (e) { /* no storage */ } location.reload(); });
  persist = () => { if (showing) return; try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) { /* no storage */ } };
  return [S, persist];
}
/* The Wall of Wrong. list: [id, picture, caption, clue]. Returns wrong(id), which adds a picture */
function wall(list, S, save) {
  const draw = () => {
    $('wall').replaceChildren(...list.map(([id, src, text, clue]) => {
      const f = el('figure');
      if (S.wall[id]) { const i = el('img'); i.src = src; i.alt = ''; f.append(i, el('figcaption', text)); }
      else f.append(el('div', '?', 'shut'), el('figcaption', 'Not found yet. ' + clue));
      return f;
    }));
    const n = list.filter(w => S.wall[w[0]]).length;
    $('wallcount').textContent = n === list.length ? `You have found all ${n} in this episode.` : `You have found ${n} of the ${list.length} in this episode.`;
  };
  draw();
  return id => { if (!showing && !S.wall[id]) { S.wall[id] = 1; save(); draw(); } };
}
/* A picture with speech bubbles, added when somebody runs out of tickets. says: [who, text, x, y, width, tail] */
function failPic(after, src, alt, says) {
  clearFail(); if (showing) return;
  const p = el('article', null, 'panel'), art = el('div', null, 'art flat'), i = el('img'), u = el('ul', null, 'says');
  p.id = 'failpic'; i.src = src; i.alt = alt;
  says.forEach(([who, t, x, y, w, tail]) => { const l = el('li'); l.append(el('b', who), t); l.style.cssText = `--x:${x};--y:${y};--w:${w};--t:${tail}`; u.append(l); });
  art.append(i, u); p.append(art); after.append(p);
}
const clearFail = () => { const f = $('failpic'); if (f) f.remove(); };
/* Questions with a reply for every option. opts: [text, reply, 1 if right] */
function quiz(box, opts, done) {
  const reply = box.nextElementSibling;
  box.replaceChildren(...opts.map(([text, why, ok]) => {
    const b = el('button', text);
    b.addEventListener('click', () => { tell(reply, why, ok ? 'yes' : 'no'); b.classList.add(ok ? 'yes' : 'no'); if (ok) { [...box.children].forEach(x => { x.disabled = true; }); if (done) done(); } });
    return b;
  }));
}
/* Two buttons for each job. jobs: [job, 1 if the first button is right, reply when right, reply when wrong] */
function sorter(box, labels, jobs, done) {
  let sorted = 0;
  box.replaceChildren(...jobs.map(([job, ok, yes, no]) => {
    const d = el('div', null, 'item'), r = el('div', null, 'row'), why = el('p', '', 'reply'); why.setAttribute('aria-live', 'polite');
    let first = true;
    const bs = labels.map((t, i) => { const b = el('button', t, 'plain'); b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', () => {
        const good = (i === 0) === !!ok;
        bs.forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.remove('yes', 'no'); });
        b.classList.add(good ? 'yes' : 'no'); tell(why, good ? yes : no, good ? 'yes' : 'no');
        if (first) { first = false; if (++sorted === jobs.length) done(); }
      }); return b; });
    r.append(...bs); d.append(el('p', job), r, why); return d;
  }));
}
/* The biscuit tin: four tabs, and unlock(i), which opens the end of the episode */
function tin(S, save) {
  const tabs = [1, 2, 3, 4].map(i => $('t' + i));
  const tab = i => tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; $('k' + (j + 1)).hidden = i !== j; });
  tabs.forEach((t, i) => { t.addEventListener('click', () => tab(i)); t.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowLeft: 3 }[e.key]; if (d) { const j = (i + d) % 4; tab(j); tabs[j].focus(); } }); });
  const locks = () => { tabs.forEach((t, i) => t.classList.toggle('open', !!S.locks[i + 1])); $('open').hidden = $('next').hidden = !Object.keys(S.locks).length; };
  tab(0); locks();
  return i => { S.locks[i] = 1; save(); locks(); };
}
/* "Show me how": plays the solution of a game in the real game, one step at a time, and then gives the game back to the reader.
   The button appears after two lost games, or when the hints run out. o: game (id of the box), hint (id of the button beside it), say (id of the
   message), done (the last message), begin and end (both start the game again), and steps, a generator. The first text that it yields says what the
   plan is. After that, it makes a move and yields the reason. It returns the last reason */
function guide(o) {
  const game = $(o.game), open = el('button', 'Show me how', 'plain show'); let lost = 0, off = false;
  const draw = () => { open.hidden = !!showing || off || !state.how[o.game]; };
  const ready = () => { if (showing || state.how[o.game]) return; state.how[o.game] = 1; persist(); draw(); };
  open.addEventListener('click', () => {
    const saved = JSON.stringify(state), box = el('div', null, 'guide'), text = el('p'), next = el('button', 'Next step', 'go'), stop = el('button', 'Stop', 'plain'), row = el('div', null, 'row'), count = el('b', 'Show me how');
    text.setAttribute('aria-live', 'polite'); row.append(next, stop); box.append(count, text, row);
    const others = [...game.children], finish = stay => {
      document.removeEventListener('click', away, true); document.removeEventListener('input', away, true);
      showing = null; Object.keys(state).forEach(k => delete state[k]); Object.assign(state, JSON.parse(saved));
      others.forEach(c => { c.inert = false; }); box.remove(); o.end(); draw(); if (stay) { game.scrollIntoView({ block: 'start', behavior: 'instant' }); open.focus({ preventScroll: true }); }
    };
    /* Whoever goes on somewhere else on the page has finished watching */
    const away = ev => { if (!game.contains(ev.target)) finish(false); };
    let n = 0, over = false, it;
    const step = () => {
      if (over) { finish(true); return; }
      const r = it.next(); text.textContent = r.value; if (n) count.textContent = `Step ${n}`; n++;
      if (r.done) { over = true; next.textContent = 'Now I try'; stop.hidden = true; if (o.done) tell($(o.say), o.done, 'yes', 'Done'); }
    };
    clearFail(); showing = o.game; draw(); o.begin(); others.forEach(c => { c.inert = true; }); game.append(box);
    it = o.steps(); step(); next.addEventListener('click', step); stop.addEventListener('click', () => finish(true));
    document.addEventListener('click', away, true); document.addEventListener('input', away, true);
    game.scrollIntoView({ block: 'start', behavior: 'instant' }); next.focus({ preventScroll: true });
  });
  $(o.hint).after(open); draw();
  return { ready, lost: () => { if (!showing && ++lost > 1) ready(); }, off: x => { off = x; draw(); } };
}
/* Hints for the four locks: a list for each. They stay on the page, and the last one says almost everything */
function lockHints(all) {
  all.forEach((list, i) => {
    if (!list.length) return; /* a program in the editor brings its own hints */
    const b = el('button', 'Give me a hint', 'plain'), ol = el('ol'), d = el('div', null, 'lockhints'); let n = 0;
    ol.setAttribute('aria-live', 'polite'); d.append(ol, b); $('k' + (i + 1)).append(d);
    b.addEventListener('click', () => { ol.append(el('li', list[n++])); b.textContent = 'Another hint'; b.hidden = n === list.length; });
  });
}
/* A drop-down inside a program */
const gap = (id, label, values) => { const s = el('select'); s.id = 'g-' + id; s.setAttribute('aria-label', label); s.append(...['____'].concat(values).map(v => { const o = el('option', v); o.value = v; return o; })); return s; };
/* Lines of a program that the reader puts in order with two buttons beside each line. It returns a function that gives the order as it is now */
function lines(box, list, start) {
  let now = start.slice();
  const draw = (at, up) => {
    box.replaceChildren(...now.map((k, i) => { const l = el('li'), c = el('code', list[k]), u = el('button', '↑'), d = el('button', '↓'), say = list[k].trim().split('\n')[0]; u.setAttribute('aria-label', `Move up: ${say}`); d.setAttribute('aria-label', `Move down: ${say}`); u.disabled = !i; d.disabled = i === now.length - 1; u.addEventListener('click', () => move(i, -1)); d.addEventListener('click', () => move(i, 1)); l.append(c, u, d); return l; }));
    if (at !== undefined) { const b = box.children[at].querySelectorAll('button'), x = b[up ? 0 : 1]; (x.disabled ? b[up ? 1 : 0] : x).focus({ preventScroll: true }); }
  };
  const move = (i, by) => { [now[i], now[i + by]] = [now[i + by], now[i]]; draw(i + by, by < 0); };
  draw(); return () => now.slice();
}
/* On a phone, long programs and wide maps scroll sideways. This lets the keyboard scroll them too */
document.querySelectorAll('pre, .wide-map').forEach(x => { if (!x.closest('.ed')) x.tabIndex = 0; });
return { $, el, num, tell, read, store, wall, failPic, clearFail, quiz, sorter, tin, gap, lines, guide, lockHints, showing: () => !!showing };
})();
