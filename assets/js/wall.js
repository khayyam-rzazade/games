/* Logicers: the wall of twelve (chat Twelve, 23 Dec 2026; claude/logicers-wall-23dec.md). How it is drawn; what a hand does to it is in twelve.js.
   (25 Dec 2026: Wall.field, a flat piece of the same wall for All games, Explore together and the World table.) A copy of Play's wall (portal/a/wall.js), changed: the twelve games of the day stand in the middle, three across and four high, and a played one
   fills with its own colour. Near: the twelve fill the place they are given. Far: the eye walks back and the whole wall of Play is there.
   Drawn live with WebGL 2, by hand: no library, no outside address. Nothing loops: a frame is drawn only while something moves.
   No WebGL 2, or a chip that took its memory back: twelve.js shows the page's own boxes instead.
   A repair made in one of the two walls belongs in the other too (Play's of 23 Dec 2026 are in here: guard(), pace()). */
(() => {
  "use strict";
  const PITCH = 1.2, T = .17;                       // from box to box; half a box's depth. A box is 1 wide.
  const PIC = 168;                                  // a game's picture on the graphics chip, in pixels
  const RINGS = ["#FF5A36", "#2E6BFF", "#10B981", "#E0A800", "#9B5CFF", "#FF3D9A", "#11B8D4", "#FF8A1F", "#8A94A6", "#E5243B", "#7FB800", "#2C8FB0",
    "#E57A00", "#3D6BFF", "#8B5CFF", "#FF5230", "#F23D9C", "#C78650", "#14B448", "#FF2A5C", "#0FAABF", "#8DB4CE", "#19B6E2", "#C158F2"];       // from the 13th on: the twelve games of Logicers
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
uniform sampler2DArray uPics; uniform float uSigns, uOwn, uDim, uKey;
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
  vec3 c = vec3(.0050,.0060,.0120)*(1.+.8*p.y) + studio(M)*(fr*.80+.020*(1.-front)+.006);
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
  if(vCol.a>=0. && vCol.a<uOwn-.5){                              // one of the twelve: glass that fills with its own light, a white sign on it
    float mute = step(1.5,vCell.z), fill = clamp(vCell.z-2.*mute,0.,1.), in_ = smoothstep(aa,-aa,rr(p,.388,.130))*front;
    vec2 q = p-vec2(0.,-.06); vec3 glass = light*(.20+.40*exp(-dot(q,q)*8.5))+vec3(top)*.012+studio(M)*.05;
    c = mix(c,glass,fill*in_);
    vec2 uv = clamp(p/.60+.5,.004,.996); uv.y = 1.-uv.y; float a = texture(uPics,vec3(uv,vCol.a),soft*60.-.7*uKey).a*smoothstep(.302,.296,max(abs(p.x),abs(p.y)));
    c = mix(c,vec3(.90,.93,1.)*(.105+mix(.73,.98,uKey)*clamp(on,0.,1.))+fall*.1,a*front*(1.-mute));
    put(c*vCell.w*depth(vW.y)); return;
  }
  c *= 1.-.45*smoothstep(.030,.0,pic)*front;
  if(vCol.a>=0. && front>0.){
    vec2 uv = p/.576+.5; uv.y = 1.-uv.y;
    float kind = floor(vCell.z*.5), have = clamp(vCell.z-kind*2.,0.,1.); uv = clamp(uv,.004,.996);      // its kind's sign, until its picture is there
    vec4 t = texture(uPics,vec3(uv,vCol.a),soft*60.-.5*uKey), s = texture(uPics,vec3(uv,uSigns+kind-1.),soft*60.);
    float w = smoothstep(aa,-aa,pic)*front; vec3 shine = uDim+(.66+.24*vRot.w)*on+fall*.16;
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
uniform float uSide, uPY; out vec2 vG; out vec3 vW;
void main(){
  float a = mix(uBack.y,uBack.z,aQ.x), y = mix(uFloor,uBack.w,aQ.y);
  vW = vec3(uBack.x*sin(a),y,uSide*uBack.x*cos(a)); vG = vec2((a-uTurn.x)/uTurn.y,(y-uTurn.z)/uPY);
  gl_Position = lens(vW);
}`;
  const BACK_F = FRAG + `
in vec2 vG; in vec3 vW; uniform float uFirst, uSide, uPY;
void main(){                                                   // the wall behind: only the boxes light it
  vec2 g = vG+vec2(uFirst,0.), k0 = floor(g); vec3 L = vec3(0.);
  for(int i=0;i<4;i++){
    vec2 k = k0+vec2(i&1,i>>1); if(k.y<0.||k.y>=uGrid.y) continue;
    vec4 t = texelFetch(uLights,ivec2(int(mod(k.x,uGrid.x)),int(k.y)),0);
    float s = max(rr((g-k)*vec2(${PITCH.toFixed(2)},uPY),.5,.235),0.);
    vec2 e = 1.-smoothstep(.55,1.,abs(g-k)); L += t.rgb*exp(-s*mix(9.,3.4,t.a))*e.x*e.y;
  }
  vec3 n = uSide*normalize(vec3(vW.x,0.,vW.z));
  put((vec3(.0024,.0029,.0062)+L*.050+lamp(vW,n)*.030)*depth(vW.y));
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
      this.el = canvas; this.o = o; this.boxes = []; this.active = null; this.pick = -1; this.now = 0; this.turn = 0; this.spin = 0; this.go = null;
      this.eye = [0, 0]; this.eyeTo = [0, 0]; this.eyeV = [0, 0]; this.lean = [0, 0]; this.shows = []; this.dark = 0; this.darkTo = 0; this.raf = 0; this.live = true; this.lampOff = 0; this.view = 0;             // 0 = near the twelve, 1 = the whole wall
      this.mine = Array.from({ length: o.own }, () => ({ fill: 0, amp: 0 }));                        // what each of the twelve should be: its glass, its ring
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
      if (this.s) this.place(); this.need(); this.wake(); if (this.first) await this.first;
    }
    async get(src) { if (typeof src === "function") { try { return await src(); } catch { return null; } } if (src instanceof HTMLImageElement) { try { await src.decode(); return src; } catch { return null; } } if (typeof src !== "string") return src; const m = new Image(); m.decoding = "async"; m.src = src; try { await m.decode(); return m; } catch { return null; } }
    put(layer, m, from, size) {
      const gl = this.gl, x = this.pen.getContext("2d"); x.clearRect(0, 0, PIC, PIC); if (size) x.drawImage(m, from, 0, size, size, 0, 0, PIC, PIC); else x.drawImage(m, 0, 0, PIC, PIC);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.pics); gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, layer, PIC, PIC, 1, gl.RGBA, gl.UNSIGNED_BYTE, this.pen);
    }
    need() {
      if (!this.s) {                                 // not on the page yet (a card that waits): the twelve signs are read already
        for (let g = 0; g < this.o.own; g++) if (!this.asked[g]) { this.asked[g] = 1; this.queue.push(g); }
        if (!this.busy) this.first = this.fetch(); return;
      }
      const list = this.boxes.filter((b) => b.g >= 0 && (b.mine || b.lit > .02 || this.early) && !this.asked[b.g]); if (!list.length) return;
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
      const s = this.s = this.o.shape(w, h); s.py = s.py || PITCH; const key = [s.cols, s.rows, s.r0].join();
      if (this.key !== key) {
        this.finish();                               // what was on its way arrives first: its end is told, nothing hangs in the air
        this.key = key; this.boxes = []; this.active = null;
        const m = (s.cols - 1) / 2;
        for (let r = 0; r < s.rows; r++) for (let c = 0; c < s.cols; c++) {
          const g = s.game(c, r), own = g >= 0 && g < this.o.own, M = own ? this.mine[g] : null, dx = Math.max(0, Math.abs(c - m) - 1), dy = Math.max(0, s.r0 - r, r - s.r0 - 3);
          this.boxes.push({ c, r, i: this.boxes.length, g, mine: own, on: 0, onTo: 0, hue: null, far: Math.hypot(dx, dy), near: 0, nearV: 0, amp: own ? M.amp : 1, fill: own ? M.fill : 0, drop: 0, lit: 0, flash: [0, 0, 0], own: g >= 0 && this.o.games[g].c != null ? LIGHT[this.o.games[g].c] : [0, 0, 0] });
        }
        this.reach = Math.max(...this.boxes.map((b) => b.far)); this.twelve = []; for (const b of this.boxes) if (b.mine) this.twelve[b.g] = b;
        if (this.pick >= 0) { this.active = this.keyOf(this.pick); if (this.active) this.active.near = 1; } if (this.o.made) this.o.made(this);
        this.data = new Float32Array(this.boxes.length * 16); this.map = new Float32Array(this.boxes.length * 4);
      }
      if (this.view > 0) this.place();               // what stands behind the words must be known before the first drawing
      this.wake();
    }

    /* ---- where everything is, this moment ---- */
    place() {
      const s = this.s, q = this.view, d = s.near.d * Math.pow(s.far.d / s.near.d, q); s.eyeZ = d - s.R; s.cx = s.near.cx + (s.far.cx - s.near.cx) * q; s.cy = s.near.cy + (s.far.cy - s.near.cy) * q; s.sway = d * .070; s.forth = d * .115;
      const side = s.kind === "room" ? -1 : 1, whole = s.cols * s.step, ex = this.eye[0] * s.sway, ey = s.eyeY + this.eye[1] * s.sway * .5, ez = s.eyeZ;
      const mid = side < 0 ? s.R + ez : ez - s.R; this.at = [ex, ey, ez];                          // the eye moves, the middle of the wall stays put
      this.cx = s.cx + s.f * ex / mid; this.cy = s.cy - s.f * (ey - s.eyeY) / mid;
      const act = this.active, near = act ? act.near : 0;
      let k = 0;
      for (const b of this.boxes) {
        let a = (b.c - (s.cols - 1) / 2) * s.step + this.turn + this.eye[0] * s.yaw; a = ((a + whole / 2) % whole + whole) % whole - whole / 2;
        const y = s.floor + .62 + b.r * s.py, sn = Math.sin(a), cs = Math.cos(a);
        let x = s.R * sn, z = side * s.R * cs, yaw = side < 0 ? -a : a, pitch = 0, scale = 1, dim = 1, yy = y;
        b.a = a;
        if (act && b !== act && near > .001) {       // the ones around it step back and make room
          let dc = Math.abs(b.c - act.c); dc = Math.min(dc, s.cols - dc); const d2 = dc * dc + (b.r - act.r) ** 2, q = Math.exp(-d2 * .42) * near;
          const back = side < 0 ? s.R + q * .22 : s.R - q * .22; x = back * sn; z = side * back * cs; dim = 1 - .20 * q;
        }
        if (b.near > .0005) {                        // it comes forward, turns to you and grows
          const n = b.near, dx = ex - x, dy = ey - yy, dz = ez - z, l = Math.hypot(dx, dy, dz), f = s.forth * n / l;
          x += dx * f; yy += dy * f * .6; z += dz * f; scale = 1 + s.grow * n;
          yaw += (Math.atan2(dx, dz) - yaw) * .8 * n + this.lean[0] * .20 * n; pitch = -Math.asin(clamp(dy / l, -1, 1)) * .8 * n + this.lean[1] * .20 * n;
        }
        if (b.lift) { const l = b.lift, dx = ex - x, dz = ez - z, d = Math.hypot(dx, dz); x += dx / d * l; z += dz / d * l; }
        if (b.drop > .0005) {                        // it falls into its place: from close before the eye
          const n = b.drop, e = 1 - n, pz = ez - s.near.d * .43; x = ex * n + x * e; yy = (ey + .10) * n + yy * e + Math.sin(Math.PI * e) * .22; z = pz * n + z * e; yaw += n * .55 * (b.c < (s.cols - 1) / 2 ? 1 : -1) * Math.min(1, e * 6); pitch -= n * .30 * Math.min(1, e * 6);
        }
        b.lit = s.light(a, b.r, b, this);
        const on = b.lit * b.amp * (1 - this.dark), own = Math.max(on, b.near * Math.max(b.amp, .001 + this.dark)), f = b.flash, e = own * (1 + .25 * b.near);
        const d = this.data, col = b.hue || b.own;
        d[k] = x; d[k + 1] = yy; d[k + 2] = z; d[k + 3] = scale;
        d[k + 4] = yaw; d[k + 5] = pitch; d[k + 6] = Math.min(1.15, own + (f[0] + f[1] + f[2]) * .35); d[k + 7] = b.near;
        if (b.paint) { const p = b.paint; d[k + 6] = b.fill; d[k + 8] = p[0] * b.fill; d[k + 9] = p[1] * b.fill; d[k + 10] = p[2] * b.fill; } else {
        d[k + 8] = col[0] * e + f[0]; d[k + 9] = col[1] * e + f[1]; d[k + 10] = col[2] * e + f[2]; } d[k + 11] = b.g;
        d[k + 12] = b.c; d[k + 13] = b.r; d[k + 14] = b.mine ? b.fill + (b.paint ? 2 : 0) : b.g < 0 ? 0 : (this.signs ? (this.o.games[b.g].k || 0) * 2 : 0) + smooth(0, 1, this.has[b.g]); d[k + 15] = dim * s.fade(a, b.r, b, this);
        const m = (b.r * s.cols + b.c) * 4, dd = d[k + 15] * (1 - Math.min(1, b.drop * 6)) * (b.mine ? .55 + .75 * b.fill : 1);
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
        if (!b.seen || b.g < 0 || (!b.mine && !this.s.field)) continue;
        const d = Math.max(Math.abs(x - b.px), Math.abs(y - b.py)) / b.u - (b === this.active ? .06 : 0);
        if (d < reach && d < bd) { bd = d; best = b; }
      }
      return best;
    }

    draw() {
      if (this.o.still) this.place();                 // nothing moves: what stands where must be known before the one drawing
      if (!this.live || !this.w || this.gl.isContextLost()) return;
      const gl = this.gl, s = this.s, W = this.w, H = this.h, side = s.kind === "room" ? -1 : 1;
      this.place(); if (this.slice) this.need();
      gl.viewport(0, 0, this.el.width, this.el.height); gl.clearColor(...s.ground, 1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.inst); gl.bufferData(gl.ARRAY_BUFFER, this.data, gl.DYNAMIC_DRAW);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.pics);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.lights);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, s.cols, s.rows, 0, gl.RGBA, gl.FLOAT, this.map);
      const N = .2, F = 60, nf = [(F + N) / (F - N), -2 * F * N / (F - N)], proj = [2 * s.f / W, 2 * this.cx / W - 1, 2 * s.f / H, 1 - 2 * this.cy / H];
      const mid = side < 0 ? s.R + this.at[2] : this.at[2] - s.R, turn = this.turn + this.eye[0] * s.yaw, back = [s.R - side * (T + .07), -s.wide, s.wide, s.floor + .02 + s.rows * s.py];
      const use = (p, mirror) => {
        const u = p.u; gl.useProgram(p.p);
        gl.uniform3fv(u.uEye, this.at); gl.uniform4fv(u.uProj, proj); gl.uniform2fv(u.uNF, nf); gl.uniform1f(u.uFloor, s.floor); gl.uniform1f(u.uMirror, mirror);
        if (u.uRef) gl.uniform1f(u.uRef, s.ref); if (u.uFall) gl.uniform1f(u.uFall, s.fall);
        if (u.uLights) gl.uniform1i(u.uLights, 0); if (u.uPics) { gl.uniform1i(u.uPics, 1); gl.uniform1f(u.uSigns, this.o.games.length); } if (u.uGrid) gl.uniform2f(u.uGrid, s.cols, s.rows);
        if (u.uBack) gl.uniform4fv(u.uBack, back); if (u.uTurn) gl.uniform3f(u.uTurn, turn, s.step, s.floor + .62); if (u.uSide) gl.uniform1f(u.uSide, side); if (u.uPY) gl.uniform1f(u.uPY, s.py); if (u.uDim) gl.uniform1f(u.uDim, s.dim || .010); if (u.uKey) gl.uniform1f(u.uKey, s.field ? 1 : 0);
        if (u.uLamp) { const l = s.lamp || (this.hand[2] > .004 ? { x: this.hand[0], y: this.hand[1], z: .80, c: [.62, .74, 1], p: 1.5 * this.hand[2] } : null), zd = l ? mid * l.z : 1; gl.uniform3f(u.uLamp, l ? this.at[0] + (l.x - this.cx) * zd / s.f : 0, l ? this.at[1] + (this.cy - l.y) * zd / s.f : 0, this.at[2] - zd); gl.uniform3f(u.uLampC, ...(l ? l.c.map((v) => v * l.p * (1 - this.lampOff)) : [0, 0, 0])); }
        if (u.uOwn) gl.uniform1f(u.uOwn, this.o.own); if (u.uFirst) gl.uniform1f(u.uFirst, (s.cols - 1) / 2);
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
      for (const f of this.shows.slice()) { if (!this.shows.includes(f)) continue; if (f() === false) { const i = this.shows.indexOf(f); if (i >= 0) this.shows.splice(i, 1); } else more = true; }
      for (const b of this.boxes) {
        const to = b === this.active ? 1 : 0; if (b.near === to && !b.nearV) continue;
        [b.near, b.nearV] = spring(b.near, b.nearV, to, to ? 190 : 150);
        if (Math.abs(to - b.near) < .001 && Math.abs(b.nearV) < .01) { b.near = to; b.nearV = 0; } else more = true;
      }
      for (const b of this.boxes) if (b.on !== b.onTo) { const q = b.onTo - b.on; if (Math.abs(q) < .004 || still) b.on = b.onTo; else { b.on += q * (1 - Math.exp(-dt * 9)); more = true; } }
      for (const b of this.twelve) if (b) {                 // ring and glass of the twelve go softly to what they should be
        const m = this.mine[b.g], a = b === this.active ? 1 : m.amp; if (b.held) continue;
        for (const [k, to, v] of [["amp", a, 13], ["fill", m.fill, 11]]) { const q = to - b[k]; if (Math.abs(q) < .004 || still) b[k] = to; else { b[k] += q * (1 - Math.exp(-dt * v)); more = true; } }
      }
      for (let i = 0; i < this.has.length; i++) if (this.has[i] > 0 && this.has[i] < 1) { this.has[i] = Math.min(1, this.has[i] + dt * 4.5); more = true; }
      return more;
    }
    wake() {
      if (!this.live || !this.s || this.raf || this.stopped) return; let last = 0;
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
    /* the graphics chip took its memory back (a phone's page in the background, a driver that fell): lost() shows the plain boxes;
       when the chip is there again all is made anew and back() is told */
    guard(lost, back) {
      this.el.addEventListener("webglcontextlost", (e) => { e.preventDefault(); if (this.stopped) return; this.finish(); this.live = false; this.active = null; lost(); });
      this.el.addEventListener("webglcontextrestored", () => { if (this.stopped) return; this.live = true; this.make(); this.signs = false; this.key = ""; this.busy = false; this.size(); this.load(this.slice); back(); });
    }
    /* the wall is let go: its place on the graphics chip is given back at once */
    release() {
      this.stopped = true; this.live = false; this.shows = []; cancelAnimationFrame(this.raf); this.raf = 0;
      const x = this.gl && this.gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext();
    }

    /* a thing that happens over a time: f(0 to 1) */
    run(ms, f, then) {
      if (!this.live || this.o.still) { f(1); this.wake(); if (then) then(); return; } const t0 = this.now;
      const show = () => { const q = Math.min(1, (this.now - t0) / ms); f(q); if (q < 1) return true; if (then) then(); return false; };
      show.end = () => { f(1); if (then) then(); }; this.shows.push(show); this.wake();
    }
    /* everything on its way arrives at once */
    finish() { for (let n = 0; this.shows.length && n < 40; n++) this.shows.shift().end(); this.shows = []; }
    /* the twelve as they are now: all at once, or one after the other */
    set(list, soft) {                                // list: for each of the twelve { fill, amp }
      list.forEach((m, i) => { this.mine[i] = m; const b = this.twelve && this.twelve[i]; if (!b) return; b.paint = null; b.held = false; b.drop = 0; if (!soft) { b.fill = m.fill; b.amp = m.amp; } }); this.wake();
    }
    wakeUp(list, then) {
      if (!this.live) return; const T = this.twelve; list.forEach((m, i) => { this.mine[i] = m; const b = T[i]; b.held = true; b.paint = null; b.fill = b.amp = 0; }); const any = list.filter((m) => m.fill).length;
      if (!any) {                                    // a new day: for a moment three boxes are the three dots of Logicers
        const D = [[4, [.055, .165, 1]], [6, [1, .085, .030]], [8, [.006, .48, .34]]];
        this.run(1000, (q) => { const t = q * 1000; D.forEach(([i, c], k) => { const b = T[i]; b.paint = q < 1 ? c : null; b.fill = q < 1 ? smooth(60 + k * 110, 230 + k * 110, t) * (1 - smooth(700, 980, t)) : 0; }); if (q === 1) for (const b of T) b.held = false; }, then); return;
      }
      let k = 0; for (const b of T) b.t0 = this.mine[b.g].fill ? 60 + 55 * k++ : 0; const end = 60 + 55 * k + 260;
      this.run(end, (q) => { const t = q * end; for (const b of T) { const m = this.mine[b.g], e = out3((t - b.t0) / 260); b.fill = m.fill * e; b.amp = m.fill ? e : 0; } if (q === 1) for (const b of T) b.held = false; }, then);
    }
    /* a box falls into its place and fills with its colour; the boxes around it catch the light */
    fall(i, ms, then) {
      const b = this.keyOf(i); b.held = true; b.paint = null; b.amp = 1; b.fill = 0; b.drop = 1; this.active = null; this.pick = -1;
      this.run(ms, (q) => { b.drop = 1 - inOut(q); }, () => { b.drop = 0; b.held = false; this.mine[i] = { fill: 1, amp: 1 }; this.ripple(b); if (then) then(); });
    }
    light(hex) { return lin(hex); }
    ripple(b) {
      this.run(620, (q) => { const t = q * 620; for (const x of this.boxes) { const d = Math.hypot(x.c - b.c, x.r - b.r); if (d > 3.4) continue; const e = t - d * 95, g = q === 1 || e < 0 ? 0 : Math.exp(-e / 120) * (d ? .55 / d : .7); for (const j of [0, 1, 2]) x.flash[j] = b.own[j] * g; } });
    }
    /* the whole wall, without the walk (a later visit) */
    far(on) { this.view = on ? 1 : 0; if (on) { this.early = true; this.active = null; this.pick = -1; } if (this.s) { this.place(); this.need(); } this.wake(); }
    /* all twelve are lit: a run of light through them, and the eye walks back */
    walkBack(then) {
      this.active = null; this.pick = -1; const T = this.twelve; this.early = true; this.need();
      this.run(900, (q) => { const t = q * 900; for (const b of T) { const e = t - b.g * 42, g = q === 1 || e < 0 ? 0 : Math.exp(-e / 130) * .9; for (const j of [0, 1, 2]) b.flash[j] = b.own[j] * g; } });
      this.run(260, () => {}, () => this.run(1180, (q) => { this.view = inOut(q); }, then));
    }
    /* the box of one game comes forward; -1 = all go back */
    keyOf(g) { return this.boxes.find((b) => b.g === g) || null; }
    choose(g) { this.pick = g; const b = g >= 0 ? this.keyOf(g) : null; if (b === this.active) return; this.active = b; this.wake(); }
    /* where the pointer is, -1 to 1 from the middle; null = gone */
    look(x, y) { if (this.o.still) return; this.eyeTo[0] = x == null ? 0 : clamp(x, -1, 1); this.eyeTo[1] = y == null ? 0 : clamp(y, -1, 1); this.wake(); }
    /* a soft light on the wall under the mouse; null = off */
    torch(x, y) { if (this.o.still) return; if (x == null) this.handTo[2] = 0; else this.handTo = [x, y, 1]; this.wake(); }
    /* all lights go down (a page opens) or come back */
    night(on) { this.darkTo = on ? 1 : 0; this.wake(); }
  }

  /* ================================================================ the two shapes ==== */
  const GROUND = [.0314, .0392, .0824];                        // #080A15, Logicers' night
  /* o.slot = where the twelve stand near, in pixels { x, y, w, h } ; o.far = how wide a box is when the eye has walked back ; o.at = where the twelve stand then [x, y] ;
     o.words = places that stay dark for words [[x0, y0, x1, y1], ...] ; o.other(c, r) = which other game stands there */
  Wall.home = (w, h, o) => {
    const R = 9, D = 6.3, S = o.slot, box = Math.min(S.h / 5.15, S.w / 3.95, 210), f = box * D, step = PITCH / R, cx = S.x + S.w / 2, cy = S.y + S.h / 2, fd = f / o.far, ez = fd - R, [fx, fy] = o.at;
    const ext = Math.max(fx, w - fx) + o.far; let a = 0, b = 1.45; for (let i = 0; i < 24; i++) { const m = (a + b) / 2; if (f * R * Math.sin(m) / (R * Math.cos(m) + ez) < ext) a = m; else b = m; }
    const half = Math.min(23, Math.ceil(a / step)), cols = 2 * half + 1, r0 = Math.max(1, Math.round((((h * o.ground - fy) / o.far) - .62) / PITCH - 1.5)), down = .62 + (r0 + 1.5) * PITCH, rows = Math.ceil((fy / o.far + down) / PITCH + .4);
    const calm = (x) => { if (x.px == null || !o.words) return 1; let q = 1; for (const [x0, y0, x1, y1] of o.words) q = Math.min(q, smooth(4, o.soft || 110, Math.hypot(Math.max(x0 - x.px, x.px - x1, 0), Math.max(y0 - x.py, x.py - y1, 0)))); return q; };
    return {
      kind: "room", R, step, f, cx, cy, eyeZ: D - R, eyeY: 0, floor: -down, rows, cols, r0, yaw: .006, grow: .10, ref: .42, fall: .62, wide: Math.min(1.5, a + .25), sight: a, ground: GROUND,
      near: { d: D, cx, cy }, far: { d: fd, cx: fx, cy: fy },
      light: (a, r, x, W) => { if (x.mine) return 1; const q = x.far / W.reach; return .66 * smooth(q * .55, q * .55 + .45, W.view) * calm(x); },
      fade: (a, r, x, W) => { if (x.mine) return 1; const n = .16 + .60 * Math.exp(-(x.far - 1) * .8), v = W.view; return (n + (1 - n) * v) * (1 - v * .78 * (1 - calm(x))); },
      game: (c, r) => { const x = c - half, y = r0 + 3 - r; return Math.abs(x) <= 1 && y >= 0 && y < 4 ? y * 3 + x + 1 : o.other(c, r, cols, rows); }
    };
  };
  /* a flat piece of wall that fills its place. o.n x o.m = the keys that carry something, o.u = from key to key in pixels, o.at = where their middle is [x, y],
     o.py = how much further apart the rows stand, o.game(c, r) = what is on key c, r (0, 0 = top left), -1 = nothing; o.calm = places kept dark for words */
  Wall.field = (w, h, o) => {
    const D = o.D || 14, R = o.R || 26, step = PITCH / R, edge = Math.max(.001, (o.n - 1) / 2 * step), k = D * R * Math.sin(edge) / (R * Math.cos(edge) + D - R) / (edge * R), u = o.u / PITCH / k, f = u * D,   // the outermost keys stand where the page has them,
      py = PITCH * (o.py || 1), rowPx = o.u * (o.py || 1), [cx, cy] = o.at;
    const left = Math.max(0, Math.ceil((cx - o.n * o.u / 2) / o.u + .6)), right = Math.max(0, Math.ceil((w - cx - o.n * o.u / 2) / o.u + .6)), most = o.most || 30, side = Math.min(most, Math.max(left, right));
    const up = Math.min(most, Math.max(0, Math.ceil((cy - o.m * rowPx / 2) / rowPx + .4))), down = Math.min(most, Math.max(0, Math.ceil((h - cy - o.m * rowPx / 2) / rowPx + .4))), rows = o.m + up + down, cols = o.n + side * 2;
    const calm = (x) => { if (x.px == null || !o.calm) return 1; let q = 1; for (const [x0, y0, x1, y1] of o.calm) q = Math.min(q, smooth(4, 130, Math.hypot(Math.max(x0 - x.px, x.px - x1, 0), Math.max(y0 - x.py, x.py - y1, 0)))); return q; };
    return {
      kind: "room", field: true, R, step, f, cx, cy, eyeZ: D - R, eyeY: 0, floor: -.62 - (down + (o.m - 1) / 2) * py, rows, cols, r0: 0, yaw: .004, grow: o.grow || .10, ref: 0, fall: .62, wide: Math.min(1.5, cols * step / 2 + .1), sight: 1, ground: GROUND, py, dim: o.dim,
      near: { d: D, cx, cy }, far: { d: D, cx, cy },
      light: (a, r, x) => (x.mine ? 1 : x.on), fade: (a, r, x) => (x.g >= 0 ? 1 : (o.rest == null ? .5 : o.rest) * (o.most ? 1 - Math.max(0, x.r - down - o.m + 1, down - x.r, side - x.c, x.c - side - o.n + 1) / (most + 1) : 1)) * (.12 + .88 * calm(x)),
      game: (c, r) => { const x = c - side, y = rows - 1 - up - r; return x < 0 || y < 0 || x >= o.n || y >= o.m ? -1 : o.game(x, y); }
    };
  };
  Wall.RINGS = RINGS;
  window.LogicersWall = Wall;
})();
