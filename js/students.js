// The page for students. It shows the entries in js/pd-list.js that have an "s". Each section below fills one element by its id,
// so a new layout can move, drop or repeat sections without changing the list.
const YEARS = { sec1: 'Secondary 1 or 2', sec3: 'Secondary 3 or 4', jc: 'JC or IB' };
const CODED = ['Not yet', 'A little', 'A lot'];
const NEED = ['No experience needed', 'Some experience helps', 'You need to code well'];
const GROUPS = { enter: ['Enter a contest', 'Contests'], join: ['Join other people', 'Programmes and communities'], learn: ['Learn on your own', 'Courses and practice'] };
const PRICE = { free: 'Free', part: 'Free for some', paid: 'Costs money', ask: 'The page does not say' };
const SIGN = { self: 'You sign up yourself', teacher: 'A teacher signs you up', either: 'A teacher signs you up, or a parent if you enter on your own', ask: 'The page does not say. Ask your teacher' };
const me = { year: '', coded: '', who: '', free: false, way: '', stop: +TODAY.slice(5, 7), step: 0, person: '', more: false };

const ST = PD.filter((x) => x.s).map((x) => ({ ...x, lv: x.s.lv || x.lv, t: x.s.t || x.t }));
const shut = (x) => !!x.by_ && x.by_[1] < TODAY; // sign-up is over
const waits = (x) => shut(x) || (x.k === 'student' && (past(x) || (!!x.last && !dated(x))));
const ready = (x) => !waits(x);
const fits = (x) => (!me.year || x.lv.includes(me.year)) && (me.coded === '' || x.s.need <= me.coded);
const isNew = (x) => PD_NEWS[0].added.includes(x.id);
// The next day that matters: when sign-up closes, or else when it starts, or else when it ends
const next = (x) => (x.by_ ? x.by_ : x.start > TODAY ? ['Starts', x.start] : ['Ends', x.end]);
const left = (d) => { const n = daysTo(d); return n === 0 ? 'today' : n === 1 ? 'tomorrow' : n < 60 ? `in ${n} days` : `in ${Math.round(n / 30.4)} months`; };

const note = (x) => `Hello,\n\nI would like to take part in ${x.n}.\n${x.u}\n\n${x.s.who === 'ask' ? 'The page does not say how students sign up.' : 'A teacher needs to sign students up.'}${x.by_ ? ` ${x.by_[0]} ${day(x.by_[1])}.` : ''} Is our school taking part, and may I join?\n\nThank you.`;
function askBtn(x) {
  const b = btn('Copy a note to my teacher', () => copyText(note(x), b, 'Copied. Paste it into an email'), 'quiet');
  b.setAttribute('aria-label', `Copy a note to my teacher about ${x.n}`);
  return b;
}
const facts = (x) => h('ul', { class: 'sp-facts' }, ...[['Sign-up', SIGN[x.s.who]], ['Who', x.s.age], ['Account', x.s.acc], ['Coding', NEED[x.s.need]], ['Price', PRICE[x.cost]], ['Where', HOW[x.how]]].filter(([, t]) => t).map(([k, t]) => h('li', {}, h('b', {}, k), h('span', {}, t))));
const when = (x) => (shut(x) ? `Sign-up closed on ${day(x.by_[1])}` : dated(x) ? span(x) + (x.by_ ? `. ${x.by_[0]} ${day(x.by_[1])}` : '') : x.k !== 'student' ? '' : past(x) ? `Last date: ${span(x)}` : x.last || '');
const card = (x, top) => h('li', {}, top && h('p', { class: 'sp-top' }, top), isNew(x) && h('span', { class: 'pd-new' }, 'New'), h('h3', {}, out(x)), h('p', { class: 'pd-by' }, x.by), para(x.t), when(x) && h('p', { class: 'sp-when' }, when(x)), facts(x), ready(x) && x.s.who !== 'self' && askBtn(x));

// One line that opens, for the long list
const brief = (x) => [dated(x) && next(x)[0] === 'Starts' && `Starts ${day(x.start)}`, dated(x) && x.by_ && `${x.by_[0]} ${day(x.by_[1])}`, x.cost === 'free' && 'Free', NEED[x.s.need]].filter(Boolean).join(' · ');
const row = (x, line) => h('li', {}, h('details', {}, h('summary', {}, h('b', {}, x.n, isNew(x) && h('i', { class: 'pd-new' }, 'New')), h('span', {}, line)),
  h('div', { class: 'sp-in' }, h('div', {}, h('p', { class: 'pd-by' }, x.by), para(x.t), ready(x) && when(x) && h('p', { class: 'sp-when' }, when(x)), h('p', { class: 'row' }, h('a', { class: 'mini', href: x.u, target: '_blank', rel: 'noopener', 'aria-label': `Open the page of ${x.n}` }, 'Open its page'), ready(x) && x.s.who !== 'self' && askBtn(x))), facts(x))));

