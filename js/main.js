/* ===== Mobile detection ===== */
const isMobile = window.matchMedia('(max-width: 768px)').matches
  || window.matchMedia('(hover: none) and (pointer: coarse)').matches;
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== Cleanup anim-in after finish ===== */
document.querySelectorAll('.anim-in').forEach((el) => {
  el.addEventListener('animationend', () => {
    el.classList.add('anim-in-done');
    el.style.willChange = 'auto';
  }, { once: true });
});

/* ===== Cursor Glow ===== */
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || isMobile || prefersReducedMotion) return;

  let x = 0, y = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
  }, { passive: true });

  function animate() {
    cx += (x - cx) * 0.1;
    cy += (y - cy) * 0.1;
    glow.style.left = cx + 'px';
    glow.style.top = cy + 'px';
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== Particles ===== */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let rafId;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createParticles() {
    const w = window.innerWidth;
    const count = isMobile
      ? Math.min(28, Math.floor(w / 28))
      : Math.min(80, Math.floor(w / 14));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.5 + 0.4,
      pulse: Math.random() * Math.PI * 2,
    }));
  }

  if (!isMobile) {
    document.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
  }

  function draw() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.pulse += 0.018;

      if (!isMobile) {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 140 && dist > 0) {
          const force = (140 - dist) / 140 * 0.018;
          p.vx -= (dx / dist) * force;
          p.vy -= (dy / dist) * force;
        }
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy *= 0.985;

      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      const alpha = 0.18 + Math.sin(p.pulse) * 0.12;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(255,255,255,${0.07 * (1 - d / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    rafId = requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(rafId);
    resize();
    createParticles();
    draw();
  });
})();

