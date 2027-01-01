/* Kovah checkout: sends the cart to Shopify's checkout.
   Variant IDs come from the Shopify store (mif0mx-g0.myshopify.com). To add or change
   a product, edit VARIANTS: page -> colour key -> size -> variant ID ('*' = no size). */
(function () {
  var SHOP = 'https://mif0mx-g0.myshopify.com';
  var VARIANTS = {"Halter": {"cherryice": {"S": "51445022425281", "M": "51445022458049", "L": "51445022490817", "XL": "51445022523585"}, "navybutter": {"S": "51445022687425", "M": "51445022720193", "L": "51445022752961", "XL": "51445022785729"}, "navycherry": {"S": "51445022818497", "M": "51445022851265", "L": "51445022884033", "XL": "51445022916801"}, "blackbutter": {"S": "51445022949569", "M": "51445022982337", "L": "51445023015105", "XL": "51445023047873"}}, "Cami": {"cherryice": {"S": "51445010694337", "M": "51445010727105", "L": "51445010759873", "XL": "51445010792641"}, "navybutter": {"S": "51445010956481", "M": "51445010989249", "L": "51445011022017", "XL": "51445011054785"}, "navycherry": {"S": "51445011087553", "M": "51445011120321", "L": "51445011153089", "XL": "51445011185857"}, "blackbutter": {"S": "51445011218625", "M": "51445011251393", "L": "51445011284161", "XL": "51445011316929"}}, "BraSet": {"cherryice": {"S": "51445018886337", "M": "51445018919105", "L": "51445018951873", "XL": "51445018984641"}, "navybutter": {"S": "51445019017409", "M": "51445019050177", "L": "51445019082945", "XL": "51445019115713"}, "navycherry": {"S": "51445019148481", "M": "51445019181249", "L": "51445019214017", "XL": "51445019246785"}, "blackbutter": {"S": "51445019279553", "M": "51445019312321", "L": "51445019345089", "XL": "51445019377857"}}, "Capri": {"olive": {"S": "51445023310017", "M": "51445023342785", "L": "51445023375553", "XL": "51445023408321"}, "bone": {"S": "51445023441089", "M": "51445023473857", "L": "51445023506625", "XL": "51445023539393"}, "espresso": {"S": "51445023572161", "M": "51445023604929", "L": "51445023637697", "XL": "51445023670465"}, "black": {"S": "51445023703233", "M": "51445023736001", "L": "51445023768769", "XL": "51445023801537"}, "slate": {"S": "51445023834305", "M": "51445023867073", "L": "51445023899841", "XL": "51445023932609"}}, "Culotte": {"wine": {"S": "51445024129217", "M": "51445024161985", "L": "51445024194753", "XL": "51445024227521"}, "plum": {"S": "51445024260289", "M": "51445024293057", "L": "51445024325825", "XL": "51445024358593"}, "navy": {"S": "51445024391361", "M": "51445024424129", "L": "51445024456897", "XL": "51445024489665"}, "black": {"S": "51445024522433", "M": "51445024555201", "L": "51445024587969", "XL": "51445024620737"}, "espresso": {"S": "51445024653505", "M": "51445024686273", "L": "51445024719041", "XL": "51445024751809"}, "pink": {"S": "51445024784577", "M": "51445024817345", "L": "51445024850113", "XL": "51445024882881"}}, "Plaid": {"olive": {"S": "51448060739777", "M": "51448060772545", "L": "51448060805313", "XL": "51448060838081"}, "red": {"S": "51448067326145", "M": "51448067358913", "L": "51448067391681", "XL": "51448067424449"}}, "StraplessSet": {"black": {"S": "51535782379713", "M": "51535782412481", "L": "51535782445249", "XL": "51535782478017"}, "grey": {"M": "51535782510785", "L": "51535782543553", "XL": "51535782576321"}, "navy": {"S": "51535782609089", "L": "51535782641857", "XL": "51535782674625"}, "taupe": {"S": "51535782707393", "M": "51535782740161", "L": "51535782772929", "XL": "51535782805697"}}, "Socks": {"black": {"*": "51461569839297"}, "white": {"*": "51461569872065"}, "grey": {"*": "51461569904833"}, "brown": {"*": "51461569937601"}, "lilac": {"*": "51461569970369"}, "pink": {"*": "51461570003137"}, "green": {"*": "51461570035905"}, "cream": {"*": "51461570068673"}}, "Jug": {"pink": {"*": "51463076184257"}, "olive": {"*": "51463076249793"}, "blue": {"*": "51463076282561"}}};
  var PAGE_ALIAS = { Main: 'Plaid', Red: 'Plaid' };
  var SOCKS_ADDON = VARIANTS.Socks.black['*'];

  function pageKey() {
    var f = (location.pathname.split('/').pop() || 'index.html').replace('.dc.html', '').replace('.html', '');
    return PAGE_ALIAS[f] || f;
  }
  function bundleQty(name) { return /trio/i.test(name || '') ? 3 : /duo/i.test(name || '') ? 2 : 1; }
  function getCode() { try { return localStorage.getItem('kvCode') || ''; } catch (e) { return ''; } }
  function setCode(c) { try { c ? localStorage.setItem('kvCode', c) : localStorage.removeItem('kvCode'); } catch (e) {} }

  /* ---------- Shared bag: one cart for every page, kept in localStorage ---------- */
  var BAG_KEY = 'kvBag', RES_KEY = 'kvBagUntil';
  function readBag() { try { var b = JSON.parse(localStorage.getItem(BAG_KEY) || '[]'); return Array.isArray(b) ? b : []; } catch (e) { return []; } }
  function writeBag(b) { try { localStorage.setItem(BAG_KEY, JSON.stringify(b)); } catch (e) {} paintBadges(); if (drawerOpen()) renderDrawer(); }
  function count(b) { return b.reduce(function (n, l) { return n + l.qty; }, 0); }
  function subtotal(b) { return b.reduce(function (n, l) { return n + (l.price || 0) * l.qty; }, 0); }
  function money(n) { n = Math.round(n * 100) / 100; return '$' + (n % 1 ? n.toFixed(2) : String(n)); }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shipAt() { return 100; }

  function addLine(line) {
    var b = readBag(), hit = null;
    for (var i = 0; i < b.length; i++) if (b[i].key === line.key) hit = b[i];
    if (hit) hit.qty += line.qty; else b.push(line);
    try { localStorage.setItem(RES_KEY, String(Date.now() + 300000)); } catch (e) {}
    writeBag(b);
  }

  /* After a product page's ADD TO CART runs, copy what it added into the shared bag. */
  function captureAdd() {
    var c = window.kvCart || {}, key = pageKey(), l = c.line;
    if (!l) return;
    var byColour = (VARIANTS[key] || {})[l.colour] || {};
    var id = byColour[l.size] || byColour['*'] || '';
    var h1 = document.querySelector('h1');
    var title = h1 ? h1.textContent.trim() : key;
    var sized = !byColour['*'];
    addLine({ key: key + '|' + l.colour + '|' + (sized ? l.size : '') + '|' + l.bundle, page: key, id: id,
      units: bundleQty(l.bundle), title: title,
      variant: [l.colourName, sized ? l.size : '', l.bundle && !/^one|single/i.test(l.bundle) ? l.bundle : ''].filter(Boolean).join(' / '),
      price: l.n || 0, was: l.w || null, thumb: l.thumb || '', href: location.pathname.split('/').pop(), qty: 1 });
    if (c.socks > 0) addLine({ key: 'Socks|addon', page: 'Socks', id: SOCKS_ADDON, units: 1, title: 'Pilates Grip Socks', variant: 'Black',
      price: 24.99, was: null, thumb: 'assets/e0b7638a605c28811f56592239dcd065.jpg', href: 'Socks.dc.html', qty: c.socks });
    openDrawer();
  }

  /* ---------- Drawer ---------- */
  var css = document.createElement('style');
  css.textContent =
    'div:has(> aside[aria-label="Cart"]:not(#kvb-aside)){display:none !important}' +
    '#kvb{position:fixed;inset:0;z-index:70;display:none;font-family:Inter,system-ui,sans-serif;color:#141414}' +
    '#kvb.on{display:block}' +
    '#kvb .kvb-dim{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;background:rgba(20,20,20,.45);cursor:default}' +
    '#kvb-aside{position:absolute;top:0;right:0;bottom:0;width:100%;max-width:380px;background:#fff;display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.12)}' +
    '#kvb .kvb-top{display:flex;align-items:center;gap:10px;padding:10px 14px 10px 16px;border-bottom:1px solid #EBEBEB;font-size:14px;font-weight:600;letter-spacing:.06em}' +
    '#kvb .kvb-top span{flex:1}' +
    '#kvb button{font-family:inherit;cursor:pointer}' +
    '#kvb .kvb-x{width:44px;height:44px;border:0;background:transparent;display:flex;align-items:center;justify-content:center}' +
    '#kvb .kvb-timer{background:#141414;color:#fff;text-align:center;font-size:12px;padding:9px 12px}' +
    '#kvb .kvb-body{flex:1;overflow-y:auto;padding:14px 16px;display:flex;flex-direction:column;gap:16px}' +
    '#kvb .kvb-line{display:flex;gap:12px;padding-bottom:14px;border-bottom:1px solid #EBEBEB}' +
    '#kvb .kvb-line img{width:56px;height:74px;border-radius:4px;object-fit:cover;flex:none;background:#f2f2f2}' +
    '#kvb .kvb-info{flex:1;display:flex;flex-direction:column;gap:4px;min-width:0}' +
    '#kvb .kvb-t{font-size:14px;font-weight:500;color:#141414}' +
    '#kvb .kvb-v{font-size:12px;color:#5C5C5C}' +
    '#kvb .kvb-p{font-size:13px;font-weight:600}#kvb .kvb-p s{font-size:11px;color:#6B6B6B;font-weight:400;margin-left:6px}' +
    '#kvb .kvb-row{display:flex;align-items:center;justify-content:space-between;margin-top:4px}' +
    '#kvb .kvb-q{display:flex;align-items:center;border:1px solid #D6D6D6;border-radius:999px}' +
    '#kvb .kvb-q button{width:32px;height:32px;border:0;background:transparent;font-size:16px}' +
    '#kvb .kvb-q span{min-width:20px;text-align:center;font-size:13px}' +
    '#kvb .kvb-rm{width:36px;height:36px;border:0;background:transparent;display:flex;align-items:center;justify-content:center}' +
    '#kvb .kvb-empty{text-align:center;padding:24px 0;font-size:14px;color:#5C5C5C}' +
    '#kvb .kvb-ship{display:flex;flex-direction:column;gap:8px;font-size:12px}' +
    '#kvb .kvb-bar{height:6px;border-radius:3px;background:#EBEBEB;overflow:hidden}#kvb .kvb-bar i{display:block;height:100%;background:#141414}' +
    '#kvb .kvb-foot{border-top:1px solid #EBEBEB;padding:14px 16px 16px;display:flex;flex-direction:column;gap:12px}' +
    '#kvb label{display:flex;flex-direction:column;gap:6px;font-size:12px;color:#4A4A4A}' +
    '#kvb label span.kvb-codebox{display:flex;gap:8px}' +
    '#kvb input{flex:1;min-width:0;height:40px;border:1px solid #D6D6D6;border-radius:4px;padding:0 10px;font-family:inherit;font-size:16px}' +
    '#kvb .kvb-apply{height:40px;padding:0 16px;border:0;border-radius:4px;background:#141414;color:#fff;font-size:13px;font-weight:600}' +
    '#kvb .kvb-sub{display:flex;justify-content:space-between;font-size:14px}' +
    '#kvb .kvb-go{width:100%;height:48px;border:0;border-radius:5px;background:#141414;color:#fff;font-size:13px;font-weight:700;letter-spacing:.16em}' +
    '#kvb .kvb-note{font-size:12px;color:#8E2029;text-align:center}' +
    '#kvb .kvb-small{text-align:center;font-size:11px;color:#6B6B6B}';
  document.head.appendChild(css);

  var root = null, timerId = null;
  function drawerOpen() { return root && root.classList.contains('on'); }
  function ensureRoot() {
    if (root) return root;
    root = document.createElement('div'); root.id = 'kvb';
    document.body.appendChild(root);
    root.addEventListener('click', onDrawerClick);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && drawerOpen()) closeDrawer(); });
    return root;
  }
  function openDrawer() { ensureRoot(); renderDrawer(); root.classList.add('on'); clearInterval(timerId); timerId = setInterval(tick, 1000);
    var x = root.querySelector('.kvb-x'); if (x) x.focus(); }
  function closeDrawer() { if (root) root.classList.remove('on'); clearInterval(timerId); }
  function timerText() {
    var until = 0; try { until = +localStorage.getItem(RES_KEY) || 0; } catch (e) {}
    var ms = until - Date.now(); if (ms <= 0) return 'Your cart reservation has expired';
    var t = Math.ceil(ms / 1000); return 'Your cart is reserved for <strong style="font-variant-numeric:tabular-nums">' + String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0') + '</strong> minutes';
  }
  function tick() { var el = root && root.querySelector('.kvb-timer'); if (el) el.innerHTML = timerText(); }
  function renderDrawer() {
    ensureRoot();
    var b = readBag(), sub = subtotal(b), at = shipAt(), left = Math.max(0, at - sub), code = getCode();
    var lines = b.map(function (l, i) {
      return '<div class="kvb-line"><a href="' + esc(l.href) + '"><img src="' + esc(l.thumb) + '" alt=""></a><div class="kvb-info">' +
        '<a class="kvb-t" href="' + esc(l.href) + '">' + esc(l.title) + '</a>' +
        (l.variant ? '<div class="kvb-v">' + esc(l.variant) + '</div>' : '') +
        '<div class="kvb-p">' + money(l.price) + (l.was ? '<s>' + money(l.was) + '</s>' : '') + '</div>' +
        '<div class="kvb-row"><div class="kvb-q"><button data-act="dec" data-i="' + i + '" aria-label="Decrease quantity">−</button><span>' + l.qty + '</span><button data-act="inc" data-i="' + i + '" aria-label="Increase quantity">+</button></div>' +
        '<button class="kvb-rm" data-act="rm" data-i="' + i + '" aria-label="Remove ' + esc(l.title) + '"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6B6B6B" stroke-width="1.8"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"></path></svg></button></div></div></div>';
    }).join('');
    root.innerHTML = '<button class="kvb-dim" data-act="close" aria-label="Close cart overlay"></button>' +
      '<aside id="kvb-aside" aria-label="Cart" role="dialog" aria-modal="true">' +
      '<div class="kvb-top"><span>YOUR BAG (' + count(b) + ')</span><button class="kvb-x" data-act="close" aria-label="Close cart"><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#141414" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"></path></svg></button></div>' +
      (b.length ? '<div class="kvb-timer">' + timerText() + '</div>' : '') +
      '<div class="kvb-body">' + (lines || '<div class="kvb-empty">Your cart is empty.</div>') +
      '<div class="kvb-ship"><div>' + (left > 0 ? 'Add ' + money(left) + ' to unlock free shipping' : 'You unlocked free shipping') + '</div>' +
      '<div class="kvb-bar"><i style="width:' + Math.min(100, sub / at * 100) + '%"></i></div>' +
      '<div style="display:flex;justify-content:space-between;font-size:10px;letter-spacing:.1em;color:#6B6B6B"><span>FREE SHIPPING AT $' + at + '</span><span>FREE SHIPPING</span></div></div></div>' +
      '<div class="kvb-foot"><label>Discount code<span class="kvb-codebox"><input class="kvb-code" type="text" placeholder="Discount code" value="' + esc(code) + '"><button class="kvb-apply" data-act="apply">' + (code ? 'Applied' : 'Apply') + '</button></span>' +
      (code ? '<span style="font-size:11px">' + esc(code) + ' will be applied at checkout.</span>' : '') + '</label>' +
      '<div class="kvb-sub"><span>Subtotal</span><strong>' + money(sub) + '</strong></div>' +
      '<button class="kvb-go" data-act="checkout">CHECKOUT</button><div class="kvb-note" role="status"></div>' +
      '<div class="kvb-small">Shipping and taxes calculated at checkout.</div></div></aside>';
  }
  function onDrawerClick(e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act'), b = readBag(), i = +t.getAttribute('data-i');
    e.preventDefault(); e.stopPropagation();
    if (act === 'close') return closeDrawer();
    if (act === 'inc') { b[i].qty++; return writeBag(b); }
    if (act === 'dec') { b[i].qty = Math.max(1, b[i].qty - 1); return writeBag(b); }
    if (act === 'rm') { b.splice(i, 1); return writeBag(b); }
    if (act === 'apply') { var v = (root.querySelector('.kvb-code').value || '').trim().toUpperCase(); setCode(v); return renderDrawer(); }
    if (act === 'checkout') return checkout(t);
  }
  function checkout(btn) {
    var b = readBag(), note = root.querySelector('.kvb-note');
    if (!b.length) { note.textContent = 'Your bag is empty.'; return; }
    var bad = b.filter(function (l) { return !l.id; });
    if (bad.length) { note.textContent = bad[0].title + ' (' + bad[0].variant + ") isn't available to order yet. Remove it or pick another colour or size."; return; }
    var qty = {};
    b.forEach(function (l) { qty[l.id] = (qty[l.id] || 0) + l.qty * (l.units || 1); });
    var items = Object.keys(qty).map(function (id) { return id + ':' + qty[id]; });
    var code = getCode();
    btn.textContent = 'TAKING YOU TO CHECKOUT…';
    location.href = SHOP + '/cart/' + items.join(',') + (code ? '?discount=' + encodeURIComponent(code) : '');
  }

  /* Header bag counts on every page show the shared bag. */
  function paintBadges() {
    var n = String(count(readBag()));
    document.querySelectorAll('button[aria-label^="Cart"]').forEach(function (btn) {
      if (btn.closest('#kvb')) return;
      var s = btn.querySelector('span'); if (s && s.textContent !== n) s.textContent = n;
      var lab = 'Cart, ' + n + (n === '1' ? ' item' : ' items'); if (btn.getAttribute('aria-label') !== lab) btn.setAttribute('aria-label', lab);
    });
  }
  setInterval(paintBadges, 700);
  window.addEventListener('storage', function (e) { if (e.key === BAG_KEY) { paintBadges(); if (drawerOpen()) renderDrawer(); } });

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b || b.closest('#kvb')) return;
    var t = (b.textContent || '').trim().toUpperCase();
    if (/^ADD TO CART/.test(t)) { setTimeout(captureAdd, 60); return; }
    var al = b.getAttribute('aria-label') || '';
    if (/^Cart\b/.test(al) && !b.closest('aside')) { e.preventDefault(); e.stopPropagation(); openDrawer(); return; }
    if (b.getAttribute('aria-label') === 'Copy discount code') {
      var code2 = (b.textContent || '').replace(/[\[\]\s]/g, '');
      try { navigator.clipboard.writeText(code2); } catch (err) {}
      setCode(code2);
      var s = b.querySelector('span'); if (s) { var old = s.textContent; s.textContent = 'COPIED'; setTimeout(function () { s.textContent = old; }, 1500); }
    }
  }, true);

  /* Fill a saved code back into the discount box when the cart opens. */
  new MutationObserver(function () {
    var code = getCode(); if (!code) return;
    document.querySelectorAll('input[placeholder="Discount code"]').forEach(function (i) { if (!i.dataset.kvFilled) { i.value = code; i.dataset.kvFilled = '1'; } });
  }).observe(document.documentElement, { childList: true, subtree: true });
})();
