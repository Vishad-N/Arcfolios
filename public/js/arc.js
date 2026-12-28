// One thin paper ribbon, painted behind the hero content. It leaves the header logo, runs down the
// left margin and ends at the foot of the hero.
// It behaves like paper: flat panels, sharp creases, half twists that show the reverse side, and a
// stiff rustle on scroll that settles quickly. Desktop only: phones and tablets get no ribbon.
(() => {
  const canvas = document.querySelector('.page-paper');
  const logo = document.querySelector('.nav .brand img');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx || !logo) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // a wide screen with a mouse or trackpad; a tablet held sideways is wide but touch, so it is excluded
  const desktop = matchMedia('(min-width: 1025px) and (pointer: fine)');
  let loop = 0;
  const $ = s => document.querySelector(s);
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const box = el => {
    const r = el.getBoundingClientRect();
    return { top: r.top + scrollY, bottom: r.bottom + scrollY, height: r.height, pad: parseFloat(getComputedStyle(el).paddingTop) };
  };

  // colour ramps, from a panel turned from the light to one facing it
  const css = getComputedStyle(document.documentElement);
  // the CSS build may shorten #FFFFFF to #fff, so expand three digits before reading pairs
  const rgb = name => css.getPropertyValue(name).trim().slice(1).replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3').match(/../g).map(h => parseInt(h, 16));
  const crim = rgb('--crim'), char = rgb('--char'), white = rgb('--white');
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const ramp = stops => Array.from({ length: 64 }, (_, k) => {
    const t = k / 63;
    const i = Math.max(1, stops.findIndex(([at]) => at >= t));
    const [a, from] = stops[i - 1], [b, to] = stops[i];
    return `rgb(${mix(from, to, (t - a) / (b - a)).map(Math.round)})`;
  });
  const deep = [[0, mix(crim, char, .72)], [.28, mix(crim, char, .3)], [.55, crim], [.8, mix(crim, white, .28)], [1, mix(crim, white, .76)]];
  const paper = ramp(deep);

  // matte grain and short fibres, made once and laid over the paper only
  const grain = (() => {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 128;
    const t = tile.getContext('2d');
    const image = t.createImageData(128, 128);
    for (let i = 0; i < image.data.length; i += 4) {
      const v = 128 + (Math.random() - .5) * 190;
      image.data.set([v, v, v, 34], i);
    }
    t.putImageData(image, 0, 0);
    for (let i = 0; i < 260; i++) {
      const x = Math.random() * 128, y = Math.random() * 128, turn = Math.random() * Math.PI;
      t.strokeStyle = i % 2 ? '#ffffff2e' : '#00000026';
      t.beginPath();
      t.moveTo(x, y);
      t.lineTo(x + Math.cos(turn) * 5, y + Math.sin(turn) * 5);
      t.stroke();
    }
    return ctx.createPattern(tile, 'repeat');
  })();

  const STEP = 4;
  const PANEL = 92;
  let pts = [], reachMap = [], folds = [];
  let total = 0, shown = 0, halfWidth = 10, sway = 6, viewW = 0, viewH = 0, pad = 0, pageH = 0, endY = 0;

  // cubic segments in, evenly spaced points with normals out
  const sample = (start, curves) => {
    const raw = [start];
    let [x0, y0] = start;
    for (const [x1, y1, x2, y2, x3, y3] of curves) {
      const n = Math.ceil((Math.abs(x3 - x0) + Math.abs(y3 - y0)) / 2) + 8;
      for (let i = 1; i <= n; i++) {
        const t = i / n, u = 1 - t;
        const a = u * u * u, b = 3 * u * u * t, c = 3 * u * t * t, d = t * t * t;
        raw.push([a * x0 + b * x1 + c * x2 + d * x3, a * y0 + b * y1 + c * y2 + d * y3]);
      }
      x0 = x3; y0 = y3;
    }
    const out = [{ x: start[0], y: start[1], s: 0 }];
    let s = 0, next = STEP;
    for (let i = 1; i < raw.length; i++) {
      const [ax, ay] = raw[i - 1], [bx, by] = raw[i];
      const len = Math.hypot(bx - ax, by - ay);
      while (len && next <= s + len) {
        const f = (next - s) / len;
        out.push({ x: ax + (bx - ax) * f, y: ay + (by - ay) * f, s: next });
        next += STEP;
      }
      s += len;
    }
    out.forEach((p, i) => {
      const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      p.nx = -(b.y - a.y) / d;
      p.ny = (b.x - a.x) / d;
    });
    return out;
  };

  const build = () => {
    const width = document.documentElement.clientWidth;
    const sections = [...document.querySelectorAll('main > section')];
    // the empty margin beside the content column: the ribbon and all its movement must fit inside it
    const margin = (width - Math.min(1200, width - 40)) / 2;
    const gutter = margin / 2;
    const left = gutter;
    halfWidth = clamp(margin * .22, 4, 13);
    sway = clamp(margin * .1, 1, 22);

    const hero = box(sections[0]);
    // the foot of the A in the logo (the header is sticky at the top, so this is its resting place)
    const r = logo.getBoundingClientRect();
    const start = [r.left + r.width * .05, r.top + r.height * .8];
    const curves = [[start[0], start[1] + 22, left, start[1] + 16, left, hero.top + 16]];
    let x = left, y = hero.top + 16;
    // down the margin with a slight bow, ending just above the foot of the hero
    endY = hero.bottom - 20;
    const h = endY - y, bow = gutter * .3;
    curves.push([x, y + h * .2, x + bow, y + h * .3, x + bow, y + h * .5], [x + bow, y + h * .7, x, y + h * .8, x, endY]);

    pts = sample(start, curves);
    total = pts[pts.length - 1].s;
    let low = 0;
    reachMap = pts.map(p => [low = Math.max(low, p.y), p.s]);

    // where the paper is creased: close together around the logo, one panel apart after that
    folds = [];
    let side = 1;
    const give = clamp(margin * .07, 1.4, 10);
    // how far the curve strays from a straight panel laid between two points on it
    const bulge = (from, to) => {
      const at = s => pts[Math.min(pts.length - 1, Math.round(s / STEP))];
      const a = at(from), b = at(to), len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      let most = 0;
      for (let s = from + STEP; s < to; s += STEP) {
        const p = at(s);
        most = Math.max(most, Math.abs((b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x)) / len);
      }
      return most;
    };
    for (let s = 0, k = 0; ; k++) {
      const p = pts[Math.min(pts.length - 1, Math.round(s / STEP))];
      // repeatable pseudo-random, so a rebuild never reshuffles the creases
      const rnd = n => { const v = Math.sin(k * 12.9898 + n) * 43758.5453; return v - Math.floor(v); };
      const rest = sway * (k % 2 ? 1 : -1) * (.2 + .45 * rnd(1)) * Math.min(1, s / 240);
      const width = halfWidth * Math.min(1, .16 + s / 220) * (.78 + .22 * rnd(2));
      if (k % 5 === 3) side = -side; // a half twist in the panel that ends here
      folds.push({ s: Math.min(s, total), x: p.x, y: p.y, nx: p.nx, ny: p.ny, rest, width, side,
        skew: (rnd(3) - .5) * halfWidth * 1.1, lit: (k % 2 ? .7 : .44) + (rnd(4) - .5) * .14,
        o: rest, v: 0 });
      if (s >= total) break;
      let step = Math.min(PANEL * (.75 + .5 * rnd(5)), 26 + s * .3);
      // shorter panels round a bend, so a straight panel never cuts in toward the content
      while (step > 12 && bulge(s, s + step) > give) step *= .8;
      s += step;
    }

    const dpr = Math.min(1.75, devicePixelRatio || 1);
    pageH = document.body.offsetHeight;
    pad = Math.round(innerHeight * .25);
    viewW = width;
    viewH = Math.min(pageH, innerHeight + pad * 2);
    canvas.width = viewW * dpr;
    canvas.height = viewH * dpr;
    canvas.style.width = viewW + 'px';
    canvas.style.height = viewH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dirty = true;
  };

  // stiff paper: each crease is pulled hard back to its fold and heavily damped, so it rustles
  // when the page moves and then holds still
  const simulate = (k, time, scrolled) => {
    const f = folds[k];
    if (!k || k === folds.length - 1) return;
    const rest = f.rest + sway * .1 * Math.sin(time * .9 + k * 1.7);
    f.v += .09 * (rest - f.o) + scrolled * .011 * (k % 2 ? 1 : -1);
    f.v *= .78;
    f.o = clamp(f.o + f.v, -sway, sway);
  };

  // the two corners of the paper at a crease
  const crease = (f, top) => {
    const x = f.x + f.nx * f.o, y = f.y + f.ny * f.o - top;
    const tx = f.ny * f.skew * .5, ty = -f.nx * f.skew * .5;
    const w = f.width * f.side;
    return { x, y, ax: x + f.nx * w + tx, ay: y + f.ny * w + ty, bx: x - f.nx * w - tx, by: y - f.ny * w - ty };
  };

  const shape = (path, ...points) => {
    path.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) path.lineTo(points[i], points[i + 1]);
    path.closePath();
  };

  const paint = top => {
    const faces = [], creases = [], all = new Path2D();
    for (let k = 0; k < folds.length - 1; k++) {
      const f = folds[k], g = folds[k + 1];
      if (f.s >= shown) break;
      if (Math.max(f.y, g.y) < top - 40 || Math.min(f.y, g.y) > top + viewH + 40) continue;
      const part = clamp((shown - f.s) / (g.s - f.s || 1), 0, 1);
      const a = crease(f, top), b = crease(g, top);
      if (part < 1) for (const key of ['x', 'y', 'ax', 'ay', 'bx', 'by']) b[key] = a[key] + (b[key] - a[key]) * part;
      // panels alternate toward and away from the light; a moving crease tips the light on them
      const lit = f.lit + (g.v - f.v) * .05;
      // the reverse of the sheet is a paler stock
      const tint = (side, shift) => paper[clamp(Math.round((lit + shift + (side < 0 ? .13 : 0)) * 63), 0, 63)];
      // the free end, growing or finished, is cut as a swallowtail
      const tip = part < 1 || k === folds.length - 2;
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const notch = tip ? Math.min(len * .6, halfWidth * 1.3) : 0;
      const cx = b.x - (b.x - a.x) / len * notch, cy = b.y - (b.y - a.y) / len * notch;
      const face = (side, shift, points) => {
        const path = new Path2D();
        shape(path, ...points);
        shape(all, ...points);
        faces.push({ path, from: tint(side, shift + .06), to: tint(side, shift - .06), a, b });
      };
      const end = tip ? [b.bx, b.by, cx, cy, b.ax, b.ay] : [b.bx, b.by, b.ax, b.ay];
      if (f.side === g.side) face(f.side, 0, [a.ax, a.ay, a.bx, a.by, ...end]);
      else {
        // a half twist: the edges cross in the middle of the panel and the other side shows
        const x = (a.ax + a.bx + b.ax + b.bx) / 4, y = (a.ay + a.by + b.ay + b.by) / 4;
        face(f.side, -.06, [a.ax, a.ay, a.bx, a.by, x, y]);
        face(g.side, .06, [x, y, ...end]);
      }
      if (k && !tip) creases.push({ a, up: lit > .57 });
    }
    if (!faces.length) return;

    // a crisp, close shadow, as a paper strip casts
    ctx.globalAlpha = .13;
    ctx.fillStyle = `rgb(${char})`;
    ctx.translate(3, 5);
    ctx.fill(all);
    ctx.translate(-3, -5);
    ctx.globalAlpha = 1;

    ctx.lineWidth = .8;
    for (const { path, from, to, a, b } of faces) {
      const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
      g.addColorStop(0, from);
      g.addColorStop(1, to);
      ctx.fillStyle = ctx.strokeStyle = g;
      ctx.fill(path);
      ctx.stroke(path);
    }

    ctx.globalCompositeOperation = 'source-atop';
    grain.setTransform(new DOMMatrix().translate(0, -top));
    ctx.fillStyle = grain;
    ctx.fill(all);
    // the fold lines: a catch of light on one kind of crease, a shade in the other
    ctx.lineWidth = 1;
    for (const { a, up } of creases) {
      ctx.strokeStyle = up ? '#ffffff80' : '#00000045';
      ctx.beginPath();
      ctx.moveTo(a.ax, a.ay);
      ctx.lineTo(a.bx, a.by);
      ctx.stroke();
    }
    ctx.globalCompositeOperation = 'source-over';
  };

  let last = 0, lastY = scrollY, dirty = true, skip = false;
  const frame = now => {
    if (!desktop.matches) return;
    if (!still) loop = requestAnimationFrame(frame);
    const scrolled = scrollY - lastY;
    const reach = scrollY + innerHeight * .86;
    const end = scrollY + innerHeight >= pageH - 4;
    const hit = reachMap.find(([y]) => y > reach);
    const goal = still || end || !hit ? total : hit[1];
    // at rest, half the frame rate is plenty
    skip = !skip;
    if (!still && skip && !dirty && !scrolled && Math.abs(goal - shown) < 2) return;
    const dt = clamp((now - last) / 1000, 0, .05);
    last = now;
    lastY = scrollY;
    dirty = false;
    shown = still ? total : shown + (goal - shown) * (1 - Math.exp(-dt * 2.6));

    const top = clamp(scrollY - pad, 0, Math.max(0, Math.min(pageH, endY + 24) - viewH));
    canvas.style.transform = `translate3d(0, ${top}px, 0)`;
    ctx.clearRect(0, 0, viewW, viewH);
    if (!still) {
      const time = now / 1000, push = clamp(scrolled, -60, 60);
      folds.forEach((f, k) => { if (f.y > top - 120 && f.y < top + viewH + 120) simulate(k, time, push); });
    }
    paint(top);
  };

  const draw = () => { if (still) requestAnimationFrame(frame); };
  let queued;
  const rebuild = () => {
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(() => { if (desktop.matches) { build(); draw(); } });
  };

  const apply = () => {
    const on = desktop.matches;
    cancelAnimationFrame(loop);
    canvas.style.display = on ? '' : 'none';
    // lets the header turn clear at the top of the page, so the ribbon is seen leaving the logo
    document.documentElement.classList.toggle('ribbon-on', on);
    if (!on) return;
    build();
    loop = requestAnimationFrame(now => { last = now; frame(now); });
  };
  desktop.addEventListener('change', apply);
  apply();
  addEventListener('scroll', draw, { passive: true });
  // fonts, opened answers and window size all move the sections
  new ResizeObserver(rebuild).observe(document.body);
  addEventListener('resize', rebuild);
  document.fonts.ready.then(rebuild);
})();
