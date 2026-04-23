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
   FLOW METHOD — Scroll-driven active node
   ============================================ */
function initFlowMethod() {
  const steps   = document.querySelectorAll('.step-section');
  const nodes   = document.querySelectorAll('.flow-node');
  if (!steps.length || !nodes.length) return;

  const activate = (index) => {
    nodes.forEach((n, i) => n.classList.toggle('active', i === index));
  };

  activate(0);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = parseInt(e.target.dataset.step, 10);
        activate(idx);
      }
    });
  }, {
    rootMargin: '-40% 0px -40% 0px',
    threshold: 0
  });

  steps.forEach(s => observer.observe(s));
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
  initHeroCanvas();
  initFlowMethod();
  initContactForm();
});