// Three suggestions, one of each kind
function best(g) {
  const want = me.coded === '' ? 0 : me.coded;
  const score = (x) => (ready(x) ? 8 : 0) + (x.s.need === want ? 4 : 0) + (x.s.pick ? 3 : 0) + (x.w === 'sg' ? 1 : 0) + (dated(x) ? 1 : 0);
  return ST.filter((x) => x.s.g === g && fits(x)).sort((a, b) => score(b) - score(a))[0];
}
const choice = (label, opts, k) => h('div', {}, h('h3', {}, label), h('div', { class: 'row', role: 'group', 'aria-label': label }, ...opts.map(([v, t]) => h('button', { type: 'button', class: 'chip', 'data-me': k + v, 'aria-pressed': String(me[k] === v), onclick: () => { me[k] = me[k] === v ? '' : v; draw(); document.querySelector(`[data-me="${k + v}"]`).focus(); say(`${count(ST.filter(fits).length, 'thing')} to choose from`); } }, t))));
function drawStart() {
  const n = ST.filter(fits).length;
  put('s-start', h('h2', {}, 'Where would you like to start?'),
    h('div', { class: 'sp-me' }, choice('What year are you in?', Object.entries(YEARS), 'year'), choice('Have you written code before?', CODED.map((t, i) => [i, t]), 'coded')),
    h('h3', { class: 'sp-ask' }, 'Choose a way to explore'),
    h('div', { class: 'sp-ways', role: 'group', 'aria-label': 'Ways to explore' }, ...Object.entries(WAYS).map(([k, [t, line, pic]]) => h('button', { type: 'button', 'data-way': k, 'aria-pressed': String(me.way === k), onclick: () => go(me.way === k ? '' : k) }, h('img', { src: pic, alt: '', width: 480, height: 320 }), h('b', {}, t), h('span', {}, line)))),
    h('div', { class: 'sp-way', id: 'way' }, ...(me.way ? { year: yearWay, steps: stepWay, people: peopleWay }[me.way]()
      : [h('h3', {}, 'Not sure? Here are three to begin with'), h('ul', { class: 'sp-three' }, ...Object.entries(GROUPS).map(([g, [t]]) => [best(g), t]).filter(([x]) => x).map(([x, t]) => card(x, t)))])),
    h('p', {}, h('a', { href: '#all' }, n < ST.length ? `See all ${n} that fit you` : `See all ${n}`)));
}
// The address keeps the way, so that a teacher can share it: #year, #steps, #people or #people-tricia
const address = () => (me.way ? '#' + me.way + (me.way === 'people' && me.person ? '-' + me.person : '') : '#start');
function go(way) {
  me.way = way;
  history.replaceState(null, '', address());
  drawStart();
  document.querySelector(way ? `[data-way=${way}]` : '[data-way]').focus();
  say(way ? `${WAYS[way][0]} is shown below.` : 'Three suggestions are shown below.');
}
const again = (f, sel) => { f(); history.replaceState(null, '', address()); drawStart(); document.querySelector(sel).focus({ preventScroll: true }); };
const byId = (id) => ST.find((x) => x.id === id);
const line = (x, text, tag) => h('li', {}, tag && h('span', { class: 'sp-tag' }, tag), h('h4', {}, out(x)), para(text || x.t), h('p', { class: 'small' }, [ready(x) ? '' : 'Not open now', when(x), NEED[x.s.need], x.s.who === 'ask' ? 'Ask your teacher who signs up' : SIGN[x.s.who]].filter(Boolean).join(' · ')), ready(x) && x.s.who !== 'self' && askBtn(x));

