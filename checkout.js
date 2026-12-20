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

  function note(btn, text) {
    var box = btn.parentNode, n = box.querySelector('.kv-co-note');
    if (!n) { n = document.createElement('div'); n.className = 'kv-co-note'; n.setAttribute('role', 'status');
      n.style.cssText = 'font-size:12px;line-height:1.4;color:#8E2029;text-align:center;margin-top:6px';
      btn.insertAdjacentElement('afterend', n); }
    n.textContent = text;
  }

  function checkout(btn) {
    var c = window.kvCart || {}, items = [], key = pageKey();
    if (c.hasItem && c.qty > 0 && c.line) {
      var byColour = (VARIANTS[key] || {})[c.line.colour] || {};
      var id = byColour[c.line.size] || byColour['*'];
      if (!id) { note(btn, (c.line.colourName || 'This colour') + (byColour['*'] === undefined && c.line.size ? ' in ' + c.line.size : '') + " isn't available to order yet. Pick another colour or size."); return; }
      items.push(id + ':' + c.qty * bundleQty(c.line.bundle));
    }
    if (c.socks > 0) items.push(SOCKS_ADDON + ':' + c.socks);
    if (!items.length) { note(btn, 'Your bag is empty.'); return; }
    var code = getCode();
    btn.textContent = 'TAKING YOU TO CHECKOUT…';
    location.href = SHOP + '/cart/' + items.join(',') + (code ? '?discount=' + encodeURIComponent(code) : '');
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button');
    if (!b) return;
    var t = (b.textContent || '').trim().toUpperCase();
    if (t === 'CHECKOUT') { e.preventDefault(); checkout(b); return; }
    if (t === 'APPLY' || t === 'APPLIED') {
      var inp = b.parentNode && b.parentNode.querySelector('input');
      if (!inp || !/discount/i.test(inp.placeholder || '')) return;
      e.preventDefault();
      var code = (inp.value || '').trim().toUpperCase();
      setCode(code);
      b.textContent = code ? 'APPLIED' : 'APPLY';
      var lab = b.closest('label') || b.parentNode;
      var m = lab.querySelector('.kv-code-msg');
      if (!m) { m = document.createElement('span'); m.className = 'kv-code-msg'; m.style.cssText = 'font-size:11px;color:#4A4A4A'; lab.appendChild(m); }
      m.textContent = code ? code + ' will be applied at checkout.' : '';
      return;
    }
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
