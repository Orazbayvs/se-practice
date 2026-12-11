/*
 * Language switching: KAZ / RUS / ENG.
 * Texts live in /lang/kk.json, /lang/ru.json and /lang/en.json.
 * Every element with data-i18n="key" gets its text from the chosen file (textContent only, never HTML).
 * data-i18n-attr="attr:key;attr2:key2" translates attributes (alt, aria-label, placeholder).
 * The choice is saved in localStorage and restored on the next visit.
 */
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var STORAGE_KEY = 'site-lang';
  var DEFAULT_LANG = 'en';
  var cache = {};

  window.siteI18n = { lang: DEFAULT_LANG, dict: {}, t: t };

  function t(key) {
    var dict = window.siteI18n.dict;
    return Object.prototype.hasOwnProperty.call(dict, key) ? dict[key] : '';
  }

  function savedLang() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      if (SUPPORTED.indexOf(v) !== -1) return v;
    } catch (e) { /* storage may be blocked */ }
    return null;
  }

  function browserLang() {
    var list = navigator.languages || [navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (SUPPORTED.indexOf(code) !== -1) return code;
    }
    return DEFAULT_LANG;
  }

  function load(lang) {
    if (cache[lang]) return Promise.resolve(cache[lang]);
    return fetch('/lang/' + lang + '.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) { cache[lang] = data; return data; });
  }

  function apply(dict) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (typeof dict[key] === 'string') el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var attr = (parts[0] || '').trim();
        var key = (parts[1] || '').trim();
        if (attr && typeof dict[key] === 'string') el.setAttribute(attr, dict[key]);
      });
    });
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = DEFAULT_LANG;
    return load(lang).then(function (dict) {
      window.siteI18n.lang = lang;
      window.siteI18n.dict = dict;
      document.documentElement.lang = lang;
      apply(dict);
      var select = document.getElementById('lang-select');
      if (select) select.value = lang;
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
      document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: lang } }));
    }).catch(function () {
      /* If a translation file cannot be loaded, keep the current texts and put the switch back,
         so the switch never shows a language the page is not in. */
      var select = document.getElementById('lang-select');
      if (select) select.value = window.siteI18n.lang;
    });
  }

  function init() {
    document.querySelectorAll('.js-year').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });

    var select = document.getElementById('lang-select');
    if (select) {
      select.addEventListener('change', function () { setLang(select.value); });
    }
    setLang(savedLang() || browserLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
