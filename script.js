// PenguPengu homepage prototype. Nothing here contacts a server.
const $ = (id) => document.getElementById(id);
const input = $('q'), clear = $('clear'), results = $('results');
const menuToggle = $('menu-toggle'), menuPanel = $('menu-panel');

function closeMenu() {
  menuPanel.hidden = true;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
}
menuToggle.addEventListener('click', () => {
  const opening = menuPanel.hidden;
  menuPanel.hidden = !opening;
  menuToggle.setAttribute('aria-expanded', String(opening));
  menuToggle.setAttribute('aria-label', opening ? 'Close menu' : 'Open menu');
});
document.addEventListener('click', (event) => {
  if (!menuPanel.hidden && !event.target.closest('.site-nav')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

function show(query) {
  results.hidden = !query;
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
  try { history.replaceState(null, '', location.pathname + location.search + '#q=' + encodeURIComponent(query)); } catch {}
});
input.addEventListener('input', () => { clear.hidden = !input.value; });
function reset() {
  input.value = '';
  clear.hidden = true;
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  show('');
  input.focus();
}
clear.addEventListener('click', reset);
input.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.preventDefault(); reset(); } });
for (const id of ['home', 'back']) {
  $(id).addEventListener('click', (e) => {
    e.preventDefault();
    try { history.replaceState(null, '', location.pathname + location.search); } catch {}
    show('');
  });
}
document.querySelectorAll('[data-open]').forEach((button) => {
  button.addEventListener('click', () => {
    closeMenu();
    $(button.dataset.open).showModal();
  });
});
fromAddress();