// Way 1: a year on a map
const monthsOf = (x) => (dated(x) && !shut(x) ? [+next(x)[1].slice(5, 7)] : x.s.m || (x.start ? [+x.start.slice(5, 7)] : []));
function yearWay() {
  const on = (m) => ST.filter((x) => fits(x) && monthsOf(x).includes(m));
  const m = me.stop;
  const [school, small, id] = STOPS[m - 1];
  const x = id && byId(id);
  const here = on(m).sort((a, b) => ready(b) - ready(a));
  const say1 = (y) => (dated(y) && !shut(y) ? `${next(y)[0].replace(/ by$/, '')} ${day(next(y)[1])}` : ready(y) ? 'Around now' : 'Usually around now');
  return [h('div', { class: 'sp-loop', role: 'group', 'aria-label': 'Months' }, ...MONTHS.map((t, i) => { const n = on(i + 1).length; const now = i + 1 === +TODAY.slice(5, 7); return h('button', { type: 'button', class: now ? 'now' : '', 'data-stop': i + 1, 'aria-pressed': String(m === i + 1), 'aria-label': `${t}, ${count(n, 'thing')}${now ? ', this month' : ''}`, onclick: () => again(() => { me.stop = i + 1; }, `[data-stop="${i + 1}"]`) }, h('i', {}, String(n || '')), h('b', {}, t), now && h('span', {}, 'You are here')); })),
    h('div', { class: 'sp-stop', 'aria-live': 'polite' }, h('h3', {}, ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]), school && para(school),
      here.length ? h('ul', { class: 'sp-lines' }, ...here.map((y) => line(y, '', say1(y)))) : para(me.year || me.coded !== '' ? 'Nothing here that fits you. Do something small instead.' : 'A quiet month. Do something small.'),
      h('div', { class: 'sp-small' }, h('b', {}, 'Something small'), h('p', {}, small, ...(x && fits(x) ? [' ', out(x), '.'] : []))),
      h('p', { class: 'row' }, btn('Next stop', () => again(() => { me.stop = m % 12 + 1; }, `[data-stop="${m % 12 + 1}"]`), 'go')))];
}

// Way 2: one step at a time
function stepWay() {
  const s = STEPS[me.step];
  const l = s.ids.map(byId).filter(fits).sort((a, b) => ready(b) - ready(a)).slice(0, 3);
  return [h('h3', {}, 'Where are you now?'),
    h('div', { class: 'sp-steps', role: 'group', 'aria-label': 'Where are you now?' }, ...STEPS.map((t, i) => h('button', { type: 'button', 'data-step': i, 'aria-pressed': String(me.step === i), onclick: () => again(() => { me.step = i; }, `[data-step="${i}"]`) }, t.at))),
    h('div', { class: 'sp-stop', 'aria-live': 'polite' }, h('h3', {}, `Next: ${s.to.charAt(0).toLowerCase()}${s.to.slice(1)}`), para(s.t),
      s.does && h('ul', { class: 'sp-does' }, ...s.does.map((t) => h('li', {}, t))),
      h('ul', { class: 'sp-lines' }, s.own && h('li', {}, h('h4', {}, h('a', { href: s.own[1] }, s.own[0])), para(s.own[2])), ...l.map((x) => line(x))),
      !l.length && !s.own && para('None of these fit your year and experience. Take one choice away at the top.'),
      h('div', { class: 'sp-small' }, h('b', {}, me.step < 3 ? 'When to move on' : 'After this'), h('p', {}, s.on)))];
}

// Way 3: follow a person
function peopleWay() {
  const p = PEOPLE.find((q) => q.id === me.person);
  const pic = (q) => h('img', { src: `img/sp-${q.pic}.jpg`, alt: q.alt, width: 1200, height: 800 });
  const stops = p ? p.stops.map(([a, t]) => (Array.isArray(a) ? { own: a, t } : { x: byId(a), t })).filter((s) => s.own || fits(s.x)) : [];
  return [h('h3', {}, 'Who is most like you?'),
    h('div', { class: 'sp-people', role: 'group', 'aria-label': 'People' }, ...PEOPLE.map((q) => h('button', { type: 'button', 'data-p': q.id, 'aria-pressed': String(me.person === q.id), onclick: () => again(() => { me.person = me.person === q.id ? '' : q.id; }, `[data-p=${q.id}]`) }, h('img', { src: `img/sp-${q.pic}-s.jpg`, alt: '', width: 480, height: 320 }), h('b', {}, q.n), h('span', {}, q.likes)))),
    p ? h('div', { class: 'sp-stop', 'aria-live': 'polite' }, h('div', { class: 'sp-tale' }, pic(p), h('div', {}, h('h3', {}, p.n), ...p.t.map((t) => para(t)), p.warn && h('p', { class: 'sp-warn' }, p.warn))),
      h('h4', { class: 'sp-ask' }, `What ${p.n} did`), h('ol', { class: 'sp-lines sp-path' }, ...stops.map((s) => (s.own ? h('li', {}, h('h4', {}, h('a', { href: s.own[1] }, s.own[0])), para(s.t)) : line(s.x, s.t)))),
      stops.length < p.stops.length && para(`${count(p.stops.length - stops.length, 'more stop')} will suit you later. Take away your year at the top to see them all.`, 'small'),
      para('Kaya and her friends are made up. The contests and courses are real.', 'small')) : null].filter(Boolean);
}

