/* SkyvAI Cookie-Einwilligung: Google Analytics wird erst nach Zustimmung geladen. */
(function () {
  var GA = 'G-3RHFVFS4V2', KEY = 'skyvai-consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadGA() {
    if (window.__skyvaiGA) return;
    window.__skyvaiGA = true;
    window['ga-disable-' + GA] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }

  function deleteGACookies() {
    var parts = location.hostname.split('.');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (n === '_ga' || n === '_gid' || n.indexOf('_ga_') === 0) {
        var gone = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
        document.cookie = gone;
        for (var i = 0; i < parts.length - 1; i++) {
          document.cookie = gone + ';domain=.' + parts.slice(i).join('.');
        }
      }
    });
  }

  function css() {
    if (document.getElementById('skv-cc-css')) return;
    var st = document.createElement('style');
    st.id = 'skv-cc-css';
    st.textContent =
      '#skv-cc{position:fixed;left:50%;bottom:20px;transform:translateX(-50%);width:calc(100% - 32px);max-width:720px;z-index:2147483000;background:#12102a;color:#e8e4f0;border:1px solid rgba(139,92,246,.4);border-radius:16px;padding:20px 22px;box-shadow:0 12px 40px rgba(0,0,0,.55);font-family:"Space Grotesk",system-ui,sans-serif;font-size:14px;line-height:1.6}' +
      '#skv-cc h2{font-size:16px;font-weight:700;margin:0 0 6px;color:#fff}' +
      '#skv-cc p{margin:0 0 14px;color:rgba(232,228,240,.8)}' +
      '#skv-cc a{color:#38bdf8;text-decoration:underline}' +
      '#skv-cc .skv-b{display:flex;gap:10px;flex-wrap:wrap}' +
      '#skv-cc button{flex:1 1 150px;cursor:pointer;font:600 14px "Space Grotesk",system-ui,sans-serif;color:#fff;background:#1c1a38;border:1px solid rgba(139,92,246,.55);border-radius:10px;padding:12px 16px}' +
      '#skv-cc button:hover,#skv-cc button:focus-visible{background:#2a2755;outline:2px solid #38bdf8;outline-offset:2px}' +
      '.skv-cc-link{display:inline-block;margin:10px 0 0;font-size:12px;color:inherit;opacity:.7;text-decoration:underline;cursor:pointer}' +
      '@media(max-width:480px){#skv-cc{bottom:12px;padding:16px}}';
    document.head.appendChild(st);
  }

  function close() { var b = document.getElementById('skv-cc'); if (b) b.remove(); }

  function decide(v) {
    set(v);
    close();
    if (v === 'granted') { loadGA(); }
    else { window['ga-disable-' + GA] = true; deleteGACookies(); }
  }

  function open() {
    if (document.getElementById('skv-cc')) return;
    css();
    var b = document.createElement('div');
    b.id = 'skv-cc';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-label', 'Cookie-Einstellungen');
    b.innerHTML =
      '<h2>Cookies und Analyse</h2>' +
      '<p>Diese Website nutzt Google Analytics, um die Nutzung zu messen und das Angebot zu verbessern. Das passiert nur mit Ihrer Zustimmung. Ohne Zustimmung werden keine Analyse-Cookies gesetzt. Details in der <a href="/datenschutz.html">Datenschutzerklärung</a>.</p>' +
      '<div class="skv-b"><button type="button" id="skv-no">Nur notwendige</button><button type="button" id="skv-yes">Alle akzeptieren</button></div>';
    document.body.appendChild(b);
    document.getElementById('skv-yes').onclick = function () { decide('granted'); };
    document.getElementById('skv-no').onclick = function () { decide('denied'); };
  }

  window.skyvaiConsentOpen = open;

  var c = get();
  if (c === 'granted') loadGA();

  function ready() {
    css();
    if (c !== 'granted' && c !== 'denied') open();
    Array.prototype.forEach.call(document.querySelectorAll('[data-cookie-settings]'), function (el) {
      el.addEventListener('click', function (e) { e.preventDefault(); open(); });
    });
    var f = document.querySelector('footer');
    if (f && !f.querySelector('.skv-cc-link') && !document.querySelector('[data-cookie-settings]')) {
      var a = document.createElement('a');
      a.className = 'skv-cc-link';
      a.href = '#';
      a.textContent = 'Cookie-Einstellungen';
      a.addEventListener('click', function (e) { e.preventDefault(); open(); });
      f.appendChild(a);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
