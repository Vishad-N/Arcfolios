// The GOAL steps as chunky cubes: one WebGL canvas behind the five tabs.
// Look adapted from the "Six Chunky Cubes" component (Originkit): raymarched bevelled cubes,
// perforated faces and a bright bevel rim, here in ArcFolios colors with an icon on each front face.
// Without WebGL 2 the numbered tiles in the HTML stay as they are.
(() => {
  const rail = document.querySelector('.cuberail');
  if (!rail) return;
  const canvas = rail.querySelector('canvas');
  const tabs = [...rail.querySelectorAll('[role="tab"]')];
  const slots = tabs.map(t => t.querySelector('.slot'));
  const gl = canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: false });
  if (!gl) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = tabs.length;

  const VERT = `#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

  const FRAG = `#version 300 es
precision highp float;
uniform vec3 uPos[5];
uniform mat3 uRot[5];
uniform vec3 uCol[5];
uniform vec3 uInk[5];
uniform vec3 uFloor[5];   // shadow x, y, strength
uniform vec3 uAccent;
uniform vec3 uShade;
uniform float uH;
uniform float uTime;
uniform sampler2D uAtlas;
out vec4 outColor;

float sdBox(vec3 p){
  float r = uH * 0.24;
  vec3 q = abs(p) - vec3(uH - r);
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

vec3 shade(vec3 p, int id){
  mat3 R = uRot[id];
  vec3 lp = (p - uPos[id]) * R;
  float r = uH * 0.24;
  vec3 q = abs(lp) - vec3(uH - r);
  vec3 al = abs(lp);
  vec3 ln = max(q.x, max(q.y, q.z)) > 0.0 ? sign(lp) * max(q, 0.0)
          : (al.x > al.y && al.x > al.z) ? vec3(sign(lp.x), 0.0, 0.0)
          : (al.y > al.z) ? vec3(0.0, sign(lp.y), 0.0) : vec3(0.0, 0.0, sign(lp.z));
  ln = normalize(ln);
  vec3 n = R * ln;
  vec3 a = abs(ln);
  float flatness = max(a.x, max(a.y, a.z));
  float bevel = 1.0 - smoothstep(0.86, 0.995, flatness);
  float rim = 1.0 - smoothstep(0.70, 0.82, flatness);

  vec3 base = uCol[id];
  float light = max(dot(n, normalize(vec3(-0.45, 0.72, 0.62))), 0.0);
  vec3 col = base * (0.55 + 0.56 * light);
  col = mix(col, col * uShade * 1.6, smoothstep(0.1, 0.9, n.x) * 0.45);
  col *= 1.0 + 0.10 * clamp((p.y - uPos[id].y) / uH, -1.0, 1.0);

  // perforated faces; the front face stays clean for the icon
  bool front = ln.z > 0.9;
  vec2 f = (al.x > al.y && al.x > al.z) ? lp.zy : (al.y > al.z ? lp.xz : lp.xy);
  if (!front) {
    float d = length(fract(f / (2.0 * uH) * 9.0) - 0.5);
    float hole = 1.0 - smoothstep(0.16, 0.24, d);
    col = mix(col, col * 0.7, hole * (1.0 - bevel));
  } else {
    vec2 uv = lp.xy / (uH * 1.36) + 0.5;
    if (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) {
      vec2 at = vec2((float(id) + uv.x) / 5.0, 1.0 - uv.y);
      float ink = texture(uAtlas, at).a;
      float lip = texture(uAtlas, at + vec2(0.0, -0.025)).a;
      col = mix(col, col * 0.6, clamp(lip - ink, 0.0, 1.0) * 0.55);
      col = mix(col, uInk[id], ink);
    }
  }

  // bright line down the middle of each bevel, with a crimson fringe
  float s = dot(lp, vec3(1.3, 1.9, 2.4)) / uH + uTime * 0.6 + float(id);
  vec3 rimColor = mix(vec3(1.0), mix(uAccent, vec3(1.0), 0.45), 0.5 + 0.5 * sin(s));
  col = mix(col, rimColor, rim * (0.35 + 0.5 * light));
  col += bevel * light * 0.08;
  return col;
}

void main(){
  vec2 frag = gl_FragCoord.xy;
  float reach = uH * 1.75;
  bool near[5];
  float top = -1e6, bottom = 1e6;
  bool any = false;
  for (int i = 0; i < 5; i++){
    near[i] = length(frag - uPos[i].xy) < reach;
    if (near[i]) { any = true; top = max(top, uPos[i].z + reach); bottom = min(bottom, uPos[i].z - reach); }
  }

  float shadow = 0.0;
  for (int i = 0; i < 5; i++){
    float d = length((frag - uFloor[i].xy) / vec2(uH * 1.5, uH * 0.3));
    shadow = max(shadow, uFloor[i].z * smoothstep(1.0, 0.0, d));
  }
  vec4 back = vec4(uShade * shadow, shadow);
  outColor = back;
  if (!any) return;

  float z = top, minD = 1e6;
  int hitId = -1, closeId = 0;
  vec3 hitP, closeP;
  for (int step_ = 0; step_ < 80; step_++){
    vec3 p = vec3(frag, z);
    float d = 1e6; int id = 0;
    for (int i = 0; i < 5; i++){
      if (!near[i]) continue;
      float di = sdBox((p - uPos[i]) * uRot[i]);
      if (di < d) { d = di; id = i; }
    }
    if (d < minD) { minD = d; closeP = p; closeId = id; }
    if (d < 0.08) { hitId = id; hitP = p; break; }
    z -= d;
    if (z < bottom) break;
  }
  if (hitId >= 0) outColor = vec4(shade(hitP, hitId), 1.0);
  else if (minD < 1.2) {
    float a = 1.0 - smoothstep(0.0, 1.2, minD);
    outColor = vec4(shade(closeP, closeId), 1.0) * a + back * (1.0 - a);
  }
}`;

  const compile = (type, source) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, source);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s));
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['uPos', 'uRot', 'uCol', 'uInk', 'uFloor', 'uAccent', 'uShade', 'uH', 'uTime', 'uAtlas']
    .map(name => [name, gl.getUniformLocation(program, name)]));

  // icons, drawn once into a strip the shader reads
  const atlas = document.createElement('canvas');
  atlas.width = 256 * N; atlas.height = 256;
  const ink = atlas.getContext('2d');
  ink.lineWidth = 2; ink.lineCap = ink.lineJoin = 'round';
  tabs.forEach((tab, i) => {
    ink.setTransform(8, 0, 0, 8, 256 * i + 32, 32);
    ink.stroke(new Path2D(tab.dataset.icon));
  });
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.uniform1i(u.uAtlas, 0);

  const css = getComputedStyle(document.documentElement);
  const color = name => {
    const hex = css.getPropertyValue(name).trim().replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3').slice(1); // #fff after CSS minifying
    return [0, 2, 4].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  };
  const crim = color('--crim'), char = color('--char'), white = color('--white'), paper = color('--paper');
  gl.uniform3fv(u.uAccent, crim);
  gl.uniform3fv(u.uShade, char);

  // rotations
  const axis = (x, y, z, deg) => {
    const h = deg * Math.PI / 360, s = Math.sin(h) / (Math.hypot(x, y, z) || 1);
    return [x * s, y * s, z * s, Math.cos(h)];
  };
  const mul = (a, b) => [
    a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1],
    a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3],
    a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const matrix = ([x, y, z, w], out, o) => out.set([
    1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w),
    2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w),
    2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)], o);

  const cubes = tabs.map((tab, i) => ({
    col: [...white], ink: [...char], lift: 0, lean: 0, spunAt: -1e9, selected: false, hover: false,
    from: [[-1.6, 2.2], [0.8, -2], [-0.4, 2.6], [1.2, -1.8], [1.8, 2]][i]
  }));
  tabs.forEach((tab, i) => {
    tab.addEventListener('pointerenter', () => { cubes[i].hover = true; wake(); });
    tab.addEventListener('pointerleave', () => { cubes[i].hover = false; wake(); });
  });

  let size = { w: 1, h: 1, dpr: 1, half: 40, at: [] };
  const measure = () => {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    const rects = slots.map(s => s.getBoundingClientRect());
    size = {
      dpr, w: Math.max(1, Math.round(box.width * dpr)), h: Math.max(1, Math.round(box.height * dpr)),
      half: Math.min(rects[0].width * 0.3, rects[0].height * 0.33) * dpr,
      at: rects.map(r => [(r.left - box.left + r.width / 2) * dpr, (box.bottom - r.top - r.height / 2) * dpr])
    };
    canvas.width = size.w; canvas.height = size.h;
    wake();
  };

  const pos = new Float32Array(N * 3), rot = new Float32Array(N * 9), col = new Float32Array(N * 3),
        inks = new Float32Array(N * 3), floor = new Float32Array(N * 3);
  const out = t => 1 - (1 - Math.min(1, Math.max(0, t))) ** 3;
  let visible = false, queued = 0, born = still ? -1e9 : null, last = 0;

  const frame = now => {
    queued = 0;
    const k = still ? 1 : 1 - Math.exp(-Math.min(64, now - last) / 110);
    last = now;
    const t = now / 1000;
    cubes.forEach((c, i) => {
      const selected = tabs[i].getAttribute('aria-selected') === 'true';
      const done = tabs[i].classList.contains('done');
      if (selected && !c.selected && born !== null) c.spunAt = now;
      c.selected = selected;
      const face = selected ? crim : done ? char : white;
      const mark = selected || done ? paper : crim;
      for (let j = 0; j < 3; j++) { c.col[j] += (face[j] - c.col[j]) * k; c.ink[j] += (mark[j] - c.ink[j]) * k; }
      c.lift += ((selected ? 1 : c.hover ? 0.5 : 0) - c.lift) * k;
      c.lean += ((c.hover && !selected ? 1 : 0) - c.lean) * k;

      // gather: each cube flies in from off its place, tumbling, then settles
      const arrive = born === null ? 0 : out((now - born - i * 110) / 1100);
      const away = 1 - arrive;
      const spin = still ? 0 : 360 * (1 - out((now - c.spunAt) / 900));
      const bob = still || !selected ? 0 : Math.sin(t * 2.2);
      const [x, y] = size.at[i] || [0, 0];
      const h = size.half;
      pos.set([x + c.from[0] * h * away, y + c.from[1] * h * away + (c.lift * 0.34 + bob * 0.07) * h, 0], i * 3);
      const yaw = -28 + c.lean * 16 + (still || !selected ? 0 : Math.sin(t * 1.1) * 9) + spin + away * 220;
      const pitch = 22 + away * 140;
      matrix(mul(axis(1, 0, 0, pitch), axis(0, 1, 0, yaw)), rot, i * 9);
      col.set(c.col, i * 3);
      inks.set(c.ink, i * 3);
      floor.set([x, y - h * 1.55, arrive * (0.22 - c.lift * 0.07)], i * 3);
    });

    gl.viewport(0, 0, size.w, size.h);
    gl.uniform3fv(u.uPos, pos);
    gl.uniformMatrix3fv(u.uRot, false, rot);
    gl.uniform3fv(u.uCol, col);
    gl.uniform3fv(u.uInk, inks);
    gl.uniform3fv(u.uFloor, floor);
    gl.uniform1f(u.uH, size.half);
    gl.uniform1f(u.uTime, still ? 0 : t);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!still && visible) wake();
  };
  const wake = () => { if (!queued) queued = requestAnimationFrame(frame); };

  rail.classList.add('gl');
  canvas.addEventListener('webglcontextlost', () => rail.classList.remove('gl'));
  new ResizeObserver(measure).observe(rail);
  new MutationObserver(wake).observe(rail, { subtree: true, attributes: true, attributeFilter: ['aria-selected', 'class'] });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && born === null && e.intersectionRatio >= 0.35) born = performance.now();
    if (visible) wake();
  }, { threshold: [0, 0.35] }).observe(rail);
})();
