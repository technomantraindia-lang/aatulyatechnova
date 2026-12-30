/**
 * PROCESS SCROLL STACK
 * Builds the slanted, scroll-stacking cards on the 7 service detail pages.
 * Styles are in process-stack.css; each page keeps its own data.
 *
 *   var stack = createProcStack('element-id');
 *   stack.render(items);
 *   stack.goTo(2);        // scroll to the third card
 *
 * item: { name, tag, status, cap, desc, facts: [[label, text], ...], img }
 *   infoHtml   replaces cap, desc and facts; inserted as trusted HTML
 */
(function () {
  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function mediaHtml(p) {
    var fb = 'https://placehold.co/800x500/F4F7FA/041638?text=' + encodeURIComponent(p.name);
    return '<img src="' + esc(p.img) + '" data-fallback="' + esc(fb) + '" onerror="this.onerror=null;this.src=this.dataset.fallback;" alt="' + esc(p.name) + '" />';
  }

  function infoHtml(p) {
    return '<div class="proc-cap">' + esc(p.cap) + '</div>' +
      '<p class="proc-desc">' + esc(p.desc) + '</p>' +
      '<div class="proc-specs">' + p.facts.map(function (f) {
        return '<div><div class="proc-spec-lbl">' + esc(f[0]) + '</div><div class="proc-spec-val">' + esc(f[1]) + '</div></div>';
      }).join('') + '</div>';
  }

  function itemHtml(p, i) {
    return '<li class="proc-item" style="--i:' + i + '">' +
      '<article class="proc-card">' +
        '<div class="proc-body">' +
          '<h3 class="proc-name">' + esc(p.name) + '</h3>' +
          '<div class="proc-meta"><span>' + esc(p.tag) + '</span><span>' + esc(p.status) + '</span></div>' +
          '<div class="proc-info">' + (p.infoHtml || infoHtml(p)) + '</div>' +
        '</div>' +
        '<div class="proc-media">' + mediaHtml(p) + '</div>' +
      '</article>' +
    '</li>';
  }

  window.createProcStack = function (id) {
    var stack = document.getElementById(id);
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    var items = [];
    var tops = [];

    // Applies a peek (null = the stylesheet's own), equalises card heights,
    // and reports whether the whole deck then fits on screen
    function tryPeek(peek) {
      if (peek === null) stack.style.removeProperty('--proc-peek');
      else stack.style.setProperty('--proc-peek', peek + 'px');
      stack.style.setProperty('--proc-h', '0px');
      var tallest = Math.max.apply(null, items.map(function (el) { return el.offsetHeight; }));
      stack.style.setProperty('--proc-h', tallest + 'px');
      tops = items.map(function (el) { return parseFloat(getComputedStyle(el).top); });
      return tops[tops.length - 1] + tallest <= document.documentElement.clientHeight;
    }

    // Best case the covered cards keep their titles readable. If that does not fit
    // they show a thin edge, and if a single card does not fit the deck is not pinned.
    function layout() {
      if (!items.length) return;
      stack.classList.add('is-pinned');
      var fits = tryPeek(null);
      var peek = tops.length > 1 ? tops[1] - tops[0] : 0;
      if (peek > 10) {
        // A title that wraps to two lines needs a taller strip
        var titleStrip = Math.max.apply(null, items.slice(0, -1).map(function (el) {
          var name = el.querySelector('.proc-name');
          return name.offsetTop + name.offsetHeight + 3;
        }));
        if (titleStrip > peek) fits = tryPeek(titleStrip + 6);
        if (!fits) fits = tryPeek(10);
      }
      if (!fits || reduceMotion.matches) stack.classList.remove('is-pinned');
      animate();
    }

    // Covered cards recede slightly; each photo settles from a zoom as its card arrives
    function animate() {
      var pinned = stack.classList.contains('is-pinned');
      var vh = document.documentElement.clientHeight;
      var rects = items.map(function (el) { return el.getBoundingClientRect(); });
      var depth = 0;
      for (var i = items.length - 1; i >= 0; i--) {
        var dist = rects[i].top - tops[i];
        var arrive = Math.min(1, Math.max(0, 1 - dist / Math.max(1, vh - tops[i])));
        items[i].querySelector('.proc-card').style.transform = pinned && depth ? 'scale(' + (1 - depth * 0.015) + ')' : '';
        items[i].querySelector('.proc-media').firstElementChild.style.transform = reduceMotion.matches ? '' : 'scale(' + (1.18 - arrive * 0.18) + ')';
        depth += Math.min(1, Math.max(0, 1 - dist / rects[i].height));
      }
    }

    window.addEventListener('resize', layout);
    window.addEventListener('load', layout);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
    window.addEventListener('scroll', function () { requestAnimationFrame(animate); }, { passive: true });

    return {
      render: function (list) {
        stack.style.setProperty('--n', list.length);
        stack.innerHTML = list.map(itemHtml).join('');
        items = Array.from(stack.children);
        layout();
      },
      // Scrolls to the point where the chosen card is fully in view
      goTo: function (idx) {
        var gap = parseFloat(getComputedStyle(stack).getPropertyValue('--proc-gap'));
        var y = stack.getBoundingClientRect().top + window.pageYOffset;
        for (var i = 0; i < idx; i++) y += items[i].offsetHeight + gap;
        var offset = stack.classList.contains('is-pinned') ? tops[idx] : tops[0];
        window.scrollTo({ top: y - offset, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
      }
    };
  };
})();
