/* <mesh-gradient> — WebGL animated mesh gradient / wireframe, mouse-reactive.
   Attributes:
     colors="#000,#8b5cf6,..."   up to 5 stops
     bg="#000000|transparent"
     speed="0.3"                 0 freezes autonomous motion (cursor still responds)
     mode="mesh|wire"
     alpha="1"
     interactive="1|0"           cursor warps + drags the field (default on)
   Falls back to a static CSS gradient when WebGL is unavailable. */
(() => {
  if (customElements.get('mesh-gradient')) return;

  const VERT = `attribute vec2 aP; void main(){ gl_Position = vec4(aP,0.0,1.0); }`;

  const FRAG = `precision highp float;
uniform vec2 uRes; uniform float uT; uniform float uWire; uniform float uN; uniform float uA;
uniform vec2 uMouse; uniform float uAct;
uniform vec3 uBg; uniform vec3 uC0,uC1,uC2,uC3,uC4;

vec3 pick(int i){
  if(i==0) return uC0;
  else if(i==1) return uC1;
  else if(i==2) return uC2;
  else if(i==3) return uC3;
  return uC4;
}
/* domain warp + a lens that pulls the field toward the cursor */
vec2 warp(vec2 p){
  vec2 m = uMouse;
  p += 0.11*vec2(sin(p.y*3.1 + uT*0.90 + m.x*1.9), cos(p.x*2.7 - uT*0.75 + m.y*1.9));
  p += 0.07*vec2(cos(p.y*5.3 - uT*0.62), sin(p.x*4.9 + uT*0.85));
  vec2 d = p - m;
  float f = exp(-dot(d,d)*2.1);
  p -= d * f * (0.26 + 0.20*uAct);
  return p;
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }

void main(){
  vec2 uv = gl_FragCoord.xy/uRes;
  float ar = max(uRes.x/max(uRes.y,1.0), 0.0001);
  vec2 p = vec2((uv.x-0.5)*ar, uv.y-0.5);
  vec2 w = warp(p*1.15);
  float r = length(vec2(p.x/ar, p.y))*1.55;
  vec2 md = p - uMouse;
  float near = exp(-dot(md,md)*2.6);

  if(uWire > 0.5){
    vec2 q = w*4.0;
    vec2 g = abs(fract(q)-0.5);
    float line = 1.0 - smoothstep(0.0, 0.06, min(g.x,g.y));
    float fade = smoothstep(1.05, 0.08, r);
    vec3 c = mix(vec3(1.0), uC2, 0.5 + 0.5*sin(uT*0.4 + q.x*0.35));
    c = mix(c, uC2, near*0.55);
    gl_FragColor = vec4(c, line*fade*(0.42 + 0.30*near)*uA);
    return;
  }

  vec3 acc = vec3(0.0); float tot = 0.0;
  for(int i=0;i<5;i++){
    float fi = float(i);
    float on = step(fi, uN-0.5);
    vec2 c = 0.40*vec2(sin(uT*(0.29+0.06*fi)+fi*2.3)*ar, cos(uT*(0.24+0.05*fi)+fi*1.6));
    c += uMouse*(0.16 + 0.05*fi);          /* whole field drifts with the cursor */
    float d = length(w-c)/(0.62 + 0.09*sin(uT*0.31+fi));
    float wt = exp(-d*d*1.6)*on;
    acc += pick(i)*wt; tot += wt;
  }
  vec3 col = tot > 0.0001 ? acc/tot : uBg;
  col = mix(uBg, col, clamp(tot*1.35, 0.0, 1.0));
  col *= 1.0 - 0.34*r*r;
  col += pick(1) * near * (0.06 + 0.10*uAct);
  col += (hash(gl_FragCoord.xy + fract(uT))-0.5)*0.022;
  gl_FragColor = vec4(col, uA);
}`;

  const hex2rgb = (h) => {
    h = String(h || '').trim().replace('#', '');
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    if (h.length !== 6) return [0, 0, 0];
    const n = parseInt(h, 16);
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  class MeshGradient extends HTMLElement {
    static get observedAttributes() { return ['colors', 'bg', 'speed', 'mode', 'alpha', 'interactive']; }

    connectedCallback() {
      if (this._root) { this._bindPointer(); this._start(); return; }
      this._root = this.attachShadow({ mode: 'open' });
      this._root.innerHTML =
        '<style>:host{display:block;width:100%;height:100%;position:relative}' +
        'canvas{display:block;width:100%;height:100%}</style><canvas></canvas>';
      this.canvas = this._root.querySelector('canvas');
      this._time = 0;
      this._mx = 0; this._my = 0;      // smoothed, shader space
      this._tx = 0; this._ty = 0;      // target
      this._act = 0; this._tact = 0;   // hover activity
      this._init();
      this._observe();
      this._bindPointer();
      this._start();
    }

    disconnectedCallback() {
      this._stop();
      if (this._ro) this._ro.disconnect();
      if (this._io) this._io.disconnect();
      if (this._onMove) {
        window.removeEventListener('pointermove', this._onMove);
        window.removeEventListener('pointerdown', this._onMove);
        window.removeEventListener('touchmove', this._onTouch);
        window.removeEventListener('pointerleave', this._onOut);
        this._onMove = null;
      }
    }

    attributeChangedCallback() { if (this.gl) this._uniforms(); }

    get _colors() {
      const raw = (this.getAttribute('colors') || '#000000,#8b5cf6,#ffffff,#1e1b4b,#4c1d95')
        .split(',').map((s) => s.trim()).filter(Boolean).slice(0, 5);
      return raw.length ? raw : ['#000000'];
    }

    _bindPointer() {
      if (this._onMove || this.getAttribute('interactive') === '0') return;
      this._onMove = (e) => {
        const r = this.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const ar = Math.max(r.width / r.height, 0.0001);
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = 0.5 - (e.clientY - r.top) / r.height;   // GL y-up
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        this._tx = Math.max(-0.75, Math.min(0.75, nx * ar));
        this._ty = Math.max(-0.6, Math.min(0.6, ny));
        this._tact = inside ? 1 : 0;
        this._needsFrame = true;
        this._start();
      };
      this._onTouch = (e) => { const t = e.touches && e.touches[0]; if (t) this._onMove(t); };
      this._onOut = () => { this._tact = 0; this._tx = 0; this._ty = 0; this._needsFrame = true; };
      window.addEventListener('pointermove', this._onMove, { passive: true });
      window.addEventListener('pointerdown', this._onMove, { passive: true });
      window.addEventListener('touchmove', this._onTouch, { passive: true });
      window.addEventListener('pointerleave', this._onOut, { passive: true });
    }

    _init() {
      const gl = this.canvas.getContext('webgl', {
        antialias: false, alpha: true, premultipliedAlpha: false, depth: false, powerPreference: 'low-power'
      });
      if (!gl) { this._fallback(); return; }
      this.gl = gl;
      const mk = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.warn(gl.getShaderInfoLog(s)); return null; }
        return s;
      };
      const vs = mk(gl.VERTEX_SHADER, VERT), fs = mk(gl.FRAGMENT_SHADER, FRAG);
      if (!vs || !fs) { this._fallback(); this.gl = null; return; }
      const prog = gl.createProgram();
      gl.attachShader(prog, vs); gl.attachShader(prog, fs); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { console.warn(gl.getProgramInfoLog(prog)); this._fallback(); this.gl = null; return; }
      gl.useProgram(prog);
      this.prog = prog;
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'aP');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      this.u = {};
      ['uRes', 'uT', 'uWire', 'uN', 'uA', 'uMouse', 'uAct', 'uBg', 'uC0', 'uC1', 'uC2', 'uC3', 'uC4']
        .forEach((n) => { this.u[n] = gl.getUniformLocation(prog, n); });
      this._resize();
      this._uniforms();
    }

    _fallback() {
      const c = this._colors;
      this.style.background = `radial-gradient(120% 90% at 20% 15%, ${c[1] || '#8b5cf6'} 0%, transparent 55%),` +
        `radial-gradient(90% 80% at 85% 80%, ${c[4] || c[3] || '#4c1d95'} 0%, transparent 60%),` +
        `${this.getAttribute('bg') || '#000000'}`;
      if (this.canvas) this.canvas.style.display = 'none';
    }

    _uniforms() {
      const gl = this.gl; if (!gl) return;
      gl.useProgram(this.prog);
      const cols = this._colors;
      for (let i = 0; i < 5; i++) {
        const rgb = hex2rgb(cols[Math.min(i, cols.length - 1)]);
        gl.uniform3f(this.u['uC' + i], rgb[0], rgb[1], rgb[2]);
      }
      gl.uniform1f(this.u.uN, cols.length);
      const bgAttr = this.getAttribute('bg');
      const bg = hex2rgb(bgAttr === 'transparent' ? '#000000' : (bgAttr || '#000000'));
      gl.uniform3f(this.u.uBg, bg[0], bg[1], bg[2]);
      gl.uniform1f(this.u.uWire, this.getAttribute('mode') === 'wire' ? 1 : 0);
      gl.uniform1f(this.u.uA, parseFloat(this.getAttribute('alpha') || '1'));
      this._needsFrame = true;
    }

    _resize() {
      const gl = this.gl; if (!gl) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.35);
      const r = this.getBoundingClientRect();
      const w = Math.max(1, Math.round((r.width || this.offsetWidth || 320) * dpr));
      const h = Math.max(1, Math.round((r.height || this.offsetHeight || 320) * dpr));
      if (this.canvas.width === w && this.canvas.height === h) return;
      this.canvas.width = w; this.canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.useProgram(this.prog);
      gl.uniform2f(this.u.uRes, w, h);
      this._needsFrame = true;
    }

    _observe() {
      if (window.ResizeObserver) { this._ro = new ResizeObserver(() => this._resize()); this._ro.observe(this); }
      else window.addEventListener('resize', () => this._resize());
      if (window.IntersectionObserver) {
        this._io = new IntersectionObserver((es) => {
          this._visible = es.some((e) => e.isIntersecting);
          if (this._visible) this._start(); else this._stop();
        }, { rootMargin: '140px' });
        this._io.observe(this);
      }
      this._visible = true;
    }

    _start() {
      if (!this.gl || this._raf || this._visible === false) return;
      const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let last = performance.now();
      const loop = (now) => {
        const dt = Math.min((now - last) / 1000, 0.05); last = now;
        const speed = parseFloat(this.getAttribute('speed') || '0.3');
        const frozen = still || speed === 0;
        if (!frozen) this._time += dt * speed * 2.2;

        const k = 1 - Math.pow(0.0016, dt);           // ~frame-rate independent easing
        this._mx = lerp(this._mx, this._tx, k);
        this._my = lerp(this._my, this._ty, k);
        this._act = lerp(this._act, this._tact, 1 - Math.pow(0.02, dt));

        const settled = Math.abs(this._mx - this._tx) < 0.0008 &&
                        Math.abs(this._my - this._ty) < 0.0008 &&
                        Math.abs(this._act - this._tact) < 0.004;
        this._draw(this._time);

        if (frozen && settled && !this._needsFrame) { this._raf = null; return; }  // idle: stop burning frames
        this._needsFrame = false;
        this._raf = requestAnimationFrame(loop);
      };
      this._raf = requestAnimationFrame(loop);
    }

    _stop() { if (this._raf) { cancelAnimationFrame(this._raf); this._raf = null; } }

    _draw(t) {
      const gl = this.gl; if (!gl) return;
      this._resize();
      gl.useProgram(this.prog);
      gl.uniform1f(this.u.uT, t);
      gl.uniform2f(this.u.uMouse, this._mx, this._my);
      gl.uniform1f(this.u.uAct, this._act);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
  }

  customElements.define('mesh-gradient', MeshGradient);
})();
