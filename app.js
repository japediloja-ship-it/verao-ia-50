/* Utilidades compartilhadas: Pixel, UTMs, contador, cópia de prompts */
(function () {
  var C = window.CONFIG || {};

  // ---- Meta Pixel ----
  if (C.META_PIXEL_ID) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) };
      if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []; t = b.createElement(e); t.async = !0;
      t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', C.META_PIXEL_ID);
    fbq('track', 'PageView');
  }
  window.track = function (name, data) { if (window.fbq) fbq('track', name, data || {}); };
  window.trackCustom = function (name, data) { if (window.fbq) fbq('trackCustom', name, data || {}); };

  // ---- UTMs: guarda a origem e repassa adiante ----
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'src', 'sck'];
  var qs = new URLSearchParams(location.search);
  KEYS.forEach(function (k) { if (qs.get(k)) { try { sessionStorage.setItem(k, qs.get(k)); } catch (e) {} } });
  window.getUtms = function () {
    var o = {}; KEYS.forEach(function (k) { var v = null; try { v = sessionStorage.getItem(k); } catch (e) {} if (v) o[k] = v; }); return o;
  };
  window.withUtms = function (url) {
    var u = new URL(url, location.href), o = getUtms();
    Object.keys(o).forEach(function (k) { u.searchParams.set(k, o[k]); });
    return u.toString();
  };

  // ---- Links de checkout ----
  document.querySelectorAll('[data-checkout]').forEach(function (a) {
    a.href = withUtms(C.CAKTO_CHECKOUT_URL || '#');
    a.addEventListener('click', function () {
      track('InitiateCheckout', { value: 9.9, currency: 'BRL', content_name: 'Verao IA 50' });
    });
  });

  // ---- Preços e textos vindos do config ----
  document.querySelectorAll('[data-price]').forEach(function (el) { el.textContent = C.PRICE; });
  document.querySelectorAll('[data-anchor]').forEach(function (el) {
    if (C.ANCHOR_PRICE) el.textContent = C.ANCHOR_PRICE; else el.style.display = 'none';
  });
  document.querySelectorAll('[data-support]').forEach(function (el) { el.textContent = C.SUPPORT; });

  // ---- Contador (prazo real, nunca reinicia) ----
  var bar = document.getElementById('urgency');
  if (bar && document.getElementById('cd')) {
    var end = new Date(C.DEADLINE).getTime();
    function tick() {
      var d = end - Date.now();
      if (!C.SHOW_COUNTDOWN || isNaN(end) || d <= 0) { bar.style.display = 'none'; return; }
      var days = Math.floor(d / 864e5), h = Math.floor(d % 864e5 / 36e5), m = Math.floor(d % 36e5 / 6e4), s = Math.floor(d % 6e4 / 1e3);
      var pad = function (n) { return String(n).padStart(2, '0'); };
      document.getElementById('cd').textContent = days + 'd ' + pad(h) + 'h ' + pad(m) + 'm ' + pad(s) + 's';
    }
    tick(); setInterval(tick, 1000);
  }

  // ---- Copiar prompt ----
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-copy]'); if (!btn) return;
    var el = document.getElementById(btn.getAttribute('data-copy')); if (!el) return;
    var txt = el.innerText.trim();
    (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).catch(function () {
      var t = document.createElement('textarea'); t.value = txt; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
    }).then(function () { }).finally(function () {
      var old = btn.textContent; btn.textContent = 'Copiado ✓'; btn.classList.add('done');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('done'); }, 1800);
    });
  });
})();
