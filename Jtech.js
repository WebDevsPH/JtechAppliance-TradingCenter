// Main JS for page behavior (scroll animation, mobile nav toggle, save-data handling).
// This file contains the two original script behaviors combined.
// Included with `defer` in index.html so DOM will be available.

document.addEventListener('DOMContentLoaded', function () {
  // Smooth animated scrolling (original IIFE logic)
  (function() {
    const duration = 1000;

    function ease(t) {
      return t < 0.5 ? 2*t*t : -1 + (4 - 2*t)*t;
    }

    function animatedScrollTo(targetY) {
      const startY = window.scrollY || window.pageYOffset;
      const distance = targetY - startY;
      let startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = ease(progress);
        window.scrollTo(0, Math.round(startY + distance * eased));
        if (elapsed < duration) {
          requestAnimationFrame(step);
        }
      }
      requestAnimationFrame(step);
    }

    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') return;
        const id = href.slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const rectTop = target.getBoundingClientRect().top;
        const targetY = (window.scrollY || window.pageYOffset) + rectTop;
        animatedScrollTo(targetY);
        setTimeout(() => history.pushState(null, '', '#' + id), duration + 30);
      }, { passive: false });
    });

    document.querySelectorAll('[data-scroll-target]').forEach(el => {
      el.addEventListener('click', function(e) {
        const sel = this.getAttribute('data-scroll-target');
        if (!sel || sel.charAt(0) !== '#') return;
        const id = sel.slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const rectTop = target.getBoundingClientRect().top;
        const targetY = (window.scrollY || window.pageYOffset) + rectTop;
        animatedScrollTo(targetY);
        setTimeout(() => history.pushState(null, '', '#' + id), duration + 30);
      }, { passive: false });
    });
  })();

  // Mobile nav helper + save-data handling (original second script)
  try {
    var header = document.querySelector('header');
    if (!header) return;
    var nav = header.querySelector('nav');
    if (!nav) return;

    if (!header.querySelector('.mobile-nav-toggle')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mobile-nav-toggle';
      btn.setAttribute('aria-label', 'Toggle navigation');
      btn.setAttribute('aria-expanded', 'false');
      btn.innerHTML = '&#9776;';

      header.appendChild(btn);

      btn.addEventListener('click', function (e) {
        var opened = nav.classList.toggle('open');
        btn.setAttribute('aria-expanded', opened ? 'true' : 'false');
      });

      nav.querySelectorAll('a[href^="#"]').forEach(function (a) {
        a.addEventListener('click', function () {
          if (nav.classList.contains('open')) {
            nav.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      });

      document.addEventListener('click', function (ev) {
        if (!nav.contains(ev.target) && !btn.contains(ev.target) && nav.classList.contains('open')) {
          nav.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
        }
      }, true);
    }

    if ('connection' in navigator && navigator.connection && navigator.connection.saveData) {
      var v = document.getElementById('bg-video');
      if (v && v.parentNode) v.parentNode.removeChild(v);
    }
  } catch (err) {
    // preserve original warning behavior
    console.warn('Mobile helper script error', err);
  }
});