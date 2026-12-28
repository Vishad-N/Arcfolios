// The six use cases of each industry as one cube: three rows that turn on their own, one use case per side.
// DOM + CSS 3D take on Originkit's Flip Cube (three staggered layers), so the text on each side stays real text.
(() => {
  if (!CSS.supports('transform-style', 'preserve-3d') || !window.ResizeObserver) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const el = (tag, cls, parent, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  };

  document.querySelectorAll('.industry .ideas').forEach(list => {
    const cases = [...list.querySelectorAll('li')].map(li => ({
      tag: li.querySelector('h4').textContent,
      said: li.querySelector('.said').textContent,
      does: li.querySelector('p:last-child').textContent
    }));
    if (cases.length !== 6) return;

    const root = el('div', 'uc');
    const picks = el('div', 'uc-picks', root);
    picks.setAttribute('role', 'group');
    picks.setAttribute('aria-label', 'Choose a use case');
    const stage = el('div', 'uc-stage', root);
    const scene = el('div', 'uc-scene', stage);
    const view = el('div', 'uc-view', scene);
    view.setAttribute('aria-hidden', 'true'); // the list below stays in the page for screen readers
    const cube = el('div', 'uc-cube', view);
    const arrows = el('div', 'uc-arrows', scene);
    const foot = el('div', 'uc-foot', stage);
    const hint = el('p', '', foot, 'Drag a row, or use its arrow, to mix and match.');
    hint.setAttribute('aria-live', 'polite');
    const align = el('button', 'uc-align', foot, 'Line the rows up');
    align.type = 'button';
    align.hidden = true;

    /* a side of the cube; `rows` says which of the three lines of text it carries */
    const face = (parent, side, i, rows) => {
      const f = el('div', `uc-face uc-${side} uc-c${i}`, parent);
      rows.forEach(r => {
        const band = el('div', `uc-band uc-r${r}`, f);
        if (r === 0) { el('span', 'uc-tag', band, cases[i].tag); el('span', 'uc-num', band, `${i + 1} of 6`); }
        if (r === 1) el('span', 'uc-said', band, cases[i].said);
        if (r === 2) el('span', 'uc-does', band, cases[i].does);
      });
    };
    const rows = [0, 1, 2].map(r => {
      const slab = el('div', `uc-slab uc-s${r}`, cube);
      ['front', 'right', 'back', 'left'].forEach((side, i) => face(slab, side, i, [r]));
      // the top of the top row and the underside of the bottom row carry the fifth and sixth cases
      if (r === 0) face(slab, 'top', 4, [0, 1, 2]); else el('div', 'uc-face uc-top uc-core', slab);
      if (r === 2) face(slab, 'bottom', 5, [0, 1, 2]); else el('div', 'uc-face uc-bottom uc-core', slab);
      return { slab, yaw: 0 };
    });

    let current = 0;
    const buttons = cases.map((c, i) => {
      const b = el('button', `uc-pick uc-c${i}`, picks);
      b.type = 'button';
      el('i', '', b);
      el('span', '', b, c.tag);
      b.addEventListener('click', () => show(i));
      return b;
    });

    const sideOf = yaw => ((Math.round(-yaw / 90) % 4) + 4) % 4;
    const tipped = () => current > 3;
    const paint = () => {
      rows.forEach(r => r.slab.style.setProperty('--yaw', r.yaw + 'deg'));
      cube.dataset.tip = current === 4 ? 'top' : current === 5 ? 'bottom' : '';
      const sides = rows.map(r => sideOf(r.yaw));
      const mixed = !tipped() && new Set(sides).size > 1;
      if (!mixed && !tipped()) current = sides[0];
      buttons.forEach((b, i) => b.setAttribute('aria-pressed', !mixed && i === current));
      align.hidden = !mixed;
      hint.textContent = mixed ? `Mixed up: ${sides.map(s => cases[s].tag).filter((t, i, a) => a.indexOf(t) === i).join(' + ')}.` : 'Drag a row, or use its arrow, to mix and match.';
    };
    // the equivalent of `angle` that is closest to where the row already is
    const near = (from, angle) => angle + Math.round((from - angle) / 360) * 360;
    const show = i => {
      const changed = i !== current;
      current = i;
      rows.forEach(r => {
        // sides: turn the short way. Top and bottom: each row goes once round while the cube tips over
        if (i < 4) r.yaw = near(r.yaw, -90 * i);
        else if (changed) r.yaw = near(r.yaw, 0) - 360;
      });
      paint();
    };
    const turn = (r, by) => {
      if (tipped()) { current = 0; rows.forEach(x => x.yaw = near(x.yaw, 0)); }
      rows[r].yaw += by;
      paint();
    };
    align.addEventListener('click', () => show(sideOf(rows[0].yaw)));

    rows.forEach((row, r) => {
      const b = el('button', 'uc-turn', arrows);
      b.type = 'button';
      b.setAttribute('aria-label', `Turn the ${['top', 'middle', 'bottom'][r]} row`);
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.2-5.1M19 3v4.5h-4.5"/></svg>';
      b.addEventListener('click', () => turn(r, -90));

      // drag one row by hand, then let it settle on the nearest side
      let from = null, base = 0;
      row.slab.addEventListener('pointerdown', e => {
        if (e.button !== 0 || tipped()) return;
        from = e.clientX; base = row.yaw;
        row.slab.setPointerCapture(e.pointerId);
        row.slab.classList.add('held');
      });
      row.slab.addEventListener('pointermove', e => {
        if (from === null) return;
        row.slab.style.setProperty('--yaw', base + (e.clientX - from) * .45 + 'deg');
      });
      const drop = e => {
        if (from === null) return;
        const moved = e.clientX - from;
        from = null;
        row.slab.classList.remove('held');
        // a short flick still counts as one turn
        const steps = Math.abs(moved) < 30 ? 0 : Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved) * .45 / 90));
        row.yaw = base + steps * 90;
        paint();
      };
      row.slab.addEventListener('pointerup', drop);
      row.slab.addEventListener('pointercancel', drop);
    });

    new ResizeObserver(() => {
      const w = stage.clientWidth;
      if (w) root.style.setProperty('--s', Math.round(Math.min(500, w < 420 ? w - 48 : w - 64)) + 'px');
    }).observe(stage);

    list.classList.add('uc-source');
    list.before(root);
    paint();

    // one flourish the first time it is seen: the rows spin round one after another
    if (!still && window.IntersectionObserver) {
      const seen = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        rows.forEach(r => r.yaw -= 360);
        paint();
      }, { threshold: .6 });
      seen.observe(scene);
    }
  });
})();
