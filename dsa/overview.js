/* The overview of Wrong DSA: the question at the top, and which episodes are finished. Uses kit.js */
(() => {
/* Episode 1 lived at this address until version 162, so old links to a part of it still work */
const old = location.hash.slice(1);
if (['p1', 'jam', 'game', 'found', 'pattern', 'power', 'twice', 'when', 'tin', 'open', 'wallsec', 'next'].includes(old)) { location.replace('cats/#' + old); return; }

const { $, el, tell, read } = window.KIT;
const ASK = [
  ['Direct School Admission', 'no', 'Wrong DSA', "Irfan's mother thought so too. She paid $888 and brought 214 pages of certificates."],
  ['Data Structures and Algorithms', 'yes', 'That is the one', 'It is about keeping things in order and solving problems step by step. Nobody will ask for your violin certificate.'],
  ['Dumplings, Satay and Ayam penyet', 'no', 'Wrong DSA', 'We would sign up for that too. Please eat first, and then try again.']];
const box = $('ask'), reply = box.nextElementSibling;
box.replaceChildren(...ASK.map(([text, kind, title, why]) => {
  const b = el('button', text);
  b.addEventListener('click', () => { tell(reply, why, kind, title); b.classList.add(kind); if (kind === 'yes') [...box.children].forEach(x => { x.disabled = true; }); });
  return b;
}));

[['eps', 'wrongdsa-'], ['eps2', 'wrongdsa-s2-'], ['eps3', 'wrongdsa-s3-']].forEach(([id, key]) => [...$(id).children].forEach((l, i) => {
  const { solved: s, locks = {}, first } = read(key + (i + 1)), n = Object.keys(locks).length; if (!s) return;
  /* Most episodes have two games, and a reader can skip only one of them */
  const half = first === 'skipped' && !s.skipped ? 'First game skipped, second game solved' : first === 'played' && s.skipped ? 'First game solved, second game skipped' : '';
  const won = !s.skipped && !half, text = half ? half + (n ? ', ending open' : ', the ending is still locked') : won && n ? 'Finished' : won ? 'Game solved, the ending is still locked' : n ? 'Ending open, game skipped' : 'Game skipped';
  l.append(el('p', n ? `${text}, ${n} of 4 locks` : text, won && n ? 'done' : 'part'));
}));
})();
