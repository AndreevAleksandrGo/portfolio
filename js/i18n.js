const translations = {
 ru:{
  finish:'Материал и движение',chrome:'Кобальт',gold:'Розовое золото',jade:'Нефрит',motion:'Автовращение',model:'Модель',site:'Сайт',process:'Разбор',web:'Сайт с 3D',app:'Веб-приложение',
  nav_projects:'Проекты',nav_about:'О себе',nav_stack:'Стек',nav_contact:'Контакты',btn_contact:'Связаться',menu_label:'Меню',
  hero_status:'Открыт для проектов',hero_desc:'Создаю сайты с 3D-анимацией, веб-приложения и серверные сервисы на Go.',view:'Смотреть проекты',rotate:'Потяните, чтобы вращать',orbit:'Интерактивная 3D-скульптура. Вращайте стрелками, Home — сброс.',
  projects_title:'Проекты',vanta:'Сайт-концепт для финтех-платформы. При прокрутке сейф раскрывается и показывает путь платежа. В интерактивном демо можно проверить заявку и согласовать её.',visit:'Открыть сайт',case:'Разбор проекта',
  p1_desc:'Ограничение частоты запросов для HTTP и gRPC. Работает как библиотека или отдельный сервис. Поддерживает Token Bucket и Sliding Window.',
  p2_title:'Система бронирования',p2_desc:'REST API для бронирования ресурсов. После создания брони сервис отправляет событие в Kafka или NATS для уведомления пользователя.',
  p3_desc:'Анализ инвестиционного портфеля. Сервис объединяет данные из разных источников и рассчитывает доходность, риски и распределение активов.',
  about_title:'О себе',about_lead:'Разрабатываю веб-продукты целиком — от первого экрана до серверной логики.',
  about_body:'На фронтенде работаю с React и TypeScript. Для интерактивных сцен использую Three.js и Blender. На Go пишу API и микросервисы, настраиваю очереди сообщений и кэширование. Изучаю машинное обучение на Python.',
  stack_title:'Технологии',contact_title:'Обсудим проект?',contact_desc:'Выберите задачу, и я подготовлю начало сообщения. Дополните его в Telegram или по почте.'
 },
 en:{
  finish:'Material and motion',chrome:'Cobalt',gold:'Rose gold',jade:'Jade',motion:'Auto-rotate',model:'Model',site:'Website',process:'Making of',web:'3D website',app:'Web app',
  nav_projects:'Projects',nav_about:'About',nav_stack:'Stack',nav_contact:'Contact',btn_contact:'Get in touch',menu_label:'Menu',
  hero_status:'Available for work',hero_desc:'I build interactive 3D websites, web applications and backend services in Go.',view:'View projects',rotate:'Drag to rotate',orbit:'Interactive 3D sculpture. Rotate with arrow keys. Press Home to reset.',
  projects_title:'Projects',vanta:'A concept website for a fintech platform. Scroll to open the vault and follow a payment, then review and approve the request in the interactive demo.',visit:'Visit website',case:'Case study',
  p1_desc:'Rate limiting for HTTP and gRPC. Runs as a library or a standalone service with token bucket and sliding window algorithms.',
  p2_title:'Booking system',p2_desc:'A REST API for booking resources. Each reservation triggers an event in Kafka or NATS to notify the customer.',
  p3_desc:'An investment portfolio analyzer that brings data from multiple sources together to calculate returns, risk and asset allocation.',
  about_title:'About me',about_lead:'I develop web products from the first screen to the services behind it.',
  about_body:'I work with React and TypeScript on the frontend and use Three.js and Blender for interactive scenes. I build APIs and microservices in Go, including message queues and caching. I’m also studying machine learning with Python.',
  stack_title:'Tech stack',contact_title:'Have a project in mind?',contact_desc:'Choose a project to start a draft. Add the details in Telegram or by email.'
 }
}
const languageKey='dji-coder-lang'
function applyLanguage(lang){
 const t=translations[lang]
 document.documentElement.lang=lang
 document.querySelector('meta[name=description]').content='DJI CODER — '+t.hero_desc
 document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t[el.dataset.i18n]})
 document.querySelectorAll('[data-i18n-aria]').forEach(el=>el.setAttribute('aria-label',t[el.dataset.i18nAria]))
 document.querySelectorAll('.lang-btn').forEach(btn=>{
  const selected=btn.dataset.lang===lang
  btn.classList.toggle('active',selected)
  btn.setAttribute('aria-pressed',String(selected))
 })
}
let lang=navigator.language.startsWith('ru')?'ru':'en'
try{
 const saved=localStorage.getItem(languageKey)
 if(saved==='ru'||saved==='en')lang=saved
}catch{}
applyLanguage(lang)
document.querySelectorAll('.lang-btn').forEach(btn=>btn.addEventListener('click',()=>{
 applyLanguage(btn.dataset.lang)
 try{localStorage.setItem(languageKey,btn.dataset.lang)}catch{}
}))
