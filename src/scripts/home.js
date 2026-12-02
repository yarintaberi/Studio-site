// Home page motion. Every scroll effect reads one smoothed progress value, so wheel steps glide.
// Transform, opacity, filter and clip-path only. Under reduced motion everything shows in its final state.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (id) { return document.getElementById(id); };
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  var hero = $('hero'), mark = $('ahMark'), arch = $('ahArch');
  var tFrame = $('tFrame'), tBack = $('tBack'), tSeam = $('tSeam'), turn = $('turn');
  var invite = $('invite'), inviteImg = $('inviteImg'), inviteCopy = $('inviteCopy');

  // words come into focus one by one: split once, then each word reads its share of the section's progress
  var focusBlocks = [].slice.call(document.querySelectorAll('[data-focus]')).map(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    el.setAttribute('aria-label', words.join(' '));
    var spans = words.map(function (w, i) {
      var s = document.createElement('span');
      s.className = 'fw'; s.textContent = w; s.setAttribute('aria-hidden', 'true');
      el.appendChild(s);
      if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
      return s;
    });
    return { el: el, spans: spans, cur: calm ? 1 : 0 };
  });

  var cur = { h: 0, t: 0, c: 0 };
  if (calm) cur = { h: 1, t: 1, c: 1 };

  function targets() {
    var vh = innerHeight, r = hero.getBoundingClientRect();
    var fr = tFrame.getBoundingClientRect(), ir = invite.getBoundingClientRect();
    return {
      // the hero is a short pin; the last 15% holds the finished frame still
      h: clamp(-r.top / (Math.max(1, r.height - vh) * .85)),
      // the wipe runs while the frame's centre travels from just below the fold to 60% of the screen
      t: clamp((vh * 1.02 - (fr.top + fr.height / 2)) / (vh * .42)),
      c: clamp((vh - ir.top) / ir.height)
    };
  }

  function paint() {
    var phone = innerWidth <= 760, h = ease(cur.h);
    mark.style.transform = phone
      ? 'translate3d(0,' + (-h * 5).toFixed(2) + 'vh,0)'
      : 'translate3d(0,' + (-h * 15).toFixed(2) + 'vh,0) scale(' + (1 - h * .22).toFixed(4) + ')';
    var rise = (phone ? 40 : 46) * (1 - h), sc = (phone ? .86 : .8) + h * (phone ? .14 : .2);
    arch.style.transform = 'translate3d(-50%,' + rise.toFixed(2) + 'vh,0) scale(' + sc.toFixed(4) + ')';
    hero.style.setProperty('--h', h.toFixed(4));

    var t = ease(cur.t);
    tBack.style.clipPath = 'inset(0 0 0 ' + ((1 - t) * 100).toFixed(2) + '%)';
    tSeam.style.transform = 'translate3d(' + ((1 - t) * tFrame.clientWidth).toFixed(1) + 'px,0,0)';
    tSeam.style.opacity = t > 0 && t < 1 ? '1' : '0';
    turn.classList.toggle('is-back', t > .5);

    var c = cur.c;
    inviteImg.style.transform = 'scale(' + (1.16 - c * .16).toFixed(4) + ')';
    var o = clamp((c - .25) / .35);
    inviteCopy.style.opacity = o.toFixed(3);
    inviteCopy.style.transform = 'translate3d(0,' + ((1 - ease(o)) * 3).toFixed(2) + 'vh,0)';

    focusBlocks.forEach(function (b) {
      var n = b.spans.length;
      b.spans.forEach(function (s, i) {
        var w = b.cur * (n + 3) - i;
        var v = clamp(w / 3);
        s.style.opacity = (.16 + v * .84).toFixed(3);
        s.style.filter = v >= 1 ? 'none' : 'blur(' + ((1 - v) * 4).toFixed(2) + 'px)';
      });
    });
  }

  function loop() {
    var tg = targets(), k = calm ? 1 : .11;
    for (var key in cur) {
      cur[key] += (tg[key] - cur[key]) * k;
      if (Math.abs(tg[key] - cur[key]) < .0005) cur[key] = tg[key];
    }
    var vh = innerHeight;
    focusBlocks.forEach(function (b) {
      var r = b.el.getBoundingClientRect();
      // starts as the block enters, fully sharp by the time its centre reaches the middle of the screen
      var target = calm ? 1 : clamp((vh - r.top) / ((vh + r.height) * .5));
      b.cur += (target - b.cur) * k;
    });
    paint();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  // collection index: on a mouse, the row's photo floats beside the pointer with a slight lean
  var list = $('cindex'), float = $('ciFloat');
  if (list && fine && !calm) {
    var img = float.querySelector('img'), fx = 0, fy = 0, px = 0, py = 0, on = false, raf = 0;
    var follow = function () {
      fx += (px - fx) * .14; fy += (py - fy) * .14;
      var lean = Math.max(-8, Math.min(8, (px - fx) * .08));
      // sits to the left of the pointer, away from the names, centred on it vertically
      float.style.transform = 'translate3d(' + (fx - float.offsetWidth - 32).toFixed(1) + 'px,' + (fy - float.offsetHeight / 2).toFixed(1) + 'px,0) rotate(' + lean.toFixed(2) + 'deg)';
      raf = on || Math.abs(px - fx) > .5 ? requestAnimationFrame(follow) : 0;
    };
    list.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(follow);
    });
    list.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('pointerenter', function (e) {
        if (!on) { fx = px = e.clientX; fy = py = e.clientY; }
        on = true;
        img.src = a.querySelector('.ci-thumb').src;
        float.classList.add('on');
        list.classList.add('hovering');
        a.parentNode.classList.add('hot');
      });
      a.addEventListener('pointerleave', function () { a.parentNode.classList.remove('hot'); });
    });
    list.addEventListener('pointerleave', function () {
      on = false; float.classList.remove('on'); list.classList.remove('hovering');
    });
  }

  // handwork: the pointed or focused sliver opens; on a phone the row simply scrolls sideways
  var craft = $('craft');
  if (craft) {
    var items = [].slice.call(craft.children);
    var open = function (li) { items.forEach(function (x) { x.classList.toggle('open', x === li); }); };
    items.forEach(function (li) {
      li.addEventListener('pointerenter', function () { if (fine) open(li); });
      li.addEventListener('focus', function () { open(li); });
      li.addEventListener('click', function () { open(li); });
    });
  }

  // bespoke journey: the step nearest the middle of the screen sets the photo
  var steps = [].slice.call(document.querySelectorAll('#journey li'));
  var photos = [].slice.call(document.querySelectorAll('.journey-media img'));
  if (steps.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var i = steps.indexOf(e.target);
        steps.forEach(function (s, k) { s.classList.toggle('on', k === i); });
        photos.forEach(function (p, k) { p.classList.toggle('on', k === i); });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach(function (s) { io.observe(s); });
  }
})();
