/* مِداد — main.js
   Theme toggle, mobile nav, scroll effects, reveal, counters, form validation.
   Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;

  /* ---------- Theme toggle ---------- */
  var themeToggle = doc.getElementById('theme-toggle');

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) { /* storage unavailable (private mode) */ }
    if (themeToggle) {
      themeToggle.setAttribute(
        'aria-label',
        theme === 'dark' ? 'تبديل الوضع النهاري' : 'تبديل الوضع الليلي'
      );
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      setTheme(next);
    });
  }

  /* ---------- Mobile nav ---------- */
  var menuToggle = doc.getElementById('menu-toggle');
  var navLinks = doc.getElementById('nav-links');

  function closeMenu() {
    if (!navLinks || !menuToggle) return;
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'فتح القائمة');
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة');
    });

    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') closeMenu();
    });

    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  /* ---------- Header shadow + back-to-top ---------- */
  var header = doc.getElementById('header');
  var backTop = doc.getElementById('back-top');

  function onScroll() {
    var y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 8);
    if (backTop) backTop.hidden = y < 600;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backTop) {
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Active nav link (scroll spy) ---------- */
  var sections = doc.querySelectorAll('main section[id]');
  var navAnchors = doc.querySelectorAll('.nav-links a');

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          navAnchors.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = doc.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach(function (el) { revealObs.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = doc.querySelectorAll('[data-count]');

  function animateCount(el) {
    var target = parseInt(el.getAttribute('data-count'), 10) || 0;
    var duration = 1200;
    var start = null;

    function step(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3); // ease-out cubic
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window && counters.length) {
    var countObs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach(function (el) { countObs.observe(el); });
  } else {
    counters.forEach(function (el) {
      el.textContent = el.getAttribute('data-count');
    });
  }

  /* ---------- Contact form validation ---------- */
  var form = doc.getElementById('contact-form');

  function showError(fieldId, message) {
    var input = doc.getElementById(fieldId);
    var error = doc.getElementById(fieldId + '-error');
    if (input) {
      var wrap = input.closest('.field');
      if (wrap) wrap.classList.toggle('invalid', Boolean(message));
      input.setAttribute('aria-invalid', message ? 'true' : 'false');
    }
    if (error) error.textContent = message || '';
  }

  function validateEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function validateForm() {
    var ok = true;

    var name = doc.getElementById('name');
    if (!name || name.value.trim().length < 2) {
      showError('name', 'يرجى إدخال اسمك (حرفين على الأقل).');
      ok = false;
    } else {
      showError('name', '');
    }

    var email = doc.getElementById('email');
    if (!email || !validateEmail(email.value.trim())) {
      showError('email', 'يرجى إدخال بريد إلكتروني صحيح.');
      ok = false;
    } else {
      showError('email', '');
    }

    var project = doc.getElementById('project');
    if (!project || !project.value) {
      showError('project', 'يرجى اختيار نوع المشروع.');
      ok = false;
    } else {
      showError('project', '');
    }

    var message = doc.getElementById('message');
    if (!message || message.value.trim().length < 10) {
      showError('message', 'يرجى كتابة رسالة من 10 أحرف على الأقل.');
      ok = false;
    } else {
      showError('message', '');
    }

    return ok;
  }

  if (form) {
    // Clear field error as soon as the user fixes it.
    form.addEventListener('input', function (e) {
      var id = e.target.id;
      if (id) showError(id, '');
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!validateForm()) {
        var firstInvalid = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Static site: there is no backend. Wire this up to Formspree,
      // Netlify Forms, or your own endpoint — see README.md.
      var success = doc.getElementById('form-success');
      if (success) {
        success.hidden = false;
        success.focus && success.focus();
      }
      form.reset();
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = doc.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
