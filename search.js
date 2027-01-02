/* Kovah site search. Product list below is generated from each product page and photo-map.json. */
(function () {
  var P = [{"t": "Plaid Olive Colour Block Set", "u": "Main.dc.html", "p": 64.0, "c": 89.0, "i": "assets/bce9c6bec090684be2a6a51357f62f35.jpg", "k": "olive red set matching plaid green"}, {"t": "Plaid Cherry Colour Block Set", "u": "Red.dc.html", "p": 64.0, "c": 89.0, "i": "assets/989b7ebda7098b8007f8a641df0687d0.jpg", "k": "olive red set matching plaid cherry valentine"}, {"t": "Long Sleeve Halter Set", "u": "Halter.dc.html", "p": 124.0, "c": null, "i": "assets/1ba14a169d591a84b690f0d34866cbc8.jpg", "k": "cherryice blackbutter navycherry navybutter set long sleeve top"}, {"t": "Colour Block Halter Cami", "u": "Cami.dc.html", "p": 109.0, "c": null, "i": "assets/c0e1e91a9b2c69a42cf2b8cf2faf120a.jpg", "k": "cherryice blackbutter navycherry navybutter top cami tank"}, {"t": "Colour Block Halter Bra Set", "u": "BraSet.dc.html", "p": 104.0, "c": null, "i": "assets/37164d549b728a040bcff2ae654737a8.jpg", "k": "cherryice navycherry navybutter icebutter sports bra set"}, {"t": "Strapless Fold-Over Flare Set", "u": "StraplessSet.dc.html", "p": 79.99, "c": null, "i": "assets/383ee1e5cf686d6c1e11bd09c6c53fe3.jpg", "k": "navy black taupe grey set flare pants strapless"}, {"t": "Boat Neck Capri Set", "u": "Capri.dc.html", "p": 99.0, "c": null, "i": "assets/bc1d080181ece083a737be3304c3c786.jpg", "k": "olive bone espresso black slate set capri"}, {"t": "Boat Neck Culotte Set", "u": "Culotte.dc.html", "p": 85.0, "c": null, "i": "assets/169befefe36bb54071546e9550e40d3c.jpg", "k": "black navy plum wine espresso pink set culotte"}, {"t": "Seamless High-Rise Legging", "u": "Legging.dc.html", "p": 49.99, "c": null, "i": "assets/092b5d1ee8079c23faea3ce225eecb04.jpg", "k": "seamless high rise legging leggings bottoms pants yoga barbie pink porcelain light green olive black burgundy gray blue dark truffle wildberry"}, {"t": "Matte Water Jug", "u": "Jug.dc.html", "p": 28.0, "c": null, "i": "assets/4cd46db604263055d237e6c98341124b.jpg", "k": "olive black pink blue water bottle jug accessories"}, {"t": "Pilates Grip Socks", "u": "Socks.dc.html", "p": 24.99, "c": null, "i": "assets/11bc97314be87e2e4b8227089ac101a4.jpg", "k": "lilac white green black grey brown pink cream grip socks pilates accessories"}];
  var G = [["Shop all / Categories", "Categories.dc.html", "shop all categories new"], ["Bestselling Looks", "Looks.dc.html", "bestsellers looks"], ["Accessories", "Accessories.dc.html", "accessories socks jug"], ["Size Guide", "SizeGuide.dc.html", "size guide fit"], ["Shipping & Delivery", "Shipping.dc.html", "shipping delivery"], ["Returns & Exchanges", "Returns.dc.html", "returns exchanges refund"], ["FAQ", "FAQ.dc.html", "faq help questions"], ["Contact Us", "Contact.dc.html", "contact help email"], ["Kovah Ambassador Program", "Ambassador.dc.html", "ambassador kovah girl creator"], ["Kovah Rewards", "Rewards.dc.html", "rewards points"]];
  function money(v) { return v == null ? '' : '$' + (v % 1 ? v.toFixed(2) : v.toFixed(0)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var css = '.kvs-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.45);display:none;align-items:flex-start;justify-content:center;padding:8vh 16px 16px}' +
    '.kvs-ov.on{display:flex}.kvs-box{width:100%;max-width:640px;max-height:84vh;overflow:auto;background:#fff;border-radius:8px;box-shadow:0 24px 70px rgba(0,0,0,.35);font-family:Inter,system-ui,sans-serif;color:#141414}' +
    '.kvs-top{position:sticky;top:0;background:#fff;display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #eee}' +
    '.kvs-top input{flex:1;min-width:0;height:40px;border:0;outline:none;font-size:16px;font-family:inherit;background:transparent}' +
    '.kvs-x{width:40px;height:40px;border:0;background:#F3F3F3;border-radius:20px;font-size:18px;cursor:pointer}' +
    '.kvs-h{padding:14px 16px 6px;font-size:11px;font-weight:700;letter-spacing:.16em;color:#6B6B6B}' +
    '.kvs-r{display:flex;align-items:center;gap:14px;padding:10px 16px;text-decoration:none;color:inherit}.kvs-r:hover,.kvs-r:focus{background:#F6F6F6;outline:none}' +
    '.kvs-r img{width:56px;height:70px;object-fit:cover;object-position:50% 15%;border-radius:4px;flex:none;background:#F4F4F4}' +
    '.kvs-t{font-size:15px;font-weight:600}.kvs-p{font-size:14px;margin-top:4px}.kvs-p s{color:#8A8A85;margin-left:6px}' +
    '.kvs-g{display:block;padding:10px 16px;text-decoration:none;color:#141414;font-size:15px}.kvs-g:hover,.kvs-g:focus{background:#F6F6F6;outline:none}' +
    '.kvs-none{padding:22px 16px;font-size:15px;color:#4A4A4A}.kv-search{cursor:pointer}' +
    '.kvs-btn{display:none;width:40px;height:40px;border:0;background:transparent;align-items:center;justify-content:center;cursor:pointer;padding:0}' +
    '@media (max-width:900px){.kvs-btn{display:flex}}';
  var ov, inp, list, last;
  function build() {
    ov = document.createElement('div'); ov.className = 'kvs-ov';
    ov.innerHTML = '<div class="kvs-box" role="dialog" aria-modal="true" aria-label="Search the store"><div class="kvs-top">' +
      '<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#666" stroke-width="2"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>' +
      '<label for="kvs-q" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Search</label>' +
      '<input id="kvs-q" type="search" placeholder="What are you looking for today?" autocomplete="off" enterkeyhint="search">' +
      '<button class="kvs-x" type="button" aria-label="Close search">&times;</button></div><div class="kvs-list" aria-live="polite"></div></div>';
    document.body.appendChild(ov);
    inp = ov.querySelector('input'); list = ov.querySelector('.kvs-list');
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    ov.querySelector('.kvs-x').addEventListener('click', close);
    inp.addEventListener('input', render);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = list.querySelector('a'); if (a) location.href = a.href; } });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov.classList.contains('on')) close(); });
  }
  function score(o, words) {
    var hay = (o.t + ' ' + (o.k || '')).toLowerCase(), s = 0;
    for (var i = 0; i < words.length; i++) { var w = words[i]; if (hay.indexOf(w) < 0) { if (w.length > 3 && hay.indexOf(w.slice(0, -1)) >= 0) s += 1; else return 0; } else s += o.t.toLowerCase().indexOf(w) >= 0 ? 3 : 1; }
    return s;
  }
  function render() {
    var q = inp.value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean), h = '';
    var prods = words.length ? P.map(function (o) { return [score(o, words), o]; }).filter(function (x) { return x[0] > 0; }).sort(function (a, b) { return b[0] - a[0]; }).map(function (x) { return x[1]; }) : P;
    var pages = words.length ? G.filter(function (g) { return score({ t: g[0], k: g[2] }, words) > 0; }) : [];
    if (prods.length) {
      h += '<div class="kvs-h">' + (words.length ? 'PRODUCTS' : 'ALL PRODUCTS') + '</div>';
      prods.forEach(function (o) {
        h += '<a class="kvs-r" href="' + o.u + '"><img src="' + o.i + '" alt="" loading="lazy"><span><span class="kvs-t" style="display:block">' + esc(o.t) + '</span><span class="kvs-p" style="display:block">' + money(o.p) + (o.c ? '<s>' + money(o.c) + '</s>' : '') + '</span></span></a>';
      });
    }
    if (pages.length) { h += '<div class="kvs-h">PAGES</div>'; pages.forEach(function (g) { h += '<a class="kvs-g" href="' + g[1] + '">' + esc(g[0]) + '</a>'; }); }
    if (!h) h = '<div class="kvs-none">No results for \u201c' + esc(inp.value.trim()) + '\u201d. Try \u201csets\u201d, \u201cleggings\u201d or a colour.</div>';
    list.innerHTML = h;
  }
  function open() { if (!ov) build(); last = document.activeElement; ov.classList.add('on'); document.documentElement.style.overflow = 'hidden'; render(); setTimeout(function () { inp.focus(); }, 30); }
  function close() { ov.classList.remove('on'); document.documentElement.style.overflow = ''; if (last && last.focus) last.focus(); }
  window.kvOpenSearch = open;
  function wire() {
    document.querySelectorAll('.kv-search:not([data-kvs])').forEach(function (el) {
      el.setAttribute('data-kvs', '1'); el.setAttribute('role', 'button'); el.setAttribute('tabindex', '0'); el.setAttribute('aria-label', 'Search the store');
      el.addEventListener('click', open);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
          if (!el.previousElementSibling || !el.previousElementSibling.classList.contains('kvs-btn')) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'kvs-btn'; b.setAttribute('aria-label', 'Search the store');
        b.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2"><circle cx="11" cy="11" r="7"></circle><path d="M20 20l-4-4"></path></svg>';
        b.addEventListener('click', open);
        el.parentNode.insertBefore(b, el);
      }
    });
  }
  var mo = new MutationObserver(wire);
  function start() { var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); wire(); mo.observe(document.body, { childList: true, subtree: true }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
