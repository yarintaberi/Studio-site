// Dress page: photos open like a curtain as they arrive (site.js adds .is-in), then drift gently inside their frames,
// and the closing line comes into focus word by word.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var photos = [].slice.call(document.querySelectorAll('.dz-photo'));
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -12% 0px', threshold: .05 });
    photos.forEach(function (p) { io.observe(p); });
  }
  var line = document.querySelector('[data-focus]'), spans = [];
  if (line && !calm) {
    var words = line.textContent.trim().split(/\s+/);
    line.setAttribute('aria-label', words.join(' '));
    line.textContent = '';
    words.forEach(function (w, i) {
      var s = document.createElement('span'); s.className = 'fw'; s.textContent = w; s.setAttribute('aria-hidden', 'true');
      line.appendChild(s); if (i < words.length - 1) line.appendChild(document.createTextNode(' '));
      spans.push(s);
    });
  }
  if (calm) return;
  var ticking = false;
  function frame() {
    ticking = false;
    var vh = innerHeight;
    photos.forEach(function (p) {
      var r = p.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var k = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
      p.style.setProperty('--py', (k * -60).toFixed(1) + 'px');
    });
    if (spans.length) {
      var r = line.getBoundingClientRect(), n = spans.length;
      var prog = Math.max(0, Math.min(1, (vh - r.top) / ((vh + r.height) * .5)));
      spans.forEach(function (s, i) {
        var v = Math.max(0, Math.min(1, (prog * (n + 3) - i) / 3));
        s.style.opacity = (.16 + v * .84).toFixed(3);
        s.style.filter = v >= 1 ? 'none' : 'blur(' + ((1 - v) * 4).toFixed(2) + 'px)';
      });
    }
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener('resize', frame);
  frame();
})();
