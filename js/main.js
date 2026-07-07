/* ===== Mobile detection ===== */
const isMobile = window.matchMedia('(max-width: 768px)').matches
  || window.matchMedia('(hover: none) and (pointer: coarse)').matches;

/* ===== Cursor Glow ===== */
(function initCursorGlow() {
  const glow = document.getElementById('cursorGlow');
  if (!glow || isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let x = 0, y = 0;
  let cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
  }, { passive: true });

  function animate() {
    cx += (x - cx) * 0.08;
    cy += (y - cy) * 0.08;
    glow.style.left = cx + 'px';
    glow.style.top = cy + 'px';
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== Enhanced Particles with Mouse ===== */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -1000, y: -1000 };

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    const count = isMobile
      ? Math.min(35, Math.floor(window.innerWidth / 25))
      : Math.min(100, Math.floor(window.innerWidth / 12));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.8 + 0.4,
        pulse: Math.random() * Math.PI * 2,
      });
    }
  }

  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }, { passive: true });

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.pulse += 0.02;

      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150 * 0.02;
        p.vx -= (dx / dist) * force;
        p.vy -= (dy / dist) * force;
      }

      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.99;
      p.vy *= 0.99;

      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const alpha = 0.2 + Math.sin(p.pulse) * 0.15;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const ddx = p.x - q.x;
        const ddy = p.y - q.y;
        const d = Math.sqrt(ddx * ddx + ddy * ddy);

        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - d / 130)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  draw();

  window.addEventListener('resize', () => {
    resize();
    createParticles();
  });
})();

/* ===== Matrix Rain ===== */
(function initMatrix() {
  const canvas = document.getElementById('matrix');
  if (!canvas || isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.font = fontSize + 'px JetBrains Mono, monospace';

    for (let i = 0; i < columns.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, columns[i] * fontSize);

      if (columns[i] * fontSize > canvas.height && Math.random() > 0.975) {
        columns[i] = 0;
      }
      columns[i]++;
    }

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();

/* ===== Typewriter with Multiple Snippets ===== */
(function initTypewriter() {
  const el = document.getElementById('typewriter');
  const titleEl = document.getElementById('terminalTitle');
  if (!el) return;

  const snippets = [
    {
      file: 'main.go — DJI CODER',
      code: `package main

import (
    "fmt"
    "net/http"
)

func main() {
    fmt.Println("DJI CODER")
    http.HandleFunc("/", handler)
    http.ListenAndServe(":8080", nil)
}

func handler(w http.ResponseWriter, r *http.Request) {
    fmt.Fprintf(w, "Hello from Go!")
}`,
    },
    {
      file: 'limiter.go — rate-limiter',
      code: `type Limiter interface {
    Allow(key string) bool
    Wait(ctx context.Context) error
}

// Token Bucket algorithm
func NewTokenBucket(rate float64) Limiter {
    return &tokenBucket{rate: rate}
}`,
    },
    {
      file: 'portfolio.py — ML',
      code: `import torch
import numpy as np

class PortfolioAnalyzer:
    def sharpe_ratio(self, returns):
        return returns.mean() / returns.std()

    def rebalance(self, weights):
        return self.optimize(weights)`,
    },
  ];

  const keywords = ['package', 'import', 'func', 'type', 'return', 'nil', 'class', 'def', 'import', 'self', 'interface', 'struct', 'var', 'const'];
  const types = ['string', 'int', 'error', 'http', 'float64', 'bool', 'Limiter', 'Context'];

  function highlight(text) {
    let html = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    html = html.replace(/(".*?")/g, '<span style="color:#a8ff78">$1</span>');
    html = html.replace(/(\/\/.*)/g, '<span style="color:#546e7a">$1</span>');
    html = html.replace(/(#.*)/g, '<span style="color:#546e7a">$1</span>');

    keywords.forEach((kw) => {
      html = html.replace(new RegExp(`\\b(${kw})\\b`, 'g'), '<span style="color:#c792ea">$1</span>');
    });
    types.forEach((t) => {
      html = html.replace(new RegExp(`\\b(${t})\\b`, 'g'), '<span style="color:#82aaff">$1</span>');
    });
  return html;
  }

  let snippetIdx = 0;
  let charIdx = 0;
  let current = '';
  let deleting = false;

  function tick() {
    const snippet = snippets[snippetIdx];
    if (titleEl) titleEl.textContent = snippet.file;

    if (!deleting) {
      if (charIdx < snippet.code.length) {
        current += snippet.code[charIdx];
        el.innerHTML = highlight(current);
        charIdx++;
        setTimeout(tick, snippet.code[charIdx - 1] === '\n' ? 60 : 20 + Math.random() * 25);
      } else {
        setTimeout(() => { deleting = true; tick(); }, 4000);
      }
    } else {
      if (current.length > 0) {
        current = current.slice(0, -1);
        el.innerHTML = highlight(current);
        setTimeout(tick, 12);
      } else {
        deleting = false;
        charIdx = 0;
        snippetIdx = (snippetIdx + 1) % snippets.length;
        setTimeout(tick, 800);
      }
    }
  }

  setTimeout(tick, 1200);
})();

/* ===== 3D Tilt Effect ===== */
(function initTilt() {
  if (isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('[data-tilt]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(800px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
})();

/* ===== Magnetic Buttons ===== */
(function initMagnetic() {
  if (isMobile || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();

/* ===== Card Glow Follow Mouse ===== */
(function initCardGlow() {
  document.querySelectorAll('.about-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const glow = card.querySelector('.card-glow');
      if (!glow) return;
      glow.style.setProperty('--mx', ((e.clientX - rect.left) / rect.width * 100) + '%');
      glow.style.setProperty('--my', ((e.clientY - rect.top) / rect.height * 100) + '%');
    });
  });
})();

/* ===== Ripple on Contact Buttons ===== */
(function initRipple() {
  document.querySelectorAll('.ripple').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      btn.style.setProperty('--rx', ((e.clientX - rect.left) / rect.width * 100) + '%');
      btn.style.setProperty('--ry', ((e.clientY - rect.top) / rect.height * 100) + '%');
    });
  });
})();

/* ===== Text Scramble on Section Titles ===== */
(function initScramble() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789<>/{}';

  document.querySelectorAll('.scramble').forEach((el) => {
    const finalText = el.dataset.text || el.textContent;
    let scrambled = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !scrambled) {
          scrambled = true;
          let iteration = 0;
          const interval = setInterval(() => {
            el.textContent = finalText
              .split('')
              .map((char, i) => {
                if (char === ' ') return ' ';
                if (i < iteration) return finalText[i];
                return chars[Math.floor(Math.random() * chars.length)];
              })
              .join('');
            iteration += 0.5;
            if (iteration >= finalText.length) {
              clearInterval(interval);
              el.textContent = finalText;
            }
          }, 30);
          observer.unobserve(el);
        }
      });
    }, { threshold: 0.5 });

    observer.observe(el);
  });
})();

