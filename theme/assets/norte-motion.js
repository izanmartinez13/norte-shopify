// NORTE: reveal home sections once as they enter the viewport.
(function () {
  if (!('IntersectionObserver' in window) || window.Shopify && Shopify.designMode) return;
  if (!document.body.classList.contains('template-index')) return;
  var sections = Array.prototype.slice.call(document.querySelectorAll('main .shopify-section')).slice(1);
  var vh = window.innerHeight;
  sections = sections.filter(function (s) { return s.getBoundingClientRect().top > vh; });
  if (!sections.length) return;
  sections.forEach(function (s) { s.classList.add('norte-reveal'); });
  document.documentElement.classList.add('norte-reveal-ready');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -100px 0px' });
  sections.forEach(function (s) { io.observe(s); });
})();
