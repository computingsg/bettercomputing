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

[['eps', 'wrongdsa-'], ['eps2', 'wrongdsa-s2-']].forEach(([id, key]) => [...$(id).children].forEach((l, i) => {
  const s = read(key + (i + 1)).solved; if (s && !s.skipped) l.append(el('p', 'Finished', 'done'));
}));
})();
