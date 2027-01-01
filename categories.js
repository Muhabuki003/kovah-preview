/* Shop all page: filter chips, sort, and #sets / #leggings / #accessories / #sale links.
   The page template can re-render the grid at any time, so state lives here and is
   re-applied to whatever cards are on the page whenever they change. */
(function () {
  var NAMES = { all: 'Shop all', sets: 'Sets', leggings: 'Leggings', accessories: 'Accessories', sale: 'Sale' };
  var current = 'all', sortBy = 'feat', busy = false;
  function $(s) { return document.querySelector(s); }
  function fromHash() { var h = (location.hash || '').slice(1); current = NAMES[h] ? h : 'all'; }

  function apply() {
    var grid = $('#kc-grid'); if (!grid || busy) return;
    busy = true;
    var cards = [].slice.call(grid.querySelectorAll('.kc-card')), n = 0;
    cards.forEach(function (c, i) { if (c.dataset.order === undefined) c.dataset.order = i; });
    cards.forEach(function (c) {
      var on = current === 'all' || (' ' + c.dataset.cats + ' ').indexOf(' ' + current + ' ') > -1;
      if (c.hidden === on) c.hidden = !on;
      if (on) n++;
    });
    var sorted = cards.slice().sort(function (a, b) {
      if (sortBy === 'low') return a.dataset.price - b.dataset.price;
      if (sortBy === 'high') return b.dataset.price - a.dataset.price;
      return a.dataset.order - b.dataset.order;
    });
    var inOrder = sorted.every(function (c, i) { return grid.children[i] === c; });
    if (!inOrder) sorted.forEach(function (c) { grid.appendChild(c); });
    document.querySelectorAll('.kc-chip').forEach(function (b) {
      var v = b.dataset.filter === current ? 'true' : 'false';
      if (b.getAttribute('aria-pressed') !== v) b.setAttribute('aria-pressed', v);
    });
    var sel = $('#kc-sort'); if (sel && sel.value !== sortBy) sel.value = sortBy;
    var set = function (sel, t) { var e = $(sel); if (e && e.textContent !== t) e.textContent = t; };
    set('#kc-count', n + (n === 1 ? ' product' : ' products'));
    set('#kc-title', NAMES[current]); set('#kc-crumb-now', NAMES[current]);
    var tt = NAMES[current] + ' — Kovah Active'; if (document.title !== tt) document.title = tt;
    busy = false;
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.kc-chip'); if (!b) return;
    current = b.dataset.filter;
    history.replaceState(null, '', current === 'all' ? location.pathname : '#' + current);
    apply();
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'kc-sort') { sortBy = e.target.value; apply(); }
  });
  window.addEventListener('hashchange', function () { fromHash(); apply(); });

  fromHash();
  new MutationObserver(function () { if (!busy) apply(); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'aria-pressed'] });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply); else apply();
})();
