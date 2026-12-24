// The page for students. It shows the entries in js/pd-list.js that have an "s". Each section below fills one element by its id,
// so a new layout can move, drop or repeat sections without changing the list.
const YEARS = { sec1: 'Secondary 1 or 2', sec3: 'Secondary 3 or 4', jc: 'JC or IB' };
const CODED = ['Not yet', 'A little', 'A lot'];
const NEED = ['No experience needed', 'Some experience helps', 'You need to code well'];
const GROUPS = { enter: ['Enter a contest', 'Contests'], join: ['Join other people', 'Programmes and communities'], learn: ['Learn on your own', 'Courses and practice'] };
const PRICE = { free: 'Free', part: 'Free for some', paid: 'Costs money', ask: 'The page does not say' };
const SIGN = { self: 'You sign up yourself', teacher: 'A teacher signs you up', either: 'A teacher signs you up, or a parent if you enter on your own', ask: 'The page does not say. Ask your teacher' };
const me = { year: '', coded: '', who: '', free: false };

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
    h('ul', { class: 'sp-three' }, ...Object.entries(GROUPS).map(([g, [t]]) => [best(g), t]).filter(([x]) => x).map(([x, t]) => card(x, t))),
    h('p', {}, h('a', { href: '#all' }, n < ST.length ? `See all ${n} that fit you` : `See all ${n}`)));
}

// Everything with a date, by the next day that matters
function drawDates() {
  const list = ST.filter((x) => ready(x) && dated(x) && fits(x)).sort((a, b) => next(a)[1].localeCompare(next(b)[1]));
  put('s-dates', h('h2', {}, 'Coming up'),
    list.length ? h('ul', { class: 'sp-dates' }, ...list.map((x) => { const [what, d] = next(x); return h('li', {}, h('div', {}, h('b', {}, day(d)), h('span', {}, `${what.replace(/ by$/, '')} ${left(d)}`)), h('div', {}, h('h3', {}, out(x)), para(x.t), x.note && para(x.note, 'small')), h('p', {}, SIGN[x.s.who])); }))
      : para('Nothing that fits you has a date at the moment.'));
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

function draw() { drawStart(); drawDates(); drawAll(); }
draw();
put('s-fresh', `We last checked this list on ${day(SEEN)}. ${daysTo(SEEN) < -60 ? 'That was some time ago, so check every date with the organiser.' : 'Dates and rules can change, so read the organiser\'s page before you sign up.'}`);
