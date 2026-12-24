/* Play Logicers — the wall (chat Wall, 22 Dec 2026; claude/play-wall-22dec.md): the room of games on the home page, and behind the five done.
   On those two pages only: the home page asks for it as it opens, a language's page once four of today's five are played.
   A bent wall of boxes. Each box holds a real game and has a ring of light in the game's own colour. Drawn live with WebGL 2,
   by hand: no library, no outside address, no inline style.
   Two shapes, one code:
     "room"  wide screens: you stand inside a round room; the light is left and right, the middle stays dark for the words
     "drum"  narrow screens: the wall is a drum in front of you; it turns under the finger, the boxes come forward as they pass
   Nothing loops: a frame is drawn only while something moves. No WebGL 2, no harm: the words stand on the dark ground alone. */
(() => {
  "use strict";
  const PITCH = 1.2, T = .17;                       // from box to box; half a box's depth. A box is 1 wide.
  const PIC = 168;                                  // a game's picture on the graphics chip, in pixels
  const RINGS = ["#FF5A36", "#2E6BFF", "#10B981", "#E0A800", "#9B5CFF", "#FF3D9A", "#11B8D4", "#FF8A1F", "#8A94A6", "#E5243B", "#7FB800", "#2C8FB0"];
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
  const smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const out3 = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const inOut = (t) => { t = clamp(t, 0, 1); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  const lin = (h) => [1, 3, 5].map((i) => Math.pow(parseInt(h.slice(i, i + 2), 16) / 255, 2.2));      // the light adds up in linear colour
  const LIGHT = RINGS.map(lin);
  const noise = (i) => { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };

  /* ---------------------------------------------------------------- the shaders ---- */
  const HEAD = `#version 300 es
precision highp float; precision highp int; precision mediump sampler2DArray;
uniform vec3 uEye; uniform vec4 uProj; uniform vec2 uNF;       // where the eye is; the lens in pixels, as clip space wants it
uniform float uFloor, uMirror;                                  // the floor's height; 1 while the reflection is drawn
vec4 lens(vec3 w){ if(uMirror>.5) w.y = 2.*uFloor-w.y; vec3 e = w-uEye; float d = -e.z; return vec4(uProj.x*e.x+uProj.y*d, uProj.z*e.y+uProj.w*d, uNF.x*d+uNF.y, d); }
`;
  const FRAG = `#version 300 es
precision highp float; precision highp int; precision mediump sampler2DArray;
uniform vec3 uEye; uniform float uFloor, uMirror, uRef, uFall;
uniform sampler2D uLights; uniform vec2 uGrid;                  // one point per box: its light, and how far it stands out
out vec4 o;
float rr(vec2 p, float b, float r){ vec2 q = abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float hash(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
vec3 eyeAt(){ return uMirror>.5 ? vec3(uEye.x, 2.*uFloor-uEye.y, uEye.z) : uEye; }
float depth(float y){ return uMirror>.5 ? uRef*exp(-max(y-uFloor,0.)*uFall) : 1.; }
uniform vec3 uLamp, uLampC;                                     // one lamp in the room: a big lit box in front of the wall
vec3 lamp(vec3 w, vec3 n){ vec3 d = uLamp-w; float q = dot(d,d); return uLampC*max(dot(n,d*inversesqrt(q)),0.)/(1.+q*.16); }
void put(vec3 c){ c = c/(1.+.22*c); c = pow(max(c,0.), vec3(1./2.2)); o = vec4(c+(hash(gl_FragCoord.xy)-.5)/255., 1.); }
`;
  const BOX_V = HEAD + `
layout(location=0) in vec3 aP; layout(location=1) in vec3 aN;
layout(location=2) in vec4 iPos; layout(location=3) in vec4 iRot; layout(location=4) in vec4 iCol; layout(location=5) in vec4 iCell;
centroid out vec3 vP; centroid out vec3 vN; centroid out vec3 vL; centroid out vec3 vW; flat out vec4 vRot; flat out vec4 vCol; flat out vec4 vCell;
void main(){
  float cy=cos(iRot.x), sy=sin(iRot.x), cx=cos(iRot.y), sx=sin(iRot.y);
  mat3 R = mat3(cy,0,-sy, 0,1,0, sy,0,cy) * mat3(1,0,0, 0,cx,sx, 0,-sx,cx);
  vP = aP; vL = aN; vN = R*aN; vW = R*(aP*iPos.w)+iPos.xyz; vRot = iRot; vCol = iCol; vCell = iCell;
  gl_Position = lens(vW);
}`;
  const BOX_F = FRAG + `
uniform sampler2DArray uPics; uniform float uSigns;
centroid in vec3 vP; centroid in vec3 vN; centroid in vec3 vL; centroid in vec3 vW; flat in vec4 vRot; flat in vec4 vCol; flat in vec4 vCell;
vec3 studio(vec3 d){                                           // what the satin mirrors: a wide lamp above, a thin strip, a dim room
  float lamp = smoothstep(.20,.95,d.y), strip = exp(-pow((d.y-.36)/.085,2.))*smoothstep(-.3,.5,d.z);
  return vec3(.62,.67,.78)*lamp*.50 + vec3(.85,.92,1.)*strip*.12 + vec3(.010,.0115,.015);
}
void main(){
  vec3 N = normalize(vN), V = normalize(eyeAt()-vW), M = reflect(-V,N);
  vec2 p = vP.xy; float on = vRot.z; vec3 light = vCol.rgb;
  float h = max(vW.y-uFloor,0.), soft = uMirror*(.010+.030*h);
  float aa = max(fwidth(p.x),fwidth(p.y))*.75+soft;
  float front = smoothstep(.98,1.,vL.z)*step(.16,vP.z);
  float fr = .04+.96*pow(1.-clamp(dot(N,V),0.,1.),5.);
  vec3 c = vec3(.0052,.0056,.0072)*(1.+.8*p.y) + studio(M)*(fr*.80+.020*(1.-front)+.006);
  vec3 fall = lamp(vW,N); c += fall*(.055+.10*(1.-front)+.05*p.y*front);
  float ring = abs(rr(p,.410,.150))-.0150;
  float spill = exp(-max(ring,0.)*13.);
  c += light*(spill*.085+.010);
  vec3 next = texture(uLights,(vCell.xy+.5+vL.xy*.92)/uGrid).rgb;      // the sides catch the next box's light
  c += next*(1.-front)*(.10*smoothstep(-.20,.16,vP.z)+.02);
  c *= 1.-.62*smoothstep(.026,.0,ring)*(1.-on);                         // the groove the ring lies in
  float top = max(light.r,max(light.g,light.b));
  vec3 tube = mix(light,vec3(top),.05+.12*vRot.w)*(1.06+.45*vRot.w)+vec3(.0050,.0055,.0070);
  c = mix(c,tube,smoothstep(aa,-aa,ring)*front);
  float pic = rr(p,.288,.070);
  c *= 1.-.45*smoothstep(.030,.0,pic)*front;
  if(vCol.a>=0. && front>0.){
    vec2 uv = p/.576+.5; uv.y = 1.-uv.y;
    float kind = floor(vCell.z*.5), have = clamp(vCell.z-kind*2.,0.,1.); uv = clamp(uv,.004,.996);      // its kind's sign, until its picture is there
    vec4 t = texture(uPics,vec3(uv,vCol.a),soft*60.), s = texture(uPics,vec3(uv,uSigns+kind-1.),soft*60.);
    float w = smoothstep(aa,-aa,pic)*front; vec3 shine = .010+(.66+.24*vRot.w)*on+fall*.16;
    if(kind>.5) c = mix(c,vec3(.86,.89,.94)*shine,s.a*(1.-have)*w);
    c = mix(c,t.rgb*shine+studio(M)*.010,t.a*have*w);
  }
  put(c*vCell.w*depth(vW.y));
}`;
  const GLOW_V = HEAD + `
layout(location=0) in vec2 aQ;
layout(location=2) in vec4 iPos; layout(location=3) in vec4 iRot; layout(location=4) in vec4 iCol; layout(location=5) in vec4 iCell;
out vec2 vP; out float vH; flat out vec3 vShine;
void main(){
  float cy=cos(iRot.x), sy=sin(iRot.x), cx=cos(iRot.y), sx=sin(iRot.y);
  mat3 R = mat3(cy,0,-sy, 0,1,0, sy,0,cy) * mat3(1,0,0, 0,cx,sx, 0,-sx,cx);
  vP = aQ*.94; vec3 w = R*(vec3(vP,.185)*iPos.w)+iPos.xyz; vH = w.y; vShine = pow(iCol.rgb,vec3(1./1.9))*iCell.w*(1.+1.5*iRot.w);
  gl_Position = dot(iCol.rgb,vec3(1.))<.004 ? vec4(2.,2.,2.,1.) : lens(w);
}`;
  const GLOW_F = FRAG + `
in vec2 vP; in float vH; flat in vec3 vShine;
void main(){                                                   // the shine around a lit ring, as a lens sees it
  float d = abs(rr(vP,.412,.150)), e = smoothstep(.94,.56,max(abs(vP.x),abs(vP.y)));
  o = vec4(vShine*((exp(-d*19.)*.120*smoothstep(.0,.045,d)+exp(-d*5.6)*.030)*e*depth(vH)),1.);
}`;
  const BACK_V = HEAD + `
layout(location=0) in vec2 aQ; uniform vec4 uBack; uniform vec3 uTurn;  // radius, from, to, top; turn, step, first row's height
uniform float uSide; out vec2 vG; out vec3 vW;
void main(){
  float a = mix(uBack.y,uBack.z,aQ.x), y = mix(uFloor,uBack.w,aQ.y);
  vW = vec3(uBack.x*sin(a),y,uSide*uBack.x*cos(a)); vG = vec2((a-uTurn.x)/uTurn.y,(y-uTurn.z)/${PITCH.toFixed(2)});
  gl_Position = lens(vW);
}`;
  const BACK_F = FRAG + `
in vec2 vG; in vec3 vW; uniform float uFirst, uSide;
void main(){                                                   // the wall behind: only the boxes light it
  vec2 g = vG+vec2(uFirst,0.), k0 = floor(g); vec3 L = vec3(0.);
  for(int i=0;i<4;i++){
    vec2 k = k0+vec2(i&1,i>>1); if(k.y<0.||k.y>=uGrid.y) continue;
    vec4 t = texelFetch(uLights,ivec2(int(mod(k.x,uGrid.x)),int(k.y)),0);
    float s = max(rr((g-k)*${PITCH.toFixed(2)},.5,.235),0.);
    L += t.rgb*exp(-s*mix(9.,3.,t.a));
  }
  vec3 n = uSide*normalize(vec3(vW.x,0.,vW.z));
  put((vec3(.0030,.0034,.0046)+L*.045+lamp(vW,n)*.030)*depth(vW.y));
}`;
  const FLOOR_V = HEAD + `
layout(location=0) in vec2 aQ; uniform vec4 uBack; uniform float uSide; uniform vec3 uTurn; uniform vec2 uRho; out vec2 vG; out float vD;
void main(){
  float a = mix(uBack.y,uBack.z,aQ.x), r = mix(uRho.x,uRho.y,aQ.y); vD = abs(r-uRho.x); vG = vec2((a-uTurn.x)/uTurn.y,0.);
  vec3 w = vec3(r*sin(a),uFloor,uSide*r*cos(a)); gl_Position = lens(w);
}`;
  const FLOOR_F = FRAG + `
in vec2 vG; in float vD; uniform float uFirst;
void main(){                                                   // the floor: a dim pool of light in front of each lit box
  float x = (vG.x+uFirst+.5)/uGrid.x, w = .8/uGrid.x; vec3 L = vec3(0.);
  for(int i=-2;i<=2;i++) L += texture(uLights,vec2(x+float(i)*w*.7,.5/uGrid.y)).rgb*(i==0?.32:.17);
  vec3 c = pow(L*exp(-vD*1.1)*.016,vec3(1./2.));
  o = vec4(c+(hash(gl_FragCoord.xy)-.5)/255.,1.);
}`;

  /* ---------------------------------------------------------------- the shape of a box ---- */
  function boxMesh() {                               // a rounded square with a soft edge
    const S = 7, B = 4, b = .042, r = .235, out = [], idx = [], line = [], rows = [];
    for (let q = 0; q < 4; q++) for (let s = 0; s <= S; s++) {
      const a = (q + s / S) * Math.PI / 2;
      line.push([(q === 0 || q === 3 ? 1 : -1) * (.5 - r), (q < 2 ? 1 : -1) * (.5 - r), Math.cos(a), Math.sin(a)]);
    }
    const add = (...v) => { out.push(...v); return out.length / 6 - 1; };
    const mid = add(0, 0, T, 0, 0, 1);
    rows.push(line.map((p) => add(p[0] + p[2] * (r - b), p[1] + p[3] * (r - b), T, 0, 0, 1)));
    for (let i = 1; i <= B; i++) {
      const a = i / B * Math.PI / 2, e = r - b + Math.sin(a) * b, z = T - b + Math.cos(a) * b;
      rows.push(line.map((p) => add(p[0] + p[2] * e, p[1] + p[3] * e, z, p[2] * Math.sin(a), p[3] * Math.sin(a), Math.cos(a))));
    }
    rows.push(line.map((p) => add(p[0] + p[2] * r, p[1] + p[3] * r, -T, p[2], p[3], 0)));
    const n = line.length;
    for (let i = 0; i < n; i++) idx.push(mid, rows[0][i], rows[0][(i + 1) % n]);
    for (let k = 0; k + 1 < rows.length; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n; idx.push(rows[k][i], rows[k + 1][i], rows[k + 1][j], rows[k][i], rows[k + 1][j], rows[k][j]);
    }
    return [new Float32Array(out), new Uint16Array(idx)];
  }
  function strip(n) {                                // a band of 2 x n points, for the wall and the floor
    const v = [], i = [];
    for (let k = 0; k <= n; k++) v.push(k / n, 0, k / n, 1);
    for (let k = 0; k < n; k++) i.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 2, k * 2 + 1, k * 2 + 3);
    return [new Float32Array(v), new Uint16Array(i)];
  }

  /* ================================================================ the wall ==== */
  class Wall {
    /* o.games : [{ name, href, c, pic }] ; pic = an address, or an <img>/<canvas> already there
       o.shape : (width, height) => what room() or drum() gives back
       o.signs : a strip of squares, one white sign for each kind; a game's k (1, 2, ...) says which one is its own; k = 0: none
       o.still : true = no movement at all (reduced motion)
       o.onmove : called after every frame, to put a name or a link on the box that stands out */
    constructor(canvas, o) {
      this.el = canvas; this.o = o; this.boxes = []; this.active = null; this.now = 0; this.turn = 0; this.spin = 0; this.go = null;
      this.eye = [0, 0]; this.eyeTo = [0, 0]; this.eyeV = [0, 0]; this.lean = [0, 0]; this.shows = []; this.dark = 0; this.darkTo = 0; this.raf = 0; this.live = true; this.lampOff = 0;
      this.hand = [0, 0, 0]; this.handTo = [0, 0, 0];               // the soft light under a mouse: where, and how strong
      const gl = this.gl = canvas.getContext("webgl2", { antialias: (window.devicePixelRatio || 1) < 1.75, alpha: false, powerPreference: "default" });
      if (!gl) { this.live = false; return; }
      this.make(); this.size();
    }

    make() {
      const gl = this.gl, prog = (v, f) => {
        const p = gl.createProgram();
        for (const [k, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
          const h = gl.createShader(k); gl.shaderSource(h, s); gl.compileShader(h);
          if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error("wall: " + gl.getShaderInfoLog(h));
          gl.attachShader(p, h);
        }
        gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error("wall: " + gl.getProgramInfoLog(p));
        const u = {}; for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(p, i).name; u[n] = gl.getUniformLocation(p, n); }
        return { p, u };
      };
      this.pBox = prog(BOX_V, BOX_F); this.pGlow = prog(GLOW_V, GLOW_F); this.pBack = prog(BACK_V, BACK_F); this.pFloor = prog(FLOOR_V, FLOOR_F);
      this.inst = gl.createBuffer();
      const mesh = ([v, i], size, two) => {
        const a = gl.createVertexArray(); gl.bindVertexArray(a);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, size, gl.FLOAT, false, two ? 24 : 0, 0);
        if (two) { gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, i, gl.STATIC_DRAW);
        return { a, n: i.length };
      };
      const each = (m) => {                          // four points of four numbers per box
        gl.bindVertexArray(m.a); gl.bindBuffer(gl.ARRAY_BUFFER, this.inst);
        for (let k = 0; k < 4; k++) { gl.enableVertexAttribArray(2 + k); gl.vertexAttribPointer(2 + k, 4, gl.FLOAT, false, 64, k * 16); gl.vertexAttribDivisor(2 + k, 1); }
        return m;
      };
      this.mBox = each(mesh(boxMesh(), 3, true));
      this.mGlow = each(mesh([new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), new Uint16Array([0, 1, 2, 2, 1, 3])], 2));
      this.mBand = mesh(strip(96), 2);
      gl.bindVertexArray(null);
      this.lights = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.lights);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      const n = this.o.games.length, m = this.o.signs ? this.o.signs.n : 0, levels = 1 + Math.floor(Math.log2(PIC));
      this.pics = gl.createTexture(); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.pics);
      gl.texStorage3D(gl.TEXTURE_2D_ARRAY, levels, gl.SRGB8_ALPHA8, PIC, PIC, Math.max(1, n + m));
      gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D_ARRAY, k, gl.CLAMP_TO_EDGE);
      this.has = new Float32Array(n); this.asked = new Uint8Array(n); this.queue = []; this.busy = false;    // how much of a game's picture is there yet, 0 to 1
      gl.enable(gl.DEPTH_TEST);
    }

    /* the pictures: a few at a time, each when its box comes into the light, never before */
    async load(slice = 6) {
      if (!this.live) return; this.slice = slice; const c = this.pen = document.createElement("canvas"); c.width = c.height = PIC; const o = this.o.signs;
      if (o && !this.signs) { const m = await this.get(o.src); if (m) { for (let i = 0; i < o.n; i++) this.put(this.o.games.length + i, m, i * m.naturalHeight, m.naturalHeight); this.gl.generateMipmap(this.gl.TEXTURE_2D_ARRAY); this.signs = true; } }
      this.place(); this.need(); this.wake(); if (this.first) await this.first;
    }
    async get(src) { if (typeof src !== "string") return src; const m = new Image(); m.decoding = "async"; m.src = src; try { await m.decode(); return m; } catch { return null; } }
    put(layer, m, from, size) {
      const gl = this.gl, x = this.pen.getContext("2d"); x.clearRect(0, 0, PIC, PIC); if (size) x.drawImage(m, from, 0, size, size, 0, 0, PIC, PIC); else x.drawImage(m, 0, 0, PIC, PIC);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.pics); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, PIC, PIC, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.pen);
    }
    need() {
      const list = this.boxes.filter((b) => b.lit > .02 && !this.asked[b.g]); if (!list.length) return;
      for (const b of list.sort((p, q) => q.lit - p.lit)) if (!this.asked[b.g]) { this.asked[b.g] = 1; if (this.o.games[b.g].pic) this.queue.push(b.g); }
      if (!this.busy) this.first = this.fetch();
    }
    async fetch() {
      const gl = this.gl; this.busy = true;
      while (this.queue.length) {
        const part = await Promise.all(this.queue.splice(0, this.slice).map(async (g) => [g, await this.get(this.o.games[g].pic)]));
        for (const [g, m] of part) if (m) { this.put(g, m); this.has[g] = this.o.still ? 1 : .001; }
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.pics); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); this.wake();
      }
      this.busy = false;
    }

    /* the canvas takes its place's size; the shape is worked out anew */
    size() {
      if (!this.live) return;
      const w = this.el.clientWidth, h = this.el.clientHeight; if (!w || !h) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2.5, Math.sqrt(2.6e6 / (w * h))) * (this.less || 1);
      this.w = w; this.h = h; this.el.width = Math.round(w * dpr); this.el.height = Math.round(h * dpr);
      const s = this.s = this.o.shape(w, h), old = this.boxes, key = s.cols + "x" + s.rows + s.kind;
      if (this.key !== key) {
        this.key = key; this.boxes = []; this.active = null;
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) this.boxes.push({ c, r, i: this.boxes.length, g: s.game(c, r), near: 0, nearV: 0, amp: 0, lit: 0, flash: [0, 0, 0], own: LIGHT[0] });
        for (const b of this.boxes) b.own = LIGHT[this.o.games[b.g].c];
        if (old.length) for (const b of this.boxes) b.amp = 1;
        this.data = new Float32Array(this.boxes.length * 16); this.map = new Float32Array(this.boxes.length * 4);
      }
      this.wake();
    }

    /* ---- where everything is, this moment ---- */
    place() {
      const s = this.s, side = s.kind === "room" ? -1 : 1, whole = s.cols * s.step, ex = this.eye[0] * s.sway, ey = s.eyeY + this.eye[1] * s.sway * .5, ez = s.eyeZ;
      const mid = side < 0 ? s.R + ez : ez - s.R; this.at = [ex, ey, ez];                          // the eye moves, the middle of the wall stays put
      this.cx = s.cx + s.f * ex / mid; this.cy = s.cy - s.f * (ey - s.eyeY) / mid;
      const act = this.active, near = act ? act.near : 0;
      let k = 0;
      for (const b of this.boxes) {
        let a = (b.c - (s.cols - 1) / 2) * s.step + this.turn + this.eye[0] * s.yaw; a = ((a + whole / 2) % whole + whole) % whole - whole / 2;
        const y = s.floor + .62 + b.r * PITCH, sn = Math.sin(a), cs = Math.cos(a);
        let x = s.R * sn, z = side * s.R * cs, yaw = side < 0 ? -a : a, pitch = 0, scale = 1, dim = 1, yy = y;
        b.a = a;
        if (act && b !== act && near > .001) {       // the ones around it step back and make room
          let dc = Math.abs(b.c - act.c); dc = Math.min(dc, s.cols - dc); const d2 = dc * dc + (b.r - act.r) ** 2, q = Math.exp(-d2 * .42) * near;
          const back = side < 0 ? s.R + q * .34 : s.R - q * .34; x = back * sn; z = side * back * cs; dim = 1 - .42 * q - .10 * near;
        }
        if (b.near > .0005) {                        // it comes forward, turns to you and grows
          const n = b.near, dx = ex - x, dy = ey - yy, dz = ez - z, l = Math.hypot(dx, dy, dz), f = s.forth * n / l;
          x += dx * f; yy += dy * f * .6; z += dz * f; scale = 1 + s.grow * n;
          yaw += (Math.atan2(dx, dz) - yaw) * .8 * n + this.lean[0] * .20 * n; pitch = -Math.asin(clamp(dy / l, -1, 1)) * .8 * n + this.lean[1] * .20 * n;
        }
        if (b.lift) { const l = b.lift, dx = ex - x, dz = ez - z, d = Math.hypot(dx, dz); x += dx / d * l; z += dz / d * l; }
        b.lit = s.light(a, b.r);
        const on = b.lit * b.amp * (1 - this.dark), own = Math.max(on, b.near * Math.max(b.amp, .001 + this.dark)), f = b.flash, e = own * (1 + .25 * b.near);
        const d = this.data, col = b.own;
        d[k] = x; d[k + 1] = yy; d[k + 2] = z; d[k + 3] = scale;
        d[k + 4] = yaw; d[k + 5] = pitch; d[k + 6] = Math.min(1.15, own + (f[0] + f[1] + f[2]) * .35); d[k + 7] = b.near;
        d[k + 8] = col[0] * e + f[0]; d[k + 9] = col[1] * e + f[1]; d[k + 10] = col[2] * e + f[2]; d[k + 11] = b.g;
        d[k + 12] = b.c; d[k + 13] = b.r; d[k + 14] = (this.signs ? (this.o.games[b.g].k || 0) * 2 : 0) + smooth(0, 1, this.has[b.g]); d[k + 15] = dim * s.fade(a, b.r);
        const m = (b.r * s.cols + b.c) * 4, dd = d[k + 15];
        this.map[m] = d[k + 8] * dd; this.map[m + 1] = d[k + 9] * dd; this.map[m + 2] = d[k + 10] * dd; this.map[m + 3] = b.near;
        b.x = x; b.y = yy; b.z = z; b.yaw = yaw; b.pitch = pitch; b.scale = scale;
        const zd = ez - z; b.u = s.f * scale / zd; b.px = this.cx + s.f * (x - ex) / zd; b.py = this.cy - s.f * (yy - ey) / zd; b.seen = zd > .3;
        k += 16;
      }
    }
    /* a box's front on the screen: { x, y, w, h } in the canvas's own pixels */
    rect(b) {
      const s = this.s, [ex, ey, ez] = this.at, cy = Math.cos(b.yaw), sy = Math.sin(b.yaw), cx = Math.cos(b.pitch), sx = Math.sin(b.pitch);
      let l = 1e9, t = 1e9, r = -1e9, d = -1e9;
      for (const [u, v] of [[-.5, -.5], [.5, -.5], [-.5, .5], [.5, .5]]) {
        const y1 = v * cx - T * sx, z1 = v * sx + T * cx, x = b.x + (u * cy + z1 * sy) * b.scale, y = b.y + y1 * b.scale, z = b.z + (-u * sy + z1 * cy) * b.scale;
        const zd = ez - z, X = this.cx + s.f * (x - ex) / zd, Y = this.cy - s.f * (y - ey) / zd; l = Math.min(l, X); r = Math.max(r, X); t = Math.min(t, Y); d = Math.max(d, Y);
      }
      return { x: l, y: t, w: r - l, h: d - t };
    }
    /* the lit box under (or next to) a point */
    find(x, y, reach = .62) {
      let best = null, bd = 1e9;
      for (const b of this.boxes) {
        if (!b.seen || (b.lit * b.amp < .3 && b !== this.active)) continue;
        const d = Math.max(Math.abs(x - b.px), Math.abs(y - b.py)) / b.u - (b === this.active ? .06 : 0);
        if (d < reach && d < bd) { bd = d; best = b; }
      }
      return best;
    }

    draw() {
      if (!this.live || !this.w || this.gl.isContextLost()) return;
      const gl = this.gl, s = this.s, W = this.w, H = this.h, side = s.kind === "room" ? -1 : 1;
      this.place(); if (this.slice) this.need();
      gl.viewport(0, 0, this.el.width, this.el.height); gl.clearColor(...s.ground, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, this.data, gl.DYNAMIC_DRAW);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.pics);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.lights);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, s.cols, s.rows, 0, gl.RGBA, gl.FLOAT, this.map);
      const N = .2, F = 60, nf = [(F + N) / (F - N), -2 * F * N / (F - N)], proj = [2 * s.f / W, 2 * this.cx / W - 1, 2 * s.f / H, 1 - 2 * this.cy / H];
      const mid = side < 0 ? s.R + this.at[2] : this.at[2] - s.R, turn = this.turn + this.eye[0] * s.yaw, back = [s.R - side * (T + .07), -s.wide, s.wide, s.floor + .02 + s.rows * PITCH];
      const use = (p, mirror) => {
        const u = p.u; gl.useProgram(p.p);
        gl.uniform3fv(u.uEye, this.at); gl.uniform4fv(u.uProj, proj); gl.uniform2fv(u.uNF, nf); gl.uniform1f(u.uFloor, s.floor); gl.uniform1f(u.uMirror, mirror);
        if (u.uRef) gl.uniform1f(u.uRef, s.ref); if (u.uFall) gl.uniform1f(u.uFall, s.fall);
        if (u.uLights) gl.uniform1i(u.uLights, 0); if (u.uPics) { gl.uniform1i(u.uPics, 1); gl.uniform1f(u.uSigns, this.o.games.length); } if (u.uGrid) gl.uniform2f(u.uGrid, s.cols, s.rows);
        if (u.uBack) gl.uniform4fv(u.uBack, back); if (u.uTurn) gl.uniform3f(u.uTurn, turn, s.step, s.floor + .62); if (u.uSide) gl.uniform1f(u.uSide, side);
        if (u.uLamp) { const l = s.lamp || (this.hand[2] > .004 ? { x: this.hand[0], y: this.hand[1], z: .80, c: [.62, .74, 1], p: 1.5 * this.hand[2] } : null), zd = l ? mid * l.z : 1; gl.uniform3f(u.uLamp, l ? this.at[0] + (l.x - this.cx) * zd / s.f : 0, l ? this.at[1] + (this.cy - l.y) * zd / s.f : 0, this.at[2] - zd); gl.uniform3f(u.uLampC, ...(l ? l.c.map((v) => v * l.p * (1 - this.lampOff)) : [0, 0, 0])); }
        if (u.uFirst) gl.uniform1f(u.uFirst, (s.cols - 1) / 2);
        return u;
      };
      const all = (mirror) => {                      // the boxes first, then the wall behind them: what is covered is never painted; the floor mirrors the lowest rows only
        const n = mirror ? s.cols * Math.min(3, s.rows) : this.boxes.length; gl.disable(gl.BLEND); gl.depthMask(true);
        use(this.pBox, mirror); gl.bindVertexArray(this.mBox.a); gl.drawElementsInstanced(gl.TRIANGLES, this.mBox.n, gl.UNSIGNED_SHORT, 0, n);
        use(this.pBack, mirror); gl.bindVertexArray(this.mBand.a); gl.drawElements(gl.TRIANGLES, this.mBand.n, gl.UNSIGNED_SHORT, 0);
        gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false);
        use(this.pGlow, mirror); gl.bindVertexArray(this.mGlow.a); gl.drawElementsInstanced(gl.TRIANGLES, this.mGlow.n, gl.UNSIGNED_SHORT, 0, n);
      };
      if (s.ref > 0) {
        all(1);
        const u = use(this.pFloor, 0); gl.disable(gl.DEPTH_TEST); gl.uniform2f(u.uRho, s.R - side * (T + .07), side < 0 ? .4 : s.R + 6);
        gl.bindVertexArray(this.mBand.a); gl.drawElements(gl.TRIANGLES, this.mBand.n, gl.UNSIGNED_SHORT, 0); gl.enable(gl.DEPTH_TEST);
        gl.depthMask(true); gl.clear(gl.DEPTH_BUFFER_BIT);
      }
      all(0);
      gl.bindVertexArray(null); gl.depthMask(true); gl.disable(gl.BLEND);
      if (this.o.onmove) this.o.onmove(this);
    }

    /* ---------------------------------------------------------------- what moves ---- */
    /* one step in time (ms). Gives back whether anything still moves. */
    tick(ms) {                                       // the clock is the real one, also on a slow device: a long frame is walked in short steps
      let more = false; ms = Math.min(ms, 400); const n = Math.max(1, Math.ceil(ms / 20)); for (let i = 0; i < n; i++) more = this.step(ms / n) || more; return more;
    }
    step(ms) {
      const dt = ms / 1000, still = this.o.still; this.now += ms; let more = false;
      const spring = (x, v, to, k) => { if (still) return [to, 0]; const d = 2 * Math.sqrt(k); v += (k * (to - x) - d * v) * dt; return [x + v * dt, v]; };
      for (const j of [0, 1]) { [this.eye[j], this.eyeV[j]] = spring(this.eye[j], this.eyeV[j], this.eyeTo[j], 46); if (Math.abs(this.eyeTo[j] - this.eye[j]) > .002 || Math.abs(this.eyeV[j]) > .01) more = true; }
      if (this.go) {                                 // a turn to a place
        const g = this.go; g.t += ms; const q = still ? 1 : g.ease(g.t / g.d); this.turn = g.from + (g.to - g.from) * q;
        if (g.t >= g.d || still) { this.turn = g.to; this.go = null; if (g.then) g.then(); } more = true;
      } else if (this.spin && !this.held) {          // the finger let go: it runs out, then comes to rest on a row of boxes
        this.turn += this.spin * dt; this.spin *= Math.exp(-dt * 4.2); more = true;
        if (Math.abs(this.spin) < .35) { this.spin = 0; this.rest(); }
      }
      for (const j of [0, 1, 2]) { const d = this.handTo[j] - this.hand[j]; this.hand[j] += d * (still || (j < 2 && this.hand[2] < .02) ? 1 : 1 - Math.exp(-dt * (j < 2 ? 14 : 7))); if (Math.abs(d) > (j < 2 ? .4 : .004)) more = true; }
      this.dark += (this.darkTo - this.dark) * (still ? 1 : 1 - Math.exp(-dt * 11)); if (Math.abs(this.darkTo - this.dark) > .003) more = true;
      for (let i = this.shows.length - 1; i >= 0; i--) { if (this.shows[i](ms) === false) this.shows.splice(i, 1); else more = true; }
      for (const b of this.boxes) {
        const to = b === this.active ? 1 : 0; if (b.near === to && !b.nearV) continue;
        [b.near, b.nearV] = spring(b.near, b.nearV, to, to ? 190 : 150);
        if (Math.abs(to - b.near) < .001 && Math.abs(b.nearV) < .01) { b.near = to; b.nearV = 0; } else more = true;
      }
      for (let i = 0; i < this.has.length; i++) if (this.has[i] > 0 && this.has[i] < 1) { this.has[i] = Math.min(1, this.has[i] + dt * 4.5); more = true; }
      return more;
    }
    wake() {
      if (!this.live || this.raf || this.stopped) return; let last = 0;
      const step = (t) => {
        const ms = last ? t - last : 16, more = this.tick(ms); if (last) this.pace(ms); last = t; this.draw(); this.raf = more && !this.stopped ? requestAnimationFrame(step) : 0;
      };
      this.raf = requestAnimationFrame(step);
    }

    /* a device that cannot keep up gets fewer pixels, twice at most; the movement stays smooth. Where that did not make it quicker (a phone
       or a browser that saves power draws 30 times a second, whatever is drawn), it gets all of them back, for good */
    pace(ms) {
      if (this.steady) return; this.mean = (this.mean || ms) * .8 + ms * .2;
      this.slow = (this.slow || 0) * .9 + (ms > 22 ? 1 : 0); if (this.slow < 5) return;
      if (this.before && this.mean > this.before * .85) { this.steady = true; this.less = 1; } else if ((this.less || 1) < .6) return; else { this.before = this.mean; this.less = (this.less || 1) * .75; }
      this.slow = this.mean = 0; this.size();
    }
    /* the graphics chip took its memory back (a phone's page in the background, a driver that fell): the place goes dark and takes no hand,
       lost() shows the still picture; when the chip is there again all is made anew, lit, and back() is told */
    guard(lost, back) {
      this.el.addEventListener("webglcontextlost", (e) => { e.preventDefault(); this.live = this.held = false; this.active = this.go = null; lost(); });
      this.el.addEventListener("webglcontextrestored", () => { this.live = true; this.make(); this.signs = false; this.key = ""; this.size(); back(); this.load(this.slice); });
    }

    /* the lights go on: from the outer boxes to the middle, all within 1.1 s */
    open() {
      if (!this.live) return; this.shows = []; this.place();
      if (this.o.still) { for (const b of this.boxes) b.amp = 1; this.wake(); return; }
      const s = this.s, max = Math.max(...this.boxes.map((b) => Math.abs(b.a)).filter((a) => a <= s.sight + .2)), t0 = this.now;
      for (const b of this.boxes) { const e = clamp(Math.abs(b.a) / max, 0, 1), q = s.kind === "room" ? 1 - e : e; b.t0 = 60 + q * 520 + (s.rows - 1 - b.r) / s.rows * 150 + noise(b.i) * 170; b.amp = 0; }
      this.shows.push(() => {
        let run = false; const t = this.now - t0;
        for (const b of this.boxes) { const q = (t - b.t0) / 300; if (q < 0) { run = true; continue; } if (q < 2.2) run = true; b.amp = out3(q) * (1 + .55 * Math.exp(-q * 2.6) * smooth(0, .3, q)); }
        if (!run) for (const b of this.boxes) b.amp = 1;
        return run;
      });
      this.wake();
    }
    /* one box comes forward; null = all go back */
    choose(b) { if (b === this.active) return; this.active = b; this.wake(); }
    /* where the pointer is, -1 to 1 from the middle; null = gone */
    look(x, y) { if (this.o.still) return; this.eyeTo[0] = x == null ? 0 : clamp(x, -1, 1); this.eyeTo[1] = y == null ? 0 : clamp(y, -1, 1); this.wake(); }
    /* a soft light on the wall under the mouse; null = off */
    torch(x, y) { if (this.o.still) return; if (x == null) this.handTo[2] = 0; else this.handTo = [x, y, 1]; this.wake(); }
    /* the finger turns the wall: how many pixels it moved */
    drag(px) { const s = this.s; this.turn += px / (s.f * s.R / (s.kind === "room" ? s.R + s.eyeZ : s.eyeZ - s.R)); this.wake(); }
    fling(v) { const s = this.s; this.spin = clamp(v / (s.f * s.R / (s.kind === "room" ? s.R + s.eyeZ : s.eyeZ - s.R)), -7, 7); if (Math.abs(this.spin) < .35) { this.spin = 0; this.rest(); } this.wake(); }
    /* the wall comes to rest with a box right in front */
    rest() { const s = this.s, half = s.cols % 2 ? 0 : s.step / 2, to = Math.round((this.turn - half) / s.step) * s.step + half; this.go = { from: this.turn, to, t: 0, d: 260, ease: out3, then: () => this.o.onrest && this.o.onrest(this) }; }
    /* turn so that a box stands at an angle */
    turnTo(b, angle, ms, then) {
      const s = this.s, whole = s.cols * s.step; let d = angle - (b.a - this.eye[0] * s.yaw); d = ((d % whole) + whole) % whole; if (d > whole / 2) d -= whole;
      const more = ms > 700 ? Math.sign(d || 1) * whole : 0; this.go = { from: this.turn, to: this.turn + d + more, t: 0, d: ms, ease: inOut, then }; this.spin = 0; this.wake();
    }
    /* all lights go down (a page opens) or come back */
    night(on) { this.darkTo = on ? 1 : 0; this.wake(); }
    /* the five are done: five waves of colour run from the middle to the walls, then the whole room stays lit */
    cheer(colours, from, then) {
      const t0 = this.now, s = this.s, L = colours.map((c) => LIGHT[c]); if (this.o.still) { for (const b of this.boxes) b.amp = 1; this.wake(); if (then) then(); return; }
      this.place(); for (const b of this.boxes) { b.way = Math.hypot((b.px - from[0]) / this.w, (b.py - from[1]) / this.h * .8); b.a0 = b.amp; }
      this.shows.push(() => {
        const t = this.now - t0; let run = t < 1200;
        for (const b of this.boxes) {
          const f = b.flash; f[0] = f[1] = f[2] = 0; let up = 0;
          for (let k = 0; k < L.length; k++) { const q = t - 40 - k * 95 - b.way * 640, g = q < 0 ? Math.exp(-(q * q) / 700) : Math.exp(-q / 105); if (g > .01) { f[0] += L[k][0] * g * 1.1; f[1] += L[k][1] * g * 1.1; f[2] += L[k][2] * g * 1.1; } up = Math.max(up, g); }
          const last = t - 40 - (L.length - 1) * 95 - b.way * 640; b.amp = Math.max(b.a0, out3(last / 320)); b.lift = up * .5 * (last < 420 ? 1 : 0);
        }
        if (!run) { for (const b of this.boxes) { b.amp = 1; b.lift = 0; b.flash = [0, 0, 0]; } if (then) then(); }
        return run;
      });
      this.wake();
    }
  }

  /* ================================================================ the two shapes ==== */
  const GROUND = [.0275, .0300, .0392];
  /* wide screens. calm = half the width of the words in the middle, in pixels; floor = where the floor meets the wall in the middle;
     box = how wide a box is in the middle of the wall */
  Wall.room = (w, h, o) => {
    const R = 9, eyeZ = o.eyeZ || 4.8, box = o.box, f = box * (R + eyeZ), step = PITCH / R, cx = w / 2, cy = o.horizon, down = (o.floor - o.horizon) / box;
    const at = (px) => { let a = 0, b = 1.35; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (f * R * Math.sin(m) / (R * Math.cos(m) + eyeZ) < px) a = m; else b = m; } return a; };
    const a0 = at(o.calm), a1 = at(o.calm + o.edge), edge = at(w / 2 + box), cols = Math.max(12, 2 * Math.ceil(edge / step) + 2), rows = Math.ceil((o.horizon / box + down) / PITCH + .4);
    return {
      kind: "room", R, step, f, cx, cy, eyeZ, eyeY: 0, floor: -down, rows, cols, sway: 1.1, yaw: .012, forth: 1.75, grow: .22, ref: .42, fall: .62, wide: Math.min(1.5, edge + .25), sight: edge, ground: GROUND,
      light: (a) => smooth(a0, a1, Math.abs(a)), fade: (a, r) => .42 + .58 * smooth(a0 * .6, a1, Math.abs(a)), game: o.game || ((c, r) => (r * cols + c) % o.n)
    };
  };
  /* narrow screens. box = a box in front, in pixels; floor = where the floor meets the drum in front */
  Wall.drum = (w, h, o) => {
    const cols = o.cols, R = cols * PITCH / (2 * Math.PI), gap = o.gap || 8, eyeZ = R + gap, f = o.box * gap, down = (o.floor - o.horizon) / o.box;
    return {
      kind: "drum", R, step: 2 * Math.PI / cols, f, cx: w / 2, cy: o.horizon, eyeZ, eyeY: 0, floor: -down, rows: o.rows, cols, sway: 1.5, yaw: .03, forth: 1.15, grow: .16, ref: .34, fall: 1.35, wide: Math.PI, sight: 1.25, ground: GROUND,
      light: (a) => smooth(.34, .80, Math.cos(a)), fade: (a) => .02 + .98 * smooth(.04, .72, Math.cos(a)), game: o.game || ((c, r) => (r * cols + c) % o.n)
    };
  };
  Wall.RINGS = RINGS;
  window.Wall = Wall;
})();
/* ---- what a hand does to the wall (above: how it is drawn) ----
   A mouse: the box it points at comes forward, with its name; a click opens the game.
   A finger: a touch brings a box forward, a tap opens it, a sideways stroke turns the drum; up and down still moves the page.
   Keys: the box in front is a real link; the arrows walk from lit box to lit box. No inline style: places come from the Web Animations API. */