/* ===== Scroll Reveal ===== */
(function initReveal() {
  const elements = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => entry.target.classList.add('visible'), delay);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el, i) => {
    if (!el.dataset.delay) el.dataset.delay = (i % 3) * 120;
    observer.observe(el);
  });
})();

/* ===== Counter Animation ===== */
(function initCounters() {
  const counters = document.querySelectorAll('.metric-value');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 2200;
        const start = performance.now();

        function update(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 4);
          el.textContent = Math.floor(eased * target);
          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((c) => observer.observe(c));
})();

/* ===== Mobile Menu ===== */
(function initMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.getElementById('nav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.classList.toggle('active');
    toggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.classList.remove('active');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
})();

/* ===== Header Scroll ===== */
(function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  let lastY = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 50);
    header.style.transform = y > lastY && y > 120 ? 'translateY(-100%)' : 'translateY(0)';
    lastY = y;
  }, { passive: true });
})();

/* ===== Active Nav ===== */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav a');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          links.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
          });
        }
      });
    },
    { threshold: 0.25, rootMargin: '-15% 0px -55% 0px' }
  );

  sections.forEach((s) => observer.observe(s));
})();

/* ===== Parallax on Scroll ===== */
(function initParallax() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const avatar = document.querySelector('.avatar-wrap');
  const heroGlow = document.querySelector('.hero-glow');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (avatar && y < window.innerHeight) {
      avatar.style.transform = `translateY(${y * 0.15}px)`;
    }
    if (heroGlow) {
      heroGlow.style.transform = `translateX(-50%) translateY(${y * 0.1}px)`;
    }
  }, { passive: true });
})();

/* ===== Stagger Tag Animation ===== */
(function initTagFloat() {
  document.querySelectorAll('.stack-group').forEach((group) => {
    const tags = group.querySelectorAll('.tag-float');
    tags.forEach((tag, i) => {
      tag.style.transitionDelay = `${i * 30}ms`;
    });
  });
})();
