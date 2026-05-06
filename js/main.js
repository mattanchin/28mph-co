/* ============================================
   NAVIGATION
   ============================================ */
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Active link
  const links = nav.querySelectorAll('.nav__link');
  const path = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href === path || (path === 'index.html' && href === '/') || href.includes(path)) {
      link.classList.add('active');
    }
  });
}

/* ============================================
   MOBILE MENU
   ============================================ */
function initMobileMenu() {
  const hamburger = document.querySelector('.nav__hamburger');
  const overlay   = document.querySelector('.nav__overlay');
  if (!hamburger || !overlay) return;

  let open = false;
  const toggle = () => {
    open = !open;
    hamburger.classList.toggle('open', open);
    overlay.style.display = open ? 'flex' : 'none';
    document.body.style.overflow = open ? 'hidden' : '';
    requestAnimationFrame(() => overlay.classList.toggle('open', open));
  };

  hamburger.addEventListener('click', toggle);
  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', toggle));
}

/* ============================================
   SCROLL ANIMATIONS (fade-up)
   ============================================ */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  els.forEach(el => observer.observe(el));
}

/* ============================================
   BELIEF STATEMENTS (About page)
   ============================================ */
function initBeliefs() {
  const beliefs = document.querySelectorAll('.belief');
  if (!beliefs.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      e.target.classList.toggle('visible', e.isIntersecting);
    });
  }, { threshold: 0.55 });

  beliefs.forEach(b => observer.observe(b));
}

/* ============================================
   HERO CANVAS — Manhattan Grid
   ============================================ */
function initHeroCanvas() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const GRID = 80;
  const SPEED = 8; // px/sec
  let startTime = null;
  let raf;

  const resize = () => {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  };

  const draw = (ts) => {
    if (!startTime) startTime = ts;
    const elapsed = ts - startTime;
    const offset  = (elapsed * SPEED / 1000) % GRID;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Grid lines
    ctx.strokeStyle = 'rgba(250,250,250,0.035)';
    ctx.lineWidth   = 1;

    // Vertical (drift left)
    for (let x = -offset; x < canvas.width + GRID; x += GRID) {
      ctx.beginPath();
      ctx.moveTo(Math.round(x) + 0.5, 0);
      ctx.lineTo(Math.round(x) + 0.5, canvas.height);
      ctx.stroke();
    }

    // Horizontal (static)
    for (let y = 0; y < canvas.height + GRID; y += GRID) {
      ctx.beginPath();
      ctx.moveTo(0, Math.round(y) + 0.5);
      ctx.lineTo(canvas.width, Math.round(y) + 0.5);
      ctx.stroke();
    }

    // Green avenue — travels right to left every 20s
    const period    = 20000;
    const progress  = (elapsed % period) / period;
    const avenueX   = canvas.width + GRID - progress * (canvas.width + GRID * 2);
    ctx.strokeStyle = 'rgba(24,177,133,0.07)';
    ctx.lineWidth   = 1.5;
    ctx.beginPath();
    ctx.moveTo(avenueX, 0);
    ctx.lineTo(avenueX, canvas.height);
    ctx.stroke();

    raf = requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener('resize', resize);
  raf = requestAnimationFrame(draw);

  // Pause when hidden
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
    } else {
      startTime = null;
      raf = requestAnimationFrame(draw);
    }
  });
}

/* ============================================
   SECTION-LABEL FLASH — pulse green on first viewport entry
   ============================================ */
function initLabelFlash() {
  const labels = document.querySelectorAll('.section-label');
  if (!labels.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting && !e.target.dataset.flashed) {
        e.target.dataset.flashed = '1';
        e.target.classList.add('flashed');
        observer.unobserve(e.target);
      }
    });
  }, { rootMargin: '-20% 0px -20% 0px', threshold: 0 });

  labels.forEach((l) => observer.observe(l));
}

/* ============================================
   SCROLL HAIRLINE — right-edge progress indicator
   ============================================ */
function initScrollHairline() {
  if (window.matchMedia('(max-width: 640px)').matches) return;

  const rail = document.createElement('div');
  rail.className = 'scroll-rail';
  rail.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('div');
  fill.className = 'scroll-rail__fill';
  rail.appendChild(fill);
  document.body.appendChild(rail);

  let pending = false;
  const update = () => {
    pending = false;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.max(0, Math.min(1, window.scrollY / max)) : 0;
    fill.style.transform = `scaleY(${progress.toFixed(4)})`;
  };
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
}

