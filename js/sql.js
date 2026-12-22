// A small teaching version of SQL that runs on plain arrays. It covers SELECT (with WHERE, IS NULL, one JOIN or LEFT JOIN, GROUP BY, ORDER BY and LIMIT),
// INSERT, UPDATE and DELETE. runSQL(db, text) returns { cols, rows } or { changed, table }. Problems are thrown as readable errors.
// db: { tableName: { cols: [...], rows: [[...], ...] } }
function runSQL(db, text) {
  const KEY = /^(SELECT|DISTINCT|FROM|JOIN|INNER|LEFT|OUTER|IS|NULL|ON|WHERE|AND|OR|NOT|LIKE|GROUP|ORDER|BY|ASC|DESC|LIMIT|AS|INSERT|INTO|VALUES|UPDATE|SET|DELETE)$/i;
  const AGG = /^(COUNT|SUM|AVG|MIN|MAX)$/i;
  const src = text.replace(/[\u2018\u2019]/g, "'").replace(/--[^\n]*/g, ' ').trim().replace(/;\s*$/, '');
  if (!src) throw new Error('Type a query first');
  if (src.includes(';')) throw new Error('Run one statement at a time');
  const T = [];
  const re = /\s+|('(?:[^']|'')*')|("[^"]*")|(\d+(?:\.\d+)?)|([A-Za-z_]\w*(?:\.[A-Za-z_]\w*)?)|(<=|>=|<>|!=|[=<>(),*-])/gy;
  while (re.lastIndex < src.length) {
    const at = re.lastIndex;
    const m = re.exec(src);
    if (!m) throw new Error(src[at] === "'" ? "A text value is missing its closing '" : `The character ${src[at]} is not expected here`);
    if (m[2]) throw new Error("Put text values in single quotes, like 'cat'");
    if (m[1]) T.push({ s: m[1].slice(1, -1).replace(/''/g, "'") });
    else if (m[3]) T.push({ n: +m[3] });
    else if (m[4]) T.push(KEY.test(m[4]) ? { k: m[4].toUpperCase() } : { w: m[4] });
    else if (m[5]) T.push({ o: m[5] });
  }
  let i = 0;
  const show = (t) => (t ? t.k || t.w || t.o || (t.s !== undefined ? `'${t.s}'` : String(t.n)) : 'the end');
  const is = (x) => !!T[i] && (T[i].k === x || T[i].o === x);
  const opt = (x) => is(x) && !!++i;
  const need = (x) => { if (!opt(x)) throw new Error(`Expected ${x} but found ${show(T[i])}`); };
  const word = (what) => { const t = T[i++]; if (!t || !t.w) throw new Error(`Expected ${what} but found ${show(t)}`); return t.w; };
  const tableOf = (name) => {
    const k = Object.keys(db).find((x) => x.toLowerCase() === name.toLowerCase());
    if (!k) throw new Error(`There is no table called ${name}`);
    return k;
  };
  let used = [];
  const colOf = (name) => {
    const [a, b] = name.toLowerCase().split('.');
    const hits = used.flatMap((t) => db[t].cols.filter((c) => c.toLowerCase() === (b || a) && (!b || t.toLowerCase() === a)).map((c) => `${t}.${c}`));
    if (!hits.length) throw new Error(`There is no column called ${name}`);
    if (hits.length > 1) throw new Error(`Both tables have a column called ${name}. Write ${hits[0]} or ${hits[1]}`);
    return hits[0];
  };
  const value = () => {
    const neg = opt('-');
    const t = T[i++];
    if (t && t.n !== undefined) return () => (neg ? -t.n : t.n);
    if (t && t.s !== undefined && !neg) return () => t.s;
    if (t && t.w && !neg) { const c = colOf(t.w); return (r) => r[c]; }
    throw new Error(`Expected a value but found ${show(t)}`);
  };
  const low = (v) => (typeof v === 'string' ? v.toLowerCase() : v);
  const test = () => {
    if (opt('NOT')) { const f = test(); return (r) => !f(r); }
    if (opt('(')) { const f = either(); need(')'); return f; }
    const a = value();
    if (opt('LIKE')) {
      const p = value();
      return (r) => new RegExp('^' + String(p(r)).replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$', 'i').test(String(a(r)));
    }
    if (opt('IS')) { const not = opt('NOT'); need('NULL'); return (r) => (a(r) === null) !== not; }
    const o = T[i++];
    if (!o || !['=', '<', '>', '<=', '>=', '<>', '!='].includes(o.o)) throw new Error(`Expected a comparison such as = or > but found ${show(o)}`);
    const b = value();
    return (r) => {
      const x = a(r);
      const y = b(r);
      if (x === null || y === null) return false;
      if (typeof x !== typeof y) return o.o === '<>' || o.o === '!=';
      return { '=': x === y, '<>': x !== y, '!=': x !== y, '<': x < y, '>': x > y, '<=': x <= y, '>=': x >= y }[o.o];
    };
  };
  const both = () => { let f = test(); while (opt('AND')) { const a = f; const b = test(); f = (r) => a(r) && b(r); } return f; };
  const either = () => { let f = both(); while (opt('OR')) { const a = f; const b = both(); f = (r) => a(r) || b(r); } return f; };
  const where = () => (opt('WHERE') ? either() : () => true);
  const end = () => { if (i < T.length) throw new Error(`${show(T[i])} is not expected here. Check the order of the clauses`); };
  const obj = (t, row) => Object.fromEntries(db[t].cols.map((c, k) => [`${t}.${c}`, row[k]]));

  if (opt('INSERT')) {
    need('INTO');
    const t = tableOf(word('a table name'));
    used = [t];
    let cols = db[t].cols;
    if (opt('(')) { cols = []; do cols.push(colOf(word('a column name')).split('.')[1]); while (opt(',')); need(')'); }
    need('VALUES');
    need('(');
    const vals = [];
    do { if (T[i] && T[i].w) throw new Error(`Put the text ${T[i].w} in single quotes`); vals.push(value()({})); } while (opt(','));
    need(')');
    end();
    if (vals.length !== cols.length) throw new Error(`There are ${cols.length} columns but ${vals.length} values`);
    const row = db[t].cols.map((c) => (cols.includes(c) ? vals[cols.indexOf(c)] : null));
    if (db[t].rows.some((r) => r[0] === row[0])) throw new Error(`The primary key ${row[0]} is already in use`);
    db[t].rows.push(row);
    return { changed: 1, table: t };
  }
  if (opt('UPDATE')) {
    const t = tableOf(word('a table name'));
    used = [t];
    need('SET');
    const sets = [];
    do { const c = colOf(word('a column name')).split('.')[1]; need('='); sets.push([db[t].cols.indexOf(c), value()]); } while (opt(','));
    const f = where();
    end();
    let n = 0;
    for (const r of db[t].rows) { const x = obj(t, r); if (f(x)) { n++; for (const [k, v] of sets) r[k] = v(x); } }
    return { changed: n, table: t };
  }
  if (opt('DELETE')) {
    need('FROM');
    const t = tableOf(word('a table name'));
    used = [t];
    const f = where();
    end();
    const was = db[t].rows.length;
    db[t].rows = db[t].rows.filter((r) => !f(obj(t, r)));
    return { changed: was - db[t].rows.length, table: t };
  }
  need('SELECT');
  const distinct = opt('DISTINCT');
  // The columns come before the tables, so read them now and look them up later.
  const items = [];
  const item = () => {
    const t = T[i++];
    if (t && t.o === '*') return { star: true };
    if (!t || !t.w) throw new Error(`Expected a column name but found ${show(t)}`);
    if (!is('(')) return { col: t.w };
    if (!AGG.test(t.w)) throw new Error(`${t.w} is not a function here. Try COUNT, SUM, AVG, MIN or MAX`);
    i++;
    const of = opt('*') ? '*' : word('a column name');
    need(')');
    return { agg: t.w.toUpperCase(), of };
  };
  do { const it = item(); if (opt('AS')) it.as = word('a new name'); items.push(it); } while (opt(','));
  need('FROM');
  used = [tableOf(word('a table name'))];
  let rows = db[used[0]].rows.map((r) => obj(used[0], r));
  if (is('INNER') || is('JOIN') || is('LEFT')) {
    const left = opt('LEFT');
    opt(left ? 'OUTER' : 'INNER');
    need('JOIN');
    const t = tableOf(word('a table name'));
    used.push(t);
    need('ON');
    const f = test();
    const none = obj(t, db[t].cols.map(() => null));
    rows = rows.flatMap((a) => { const hits = db[t].rows.map((r) => ({ ...a, ...obj(t, r) })).filter(f); return hits.length || !left ? hits : [{ ...a, ...none }]; });
  }
  rows = rows.filter(where());
  const calc = (it, g) => {
    if (!it.agg) return g.length ? g[0][colOf(it.col)] : null;
    if (it.of === '*') { if (it.agg !== 'COUNT') throw new Error(`${it.agg} needs a column name`); return g.length; }
    const v = g.map((r) => r[colOf(it.of)]).filter((x) => x !== null);
    if (it.agg === 'COUNT') return v.length;
    if (!v.length) return null;
    if (it.agg === 'MIN' || it.agg === 'MAX') return v.reduce((a, b) => ((it.agg === 'MIN' ? b < a : b > a) ? b : a));
    if (v.some((x) => typeof x !== 'number')) throw new Error(`${it.agg} works only on a column of numbers`);
    const s = v.reduce((a, b) => a + b, 0);
    return it.agg === 'SUM' ? s : Math.round(100 * s / v.length) / 100;
  };
  let by = null;
  if (opt('GROUP')) { need('BY'); by = colOf(word('a column name')); }
  const cols = items.flatMap((it) => (it.star ? used.flatMap((t) => db[t].cols.map((c) => ({ col: `${t}.${c}`, name: c }))) : [{ ...it, name: it.as || (it.agg ? `${it.agg}(${it.of})` : it.col) }]));
  cols.forEach((c) => { if (c.col) colOf(c.col); else if (c.of !== '*') colOf(c.of); });
  const aggs = cols.some((c) => c.agg);
  if (aggs || by) {
    const loose = cols.find((c) => !c.agg && colOf(c.col) !== by);
    if (loose) throw new Error(`${loose.name} has many values for each result. Add GROUP BY ${loose.name}, or remove it`);
  }
  let groups = by ? Object.values(Object.groupBy(rows, (r) => r[by])) : aggs ? [rows] : rows.map((r) => [r]);
  if (opt('ORDER')) {
    need('BY');
    const keys = [];
    do {
      const it = item();
      if (it.star) throw new Error('ORDER BY needs a column name');
      const named = it.col && cols.find((c) => c.name.toLowerCase() === it.col.toLowerCase() && c.agg);
      const k = named || it;
      if (k.col) colOf(k.col);
      keys.push([k, opt('DESC') ? -1 : (opt('ASC'), 1)]);
    } while (opt(','));
    groups = groups.map((g) => [g, keys.map(([k]) => calc(k, g))]).sort((a, b) => { for (let k = 0; k < keys.length; k++) { const x = low(a[1][k]); const y = low(b[1][k]); if (x !== y) return (x < y ? -1 : 1) * keys[k][1]; } return 0; }).map((x) => x[0]);
  }
  let out = groups.map((g) => cols.map((c) => calc(c, g)));
  if (distinct) out = out.filter((r, k) => out.findIndex((x) => JSON.stringify(x) === JSON.stringify(r)) === k);
  if (opt('LIMIT')) { const t = T[i++]; if (!t || t.n === undefined) throw new Error('LIMIT needs a number'); out = out.slice(0, t.n); }
  end();
  return { cols: cols.map((c) => c.name), rows: out };
}

