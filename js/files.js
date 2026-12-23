// Files for practical work: save and open Python programs and workbooks, without any library and without sending anything.
const FILES = (() => {
  const enc = new TextEncoder();
  const bytes = (x) => (typeof x === 'string' ? enc.encode(x) : x);
  const crc = (b) => {
    let c = -1;
    for (const x of b) { c ^= x; for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0); }
    return (c ^ -1) >>> 0;
  };
  // A zip file without compression. list: { name: text or bytes }.
  const zip = (list) => {
    const out = [];
    const index = [];
    let at = 0;
    const add = (to, sizes) => { const v = new DataView(new ArrayBuffer(sizes.reduce((n, s) => n + s[0], 0))); let p = 0; for (const [n, x] of sizes) { if (n === 2) v.setUint16(p, x, true); else v.setUint32(p, x, true); p += n; } to.push(new Uint8Array(v.buffer)); return v.byteLength; };
    for (const [name, x] of Object.entries(list)) {
      const n = enc.encode(name);
      const b = bytes(x);
      const same = [[2, 20], [2, 0x800], [2, 0], [2, 0], [2, 0x21], [4, crc(b)], [4, b.length], [4, b.length], [2, n.length], [2, 0]];
      add(index, [[4, 0x02014b50], [2, 20], ...same, [2, 0], [2, 0], [2, 0], [4, 0], [4, at]]);
      index.push(n);
      at += add(out, [[4, 0x04034b50], ...same]) + n.length + b.length;
      out.push(n, b);
    }
    const size = index.reduce((n, x) => n + x.length, 0);
    const count = Object.keys(list).length;
    add(index, [[4, 0x06054b50], [2, 0], [2, 0], [2, count], [2, count], [4, size], [4, at], [2, 0]]);
    return new Blob([...out, ...index], { type: 'application/zip' });
  };
  const LIMIT = 5e6;
  // Gives back a function that reads one file inside a zip as text, or '' if it is not there.
  const unzip = (buf) => {
    const v = new DataView(buf);
    let e = buf.byteLength - 22;
    while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('not a workbook');
    const dec = new TextDecoder();
    const all = {};
    for (let i = 0, p = v.getUint32(e + 16, true); i < v.getUint16(e + 10, true); i++) {
      const n = v.getUint16(p + 28, true);
      all[dec.decode(new Uint8Array(buf, p + 46, n))] = { how: v.getUint16(p + 10, true), size: v.getUint32(p + 20, true), full: v.getUint32(p + 24, true), at: v.getUint32(p + 42, true) };
      p += 46 + n + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    }
    return async (name) => {
      const f = all[name];
      if (!f) return '';
      if (f.full > LIMIT) throw new Error('too large');
      const from = f.at + 30 + v.getUint16(f.at + 26, true) + v.getUint16(f.at + 28, true);
      const part = new Blob([new Uint8Array(buf, from, f.size)]);
      return f.how ? new Response(part.stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : part.text();
    };
  };
  const xml = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  // Excel keeps its newer functions under a longer name.
  const NEW = /(?<![A-Z.])(CONCAT)(?=\()/gi;
  const workbook = (cells, wide = {}) => {
    const rows = {};
    for (const [k, t] of Object.entries(cells)) if (t !== '' && t != null) (rows[+k.slice(1)] ||= []).push([k, String(t)]);
    const cell = ([k, t]) => (t[0] === '=' ? `<c r="${k}"><f>${xml(t.slice(1).replace(NEW, '_xlfn.$1').replace(/\b(CEILING\.MATH|FLOOR\.MATH|MODE\.SNGL|RANK\.EQ)(?=\()/gi, '_xlfn.$1'))}</f></c>` : t.trim() !== '' && !isNaN(+t) ? `<c r="${k}"><v>${+t}</v></c>` : `<c r="${k}" t="inlineStr"><is><t xml:space="preserve">${xml(t)}</t></is></c>`);
    const main = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
    const rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
    const pack = 'http://schemas.openxmlformats.org/package/2006/';
    const top = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
    const cols = Array.from({ length: 10 }, (_, i) => `<col min="${i + 1}" max="${i + 1}" width="${wide['ABCDEFGHIJ'[i]] || 16}" customWidth="1"/>`).join('');
    return zip({
      '[Content_Types].xml': `${top}<Types xmlns="${pack}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`,
      '_rels/.rels': `${top}<Relationships xmlns="${pack}relationships"><Relationship Id="rId1" Type="${rel}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml': `${top}<workbook xmlns="${main}" xmlns:r="${rel}"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets><calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>`,
      'xl/_rels/workbook.xml.rels': `${top}<Relationships xmlns="${pack}relationships"><Relationship Id="rId1" Type="${rel}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`,
      'xl/worksheets/sheet1.xml': `${top}<worksheet xmlns="${main}"><cols>${cols}</cols><sheetData>${Object.keys(rows).map(Number).sort((a, b) => a - b).map((n) => `<row r="${n}">${rows[n].sort((a, b) => (a[0] < b[0] ? -1 : 1)).map(cell).join('')}</row>`).join('')}</sheetData></worksheet>`,
    });
  };
  const shift = (f, dc, dr) => f.replace(/"[^"]*"|(?<![A-Za-z.])(\$?)([A-Z])(\$?)(\d+)(?![\d(A-Za-z])/g, (m, a, c, b, r) => (c ? a + (a ? c : String.fromCharCode(c.charCodeAt(0) + dc)) + b + (b ? r : +r + dr) : m));
  // The contents of the first sheet, as { A1: '5', B1: '=A1*2' }. Only cells A to Z are read.
  const openBook = async (buf) => {
    const get = unzip(buf);
    const parse = (t) => new DOMParser().parseFromString(t, 'application/xml');
    const all = (el, tag) => [...el.getElementsByTagNameNS('*', tag)];
    const book = parse(await get('xl/workbook.xml'));
    const id = [...(all(book, 'sheet')[0]?.attributes || [])].find((a) => a.localName === 'id' && a.prefix)?.value;
    const target = all(parse(await get('xl/_rels/workbook.xml.rels')), 'Relationship').find((r) => r.getAttribute('Id') === id)?.getAttribute('Target') || 'worksheets/sheet1.xml';
    const sheet = await get(target[0] === '/' ? target.slice(1) : 'xl/' + target);
    if (!sheet) throw new Error('no sheet');
    const text = (el) => all(el, 't').filter((t) => t.parentNode.localName !== 'rPh').map((t) => t.textContent).join('');
    const words = all(parse(await get('xl/sharedStrings.xml') || '<a/>'), 'si').map(text);
    const shared = {};
    const cells = {};
    for (const c of all(parse(sheet), 'c')) {
      const k = c.getAttribute('r') || '';
      if (!/^[A-Z]\d{1,3}$/.test(k)) continue;
      const f = all(c, 'f')[0];
      const v = all(c, 'v')[0]?.textContent ?? '';
      const kind = c.getAttribute('t');
      if (f) {
        let t = f.textContent;
        const si = f.getAttribute('t') === 'shared' ? f.getAttribute('si') : null;
        if (si !== null && t) shared[si] = [k, t];
        else if (si !== null && shared[si]) { const [from, was] = shared[si]; t = shift(was, k.charCodeAt(0) - from.charCodeAt(0), k.slice(1) - from.slice(1)); }
        cells[k] = '=' + t.replace(/_xlfn\.|_xlws\./g, '');
      } else cells[k] = kind === 's' ? words[+v] ?? '' : kind === 'inlineStr' ? text(c) : kind === 'b' ? (v === '1' ? 'TRUE' : 'FALSE') : v;
    }
    return cells;
  };
  const save = (name, x) => {
    const a = h('a', { download: name, href: URL.createObjectURL(x instanceof Blob ? x : new Blob([x], { type: 'text/plain' })) });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  };
  // A button that asks for a file, and then calls got(file).
  const ask = (label, accept, got) => {
    const box = h('input', { type: 'file', accept, hidden: true, onchange: async () => { const f = box.files[0]; box.value = ''; if (f) await got(f); } });
    return h('span', {}, box, btn(label, () => box.click(), 'chip'));
  };
  return { zip, unzip, workbook, openBook, save, ask, LIMIT };
})();
