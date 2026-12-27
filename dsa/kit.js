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
/* Progress, kept in this browser only */
const read = key => { try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; } };
function store(key) {
  const S = Object.assign({ wall: {}, locks: {}, solved: null, seen: {} }, read(key));
  $('reset').addEventListener('click', () => { try { localStorage.removeItem(key); } catch (e) { /* no storage */ } location.reload(); });
  return [S, () => { try { localStorage.setItem(key, JSON.stringify(S)); } catch (e) { /* no storage */ } }];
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
  return id => { if (!S.wall[id]) { S.wall[id] = 1; save(); draw(); } };
}
/* A picture with speech bubbles, added when somebody runs out of tickets. says: [who, text, x, y, width, tail] */
function failPic(after, src, alt, says) {
  clearFail();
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
/* A drop-down inside a program */
const gap = (id, label, values) => { const s = el('select'); s.id = 'g-' + id; s.setAttribute('aria-label', label); s.append(...['____'].concat(values).map(v => { const o = el('option', v); o.value = v; return o; })); return s; };
return { $, el, num, tell, read, store, wall, failPic, clearFail, quiz, sorter, tin, gap };
})();
