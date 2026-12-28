// The "how it works" flow as a sketch board: a pen draws each card and hand-off roughly, and the stroke
// settles into a clean shape. Visitors can also scribble on it.
// Vanilla port of the idea behind AI Sketch by @kokonutui (https://kokonutui.com), MIT licence.
(() => {
  const flow = document.querySelector('.flow');
  if (!flow || !window.ResizeObserver) return;

  const SVG = 'http://www.w3.org/2000/svg';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lanes = [...flow.querySelectorAll('.lane')];
  const labels = [...flow.querySelectorAll('.link-label')];
  const nodesOf = lane => [...lane.querySelectorAll('.node')];
  const titleOf = node => node.querySelector('b').textContent;

  const make = (tag, attrs, parent) => {
    const el = document.createElementNS(SVG, tag);
    for (const key in attrs) el.setAttribute(key, attrs[key]);
    if (parent) parent.appendChild(el);
    return el;
  };

  const ink = make('svg', { class: 'flow-ink', 'aria-hidden': 'true' });
  const notes = make('svg', { class: 'flow-notes', 'aria-hidden': 'true' });
  const pencil = make('path', { class: 'ink-pencil', d: 'M0 0l4-12L17-25l8 8L12-4z M4-12l8 8' });
  flow.prepend(ink);
  flow.append(notes);
  flow.classList.add('sketched');
  lanes.forEach(l => l.classList.remove('reveal'));

  /* geometry: every outline is a list of points, so a rough one can be bent into a clean one */
  const spaced = (points, step = 6) => {
    const out = [points[0]];
    for (let i = 1; i < points.length; i++) {
      const [ax, ay] = points[i - 1], [bx, by] = points[i];
      const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / step));
      for (let k = 1; k <= n; k++) out.push([ax + (bx - ax) * k / n, ay + (by - ay) * k / n]);
    }
    return out;
  };
  const rounded = (x, y, w, h, r = 12) => {
    const pts = [];
    [[x + w - r, y + r, -90], [x + w - r, y + h - r, 0], [x + r, y + h - r, 90], [x + r, y + r, 180]].forEach(([cx, cy, from]) => {
      for (let s = 0; s <= 5; s++) {
        const a = (from + s * 18) * Math.PI / 180;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
    });
    return spaced([[x + r, y], ...pts, [x + r, y]]);
  };
  // the unsteadiness of a hand: two slow waves and a fine one
  const wobble = (points, seed, size) => points.map(([x, y], i) => [
    x + Math.sin(i * .11 + seed) * size + Math.sin(i * .47 + seed) * .7,
    y + Math.cos(i * .09 + seed * 2) * size + Math.cos(i * .53 + seed) * .7
  ]);
  const path = (points, close) => 'M' + points.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (close ? 'Z' : '');

  // position inside the board, ignoring any transform on the way
  const box = el => {
    let x = 0, y = 0;
    for (let e = el; e && e !== flow; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };

  /* one stroke: traced by the pen, then settled */
  const strokes = new Map(); // lane -> [{rough, clean, el, ...}]
  const drawn = new Set();
  let seed = 0;

  const stroke = (lane, group, clean, opts = {}) => {
    const closed = !!opts.closed;
    const target = closed ? [...clean, ...clean.slice(1, 7)] : clean;
    const rough = wobble(target, ++seed * 1.7, opts.shake ?? 3);
    const el = make('path', { class: 'ink-line ' + (opts.cls || '') }, group);
    const s = { el, rough, target, clean, closed, then: opts.then, ms: opts.ms ?? 340, next: opts.next ?? 0 };
    strokes.get(lane).push(s);
    return s;
  };
  const finish = s => {
    s.el.setAttribute('d', path(s.clean, s.closed));
    s.el.classList.add('done');
    s.then?.();
  };

  const SETTLE = 130, STAGGER = 500; // ms
  const running = new Set();
  let frame = 0;
  const tick = now => {
    let tip = null;
    running.forEach(s => {
      const t = (now - s.from) / s.ms;
      if (t < 0) return;
      if (t < 1) { // tracing, slowing into the end
        const k = 1 - Math.pow(1 - t, 2);
        const n = Math.max(2, Math.ceil(k * s.rough.length));
        s.el.setAttribute('d', path(s.rough.slice(0, n)));
        tip = s.rough[n - 1];
        return;
      }
      const u = Math.min(1, (now - s.from - s.ms) / SETTLE); // settling, with a soft overshoot
      const k = 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2);
      s.el.setAttribute('d', path(s.rough.map((p, i) => [p[0] + (s.target[i][0] - p[0]) * k, p[1] + (s.target[i][1] - p[1]) * k])));
      if (u === 1) { running.delete(s); finish(s); }
    });
    if (tip) { pencil.setAttribute('transform', `translate(${tip[0]} ${tip[1]})`); notes.appendChild(pencil); }
    else pencil.remove();
    frame = running.size ? requestAnimationFrame(tick) : 0;
  };

  const play = (lane, wait = 0) => {
    drawn.add(lane);
    const list = strokes.get(lane);
    if (still) return list.forEach(finish);
    // box by box: each box starts once the one before it has settled
    let at = performance.now() + wait;
    nodesOf(lane).forEach(n => n.classList.remove('inked'));
    if (lane.label) lane.label.classList.remove('inked');
    list.forEach(s => {
      s.el.classList.remove('done');
      s.el.setAttribute('d', '');
      s.from = at;
      at += s.next;
      running.add(s);
    });
    if (!frame) frame = requestAnimationFrame(tick);
  };

  /* lay every shape out from where the real cards are */
  const build = () => {
    ink.textContent = '';
    strokes.clear();
    running.clear();
    seed = 0;
    const pattern = make('pattern', { id: 'ink-dither', width: 8, height: 8, patternUnits: 'userSpaceOnUse' }, make('defs', {}, ink));
    make('rect', { width: 2, height: 2 }, pattern);
    make('rect', { x: 4, y: 4, width: 2, height: 2 }, pattern);
    // wide = a whole lane fits on one row; phones use two columns, narrow tablets one
      const wide = lanes[1] && nodesOf(lanes[1]).length > 1 && box(nodesOf(lanes[1]).at(-1)).y === box(nodesOf(lanes[1])[0]).y;

    lanes.forEach((lane, li) => {
      strokes.set(lane, []);
      const nodes = nodesOf(lane);
      const group = make('g', { 'data-lanes': lane.dataset.lane }, ink);

      // the hand-off arriving from the lane above, with its label sitting on the line
      if (li) {
        const above = nodesOf(lanes[li - 1]);
        const from = box(!wide ? above.at(-1) : above.filter(n => !n.classList.contains('road') || li === 4).at(li === 3 ? 1 : -1));
        const to = box(wide ? nodes[0] : lane.querySelector('.lane-name'));
        if (!wide) to.x = (flow.clientWidth - to.w) / 2 - flow.clientLeft;
        const label = labels[li - 1];
        label.style.marginLeft = '0px';
        const l = box(label);
        const sx = from.x + from.w / 2, sy = from.y + from.h + 4, tx = to.x + to.w / 2, ty = to.y - 6;
        const mid = l.y + l.h / 2;
        const across = Math.abs(sx - tx) > 40;
        const centre = across ? (sx + tx) / 2 : tx + l.w / 2 + 14;
        label.style.marginLeft = Math.max(0, Math.min(flow.clientWidth - l.w - 16, centre - l.w / 2) - l.x) + 'px';
        const link = make('g', { 'data-lanes': lanes[li - 1].dataset.lane + ' ' + lane.dataset.lane }, ink);
        const cls = label.classList.contains('road') ? 'link road' : 'link';
        const route = across ? [[sx, sy], [sx, mid], [tx, mid], [tx, ty]] : [[sx, sy], [tx, ty]];
        lane.label = label;
        stroke(lane, link, spaced(route), { cls, shake: 1.6, ms: 300, next: 260 });
        stroke(lane, link, spaced([[tx - 6, ty - 8], [tx, ty], [tx + 6, ty - 8]], 3), { cls: cls + ' head', shake: .4, ms: 120, next: 40, then: () => label.classList.add('inked') });
      }

      nodes.forEach((node, i) => {
        const b = box(node);
        const road = node.classList.contains('road'), key = node.classList.contains('key');
        if (i) {
          const p = box(nodes[i - 1]);
          const row = Math.abs(p.y - b.y) < 2; // side by side
          const [a, z] = row ? [[p.x + p.w + 2, b.y + b.h / 2], [b.x - 3, b.y + b.h / 2]] : [[p.x + p.w / 2, p.y + p.h + 2], [b.x + b.w / 2, b.y - 3]];
          const turn = (p.y + p.h + b.y) / 2; // the next row starts in another column: go down, across, down
          const route = !row && Math.abs(a[0] - z[0]) > 2 ? [a, [a[0], turn], [z[0], turn], z] : [a, z];
          const cls = road ? 'link road' : 'link';
          const wing = row ? [[z[0] - 6, z[1] - 5], z, [z[0] - 6, z[1] + 5]] : [[z[0] - 5, z[1] - 6], z, [z[0] + 5, z[1] - 6]];
          stroke(lane, group, spaced(route), { cls, shake: 1, ms: 150, next: 120 });
          stroke(lane, group, spaced(wing, 2), { cls: cls + ' head', shake: .3, ms: 90 });
        }
        if (node.classList.contains('many')) // more sheets behind: many ideas, not one
          [8, 4].forEach(d => stroke(lane, group, rounded(b.x + d, b.y + d, b.w, b.h), { closed: true, cls: 'card', shake: 2, ms: 300 }));
        const outline = rounded(b.x, b.y, b.w, b.h);
        node.classList.remove('inked');
        const card = stroke(lane, group, outline, {
          closed: true, cls: 'card' + (road ? ' road' : '') + (key ? ' key' : ''), ms: 380, next: 480, then: () => node.classList.add('inked')
        });
        if (key) {
          stroke(lane, group, spaced([[b.x + 10, b.y + 3], [b.x + b.w - 10, b.y + 3]]), { cls: 'marker', shake: .8, ms: 200 });
        }
        node.onpointerenter = () => card.el.classList.add('hover');
        node.onpointerleave = () => card.el.classList.remove('hover');
      });
      if (drawn.has(lane)) strokes.get(lane).forEach(finish);
    });
  };

  let width = 0, height = 0;
  new ResizeObserver(() => {
    if (flow.clientWidth === width && flow.clientHeight === height) return;
    width = flow.clientWidth; height = flow.clientHeight;
    build();
    watch();
  }).observe(flow);

  /* draw the whole board, lane after lane, the first time it comes into view */
  const playAll = () => lanes.forEach((l, i) => play(l, i * STAGGER));
  let watcher;
  const watch = () => {
    watcher?.disconnect();
    if (drawn.size) return;
    if (!window.IntersectionObserver) return playAll();
    watcher = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watcher.disconnect();
      playAll();
    }, { rootMargin: '0px 0px -25% 0px' });
    watcher.observe(flow);
  };

  /* the bar under the board: the flow in words, and the drawing tools */
  const bar = document.createElement('div');
  bar.className = 'flow-bar';
  bar.innerHTML = '<p aria-live="polite"></p><button type="button" data-do="draw" aria-pressed="false">Draw on it</button>' +
    '<button type="button" data-do="clear" disabled>Clear</button><button type="button" data-do="replay">Sketch again</button>';
  flow.append(bar);
  const caption = bar.querySelector('p');
  const [pen, clear, replay] = bar.querySelectorAll('button');
  const say = () => {
    const role = flow.dataset.focus;
    const lane = lanes.find(l => l.dataset.lane === role);
    caption.textContent = lane ? nodesOf(lane).map(titleOf).join(' → ') : lanes.map(l => l.dataset.lane.replace(/^./, c => c.toUpperCase())).join(' → ');
  };
  say();
  // choosing a role re-sketches its path
  new MutationObserver(() => {
    say();
    const lane = lanes.find(l => l.dataset.lane === flow.dataset.focus);
    if (lane) play(lane);
  }).observe(flow, { attributeFilter: ['data-focus'] });
  replay.addEventListener('click', playAll);

  pen.addEventListener('click', () => {
    const on = pen.getAttribute('aria-pressed') !== 'true';
    pen.setAttribute('aria-pressed', on);
    flow.classList.toggle('drawing', on);
  });
  clear.addEventListener('click', () => {
    notes.querySelectorAll('.ink-note').forEach(n => n.remove());
    clear.disabled = true;
  });
  let note = null, points = [];
  const at = e => {
    const r = notes.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  notes.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    notes.setPointerCapture(e.pointerId);
    points = [at(e)];
    note = make('path', { class: 'ink-note' }, notes);
  });
  notes.addEventListener('pointermove', e => {
    if (!note) return;
    points.push(at(e));
    note.setAttribute('d', path(points));
    clear.disabled = false;
  });
  ['pointerup', 'pointercancel'].forEach(type => notes.addEventListener(type, () => note = null));
})();
