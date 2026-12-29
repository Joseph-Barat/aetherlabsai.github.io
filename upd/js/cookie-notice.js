/* Cookie notice. Nothing that needs a yes may load anywhere else on the site:
   put Google Analytics and Mixpanel inside startAnalytics(), and they only run after "Accept". */
(function () {
  if (window.aeCookies) return;
  var KEY = 'ae-cookie-choice', box = null;

  function startAnalytics() {
    /* add the Google Analytics and Mixpanel code here */
  }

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
    box.innerHTML = '<p>We\u2019d like to use analytics cookies to see how our site is used and make it better. <a href="/upd/privacy-policy.html">Privacy Policy</a></p><div><button type="button">Decline</button><button type="button">Accept</button></div>';
    var b = box.querySelectorAll('button');
    b[0].onclick = function () { choose('no'); };
    b[1].onclick = function () { choose('yes'); };
    document.body.appendChild(box);
  }

  window.aeCookies = { open: open, choice: read };
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-cookie-settings]')) open(); });
  if (read() === 'yes') startAnalytics(); else if (read() !== 'no') open();
})();