/* The interactive: a database, a list of tasks and a box for queries. d may bring its own db, with a second version, db2, to test queries on. */
const SHELTER = () => ({
  animals: { cols: ['id', 'name', 'kind', 'age', 'days'], rows: [[1, 'Biscuit', 'dog', 3, 12], [2, 'Tofu', 'cat', 1, 5], [3, 'Pepper', 'dog', 9, 214], [4, 'Mochi', 'rabbit', 2, 48], [5, 'Smokey', 'cat', 11, 163], [6, 'Luna', 'cat', 4, 31], [7, 'Bruno', 'dog', 5, 77]] },
  visits: { cols: ['id', 'animal_id', 'visitor', 'minutes'], rows: [[1, 2, 'Aisyah', 40], [2, 1, 'Wei Ling', 25], [3, 2, 'Ravi', 35], [4, 6, 'Aisyah', 20], [5, 1, 'Joel', 30], [6, 2, 'Joel', 15], [7, 4, 'Ravi', 10]] },
});
USE.sql = (root, d, done) => {
  // The second set of data catches a query that only suits the rows on the screen.
  const fresh = () => (d.db ? JSON.parse(JSON.stringify(d.db)) : SHELTER());
  const other = () => { if (d.db) return JSON.parse(JSON.stringify(d.db2)); const b = SHELTER(); b.animals.rows.push([8, 'Oreo', 'cat', 12, 300], [9, 'Kaypoh', 'dog', 1, 2]); b.visits.rows.push([8, 7, 'Mei', 50], [9, 7, 'Mei', 5], [10, 7, 'Ravi', 5], [11, 7, 'Joel', 9]); return b; };
  let db = fresh();
  let g = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask' });
  const box = h('textarea', { class: 'code-in', rows: 4, spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', 'aria-label': 'SQL query' });
  const out = h('div', { class: 'scroll', role: 'status' });
  const data = h('div', {});
  const grid = (cols, rows) => h('table', { class: 'plain db' }, h('thead', {}, h('tr', {}, ...cols.map((c) => h('th', { scope: 'col' }, c)))), h('tbody', {}, ...rows.map((r) => h('tr', {}, ...r.map((v) => h('td', {}, v === null ? '(empty)' : String(v)))))));
  const tables = () => data.replaceChildren(...d.show.map((t) => h('div', { class: 'scroll' }, h('p', {}, h('b', {}, t)), grid(db[t].cols, db[t].rows))));
  const show = () => { ask.innerHTML = rich(g < d.tasks.length ? `**Task ${g + 1} of ${d.tasks.length}.** ${d.tasks[g].q}` : '**All tasks complete.** Keep exploring: the database is yours.'); };
  const same = (a, b, ordered) => { const f = (x) => { const r = x.rows.map((y) => JSON.stringify(y)); return JSON.stringify(ordered ? r : r.sort()); }; return f(a) === f(b); };
  const passes = (make, q, t) => {
    const a = make();
    const b = make();
    const x = runSQL(a, q);
    const y = runSQL(b, t.a);
    return x.cols && y.cols ? same(x, y, / ORDER /.test(t.a)) : !x.cols && !y.cols && Object.keys(a).every((k) => same(a[k], b[k]));
  };
  const go = () => {
    fb.clear();
    const t = d.tasks[g];
    let ok = false;
    try {
      const now = JSON.stringify(db);
      if (t) ok = passes(() => JSON.parse(now), box.value, t);
      const before = JSON.parse(now);
      const r = runSQL(db, box.value);
      if (r.cols) out.replaceChildren(r.rows.length ? grid(r.cols, r.rows) : h('p', {}, 'The query ran and found no records.'));
      else {
        out.replaceChildren(h('p', {}, `${r.changed} ${r.changed === 1 ? 'record' : 'records'} changed in ${r.table}.`));
        tables();
        if (t && !ok) { db = before; fb.hmm((r.changed > 1 ? `That changed ${r.changed} records. ` : '') + 'The change does not match the task, so it has been undone. A real database might not let you do that. ' + (/where/i.test(box.value) ? '' : 'Which clause chooses the records?')); setTimeout(tables, 1800); return; }
      }
      if (ok && r.cols && !passes(other, box.value, t)) return fb.hmm('That gives the right answer today, but it would fail when the data changes. Describe what you want, not the answer you can see.');
    } catch (e) {
      out.replaceChildren();
      return fb.hmm(e.message.replace(/</g, '&lt;') + '.');
    }
    if (!t) return;
    if (!ok) return fb.hmm('The query runs, but the result is not what the task asks for. Compare the columns, the records and their order.');
    fb.good(t.why);
    g++;
    show();
    if (g === d.tasks.length) done();
  };
  box.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) go(); });
  box.value = d.start;
  root.append(data, ask, box, h('p', { class: 'row' }, btn('Run query', go, 'go'), btn('Give me a hint', () => { const t = d.tasks[g]; if (t) fb.hmm(t.hint); }, 'quiet'), btn('Reset the data', () => { db = fresh(); out.replaceChildren(); fb.clear(); tables(); }, 'quiet')), out, fb);
  tables();
  show();
};
DRILLS.sqlcount = { n: 'Read a query', f() {
  const kinds = ['cat', 'dog'];
  const D = Array.from({ length: 6 }, (_, i) => [i + 1, pick(kinds), rand(1, 9)]);
  const k = pick(kinds);
  const n = rand(3, 7);
  const op = pick(['AND', 'OR']);
  const cmp = pick(['>', '<=']);
  const hit = D.filter((r) => { const a = r[1] === k; const b = cmp === '>' ? r[2] > n : r[2] <= n; return op === 'AND' ? a && b : a || b; });
  return { q: `The table \`animals\` holds these records (id, kind, age): ${D.map((r) => `(${r.join(', ')})`).join(', ')}. How many records does this query return?`, code: `SELECT id FROM animals WHERE kind = '${k}' ${op} age ${cmp} ${n}`, a: String(hit.length), how: hit.length ? `The matching ids are ${hit.map((r) => r[0]).join(', ')}. ${op === 'AND' ? 'Both conditions must be true.' : 'At least one condition must be true.'}` : 'No record meets both conditions.' };
} };
