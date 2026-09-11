/* Astha & Shobhit — interactions
   ---------------------------------------------------------------
   1. Theme (day / evening)   2. Header + nav state
   3. Mobile menu             4. Countdown
    5. Fade-in on scroll       6. RSVP form (static — opens a pre-filled email)
   --------------------------------------------------------------- */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- 1. Theme ---------- */
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var themeToggle = document.getElementById('themeToggle');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
  var theme = prefersDark.matches ? 'dark' : 'light';

  function applyTheme(next) {
    theme = next;
    root.setAttribute('data-theme', next);
    themeToggle.setAttribute(
      'aria-label',
      next === 'dark' ? 'Switch to daylight theme' : 'Switch to evening theme'
    );
  }
  applyTheme(theme);

  themeToggle.addEventListener('click', function () {
    applyTheme(theme === 'dark' ? 'light' : 'dark');
  });

  prefersDark.addEventListener('change', function (e) {
    applyTheme(e.matches ? 'dark' : 'light');
  });

  /* ---------- 2. Header + active nav ---------- */
  var header = document.getElementById('siteHeader');
  window.addEventListener(
    'scroll',
    function () {
      header.classList.toggle('is-stuck', window.scrollY > 40);
    },
    { passive: true }
  );

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = navLinks
    .map(function (a) {
      return document.querySelector(a.getAttribute('href'));
    })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            a.classList.toggle(
              'is-active',
              a.getAttribute('href') === '#' + entry.target.id
            );
          });
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(function (s) {
      navObserver.observe(s);
    });
  }

  /* ---------- 3. Mobile menu ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    mobileMenu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle.addEventListener('click', function () {
    setMenu(mobileMenu.hidden);
  });
  mobileMenu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });

  /* ---------- 4. Countdown to the engagement ---------- */
  var target = new Date('2026-10-25T10:00:00+05:30').getTime();
  var nums = {};
  document.querySelectorAll('#countdown .num').forEach(function (el) {
    nums[el.dataset.unit] = el;
  });

  function pad(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      Object.keys(nums).forEach(function (k) {
        nums[k].textContent = '00';
      });
      return;
    }
    var s = Math.floor(diff / 1000);
    setUnit('days', Math.floor(s / 86400));
    setUnit('hours', Math.floor(s / 3600) % 24);
    setUnit('minutes', Math.floor(s / 60) % 60);
    setUnit('seconds', s % 60);
  }

  function setUnit(key, value) {
    var el = nums[key];
    if (!el) return;
    var next = pad(value);
    if (el.textContent === next) return;
    el.textContent = next;
    if (reduceMotion.matches) return;
    el.classList.remove('is-ticking');
    void el.offsetWidth;
    el.classList.add('is-ticking');
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- 5. Fade-in on scroll ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          el.style.transitionDelay = Math.min(i * 110, 440) + 'ms';
          el.classList.add('is-visible');
          revealObserver.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealables.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealables.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ---------- 6. Couple name reveal ---------- */
  var coupleNames = document.getElementById('coupleNames');

  function revealCoupleNames() {
    coupleNames.classList.remove('names-revealed');
    void coupleNames.offsetWidth;
    coupleNames.classList.add('names-revealed');
  }

  coupleNames.addEventListener('click', revealCoupleNames);
  coupleNames.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    e.preventDefault();
    revealCoupleNames();
  });

  document.addEventListener('keydown', function (e) {
    if (!mobileMenu.hidden && e.key === 'Escape') setMenu(false);
  });

  /* ---------- 7. Parallax, scroll progress, reactive mandala ---------- */
  var parallaxEls = Array.prototype.slice.call(
    document.querySelectorAll('[data-parallax]')
  );
  var progressBar = document.getElementById('scrollProgress');
  var mandala = document.getElementById('heroMandala');
  var pointerX = 0;
  var pointerY = 0;
  var frame = 0;

  function draw() {
    frame = 0;
    var viewportH = window.innerHeight;

    if (progressBar) {
      var scrollable = document.documentElement.scrollHeight - viewportH;
      var ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      progressBar.style.transform = 'scaleX(' + Math.min(Math.max(ratio, 0), 1) + ')';
    }

    if (reduceMotion.matches) return;

    for (var i = 0; i < parallaxEls.length; i++) {
      var el = parallaxEls[i];
      var rect = el.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > viewportH + 200) continue;
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0;
      var centreOffset = rect.top + rect.height / 2 - viewportH / 2;
      var shift = -centreOffset * speed;
      if (el === mandala) shift += pointerY * 14;
      el.style.setProperty('--py', shift.toFixed(1) + 'px');
    }
  }

  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(draw);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  draw();

  if (mandala && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener(
      'pointermove',
      function (e) {
        pointerX = e.clientX / window.innerWidth - 0.5;
        pointerY = e.clientY / window.innerHeight - 0.5;
        if (reduceMotion.matches) return;
        mandala.style.opacity = String(0.16 + Math.abs(pointerX) * 0.14);
        schedule();
      },
      { passive: true }
    );
  }

  /* ---------- 8. RSVP ----------
     Static site: the form validates, then hands a pre-filled message to the
     guest's mail app. To collect replies automatically instead, point the
     <form> at a Formspree / Google Forms endpoint and remove the mailto call. */
  var RSVP_EMAIL = 'rsvp@asthaandshobhit.com';
  var form = document.getElementById('rsvpForm');
  var success = document.getElementById('formSuccess');

  function setError(field, message) {
    var el = form.querySelector('[data-for="' + field.name + '"]');
    if (el) el.textContent = message || '';
    field.setAttribute('aria-invalid', message ? 'true' : 'false');
  }

  function validate() {
    var ok = true;
    ['guestName', 'email', 'attending'].forEach(function (name) {
      var field = form.elements[name];
      var value = field.value.trim();
      var message = '';
      if (!value) {
        message = 'This one is required.';
      } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        message = 'Please check the email address.';
      }
      if (message) ok = false;
      setError(field, message);
    });
    return ok;
  }

  ['guestName', 'email', 'attending'].forEach(function (name) {
    var field = form.elements[name];
    field.addEventListener('input', function () {
      if (field.getAttribute('aria-invalid') === 'true') validate();
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }

    var data = new FormData(form);
    var events = data.getAll('events');
    var lines = [
      'Name: ' + data.get('guestName'),
      'Email: ' + data.get('email'),
      'Attending: ' + data.get('attending'),
      'Guests: ' + (data.get('guests') || '1'),
      'Events: ' + (events.length ? events.join(', ') : 'To be confirmed'),
      'Meal: ' + data.get('meal'),
      'Song request: ' + (data.get('song') || '—'),
      '',
      'Note:',
      data.get('message') || '—'
    ];

    window.location.href =
      'mailto:' +
      RSVP_EMAIL +
      '?subject=' +
      encodeURIComponent('RSVP — ' + data.get('guestName')) +
      '&body=' +
      encodeURIComponent(lines.join('\n'));

    success.hidden = false;
    success.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

})();
