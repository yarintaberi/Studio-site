// Gown page. Photos stand one under another; each comes into focus as it rises into view (the same blur-to-sharp
// the words use), drifts a little slower than the page for depth, and the full-width photo settles from a slow zoom.
// Everything reads the scroll position, so it moves only while the visitor scrolls.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t * t * (3 - 2 * t); }
  var pad = function (n) { return String(n).padStart(2, '0'); };

  var gal = document.getElementById('gal');
  var figs = [].slice.call(document.querySelectorAll('.g'));
  var count = document.getElementById('galCount'), now = document.getElementById('galNow');

  // the closing line comes into focus word by word, like everywhere else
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

  var state = figs.map(function () { return calm ? 1 : 0; }), lineCur = calm ? 1 : 0;
  function frame() {
    var vh = innerHeight, k = calm || !fine ? 1 : .2, at = 0;
    figs.forEach(function (f, i) {
      var r = f.getBoundingClientRect();
      if (r.top < vh * .55) at = i;
      if (calm) return;
      // 0 as the photo's top enters at the bottom of the screen, 1 once it has risen 60% of the way up
      var target = i === 0 ? 1 : clamp((vh - r.top) / (vh * .6));
      state[i] += (target - state[i]) * k;
      var v = ease(state[i]);
      var img = f.querySelector('img');
      f.style.opacity = (.0 + v).toFixed(3);
      img.style.filter = v >= .999 ? 'none' : 'blur(' + ((1 - v) * 12).toFixed(2) + 'px)';
      // depth: the picture drifts inside its frame as the frame crosses the screen
      var mid = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
      var zoom = f.classList.contains('g-bleed') ? 1.22 - v * .1 - clamp(.5 - mid) * .12 : 1.1 - v * .06;
      img.style.transform = 'translate3d(0,' + (mid * -40).toFixed(1) + 'px,0) scale(' + zoom.toFixed(4) + ')';
      f.style.transform = 'translate3d(0,' + ((1 - v) * 40).toFixed(1) + 'px,0)';
    });
    if (count && gal) {
      var gr = gal.getBoundingClientRect();
      count.classList.toggle('on', gr.top < vh * .5 && gr.bottom > vh * .6);
      now.textContent = pad(at + 1);
    }
    if (spans.length) {
      var lr = line.getBoundingClientRect();
      var lt = clamp((vh - lr.top) / ((vh + lr.height) * .5));
      lineCur += (lt - lineCur) * k;
      var m = spans.length;
      spans.forEach(function (s, i) {
        var w = clamp((lineCur * (m + 3) - i) / 3);
        s.style.opacity = (.16 + w * .84).toFixed(3);
        s.style.filter = w >= 1 ? 'none' : 'blur(' + ((1 - w) * 4).toFixed(2) + 'px)';
      });
    }
    if (!calm) requestAnimationFrame(frame);
  }
  if (calm) { addEventListener('scroll', frame, { passive: true }); frame(); }
  else requestAnimationFrame(frame);
})();
