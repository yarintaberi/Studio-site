// Header state, menu, parallax and reveal-on-scroll. Transform and opacity only; nothing moves under reduced motion.
(function () {
  var header = document.getElementById('header');
  var hero = document.querySelector('.hero, .ah, .vh');
  var menu = document.getElementById('menu');
  var openBtn = document.getElementById('menuOpen');
  var closeBtn = document.getElementById('menuClose');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var layers = [].slice.call(document.querySelectorAll('[data-parallax]'));
  var lastY = window.scrollY, ticking = false;

  // pages without a full-screen hero start with a solid header
  if (!hero) header.classList.add('solid', 'fixed-solid');

  function frame() {
    ticking = false;
    var y = window.scrollY, vh = window.innerHeight;
    if (hero) header.classList.toggle('solid', y > hero.offsetHeight - header.offsetHeight);
    // header slips away while scrolling down, returns on the way up
    // (only on larger screens: on a phone it stays put, so the strip under the clock always matches it)
    if (innerWidth > 760 && y > vh * 1.2 && y > lastY + 4 && menu.hidden) header.classList.add('away');
    else if (y < lastY - 4 || y <= vh * 1.2 || innerWidth <= 760) header.classList.remove('away');
    lastY = y;
    if (calm) return;
    if (hero) {
      var hp = Math.min(1, Math.max(0, y / hero.offsetHeight));
      hero.style.setProperty('--hp', hp.toFixed(3));
    }
    layers.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (r.top + r.height / 2 - vh / 2) / (vh + r.height);
      el.style.setProperty('--py', (p * -90).toFixed(1) + 'px');
    });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // headings that rise: wrap their text once so it can slide up out of a hairline mask
  document.querySelectorAll('[data-rise]').forEach(function (el) {
    var span = document.createElement('span');
    span.className = 'rise-in';
    while (el.firstChild) span.appendChild(el.firstChild);
    el.appendChild(span);
  });

  // reveal on entry, once; siblings stagger by 70ms
  if (!calm && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('motion');
    var counts = new Map();
    document.querySelectorAll('[data-reveal],[data-rise],[data-focus-in]').forEach(function (el) {
      var n = counts.get(el.parentNode) || 0;
      el.style.setProperty('--d', Math.min(n, 5) * 70 + 'ms');
      counts.set(el.parentNode, n + 1);
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    document.querySelectorAll('[data-reveal],[data-rise],[data-focus-in]').forEach(function (el) { io.observe(el); });
  }

  // drawer: un-hide, then add .open on the next frame so it slides in; reverse on close
  var closeTimer;
  function setMenu(open) {
    clearTimeout(closeTimer);
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(function () { requestAnimationFrame(function () { menu.classList.add('open'); }); });
    } else {
      menu.classList.remove('open');
      closeTimer = setTimeout(function () { menu.hidden = true; }, calm ? 0 : 600);
    }
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeBtn : openBtn).focus();
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  closeBtn.addEventListener('click', function () { setMenu(false); });
  menu.querySelector('[data-close]').addEventListener('click', function () { setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) setMenu(false); });
  menu.querySelectorAll('nav a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });

  // hero slideshow: crossfade every 6s, with a pause button; still under reduced motion
  var slides = [].slice.call(document.querySelectorAll('#heroSlides .slide'));
  var pauseBtn = document.getElementById('heroPause');
  if (slides.length > 1 && !calm) {
    var cur = 0, timer;
    var next = function () {
      slides[cur].classList.remove('on');
      cur = (cur + 1) % slides.length;
      var s = slides[cur];
      s.style.animation = 'none'; s.offsetHeight; s.style.animation = '';
      s.classList.add('on');
    };
    var play = function () { timer = setInterval(next, 6000); };
    play();
    pauseBtn.addEventListener('click', function () {
      var paused = pauseBtn.getAttribute('aria-pressed') === 'true';
      if (paused) play(); else clearInterval(timer);
      pauseBtn.setAttribute('aria-pressed', String(!paused));
      pauseBtn.setAttribute('aria-label', paused ? pauseBtn.dataset.pause : pauseBtn.dataset.play);
      hero.classList.toggle('paused', !paused);
    });
  } else if (pauseBtn) {
    pauseBtn.hidden = true;
  }

  // the form has no backend yet; it only validates
  var form = document.getElementById('bookForm');
  if (form) {
    // arriving from a dress page: name the dress above the form and keep it with the request
    var dress = new URLSearchParams(location.search).get('dress');
    if (dress) {
      var tag = document.createElement('p');
      tag.className = 'form-dress';
      tag.textContent = form.dataset.about + dress;
      form.parentNode.insertBefore(tag, form);
      var hid = document.createElement('input');
      hid.type = 'hidden'; hid.name = 'dress'; hid.value = dress;
      form.appendChild(hid);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = document.getElementById('formNote');
      var name = document.getElementById('f-name').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      note.textContent = (!name || !phone) ? form.dataset.missing : form.dataset.soon;
    });
  }

  // the page's ground colour drifts between the colours its sections ask for, as they pass the middle of the screen
  var stops = [].slice.call(document.querySelectorAll('[data-drift]'));
  if (stops.length > 1 && !calm) {
    var hex = function (c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); };
    var drift = function () {
      var mid = window.scrollY + window.innerHeight / 2, a = stops[0], b = stops[0], t = 0;
      for (var i = 0; i < stops.length; i++) {
        var top = stops[i].offsetTop;
        if (mid >= top) { a = stops[i]; b = stops[i + 1] || stops[i]; t = b === a ? 0 : Math.min(1, (mid - top) / Math.max(1, b.offsetTop - top)); }
      }
      var ca = hex(a.dataset.drift), cb = hex(b.dataset.drift);
      document.body.style.backgroundColor = 'rgb(' + ca.map(function (v, k) { return Math.round(v + (cb[k] - v) * t); }).join(',') + ')';
    };
    window.addEventListener('scroll', drift, { passive: true });
    drift();
  }

  frame();
})();
