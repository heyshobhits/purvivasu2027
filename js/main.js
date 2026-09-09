/* Astha & Shobhit — interactions
   ---------------------------------------------------------------
   1. Theme (day / evening)   2. Header + nav state
   3. Mobile menu             4. Countdown
   5. Fade-in on scroll       6. Gallery lightbox
   7. RSVP form (static — opens a pre-filled email)
   --------------------------------------------------------------- */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  /* ---------- 1. Theme ---------- */
  var root = document.documentElement;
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

  /* ---------- 4. Countdown to the wedding ---------- */
  var target = new Date('2027-01-17T11:00:00+05:30').getTime();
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
    nums.days.textContent = pad(Math.floor(s / 86400));
    nums.hours.textContent = pad(Math.floor(s / 3600) % 24);
    nums.minutes.textContent = pad(Math.floor(s / 60) % 60);
    nums.seconds.textContent = pad(s % 60);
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
          el.style.transitionDelay = Math.min(i * 90, 360) + 'ms';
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

  /* ---------- 6. Gallery lightbox ---------- */
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCaption = document.getElementById('lbCaption');
  var index = 0;
  var lastFocused = null;

  function show(i) {
    index = (i + shots.length) % shots.length;
    var shot = shots[index];
    lbImg.src = shot.dataset.src;
    lbImg.alt = shot.querySelector('img').alt;
    lbCaption.textContent = shot.dataset.caption || '';
  }

  function openLightbox(i) {
    lastFocused = document.activeElement;
    show(i);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
  }

  shots.forEach(function (shot, i) {
    shot.addEventListener('click', function () {
      openLightbox(i);
    });
  });

  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', function () {
    show(index - 1);
  });
  document.getElementById('lbNext').addEventListener('click', function () {
    show(index + 1);
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', function (e) {
    if (!mobileMenu.hidden && e.key === 'Escape') setMenu(false);
    if (lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
  });

  /* ---------- 7. RSVP ----------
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
