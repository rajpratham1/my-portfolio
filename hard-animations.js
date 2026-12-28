// Hard animations driver: IntersectionObserver reveals, rAF-throttled
// scroll progress, pointer-only 3D tilt. No layout reads in scroll loop.
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Scroll progress bar
  var bar = document.createElement('div');
  bar.className = 'ha-progress';
  document.body.appendChild(bar);
  var ticking = false;
  function updateBar() {
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(scrollY / max, 1) : 0) + ')';
    ticking = false;
  }
  addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
  }, { passive: true });
  updateBar();

  // Hero entrance stagger
  var hero = document.querySelector('.hero-content, .hero-text, #home .container');
  if (hero && !reduced) hero.classList.add('ha-hero');

  // Reveal on scroll with per-group stagger
  var targets = document.querySelectorAll(
    '.section-title,.project-card,.skill-card,.about-card,.pub-card,.contact-card,.apps-feature-item,.skills-category'
  );
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('ha-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('ha-in');
        io.unobserve(e.target);
        setTimeout(function () { e.target.classList.add('ha-done'); }, 1100);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    var counts = {};
    targets.forEach(function (el) {
      var key = el.className.split(' ')[0];
      counts[key] = (counts[key] || 0) + 1;
      el.style.setProperty('--ha-d', ((counts[key] - 1) % 6) * 70 + 'ms');
      el.classList.add('ha-reveal');
      io.observe(el);
    });
  }

  // 3D tilt + spotlight, desktop pointer only, rAF-throttled per card
  if (!finePointer || reduced) return;
  document.querySelectorAll('.project-card,.skill-card,.about-card,.pub-card').forEach(function (card) {
    card.classList.add('ha-tilt');
    var raf = null;
    card.addEventListener('pointermove', function (ev) {
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var r = card.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width;
        var y = (ev.clientY - r.top) / r.height;
        card.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
        card.style.setProperty('--rx', ((0.5 - y) * 8).toFixed(2) + 'deg');
        card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
        card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      });
    }, { passive: true });
    card.addEventListener('pointerleave', function () {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
})();
