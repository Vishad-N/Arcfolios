// The dossier's clay object: one small PlayCanvas scene that shows a different soft model for each tab.
// The engine is fetched only when the section comes near. Without it, the flat clay tile in the page stays.
(() => {
  const host = document.querySelector('.folio-clay');
  const tabs = [...document.querySelectorAll('.folio-tabs [role="tab"]')];
  if (!host || !tabs.length || !window.IntersectionObserver) return;

  const ENGINE = 'https://cdn.jsdelivr.net/npm/playcanvas@1.77.0/build/playcanvas.min.js';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const current = () => Math.max(0, tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'));
  const number = host.querySelector('b');
  tabs.forEach((t, i) => ['click', 'keydown'].forEach(ev => t.addEventListener(ev, () => queueMicrotask(() => number.textContent = current() + 1))));

  const load = () => {
    const script = document.createElement('script');
    script.src = ENGINE;
    script.onload = () => { try { build(); } catch (e) { console.warn('clay scene unavailable', e); } };
    document.head.appendChild(script);
  };
  const near = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    near.disconnect();
    load();
  }, { rootMargin: '600px' });
  near.observe(host);

  function build() {
    const canvas = document.createElement('canvas');
    host.appendChild(canvas);
    const app = new pc.Application(canvas, { graphicsDeviceOptions: { alpha: true, antialias: true } });
    app.graphicsDevice.maxPixelRatio = Math.min(devicePixelRatio || 1, 2);
    app.setCanvasResolution(pc.RESOLUTION_AUTO);
    const size = () => app.setCanvasFillMode(pc.FILLMODE_NONE, host.clientWidth, host.clientHeight) || app.resizeCanvas(host.clientWidth, host.clientHeight);

    const camera = new pc.Entity();
    camera.addComponent('camera', { clearColor: new pc.Color(0, 0, 0, 0), fov: 30 });
    camera.setPosition(0, 0, 6.5);
    app.root.addChild(camera);
    app.scene.ambientLight = new pc.Color(.62, .61, .63);
    [[38, -34, .62], [10, 60, .2]].forEach(([x, y, intensity]) => {
      const lamp = new pc.Entity();
      lamp.addComponent('light', { type: 'directional', color: new pc.Color(1, .98, .96), intensity });
      lamp.setEulerAngles(x, y, 0);
      app.root.addChild(lamp);
    });

    // matte clay in the brand colours
    const css = getComputedStyle(document.documentElement);
    const clay = token => {
      const m = new pc.StandardMaterial();
      m.diffuse = new pc.Color().fromString(css.getPropertyValue(token).trim().replace(/^#(.)(.)(.)$/, '#$1$1$2$2$3$3')); // #fff after CSS minifying
      m.specular = new pc.Color(.05, .05, .05);
      m.gloss = .25;
      // a little self-light keeps the colours clear, the way soft clay reads under a studio lamp
      m.emissive = m.diffuse.clone();
      m.emissiveIntensity = token === '--white' ? .3 : .16;
      m.cull = pc.CULLFACE_NONE;
      m.update();
      return m;
    };
    const paint = { crim: clay('--crim'), accent: clay('--accent'), data: clay('--data'), char: clay('--char'), grey: clay('--grey'), white: clay('--white') };

    // a box with rounded edges: a sphere of the edge radius, pulled apart into eight corners
    const pillow = (w, h, d, r) => {
      const seg = 7, positions = [], normals = [], indices = [], lon = [], lat = [];
      for (let q = 0; q < 4; q++) for (let i = 0; i <= seg; i++) lon.push([(q + i / seg) * Math.PI / 2, q]);
      for (let half = 0; half < 2; half++) for (let i = 0; i <= seg; i++) lat.push([(half - 1 + i / seg) * Math.PI / 2, half ? 1 : -1]);
      const sx = [1, -1, -1, 1], sz = [1, 1, -1, -1];
      lat.forEach(([v, sy]) => lon.forEach(([u, q]) => {
        const n = [Math.cos(v) * Math.cos(u), Math.sin(v), Math.cos(v) * Math.sin(u)];
        positions.push(n[0] * r + sx[q] * (w / 2 - r), n[1] * r + sy * (h / 2 - r), n[2] * r + sz[q] * (d / 2 - r));
        normals.push(...n);
      }));
      const row = lon.length;
      for (let a = 0; a < lat.length - 1; a++) for (let b = 0; b < row; b++) {
        const c = a * row + b, e = a * row + (b + 1) % row;
        indices.push(c, c + row, e, e, c + row, e + row);
      }
      for (const base of [0, (lat.length - 1) * row]) for (let b = 1; b < row - 1; b++) indices.push(base, base + b, base + b + 1);
      return pc.createMesh(app.graphicsDevice, positions, { normals, indices });
    };

    const add = (group, mesh, material, x, y, z, tilt = 0) => {
      const e = new pc.Entity();
      e.addComponent('render', { meshInstances: [new pc.MeshInstance(mesh, material)] });
      e.setLocalPosition(x, y, z);
      e.setLocalEulerAngles(0, 0, tilt);
      group.addChild(e);
      return e;
    };
    const box = (group, material, w, h, d, x, y, z, tilt) => add(group, pillow(w, h, d, Math.min(w, h, d) * .48), material, x, y, z, tilt);
    const slab = (group, material, w, h, x, y, z, tilt) => add(group, pillow(w, h, .34, .16), material, x, y, z, tilt);
    const ball = (group, material, r, x, y, z) => add(group, pillow(r * 2, r * 2, r * 2, r * .999), material, x, y, z);

    const models = [
      // the write-up: one page
      g => {
        slab(g, paint.white, 1.9, 2.4, 0, 0, 0);
        box(g, paint.crim, 1.1, .2, .2, -.16, .7, .2);
        [.28, -.1, -.48].forEach(y => box(g, paint.grey, 1.35, .15, .16, -.03, y, .19));
        box(g, paint.accent, .8, .15, .16, -.31, -.86, .19);
      },
      // verdict and scores: the four scores as bars, at their real heights
      g => {
        slab(g, paint.white, 2.8, .24, 0, -1.12, 0);
        [62, 38, 84, 71].forEach((score, i) => {
          const h = score / 100 * 2.4;
          box(g, i === 2 ? paint.crim : paint.data, .46, h, .46, -.96 + i * .64, -.98 + h / 2, 0);
        });
      },
      // curated evidence: a magnifying glass
      g => {
        const ring = add(g, pc.createTorus(app.graphicsDevice, { tubeRadius: .2, ringRadius: .86, segments: 44, sides: 20 }), paint.crim, -.25, .3, 0);
        ring.setLocalEulerAngles(90, 0, 0);
        ball(g, paint.white, .28, -.55, .6, -.1);
        box(g, paint.char, .42, 1.25, .42, .72, -.7, 0, 45);
      },
      // the transcript: a question and an answer
      g => {
        slab(g, paint.char, 2, 1, -.35, .55, 0);
        ball(g, paint.char, .15, -1.15, -.05, 0);
        slab(g, paint.crim, 2, 1, .35, -.65, .35);
        ball(g, paint.crim, .15, 1.15, -1.25, .35);
        [-.35, 0, .35].forEach(x => ball(g, paint.white, .11, -.35 + x, .55, .22));
        [-.35, 0, .35].forEach(x => ball(g, paint.white, .11, .35 + x, -.65, .57));
      },
      // both drafts: the second page, with its changes marked
      g => {
        slab(g, paint.grey, 1.55, 2.1, -.55, .2, -.45, 9);
        slab(g, paint.white, 1.55, 2.1, .4, -.15, .1, -5);
        box(g, paint.char, .95, .14, .14, .36, .42, .3, -5);
        box(g, paint.accent, 1.05, .24, .16, .34, .02, .3, -5);
        box(g, paint.char, .8, .14, .14, .22, -.38, .3, -5);
        ball(g, paint.crim, .3, 1.1, -.95, .35);
      }
    ];
    const groups = models.map(make => {
      const g = new pc.Entity();
      app.root.addChild(g);
      make(g);
      g.enabled = false;
      return g;
    });

    let shown = -1, pop = 1, time = 0, lean = 0, aim = 0;
    const show = () => {
      const i = current();
      if (i === shown) return;
      if (groups[shown]) groups[shown].enabled = false;
      groups[shown = i].enabled = true;
      pop = still ? 1 : 0;
      app.renderNextFrame = true;
    };
    tabs.forEach(t => ['click', 'keydown'].forEach(ev => t.addEventListener(ev, () => queueMicrotask(show))));
    host.closest('.folio-stage').addEventListener('pointermove', e => {
      const r = host.getBoundingClientRect();
      aim = Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / r.width));
    });

    app.on('update', dt => {
      const g = groups[shown];
      if (!g) return;
      time += dt;
      pop = Math.min(1, pop + dt * 3);
      lean += (aim - lean) * Math.min(1, dt * 5);
      // ease out with a slight overshoot, like something soft settling
      const k = .9 + .1 * (1 + 2.2 * Math.pow(pop - 1, 3) + 1.2 * Math.pow(pop - 1, 2));
      g.setLocalScale(k, k, k);
      g.setLocalEulerAngles(still ? 8 : 8 + Math.sin(time * .9) * 3, still ? -18 : -18 + lean * 20 + Math.sin(time * .6) * 9, 0);
      g.setLocalPosition(0, still ? 0 : Math.sin(time * 1.3) * .07, 0);
    });

    size();
    show();
    // draw continuously only while the object is on screen
    app.autoRender = false;
    new IntersectionObserver(([entry]) => {
      app.autoRender = entry.isIntersecting && !still;
      app.renderNextFrame = true;
    }).observe(host);
    new ResizeObserver(() => { size(); app.renderNextFrame = true; }).observe(host);
    app.start();
    app.once('postrender', () => host.classList.add('live'));
    if (still) setTimeout(() => app.renderNextFrame = true, 100);
  }
})();
