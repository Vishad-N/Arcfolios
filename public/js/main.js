(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mobile menu
  const burger = $('.burger'), menu = $('#menu');
  const setMenu = open => { burger.setAttribute('aria-expanded', open); menu.classList.toggle('open', open); };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
  addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));

  // Tabs: GOAL steps and industries
  $$('[role="tablist"]').forEach(list => {
    const tabs = $$('[role="tab"]', list);
    const select = tab => tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      $('#' + t.getAttribute('aria-controls')).hidden = !on;
    });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (!step) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
    select(tabs[0]);
  });

  // Industries dropdown: hover on a mouse, click or keyboard anywhere
  const drop = $('.drop'), dropBtn = $('.drop-btn');
  const setDrop = open => dropBtn.setAttribute('aria-expanded', open);
  dropBtn.addEventListener('click', () => setDrop(dropBtn.getAttribute('aria-expanded') !== 'true'));
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    drop.addEventListener('pointerenter', () => setDrop(true));
    drop.addEventListener('pointerleave', () => setDrop(false));
    dropBtn.addEventListener('click', e => e.detail && setDrop(true));
  }
  drop.addEventListener('focusout', e => drop.contains(e.relatedTarget) || setDrop(false));
  addEventListener('pointerdown', e => drop.contains(e.target) || setDrop(false));
  addEventListener('keydown', e => e.key === 'Escape' && setDrop(false));

  // Role highlight in the flow diagram
  const flow = $('.flow'), roles = $$('.roles button');
  roles.forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') !== 'true';
    roles.forEach(x => x.setAttribute('aria-pressed', on && x === b));
    if (on) flow.dataset.focus = b.dataset.role; else delete flow.dataset.focus;
  }));

  // Roadmap lamps: off until switched on
  $$('.switch-lamp').forEach(b => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-checked') !== 'true';
    b.setAttribute('aria-checked', on);
    b.closest('.lum').classList.toggle('off', !on);
  }));

  // Pain and gain board: list and pins select the same idea
  const pickIdea = i => {
    $$('.picks button').forEach(b => b.setAttribute('aria-pressed', b.dataset.i === i));
    $$('.pin').forEach(p => p.classList.toggle('sel', p.dataset.i === i));
    const pick = $(`.picks button[data-i="${i}"]`), read = $('.pg-read');
    $$('.painboard .tile').forEach(t => t.classList.toggle('lit', t.dataset.q === pick.dataset.q));
    $$('.pin').forEach(p => p.classList.toggle('up', $(`.picks button[data-i="${p.dataset.i}"]`).dataset.q === pick.dataset.q));
    // the route joins the feet of pins 1, 2, 3 and 5, so its points rise with their pins
    const [a, b, c, d] = [0, 1, 2, 4].map(n => $(`.pin[data-i="${n}"]`).classList.contains('up') ? 5 : 0);
    $('.painboard .route').style.d = `path("M202.8 ${96.1 - a}Q249 ${74 - (a + b) / 2} 295.2 ${98.6 - b}Q334 ${84 - (b + c) / 2} 356.8 ${190 - c}Q308 ${176 - (c + d) / 2} 260 ${275.4 - d}")`;
    $('b', read).textContent = $('span', pick).textContent;
    const where = { 'Start here': 'high gain, low pain', 'Plan it': 'high gain, high pain', 'Quick fixes': 'low gain, low pain', 'Leave for now': 'low gain, high pain' };
    $('span', read).textContent = `${pick.dataset.q}: ${where[pick.dataset.q]}`;
  };
  $$('.picks button, .pin').forEach(el => ['pointerenter', 'focus', 'click'].forEach(ev => el.addEventListener(ev, () => pickIdea(el.dataset.i))));
  if ($('.picks')) pickIdea('0');

  // Evidence: trace a finding back to its source
  $$('.ev-tabs button').forEach(b => b.addEventListener('click', () => {
    $$('.ev-tabs button').forEach(t => t.setAttribute('aria-pressed', t === b));
    $$('.ev-doc').forEach(d => d.classList.toggle('on', d.dataset.ev === b.dataset.ev));
  }));

  // Term icons turn toward the pointer
  if (matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
    $$('.lexicon li').forEach(li => {
      const spin = $('.spin', li);
      li.addEventListener('pointermove', e => {
        const r = li.getBoundingClientRect();
        spin.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 64}deg`);
        spin.style.setProperty('--rx', `${(.5 - (e.clientY - r.top) / r.height) * 36}deg`);
      });
      li.addEventListener('pointerleave', () => spin.removeAttribute('style'));
    });
  }

  // Portfolio View: filter and explain
  const rows = $$('tbody tr');
  const explain = tr => {
    rows.forEach(r => r.classList.toggle('on', r === tr));
    $('#why-score').textContent = $('b', tr).textContent;
    $('#why-text').textContent = tr.dataset.why;
  };
  rows.forEach(tr => tr.addEventListener('click', () => explain(tr)));
  const filters = $$('.filters button');
  filters.forEach(b => b.addEventListener('click', () => {
    filters.forEach(x => x.setAttribute('aria-pressed', x === b));
    rows.forEach(r => r.hidden = b.dataset.f !== 'all' && r.dataset.dept !== b.dataset.f);
    explain(rows.find(r => !r.hidden));
  }));

  // Scroll reveals
  if (!('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('.reveal, .draw:not(.joins .draw), .spark-arc').forEach(el => io.observe(el));

  const ease = 'cubic-bezier(.23,1,.32,1)';
  const enter = (els, gap = 40) => still || els.forEach((el, i) => el.animate(
    [{ opacity: 0, transform: 'translateY(6px)', filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
    { duration: 280, delay: i * gap, easing: ease, fill: 'backwards' }));

  // Nav lifts once the page moves
  const nav = $('#nav');
  const lift = () => nav.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', lift, { passive: true });
  lift();

  // Hero parallax: the drawing is unchanged, but its parts sit at different depths. Far parts barely
  // move, near parts move more, following the pointer and the scroll.
  const heroArt = $('.hero-stage svg');
  if (heroArt && !still) {
    const layers = [];
    const layer = (depth, ...parts) => {
      if (!parts[0]) return;
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      parts[0].before(g);
      g.append(...parts);
      layers.push([g, depth]);
    };
    const kids = [...heroArt.children].filter(el => el.tagName !== 'defs');
    const clock = $('.clock', heroArt), cast = $('.cast', heroArt), pile = $('.pile-3d', heroArt);
    const loose = kids.slice(kids.indexOf(cast) + 1, kids.indexOf(pile));
    const arrivals = $$('.arrive', heroArt), lens = $('.lens', heroArt);
    layer(-9, kids[0]);
    layer(-15, clock);
    layer(3, cast);
    layer(24, ...loose);
    layer(8, pile);
    arrivals.forEach((el, i) => layer(22 + i * 5, el));
    layer(44, lens);
    const backdrop = $('.bg-hero');
    if (backdrop) layers.push([backdrop, -22]);

    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const hero = $('.hero');
    let tx = 0, ty = 0, x = 0, y = 0, s = 0, frame = 0;
    const move = () => {
      const scrolled = Math.min(1, scrollY / hero.offsetHeight);
      x += (tx - x) * .09; y += (ty - y) * .09; s += (scrolled - s) * .16;
      layers.forEach(([el, d]) => el.style.translate = `${(x * d).toFixed(2)}px ${(y * d * .7 - s * d * 2.2).toFixed(2)}px`);
      frame = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(scrolled - s) > .002 ? requestAnimationFrame(move) : 0;
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(move); };
    hero.addEventListener('pointermove', e => {
      if (!fine.matches) return;
      tx = e.clientX / innerWidth * 2 - 1;
      ty = e.clientY / innerHeight * 2 - 1;
      wake();
    });
    hero.addEventListener('pointerleave', () => { tx = ty = 0; wake(); });
    addEventListener('scroll', wake, { passive: true });
    wake();
  }

  // Portfolio "why" panel fades to the newly picked idea
  rows.forEach(tr => tr.addEventListener('click', () => enter([$('.why')])));
  filters.forEach(b => b.addEventListener('click', () => enter(rows.filter(r => !r.hidden).concat($('.why')), 30)));

  // GOAL: the rail fills up to the chosen step
  const steps = $$('.stops button'), rail = $('.cuberail');
  const goTo = () => {
    if (!rail) return;
    const at = Math.max(0, steps.findIndex(b => b.getAttribute('aria-selected') === 'true'));
    steps.forEach((b, i) => b.classList.toggle('done', i < at));
    rail.style.setProperty('--go', at / (steps.length - 1));
  };
  steps.forEach(b => ['click', 'keyup'].forEach(ev => b.addEventListener(ev, goTo)));
  addEventListener('keyup', goTo);
  goTo();

  // GOAL: the button in a step panel opens the following step and keeps keyboard focus moving with it
  $$('.step-next').forEach(b => b.addEventListener('click', () => {
    const tab = document.getElementById(b.dataset.next);
    tab.click();
    $('.step-next', document.getElementById(tab.getAttribute('aria-controls'))).focus({ preventScroll: true });
  }));

  // Moving pulses on the two line diagrams
  if (!still) $$('.wires path.draw').forEach((p, i) => {
    const dot = p.cloneNode();
    dot.setAttribute('class', 'pulse');
    dot.removeAttribute('pathLength');
    dot.style.animationDelay = `${i * -0.8}s`;
    p.parentNode.append(dot);
  });

  // Things that react to scrolling into view: timeline dots, RFP ticks, meter numbers
  if ('IntersectionObserver' in window) {
    const once = (els, fn, margin = '0px 0px -12% 0px') => {
      const o = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        o.unobserve(e.target);
        fn(e.target);
      }), { rootMargin: margin });
      els.forEach(el => o.observe(el));
    };
    once($$('.timeline li'), li => li.classList.add('lit'), '0px 0px -22% 0px');
    const ticks = $('.rfp-grid .ticks');
    if (ticks) {
      ticks.classList.add('wait');
      once([ticks], el => el.classList.remove('wait'));
    }
    if (!still) once($$('.summary dd'), dd => {
      const text = dd.lastChild, to = parseInt(text.textContent, 10), t0 = performance.now();
      if (!to) return;
      const tick = t => {
        const k = Math.min(1, (t - t0) / 1200);
        text.textContent = Math.round(to * (1 - (1 - k) ** 3));
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  // Hero: pick an example idea, type its sentence, run its scores
  // Animated scenes rest while off screen
  $$('.backlog, .termway, .relay, .demo-shapes').forEach(scene => new IntersectionObserver(([e]) => scene.classList.toggle('paused', !e.isIntersecting)).observe(scene));
})();

// Phones: dots under the card rows that scroll sideways (see mobile.css).
document.querySelectorAll('.relay, ul.trust, .lumen-road').forEach(row => {
  const cards = [...row.children].filter(card => !card.matches('.wide')); // the wide card stays put
  const dots = document.createElement('div');
  dots.className = 'swipe-dots';
  dots.setAttribute('aria-hidden', 'true');
  cards.forEach(() => dots.appendChild(document.createElement('i')));
  row.after(dots);
  const mark = () => {
    const max = row.scrollWidth - row.clientWidth;
    const at = max > 0 ? Math.round(row.scrollLeft / max * (cards.length - 1)) : 0;
    [...dots.children].forEach((dot, i) => dot.classList.toggle('on', i === at));
  };
  row.addEventListener('scroll', mark, { passive: true });
  mark();
});
