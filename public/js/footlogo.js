// The footer logo is formed by the arcs behind it: lines lift off the wave edges, bend into the outline
// of each letter, and hand over to the real logo, which is never redrawn or recoloured.
(() => {
  const foot = document.querySelector('.foot');
  const mark = foot?.querySelector('.sig-mark');
  const waves = foot?.querySelector('.foot-waves');
  if (!mark || !waves || !window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const SVG = 'http://www.w3.org/2000/svg';
  const N = 110; // points per line
  const edges = [...waves.querySelectorAll('.fw-edge')];
  const along = (path, from, to) => {
    const len = path.getTotalLength();
    return Array.from({ length: N }, (_, i) => path.getPointAtLength(len * (from + (to - from) * i / (N - 1))));
  };

  // every closed outline of the logo, as points in the logo's own coordinates
  const outlines = () => [...mark.querySelectorAll('path')].flatMap(path =>
    path.getAttribute('d').split(/(?=M)/).filter(d => d.trim()).map(d => {
      const piece = document.createElementNS(SVG, 'path');
      piece.setAttribute('d', d);
      mark.appendChild(piece);
      const points = along(piece, 0, 1);
      piece.remove();
      return { points, red: path.classList.contains('lc'), mid: points.reduce((s, p) => s + p.x, 0) / N };
    }));

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const form = () => {
    const layer = document.createElementNS(SVG, 'svg');
    layer.setAttribute('class', 'foot-strands');
    layer.setAttribute('aria-hidden', 'true');
    waves.after(layer);
    const shapes = outlines();
    const xs = shapes.map(s => s.mid), left = Math.min(...xs), span = Math.max(...xs) - left || 1;

    const strands = shapes.map((shape, i) => {
      // letters on the left grow out of the crimson waves, letters on the right out of the teal ones
      const side = (shape.mid - left) / span;
      const pool = edges.filter(e => e.classList.contains(side < .5 ? 'crim' : 'teal'));
      const edge = pool[i % pool.length];
      const start = .04 + (i % 5) * .09;
      const el = document.createElementNS(SVG, 'path');
      layer.appendChild(el);
      return {
        ...shape, el,
        source: along(edge, start, Math.min(1, start + .55)), // in the waves' 1280 x 720 space
        delay: Math.abs(side - .5) * 900 + (i % 3) * 90,
        from: side < .5 ? 'var(--crim)' : 'var(--accent-mid)',
        to: shape.red ? 'var(--crim)' : 'var(--white)'
      };
    });

    const DRAW = 700, MORPH = 2100;
    const begun = performance.now();
    const tick = now => {
      // on phones the waves are a band at the top, so measure them rather than the whole footer
      const box = foot.getBoundingClientRect(), art = waves.getBoundingClientRect(), m = mark.getScreenCTM();
      const sx = art.width / 1280, sy = art.height / 720, ox = art.left - box.left, oy = art.top - box.top;
      let done = 0;
      strands.forEach(s => {
        const t = now - begun - s.delay;
        const drawn = Math.max(0, Math.min(1, t / DRAW)); // first the arc lights up along the wave
        const k = ease(Math.max(0, Math.min(1, (t - DRAW * .7) / MORPH))); // then it bends into the letter
        const count = Math.max(2, Math.ceil(drawn * N));
        let d = '';
        for (let i = 0; i < count; i++) {
          const a = s.source[i], p = s.points[i];
          const bx = m.a * p.x + m.c * p.y + m.e - box.left, by = m.b * p.x + m.d * p.y + m.f - box.top;
          const ax = a.x * sx + ox, ay = a.y * sy + oy;
          const x = ax + (bx - ax) * k, y = ay + (by - ay) * k - Math.sin(k * Math.PI) * 40;
          d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
        }
        s.el.setAttribute('d', t <= 0 ? '' : d);
        s.el.style.stroke = `color-mix(in srgb, ${s.to} ${Math.round(k * 100)}%, ${s.from})`;
        if (k === 1) done++;
      });
      if (done < strands.length) return requestAnimationFrame(tick);
      // the real logo fades in under the finished lines, and the lines fade away
      mark.classList.remove('forming');
      layer.style.transition = 'opacity .8s';
      layer.style.opacity = '0';
      setTimeout(() => layer.remove(), 900);
    };
    requestAnimationFrame(tick);
  };

  mark.classList.add('forming');
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    form();
  }, { threshold: .55 });
  seen.observe(mark);
})();
