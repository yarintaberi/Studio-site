// Living light behind the quiet text blocks: soft window light moving over plaster, drawn by a tiny WebGL shader
// (the OGL / gl-Noise idea, written by hand so the site carries no library). One small canvas per block,
// rendered at reduced size because the light is soft anyway, and only while the block is on screen.
// No WebGL, or reduced motion: the CSS light underneath stays as it was.
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var blocks = [].slice.call(document.querySelectorAll('.mesh'));
  if (!blocks.length) return;

  var vert = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
  var frag = [
    'precision mediump float;uniform vec2 r;uniform float t;uniform float s;',
    // value noise with smooth fbm: cheap and soft, no hard edges
    'float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
    'float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);',
    ' return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}',
    'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}',
    'void main(){',
    ' vec2 uv=gl_FragCoord.xy/r;vec2 q=uv*vec2(r.x/r.y,1.)*1.4;',
    ' float tt=t*.035+s*.35;',
    ' vec2 w=vec2(fbm(q+vec2(tt,-tt*.6)),fbm(q+vec2(-tt*.7,tt)+3.1));',
    ' float l=fbm(q*1.2+w*1.6+vec2(tt*.4,0.));',
    // plaster base, blush and oat pools, a pale window glow drifting across
    ' vec3 plaster=vec3(.953,.925,.890),blush=vec3(.894,.792,.749),oat=vec3(.851,.800,.737),glow=vec3(.988,.969,.945);',
    ' vec3 c=mix(plaster,blush,smoothstep(.35,.85,l)*.55);',
    ' c=mix(c,oat,smoothstep(.45,.9,w.y)*.45);',
    ' float beam=smoothstep(.55,.0,abs(uv.x+uv.y*.35-.25-.35*sin(tt*.8)))*.5;',
    ' c=mix(c,glow,beam*smoothstep(.3,.8,l));',
    ' gl_FragColor=vec4(c,1.);}'
  ].join('\n');

  blocks.forEach(function (el) {
    var cv = document.createElement('canvas');
    cv.className = 'light'; cv.setAttribute('aria-hidden', 'true');
    var gl = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) return;
    function sh(type, src) { var o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; }
    var pr = gl.createProgram();
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, vert)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, 'p');
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't'), uS = gl.getUniformLocation(pr, 's');
    el.insertBefore(cv, el.firstChild);
    el.classList.add('lit');

    var on = false, raf = 0, t0 = performance.now() - Math.random() * 60000;
    function size() {
      var w = Math.max(1, Math.round(el.clientWidth / 4)), h = Math.max(1, Math.round(el.clientHeight / 4));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
    }
    function draw(now) {
      size();
      var rc = el.getBoundingClientRect();
      // scroll nudges the light a little, so the wall seems to catch it as you pass
      var s = (rc.top + rc.height / 2) / innerHeight;
      gl.uniform2f(uR, cv.width, cv.height);
      gl.uniform1f(uT, (now - t0) / 1000);
      gl.uniform1f(uS, s);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = on ? requestAnimationFrame(draw) : 0;
    }
    new IntersectionObserver(function (es) {
      on = es[0].isIntersecting;
      if (on && !raf) raf = requestAnimationFrame(draw);
    }, { rootMargin: '100px' }).observe(el);
  });
})();