/* ============================================
   KINETIC HEADLINE — per-char weight ripple
   ============================================ */
function initKineticHeadline() {
  const el = document.querySelector('[data-kinetic]');
  if (!el) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Walk the text content and re-emit each character as a span,
  // preserving <br> (and any inline element children) intact.
  const chars = [];
  const wrap = (node) => {
    const out = document.createDocumentFragment();
    node.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.nodeValue;
        for (const ch of text) {
          if (ch === ' ') {
            out.appendChild(document.createTextNode(' '));
          } else {
            const sp = document.createElement('span');
            sp.className = 'kchar';
            sp.textContent = ch;
            chars.push(sp);
            out.appendChild(sp);
          }
        }
      } else {
        // Pass through <br> and similar
        out.appendChild(child.cloneNode(true));
      }
    });
    return out;
  };

  const replacement = wrap(el);
  el.innerHTML = '';
  el.appendChild(replacement);

  if (reduce) {
    chars.forEach((c) => c.classList.add('lit'));
    return;
  }

  // Stagger
  const STAGGER = 32;
  const START   = 250;
  chars.forEach((c, i) => {
    setTimeout(() => c.classList.add('lit'), START + STAGGER * i);
  });
}

/* ============================================
   GREEN-WAVE HERO — 5 stoplight cascade on load
   ============================================ */
function initGreenWave() {
  const heroContent = document.querySelector('.hero__content');
  if (!heroContent) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SIGNAL = `
    <div class="signal" aria-hidden="true">
      <svg viewBox="0 0 30 56" class="signal__svg">
        <rect x="13" y="50" width="4" height="6" fill="currentColor" class="signal__stand"/>
        <rect x="2" y="4" width="26" height="46" rx="4" class="signal__housing"
              fill="rgba(15,15,15,0.5)" stroke="currentColor" stroke-width="1"/>
        <rect x="7" y="0" width="16" height="4" rx="2" fill="currentColor" class="signal__cap"/>
        <circle cx="15" cy="15" r="5" class="signal__light signal__light--red"/>
        <circle cx="15" cy="27" r="5" class="signal__light signal__light--yellow"/>
        <circle cx="15" cy="39" r="5" class="signal__light signal__light--green"/>
      </svg>
    </div>
  `;

  const wave = document.createElement('div');
  wave.className = 'green-wave';
  wave.setAttribute('aria-hidden', 'true');
  wave.innerHTML = SIGNAL.repeat(5);
  heroContent.insertBefore(wave, heroContent.firstChild);

  const signals = wave.querySelectorAll('.signal');

  if (reduce) {
    signals.forEach((s) => s.classList.add('lit-green'));
    return;
  }

  // Cascade timing (each signal: red → yellow → green)
  const START   = 750;  // post-load delay so eyebrow/headline animations breathe first
  const STAGGER = 320;  // ms between adjacent signals
  const R_TO_Y  = 220;  // dwell on red before yellow
  const Y_TO_G  = 220;  // dwell on yellow before green

  signals.forEach((sig, i) => {
    const t0 = START + STAGGER * i;
    setTimeout(() => sig.classList.add('lit-red'), t0);
    setTimeout(() => {
      sig.classList.remove('lit-red');
      sig.classList.add('lit-yellow');
    }, t0 + R_TO_Y);
    setTimeout(() => {
      sig.classList.remove('lit-yellow');
      sig.classList.add('lit-green');
    }, t0 + R_TO_Y + Y_TO_G);
  });
}

/* ============================================
   FLOW METHOD — Horizontal map, traveling green light
   ============================================ */
