// The G3 course used to live at this address. Its old links, such as #topic-data, still work.
function forward() {
  const id = location.hash.slice(1);
  if (id && !['main', 'try', 'habits', 'courses', 'which', 'numbers', 'staff'].includes(id)) location.replace('g3/' + location.hash);
}
forward();
addEventListener('hashchange', forward);
