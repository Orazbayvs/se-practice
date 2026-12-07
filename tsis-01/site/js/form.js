/*
 * Contact form: checks the fields and, if they are valid, opens the visitor's e-mail program (mailto).
 * Nothing is sent to a server. All messages are set with textContent, never as HTML.
 */
(function () {
  'use strict';

  /* TODO: replace with the separate e-mail created for this site. */
  var CONTACT_EMAIL = 'your-site-email@example.com';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function t(key, fallback) {
    var text = window.siteI18n && window.siteI18n.t(key);
    return text || fallback;
  }

  function setError(input, errorEl, message) {
    errorEl.textContent = message;
    if (message) {
      input.setAttribute('aria-invalid', 'true');
    } else {
      input.removeAttribute('aria-invalid');
    }
  }

  function init() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var name = form.querySelector('#name');
    var email = form.querySelector('#email');
    var message = form.querySelector('#message');
    var status = document.getElementById('form-status');
    var errors = {
      name: document.getElementById('name-error'),
      email: document.getElementById('email-error'),
      message: document.getElementById('message-error')
    };
    var lastErrors = {};

    function validate() {
      var result = {};
      var n = name.value.trim();
      var e = email.value.trim();
      var m = message.value.trim();

      if (n.length < 2) result.name = 'err.name';
      if (!e) result.email = 'err.email.empty';
      else if (!EMAIL_RE.test(e)) result.email = 'err.email.invalid';
      if (m.length < 10) result.message = 'err.message';
      return result;
    }

    var fallbacks = {
      'err.name': 'Please enter your name (at least 2 characters).',
      'err.email.empty': 'Please enter your e-mail.',
      'err.email.invalid': 'Please enter a valid e-mail, for example name@example.com.',
      'err.message': 'Please write a message (at least 10 characters).'
    };

    function show(result) {
      lastErrors = result;
      setError(name, errors.name, result.name ? t(result.name, fallbacks[result.name]) : '');
      setError(email, errors.email, result.email ? t(result.email, fallbacks[result.email]) : '');
      setError(message, errors.message, result.message ? t(result.message, fallbacks[result.message]) : '');
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      status.textContent = '';
      var result = validate();
      show(result);

      var firstBad = ['name', 'email', 'message'].filter(function (k) { return result[k]; })[0];
      if (firstBad) {
        form.querySelector('#' + firstBad).focus();
        return;
      }

      var subject = t('form.mail.subject', 'Message from the website') + ' — ' + name.value.trim();
      var body = message.value.trim() + '\n\n— ' + name.value.trim() + ' <' + email.value.trim() + '>';
      var href = 'mailto:' + CONTACT_EMAIL +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      status.textContent = t('form.opening', 'Opening your e-mail program…');
      window.location.href = href;
    });

    /* Re-translate visible errors when the language changes. */
    document.addEventListener('languagechange', function () {
      if (Object.keys(lastErrors).length) show(lastErrors);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
