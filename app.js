(function () {
  var yearEl = document.getElementById('y');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Category filter with accessible aria-pressed + atomic live status
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-filter]'));
  var cards = Array.prototype.slice.call(document.querySelectorAll('.product-card[data-category]'));
  var statusEl = document.getElementById('filter-status');

  function applyFilter(filter) {
    var visibleCount = 0;
    cards.forEach(function (card) {
      var match = filter === 'all' || card.getAttribute('data-category') === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        card.classList.add('is-visible');
        visibleCount += 1;
      }
    });
    chips.forEach(function (btn) {
      var active = btn.getAttribute('data-filter') === filter;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
    if (statusEl) {
      statusEl.textContent = 'Menampilkan ' + visibleCount + ' aplikasi.';
    }
  }

  chips.forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  // Progressive scroll reveal (strictly respects prefers-reduced-motion)
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    function revealVisibleOrAbove() {
      var vh = window.innerHeight || 900;
      reveals.forEach(function (el) {
        if (el.getBoundingClientRect().top < vh) {
          el.classList.add('is-visible');
        }
      });
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -16px 0px' });

    reveals.forEach(function (el) {
      observer.observe(el);
    });
    revealVisibleOrAbove();
    window.addEventListener('hashchange', function () {
      window.setTimeout(revealVisibleOrAbove, 120);
    });
  }
})();
