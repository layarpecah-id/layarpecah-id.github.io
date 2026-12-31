(function () {
  var yearEl = document.getElementById('y');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Category filter on /produk/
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

  if (chips.length && cards.length) {
    chips.forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter') || 'all');
      });
    });
  }

  // Product gallery switcher on /produk/<slug>/
  var mainImg = document.getElementById('gallery-main-img');
  var mainWrap = mainImg ? mainImg.parentElement : null;
  var thumbBtns = Array.prototype.slice.call(document.querySelectorAll('.thumb-btn[data-src]'));
  if (mainImg && thumbBtns.length) {
    thumbBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextSrc = btn.getAttribute('data-src');
        var nextAlt = btn.getAttribute('data-alt');
        var isCard = nextSrc && nextSrc.indexOf('card-') !== -1;
        if (nextSrc) mainImg.setAttribute('src', nextSrc);
        if (nextAlt) mainImg.setAttribute('alt', nextAlt);
        if (mainWrap) mainWrap.classList.toggle('is-card', Boolean(isCard));
        thumbBtns.forEach(function (t) {
          t.setAttribute('aria-pressed', t === btn ? 'true' : 'false');
        });
      });
    });
  }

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
    }, { threshold: 0.05, rootMargin: '0px 0px -12px 0px' });

    reveals.forEach(function (el) {
      observer.observe(el);
    });
    revealVisibleOrAbove();
  }
})();
