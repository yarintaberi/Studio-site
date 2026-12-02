// Gown page. The reel holds one photo at a time: as the visitor scrolls, the current photo softens and lifts away
// while the next comes into focus, the same blur-to-sharp the text uses. It moves only while they scroll.
// On a mouse a light smoothing softens wheel steps; on touch it follows the finger directly.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t * t * (3 - 2 * t); }

  var reel = document.getElementById('reel');
  var shots = [].slice.call(document.querySelectorAll('.reel-shot'));
  var glow = [].slice.call(document.querySelectorAll('.reel-ambient img'));
  var marks = [].slice.call(document.querySelectorAll('.reel-index li'));
  var n = shots.length;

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
  if (calm || !reel) return;
  reel.classList.add('live');

  var cur = 0, lineCur = 0;
  function target() {
    var r = reel.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight);
    return clamp(-r.top / span) * (n - 1);
  }
  function paint(p) {
    shots.forEach(function (img, i) {
      var d = p - i, u = Math.abs(d);
      // each photo rests in full focus for the middle of its stretch, then hands over
      var v = ease(clamp((0.78 - u) / 0.56));
      img.style.opacity = v.toFixed(3);
      img.style.filter = v >= 1 ? 'none' : 'blur(' + ((1 - v) * 14).toFixed(2) + 'px)';
      img.style.transform = 'translate3d(0,' + (-d * 2.2).toFixed(3) + 'vh,0) scale(' + (1.05 - v * .05).toFixed(4) + ')';
      if (glow[i]) glow[i].style.opacity = (v * .55).toFixed(3);
    });
    var at = Math.round(p);
    marks.forEach(function (m, i) {
      m.classList.toggle('on', i === at);
      m.style.setProperty('--fill', clamp(1 - Math.abs(p - i)).toFixed(3));
    });
  }
  function loop() {
    var t = target(), k = fine ? .18 : 1;
    cur += (t - cur) * k;
    if (Math.abs(t - cur) < .0005) cur = t;
    paint(cur);
    if (spans.length) {
      var r = line.getBoundingClientRect(), vh = innerHeight;
      var lt = clamp((vh - r.top) / ((vh + r.height) * .5));
      lineCur += (lt - lineCur) * k;
      var m = spans.length;
      spans.forEach(function (s, i) {
        var v = clamp((lineCur * (m + 3) - i) / 3);
        s.style.opacity = (.16 + v * .84).toFixed(3);
        s.style.filter = v >= 1 ? 'none' : 'blur(' + ((1 - v) * 4).toFixed(2) + 'px)';
      });
    }
    requestAnimationFrame(loop);
  }
  paint(0);
  requestAnimationFrame(loop);
})();