// Everything with a date, by the next day that matters
function drawDates() {
  const list = ST.filter((x) => ready(x) && dated(x) && fits(x)).sort((a, b) => next(a)[1].localeCompare(next(b)[1]));
  const some = me.more ? list : list.slice(0, 5);
  put('s-dates', h('h2', {}, 'Coming up'),
    list.length ? h('ul', { class: 'sp-dates' }, ...some.map((x) => { const [what, d] = next(x); return h('li', {}, h('div', {}, h('b', {}, day(d)), h('span', {}, `${what.replace(/ by$/, '')} ${left(d)}`)), h('div', {}, h('h3', {}, out(x)), para(x.t), x.note && para(x.note, 'small')), h('p', {}, SIGN[x.s.who])); }))
      : para('Nothing that fits you has a date at the moment.'),
    some.length < list.length && h('p', { class: 'row' }, btn(`Show ${list.length - some.length} more`, () => { me.more = true; drawDates(); document.querySelectorAll('.sp-dates a')[5].focus(); }, 'chip')));
}

function drawAll() {
  const list = ST.filter((x) => fits(x) && (!me.who || (me.who === 'self') === (x.s.who === 'self')) && (!me.free || x.cost === 'free'));
  const flip = (k, v, off, t) => h('button', { type: 'button', class: 'chip', 'data-f': k + v, 'aria-pressed': String(me[k] === v), onclick: () => { me[k] = me[k] === v ? off : v; drawAll(); document.querySelector(`[data-f="${k + v}"]`).focus(); say(document.getElementById('sp-n').textContent); } }, t);
  const told = [me.year && YEARS[me.year], me.coded !== '' && `code written before: ${CODED[me.coded].toLowerCase()}`].filter(Boolean);
  const order = (a, b) => (b.s.pick || 0) - (a.s.pick || 0) || a.s.need - b.s.need;
  const later = list.filter(waits).sort(order);
  put('s-all', h('h2', {}, 'Everything'),
    told.length ? h('p', { class: 'sp-told' }, `For ${told.join(', ')}. `, btn('Show everything', () => { me.year = ''; me.coded = ''; draw(); document.getElementById('all').scrollIntoView(); }, 'quiet')) : para('Choose your year at the top of the page to see only what fits you.'),
    h('div', { class: 'row', role: 'group', 'aria-label': 'Show only' }, flip('who', 'self', '', 'I can sign up myself'), flip('who', 'school', '', 'Ask my teacher first'), flip('free', true, false, 'Free')),
    h('p', { class: 'pd-count' }, h('b', { id: 'sp-n' }, count(list.length, 'result'))),
    !list.length && para('Nothing fits all of that. Take one choice away.'),
    ...Object.entries(GROUPS).map(([g, [, t]]) => [t, list.filter((x) => ready(x) && x.s.g === g).sort(order)]).filter(([, l]) => l.length).map(([t, l]) => h('section', { class: 'pd-group' }, h('h3', {}, t), h('ul', { class: 'sp-rows' }, ...l.map((x) => row(x, brief(x)))))),
    later.length && h('section', { class: 'pd-group' }, h('h3', {}, 'Not open now'), para('Look at when each one was last held, and plan ahead for the next one.'),
      h('ul', { class: 'sp-rows' }, ...later.map((x) => row(x, when(x))))));
}

function readAddress() {
  const [way, person] = location.hash.slice(1).split('-');
  if (!Object.hasOwn(WAYS, way)) return false;
  me.way = way;
  if (way === 'people') me.person = PEOPLE.some((p) => p.id === person) ? person : '';
  return true;
}
function draw() { drawStart(); drawDates(); drawAll(); }
const linked = readAddress();
draw();
if (linked) document.getElementById('way').scrollIntoView();
addEventListener('hashchange', () => { if (readAddress()) { drawStart(); document.getElementById('way').scrollIntoView(); } });
put('s-fresh', `We last checked this list on ${day(SEEN)}. ${daysTo(SEEN) < -60 ? 'That was some time ago, so check every date with the organiser.' : 'Dates and rules can change, so read the organiser\'s page before you sign up.'}`);