/* ===== Matrix Rain ===== */
(function initMatrix() {
  const canvas = document.getElementById('matrix');
  if (!canvas || isMobile || prefersReducedMotion) return;

  const ctx = canvas.getContext('2d');
  const chars = '01{}[]();=<>/go';
  let columns = [];
  const fontSize = 14;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Array(Math.floor(canvas.width / fontSize)).fill(0).map(() => Math.random() * -100);
  }

  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = fontSize + 'px JetBrains Mono, monospace';

    for (let i = 0; i < columns.length; i++) {
      ctx.fillText(chars[Math.floor(Math.random() * chars.length)], i * fontSize, columns[i] * fontSize);
      if (columns[i] * fontSize > canvas.height && Math.random() > 0.975) columns[i] = 0;
      columns[i]++;
    }
    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();

/* ===== Typewriter ===== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  const titleEl = document.getElementById('terminalTitle');
  if (!el) return;

  const snippets = [
    { file: 'main.go — DJI CODER', code: `package main\n\nimport (\n    "fmt"\n    "net/http"\n)\n\nfunc main() {\n    fmt.Println("DJI CODER")\n    http.HandleFunc("/", handler)\n    http.ListenAndServe(":8080", nil)\n}\n\nfunc handler(w http.ResponseWriter, r *http.Request) {\n    fmt.Fprintf(w, "Hello from Go!")\n}` },
    { file: 'limiter.go — rate-limiter', code: `type Limiter interface {\n    Allow(key string) bool\n    Wait(ctx context.Context) error\n}\n\nfunc NewTokenBucket(rate float64) Limiter {\n    return &tokenBucket{rate: rate}\n}` },
    { file: 'portfolio.py — ML', code: `import torch\nimport numpy as np\n\nclass PortfolioAnalyzer:\n    def sharpe_ratio(self, returns):\n        return returns.mean() / returns.std()` },
  ];

  const keywords = ['package', 'import', 'func', 'type', 'return', 'nil', 'class', 'def', 'self', 'interface', 'struct'];
  const types = ['string', 'int', 'error', 'http', 'float64', 'bool', 'Limiter', 'Context'];

  function highlight(text) {
    let html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    html = html.replace(/(".*?")/g, '<span class="syn-str">$1</span>');
    html = html.replace(/(\/\/.*|#.*)/g, '<span class="syn-cmt">$1</span>');
    keywords.forEach((kw) => { html = html.replace(new RegExp(`\\b(${kw})\\b`, 'g'), '<span class="syn-kw">$1</span>'); });
    types.forEach((t) => { html = html.replace(new RegExp(`\\b(${t})\\b`, 'g'), '<span class="syn-type">$1</span>'); });
    return html;
  }

  let snippetIdx = 0, charIdx = 0, current = '', deleting = false, timer;

  function tick() {
    const snippet = snippets[snippetIdx];
    if (titleEl) titleEl.textContent = snippet.file;

    if (!deleting) {
      if (charIdx < snippet.code.length) {
        current += snippet.code[charIdx++];
        el.innerHTML = highlight(current);
        timer = setTimeout(tick, snippet.code[charIdx - 1] === '\n' ? 50 : 18 + Math.random() * 20);
      } else {
        timer = setTimeout(() => { deleting = true; tick(); }, prefersReducedMotion ? 2000 : 3500);
      }
    } else if (current.length > 0) {
      current = current.slice(0, -1);
      el.innerHTML = highlight(current);
      timer = setTimeout(tick, 10);
    } else {
      deleting = false;
      charIdx = 0;
      snippetIdx = (snippetIdx + 1) % snippets.length;
      timer = setTimeout(tick, 600);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clearTimeout(timer);
    else if (!timer) tick();
  });

  timer = setTimeout(tick, prefersReducedMotion ? 0 : 1000);
})();

/* ===== Avatar tilt (only avatar) ===== */
(function initTilt() {
  if (isMobile || prefersReducedMotion) return;

  const el = document.querySelector('[data-tilt]');
  if (!el) return;

  el.addEventListener('mousemove', (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  });

  el.addEventListener('mouseleave', () => { el.style.transform = ''; });
})();

/* ===== Magnetic buttons (hero + contact only) ===== */
(function initMagnetic() {
  if (isMobile || prefersReducedMotion) return;

  document.querySelectorAll('.hero-actions .magnetic, .contact-btn.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.15;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.15;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
})();

/* ===== Card glow ===== */
(function initCardGlow() {
  if (isMobile) return;
  document.querySelectorAll('.about-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const glow = card.querySelector('.card-glow');
      if (!glow) return;
      glow.style.setProperty('--mx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
      glow.style.setProperty('--my', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
})();

/* ===== Ripple ===== */
(function initRipple() {
  document.querySelectorAll('.ripple').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--rx', `${((e.clientX - rect.left) / rect.width) * 100}%`);
      btn.style.setProperty('--ry', `${((e.clientY - rect.top) / rect.height) * 100}%`);
    });
  });
})();

/* ===== Scramble titles ===== */
(function initScramble() {
  if (prefersReducedMotion) {
    document.querySelectorAll('.scramble').forEach((el) => {
      el.textContent = el.dataset.text || el.textContent;
    });
    return;
  }

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

  function scrambleEl(el) {
    const finalText = el.dataset.text || el.textContent;
    if (!finalText || el.dataset.scrambled === '1') return;
    el.dataset.scrambled = '1';
    let iteration = 0;
    const interval = setInterval(() => {
      el.textContent = finalText.split('').map((char, i) => {
        if (char === ' ') return ' ';
        return i < iteration ? finalText[i] : chars[Math.floor(Math.random() * chars.length)];
      }).join('');
      iteration += 0.6;
      if (iteration >= finalText.length) {
        clearInterval(interval);
        el.textContent = finalText;
      }
    }, 28);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        scrambleEl(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.scramble').forEach((el) => observer.observe(el));

  document.addEventListener('langchange', (e) => {
    document.querySelectorAll('.scramble[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      const text = window.I18N?.t?.[e.detail.lang]?.[key];
      if (text) {
        el.dataset.text = text;
        el.dataset.scrambled = '';
        el.textContent = text;
      }
    });
  });
})();

/* ===== Scroll reveal — stagger per section ===== */
(function initReveal() {
  const groups = document.querySelectorAll('.about-grid, .stack-grid, .projects-list, .metrics, .section-header');

  groups.forEach((group) => {
    const items = group.querySelectorAll(':scope > .reveal, :scope > .about-card.reveal, :scope > .stack-group.reveal, :scope > .project-featured.reveal, :scope > .metric');
    items.forEach((el, i) => { el.dataset.delay = i * 90; });
  });

  document.querySelectorAll('.reveal').forEach((el) => {
    if (!el.dataset.delay) el.dataset.delay = 0;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay) || 0;
      setTimeout(() => entry.target.classList.add('visible'), delay);
      observer.unobserve(entry.target);
    });
  }, {
    threshold: isMobile ? 0.08 : 0.12,
    rootMargin: isMobile ? '0px 0px -20px 0px' : '0px 0px -40px 0px',
  });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

/* ===== Counters ===== */
(function initCounters() {
  const counters = document.querySelectorAll('.metric-value');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const start = performance.now();
      const duration = prefersReducedMotion ? 0 : 2000;

      function update(now) {
        const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        el.textContent = Math.floor(eased * target);
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.4 });
  counters.forEach((c) => observer.observe(c));
})();

/* ===== Mobile menu ===== */
(function initMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  const header = document.querySelector('.header');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isOpen);
    header?.classList.toggle('nav-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      header?.classList.remove('nav-open');
      document.body.style.overflow = '';
    });
  });
})();

/* ===== Header scroll ===== */
(function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 50);
    if (!header.classList.contains('nav-open')) {
      header.classList.toggle('header-hidden', y > lastY && y > 100);
    }
    lastY = y;
  }, { passive: true });
})();

/* ===== Active nav ===== */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        links.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-20% 0px -55% 0px' });

  sections.forEach((s) => observer.observe(s));
})();

/* ===== Parallax — separate layer from tilt ===== */
(function initParallax() {
  if (prefersReducedMotion) return;

  const parallax = document.querySelector('.avatar-parallax');
  const glows = document.querySelectorAll('.hero-glow');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (parallax && y < window.innerHeight * 1.2) {
      parallax.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
    }
    glows.forEach((g, i) => {
      if (y < window.innerHeight) {
        g.style.transform = `translate3d(0, ${y * (0.06 + i * 0.02)}px, 0) scale(1)`;
      }
    });
  }, { passive: true });
})();
