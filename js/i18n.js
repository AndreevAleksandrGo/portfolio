/* ===== Internationalization + IP Geo Detection ===== */
window.I18N = (function () {
  const STORAGE_KEY = 'dji-coder-lang';
  const RU_COUNTRIES = ['RU'];

  const t = {
    ru: {
      meta_description: 'DJI CODER — Backend-разработчик на Go. Сложные распределённые системы, микросервисы, Python ML.',
      nav_about: 'О себе',
      nav_stack: 'Стек',
      nav_projects: 'Проекты',
      nav_contact: 'Контакты',
      menu_label: 'Меню',
      hero_status: 'available for work',
      hero_desc: 'Проектирую и строю <strong>сложные распределённые системы</strong> на Go. Изучаю <strong>Python ML</strong> — от моделей до продакшн-пайплайнов.',
      btn_contact: 'Связаться',
      scroll: 'scroll',
      about_title: 'О себе',
      about_1_title: 'Высокая нагрузка',
      about_1_desc: 'Микросервисы, очереди, кэширование — системы, которые выдерживают миллионы RPS без компромиссов.',
      about_2_title: 'Архитектура',
      about_2_desc: 'Clean Architecture, DDD, event-driven. Код, который легко масштабировать и поддерживать годами.',
      about_3_title: 'Python ML',
      about_3_desc: 'PyTorch, scikit-learn, FastAPI для ML-сервисов. Интеграция моделей в Go-бэкенд через gRPC.',
      stack_title: 'Технологии',
      metric_1: 'проекта в проде',
      metric_2: 'технологий',
      metric_3: 'passion',
      projects_title: 'Проекты',
      p1_lang: 'Go · Library + Microservice',
      p1_covers: 'Алгоритмы · Concurrency · Middlewares · gRPC · Тесты',
      p1_desc: 'Сервис ограничения запросов. Встраивается как библиотека (middleware для HTTP/gRPC) или разворачивается как sidecar-контейнер. Поддерживает Token Bucket и Sliding Window.',
      p1_cta: 'Смотреть на GitHub →',
      p2_lang: 'Go · Clean Architecture',
      p2_title: 'Система бронирования',
      p2_covers: 'Архитектура · Транзакции · Message Broker · Docker',
      p2_desc: 'REST API для бронирования ресурсов — переговорок, билетов. При создании брони отправляется событие в Kafka/NATS для нотификации. Event-driven архитектура с чистым разделением слоёв.',
      p2_cta: 'Смотреть на GitHub →',
      p3_covers: 'Временные ряды · Агрегации · Аналитика · Ребалансировка',
      p3_desc: 'Агрегирует инвестиционные портфели из брокеров, бирж и ручного ввода. Рассчитывает метрики доходности и риска, визуализирует аллокацию активов. Сложная математика и аналитика в реальном времени — не просто CRUD.',
      p3_cta: 'Смотреть на GitHub →',
      contact_title: 'Давайте работать вместе',
      contact_desc: 'Открыт к интересным проектам, коллаборациям и обмену опытом.',
      footer_copy: '© 2026 · Built with Go mindset',
      mobile_cta: 'Связаться',
    },
    en: {
      meta_description: 'DJI CODER — Go backend engineer. Distributed systems, microservices, Python ML.',
      nav_about: 'About',
      nav_stack: 'Stack',
      nav_projects: 'Projects',
      nav_contact: 'Contact',
      menu_label: 'Menu',
      hero_status: 'available for work',
      hero_desc: 'I design and build <strong>complex distributed systems</strong> in Go. Exploring <strong>Python ML</strong> — from models to production pipelines.',
      btn_contact: 'Get in touch',
      scroll: 'scroll',
      about_title: 'About',
      about_1_title: 'High Load',
      about_1_desc: 'Microservices, queues, caching — systems that handle millions of RPS without compromise.',
      about_2_title: 'Architecture',
      about_2_desc: 'Clean Architecture, DDD, event-driven. Code that scales and stays maintainable for years.',
      about_3_title: 'Python ML',
      about_3_desc: 'PyTorch, scikit-learn, FastAPI for ML services. Integrating models into Go backends via gRPC.',
      stack_title: 'Technologies',
      metric_1: 'production projects',
      metric_2: 'technologies',
      metric_3: 'passion',
      projects_title: 'Projects',
      p1_lang: 'Go · Library + Microservice',
      p1_covers: 'Algorithms · Concurrency · Middlewares · gRPC · Tests',
      p1_desc: 'Rate limiting service. Embed as a library (HTTP/gRPC middleware) or deploy as a sidecar container. Supports Token Bucket and Sliding Window algorithms.',
      p1_cta: 'View on GitHub →',
      p2_lang: 'Go · Clean Architecture',
      p2_title: 'Booking System',
      p2_covers: 'Architecture · Transactions · Message Broker · Docker',
      p2_desc: 'REST API for resource booking — meeting rooms, tickets. On booking creation, events are published to Kafka/NATS for notifications. Event-driven architecture with clean layer separation.',
      p2_cta: 'View on GitHub →',
      p3_covers: 'Time Series · Aggregations · Analytics · Rebalancing',
      p3_desc: 'Aggregates investment portfolios from brokers, exchanges, and manual input. Calculates return and risk metrics, visualizes asset allocation. Complex math and real-time analytics — not just CRUD.',
      p3_cta: 'View on GitHub →',
      contact_title: "Let's work together",
      contact_desc: 'Open to interesting projects, collaborations, and knowledge sharing.',
      footer_copy: '© 2026 · Built with Go mindset',
      mobile_cta: 'Contact',
    },
  };

  let currentLang = 'ru';

  function applyLang(lang) {
    if (!t[lang]) lang = 'ru';
    currentLang = lang;
    document.documentElement.lang = lang;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t[lang].meta_description;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (!t[lang][key]) return;
      if (el.dataset.i18nHtml !== undefined || key === 'hero_desc') {
        el.innerHTML = t[lang][key];
      } else {
        el.textContent = t[lang][key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.dataset.i18nAria;
      if (t[lang][key]) el.setAttribute('aria-label', t[lang][key]);
    });

    document.querySelectorAll('.scramble').forEach((el) => {
      const key = el.dataset.i18n;
      if (key && t[lang][key]) {
        el.dataset.text = t[lang][key];
        if (!el.classList.contains('scramble-pending')) {
          el.textContent = t[lang][key];
        }
      }
    });

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
      btn.setAttribute('aria-pressed', btn.dataset.lang === lang);
    });

    localStorage.setItem(STORAGE_KEY, lang);
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
  }

  async function detectCountry() {
    const apis = [
      () => fetch('https://ipwho.is/').then((r) => r.json()).then((d) => d.country_code),
      () => fetch('https://ipapi.co/json/').then((r) => r.json()).then((d) => d.country_code),
      () => fetch('https://get.geojs.io/v1/ip/country.json').then((r) => r.json()).then((d) => d.country),
    ];

    for (const api of apis) {
      try {
        const code = await Promise.race([
          api(),
          new Promise((_, reject) => setTimeout(() => reject('timeout'), 4000)),
        ]);
        if (code) return code;
      } catch { /* try next */ }
    }
    return null;
  }

  async function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'ru' || saved === 'en') {
      applyLang(saved);
      document.body.classList.remove('lang-loading');
      return;
    }

    const browserLang = navigator.language || navigator.userLanguage || '';
    let lang = browserLang.startsWith('ru') ? 'ru' : 'en';

    try {
      const country = await detectCountry();
      if (country) {
        lang = RU_COUNTRIES.includes(country.toUpperCase()) ? 'ru' : 'en';
      }
    } catch { /* use browser fallback */ }

    applyLang(lang);
    document.body.classList.remove('lang-loading');
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });

    setTimeout(() => document.body.classList.remove('lang-loading'), 2500);
    init();
  });

  return { applyLang, getLang: () => currentLang, t };
})();
