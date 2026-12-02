// Dress page: photo counter and thumbnails, and a full-screen viewer that swipes.
// Scrolling uses scrollIntoView so right-to-left scroll offsets never need special handling.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var behavior = calm ? 'auto' : 'smooth';
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var shots = [].slice.call(document.querySelectorAll('.dp-shot'));
  var thumbs = [].slice.call(document.querySelectorAll('[data-go]'));
  var now = document.getElementById('dpNow');
  var phone = function () { return innerWidth <= 760; };

  function mark(i) {
    if (now) now.textContent = pad(i + 1);
    thumbs.forEach(function (t, k) { t.classList.toggle('on', k === i); });
  }
  if ('IntersectionObserver' in window && shots.length > 1) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) mark(shots.indexOf(e.target)); });
    }, { threshold: .6 });
    shots.forEach(function (s) { io.observe(s); });
  }
  thumbs.forEach(function (t) {
    t.addEventListener('click', function () {
      var s = shots[+t.dataset.go];
      s.scrollIntoView(phone() ? { behavior: behavior, inline: 'center', block: 'nearest' } : { behavior: behavior, block: 'start' });
    });
  });

  var box = document.getElementById('lightbox');
  if (!box || !box.showModal) return;
  var track = document.getElementById('lbTrack');
  var figs = [].slice.call(track.children);
  var lbNow = document.getElementById('lbNow');
  var at = 0;
  function go(i, how) {
    at = Math.max(0, Math.min(figs.length - 1, i));
    figs[at].scrollIntoView({ behavior: how || behavior, inline: 'center', block: 'nearest' });
  }
  if ('IntersectionObserver' in window) {
    var lio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { at = figs.indexOf(e.target); if (lbNow) lbNow.textContent = pad(at + 1); }
      });
    }, { root: track, threshold: .6 });
    figs.forEach(function (f) { lio.observe(f); });
  }
  shots.forEach(function (s, i) {
    s.addEventListener('click', function () {
      box.showModal();
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { go(i, 'auto'); });
    });
  });
  box.addEventListener('close', function () { document.body.style.overflow = ''; });
  document.getElementById('lbClose').addEventListener('click', function () { box.close(); });
  var prev = document.getElementById('lbPrev'), next = document.getElementById('lbNext');
  if (prev) prev.addEventListener('click', function () { go(at - 1); });
  if (next) next.addEventListener('click', function () { go(at + 1); });
  box.addEventListener('keydown', function (e) {
    // right to left: the left arrow moves forward
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(at + 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(at - 1); }
  });
})();