function initFlowMethod() {
  const map        = document.querySelector('.flow-map--horizontal');
  const steps      = Array.from(document.querySelectorAll('.step-section'));
  const nodes      = Array.from(document.querySelectorAll('.flow-map--horizontal .flow-node'));
  const cursor     = document.querySelector('.flow-map__cursor');
  const progressEl = document.querySelector('[data-progress]');
  if (!map || !steps.length || !nodes.length || !cursor) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Where on the road each signal sits — set on each node via data-pos
  const positions = nodes.map((n) => parseFloat(n.dataset.pos || '0'));

  // Brightness lookahead: signal starts to glow when cursor is within 14% of it.
  // Tighter = more "snap"; looser = wave-like anticipation.
  const LOOKAHEAD = 0.14;

  // Compute scroll progress through the steps section.
  // 0 = first step at viewport reference, 1 = last step at viewport reference.
  const computeProgress = () => {
    const refY = window.innerHeight * 0.55; // a notch below center reads better with the sticky map up top
    const centers = steps.map((s) => {
      const r = s.getBoundingClientRect();
      return r.top + r.height / 2;
    });

    if (refY <= centers[0]) return 0;
    if (refY >= centers[centers.length - 1]) return 1;

    for (let i = 0; i < centers.length - 1; i++) {
      if (refY >= centers[i] && refY <= centers[i + 1]) {
        const within = (refY - centers[i]) / (centers[i + 1] - centers[i]);
        return (i + within) / (centers.length - 1);
      }
    }
    return 0;
  };

  const setCursor = (progress) => {
    // Translate the [0..1] progress into a CSS percentage that lines up with
    // the signal centers. The .flow-map__track has 15px padding on each side
    // (= half-signal width), and the row uses justify-content: space-between,
    // so signal centers are at: 15px + (track_inner_width * pos_i).
    // Easiest: use percentage of the .flow-map__row, then nudge with calc.
    const trackPad = 15;
    const trackEl  = cursor.parentElement;
    const trackW   = trackEl.clientWidth;
    if (trackW <= trackPad * 2) return;
    const innerW   = trackW - trackPad * 2;
    const px       = trackPad + innerW * progress;
    cursor.style.left = px.toFixed(2) + 'px';
  };

  const update = () => {
    const progress = computeProgress();
    setCursor(progress);

    // Per-signal brightness — once cursor passes, signal stays at 1.0
    let activeIdx = 0;
    let bestDist  = Infinity;
    nodes.forEach((node, i) => {
      const pos = positions[i];
      let lit;
      if (progress >= pos) {
        lit = 1;
      } else {
        const dist = pos - progress;
        lit = Math.max(0, 1 - dist / LOOKAHEAD);
      }
      node.style.setProperty('--lit', lit.toFixed(3));
      node.toggleAttribute('data-lit', lit > 0.05);

      // Track which signal the cursor is closest to → active label
      const d = Math.abs(pos - progress);
      if (d < bestDist) { bestDist = d; activeIdx = i; }
    });

    nodes.forEach((n, i) => n.toggleAttribute('data-active', i === activeIdx));
    if (progressEl) {
      progressEl.textContent = String(activeIdx + 1).padStart(2, '0') + ' / 0' + nodes.length;
    }
  };

  if (reduce) {
    nodes.forEach((n) => {
      n.style.setProperty('--lit', '1');
      n.toggleAttribute('data-lit', true);
    });
    setCursor(1);
    if (progressEl) progressEl.textContent = '0' + nodes.length + ' / 0' + nodes.length;
    return;
  }

  // rAF scroll loop (cheaper than full rAF when the section is off-screen)
  let pending = false;
  const schedule = () => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      update();
    });
  };

  update();
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
}

/* ============================================
   SPEEDOMETER — scroll-velocity → mph dial
   ============================================ */
