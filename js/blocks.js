// Block programming in the browser: an editor, a stage with sprites, and a simulated microcontroller.
// A block is an array: [op, ...values, body?, elseBody?]. A script is a block whose op is a hat, such as ['flag', [...]].
// A value is a number, some text, or the name of a variable or sensor. A condition is an array too: ['>', 'score', 10], ['not', c].
const HATS = ['flag', 'key', 'click', 'msg', 'start', 'always', 'button', 'radio', 'define'];
// Scratch blocks. The words are those of the Scratch 3 editor (package scratch-blocks). [category, words, starting values, number of mouths]
// In the words: %x is a space for a value (%x2 names which value), {cat:...} is a round reporter block, ⚑ and ↻ are the icons.
const DEF = {
  flag: ['event', 'when ⚑ clicked', [], 1], key: ['event', 'when %k key pressed', ['up'], 1], click: ['event', 'when this sprite clicked', [], 1], msg: ['event', 'when I receive %m', ['go'], 1],
  start: ['event', 'on start', [], 1], always: ['event', 'forever', [], 1], button: ['event', 'on button %a pressed', ['A'], 1], radio: ['event', 'on radio received', [], 1], define: ['mine', 'define %f', ['my block'], 1],
  move: ['motion', 'move %n steps', [10]], turn: ['motion', 'turn ↻ %n degrees', [15]], point: ['motion', 'point in direction %n', [90]], goto: ['motion', 'go to x: %n y: %n', [0, 0]], glide: ['motion', 'glide %n secs to x: %n y: %n', [1, 0, 0]],
  addx: ['motion', 'change x by %n', [10]], addy: ['motion', 'change y by %n', [10]], setx: ['motion', 'set x to %n', [0]], sety: ['motion', 'set y to %n', [0]], bounce: ['motion', 'if on edge, bounce', []],
  say: ['looks', 'say %s', ['Hello!']], sayfor: ['looks', 'say %s for %n seconds', ['Hello!', 2]], costume: ['looks', 'switch costume to %c', ['']], backdrop: ['looks', 'switch backdrop to %d', ['']], show: ['looks', 'show', []], hide: ['looks', 'hide', []], size: ['looks', 'set size to %n %', [100]],
  sound: ['sound', 'start sound %z', ['pop']],
  send: ['event', 'broadcast %m', ['go']],
  wait: ['control', 'wait %n seconds', [1]], repeat: ['control', 'repeat %n', [10], 1], forever: ['control', 'forever', [], 1], if: ['control', 'if %b then', [['touch', 'edge']], 1], ifelse: ['control', 'if %b then', [['touch', 'edge']], 2], until: ['control', 'repeat until %b', [['touch', 'edge']], 1], while: ['control', 'while %b', [['>', 'score', 0]], 1], for: ['control', 'for each %v in %n', ['i', 5], 1], stop: ['control', 'stop %x', []],
  ask: ['sensing', 'ask %s and wait', ['What\'s your name?']],
  set: ['data', 'set %v to %s', ['score', 0]], change: ['data', 'change %v by %n', ['score', 1]], random: ['data', 'set %v to {op:pick random %n to %n}', ['score', 1, 6]], calc: ['data', 'set %v to {op:%n %o %n}', ['score', 'score', '+', 1]], showvar: ['data', 'show variable %v', ['score']], hidevar: ['data', 'hide variable %v', ['score']],
  ladd: ['list', 'add %s to %l', ['thing', 'list']], lins: ['list', 'insert %s at %n of %l', ['thing', 1, 'list']], ldel: ['list', 'delete %n of %l', [1, 'list']], lset: ['list', 'replace item %n of %l with %s', [1, 'list', 'thing']], lget: ['data', 'set %v to {list:item %n of %l}', ['item', 1, 'list']], llen: ['data', 'set %v to {list:length of %l}', ['n', 'list']], lclear: ['list', 'delete all of %l', ['list']],
  call: ['mine', '%f', ['my block']],
  icon: ['looks', 'show icon %i', ['heart']], num: ['looks', 'show number %s', ['score']], clear: ['looks', 'clear screen', []], pin: ['pins', 'digital write pin %j to %n', ['P0', 1]], tone: ['sound', 'play tone %n for 1 beat until done', [440]], rsend: ['radio', 'radio send string %s', ['hello']], pause: ['control', 'pause (ms) %n', [500]],
};
// The same operations on a micro:bit, in the words and categories of the MakeCode editor (package pxt-microbit).
const MCDEF = {
  start: ['basic', 'on start'], always: ['basic', 'forever'], button: ['input', 'on button %a pressed'], radio: ['radio', 'on radio received {vars:receivedString}'],
  icon: ['basic', 'show icon %i'], num: ['basic', 'show number %s'], clear: ['basic', 'clear screen'], pause: ['basic', 'pause (ms) %n'], pin: ['pins', 'digital write pin %j to %n'], tone: ['music', 'play tone %n for 1 beat until done'], rsend: ['radio', 'radio send string %s'],
  repeat: ['loops', 'repeat %n times'], for: ['loops', 'for %v from 0 to %n'], while: ['loops', 'while %b'], if: ['logic', 'if %b then'], ifelse: ['logic', 'if %b then'],
  set: ['vars', 'set %v to %s'], change: ['vars', 'change %v by %n'], random: ['vars', 'set %v to {math:pick random %n to %n}'], calc: ['vars', 'set %v to {math:%n %o %n}'],
  ladd: ['arrays', '%l2 add value %s1 to end'], lins: ['arrays', '%l3 insert at %n2 value %s1'], ldel: ['arrays', '%l2 remove value at %n1'], lset: ['arrays', '%l2 set value at %n1 to %s3'], lget: ['vars', 'set %v1 to {arrays:%l3 get value at %n2}'], llen: ['vars', 'set %v to {arrays:length of array %l}'],
  define: ['mine', 'function %f'], call: ['mine', 'call %f'],
};
const BOARDOPS = ['start', 'always', 'button', 'radio', 'icon', 'num', 'clear', 'pin', 'tone', 'rsend', 'pause'];
const KEYWORDS = { up: 'up arrow', down: 'down arrow', left: 'left arrow', right: 'right arrow' };
const REPS = { 'x position': ['motion'], 'y position': ['motion'], answer: ['sensing'], timer: ['sensing'], distance: ['sensing'], 'light level': ['input'], 'sound level': ['input'], temperature: ['input', 'temperature (°C)'], tilt: ['input', 'rotation (°) roll'], received: ['vars', 'receivedString'] };
const MCICONS = ['heart', 'happy', 'sad', 'yes', 'no']; // MakeCode has these as icons. Other pictures are drawn with "show leds".
const catOf = (op, board) => ((board && MCDEF[op]) || DEF[op])[0];
// The words of a block. A few depend on the value inside: MakeCode has one block for numbers and another for text.
function wordsOf(b, board, known = () => false) {
  const op = b[0];
  const t = ((board && MCDEF[op]) || DEF[op])[1];
  if (op === 'icon' && board && b.length > 1) return b[1] === 'arrow' ? 'show arrow %i' : MCICONS.includes(b[1]) ? t : 'show leds %i';
  if ((op === 'num' || op === 'rsend') && b.length > 1) { const text = b[1] === 'received' || /\[/.test(b[1]) || (isNaN(+b[1]) && !known(b[1])); return t.replace(/number|string/, text ? 'string' : 'number'); }
  return t;
}
const plainWords = (op, board) => wordsOf([op], board).replace('⚑', 'green flag').replace('↻ ', '').replace(/\{\w+:|\}/g, '').replace('%x', 'all');
const ICONS = { heart: '0101011111111110111000100', happy: '0000001010000001000101110', sad: '0000001010000000111010001', yes: '0000000001000101010001000', no: '1000101010001000101010001', sun: '1010101110111110111010101', arrow: '0010001110101010010000100', full: '1111111111111111111111111', drop: '0010001110111111111101110' };
const SENSORS = ['x position', 'y position', 'answer', 'timer', 'light level', 'sound level', 'temperature', 'tilt', 'distance', 'received'];
const KEYNAMES = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', space: ' ' };
const FPS = 30;

// The machine: runs scripts one frame at a time, with no drawing, so that it can also be used to check answers.
function machine(d, scripts, env = {}) {
  let seed = env.seed || 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const M = { frame: 0, vars: {}, lists: {}, shown: new Set(d.watch || []), sprites: {}, keys: new Set(), sensors: { 'light level': 120, 'sound level': 60, temperature: 27, tilt: 0, distance: 50, ...env.sensors }, answer: '', said: [], sounds: [], sent: [], shownLeds: [], leds: '0'.repeat(25), pins: {}, backdrop: d.backdrop, asking: null, threads: [], error: '', over: false };
  for (const [k, v] of Object.entries(d.vars || {})) M.vars[k] = v;
  for (const [k, v] of Object.entries(d.lists || {})) M.lists[k] = v.slice();
  for (const [k, v] of Object.entries(d.sprites || { board: {} })) M.sprites[k] = { x: 0, y: 0, dir: 90, size: 100, show: true, r: 22, costume: k, ...v, name: k, text: '' };
  const fail = (t) => { M.error = t; throw new Error(t); };
  const board = d.kind === 'board';
  const val = (v, S) => {
    if (typeof v !== 'string') return v;
    if (v.trim() !== '' && !isNaN(+v)) return +v;
    if (v === 'x position') return Math.round(S.x);
    if (v === 'y position') return Math.round(S.y);
    if (v === 'timer') return M.frame / FPS;
    if (v === 'answer') return M.answer;
    if (v in M.sensors) return M.sensors[v];
    if (v in M.vars) return M.vars[v];
    return v;
  };
  const num = (v, S) => { const x = val(v, S); if (x === '' || isNaN(+x)) fail(`"${v}" is not a number or the name of a variable`); return +x; };
  // Text may contain names in [square brackets], which are replaced by their values.
  const text = (v, S) => { const x = val(v, S); return String(x).replace(/\[([^\]]+)\]/g, (m, n) => (n in M.lists ? M.lists[n].join(', ') : String(val(n, S)))); };
  const list = (n) => M.lists[n] || fail(`There is no list called ${n}`);
  // Scratch counts list items from 1, and MakeCode counts them from 0.
  const one = board ? 0 : 1;
  const at = (L, i) => { if (i < one || i > L.length - 1 + one || i % 1) fail(`There is no item ${i}. The list has ${L.length}`); return i - one; };
  const touch = (S, what) => {
    if (!S.show) return false;
    if (what === 'edge') return Math.abs(S.x) > 240 - S.r * S.size / 100 || Math.abs(S.y) > 180 - S.r * S.size / 100;
    const T = M.sprites[what];
    if (T) return T.show && Math.hypot(T.x - S.x, T.y - S.y) < (T.r * T.size + S.r * S.size) / 100;
    const Z = (d.zones || {})[what];
    return !!Z && S.x > Z[0] && S.x < Z[2] && S.y > Z[1] && S.y < Z[3];
  };
  const test = (c, S) => {
    switch (c[0]) {
      case 'not': return !test(c[1], S);
      case 'and': return test(c[1], S) && test(c[2], S);
      case 'or': return test(c[1], S) || test(c[2], S);
      case 'touch': return touch(S, c[1]);
      case 'key': return M.keys.has(c[1]);
      case 'held': return M.keys.has(c[1]);
      case 'has': return list(c[1]).some((x) => String(x).toLowerCase() === String(val(c[2], S)).toLowerCase());
      default: {
        let a = val(c[1], S);
        let b = val(c[2], S);
        if (!isNaN(+a) && !isNaN(+b) && a !== '' && b !== '') { a = +a; b = +b; } else { a = String(a).toLowerCase(); b = String(b).toLowerCase(); }
        return c[0] === '>' ? a > b : c[0] === '<' ? a < b : a === b;
      }
    }
  };
  const fit = (S) => { S.x = Math.max(-240, Math.min(240, S.x)); S.y = Math.max(-180, Math.min(180, S.y)); };
  function* pauseFor(s) { const end = M.frame + Math.max(1, Math.round(s * FPS)); while (M.frame < end) yield; }
  function* run(body, S, depth = 0) {
    if (depth > 40) fail('A block keeps calling itself');
    for (const b of body) {
      const [op, a, c, e] = b;
      const last = b[b.length - 1];
      switch (op) {
        case 'move': S.x += num(a, S) * Math.sin(S.dir * Math.PI / 180); S.y += num(a, S) * Math.cos(S.dir * Math.PI / 180); fit(S); break;
        case 'turn': S.dir = (S.dir + num(a, S)) % 360; break;
        case 'point': S.dir = num(a, S); break;
        case 'goto': S.x = num(a, S); S.y = num(c, S); fit(S); break;
        case 'glide': { const [x, y, n] = [S.x, S.y, Math.max(1, Math.round(num(a, S) * FPS))]; const [X, Y] = [num(c, S), num(e, S)]; for (let i = 1; i <= n; i++) { S.x = x + (X - x) * i / n; S.y = y + (Y - y) * i / n; yield; } fit(S); break; }
        case 'addx': S.x += num(a, S); fit(S); break;
        case 'addy': S.y += num(a, S); fit(S); break;
        case 'setx': S.x = num(a, S); fit(S); break;
        case 'sety': S.y = num(a, S); fit(S); break;
        case 'bounce': { const r = S.r * S.size / 100; if (Math.abs(S.x) > 240 - r) { S.dir = -S.dir; S.x = Math.sign(S.x) * (240 - r); } if (Math.abs(S.y) > 180 - r) { S.dir = 180 - S.dir; S.y = Math.sign(S.y) * (180 - r); } break; }
        case 'say': S.text = text(a, S); if (S.text) M.said.push(S.text); break;
        case 'sayfor': S.text = text(a, S); M.said.push(S.text); yield* pauseFor(num(c, S)); S.text = ''; break;
        case 'costume': S.costume = a; break;
        case 'backdrop': M.backdrop = a; break;
        case 'show': S.show = true; break;
        case 'hide': S.show = false; break;
        case 'size': S.size = Math.max(5, Math.min(400, num(a, S))); break;
        case 'sound': M.sounds.push(a); break;
        case 'tone': M.sounds.push(num(a, S)); yield* pauseFor(0.4); break;
        case 'send': M.sent.push(a); start('msg', a); break;
        case 'rsend': M.sent.push(text(a, S)); break;
        case 'wait': yield* pauseFor(num(a, S)); break;
        case 'pause': yield* pauseFor(num(a, S) / 1000); break;
        case 'repeat': { const n = num(a, S); for (let i = 0; i < n; i++) { yield* run(last, S, depth + 1); yield; } break; }
        case 'for': { const n = num(c, S); for (let i = one; i <= n; i++) { M.vars[a] = i; yield* run(last, S, depth + 1); yield; } break; }
        case 'forever': while (true) { yield* run(last, S, depth + 1); yield; }
        case 'until': while (!test(a, S)) { yield* run(last, S, depth + 1); yield; } break;
        case 'while': while (test(a, S)) { yield* run(last, S, depth + 1); yield; } break;
        case 'if': if (test(a, S)) yield* run(last, S, depth + 1); break;
        case 'ifelse': yield* run(test(a, S) ? c : e, S, depth + 1); break;
        case 'stop': M.over = true; M.threads = []; yield; return;
        case 'ask': S.text = text(a, S); M.said.push(S.text); M.asking = S.text; while (M.asking !== null) yield; S.text = ''; break;
        case 'set': M.vars[a] = val(c, S); break;
        case 'change': M.vars[a] = num(M.vars[a] ?? 0, S) + num(c, S); break;
        case 'random': { const lo = num(c, S); const hi = num(e, S); M.vars[a] = Math.min(lo, hi) + Math.floor(rnd() * (Math.abs(hi - lo) + 1)); break; }
        case 'calc': { const x = num(c, S); const y = num(b[4], S); if (e === '/' && y === 0) fail('A number cannot be divided by 0'); M.vars[a] = e === '+' ? x + y : e === '-' ? x - y : e === '*' ? x * y : x / y; break; }
        case 'showvar': M.shown.add(a); break;
        case 'hidevar': M.shown.delete(a); break;
        case 'ladd': list(c).push(val(a, S)); break;
        case 'lins': { const L = list(e); const i = num(c, S); if (i !== L.length + one) at(L, i); L.splice(i - one, 0, val(a, S)); break; }
        case 'ldel': { const L = list(c); L.splice(at(L, num(a, S)), 1); break; }
        case 'lset': { const L = list(c); L[at(L, num(a, S))] = val(e, S); break; }
        case 'lget': { const L = list(e); M.vars[a] = L[at(L, num(c, S))]; break; }
        case 'llen': M.vars[a] = list(c).length; break;
        case 'lclear': list(a).length = 0; break;
        case 'call': { const f = Object.values(scripts).flat().find((x) => x[0] === 'define' && x[1] === a); if (!f) fail(`There is no block called ${a}. Define it first`); yield* run(f[2], S, depth + 1); break; }
        case 'icon': M.leds = ICONS[a]; M.shownLeds.push(a); yield* pauseFor(0.1); break;
        case 'num': M.leds = ''; M.show = text(a, S); M.shownLeds.push(M.show); yield* pauseFor(0.4); break;
        case 'clear': M.leds = '0'.repeat(25); M.shownLeds.push('clear'); break;
        case 'pin': M.pins[a] = num(c, S); break;
        default: fail(`Unknown block ${op}`);
      }
    }
  }
  function start(hat, arg, only) {
    for (const [name, list_] of Object.entries(scripts)) {
      if (only && only !== name) continue;
      for (const s of list_) {
        if (s[0] !== hat || (arg !== undefined && s[1] !== arg)) continue;
        M.threads = M.threads.filter((t) => t.s !== s);
        M.threads.push({ s, g: hat === 'always' ? run([['forever', s[1]]], M.sprites[name]) : run(s[s.length - 1], M.sprites[name]) });
      }
    }
  }
  M.press = (k) => { if (!M.keys.has(k)) { M.keys.add(k); start(k === 'A' || k === 'B' ? 'button' : 'key', k); } };
  M.release = (k) => M.keys.delete(k);
  M.click = (name) => start('click', undefined, name);
  M.hear = (t) => { M.sensors.received = t; start('radio'); };
  M.reply = (t) => { M.answer = t; M.asking = null; };
  M.tick = () => {
    try { for (const t of M.threads.slice()) if (M.threads.includes(t) && t.g.next().done) M.threads = M.threads.filter((x) => x !== t); } catch (e) { M.error = e.message; M.threads = []; M.over = true; }
    M.frame++;
  };
  M.touching = (a, b) => touch(M.sprites[a], b);
  start('flag');
  start('start');
  start('always');
  return M;
}
// Run without drawing. plan: { secs, keys: [[from, to, key]], clicks: [[at, sprite]], hear: [[at, text]], answers, sensors, seed, each(M) }
function rehearse(d, scripts, plan = {}) {
  const M = machine(d, scripts, plan);
  const answers = (plan.answers || []).slice();
  for (let f = 0; f < (plan.secs || 5) * FPS && !M.over; f++) {
    const t = f / FPS;
    for (const [a, b, k] of plan.keys || []) { if (Math.abs(t - a) < 0.001) M.press(k); if (Math.abs(t - b) < 0.001) M.release(k); }
    for (const [a, s] of plan.clicks || []) if (Math.abs(t - a) < 0.001) M.click(s);
    for (const [a, s] of plan.hear || []) if (Math.abs(t - a) < 0.001) M.hear(s);
    if (M.asking !== null && answers.length) M.reply(answers.shift());
    M.tick();
    if (plan.each) plan.each(M, t);
  }
  return M;
}

