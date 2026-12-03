// Collection page: filter by type, and a small "view" tag that follows a mouse over the photos.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var cards = [].slice.call(document.querySelectorAll('.col-card'));
  var grid = document.getElementById('colGrid');

  // laid like stones: deal the gowns, in order, each into the column that is shortest so far
  var cols = 0;
  function lay(force) {
    var n = innerWidth <= 760 ? 2 : 3;
    if (n === cols && !force) return;
    cols = n;
    var holders = [];
    for (var i = 0; i < n; i++) { var c = document.createElement('div'); c.className = 'col-col'; holders.push(c); }
    var heights = holders.map(function () { return 0; });
    grid.classList.add('laid');
    grid.textContent = '';
    holders.forEach(function (h) { grid.appendChild(h); });
    cards.forEach(function (card) {
      if (card.hidden) { holders[0].appendChild(card); return; }
      var k = heights.indexOf(Math.min.apply(null, heights));
      holders[k].appendChild(card);
      var ar = (card.style.getPropertyValue('--ar') || '3/4').split('/');
      heights[k] += ar[1] / ar[0] + .25;
    });
  }
  if (grid) { lay(); addEventListener('resize', function () { lay(); }); }

  // gowns that enter the screen together still arrive one at a time, in reading order
  if (!calm && 'IntersectionObserver' in window) {
    var queue = [], busy = false;
    var drain = function () {
      if (!queue.length) { busy = false; return; }
      busy = true;
      queue.shift().classList.add('is-in');
      setTimeout(drain, 260);
    };
    var io = new IntersectionObserver(function (entries) {
      entries.filter(function (e) { return e.isIntersecting; })
        .sort(function (a, b) { return cards.indexOf(a.target) - cards.indexOf(b.target); })
        .forEach(function (e) { queue.push(e.target); io.unobserve(e.target); });
      if (!busy) drain();
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add('is-in'); });
  }

  var buttons = [].slice.call(document.querySelectorAll('[data-filter]'));
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.filter;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var apply = function () {
        cards.forEach(function (c) { c.hidden = key !== 'all' && c.dataset.cat !== key; if (!c.hidden) c.classList.add('is-in'); });
        lay(true);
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
