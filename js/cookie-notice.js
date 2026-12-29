/* Cookie notice. Nothing that needs a yes may load anywhere else on the site:
   put tracking code inside startAnalytics(), and they only run after "Accept". */
(function () {
  if (window.aeCookies) return;
  var KEY = 'ae-cookie-choice', box = null;

  function startAnalytics() {
    if (window.whop || !/(^|\.)aetherlabsai\.com$/.test(location.hostname)) return; /* once per page, and never while testing on localhost */
    /* Whop tracking */
    !function(w,d,s,u,n,a,b){if(w[n])return;a=w[n]={q:[],t:+new Date,s:[],o:u,track:function(){a.q.push([+new Date].concat([].slice.call(arguments)))},setScope:function(){a.s=[].slice.call(arguments).filter(function(x){return typeof x==="string"});a.q.push([+new Date,"setScope"].concat(a.s))},scope:function(){var c=[].slice.call(arguments);return{track:function(){a.q.push([+new Date].concat([].slice.call(arguments)).concat([{__scope:c}]))}}}};b=d.createElement(s);b.async=1;b.src=u+"/s.js";d.getElementsByTagName(s)[0].parentNode.insertBefore(b,d.getElementsByTagName(s)[0])}(window,document,"script","https://t.whop.tw","whop");
    window.whop.setScope("biz_zKv249Sv71MoxF"); window.whop.track("page");
    /* Mixpanel: page views, clicks on demo buttons and finished bookings. No names, emails or typed text. */
    (function (f, b) { if (!b.__SV) { var e, g, i, h; window.mixpanel = b; b._i = []; b.init = function (e, f, c) { function g(a, d) { var b = d.split("."); 2 == b.length && ((a = a[b[0]]), (d = b[1])); a[d] = function () { a.push([d].concat(Array.prototype.slice.call(arguments, 0))); }; } var a = b; "undefined" !== typeof c ? (a = b[c] = []) : (c = "mixpanel"); a.people = a.people || []; a.toString = function (a) { var d = "mixpanel"; "mixpanel" !== c && (d += "." + c); a || (d += " (stub)"); return d; }; a.people.toString = function () { return a.toString(1) + ".people (stub)"; }; i = "disable time_event track track_pageview track_links track_forms track_with_groups add_group set_group remove_group register register_once alias unregister identify name_tag set_config reset opt_in_tracking opt_out_tracking has_opted_in_tracking has_opted_out_tracking clear_opt_in_out_tracking start_batch_senders people.set people.set_once people.unset people.increment people.append people.union people.track_charge people.clear_charges people.delete_user people.remove".split(" "); for (h = 0; h < i.length; h++) g(a, i[h]); var j = "set set_once union unset remove delete".split(" "); a.get_group = function () { function b(c) { d[c] = function () { call2_args = arguments; call2 = [c].concat(Array.prototype.slice.call(call2_args, 0)); a.push([e, call2]); }; } for ( var d = {}, e = ["get_group"].concat(Array.prototype.slice.call(arguments, 0)), c = 0; c < j.length; c++) b(j[c]); return d; }; b._i.push([e, f, c]); }; b.__SV = 1.2; e = f.createElement("script"); e.type = "text/javascript"; e.async = !0; e.src = "https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js"; g = f.getElementsByTagName("script")[0]; g.parentNode.insertBefore(e, g); } })(document, window.mixpanel || []);
    window.mixpanel.init("b6eb19c0df8ccafc12b213c8a4dda7ee", { track_pageview: true, persistence: "localStorage", autocapture: false, record_sessions_percent: 0 });
  }

  /* sends an event to Mixpanel; does nothing unless the visitor accepted. event names: snake_case, object then past verb */
  window.aeTrack = function (name, props) {
    if (read() !== 'yes' || !window.mixpanel || !window.mixpanel.track) return;
    window.mixpanel.track(name, props || {}, { transport: 'sendBeacon', send_immediately: true });
  };
  /* on window, because the home page's own code stops link clicks before they reach document */
  window.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !/(^|\/)contact\.html$/.test(a.pathname)) return;
    var plan = /Book a demo: (.+) plan$/.exec(a.getAttribute('aria-label') || '');
    var props = {
      button_text: a.textContent.trim(),
      button_location: a.closest('header') ? 'header' : a.closest('footer') ? 'footer' : plan ? 'plan_card' : a.classList.contains('ae-heroDemo') ? 'hero' : 'page'
    };
    if (plan) props.plan_name = plan[1];
    window.aeTrack('demo_button_clicked', props);
  }, true);

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function choose(v) {
    var before = read();
    try { localStorage.setItem(KEY, v); } catch (e) {}
    close();
    if (v === 'yes' && before !== 'yes') startAnalytics();
    if (v === 'no' && before === 'yes') location.reload(); /* stops anything already running */
  }
  function close() { if (box) { box.remove(); box = null; } }
  function open() {
    if (box) return;
    if (!document.getElementById('ae-ck-css')) {
      var s = document.createElement('style'); s.id = 'ae-ck-css';
      s.textContent =
        '.ae-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:60;box-sizing:border-box;padding:18px;border-radius:20px;background:#fafaf9;color:#111;box-shadow:0 0 0 1px #dfdfdc,0 16px 48px #1111111f;font-size:14px;line-height:1.45;animation:ae-ck .5s cubic-bezier(.23,1,.32,1)}' +
        '.ae-ck p{margin:0;color:#111111b3;text-wrap:pretty}.ae-ck a{color:#111;text-decoration:underline;text-underline-offset:3px}' +
        '.ae-ck div{display:flex;gap:8px;margin-top:14px}.ae-ck button{flex:1;min-height:44px;padding:0 18px;border:0;border-radius:90px;background:#111;color:#fafaf9;font:inherit;cursor:pointer;transition:background-color .2s}' +
        '.ae-ck button:hover{background:#0040a8}.ae-ck button:focus-visible,.ae-ck a:focus-visible{outline:2px solid #0040a8;outline-offset:2px}' +
        '@media(min-width:640px){.ae-ck{left:auto;right:24px;bottom:24px;width:360px}}' +
        '@media(prefers-reduced-motion:reduce){.ae-ck{animation:none}}@keyframes ae-ck{from{opacity:0;transform:translateY(16px)}}';
      document.head.appendChild(s);
    }
    box = document.createElement('section');
    box.className = 'ae-ck'; box.setAttribute('aria-label', 'Cookie notice');
    box.innerHTML = '<p>We\u2019d like to use analytics cookies to see how our site is used and make it better. <a href="/privacy-policy.html">Privacy Policy</a></p><div><button type="button">Decline</button><button type="button">Accept</button></div>';
    var b = box.querySelectorAll('button');
    b[0].onclick = function () { choose('no'); };
    b[1].onclick = function () { choose('yes'); };
    document.body.appendChild(box);
  }

  window.aeCookies = { open: open, choice: read };
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-cookie-settings]')) open(); });
  if (read() === 'yes') startAnalytics(); else if (read() !== 'no') open();
})();
