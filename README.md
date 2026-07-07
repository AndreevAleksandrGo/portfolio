# DJI CODER — Portfolio

Сайт-карточка backend-разработчика. Статический HTML/CSS/JS, готов к публикации на GitHub Pages.

## Возможности

- Адаптивный дизайн для телефонов и планшетов
- Автоопределение языка по IP (RU → русский, остальные → английский)
- Ручное переключение RU / EN в шапке
- Нижняя панель быстрых действий на мобильных

---

## Как выложить на GitHub Pages (пошагово)

### Шаг 1. Создайте репозиторий на GitHub

1. Зайдите на [github.com](https://github.com) и войдите в аккаунт **AndreevAleksandrGo**
2. Нажмите **+** → **New repository**
3. Имя репозитория:
   - `AndreevAleksandrGo.github.io` — сайт будет на `https://andreevaleksandrgo.github.io/`
   - или `portfolio` — сайт будет на `https://andreevaleksandrgo.github.io/portfolio/`
4. Выберите **Public**
5. Нажмите **Create repository**

### Шаг 2. Загрузите файлы с компьютера

Откройте терминал в папке проекта и выполните:

```bash
cd C:\Users\Admin\OneDrive\Desktop\portfolio

git init
git add .
git commit -m "Add DJI CODER portfolio site"
git branch -M main
git remote add origin https://github.com/AndreevAleksandrGo/AndreevAleksandrGo.github.io.git
git push -u origin main
```

> Замените URL репозитория, если назвали его иначе (например `portfolio`).

При первом `git push` GitHub попросит авторизацию — войдите через браузер или Personal Access Token.

### Шаг 3. Включите GitHub Pages

1. Откройте репозиторий на GitHub
2. **Settings** → слева **Pages**
3. В разделе **Build and deployment**:
   - **Source**: Deploy from a branch
   - **Branch**: `main` → папка `/ (root)` → **Save**
4. Подождите 1–3 минуты — появится ссылка на сайт

### Шаг 4. Проверьте сайт

| Имя репозитория | Адрес сайта |
|---|---|
| `AndreevAleksandrGo.github.io` | https://andreevaleksandrgo.github.io |
| `portfolio` | https://andreevaleksandrgo.github.io/portfolio |

---

## Обновление сайта

После любых изменений в файлах:

```bash
git add .
git commit -m "Update portfolio"
git push
```

GitHub Pages обновится автоматически через 1–2 минуты.

---

## Локальный запуск

```bash
cd C:\Users\Admin\OneDrive\Desktop\portfolio
python -m http.server 8080
```

Откройте http://localhost:8080

Для проверки мобильной версии: F12 → иконка телефона (Device Toolbar) или откройте с телефона в той же Wi-Fi сети по IP компьютера.

---

## Язык сайта

1. **По IP** — при первом заходе определяется страна (API: ipwho.is, ipapi.co)
2. **RU** → русский, **остальные** → английский
3. **Кнопки RU / EN** — ручное переключение, выбор сохраняется в браузере
4. Если API недоступен — используется язык браузера

---

## Структура проекта

```
portfolio/
├── index.html
├── css/
│   ├── style.css      # Основные стили
│   └── mobile.css     # Мобильная адаптация
├── js/
│   ├── i18n.js        # Переводы + определение IP
│   └── main.js        # Анимации
├── assets/
│   └── avatar.png
└── README.md
```

## Стек

- HTML5, CSS3, Vanilla JS
- Шрифты: Syne, JetBrains Mono (Google Fonts)
- Без сборщиков — работает сразу на GitHub Pages
