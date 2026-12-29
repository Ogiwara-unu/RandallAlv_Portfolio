/* ============================================================
   LANGUAGE — English is the text in index.html; the Spanish sits next to it:
     data-es="..."        replaces the element's text
     data-es-label="..."  replaces its aria-label
   Projects carry their Spanish in js/data.js, under `es`.
   First visit follows the browser language; after that, the visitor's choice.
   ============================================================ */
(function () {
  'use strict';
  var btn = document.getElementById('langToggle');
  var desc = document.querySelector('meta[name="description"]');
  var texts = [].slice.call(document.querySelectorAll('[data-es]'));
  var labels = [].slice.call(document.querySelectorAll('[data-es-label]'));
  texts.forEach(function (n) { n.__en = n.textContent; });
  labels.forEach(function (n) { n.__enLabel = n.getAttribute('aria-label'); });
  var descEn = desc.content;

  function apply(lang) {
    var es = lang === 'es';
    window.SK_LANG = lang;
    document.documentElement.lang = lang;
    texts.forEach(function (n) { n.textContent = es ? n.dataset.es : n.__en; });
    labels.forEach(function (n) { n.setAttribute('aria-label', es ? n.dataset.esLabel : n.__enLabel); });
    desc.content = es ? desc.dataset.esContent : descEn;
    /* the button names the language it switches to */
    btn.textContent = es ? 'english' : 'español';
    btn.lang = es ? 'en' : 'es';
    window.dispatchEvent(new Event('sk:lang'));
  }

  var saved = null;
  try { saved = localStorage.getItem('sk_lang'); } catch (e) {}
  apply(saved === 'es' || saved === 'en' ? saved : /^es\b/i.test(navigator.language || '') ? 'es' : 'en');

  btn.addEventListener('click', function () {
    var next = window.SK_LANG === 'es' ? 'en' : 'es';
    try { localStorage.setItem('sk_lang', next); } catch (e) {}
    apply(next);
  });
})();
