// Collection page: filter by type, and a small "view" tag that follows a mouse over the photos.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cards = [].slice.call(document.querySelectorAll('.col-card'));

  var buttons = [].slice.call(document.querySelectorAll('[data-filter]'));
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.filter;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var apply = function () {
        cards.forEach(function (c) { c.hidden = key !== 'all' && c.dataset.cat !== key; });
      };
      // the grid reflows with a soft crossfade where the browser supports view transitions
      if (document.startViewTransition && !calm) document.startViewTransition(apply); else apply();
    });
  });

  var tag = document.getElementById('cursorTag');
  if (!tag || !fine || calm) return;
  var x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  function step() {
    x += (tx - x) * .2; y += (ty - y) * .2;
    tag.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-50%)';
    raf = Math.abs(tx - x) + Math.abs(ty - y) > .5 ? requestAnimationFrame(step) : 0;
  }
  cards.forEach(function (c) {
    var ph = c.querySelector('.col-ph');
    ph.addEventListener('pointerenter', function (e) { x = tx = e.clientX; y = ty = e.clientY; step(); tag.classList.add('on'); });
    ph.addEventListener('pointerleave', function () { tag.classList.remove('on'); });
    ph.addEventListener('pointermove', function (e) { tx = e.clientX; ty = e.clientY; if (!raf) raf = requestAnimationFrame(step); });
  });
})();
