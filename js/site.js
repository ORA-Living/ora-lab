/* ORA LAB site: the menu on small screens, the header line on scroll, and reveals where scroll-driven animation is absent. */
(function () {
  'use strict';
  var header = document.querySelector('.top');
  var menuButton = document.querySelector('.menu');
  if (header) {
    addEventListener('scroll', function () { header.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  }
  if (header && menuButton) {
    var setMenu = function (open) { header.classList.toggle('open', open); menuButton.setAttribute('aria-expanded', String(open)); };
    menuButton.addEventListener('click', function () { setMenu(!header.classList.contains('open')); });
    header.querySelectorAll('nav.main a').forEach(function (link) { link.addEventListener('click', function () { setMenu(false); }); });
    addEventListener('keydown', function (event) { if (event.key === 'Escape') { setMenu(false); } });
  }
  // The OIKOS film: a poster with a play button. The player loads only when pressed, and only on a web host,
  // because YouTube refuses a player that sends no referrer. Elsewhere the link opens YouTube.
  var canEmbed = function () { return typeof window.claude === 'undefined' && /^https?:$/.test(location.protocol); };
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a.film[data-video]') : null;
    if (!link || !canEmbed()) { return; }
    event.preventDefault();
    var frame = document.createElement('iframe');
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + link.dataset.video + '?rel=0&modestbranding=1&autoplay=1';
    frame.title = 'OIKOS by ORA, the film';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    var box = document.createElement('div');
    box.className = 'film';
    box.append(frame);
    link.replaceWith(box);
  });
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!calm) {
    document.querySelectorAll('.page-hero').forEach(function (element) { element.classList.add('anim'); });
    if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline: view()')) && 'IntersectionObserver' in window) {
      var reveal = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.remove('pre'); reveal.unobserve(entry.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px' });
      document.querySelectorAll('.rv').forEach(function (element) { element.classList.add('pre'); reveal.observe(element); });
    }
  }
}());