(() => {
  "use strict";
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (x, a, b) => (x < a ? a : x > b ? b : x), smooth = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const TAKEN = "a:not(.pick), button, input, select, label";                  // on these the wall keeps still
  /* holds an element where it is told to be, frame by frame */
  const hold = (el) => { const a = el.animate([{ transform: "none" }, { transform: "none" }], { duration: 1, fill: "both" }); a.pause(); return (f) => a.effect.setKeyframes([f, f]); };

  /* which game stands where: the first of the list in the light, and no two alike side by side */
  function arrange(games, cols, rows, light) {
    const spots = []; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) spots.push({ c, r, l: light(c, r) });
    spots.sort((a, b) => b.l - a.l || (a.c * 7 + a.r * 3) % 11 - (b.c * 7 + b.r * 3) % 11);
    const far = (a, b) => (a.c === b.c ? 0 : .55) + (a.m && b.m ? .45 * Math.min(1, Math.hypot(a.m[0] - b.m[0], a.m[1] - b.m[1], a.m[2] - b.m[2]) / 220) : .2);
    const at = {}; let pool = games.map((g, i) => i);
    for (const s of spots) {
      let best = 0, top = -1e9;
      for (let k = 0; k < Math.min(pool.length, 18); k++) {
        let d = 2;
        for (let y = -2; y <= 2; y++) for (let x = -2; x <= 2; x++) {
          const q = Math.abs(x) + Math.abs(y); if (!q || q > 2) continue;
          const n = at[(s.r + y) * cols + ((s.c + x) % cols + cols) % cols]; if (n == null || s.r + y < 0 || s.r + y >= rows) continue;
          d = Math.min(d, n === pool[k] ? -9 : far(games[n], games[pool[k]]) * (q === 1 ? 1 : 1.5));
        }
        const v = d - k * .016; if (v > top) { top = v; best = k; }
      }
      at[s.r * cols + s.c] = pool.splice(best, 1)[0]; if (!pool.length) pool = games.map((g, i) => i);
    }
    return (c, r) => at[r * cols + c];
  }

  class Stage {
    /* o.games ; o.coin(game) : the lit box as an element ; o.name(game) : its name's parts ; o.say(game) : its name for a screen reader ;
       o.open(game, dice) : the page it opens (dice: a random game was asked for) ; o.may(game) : one the dice may take ; o.first : the one that stands out at the start (its place in games) */
    constructor(root, o) {
      this.root = root; this.o = o; this.c = root.querySelector(".stage-c"); this.pick = root.querySelector(".pick"); this.name = root.querySelector(".pick-n"); this.room = root.querySelector(".stage-room"); this.say = root.querySelector(".say");
      this.toPick = hold(this.pick); this.toName = hold(this.name); this.maps = {};
      this.wall = new Wall(this.c, { games: o.games, signs: o.signs, still, shape: (w, h) => this.shape(w, h), onmove: () => this.follow(), onrest: () => this.front() });
      if (!this.wall.live) return;
      const w = this.wall; if (w.s.kind === "drum") w.turn = w.s.step / 2;
      new ResizeObserver(() => { w.size(); if (w.s.kind === "drum" && !w.go && !w.spin) w.turn = Math.round((w.turn - w.s.step / 2) / w.s.step) * w.s.step + w.s.step / 2; }).observe(root);
      root.addEventListener("pointermove", (e) => this.move(e)); root.addEventListener("pointerdown", (e) => this.down(e));
      for (const k of ["pointerup", "pointercancel"]) root.addEventListener(k, (e) => this.up(e, k === "pointercancel"));
      root.addEventListener("pointerleave", (e) => { if (e.pointerType === "touch" || this.hand) return; w.look(null, null); w.torch(null); this.later(() => this.front(), 700); });
      root.addEventListener("click", (e) => this.click(e)); this.pick.addEventListener("keydown", (e) => this.key(e)); this.pick.addEventListener("dragstart", (e) => e.preventDefault());
      w.guard(() => { clearTimeout(this.wait); root.classList.remove("is-alive"); this.c.classList.remove("is-on"); this.pick.hidden = this.name.hidden = true; this.on = this.hand = null; },
        () => { root.classList.add("is-alive"); this.c.classList.add("is-on"); this.later(() => this.front(), 900); });
      if (!still) addEventListener("scroll", () => { const y = scrollY / Math.max(1, root.offsetHeight); if (y < 1.1 && root.offsetHeight) w.look(this.lookX || 0, clamp(y * 1.5, 0, 1) + (this.lookY || 0)); }, { passive: true });
    }
    shape(w, h) {
      const G = this.o.games, map = (k, cols, rows, light) => this.maps[k] || (this.maps[k] = arrange(G, cols, rows, light));
      if (w >= 900) {
        const box = clamp(w * .0545, 58, 108), s = Wall.room(w, h, { box, horizon: h * .445, floor: h * .815, calm: this.say.offsetWidth / 2 + 6, edge: 150, n: G.length }), mid = (s.cols - 1) / 2;
        const zd = (c) => s.R * Math.cos((c - mid) * s.step) + s.eyeZ, calm = this.say.offsetWidth / 2 + 70;       // 3 = lit and whole on the screen, 1 = in the dark middle, 0 = outside
        s.game = map("r" + s.cols + "x" + s.rows, s.cols, s.rows, (c, r) => { const x = Math.abs(s.f * s.R * Math.sin((c - mid) * s.step) / zd(c)), y = s.cy - s.f * (s.floor + .62 + r * 1.2) / zd(c); return x > w / 2 + box || y < -box ? 0 : x < calm ? 1 : x < w / 2 - box * .8 && y > 96 && y < h * .8 ? 3 : 2; }); return s;
      }
      const m = this.room, box = m.offsetHeight / 3.72, top = m.offsetTop, gap = 8; let n = 12;
      const half = (k) => { const R = k * 1.2 / (2 * Math.PI); return box * gap * Math.tan(Math.asin(R / (R + gap))); };
      while (n < 30 && half(n) < w * .492) n += 2;
      const s = Wall.drum(w, h, { box, gap, cols: n, rows: 3, horizon: top + box * 1.86, floor: top + box * 3.72, n: G.length }), mid = n / 2 - 1;
      s.game = map("d" + n, n, 3, (c, r) => (r === 1 ? .5 : 0) - Math.round(Math.min(Math.abs(c - mid), n - Math.abs(c - mid)))); return s;
    }
    async start() {
      const w = this.wall; if (!w.live) return; w.place(); this.c.classList.add("is-on"); const all = w.load(12); await Promise.race([all, new Promise((r) => setTimeout(r, 300))]);
      w.open(); this.later(() => this.front(), still ? 0 : 1050);
    }
    later(f, ms) { clearTimeout(this.wait); this.wait = setTimeout(f, ms); }
    /* the box that stands out when no hand is near: in front on the drum; on the right of the words in the room */
    front() {
      const w = this.wall, s = w.s; if (!w.live || this.hand || this.root.offsetParent === null) return;
      if (s.kind === "drum") { let b = null; for (const x of w.boxes) if (x.r === 1 && (!b || Math.abs(x.a) < Math.abs(b.a))) b = x; w.choose(b); return; }
      const g = this.o.first; let b = null, d = 1e9; for (const x of w.boxes) { if (x.lit < .8 || Math.abs(x.px - w.w / 2) > w.w / 2 - x.u) continue; const q = Math.hypot(x.px - w.w * .845, x.py - w.h * .41) - (x.g === g && x.px > w.w / 2 ? 500 : 0); if (q < d) { d = q; b = x; } } w.choose(b);
    }
    /* the link and the name follow the box */
    follow() {
      const w = this.wall, b = w.active, p = this.pick, n = this.name;
      if (!b) { if (!p.hidden) { p.hidden = n.hidden = true; this.on = null; } return; }
      const g = this.o.games[b.g];
      if (this.on !== b) { this.on = b; p.hidden = n.hidden = false; p.href = g.href; p.setAttribute("aria-label", this.o.say(g)); n.replaceChildren(...this.o.name(g)); p.replaceChildren(this.o.coin(g)); this.nw = n.offsetWidth; }
      const r = w.rect(b); this.at = r;
      this.toPick({ transform: `translate(${r.x.toFixed(2)}px,${r.y.toFixed(2)}px) scale(${(r.w / 100).toFixed(4)},${(r.h / 100).toFixed(4)})` });
      const x = clamp(r.x + r.w / 2 - this.nw / 2, 10, w.w - this.nw - 10), y = r.y + r.h + 9 > w.h - 40 ? r.y - 40 : r.y + r.h + 9;
      this.toName({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`, opacity: smooth(.35, .85, b.near) });
    }
    spot(e) { const r = this.root.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top, r]; }
    move(e) {
      if (!this.wall.live) return; const w = this.wall, [x, y, r] = this.spot(e), h = this.hand;
      if (h && h.id === e.pointerId) {
        const dx = e.clientX - h.x; if (!h.moved && Math.abs(e.clientX - h.x0) > 7) { h.moved = true; w.choose(null); try { this.root.setPointerCapture(e.pointerId); } catch { /* the finger is gone */ } }
        if (h.moved) { const t = e.timeStamp, dt = Math.max(1, t - h.t); w.drag(dx); h.v = h.v * .6 + dx / dt * 1000 * .4; h.t = t; h.x = e.clientX; }
        return;
      }
      if (e.pointerType === "touch") return;
      this.lookX = (x / r.width - .5) * 2; this.lookY = (.5 - y / r.height) * 1.2; w.look(this.lookX, this.lookY); if (w.s.kind === "room") w.torch(x, y);
      const b = e.target.closest(TAKEN) ? null : w.find(x, y);
      if (b) { clearTimeout(this.wait); w.choose(b); const u = b.u * .7; w.lean[0] = clamp((x - b.px) / u, -1, 1); w.lean[1] = clamp((y - b.py) / u, -1, 1); this.root.classList.add("is-over"); }
      else { this.root.classList.remove("is-over"); if (w.active) this.later(() => w.choose(null), 160); }
    }
    down(e) {
      if (e.button || !this.wall.live || e.target.closest(TAKEN)) return; const w = this.wall, [x, y] = this.spot(e), ran = !!w.spin || !!w.go; w.spin = 0; w.go = null; w.held = true; clearTimeout(this.wait);
      this.hand = { id: e.pointerId, x0: e.clientX, x: e.clientX, t: e.timeStamp, v: 0, moved: false, ran }; w.lean[0] = w.lean[1] = 0;
      if (e.pointerType === "touch") { const b = ran ? null : w.find(x, y, .68); if (b) w.choose(b); }
    }
    up(e, off) {
      const h = this.hand, w = this.wall; if (!h || h.id !== e.pointerId) return; this.hand = null; w.held = false; this.dragged = h.moved || h.ran;
      if (h.moved) w.fling(e.timeStamp - h.t > 90 ? 0 : h.v); else if (h.ran) w.rest(); else if (off) this.later(() => this.front(), 200);
      setTimeout(() => { this.dragged = false; }, 60);
    }
    click(e) {
      if (!this.wall.live || e.target.closest(TAKEN)) return;
      const own = e.target.closest(".pick"); if (own) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); }
      if (this.dragged) return; const [x, y] = this.spot(e), b = own && e.detail === 0 ? this.wall.active : this.wall.find(x, y, .7); if (b) this.go(b);
    }
    key(e) {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key], w = this.wall, a = w.active; if (!d || !a) return; e.preventDefault();
      let b = null, s = 1e9; for (const x of w.boxes) { if (x === a || x.lit * x.amp < .4) continue; const dx = x.px - a.px, dy = x.py - a.py, on = dx * d[0] + dy * d[1], off = Math.abs(dx * d[1]) + Math.abs(dy * d[0]); if (on < a.u * .4) continue; const q = on + off * 2.5; if (q < s) { s = q; b = x; } }
      if (b) w.choose(b);
    }
    /* the box is opened: it lies over the drawn one, face to you, and the page takes it from there */
    go(b, dice) { const w = this.wall, g = this.o.games[b.g]; clearTimeout(this.wait); const near = b === w.active && b.near > .6; w.choose(b); const f = () => { this.pick.classList.add("is-going"); this.o.open(g, !!dice); }; if (near || still) f(); else setTimeout(f, 170); }
    /* back again: the box flies home into the wall */
    back() { this.pick.classList.remove("is-going"); this.later(() => this.front(), 900); }
    /* a random game: the wall turns, stops, and one box comes forward */
    dice() {
      const w = this.wall, s = w.s; if (!w.live) return false; if (w.go) return true; clearTimeout(this.wait); w.choose(null);
      const out = w.boxes.filter((b) => (s.kind === "drum" ? b.r === 1 : b.r >= 2 && b.r <= 5) && b.lit < .5), good = out.filter((b) => this.o.may(this.o.games[b.g])), pool = good.length ? good : out, b = pool[Math.floor(Math.random() * pool.length)]; if (!b) return false;
      let a = 0; if (s.kind === "room") { const lit = w.boxes.filter((x) => x.lit > .9 && Math.abs(x.px - w.w / 2) < w.w * .40).map((x) => x.a); a = lit.length ? lit[Math.floor(Math.random() * lit.length)] : .6; }
      w.turnTo(b, a, still ? 1 : 780, () => { w.choose(b); this.later(() => this.go(b, true), still ? 0 : 420); }); return true;
    }
  }

  /* today's card, the five done (chat Wall): the same room behind the words, drawn once and lit. o: games, signs */
  function day(canvas, o) {
    const G = o.games, w = new Wall(canvas, { signs: o.signs, games: G, still, shape: (W, H) => {
      const small = W < 700, box = small ? Math.min(66, W * .15) : Math.max(56, W * .056), s = Wall.room(W, H, { box, horizon: H * .44, floor: H * .80, calm: small ? 10 : 210, edge: small ? 90 : 190, eyeZ: small ? 3 : 4.8 }), was = s.light;
      s.light = (a, r) => .35 + .65 * was(a, r); s.fade = (a) => .5 + .5 * was(a, 0); s.game = arrange(G, s.cols, s.rows, (c) => { const a = Math.abs(c - (s.cols - 1) / 2) * s.step; return a < s.sight ? a : -a; }); return s;       // the first of them (those with a picture) at the bright sides, as far as one sees
    } });
    if (w.live) { for (const b of w.boxes) b.amp = 0; new ResizeObserver(() => w.size()).observe(canvas); const card = canvas.parentNode.classList; let was = false; w.guard(() => { was = card.contains("is-room"); card.remove("is-room"); }, () => { if (was) card.add("is-room"); }); }
    return w;
  }
  window.WallUI = { Stage, arrange, day, still };
})();
