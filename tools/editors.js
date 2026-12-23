// Opens every page of every level in Chromium, and checks that no code editor hides its own code.
// The editor is a see-through textarea over a coloured copy of the code (js/python.js), so a background on the textarea covers everything.
// Start a server in the root folder (python3 -m http.server 8123), then: NODE_PATH=$(npm root -g) node tools/editors.js [address]
const { chromium } = require('playwright');
const ROOT = process.argv[2] || 'http://localhost:8123/';
const START = ['', '#home', '#story', '#stage', '#stories']; // the Story editions are opened with a button, so no link leads there
const LEVELS = ['g0/', 'g1/', 'g2/', 'g3/', 'h2/', 'tasks/', 'python/'];
(async () => {
  const b = await chromium.launch();
  let bad = 0;
  await Promise.all(LEVELS.map(async (level) => {
    const p = await b.newPage({ colorScheme: 'dark' });
    const seen = new Set(START);
    const todo = [...START];
    let editors = 0;
    await p.goto(ROOT + level, { waitUntil: 'load' });
    while (todo.length) {
      const at = todo.shift();
      await p.evaluate((x) => { location.hash = x; }, at);
      await p.waitForTimeout(80);
      const r = await p.evaluate(() => ({
        links: [...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')),
        ed: [...document.querySelectorAll('.ed textarea')].map((t) => {
          const s = getComputedStyle(t);
          const pre = t.parentElement.querySelector('pre');
          if (s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor)) return `covered by ${s.backgroundColor}`;
          return t.value.trim() && !pre.textContent.trim() ? 'the coloured copy is empty' : '';
        }),
      }));
      editors += r.ed.length;
      r.ed.filter(Boolean).forEach((x) => { bad++; console.log(`${level}${at}: ${x}`); });
      r.links.filter((l) => !seen.has(l)).forEach((l) => { seen.add(l); todo.push(l); });
    }
    console.log(`${level} ${seen.size} pages, ${editors} editors`);
  }));
  await b.close();
  console.log(bad ? `${bad} editors hide their code.` : 'Editor check passed.');
  process.exit(bad ? 1 : 0);
})();
