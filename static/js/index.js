window.HELP_IMPROVE_VIDEOJS = false;

document.addEventListener('DOMContentLoaded', function () {
  var paperLink = document.querySelector('.paper-link');
  if (paperLink) {
    paperLink.addEventListener('click', function (event) {
      event.preventDefault();
    });
  }

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav-links a'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));

  if ('IntersectionObserver' in window && navLinks.length && sections.length) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, {
      rootMargin: '-22% 0px -68% 0px',
      threshold: 0
    });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }
});