/* ---------- Pictures for the stage ---------- */
const ART = {
  kite: '<path d="M0-26 20 0 0 26-20 0z" fill="#e4572e"/><path d="M0-26V26M-20 0H20" stroke="#fff" stroke-width="2"/><path d="M0 26q10 8 0 16t0 14" fill="none" stroke="#14233b" stroke-width="2"/>',
  cloud: '<g fill="#5d6f88"><circle cx="-16" cy="4" r="15"/><circle cx="2" cy="-7" r="19"/><circle cx="19" cy="4" r="14"/><path d="M-20 4H22V18H-20z"/></g>',
  chapteh: '<g stroke="#14233b" stroke-width="1.5"><path d="M0 8-15-24-4-18 0-30 5-18 15-24z" fill="#f2a900"/><path d="M0 8-6-20 0-30 6-20z" fill="#2a9d8f"/><rect x="-11" y="8" width="22" height="7" rx="3" fill="#c8402b"/></g>',
  foot: '<path d="M-26-14h20v10q22 2 30 12v6h-50z" fill="#1f5fae" stroke="#14233b" stroke-width="2"/><path d="M-26 14h50" stroke="#fff" stroke-width="5"/>',
  basket: '<path d="M-28-10h56l-8 26h-40z" fill="#b7783a" stroke="#6b4218" stroke-width="2"/><path d="M-25 0h50M-22 8h44" stroke="#6b4218" stroke-width="2"/>',
  drop: '<path d="M0-18q14 18 14 24a14 14 0 0 1-28 0q0-6 14-24z" fill="#2f80d0"/>',
  bottle: '<path d="M-5-24h10v8q7 4 7 12v24h-24v-24q0-8 7-12z" fill="#7cc4e8" stroke="#1c5f86" stroke-width="2"/><rect x="-12" y="0" width="24" height="10" fill="#fff"/>',
  turtle: '<g fill="#3f8f4f"><circle cx="24" cy="0" r="9"/><ellipse cx="-13" cy="-17" rx="6" ry="9"/><ellipse cx="-13" cy="17" rx="6" ry="9"/><ellipse cx="12" cy="-17" rx="6" ry="9"/><ellipse cx="12" cy="17" rx="6" ry="9"/></g><circle r="18" fill="#8a5a2b"/><path d="M-9-9 0-14 9-9V9L0 14-9 9z" fill="#c08a4a"/><circle cx="27" cy="-3" r="1.8" fill="#14233b"/>',
  bag: '<path d="M-14-10q3-14 7-2 7 5 14 0 4-12 7 2l6 26q-20 9-40 0z" fill="#ffffffdd" stroke="#8495ad" stroke-width="2"/>',
  buggy: '<rect x="-24" y="-13" width="48" height="26" rx="8" fill="#f2a900" stroke="#14233b" stroke-width="2"/><g fill="#14233b"><rect x="-18" y="-19" width="12" height="6"/><rect x="8" y="-19" width="12" height="6"/><rect x="-18" y="13" width="12" height="6"/><rect x="8" y="13" width="12" height="6"/></g><circle cx="17" cy="0" r="4" fill="#e4572e"/>',
  door: '<rect x="-16" y="-24" width="32" height="48" rx="3" fill="#c8402b" stroke="#14233b" stroke-width="2"/><circle cx="9" cy="2" r="3" fill="#ffc02e"/>',
  drum: '<path d="M-24-12v24q24 14 48 0v-24z" fill="#c8402b"/><ellipse cy="-12" rx="24" ry="9" fill="#fff3d6" stroke="#6b4218" stroke-width="2"/>',
  drumlit: '<path d="M-24-12v24q24 14 48 0v-24z" fill="#c8402b"/><ellipse cy="-12" rx="24" ry="9" fill="#ffc02e" stroke="#6b4218" stroke-width="2"/><path d="M-30-26-24-20M0-34v8M30-26 24-20" stroke="#ffc02e" stroke-width="4"/>',
  robot: '<rect x="-24" y="-20" width="44" height="40" rx="9" fill="#13837a" stroke="#14233b" stroke-width="2"/><rect x="6" y="-13" width="20" height="26" rx="6" fill="#fff" stroke="#14233b" stroke-width="2"/><circle cx="18" cy="-6" r="3.5" fill="#14233b"/><circle cx="18" cy="6" r="3.5" fill="#14233b"/><g fill="#14233b"><rect x="-20" y="-26" width="16" height="6"/><rect x="-20" y="20" width="16" height="6"/></g>',
  band: '<ellipse rx="19" ry="14" fill="none" stroke="#c8402b" stroke-width="6"/><path d="M-13-8q8-6 18-4" fill="none" stroke="#ffb3a3" stroke-width="2"/>',
  stone: '<path d="M0-13 14 9-14 9z" fill="#c8402b" stroke="#14233b" stroke-width="2" stroke-linejoin="round"/><path d="M0-13 3 9" stroke="#ffc02e" stroke-width="2"/>',
  pebble: '<path d="M0-13 14 9-14 9z" fill="#2a7f8f" stroke="#14233b" stroke-width="2" stroke-linejoin="round"/><path d="M0-13 3 9" stroke="#fff" stroke-width="2"/>',
  hand: '<path d="M-24 4q-2-8 6-7l8 3v-14q0-5 4-5t4 5v-3q0-5 4-5t4 5v3q0-4 4-4t4 4v5q0-3 4-3t4 4v14q0 16-18 16h-6q-8 0-12-7z" fill="#e8b98d" stroke="#14233b" stroke-width="2" stroke-linejoin="round"/>',
  van: '<path d="M-30-14h38l16 13v14h-54z" fill="#fff" stroke="#14233b" stroke-width="2"/><path d="M8-10v9h12z" fill="#7cc4e8"/><path d="M-28 2H6" stroke="#13837a" stroke-width="5"/><circle cx="-16" cy="14" r="6" fill="#14233b"/><circle cx="12" cy="14" r="6" fill="#14233b"/>',
  arrow: '<path d="M-26 0H18" stroke="#8a5a2b" stroke-width="4"/><path d="M16-7 30 0 16 7z" fill="#14233b"/><path d="M-28-8-16 0-28 8-22 0z" fill="#c8402b" stroke="#c8402b" stroke-width="2"/>',
  butterfly: '<g stroke="#14233b" stroke-width="1.5"><ellipse cx="-13" cy="-9" rx="13" ry="12" fill="#1f5fae"/><ellipse cx="13" cy="-9" rx="13" ry="12" fill="#1f5fae"/><ellipse cx="-10" cy="11" rx="9" ry="10" fill="#4b8fd6"/><ellipse cx="10" cy="11" rx="9" ry="10" fill="#4b8fd6"/><path d="M-1-16-8-27M1-16 8-27" fill="none"/></g><circle cx="-14" cy="-9" r="4" fill="#ffc02e"/><circle cx="14" cy="-9" r="4" fill="#ffc02e"/><rect x="-3" y="-18" width="6" height="37" rx="3" fill="#14233b"/>',
  flower: '<path d="M0 8V32M0 24q12-2 14-10-12 0-14 10" fill="#2f8f5b" stroke="#2f8f5b" stroke-width="3"/><g fill="#ffc02e" stroke="#b87a00">' + [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cy="-14" rx="6" ry="10" transform="rotate(${a})"/>`).join('') + '</g><circle r="9" fill="#6b4218"/>',
  target: '<g stroke="#14233b"><circle r="28" fill="#fff" stroke-width="2"/><circle r="20" fill="#1f5fae" stroke="none"/><circle r="12" fill="#d8452f" stroke="none"/><circle r="5" fill="#ffc02e" stroke="none"/></g>',
  guide: '<circle cy="-14" r="13" fill="#e8b98d"/><path d="M-14-16a14 14 0 0 1 28 0l-4-4h-20z" fill="#14233b"/><path d="M-15 24q0-24 15-24t15 24z" fill="#13837a"/><circle cx="-5" cy="-13" r="1.8"/><circle cx="5" cy="-13" r="1.8"/><path d="M-4-7q4 4 8 0" fill="none" stroke="#14233b" stroke-width="1.6"/>',
};
const DROPS = {
  sky: '<path d="M-240-180h480v360h-480z" fill="#bfe3f7"/><path d="M-240 130q120-40 240 0t240-10v60h-480z" fill="#7dbb6a"/>',
  dusk: '<path d="M-240-180h480v360h-480z" fill="#3c3f77"/><path d="M-240 130q120-40 240 0t240-10v60h-480z" fill="#2c4a3e"/>',
  court: '<path d="M-240-180h480v360h-480z" fill="#f4e3c3"/><path d="M-240 120h480v60h-480z" fill="#c98f58"/><path d="M-240 120h480" stroke="#8a5a2b" stroke-width="4"/>',
  sea: '<path d="M-240-180h480v360h-480z" fill="#8fd3df"/><path d="M-240 120q60-20 120 0t120 0 120 0 120 0v60h-480z" fill="#f0dca6"/>',
  rain: '<path d="M-240-180h480v360h-480z" fill="#c9d6e2"/><path d="M-240 140h480v40h-480z" fill="#8d9aa8"/>',
  win: '<path d="M-240-180h480v360h-480z" fill="#d6efff"/><text y="14" text-anchor="middle" font-size="46" font-weight="700" fill="#14233b">You win</text>',
  lose: '<path d="M-240-180h480v360h-480z" fill="#e4dbf5"/><text y="14" text-anchor="middle" font-size="46" font-weight="700" fill="#14233b">You lose</text>',
  room: '<path d="M-240-180h480v360h-480z" fill="#fff3df"/><path d="M-240 110h480v70h-480z" fill="#d9b98a"/>',
  maze: '<path d="M-240-180h480v360h-480z" fill="#dfe8dc"/>',
  stagehall: '<path d="M-240-180h480v360h-480z" fill="#7d2331"/><path d="M-240 110h480v70h-480z" fill="#b7783a"/>',
};
let beeper;
function beep(s) {
  try {
    beeper ||= new AudioContext();
    const o = beeper.createOscillator();
    const g = beeper.createGain();
    o.frequency.value = typeof s === 'number' ? s : { pop: 520, drum: 140, bell: 880, cheer: 660, splash: 240 }[s] || 440;
    g.gain.setValueAtTime(0.12, beeper.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, beeper.currentTime + 0.3);
    o.connect(g).connect(beeper.destination);
    o.start();
    o.stop(beeper.currentTime + 0.3);
  } catch (e) { /* no sound on this device */ }
}
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
function drawStage(d, M) {
  const zone = Object.entries(d.zones || {}).map(([, z]) => z[5] ? `<circle cx="${(z[0] + z[2]) / 2}" cy="${-(z[1] + z[3]) / 2}" r="${(z[2] - z[0]) / 2}" fill="${z[4]}"/>` : `<rect x="${z[0]}" y="${-z[3]}" width="${z[2] - z[0]}" height="${z[3] - z[1]}" fill="${z[4]}"/>`).join('');
  const bub = [];
  const s = Object.values(M.sprites).filter((S) => S.show).map((S) => {
    if (S.text) { const w = Math.min(230, S.text.length * 8.6 + 24); const x = Math.max(-236, Math.min(236 - w, S.x + 14)); const y = Math.max(-176, -S.y - 74); bub.push(`<g transform="translate(${x} ${y})"><rect width="${w}" height="36" rx="12" fill="#fff" stroke="#14233b" stroke-width="2"/><text x="${w / 2}" y="24" text-anchor="middle" fill="#14233b" font-size="16"${S.text.length > 24 ? ` textLength="${w - 16}" lengthAdjust="spacingAndGlyphs"` : ''}>${esc(S.text)}</text></g>`); }
    return `<g data-s="${S.name}" transform="translate(${S.x.toFixed(1)} ${(-S.y).toFixed(1)}) rotate(${S.fixed ? 0 : S.dir - 90}) scale(${S.size / 100})">${ART[S.costume] || ART[S.art] || ''}</g>`;
  }).join('');
  const vars = [...M.shown].map((v, i) => `<g transform="translate(-232 ${-172 + i * 32})"><rect width="${String(v + (M.vars[v] ?? (M.lists[v] || []).join(', '))).length * 8.4 + 34}" height="26" rx="6" fill="#fff" stroke="#bccbe0"/><text x="9" y="18" font-size="15" fill="#14233b">${esc(v)}: <tspan font-weight="800">${esc(M.vars[v] !== undefined ? Math.round(M.vars[v] * 100) / 100 || M.vars[v] : (M.lists[v] || []).join(', '))}</tspan></text></g>`).join('');
  const grid = d.axes ? `<g stroke="#14233b" stroke-opacity=".35"><path d="M-240 0H240M0-180V180"/></g><g font-size="13" fill="#14233b"><text x="196" y="-6">x 240</text><text x="6" y="-164">y 180</text><text x="6" y="16">0, 0</text></g>` : '';
  return `<svg viewBox="-240 -180 480 360" role="img" aria-label="Stage: ${Object.values(M.sprites).filter((S) => S.show).map((S) => `${S.name} at ${Math.round(S.x)}, ${Math.round(S.y)}`).join('; ')}">${DROPS[M.backdrop] || DROPS.sky}${zone}${grid}${s}${bub.join('')}${vars}</svg>`;
}
function drawBoard(d, M) {
  const led = M.leds === '' ? `<text x="100" y="118" text-anchor="middle" font-size="${String(M.show).length > 3 ? 30 : 52}" fill="#ff5a3c" font-weight="800">${esc(M.show)}</text>` : [...M.leds].map((b, i) => `<rect x="${52 + (i % 5) * 21}" y="${50 + Math.floor(i / 5) * 21}" width="12" height="14" rx="3" fill="${b === '1' ? '#ff5a3c' : '#33415c'}"/>`).join('');
  const out = Object.entries(d.parts || {}).map(([p, n], i) => { const on = M.pins[p] > 0; return `<g transform="translate(${236} ${48 + i * 62})"><path d="M-36 12H-6" stroke="#8495ad" stroke-width="4"/><circle cx="12" cy="12" r="17" fill="${on ? '#ffc02e' : '#8495ad'}" stroke="var(--ink)" stroke-width="2"/><text x="38" y="9" font-size="15">${p}: ${n}</text><text x="38" y="27" font-size="15" font-weight="800">${on ? 'On' : 'Off'}</text></g>`; }).join('');
  return `<svg viewBox="0 0 ${d.parts ? 400 : 200} 200" role="img" aria-label="Microcontroller. Screen shows ${M.leds === '' ? esc(M.show) : Object.keys(ICONS).find((k) => ICONS[k] === M.leds) || 'nothing'}. ${Object.entries(M.pins).map(([k, v]) => `${k} ${v ? 'on' : 'off'}`).join(', ')}"><rect x="4" y="22" width="192" height="156" rx="20" fill="#14233b"/><circle cx="25" cy="100" r="12" fill="#bccbe0"/><circle cx="175" cy="100" r="12" fill="#bccbe0"/><g font-size="14" font-weight="800" text-anchor="middle"><text x="25" y="105" style="fill:#14233b">A</text><text x="175" y="105" style="fill:#14233b">B</text></g>${led}${out}</svg>`;
}

/* ---------- Showing and editing blocks ---------- */
const CMP = ['<', '=', '>'];
const FLAG = '<svg viewBox="0 0 24 24" width="20" height="20" role="img" aria-label="green flag"><path d="M4 3v18" stroke="#2f7a28" stroke-width="2.4" stroke-linecap="round"/><path d="M4 4q4-2.4 8 0t8 0v10q-4 2.4-8 0t-8 0z" fill="#4cbf56" stroke="#2f7a28" stroke-width="1.6"/></svg>';
const TURN = '<svg viewBox="0 0 24 24" width="20" height="20" role="img" aria-label="clockwise"><path d="M17.5 7.5A7.5 7.5 0 1 0 19.5 13" fill="none" stroke="currentColor" stroke-width="3"/><path d="M20.5 3v8h-8z" fill="currentColor"/></svg>';
// Lays out the words of a block. make(type, index) draws the space for one value.
function layout(words, make) {
  const st = [[]];
  let k = 1;
  for (const t of words.split(/(\{\w+:|\}|%[a-z]\d?|⚑|↻)/)) {
    if (!t.trim()) continue;
    if (t[0] === '{') st.push(Object.assign([], { cat: t.slice(1, -1) }));
    else if (t === '}') { const c = st.pop(); st.at(-1).push(h('span', { class: 'rep c-' + c.cat }, ...c)); } else if (/^%[a-z]/.test(t)) st.at(-1).push(make(t[1], t[2] ? +t[2] : k++));
    else if (t === '⚑' || t === '↻') st.at(-1).push(h('span', { class: 'ico', html: t === '⚑' ? FLAG : TURN }));
    else st.at(-1).push(h('span', {}, t.trim()));
  }
  return st[0];
}
const iconPic = (n) => h('span', { class: 'ledpic', 'aria-hidden': 'true' }, ...[...(ICONS[n] || '')].map((b) => h('i', { class: b === '1' ? 'on' : '' })));
// How a value in a menu is written in the real editor.
const shown = (type, v, board) => (type === 'k' ? KEYWORDS[v] || v : type === 'o' && board ? { '*': '×', '/': '÷', '-': '−' }[v] || v : type === 'i' && v === 'arrow' ? 'North' : v);
// A value is a reporter if it names a variable, a list or a sensor.
const repCat = (v, board, vars, lists = []) => (vars.includes(v) ? (board ? 'vars' : 'data') : lists.includes(v) ? (board ? 'arrays' : 'list') : REPS[v] && (board || !['light level', 'sound level', 'temperature', 'tilt', 'received'].includes(v)) ? REPS[v][0] : '');
const repName = (v) => (REPS[v] && REPS[v][1]) || v;
const SAID = /(\[[^\]]+\])/; // text such as "Score: [score]" is a join block
const pieces = (v) => String(v).split(SAID).filter(Boolean);
// Read-only blocks, for notes and questions. The script tells us if it is for Scratch or for a micro:bit.
function blockView(script) {
  const all = [];
  (function walk(b) { all.push(b); b.forEach((x) => { if (Array.isArray(x)) walk(x); }); })(script);
  const board = all.some((b) => BOARDOPS.includes(b[0]));
  const vars = [...new Set(all.filter((b) => ['set', 'change', 'random', 'calc', 'for', 'lget', 'llen', 'showvar'].includes(b[0])).map((b) => b[1]))];
  const lists = [...new Set(all.flatMap((b) => ({ ladd: [b[2]], ldel: [b[2]], lset: [b[2]], lins: [b[3]], lget: [b[3]], llen: [b[2]], lclear: [b[1]], has: [b[1]] }[b[0]] || [])))];
  const one = (v, sure) => {
    const cat = repCat(v, board, vars, lists) || (sure ? (board ? 'vars' : 'data') : '');
    return cat ? h('span', { class: 'rep c-' + cat }, repName(v)) : h('b', {}, board && typeof v === 'string' && isNaN(+v) ? `“${v}”` : String(v));
  };
  const value = (v, sure) => {
    const P = pieces(v);
    const bit = (t) => (SAID.test(t) ? one(t.slice(1, -1), true) : one(t));
    if (!SAID.test(v)) return one(v, sure);
    return P.reduceRight((rest, t) => (rest ? h('span', { class: `rep c-${board ? 'text' : 'op'}` }, 'join', bit(t), rest) : bit(t)), null);
  };
  const pick_ = (t) => h('b', { class: 'dd' }, t);
  const cond = (c) => {
    const hex = (cat, ...x) => h('span', { class: 'hex c-' + cat }, ...x);
    const logic = board ? 'logic' : 'op';
    if (c[0] === 'not') return hex(logic, 'not', cond(c[1]));
    if (c[0] === 'and' || c[0] === 'or') return hex(logic, cond(c[1]), c[0], cond(c[2]));
    if (c[0] === 'touch') return hex('sensing', 'touching', pick_(c[1]), '?');
    if (c[0] === 'key') return hex('sensing', 'key', pick_(shown('k', c[1])), 'pressed?');
    if (c[0] === 'held') return hex('input', 'button', pick_(c[1]), 'is pressed');
    if (c[0] === 'has') return hex('list', pick_(c[1]), 'contains', value(c[2]), '?');
    return hex(logic, value(c[1], isNaN(+c[1])), c[0], value(c[2]));
  };
  const draw = (b) => {
    const [, , vals, mouths] = DEF[b[0]];
    const make = (t, k) => (t === 'b' ? cond(b[k]) : t === 'n' || t === 's' ? value(b[k]) : t === 'o' ? shown('o', b[k], board) : t === 'f' ? h('span', {}, b[k]) : t === 'x' ? pick_('all') : t === 'i' && board && b[k] !== 'arrow' ? iconPic(b[k]) : pick_(shown(t, b[k], board)));
    const el = h('div', { class: `bk c-${catOf(b[0], board)}${HATS.includes(b[0]) ? ' hat' : ''}` }, h('div', { class: 'bk-h' }, ...layout(wordsOf(b, board, (v) => !!repCat(v, board, vars, lists)), make)));
    if (mouths) el.append(h('div', { class: 'bk-in' }, ...b[1 + vals.length].map(draw)));
    if (mouths === 2) el.append(h('div', { class: 'bk-h' }, 'else'), h('div', { class: 'bk-in' }, ...b[2 + vals.length].map(draw)));
    return el;
  };
  return h('div', { class: `script ro${board ? ' mc' : ''}` }, draw(script));
}
const cloneBlocks = (x) => JSON.parse(JSON.stringify(x));

USE.blocks = (root, d, done, id) => {
  const board = d.kind === 'board';
  const names = Object.keys(d.sprites || { board: {} });
  const fresh = () => cloneBlocks({ ...Object.fromEntries(names.map((n) => [n, []])), ...d.start });
  const key = `b-${id}-${d.id}`;
  let P = fresh();
  if (d.work) { if (d.work.code) P = d.work.code; } else try { if (store.s.code[key]) P = { ...P, ...JSON.parse(store.s.code[key]) }; } catch (e) { /* saved work unreadable: begin again */ }
  let who = d.edit || names[0];
  let g = 0;
  let slot = null; // { list, i }: where the next block goes
  let held = null; // { list, i }: the block that is selected
  let M = null;
  let timer = 0;
  const fb = feedback();
  const ask = h('p', { class: 'ask', tabindex: '-1' });
  const stage = h('div', { class: board ? 'bstage board' : 'bstage' });
  const code = h('div', { class: 'script' });
  const tabs = h('div', { class: 'seg', role: 'group', 'aria-label': 'Sprite' });
  const tool = h('p', { class: 'row bk-tools', hidden: true });
  const reply = h('p', { class: 'row', hidden: true });
  const vars = () => [...new Set([...Object.keys(d.vars || {}), ...Object.values(P).flatMap(function f(x) { return Array.isArray(x) ? (['set', 'random', 'calc', 'for', 'lget', 'llen'].includes(x[0]) ? [x[1]] : []).concat(...x.map(f)) : []; })])];
  const save = () => { if (d.work) { d.work.code = P; d.save(); return; } store.s.code[key] = JSON.stringify(P); store.save(); };
  const list = (vals, now, label, set, type) => h('select', { class: 'dd', 'aria-label': label, onchange: (e) => { set(e.target.value); save(); } }, ...[...new Set([...vals, now])].map((v) => h('option', { value: v, selected: v === now }, shown(type, v, board) || '(choose)')));
  const reporters = () => [...new Set([...vars(), ...(d.sensors || (board ? ['light level', 'temperature', 'tilt'] : ['x position', 'y position', 'timer', ...(d.palette.includes('ask') ? ['answer'] : [])]))])];
  // A space for a value: type in it, put a reporter in it, or (for text) join two values.
  const valueUI = (v, label, text, set) => {
    const isRep = (x) => !!repCat(x, board, vars(), Object.keys(d.lists || {}));
    let P = typeof v === 'string' && SAID.test(v) ? pieces(v) : [v];
    const box = h('span', { class: 'val' });
    const put = () => { if (P.length === 1) { const t = P[0]; set(typeof t === 'string' && SAID.test(t) && !Object.keys(d.lists || {}).includes(t.slice(1, -1)) ? t.slice(1, -1) : t); } else set(P.join('')); save(); };
    const bit = (i) => {
      const x = P[i];
      const name = typeof x === 'string' ? x.replace(/^\[(.+)\]$/, '$1') : x;
      const rep = SAID.test(x) || (P.length === 1 && isRep(x));
      const menu = h('select', { class: rep ? `rep c-${repCat(name, board, vars(), Object.keys(d.lists || {})) || (board ? 'vars' : 'data')}` : 'more', 'aria-label': rep ? label : `${label}: use a variable or sensor`, onchange: (e) => {
        const c = e.target.value;
        const names = reporters();
        if (c === '=type') P[i] = text ? 'text' : 0;
        else if (c === '=join') P = rep ? ['text ', `[${name}]`] : [`${x} `, `[${names[0]}]`];
        else P[i] = `[${c.slice(1)}]`;
        put();
        render();
        const f = box.querySelector('input,select');
        if (f) f.focus();
      } }, rep ? null : h('option', { value: '', selected: true }, ''), ...[...new Set([...reporters(), ...(rep ? [name] : [])])].map((n) => h('option', { value: '.' + n, selected: rep && n === name }, repName(n))), rep ? h('option', { value: '=type' }, 'type a value') : null, text && P.length === 1 && reporters().length ? h('option', { value: '=join' }, 'join words and a variable') : null);
      if (rep) return menu;
      const f = free(x, label, (n) => { P[i] = P.length > 1 ? String(n) : n; });
      f.oninput = null;
      f.addEventListener('input', () => { const t = f.value; f.size = Math.max(2, t.length); P[i] = P.length > 1 ? t : t.trim() !== '' && !isNaN(+t) ? +t : t; put(); });
      f.addEventListener('change', () => { if (P.length === 1 && isRep(P[0])) render(); });
      return h('span', { class: 'slot' }, f, reporters().length ? menu : null);
    };
    const render = () => box.replaceChildren(P.reduceRight((rest, t, i) => (rest ? h('span', { class: `rep c-${board ? 'text' : 'op'}` }, 'join', bit(i), rest) : bit(i)), null));
    render();
    return box;
  };
  const free = (now, label, set) => h('input', { type: 'text', value: String(now), 'aria-label': label, size: Math.max(2, String(now).length), autocomplete: 'off', autocapitalize: 'off', oninput: (e) => { const v = e.target.value; e.target.size = Math.max(2, v.length); set(v.trim() !== '' && !isNaN(+v) ? +v : v); save(); } });
  const condUI = (c, set) => {
    const kinds = d.conds || (board ? ['>', 'held'] : ['touch', '>', 'key']);
    const NAMES = { touch: 'touching', key: 'key', '>': 'compare', held: 'button', has: 'list', not: 'not', and: 'and', or: 'or' };
    const now = CMP.includes(c[0]) ? '>' : c[0];
    const make = (k) => ({ touch: ['touch', 'edge'], key: ['key', 'up'], '>': ['>', vars()[0] || 'timer', 10], held: ['held', 'A'], has: ['has', Object.keys(d.lists || {})[0], 'thing'], not: ['not', c], and: ['and', c, make2()], or: ['or', c, make2()] }[k]);
    const make2 = () => cloneBlocks(kinds[0] === 'touch' ? ['touch', 'edge'] : ['>', vars()[0] || 'light level', 10]);
    const sel = h('select', { 'aria-label': 'Kind of condition', onchange: (e) => { const k = e.target.value; set(k === 'drop' ? c[1] : make(k)); save(); paint(); } }, ...[...new Set([...kinds, now])].map((k) => h('option', { value: k, selected: k === now }, NAMES[k])), ['not', 'and', 'or'].includes(now) ? h('option', { value: 'drop' }, `remove ${now}`) : null);
    const put = (i) => (v) => { c[i] = v; };
    const rest = c[0] === 'touch' ? [list(['edge', ...names.filter((n) => n !== who), ...Object.keys(d.zones || {})], c[1], 'What it touches', put(1)), '?']
      : c[0] === 'key' ? [list(Object.keys(KEYNAMES), c[1], 'Key', put(1), 'k'), 'pressed?'] : c[0] === 'held' ? [list(['A', 'B'], c[1], 'Button', put(1)), 'is pressed']
        : c[0] === 'has' ? [list(Object.keys(d.lists), c[1], 'List', put(1)), 'contains', valueUI(c[2], 'Item', false, put(2)), '?']
          : c[0] === 'not' ? [condUI(c[1], put(1))] : c[0] === 'and' || c[0] === 'or' ? [condUI(c[1], put(1)), h('i', {}, c[0]), condUI(c[2], put(2))]
            : [valueUI(c[1], 'First value', false, put(1)), list(CMP, c[0], 'Comparison', put(0)), valueUI(c[2], 'Second value', false, put(2))];
    return h('span', { class: `hex c-${c[0] === 'touch' || c[0] === 'key' ? 'sensing' : c[0] === 'held' ? 'input' : c[0] === 'has' ? 'list' : board ? 'logic' : 'op'}` }, sel, ...rest);
  };
  const slotUI = (L, i) => {
    const on = slot && slot.list === L && slot.i === i;
    const el = h('button', { type: 'button', class: 'gap' + (on ? ' on' : ''), 'aria-label': held ? 'Move the selected block here' : on ? 'New blocks go here' : 'Put new blocks here', 'aria-pressed': String(!!on), onclick: () => {
      if (held) {
        const b = held.list[held.i];
        if (JSON.stringify(b).includes('[') && inside(b, L)) return fb.hmm('A block cannot go inside itself.');
        held.list.splice(held.i, 1);
        const j = held.list === L && held.i < i ? i - 1 : i;
        L.splice(j, 0, b);
        held = null;
        slot = { list: L, i: j + 1 };
        save();
      } else slot = { list: L, i };
      paint();
    } });
    el.at = { L, i };
    return el;
  };
  const inside = (b, L) => b.some((x) => Array.isArray(x) && (x === L || inside(x, L)));
  const blockUI = (b, L, i) => {
    const [, , vals, mouths] = DEF[b[0]];
    const cat = catOf(b[0], board);
    const hats = (n) => [...new Set(Object.values(P).flat().filter((s) => s[0] === n).map((s) => s[1]))];
    const parts = layout(wordsOf(b, board, (v) => reporters().includes(v)), (t, j) => {
      const set = (v) => { b[j] = v; };
      switch (t) {
        case 'b': return condUI(b[j], set);
        case 'v': return list(vars(), b[j], 'Variable', set);
        case 'l': return list(Object.keys(d.lists || {}), b[j], 'List', set);
        case 'k': return list(Object.keys(KEYNAMES), b[j], 'Key', set, 'k');
        case 'a': return list(['A', 'B'], b[j], 'Button', set);
        case 'c': return list(d.costumes || [], b[j], 'Costume', set);
        case 'd': return list(d.backdrops || [], b[j], 'Backdrop', set);
        case 'z': return list(['pop', 'drum', 'bell', 'cheer', 'splash'], b[j], 'Sound', set);
        case 'i': return h('span', { class: 'slot' }, board ? iconPic(b[j]) : null, list(Object.keys(ICONS), b[j], 'Picture', (v) => { set(v); paint(); }, 'i'));
        case 'j': return list(Object.keys(d.parts || { P0: '' }), b[j], 'Pin', set);
        case 'o': return list(['+', '-', '*', '/'], b[j], 'Operator', set, 'o');
        case 'm': return list(d.messages || ['go', ...hats('msg')], b[j], 'Message', set);
        case 'f': return list(d.mine || ['my block'], b[j], 'Block name', set);
        case 'x': return h('b', { class: 'dd' }, 'all');
        default: return valueUI(b[j], t === 'n' ? 'Number' : 'Value', t === 's', set);
      }
    });
    const on = held && held.list === L && held.i === i;
    const grip = h('button', { type: 'button', class: 'grip', 'aria-pressed': String(!!on), 'aria-label': `Select block: ${plainWords(b[0], board).replace(/%[a-z]\d?/g, '...')}`, onclick: () => { held = on ? null : { list: L, i }; paint(); } });
    const el = h('div', { class: `bk c-${cat}${HATS.includes(b[0]) ? ' hat' : ''}${on ? ' held' : ''}` }, h('div', { class: 'bk-h' }, grip, ...parts));
    el.at = { L, i };
    if (mouths) el.append(bodyUI(b, 1 + vals.length));
    if (mouths === 2) el.append(h('div', { class: 'bk-h' }, 'else'), bodyUI(b, 2 + vals.length));
    return el;
  };
  const bodyUI = (b, j) => { const L = b[j]; return h('div', { class: 'bk-in' }, slotUI(L, 0), ...L.flatMap((x, i) => [blockUI(x, L, i), slotUI(L, i + 1)])); };
  const paint = () => {
    tabs.replaceChildren(...(names.length > 1 ? names.filter((n) => !(d.fixed || []).includes(n)).map((n) => h('button', { type: 'button', 'aria-pressed': String(n === who), onclick: () => { who = n; slot = held = null; paint(); } }, n)) : []));
    const S = P[who];
    code.replaceChildren(...(S.length ? S.map((s, i) => h('div', { class: 'stack-b' }, blockUI(s, S, i))) : [h('p', { class: 'small' }, `No blocks yet. Add an event first, such as "${plainWords(board ? 'start' : 'flag', board)}".`)]));
    tool.hidden = !held;
    if (held) tool.replaceChildren(h('span', {}, HATS.includes(held.list[held.i][0]) ? 'Script selected.' : 'Block selected. Tap a gap to move it there, or:'), ...(HATS.includes(held.list[held.i][0]) ? [] : loops.map((op) => btn(`Put inside ${plainWords(op, board).split(/ ?%/)[0]}`, () => add(op), 'chip'))), btn('Copy', () => { if (HATS.includes(held.list[held.i][0])) held.list.push(cloneBlocks(held.list[held.i])); else held.list.splice(held.i + 1, 0, cloneBlocks(held.list[held.i])); held = null; save(); paint(); }, 'chip'), btn('Delete', () => { held.list.splice(held.i, 1); held = slot = null; save(); paint(); }, 'chip'));
  };
  const fresh1 = (op) => {
    const [, , vals, mouths] = DEF[op];
    const v = cloneBlocks((d.presets || {})[op] || vals);
    if (op === 'if' || op === 'ifelse' || op === 'until' || op === 'while') { if (!(d.presets || {})[op] && (board || (d.conds && !d.conds.includes('touch')))) v[0] = ['>', vars()[0] || 'light level', 10]; }
    if (['set', 'change', 'random', 'calc', 'showvar', 'hidevar'].includes(op) && !(d.presets || {})[op] && vars().length) v[0] = vars()[0];
    if (op === 'costume' && !v[0]) v[0] = (d.costumes || [''])[0];
    if (op === 'backdrop' && !v[0]) v[0] = (d.backdrops || [''])[0];
    if ((op === 'send' || op === 'msg') && d.messages) v[0] = d.messages[0];
    if ((op === 'define' || op === 'call') && d.mine) v[0] = d.mine[0];
    const b = [op, ...v, ...Array.from({ length: mouths || 0 }, () => [])];
    return b;
  };
  // As in Scratch, a block with a mouth closes round the blocks that come after its place.
  const loops = d.palette.filter((op) => DEF[op][3] && !HATS.includes(op));
  const close = (op, L, i) => {
    const b = fresh1(op);
    const k = 1 + DEF[op][2].length;
    b[k] = L.splice(i);
    L.push(b);
    slot = { list: b[k], i: b[k].length };
    if (b[k].length) fb.good(`"${plainWords(op, board).replace(/ ?%[a-z]\d?/g, '').trim()}" now holds ${b[k].length === 1 ? 'the block' : `the ${b[k].length} blocks`} below it. Drag out anything that does not belong inside.`);
  };
  const add = (op) => {
    fb.clear();
    if (held && loops.includes(op) && !HATS.includes(held.list[held.i][0])) {
      close(op, held.list, held.i);
      held = null;
      save();
      paint();
      return;
    }
    const [, , vals, mouths] = DEF[op];
    const b = fresh1(op);
    if (HATS.includes(op)) { P[who].push(b); slot = { list: b[b.length - 1], i: 0 }; } else {
      if (!slot) { const s = P[who].at(-1); if (!s) return fb.hmm(`Start with an event block, such as "${plainWords(board ? 'start' : 'flag', board)}". It decides when the script runs.`); const L = s[s.length - 1]; slot = { list: L, i: L.length }; }
      slot.list.splice(slot.i, 0, b);
      slot = mouths ? { list: b[1 + vals.length], i: 0 } : { list: slot.list, i: slot.i + 1 };
    }
    held = null;
    save();
    paint();
    say('Added ' + plainWords(op, board).replace(/%[a-z]\d?/g, ''));
  };
  /* Drag and drop. As in Scratch and MakeCode, a block brings the blocks below it, and a block dropped on the palette is deleted.
     A mouse drags at once, and so does the dotted grip. A finger must hold a block for a moment first, so that swiping still scrolls the page. */
  let drag = null;
  const wraps = (op) => !board && loops.includes(op);
  const near = (x, y) => {
    const R = code.getBoundingClientRect();
    const pr = pal.getBoundingClientRect();
    if (x > pr.left - 10 && x < pr.right + 10 && y > pr.top && y < pr.bottom) return drag.op ? null : 'bin';
    if (x < R.left - 50 || x > R.right + 50 || y < R.top - 50 || y > R.bottom + 40) return null;
    if (drag.hat) return drag.op ? 'code' : null;
    const [gx, gy] = [x - drag.dx, y - drag.dy];
    let best = null;
    let far = 1e9;
    code.querySelectorAll('.gap').forEach((g) => {
      if (g.closest('.lifted') || (!drag.op && g.at.L === drag.L && g.at.i > drag.i)) return;
      const q = g.getBoundingClientRect();
      const m = Math.abs(q.top + q.height / 2 - gy) + 0.3 * Math.abs(q.left - gx);
      if (m < far) { far = m; best = g; }
    });
    return best;
  };
  const aim = () => {
    drag.ghost.style.transform = `translate(${drag.x - drag.dx}px,${drag.y - drag.dy}px)`;
    const t = near(drag.x, drag.y);
    if (t === drag.to) return;
    if (drag.to instanceof Element) drag.to.classList.remove('drop');
    drag.to = t;
    code.querySelectorAll('.wrapme').forEach((x) => x.classList.remove('wrapme'));
    if (t instanceof Element && wraps(drag.op)) for (let n = t.nextElementSibling; n; n = n.nextElementSibling) n.classList.add('wrapme');
    if (t instanceof Element) t.classList.add('drop');
    pal.classList.toggle('bin', t === 'bin');
    code.classList.toggle('drop', t === 'code');
  };
  const lift = () => {
    clearTimeout(drag.wait);
    const from = drag.from;
    const els = [from];
    if (!drag.op && !drag.hat) for (let n = from.nextElementSibling; n; n = n.nextElementSibling) if (n.matches('.bk')) els.push(n);
    const R = from.getBoundingClientRect();
    drag.ghost = h('div', { class: 'ghost', 'aria-hidden': 'true' }, ...els.map((x) => {
      const c = x.cloneNode(true);
      const old = x.querySelectorAll('select,input');
      c.querySelectorAll('select,input').forEach((f, k) => { f.value = old[k].value; });
      return c;
    }));
    drag.dx = drag.x0 - R.left;
    drag.dy = drag.y0 - R.top + (drag.touch ? 34 : 0); // a finger must not hide the block
    els.forEach((x) => x.classList.add('lifted'));
    box.append(drag.ghost);
    box.classList.add('dragging');
    drag.on = true;
    if (drag.touch && navigator.vibrate) navigator.vibrate(12);
    const roll = () => {
      if (!drag || !drag.on) return;
      // On a phone, the block list is docked at the bottom, so the page scrolls just above it.
      const S = side.getBoundingClientRect();
      const low = S.top > innerHeight / 2 ? S.top : innerHeight;
      if (drag.y < low - 80) drag.free = true; // a block that has just left the list does not scroll the page
      const v = drag.y < 110 ? drag.y - 110 : drag.free && drag.y > low - 70 && drag.y < low ? drag.y - low + 70 : drag.free && low === innerHeight && drag.y >= low ? 70 : 0;
      if (v) { scrollBy({ top: v / 6, behavior: 'instant' }); aim(); }
      requestAnimationFrame(roll);
    };
    aim();
    requestAnimationFrame(roll);
  };
  const letGo = (drop) => {
    if (!drag) return;
    const D = drag;
    drag = null;
    clearTimeout(D.wait);
    ['pointermove', 'pointerup', 'pointercancel', 'keydown'].forEach((n) => window.removeEventListener(n, follow, true));
    if (!D.on) return;
    D.ghost.remove();
    box.classList.remove('dragging');
    pal.classList.remove('bin');
    code.classList.remove('drop');
    const stop = (e) => { e.preventDefault(); e.stopPropagation(); }; // the click that follows a drag is not a press
    box.addEventListener('click', stop, { capture: true, once: true });
    setTimeout(() => box.removeEventListener('click', stop, true), 60);
    if (drop && D.to) {
      fb.clear();
      if (D.to === 'code') { const b = fresh1(D.op); P[who].push(b); slot = { list: b[b.length - 1], i: 0 }; say('Block added'); } else if (D.to === 'bin') { D.L.splice(D.i, D.hat ? 1 : Infinity); slot = null; say('Deleted'); } else {
        const { L, i } = D.to.at;
        if (wraps(D.op)) close(D.op, L, i); else {
        const seg = D.op ? [fresh1(D.op)] : D.L.splice(D.i);
        L.splice(i, 0, ...seg);
        const m = DEF[seg[0][0]];
        slot = D.op && m[3] ? { list: seg[0][1 + m[2].length], i: 0 } : { list: L, i: i + seg.length };
        }
        say(D.op ? 'Block added' : 'Moved');
      }
      held = null;
      save();
    } else if (drop && D.op && !D.hat && !P[who].length) fb.hmm(`Start with an event block, such as "${plainWords(board ? 'start' : 'flag', board)}". It decides when the script runs.`);
    paint();
  };
  function follow(e) {
    if (!drag) return;
    if (e.type === 'keydown') { if (e.key === 'Escape') { e.preventDefault(); letGo(false); } return; }
    if (e.pointerId !== drag.id) return;
    if (e.type === 'pointerup') return letGo(true);
    if (e.type === 'pointercancel') return letGo(false);
    drag.x = e.clientX;
    drag.y = e.clientY;
    const gone = Math.hypot(drag.x - drag.x0, drag.y - drag.y0);
    if (drag.on) { e.preventDefault(); aim(); } else if (drag.hold && gone > 9) letGo(false); else if (!drag.hold && gone > 5) lift();
  }
  const grab = (e) => {
    if (drag || e.button > 0 || !e.isPrimary) return;
    const chip = e.target.closest('.palette button');
    const head = !chip && e.target.closest('.script .bk-h');
    if (!chip && (!head || (e.target.closest('input,select,button') && !e.target.closest('.grip')))) return;
    const from = chip || head.closest('.bk');
    const op = chip ? chip.dataset.op : null;
    const touch = e.pointerType !== 'mouse';
    const hold = touch && !e.target.closest('.grip');
    drag = { id: e.pointerId, from, op, touch, hold, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, L: op ? null : from.at.L, i: op ? 0 : from.at.i, hat: HATS.includes(op || from.at.L[from.at.i][0]), to: null };
    if (hold) drag.wait = setTimeout(() => { if (drag) lift(); }, 260);
    ['pointermove', 'pointerup', 'pointercancel', 'keydown'].forEach((n) => window.addEventListener(n, follow, true));
  };
  const show = () => { stage.innerHTML = board ? drawBoard(d, M) : drawStage(d, M); };
  const halt = () => { clearInterval(timer); timer = 0; go.textContent = board ? 'Run' : 'Green flag'; reply.hidden = true; };
  const run = () => {
    if (timer) return halt();
    fb.clear();
    M = machine(d, P, { sensors: sense, seed: Math.floor(Math.random() * 1e6) + 1 });
    go.textContent = 'Stop';
    let heard = 0;
    let was = performance.now();
    timer = setInterval(() => {
      if (!stage.isConnected) return halt();
      const now = performance.now();
      let n = Math.min(4, Math.floor((now - was) / (1000 / FPS)));
      if (n) was += n * 1000 / FPS;
      while (n--) M.tick();
      show();
      while (heard < M.sounds.length) beep(M.sounds[heard++]);
      if (M.asking !== null && reply.hidden) { reply.hidden = false; reply.querySelector('input').value = ''; reply.querySelector('input').focus(); }
      if (M.error) fb.hmm(M.error.replace(/</g, '&lt;') + '.');
      const waits = Object.values(P).flat().some((s) => ['key', 'click', 'button', 'radio'].includes(s[0]));
      if (M.over || (!M.threads.length && !waits)) halt();
    }, 1000 / FPS);
  };
  const go = btn(board ? 'Run' : 'Green flag', run, 'go');
  const goalText = () => { ask.innerHTML = rich(g < d.goals.length ? `**Task ${g + 1} of ${d.goals.length}.** ${d.goals[g].q}` : `**All tasks complete.** ${d.next || 'Change anything you like and see what happens.'}`); };
  const check = () => {
    if (g >= d.goals.length) return fb.good('Everything has been checked. This program is yours now.');
    const t = d.goals[g];
    let last = null;
    const T = (plan) => { last = rehearse(d, P, plan); if (last.error) throw new Error(last.error); return last; };
    let r;
    try { r = t.test(T, P); } catch (e) { return fb.hmm((last && last.error ? last.error : e.message).replace(/</g, '&lt;') + '.'); }
    if (r !== true) return fb.hmm(typeof r === 'string' ? r : 'Not yet. ' + t.hint);
    fb.good(t.why);
    g++;
    goalText();
    if (g === d.goals.length) done();
  };
  const inp = h('input', { type: 'text', 'aria-label': 'Your answer', autocomplete: 'off', onkeydown: (e) => { if (e.key === 'Enter') { e.preventDefault(); M.reply(inp.value); reply.hidden = true; } } });
  reply.append(h('span', {}, 'Your answer'), inp, btn('Send', () => { M.reply(inp.value); reply.hidden = true; }, 'go'));
  const sense = {};
  const pads = (d.pads || []).map((k) => h('button', { type: 'button', class: 'mini pad', 'aria-label': board ? `Button ${k}` : `${k} key`, onpointerdown: (e) => { e.preventDefault(); if (timer) M.press(k); }, onpointerup: () => M && M.release(k), onpointerleave: () => M && M.release(k), onkeydown: (e) => { if ((e.key === 'Enter' || e.key === ' ') && timer) { e.preventDefault(); M.press(k); } }, onkeyup: () => M && M.release(k) }, { up: '↑', down: '↓', left: '←', right: '→' }[k] || k));
  const sliders = Object.entries(d.dials || {}).map(([n, [lo, hi, now]]) => {
    sense[n] = now;
    const o = h('output', {}, now);
    return h('label', { class: 'dial' }, `${(REPS[n] || [])[1] || n} `, o, h('input', { type: 'range', min: lo, max: hi, value: now, oninput: (e) => { sense[n] = +e.target.value; o.textContent = sense[n]; if (M) M.sensors[n] = sense[n]; } }));
  });
  const box = h('div', { class: board ? 'blocks mc' : 'blocks', tabindex: '-1', onkeydown: (e) => { const k = Object.keys(KEYNAMES).find((x) => KEYNAMES[x] === e.key); if (k && timer && !/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); M.press(k); } }, onkeyup: (e) => { const k = Object.keys(KEYNAMES).find((x) => KEYNAMES[x] === e.key); if (k && M) M.release(k); } });
  stage.addEventListener('click', (e) => { const s = e.target.closest('[data-s]'); if (s && timer) M.click(s.dataset.s); });
  const cats = [...new Set(d.palette.map((op) => catOf(op, board)))];
  const CAT = board ? { basic: 'Basic', input: 'Input', music: 'Music', radio: 'Radio', loops: 'Loops', logic: 'Logic', vars: 'Variables', math: 'Math', arrays: 'Arrays', pins: 'Pins', mine: 'Functions', control: 'Loops' } : { event: 'Events', motion: 'Motion', looks: 'Looks', sound: 'Sound', control: 'Control', sensing: 'Sensing', data: 'Variables', list: 'Lists', mine: 'My Blocks' };
  const pal = h('div', { class: 'palette', role: 'group', 'aria-label': 'Blocks' }, ...cats.map((c) => h('div', { 'data-c': c }, h('b', {}, CAT[c]), ...d.palette.filter((op) => catOf(op, board) === c).map((op) => h('button', { type: 'button', class: `c-${c}${loops.includes(op) ? ' mouth' : ''}`, 'data-op': op, onclick: () => add(op) }, plainWords(op, board).replace(/%b/, '...').replace(/ ?%[a-z]\d?/g, ' _').trim() + (op === 'ifelse' ? ' else' : ''))))));
  // The category buttons are for phones, where the list shows one category at a time.
  const tabsOf = h('div', { class: 'pal-cats', role: 'group', 'aria-label': 'Kinds of block' }, ...cats.map((c) => h('button', { type: 'button', class: `c-${c}`, 'data-c': c, onclick: () => showCat(c) }, CAT[c])));
  const showCat = (c) => [...pal.children, ...tabsOf.children].forEach((x) => { x.classList.toggle('on', x.dataset.c === c); if (x.matches('button')) x.setAttribute('aria-pressed', String(x.dataset.c === c)); });
  showCat(loops.length ? catOf(loops[0], board) : cats[0]);
  const side = h('div', { class: 'bk-side' }, tool, h('b', { class: 'pal-t' }, 'Blocks'), tabsOf, pal);
  const eg = loops.includes('repeat') ? 'repeat' : loops[0];
  const how = h('p', { class: 'small bk-how', html: rich('**Drag** a block from the list into your program, or press it to add it. On a touch screen, hold it for a moment first. Drag a block back to the list to delete it.' + (loops.length ? ` To put blocks inside **${plainWords(eg, board).split(/ ?%/)[0]}**, ${board ? 'press the dots on the first one, then press "Put inside"' : 'drop it just above them. It closes round everything below'}.` : '')) });
  const undo = btn('Start again', () => { if (!undo.sure) { undo.sure = true; undo.textContent = 'Press again to clear your blocks'; return; } undo.sure = false; undo.textContent = 'Start again'; halt(); P = fresh(); slot = held = null; g = 0; save(); goalText(); M = machine(d, {}); show(); paint(); fb.clear(); }, 'quiet');
  box.append(h('div', { class: 'bk-l' }, stage, reply, h('p', { class: 'row' }, go, ...pads, d.work ? '' : btn('Check my program', check, 'chip')), ...sliders, fb, h('p', { class: 'row' }, ...(d.work ? [] : [btn('Give me a hint', () => { if (g < d.goals.length) fb.hmm(d.goals[g].hint); }, 'quiet'), btn('Load a model answer', () => { if (g < d.goals.length) { halt(); P = { ...fresh(), ...cloneBlocks(d.goals[g].a) }; slot = held = null; save(); paint(); fb.hmm('This is one way to do it. Read it from top to bottom, say what each block does, then change one thing.'); } }, 'quiet')]), undo)), h('div', { class: 'bk-r' }, how, tabs, side, code));
  box.addEventListener('pointerdown', grab);
  box.addEventListener('touchmove', (e) => { if (drag && drag.on) e.preventDefault(); }, { passive: false });
  box.addEventListener('contextmenu', (e) => { if (drag) e.preventDefault(); });
  root.append(d.work ? '' : ask, box);
  root.blocks = { load: (p) => { P = { ...fresh(), ...cloneBlocks(p) }; paint(); }, check, get: () => P, goal: () => g };
  M = machine(d, {});
  goalText();
  show();
  paint();
};
/* Practice: read a script and predict the result. */
DRILLS.readblocks = { n: 'Read the blocks', f() {
  const n = rand(3, 6);
  const by = rand(2, 5);
  const s = rand(0, 10);
  const k = rand(4, 12);
  return pick([
    () => ({ q: 'What is the value of `score` when this script ends?', blocks: ['flag', [['set', 'score', s], ['repeat', n, [['change', 'score', by]]]]], a: s + n * by, how: `It starts at ${s} and grows by ${by}, ${n} times: ${s} + ${n} × ${by} = ${s + n * by}.` }),
    () => ({ q: 'What does the sprite say?', blocks: ['flag', [['set', 'score', k], ['ifelse', ['>', 'score', 8], [['say', 'high']], [['say', 'low']]]]], a: k > 8 ? 'high' : 'low', how: `${k} > 8 is ${k > 8 ? 'true' : 'false'}, so the ${k > 8 ? 'first' : 'else'} part runs.` }),
    () => ({ q: 'What is the x coordinate of the sprite when this script ends?', blocks: ['flag', [['goto', s * 10, 0], ['repeat', n, [['addx', -by * 2]]]]], a: s * 10 - n * by * 2, how: `It starts at x = ${s * 10} and moves left by ${by * 2}, ${n} times: ${s * 10} − ${n * by * 2} = ${s * 10 - n * by * 2}.` }),
    () => { const lim = rand(12, 25); let v = s; let c = 0; while (!(v > lim)) { v += by; c++; } return { q: 'What is the value of `score` when this script ends?', blocks: ['flag', [['set', 'score', s], ['until', ['>', 'score', lim], [['change', 'score', by]]]]], a: v, how: `The loop runs ${c} times and stops as soon as score is greater than ${lim}. That is ${v}.` }; },
  ])();
} };
DRILLS.blocklist = { n: 'Lists', f() {
  const L = shuffle(['kite', 'drum', 'top', 'ball', 'marble', 'yoyo']).slice(0, 4);
  const i = rand(1, 4);
  const j = rand(1, 3);
  return pick([
    () => ({ q: `The list \`toys\` holds ${L.join(', ')}. What is item ${i}?`, a: L[i - 1], how: `Scratch counts from 1, so item ${i} is ${L[i - 1]}.` }),
    () => { const R = L.slice(); R.splice(j - 1, 1); return { q: `The list \`toys\` holds ${L.join(', ')}. After \`delete ${j} of toys\`, what is item ${j}?`, a: R[j - 1], how: `Everything after ${L[j - 1]} moves up one place: ${R.join(', ')}.` }; },
    () => { const R = L.slice(); R.splice(j - 1, 0, 'dice'); return { q: `The list \`toys\` holds ${L.join(', ')}. After \`insert dice at ${j} of toys\`, what is item ${j + 1}?`, a: R[j], how: `The list becomes ${R.join(', ')}.` }; },
  ])();
} };
