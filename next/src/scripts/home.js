// Home page motion. Each scroll effect reads its section's progress straight from the scroll position,
// so it moves only while the visitor scrolls and stops the moment they stop. On a mouse a light smoothing
// softens wheel steps; on touch the finger already glides, so nothing trails behind it.
// Transform, opacity, filter and clip-path only. Under reduced motion everything shows in its final state.
(function () {
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var rtl = document.documentElement.dir === 'rtl';
  var $ = function (id) { return document.getElementById(id); };
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  var phone = function () { return innerWidth <= 760; };

  var hero = $('hero'), mark = $('ahMark'), arch = $('ahArch');
  var tFrame = $('tFrame'), tBack = $('tBack'), tSeam = $('tSeam'), turn = $('turn');
  var invite = $('invite'), inviteImg = $('inviteImg'), inviteCopy = $('inviteCopy');
  var craftAct = $('craftAct'), craft = $('craft');
  var crafts = craft ? [].slice.call(craft.children) : [];

  // words come into focus one by one: split once, then each word reads its share of the block's progress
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

  // progress through a pinned section; the last part holds the finished frame still before moving on
  function pinned(el, hold) {
    var r = el.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight);
    return clamp(-r.top / (span * (1 - hold)));
  }
  var travel = 0;
  function measure() {
    travel = craft ? Math.max(0, craft.scrollWidth - craftAct.clientWidth) : 0;
    if (craftAct) craftAct.classList.toggle('pin', travel > 0 && !calm);
    if (calm) travel = 0;
  }

  var cur = { h: 0, t: 0, r: 0, c: 0 };
  if (calm) cur = { h: 1, t: 1, r: 0, c: 1 };

  function targets() {
    var vh = innerHeight, fr = tFrame.getBoundingClientRect(), ir = invite.getBoundingClientRect();
    return {
      h: pinned(hero, .1),
      // the wipe runs while the frame's centre travels from just below the fold to 60% of the screen
      t: clamp((vh * 1.02 - (fr.top + fr.height / 2)) / (vh * .42)),
      r: travel ? pinned(craftAct, .08) : 0,
      c: clamp((vh - ir.top) / ir.height)
    };
  }

  function paint() {
    var ph = phone(), h = ease(cur.h);
    mark.style.transform = ph
      ? 'translate3d(0,' + (-h * 6).toFixed(2) + 'vh,0) scale(' + (1 - h * .1).toFixed(4) + ')'
      : 'translate3d(0,' + (-h * 15).toFixed(2) + 'vh,0) scale(' + (1 - h * .22).toFixed(4) + ')';
    var rise = (ph ? 44 : 46) * (1 - h), sc = (ph ? .84 : .8) + h * (ph ? .16 : .2);
    arch.style.transform = 'translate3d(-50%,' + rise.toFixed(2) + 'vh,0) scale(' + sc.toFixed(4) + ')';
    hero.style.setProperty('--h', h.toFixed(4));

    var t = ease(cur.t);
    tBack.style.clipPath = 'inset(0 0 0 ' + ((1 - t) * 100).toFixed(2) + '%)';
    tSeam.style.transform = 'translate3d(' + ((1 - t) * tFrame.clientWidth).toFixed(1) + 'px,0,0)';
    tSeam.style.opacity = t > 0 && t < 1 ? '1' : '0';
    turn.classList.toggle('is-back', t > .5);

    // right to left the row starts at the right edge and travels right; left to right it travels left
    craft.style.transform = travel ? 'translate3d(' + ((rtl ? 1 : -1) * cur.r * travel).toFixed(1) + 'px,0,0)' : '';
    // each photo is soft at the edges of the screen and comes into focus as it reaches the middle
    if (travel) {
      var vw = innerWidth;
      crafts.forEach(function (li) {
        var r = li.getBoundingClientRect();
        var c = Math.abs(r.left + r.width / 2 - vw / 2) / (vw / 2 + r.width / 2);
        var v = ease(clamp((1 - c) * 1.7));
        li.style.opacity = (.3 + v * .7).toFixed(3);
        var img = li.firstElementChild;
        img.style.filter = v >= .999 ? 'none' : 'blur(' + ((1 - v) * 7).toFixed(2) + 'px)';
        img.style.transform = 'scale(' + (1.1 - v * .1).toFixed(4) + ')';
      });
    }

    var c = cur.c;
    inviteImg.style.transform = 'scale(' + (1.14 - c * .14).toFixed(4) + ')';
    var o = clamp((c - .22) / .38);
    inviteCopy.style.opacity = o.toFixed(3);
    inviteCopy.style.transform = 'translate3d(0,' + ((1 - ease(o)) * 4).toFixed(2) + 'vh,0)';

    focusBlocks.forEach(function (b) {
      var n = b.spans.length;
      b.spans.forEach(function (s, i) {
        var v = clamp((b.cur * (n + 3) - i) / 3);
        s.style.opacity = (.16 + v * .84).toFixed(3);
        s.style.filter = v >= 1 ? 'none' : 'blur(' + ((1 - v) * 4).toFixed(2) + 'px)';
      });
    });
  }

  function loop() {
    var tg = targets(), k = calm || !fine ? 1 : .2;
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
  addEventListener('resize', measure);
  addEventListener('load', measure);
  measure();
  requestAnimationFrame(loop);

  // collection index: on a mouse, the row's photo floats beside the pointer with a slight lean
  var list = $('cindex'), float = $('ciFloat');
  if (list && fine && !calm) {
    var img = float.querySelector('img'), fx = 0, fy = 0, vx = 0, vy = 0, px = 0, py = 0, on = false, raf = 0;
    // a soft spring rather than a fixed lag: the photo carries a little weight, like fabric catching up
    var follow = function () {
      vx = (vx + (px - fx) * .045) * .78; vy = (vy + (py - fy) * .045) * .78;
      fx += vx; fy += vy;
      var lean = Math.max(-7, Math.min(7, vx * .35));
      // sits on the far side of the pointer from the names, centred on it vertically
      var x = rtl ? fx - float.offsetWidth - 32 : fx + 32;
      float.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + (fy - float.offsetHeight / 2).toFixed(1) + 'px,0) rotate(' + lean.toFixed(2) + 'deg)';
      raf = on || Math.abs(px - fx) + Math.abs(vx) > .5 ? requestAnimationFrame(follow) : 0;
    };
    list.addEventListener('pointermove', function (e) {
      px = e.clientX; py = e.clientY;
      if (!raf) raf = requestAnimationFrame(follow);
    });
    list.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('pointerenter', function (e) {
        if (!on) { fx = px = e.clientX; fy = py = e.clientY; vx = vy = 0; }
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

})();
