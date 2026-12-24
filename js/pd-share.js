// What the professional development page (pd.html) and the page for students (students.html) have in common.
const pdById = (id) => PD.find((x) => x.id === id);
const TODAY = new Date(Date.now() + 288e5).toISOString().slice(0, 10); // the date in Singapore
const COST = { free: 'Free', part: 'Some of it is free', paid: 'Paid', ask: 'Ask about the price' };
const HOW = { online: 'Online', person: 'In person', both: 'Online and in person' };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const put = (id, ...kids) => document.getElementById(id).replaceChildren(...kids.flat().filter(Boolean));

const past = (x) => x.end && x.end < TODAY;
const dated = (x) => x.start && !past(x);
const day = (d) => (d.length < 10 ? `${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}` : `${+d.slice(8)} ${MONTHS[+d.slice(5, 7) - 1]} ${d.slice(0, 4)}`);
const span = (x) => {
  if (x.start.length < 10 || x.start === x.end) return day(x.start);
  const [a, b] = [day(x.start), day(x.end)].map((s) => s.split(' '));
  return a[1] === b[1] ? `${a[0]} to ${b.join(' ')}` : a[2] === b[2] ? `${a[0]} ${a[1]} to ${b.join(' ')}` : `${a.join(' ')} to ${b.join(' ')}`;
};
const daysTo = (d) => Math.round((Date.parse(d) - Date.parse(TODAY)) / 864e5);
const count = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
const out = (x, cls) => h('a', { href: x.u, target: '_blank', rel: 'noopener', class: cls }, x.n);
const copyText = async (text, b, done) => {
  const was = b.textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = done; } catch (e) { b.textContent = 'This browser did not allow it'; }
  say(b.textContent);
  setTimeout(() => { b.textContent = was; }, 2500);
};
// A line with a closing date shows only until that day, in Singapore.
document.querySelectorAll('[data-until]').forEach((e) => { e.hidden = new Date(Date.now() + 288e5).toISOString().slice(0, 10) > e.dataset.until; });
