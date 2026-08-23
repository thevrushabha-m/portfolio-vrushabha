/* ===================================================================
   PORTFOLIO — Main JavaScript
   =================================================================== */

(function () {
  'use strict';

  /* --- Theme Toggle --- */
  const THEME_KEY = 'portfolio-theme';

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored) return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  applyTheme(getPreferredTheme());

  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
    if (!localStorage.getItem(THEME_KEY)) {
      applyTheme(e.matches ? 'light' : 'dark');
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    var toggleBtn = document.querySelector('.theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', function () {
        var current = document.documentElement.getAttribute('data-theme') || 'dark';
        applyTheme(current === 'dark' ? 'light' : 'dark');
      });
    }

    /* --- Mobile Navigation --- */
    var burger = document.querySelector('.nav__burger');
    var overlay = document.querySelector('.nav__overlay');

    if (burger && overlay) {
      burger.addEventListener('click', function () {
        burger.classList.toggle('open');
        overlay.classList.toggle('open');
        document.body.style.overflow = overlay.classList.contains('open') ? 'hidden' : '';
      });

      overlay.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          burger.classList.remove('open');
          overlay.classList.remove('open');
          document.body.style.overflow = '';
        });
      });
    }

    /* --- Active Section Highlighting --- */
    var navLinks = document.querySelectorAll('.nav__link[href^="#"]');
    var sections = [];
    navLinks.forEach(function (link) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) sections.push({ el: target, link: link });
    });

    function updateActiveNav() {
      var scrollY = window.scrollY + 120;
      var active = null;
      sections.forEach(function (s) {
        if (s.el.offsetTop <= scrollY) active = s;
      });
      navLinks.forEach(function (l) { l.classList.remove('active'); });
      if (active) active.link.classList.add('active');

      var overlayLinks = overlay ? overlay.querySelectorAll('.nav__link[href^="#"]') : [];
      overlayLinks.forEach(function (l) { l.classList.remove('active'); });
      if (active) {
        var href = active.link.getAttribute('href');
        overlayLinks.forEach(function (l) {
          if (l.getAttribute('href') === href) l.classList.add('active');
        });
      }
    }

    /* --- Scroll Reveal --- */
    var reveals = document.querySelectorAll('.reveal');
    var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function checkReveals() {
      if (prefersReducedMotion) return;
      var windowHeight = window.innerHeight;
      reveals.forEach(function (el) {
        var top = el.getBoundingClientRect().top;
        if (top < windowHeight - 60) {
          el.classList.add('visible');
        }
      });
    }

    if (prefersReducedMotion) {
      reveals.forEach(function (el) { el.classList.add('visible'); });
    }

    /* --- Back to Top --- */
    var backBtn = document.querySelector('.back-to-top');
    function checkBackToTop() {
      if (!backBtn) return;
      if (window.scrollY > 600) {
        backBtn.classList.add('visible');
      } else {
        backBtn.classList.remove('visible');
      }
    }

    /* --- Combined Scroll Handler --- */
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(function () {
          updateActiveNav();
          checkReveals();
          checkBackToTop();
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    updateActiveNav();
    checkReveals();
    checkBackToTop();

    /* --- Project Card Expansion --- */
    document.querySelectorAll('.project-card__toggle').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.project-card');
        if (!card) return;
        var isExpanded = card.classList.contains('expanded');
        card.classList.toggle('expanded');
        btn.setAttribute('aria-expanded', !isExpanded);
        var label = btn.querySelector('.toggle-label');
        if (label) {
          label.textContent = isExpanded ? 'View Case Study' : 'Close Case Study';
        }
      });
    });

    /* --- Back to Top Click --- */
    if (backBtn) {
      backBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    /* --- Keyboard Accessibility: Enter on toggle buttons --- */
    document.querySelectorAll('.project-card__toggle').forEach(function (btn) {
      btn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          btn.click();
        }
      });
    });
  });
})();
