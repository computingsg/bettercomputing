// The professional development page. The entries are in js/pd-list.js.
const pdById = (id) => PD.find((x) => x.id === id);
const TODAY = new Date(Date.now() + 288e5).toISOString().slice(0, 10); // the date in Singapore
const KINDS = { course: 'Courses', resource: 'Resources', people: 'Communities', student: 'For your students', event: 'Events' };
const COST = { free: 'Free', part: 'Some of it is free', paid: 'Paid', ask: 'Ask about the price' };
const HOW = { online: 'Online', person: 'In person', both: 'Online and in person' };
const TIME = { 1: 'Up to an hour', 2: 'Up to a day', 3: 'A few days or weeks', 4: 'A term or longer' };
const WHO = { sec1: 'Secondary 1 and 2', sec3: 'Secondary 3 and 4', jc: 'JC and IB' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const put = (id, ...kids) => document.getElementById(id).replaceChildren(...kids.flat().filter(Boolean));

const past = (x) => x.end && x.end < TODAY;
const LIVE = PD.filter((x) => !past(x) || x.k !== 'event'); // an event leaves the page when it is over. A course or contest stays, without its old date
const dated = (x) => x.start && !past(x);
const day = (d) => (d.length < 10 ? `${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}` : `${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`);
const span = (x) => {
  if (x.start.length < 10 || x.start === x.end) return day(x.start);
  const [a, b] = [day(x.start), day(x.end)].map((s) => s.split(' '));
  return a[1] === b[1] ? `${a[0]} to ${b.join(' ')}` : a[2] === b[2] ? `${a[0]} ${a[1]} to ${b.join(' ')}` : `${a.join(' ')} to ${b.join(' ')}`;
};
const daysTo = (d) => Math.round((Date.parse(d) - Date.parse(TODAY)) / 864e5);
const count = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
const soon = (x) => {
  const n = daysTo(x.start.length < 10 ? x.start + '-01' : x.start);
  return n < 1 ? 'On now' : n === 1 ? 'Tomorrow' : n < 60 ? `In ${n} days` : `In ${Math.round(n / 30.4)} months`;
};

// What is new in this edition, and the copies of earlier months.
const FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const edition = (m) => `${FULL[+m.slice(5) - 1]} ${m.slice(0, 4)}`;
const NOW = PD_NEWS[0];
const isNew = (x) => NOW.added.includes(x.id);
const change = (x) => (NOW.changed.find((c) => c[0] === x.id) || [])[1];
const mark = (x) => (isNew(x) ? h('span', { class: 'pd-new' }, 'New') : change(x) ? h('span', { class: 'pd-new was' }, 'Changed') : null);

// The saved plan: a list of ids, and which are done.
const PLAN = 'pd-plan1';
let plan = [];
try { plan = JSON.parse(localStorage.getItem(PLAN) || '[]').filter((p) => p && pdById(p.id)).map((p) => ({ id: p.id, done: !!p.done })); } catch (e) { plan = []; }
let kept = true;
const savePlan = () => { try { localStorage.setItem(PLAN, JSON.stringify(plan)); kept = true; } catch (e) { kept = false; } };
const inPlan = (id) => plan.some((p) => p.id === id);
function toggle(id) {
  const had = inPlan(id);
  plan = had ? plan.filter((p) => p.id !== id) : [...plan, { id, done: false }];
  savePlan();
  say(`${pdById(id).n}: ${had ? 'removed from' : 'added to'} my plan`);
  document.querySelectorAll('[data-add]').forEach(dressAdd);
  drawPlan();
}
function dressAdd(b) {
  const on = inPlan(b.dataset.add);
  b.setAttribute('aria-pressed', on);
  b.textContent = on ? 'In my plan' : 'Add to my plan';
}
const addBtn = (x) => {
  const b = h('button', { type: 'button', class: 'mini pd-add', 'data-add': x.id, 'aria-label': `Add to my plan: ${x.n}`, onclick: () => toggle(x.id) });
  dressAdd(b);
  return b;
};
const out = (x, cls) => h('a', { href: x.u, target: '_blank', rel: 'noopener', class: cls }, x.n);

// A calendar file, which Google, Apple and Outlook calendars can open.
function calFile(x) {
  const flat = (d) => d.replaceAll('-', '');
  const next = new Date(Date.parse(x.end) + 864e5).toISOString().slice(0, 10);
  const safe = (t) => t.replace(/([\\,;])/g, '\\$1');
  const fold = (l) => { const o = []; for (let i = 0; i < l.length; i += 60) o.push(l.slice(i, i + 60)); return o.join('\r\n '); };
  const text = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//computing.sg//PD//EN', 'BEGIN:VEVENT', `UID:${x.id}@computing.sg`, `DTSTAMP:${flat(TODAY)}T000000Z`, `DTSTART;VALUE=DATE:${flat(x.start)}`, `DTEND;VALUE=DATE:${flat(next)}`, `SUMMARY:${safe(x.n)}`, `LOCATION:${safe(x.place || '')}`, `DESCRIPTION:${safe(x.t)} Check the details first: ${x.u}`, `URL:${x.u}`, 'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
  const a = h('a', { download: x.id.replace(/^e-/, '') + '.ics', href: URL.createObjectURL(new Blob([text], { type: 'text/calendar' })) });
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

// Three steps for a teacher who does not want to search.
let order = -1;
function drawOrders() {
  put('orders',
    h('div', { class: 'pd-orders', role: 'group', 'aria-label': 'What would you like?' }, ...ORDERS.map(([t], i) => btn(t, () => { order = i; drawOrders(); document.querySelectorAll('.pd-orders button')[i].focus(); say(`${t}. Three steps are shown below.`); }, 'chip')).map((b, i) => { b.setAttribute('aria-pressed', i === order); return b; })),
    order >= 0 && h('div', { class: 'pd-path' }, h('p', {}, ORDERS[order][1]),
      h('ol', {}, ...ORDERS[order][2].map(([id, why]) => { const x = pdById(id); return h('li', {}, h('b', {}, why), out(x), h('span', { class: 'pd-by' }, x.by), addBtn(x)); })),
      h('p', { class: 'row' }, btn('Add all three to my plan', () => ORDERS[order][2].forEach(([id]) => inPlan(id) || toggle(id)), 'go'))));
}

// The calendar: a bar for the next twelve months, and a list under it.
const SHOWS = { all: ['Everything', () => true], sg: ['In Singapore', (x) => x.w === 'sg'], online: ['Online', (x) => x.how === 'online' || x.how === 'both'], away: ['Overseas', (x) => x.w === 'world' && x.how !== 'online'] };
let show = 'all';
let month = '';
function drawCal() {
  const list = LIVE.filter(dated).filter(SHOWS[show][1]).sort((a, b) => a.start.localeCompare(b.start));
  const months = Array.from({ length: 12 }, (_, i) => { const m = +TODAY.slice(5, 7) - 1 + i; return `${+TODAY.slice(0, 4) + Math.floor(m / 12)}-${String(m % 12 + 1).padStart(2, '0')}`; });
  const during = (x, m) => x.start.slice(0, 7) <= m && x.end.slice(0, 7) >= m;
  if (month && !list.some((x) => during(x, month))) month = '';
  const most = Math.max(1, ...months.map((m) => list.filter((x) => during(x, m)).length));
  const seen = month ? list.filter((x) => during(x, month)) : list;
  const waits = LIVE.filter((x) => x.last && !dated(x)).filter(SHOWS[show][1]);
  const again = (f, sel) => { f(); drawCal(); const b = document.querySelector(sel); if (b) b.focus(); };
  put('cal',
    h('div', { class: 'row', role: 'group', 'aria-label': 'Where' }, ...Object.entries(SHOWS).map(([k, [t]]) => h('button', { type: 'button', class: 'chip', 'data-show': k, 'aria-pressed': String(k === show), onclick: () => again(() => { show = k; }, `[data-show=${k}]`) }, t))),
    h('div', { class: 'pd-months', role: 'group', 'aria-label': 'Month' }, ...months.map((m) => {
      const here = list.filter((x) => during(x, m));
      return h('button', { type: 'button', 'data-m': m, disabled: !here.length, 'aria-pressed': String(m === month), 'aria-label': `${day(m)}, ${count(here.length, 'event')}`, onclick: () => again(() => { month = month === m ? '' : m; }, `[data-m="${m}"]`) },
        h('span', { class: 'pd-stack', style: `--most:${most}` }, ...here.map((x) => h('i', { class: x.w === 'sg' ? 'sg' : x.how === 'online' ? 'net' : '' }))), h('span', {}, MONTHS[+m.slice(5) - 1]), m.endsWith('-01') || m === months[0] ? h('small', {}, m.slice(0, 4)) : null);
    })),
    h('p', { class: 'pd-key small' }, h('span', {}, h('i', { class: 'sg' }), 'In Singapore'), h('span', {}, h('i', { class: 'net' }), 'Online'), h('span', {}, h('i', {}), 'Overseas'), 'Choose a month to see only that one.'),
    h('ul', { class: 'pd-dates' }, ...seen.map((x) => {
      const n = x.by_ && daysTo(x.by_[1]);
      return h('li', { class: x.w === 'sg' ? 'sg' : '' }, h('div', { class: 'pd-when' }, h('b', {}, span(x)), h('span', {}, soon(x))),
        h('div', {}, mark(x), h('h3', {}, out(x)), h('p', { class: 'pd-by' }, [x.by, x.place, x.cost !== 'ask' && COST[x.cost]].filter(Boolean).join(' · ')), para(x.t), x.note && para(x.note, 'small'),
          x.by_ && h('p', { class: 'pd-due' + (n < 0 ? ' shut' : '') }, n < 0 ? `${x.by_[0].replace('closes', 'closed').replace('due', 'were due')} ${day(x.by_[1])}` : `${x.by_[0]} ${day(x.by_[1])}${n < 60 ? `, in ${count(n, 'day')}` : ''}`)),
        h('div', { class: 'pd-do' }, addBtn(x), x.start.length === 10 && h('button', { type: 'button', class: 'quiet', 'aria-label': `Save to my calendar: ${x.n}`, onclick: () => calFile(x) }, 'Save to my calendar')));
    })),
    !seen.length && para('There is nothing with a date here at the moment.'),
    month && h('p', { class: 'row' }, btn('Show every month', () => again(() => { month = ''; }, '[data-show]'), 'chip')),
    waits.length && !month && h('div', { class: 'pd-waits' }, h('h3', {}, 'Dates not announced yet'), para('We found no new date for these when we last looked. Ask the organisers, or come back.'),
      h('ul', {}, ...waits.map((x) => h('li', {}, out(x), h('span', {}, x.last), addBtn(x))))));
}

// The finder
const BLANK = { q: '', kind: '', tp: '', lv: '', w: '', how: '', cost: '', time: '' };
const pick = { ...BLANK };
const opened = new Set();
const FIELDS = [
  ['tp', 'Topic', 'Any topic', TOPICS], ['lv', 'You teach', 'Any level', WHO], ['w', 'From', 'Anywhere', { sg: 'Singapore', world: 'Around the world' }],
  ['how', 'How', 'Any way', { online: 'Online', person: 'In person' }], ['cost', 'Price', 'Any price', { free: 'Free' }], ['time', 'Time you have', 'Any length', TIME],
];
const TESTS = {
  q: (x, v) => { const t = [x.n, x.by, x.t, x.note, x.place, KINDS[x.k], ...x.tp.map((k) => TOPICS[k]), ...x.lv.map((k) => WHO[k])].join(' ').toLowerCase(); return v.toLowerCase().split(/\s+/).filter(Boolean).every((w) => t.includes(w)); },
  kind: (x, v) => x.k === v,
  tp: (x, v) => x.tp.includes(v),
  lv: (x, v) => x.lv.includes(v),
  w: (x, v) => x.w === v,
  how: (x, v) => x.how === v || x.how === 'both',
  cost: (x, v) => x.cost === v,
  time: (x, v) => String(x.time) === v,
};
const found = (p) => LIVE.filter((x) => Object.keys(TESTS).every((k) => !p[k] || TESTS[k](x, p[k])));
const allowed = (k, v) => (k === 'q' ? v.slice(0, 60) : k === 'kind' ? (KINDS[v] ? v : '') : (FIELDS.find((f) => f[0] === k) || [])[3]?.[v] ? v : '');
const address = () => { const s = new URLSearchParams(Object.entries(pick).filter(([, v]) => v)).toString(); return '#find' + (s ? '?' + s : ''); };
const UNSEEN = { list: 'Not checked in full. We took this from the organiser\'s list, and have not opened its own page.', blocked: 'Not checked. The website did not let us open it, so look before you rely on this.' };
const facts = (x) => [HOW[x.how], COST[x.cost], TIME[x.time], dated(x) && span(x)].filter(Boolean);
const card = (x) => h('li', { class: x.w === 'sg' ? 'sg' : '' }, h('div', { class: 'pd-marks' }, mark(x), x.pick && h('span', { class: 'pd-pick' }, 'Our pick')), h('h4', {}, out(x)), h('p', { class: 'pd-by' }, x.by), para(x.t), x.note && para(x.note, 'small'), x.unseen && para(UNSEEN[x.unseen], 'small'), change(x) && para(`**Changed for ${edition(NOW.month)}:** ${change(x)}`, 'small'),
  h('p', { class: 'pd-facts' }, ...facts(x).map((f) => h('span', { class: f === 'Free' ? 'free' : '' }, f))), addBtn(x));
const LABEL = (k) => (k === 'q' ? `"${pick.q}"` : k === 'kind' ? KINDS[pick.kind] : FIELDS.find((f) => f[0] === k)[3][pick[k]]);

const search = h('input', { type: 'search', id: 'pd-q', placeholder: 'Try "Python" or "micro:bit"', autocomplete: 'off', maxlength: 60 });
const selects = FIELDS.map(([k, label, any, opts]) => { const s = h('select', { id: 'pd-' + k }, h('option', { value: '' }, any), ...Object.entries(opts).map(([v, t]) => h('option', { value: v }, t))); s.addEventListener('change', () => { pick[k] = s.value; refresh(); }); return h('div', {}, h('label', { for: 'pd-' + k }, label), s); });
const kindRow = h('div', { class: 'row', role: 'group', 'aria-label': 'Kind' });
const results = h('div', {});
let pause = 0;
search.addEventListener('input', () => { pick.q = search.value.trim(); clearTimeout(pause); pause = setTimeout(refresh, 180); });

function refresh() {
  history.replaceState(null, '', address());
  opened.clear();
  drawFinder();
  say(`${count(found(pick).length, 'result')}`);
}
function clearAll() { Object.assign(pick, BLANK); search.value = ''; refresh(); search.focus(); }
function drawFinder() {
  FIELDS.forEach(([k], i) => { selects[i].querySelector('select').value = pick[k]; selects[i].classList.toggle('on', !!pick[k]); });
  const list = found(pick);
  const tally = (k) => found({ ...pick, kind: k }).length;
  const had = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.kind : undefined;
  kindRow.replaceChildren(...[['', 'All'], ...Object.entries(KINDS)].map(([k, t]) => h('button', { type: 'button', class: 'chip', 'data-kind': k, 'aria-pressed': String(pick.kind === k), onclick: () => { pick.kind = k; refresh(); } }, t, h('small', {}, String(tally(k))))));
  if (had !== undefined) kindRow.querySelector(`[data-kind="${had}"]`).focus();
  const used = Object.keys(pick).filter((k) => pick[k]);
  const unsaid = pick.time || pick.how || pick.cost ? para('Some pages do not say how long a thing takes, how it is taught or what it costs. Those are left out here.', 'small') : null;
  const status = h('p', { class: 'pd-count' }, h('b', {}, count(list.length, 'result')), used.length ? btn('Clear the filters', clearAll, 'quiet') : null, used.length ? copyLink() : null);
  if (!list.length) {
    const ways = used.map((k) => [k, found({ ...pick, [k]: '' }).length]).filter(([, n]) => n);
    results.replaceChildren(status, ...[unsaid].filter(Boolean), para(ways.length ? 'Nothing fits all of that. Try taking one thing away:' : 'Nothing fits. Clear the filters, or write to us and we will look for it.'),
      h('p', { class: 'row' }, ...ways.map(([k, n]) => btn(`Without ${LABEL(k)} (${n})`, () => { pick[k] = ''; if (k === 'q') search.value = ''; refresh(); }, 'chip'))), h('p', {}, h('a', { href: '#help' }, 'Ask us for help')));
    return;
  }
  const rank = (x) => (isNew(x) ? 2 : 0) + (x.pick || 0);
  const sort = (a, b) => rank(b) - rank(a);
  const groups = Object.keys(KINDS).flatMap((k) => ['sg', 'world'].map((w) => [k, w, list.filter((x) => x.k === k && x.w === w).sort(k === 'event' ? (a, b) => (a.start || '9').localeCompare(b.start || '9') : sort)])).filter((g) => g[2].length);
  const many = groups.length > 1 ? 6 : 99;
  results.replaceChildren(status, ...[unsaid].filter(Boolean), ...groups.map(([k, w, l]) => {
    const id = k + w;
    const all = opened.has(id) || l.length <= many + 1;
    const title = k === 'student' ? KINDS[k] : `${KINDS[k]} ${w === 'sg' ? 'in Singapore' : 'around the world'}`;
    return h('section', { class: 'pd-group' }, h('h3', {}, title), h('ul', { class: 'pd-cards', id: 'g-' + id }, ...(all ? l : l.slice(0, many)).map(card)),
      !all && h('p', { class: 'row' }, btn(`Show ${l.length - many} more`, () => { opened.add(id); drawFinder(); const next = document.querySelectorAll(`#g-${id} h4 a`)[many]; if (next) next.focus(); }, 'chip')));
  }));
}
const copyText = async (text, b, done) => {
  const was = b.textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = done; } catch (e) { b.textContent = 'This browser did not allow it'; }
  say(b.textContent);
  setTimeout(() => { b.textContent = was; }, 2500);
};
function copyLink() { const b = btn('Copy a link to this search', () => copyText(location.href, b, 'Link copied'), 'quiet'); return b; }
function readAddress() {
  if (!location.hash.startsWith('#find?')) return false;
  const p = new URLSearchParams(location.hash.slice(6));
  Object.keys(BLANK).forEach((k) => { pick[k] = allowed(k, p.get(k) || ''); });
  search.value = pick.q;
  return true;
}

// My plan
const planText = () => ['My professional development plan', ...plan.map((p) => { const x = pdById(p.id); return `\n${p.done ? '[done] ' : ''}${x.n} (${x.by})${dated(x) ? '\n' + span(x) : ''}\n${x.u}`; })].join('\n');
function drawPlan() {
  const pill = document.getElementById('pill');
  pill.hidden = !plan.length;
  pill.textContent = `My plan (${plan.length})`;
  const n = plan.filter((p) => p.done).length;
  const copy = btn('Copy my plan', () => copyText(planText(), copy, 'Copied'), 'go');
  put('mine',
    !plan.length ? para('Press "Add to my plan" on anything above, and it will wait for you here. Bring the list to a talk with your head of department.')
      : [para(`${count(plan.length, 'thing')}${n ? `, ${n} done` : ''}. Three that you finish are worth more than ten that you save.`),
        h('ul', { class: 'pd-mine' }, ...plan.map((p) => { const x = pdById(p.id); const box = h('input', { type: 'checkbox', id: 'd-' + p.id }); box.checked = p.done; box.addEventListener('change', () => { p.done = box.checked; savePlan(); drawPlan(); document.getElementById('d-' + p.id).focus(); });
          return h('li', { class: p.done ? 'done' : '' }, box, h('div', {}, h('label', { for: 'd-' + p.id, class: 'sr' }, `Done: ${x.n}`), out(x), h('span', { class: 'pd-by' }, [x.by, dated(x) ? span(x) : past(x) ? 'This date has passed' : ''].filter(Boolean).join(' · '))), h('button', { type: 'button', class: 'quiet', 'aria-label': `Remove ${x.n}`, onclick: () => { toggle(p.id); document.getElementById('mine').querySelector('button,a')?.focus(); } }, 'Remove')); })),
        h('p', { class: 'row' }, copy, btn('Print or save as a PDF', () => { document.body.classList.add('only-plan'); window.print(); document.body.classList.remove('only-plan'); }, 'chip')),
        para(kept ? 'The plan is kept in this browser only.' : 'This browser is not saving your plan. Copy it before you close the page.', 'small')]);
}

// Asking for help
const MAIL = 'huatbigbig@computing.sg';
const want = { how: '', about: '' };
function drawAsk() {
  const ways = ['Blended', 'Online', 'In person', 'Something else'];
  const abouts = ['Programming', 'AI', 'Networks or security', 'Projects', 'Planning and assessment', 'Not sure yet'];
  const body = `Hello,\n\nI teach Computing and would like some support.\n\nHow: ${want.how || '(blended, online, in person or something else)'}\nAbout: ${want.about || '(tell us what you need)'}\nLevel that I teach: \nHow many teachers: \nWhen: \n\n`;
  const set = (k, list, label) => h('div', {}, h('h3', {}, label), h('div', { class: 'row', role: 'group', 'aria-label': label }, ...list.map((t) => h('button', { type: 'button', class: 'chip', 'aria-pressed': String(want[k] === t), 'data-ask': k + t, onclick: () => { want[k] = want[k] === t ? '' : t; drawAsk(); document.querySelector(`[data-ask="${k + t}"]`).focus(); } }, t))));
  const copy = btn('Copy the address', () => copyText(MAIL, copy, 'Copied'), 'chip');
  put('ask', h('h2', {}, 'Want somebody to help you? It is free.'), para('We support Computing teachers in Singapore at no charge, in whatever way suits your school. Tell us a little, and we will write the start of the email for you.'),
    h('div', { class: 'pd-ask' }, set('how', ways, 'How would you like it?'), set('about', abouts, 'What is it about?')),
    h('p', { class: 'row' }, h('a', { class: 'go', href: `mailto:${MAIL}?subject=${encodeURIComponent('Support for a Computing teacher')}&body=${encodeURIComponent(body)}` }, 'Write the email'), copy), h('p', {}, 'Or write to ', h('a', { href: 'mailto:' + MAIL }, MAIL), ' in your own words.'));
}

// Something new may be an event that is already over, so it is left out here.
function drawNews() {
  const fresh = NOW.added.map(pdById).filter((x) => x && LIVE.includes(x));
  const other = NOW.changed.map(([id, t]) => [pdById(id), t]).filter(([x]) => x && LIVE.includes(x));
  const next = LIVE.filter((x) => dated(x) && x.start.slice(0, 7) === NOW.month).length;
  put('news', h('h2', {}, `New for ${edition(NOW.month)}`),
    NOW.first ? para('This is our first edition, so everything is new. At the end of every month, we check the list again. Then you can see here what we added, changed or removed.')
      : fresh.length + other.length + NOW.gone.length ? para(`${[fresh.length && `${fresh.length} added`, other.length && `${other.length} changed`, NOW.gone.length && `${NOW.gone.length} removed`].filter(Boolean).join(', ')}. Published on ${day(NOW.on)}.`) : para(`We checked the list on ${day(NOW.on)}, and nothing needed to change.`),
    fresh.length ? h('ul', { class: 'pd-cards' }, ...fresh.map(card)) : null,
    other.length ? h('div', { class: 'pd-diff' }, h('h3', {}, 'Changed'), h('ul', {}, ...other.map(([x, t]) => h('li', {}, out(x), h('span', {}, t), addBtn(x))))) : null,
    NOW.gone.length ? h('div', { class: 'pd-diff' }, h('h3', {}, 'Removed'), h('ul', {}, ...NOW.gone.map(([n, t]) => h('li', {}, h('b', {}, n), h('span', {}, t))))) : null,
    next && !NOW.first ? h('p', {}, h('a', { href: '#dates' }, `${count(next, 'thing')} with a date in ${edition(NOW.month)}`)) : null);
  put('past', h('ul', { class: 'pd-past' }, ...PD_NEWS.map((e, i) => h('li', {}, h('a', { href: `pd/${e.month}.html` }, edition(e.month)), i ? null : ' (this one)'))));
}

put('finder', h('div', { class: 'pd-search' }, h('label', { for: 'pd-q' }, 'Search'), search), h('div', { class: 'pd-fields' }, ...selects), kindRow, results);
const age = daysTo(SEEN) * -1;
put('fresh', `We last checked this list on ${day(SEEN)}. ${PD.some((x) => x.unseen) ? 'Where we have not opened a page ourselves, the entry says so. ' : ''}An event leaves the page by itself when it is over. ` + (age > 120 ? 'That was some time ago, so check prices and dates with the organiser first.' : 'Prices and dates can change, so check with the organiser before you book.'));
if (age > 120) document.querySelector('#dates h2').after(h('p', { class: 'pd-old' }, `We last checked these dates on ${day(SEEN)}. Please check them with the organiser.`));
readAddress();
drawOrders();
drawNews();
drawCal();
drawFinder();
drawPlan();
drawAsk();
if (location.hash.startsWith('#find?')) document.getElementById('find').scrollIntoView();
addEventListener('hashchange', () => { if (readAddress()) { drawFinder(); document.getElementById('find').scrollIntoView(); } });
