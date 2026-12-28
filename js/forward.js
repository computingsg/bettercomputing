// The G3 course used to live at this address. Its old links, such as #topic-data, still work.
// A link to a part of the front page stays here, so this must run after the page is read (defer).
function forward() {
  const id = location.hash.slice(1);
  if (id && !document.getElementById(id)) location.replace('g3/' + location.hash);
}
forward();
addEventListener('hashchange', forward);
