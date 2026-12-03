// Gown page. Photos stand one under another, whole and uncropped; each comes into focus as it rises into view
// (the same blur-to-sharp the words use).
// Everything reads the scroll position, so it moves only while the visitor scrolls.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t * t * (3 - 2 * t); }

  var figs = [].slice.call(document.querySelectorAll('.g'));

  // full-screen viewer: opens on the photo you tapped, swipes sideways between photos
  var lb = document.getElementById('lb'), track = document.getElementById('lbTrack');
  if (lb && lb.showModal) {
    var open = function (i) {
      lb.showModal();
      track.scrollLeft = 0;
      var item = track.children[i];
      track.scrollTo({ left: item.offsetLeft - track.offsetLeft, behavior: 'instant' });
      requestAnimationFrame(function () { lb.classList.add('on'); });
    };
    var close = function () { lb.classList.remove('on'); setTimeout(function () { lb.close(); }, calm ? 0 : 450); };
    figs.forEach(function (f, i) {
      var frame = f.querySelector('.g-frame');
      frame.addEventListener('click', function () { open(i); });
      frame.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); } });
    });
    document.getElementById('lbClose').addEventListener('click', close);
    lb.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var dir = (e.key === 'ArrowRight' ? 1 : -1) * (document.documentElement.dir === 'rtl' ? -1 : 1);
      track.scrollBy({ left: dir * track.clientWidth, behavior: calm ? 'instant' : 'smooth' });
    });
  }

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

  var state = figs.map(function (f, i) { return calm || i === 0 ? 1 : 0; }), lineCur = calm ? 1 : 0;
  function frame() {
    var vh = innerHeight, k = calm || !fine ? 1 : .2;
    if (!calm) figs.forEach(function (f, i) {
      var r = f.getBoundingClientRect();
      // 0 as the photo's top enters at the bottom of the screen, 1 once it has risen 60% of the way up
      var target = i === 0 ? 1 : clamp((vh - r.top) / (vh * .6));
      state[i] += (target - state[i]) * k;
      var v = ease(state[i]);
      // the whole photograph comes into focus and settles; nothing is scaled, so nothing is cut off
      f.style.opacity = v.toFixed(3);
      f.querySelector('img').style.filter = v >= .999 ? 'none' : 'blur(' + ((1 - v) * 12).toFixed(2) + 'px)';
      f.style.transform = 'translate3d(0,' + ((1 - v) * 40).toFixed(1) + 'px,0)';
    });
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
