// PenguPengu homepage prototype. Nothing here contacts a server.
const $ = (id) => document.getElementById(id);
const input = $('q'), clear = $('clear'), results = $('results');

// The query lives after "#", which browsers do not send to the web server.
function show(query) {
  results.hidden = !query;
  document.body.classList.toggle('results', !!query);
  results.querySelector('h2').textContent = query ? `You searched for “${query}”` : '';
  input.value = query;
  clear.hidden = !query;
  document.title = query ? `${query} – PenguPengu Search` : 'PenguPengu Search';
}
function fromAddress() {
  let query = '';
  if (location.hash.startsWith('#q=')) {
    try { query = decodeURIComponent(location.hash.slice(3)); } catch {}
  }
  show(query);
}

$('search').addEventListener('submit', (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) return input.focus();
  show(query);
  try { location.hash = 'q=' + encodeURIComponent(query); } catch {}
});
input.addEventListener('input', () => { clear.hidden = !input.value; });
function reset() { input.value = ''; clear.hidden = true; input.focus(); }
clear.addEventListener('click', reset);
input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); reset(); } });
for (const id of ['home', 'back']) {
  $(id).addEventListener('click', (e) => {
    e.preventDefault();
    try { history.pushState(null, '', location.pathname); } catch {}
    show('');
  });
}
addEventListener('hashchange', fromAddress);
addEventListener('popstate', fromAddress);

document.querySelectorAll('[data-open]').forEach((button) => {
  button.addEventListener('click', () => $(button.dataset.open).showModal());
});

const motion = $('motion');
let still = false;
try { still = localStorage.getItem('pp-still') === '1'; } catch {}
function applyMotion() { document.body.classList.toggle('still', still); motion.checked = !still; }
motion.addEventListener('change', () => {
  still = !motion.checked;
  try { localStorage.setItem('pp-still', still ? '1' : '0'); } catch {}
  applyMotion();
});
applyMotion();
fromAddress();
