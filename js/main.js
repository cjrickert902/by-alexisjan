/* by.alexisjan — small site behaviors, no dependencies. */

/* ---------------------------------------------------------------------------
   NEWSLETTER ENDPOINT
   No newsletter provider exists yet (see PLACEHOLDERS.md). Paste the signup
   URL here (ETC's send.php, or the provider's form-post URL) and the "notify
   me" form switches to a real POST with an honest success / failure message.

   While this is empty the form validates as normal but never claims a signup:
   it says plainly that nothing was sent and offers an email to Alexis instead.
   --------------------------------------------------------------------------- */
var NEWSLETTER_ENDPOINT = '';
var CONTACT_EMAIL = 'by.alexisjan@gmail.com';

document.addEventListener('DOMContentLoaded', function () {
  var root = document.documentElement;

  /* ---- Light / dark mode ------------------------------------------------
     The saved choice is applied by the inline script in <head>; this wires
     the switch. With nothing saved the page follows the system setting. */
  var themeBtn = document.querySelector('.theme-toggle');
  if (themeBtn) {
    var currentTheme = function () {
      var set = root.getAttribute('data-theme');
      if (set === 'dark' || set === 'light') return set;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    };
    var label = function () {
      var dark = currentTheme() === 'dark';
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var txt = themeBtn.querySelector('.theme-label');
      if (txt) txt.textContent = dark ? 'light' : 'dark';
    };
    label();
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('aj-theme', next); } catch (e) {}
      label();
    });
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      if (mq.addEventListener) mq.addEventListener('change', label);
      else if (mq.addListener) mq.addListener(label);
    }
  }

  /* ---- Mobile menu ------------------------------------------------------ */
  var navToggle = document.querySelector('.nav-toggle');
  var navMenu = document.getElementById('nav-menu');
  if (navToggle && navMenu) {
    var setMenu = function (open) {
      navMenu.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    navToggle.addEventListener('click', function () {
      setMenu(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    navMenu.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
        setMenu(false);
        navToggle.focus();
      }
    });
  }

  /* ---- Ribbon pause ------------------------------------------------------
     The marquee is CSS-only; this just toggles a class. Under
     prefers-reduced-motion the CSS stops it and hides this button. */
  var ribbon = document.querySelector('[data-ribbon]');
  var ribbonBtn = ribbon && ribbon.querySelector('.ribbon-pause');
  if (ribbonBtn) {
    ribbonBtn.addEventListener('click', function () {
      var paused = ribbon.classList.toggle('is-paused');
      ribbonBtn.textContent = paused ? 'play' : 'pause';
      ribbonBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    });
  }

  /* ---- Row counter: "a row counter for your avery" ----------------------
     Saved per device in localStorage. Buttons are real <button>s, so Tab,
     Enter and Space work; the number is an aria-live <output>. */
  var rowOut = document.getElementById('row-count');
  if (rowOut) {
    var ROW_KEY = 'aj-avery-row';
    var row = 0;
    try { row = Math.max(0, parseInt(localStorage.getItem(ROW_KEY), 10) || 0); } catch (e) {}
    var showRow = function () {
      rowOut.textContent = row;
      try { localStorage.setItem(ROW_KEY, String(row)); } catch (e) {}
    };
    showRow();
    document.querySelectorAll('[data-row]').forEach(function (b) {
      b.addEventListener('click', function () {
        row = Math.max(0, Math.min(999, row + parseInt(b.getAttribute('data-row'), 10)));
        showRow();
      });
    });
    var resetBtn = document.querySelector('[data-row-reset]');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        if (row === 0 || window.confirm('Reset the row counter to 0?')) { row = 0; showRow(); }
      });
    }
  }

  /* ---- Footer year ------------------------------------------------------ */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Copy a discount code --------------------------------------------- */
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener('click', function () {
      var code = btn.getAttribute('data-copy');
      var done = function (ok) {
        btn.textContent = ok ? 'copied!' : 'code: ' + code;
        setTimeout(function () { btn.textContent = original; }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  });

  /* ---- New-release signup ----------------------------------------------- */
  var form = document.getElementById('notify-form');
  if (!form) return;

  var email = document.getElementById('n-email');
  var err = document.getElementById('e-email');
  var statusEl = document.getElementById('notify-status');
  var submitBtn = form.querySelector('[type="submit"]');
  var errMsg = err.textContent;
  err.textContent = '';

  function valid() {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((email.value || '').trim());
  }
  function setError(on) {
    form.querySelector('.field').classList.toggle('has-error', on);
    err.textContent = on ? errMsg : '';
    email.setAttribute('aria-invalid', on ? 'true' : 'false');
  }
  function showStatus(kind, html) {
    statusEl.className = 'form-status is-visible is-' + kind;
    statusEl.innerHTML = html;
  }

  email.addEventListener('input', function () {
    if (form.querySelector('.field').classList.contains('has-error') && valid()) setError(false);
  });

  var mailto = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('add me to the new release list');
  var mailLink = '<a href="' + mailto + '">email Alexis</a>';

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    statusEl.className = 'form-status';
    statusEl.innerHTML = '';

    if (form.querySelector('[name="_gotcha"]').value) return;   // a bot filled the honeypot

    if (!valid()) {
      setError(true);
      email.focus();
      return;
    }
    setError(false);

    if (!NEWSLETTER_ENDPOINT) {
      // Preview mode. Nothing was sent, so say so plainly.
      showStatus('notice',
        '<strong>Preview only:</strong> on the live site this adds you to the new-release list. ' +
        'Nothing was sent from this preview. For now, ' + mailLink +
        ' or follow <a href="https://www.instagram.com/by.alexisjan" rel="noopener">@by.alexisjan</a> for pattern news.');
      return;
    }

    submitBtn.disabled = true;
    var oldLabel = submitBtn.textContent;
    submitBtn.textContent = 'sending…';

    fetch(NEWSLETTER_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        form.reset();
        showStatus('success', '<strong>You\'re on the list.</strong> You\'ll hear about the next pattern when it drops.');
      })
      .catch(function () {
        showStatus('error', '<strong>That didn\'t go through.</strong> Nothing was sent. Please ' + mailLink + ' instead.');
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = oldLabel;
      });
  });
});