function initSpeedometer() {
  if (window.matchMedia('(max-width: 768px)').matches) return;

  const navInner = document.querySelector('.nav__inner');
  const navLogo  = navInner && navInner.querySelector('.nav__logo');
  if (!navInner || !navLogo) return;

  const FLOW_MPH    = 28;   // brand anchor + display ceiling
  const MAX_DIAL    = 56;   // arc 100% maps to 56 — keeps 28 at exactly 12 o'clock
  const PX_PER_MPH  = 2;    // 28 mph ≈ 56 px/sec — comfortable read-pace scroll
  const FLOW_BAND   = 3;    // raw mph within 28 ± 3 = "in flow" (uses raw, not capped)
  const SMOOTH      = 0.18; // EMA factor for velocity
  const IDLE_DECAY  = 0.88; // per-frame decay when no scroll input

  const dialSize    = 88;
  const cx          = dialSize / 2;
  const cy          = dialSize / 2;
  const r           = 36;
  const startAngle  = 225;  // 7-8 o'clock
  const sweep       = 270;  // 270° clockwise to 4-5 o'clock — 12 o'clock is midpoint

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Geometry helpers (angles measured clockwise from 12 o'clock)
  const polar = (deg) => {
    const rad = (deg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
  };
  const start = polar(startAngle);
  const end   = polar(startAngle + sweep);
  const arcD  = `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} ` +
                `A ${r} ${r} 0 1 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;

  // Tick at FLOW_MPH (28) → mapped against MAX_DIAL (56) → 50% of arc → 12 o'clock.
  const flowAngle = startAngle + (FLOW_MPH / MAX_DIAL) * sweep;
  const tickRad   = (flowAngle - 90) * Math.PI / 180;
  const tickInner = { x: cx + 30 * Math.cos(tickRad), y: cy + 30 * Math.sin(tickRad) };
  const tickOuter = { x: cx + 42 * Math.cos(tickRad), y: cy + 42 * Math.sin(tickRad) };

  // Build DOM
  const el = document.createElement('div');
  el.className = 'speedo';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `
    <svg class="speedo__dial" viewBox="0 0 ${dialSize} ${dialSize}">
      <path class="speedo__arc-bg"   d="${arcD}" pathLength="100"></path>
      <path class="speedo__arc-fill" d="${arcD}" pathLength="100"
            stroke-dasharray="100 100" stroke-dashoffset="100"></path>
      <line class="speedo__tick"
            x1="${tickInner.x.toFixed(2)}" y1="${tickInner.y.toFixed(2)}"
            x2="${tickOuter.x.toFixed(2)}" y2="${tickOuter.y.toFixed(2)}"></line>
    </svg>
    <span class="speedo__num">00</span>
  `;

  // Wrap the existing logo + the new speedo in a brand group on the nav's left side.
  const brandGroup = document.createElement('div');
  brandGroup.className = 'nav__brand-group';
  navLogo.parentNode.insertBefore(brandGroup, navLogo);
  brandGroup.appendChild(navLogo);
  brandGroup.appendChild(el);

  const numEl  = el.querySelector('.speedo__num');
  const fillEl = el.querySelector('.speedo__arc-fill');

  const arcOffsetForMph = (mph) =>
    100 - (Math.min(FLOW_MPH, mph) / MAX_DIAL) * 100;

  // Reduced-motion: park at 28, stop.
  if (reduce) {
    numEl.textContent = String(FLOW_MPH).padStart(2, '0');
    fillEl.style.strokeDashoffset = String(arcOffsetForMph(FLOW_MPH));
    el.classList.add('in-flow', 'ready');
    return;
  }

  let lastY        = window.scrollY;
  let lastT        = performance.now();
  let velocity     = 0;   // smoothed px/sec
  let displayedMph = 0;
  let lastScrollT  = lastT;

  const tick = (t) => {
    const dt = (t - lastT) / 1000;
    lastT = t;

    const y    = window.scrollY;
    const dy   = Math.abs(y - lastY);
    lastY = y;

    if (dt > 0) {
      if (dy > 0) {
        const instant = dy / dt;
        velocity = velocity + (instant - velocity) * SMOOTH;
        lastScrollT = t;
      } else if (t - lastScrollT > 120) {
        velocity *= IDLE_DECAY;
        if (velocity < 1) velocity = 0;
      }
    }

    const rawMph    = velocity / PX_PER_MPH;          // uncapped — used for "in flow" detection
    const targetMph = Math.min(FLOW_MPH, rawMph);     // capped at 28 for display
    displayedMph   += (targetMph - displayedMph) * 0.25;

    const shown = Math.round(displayedMph);
    numEl.textContent = String(shown).padStart(2, '0');
    fillEl.style.strokeDashoffset = arcOffsetForMph(displayedMph).toFixed(2);

    // "In flow" = raw scroll velocity is at the 28 mph window.
    // Spam-scrolling pegs the dial at 28 but rawMph blows past the band → no green.
    const inFlow = rawMph >= FLOW_MPH - FLOW_BAND && rawMph <= FLOW_MPH + FLOW_BAND;
    el.classList.toggle('in-flow', inFlow);

    requestAnimationFrame(tick);
  };

  setTimeout(() => el.classList.add('ready'), 250);
  requestAnimationFrame(tick);
}

/* ============================================
   CONTACT FORM (basic)
   ============================================ */
function initContactForm() {
  const form = document.querySelector('.form');
  if (!form) return;
  const success = document.querySelector('.form__success');

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (success) {
      form.style.display = 'none';
      success.style.display = 'block';
    }
  });
}

/* ============================================
   INIT
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initMobileMenu();
  initScrollAnimations();
  initBeliefs();
  initScrollHairline();
  initLabelFlash();
  initKineticHeadline();
  initGreenWave();
  initFlowMethod();
  initContactForm();
  initSpeedometer();
});
