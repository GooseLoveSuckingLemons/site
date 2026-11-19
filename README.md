# Люмсберг — Официальный сайт автора

Статический сайт для презентации книг «НИКО» и «Пистаельский рубеж», новостей от автора Александра Люмсберг. Готов к деплою на **GitHub Pages** + **Cloudflare Pages**.

---
## 📁 Структура проекта

```
site/
├── index.html          # Главная страница (SPA с якорной навигацией)
├── css/
│   └── styles.css      # Полные стили (1463 строки)
├── js/
│   └── main.js         # Интерактивность (360 строк)
├── img/
│   ├── author.jpg      # Портрет автора (118 KB)
│   ├── author2.jpg     # Второй фото автора (176 KB)
│   ├── niko-cover.jpg  # Обложка книги НИКО (606 KB)
│   ├── pis-cover.png   # Обложка Пистаельского рубеж (783 KB)
│   └── book-cover.jpg  # Обложка книги (606 KB)
├── .nojekyll           # Отключает Jekyll на GitHub Pages
└── README.md           # Этот файл
```

---
## ✨ Особенности

- **Полностью статический** — HTML/CSS/JS, без бэкенда
- **Single Page Application** — навигация по якорям (`#books`, `#news`, `#about`, `#contact`)
- **Тёмная киберпанк-эстетика**: `#0a0a0f` фон, `#00d4aa` тиール акцент, `#0066ff` синий
- **Шрифты**: Inter (UI) + Playfair Display (заголовки) через Google Fonts
- **3D обложка книги** — CSS `preserve-3d`, `perspective`, параллакс на mousemove
- **IntersectionObserver** анимации — атрибуты `[data-reveal]` / класс `.reveal`
- **CSS Custom Properties** — дизайн-токены в `:root`
- **Модальное окно** — подписка на эксклюзивные материалы (доступно по `data-open-modal`)
- **Валидация форм** — email, контактная форма
- **Адаптивность** — mobile-first, брейкпойнты 480/768/1024/1280px

---
## 🚀 Деплой на GitHub Pages

### Вариант 1: Через настройки репозитория (простой)

1. Создайте репозиторий на GitHub (например: `lumsberg-site`)
2. Загрузите содержимое папки `site/` в корень репозитория:
   ```bash
   cd C:/Users/GooseLoveSuckLemons/Desktop/claudecode/niko/site
   git init
   git add .
   git commit -m "Initial commit: Люмсберг static site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/lumsberg-site.git
   git push -u origin main
   ```
3. В настройках репозитория: **Settings → Pages**
   - Source: `Deploy from a branch`
   - Branch: `main` / `(root)`
   - Save
4. Сайт будет доступен по адресу: `https://YOUR_USERNAME.github.io/lumsberg-site/`

> **Важно**: Файл `.nojekyll` в корне отключает обработку Jekyll — нужна для корректной работы путей к ресурсам.

### Вариант 2: GitHub Actions (автоматический)

Создайте `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: '.'
      - uses: actions/deploy-pages@v4
```

---
## ☁️ Деплой на Cloudflare Pages (рекомендуемый)

Cloudflare Pages даёт:
- **Глобальный CDN** (быстрее загрузки)
- **Кастомный домен** бесплатно
- **Автоматические превью** для каждого PR
- **Edge Functions** (если понадобится динамика)

### Шаги:

1. Зайдите на [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages**
2. **Create a project** → **Connect to Git** → выберите ваш GitHub репозиторий
3. Настройки сборки:
   - **Project name**: `lumsberg` (или любое)
   - **Production branch**: `main`
   - **Build command**: *(оставьте пустым — статический сайт)*
   - **Build output directory**: `/` (корень)
   - **Root directory**: `/` (если сайт в корне репо) или `/site` (если в подпапке)
4. **Save and Deploy**

После первого деплоя:
- Сайт будет на `https://lumsberg.pages.dev` (или ваш кастомный домен)
- Каждый `git push` в `main` автоматически пересобирает и деплоит

### Кастомный домен (опционально)

В Cloudflare Pages → **Custom domains** → **Add domain** → следуйте инструкциям (нужен доступ к DNS домена).

---
## 📝 Контент — соответствие рукописи

Все тексты сайта сверены с оригинальными рукописями:

| Элемент | Статус |
|---------|--------|
| Название книги (первая) | **«НИКО»** (без подзаголовка «Протокол Вознесения») |
| Название книги (вторая) | **«Пистаельский рубеж»** (FB2, docx доступны) |
| Город | **Броуксвил** (4 упоминания в НИКО, в Пистаельском руче — Вашингтон) |
| Кол-во глав (первая) | **24** (проверено: в рукописи 24 маркера ГЛАВА) |
| Кол-во глав (вторая) | **Фрагментарная** — ключевые сцены из Вашингтона |
| Отрывок (первая) | **Реальная Глава 1 «НИМБ»** |
| Отрывок (вторая) | **Начало истории Итана из FB2** |
| Персонажи (первая) | **Николос/Нико, Михаил Редиский, Костя, Лена** |
| Персонажи (вторая) | **Итан, Касторп (немец), бармены, случайные встречи** |
| Синопсис (первая) | Соответствует реальному сюжету (расторжение договора, авария, мир снов, крылья) |
| Синопсис (вторая) | Писательство, издательства, выбор, случайность, судьба |
| Новости | Анонсы обоих книг, релизы, мероприятия |
| Футер теги | #Люмсберг, #НИКО, #Пистаельский_рубеж |

---
## ♿ Доступность (a11y)

- Семантический HTML5 (`header`, `main`, `section`, `article`, `nav`, `footer`)
- ARIA атрибуты: `aria-labelledby`, `aria-modal`, `aria-label`, `role="dialog"`
- Фокус-менеджмент в модальном окне (Esc закрывает, Tab ловушка)
- `prefers-reduced-motion` — анимации отключаются при настройке ОС
- Контраст цветов соответствует WCAG AA
- `alt` / `aria-label` для всех изображений и интерактивных элементов

---
## 🎨 Кастомизация (CSS переменные)

Все ключевые значения в `:root` (`css/styles.css:1-50`):

```css
:root {
  --bg: #0a0a0f;           /* Основной фон */
  --bg-elevated: #11111a;  /* Поднятые поверхности */
  --fg: #f0f0f5;           /* Основной текст */
  --fg-muted: #888899;     /* Вторичный текст */
  --accent: #00d4aa;       /* Тиール — основной акцент */
  --accent-dim: #00b894;   /* Акцент при ховере */
  --accent-2: #0066ff;     /* Синий — вторичный акцент */
  --border: #1f1f2e;       /* Границы */
  --card: #14141f;         /* Карточки */
  --font-ui: 'Inter', sans-serif;
  --font-display: 'Playfair Display', serif;
  --space-1: 4px; ... --space-16: 64px;  /* Спейсинг */
  --radius-sm: 4px; --radius-md: 8px; --radius-lg: 16px; --radius-xl: 24px;
  --transition-fast: 150ms; --transition-base: 250ms; --transition-slow: 400ms;
}
```

Меняйте здесь — меняется весь сайт.

---
## 📦 Размер и производительность

| Ресурс | Размер |
|--------|--------|
| index.html | ~15 KB |
| css/styles.css | ~28 KB (гзип ~6 KB) |
| js/main.js | ~12 KB (гзип ~4 KB) |
| img/book-cover.jpg | 606 KB → **рекомендую оптимизировать до ~150 KB (WebP)** |
| img/author.jpg | 118 KB |
| img/author2.jpg | 176 KB |
| img/niko-cover.jpg | 606 KB |
| img/pis-cover.png | 783 KB |

**Совет**: Конвертируйте JPG в WebP/AVIF (например, через `sharp` или онлайн-конвертеры) — сэкономите 60-80% веса картинок.

---
## 🐛 Известные нюансы

1. **Формы не отправляются реально** — это статический сайт. Для реальной подписки нужен бэкенд (Netlify Forms, Formspree, Cloudflare Workers, свой API).
2. **Модалка показывает заглушку** — после «подписки» пишет «Проверьте почту». Реальная интеграция требует бэкенда.
3. **Картинки в `background-image`** — для SEO лучше использовать `<img>` с `alt`, но для дизайна 3D-обложки фоновые картинки удобнее.
4. **Нет sitemap.xml / robots.txt** — добавьте при необходимости для SEO.

---
## 📄 Лицензия

Контент (тексты, картинки) — авторские права Александра Люмсберга.
Код сайта — MIT (делайте что хотите).

---
## 🤝 Контакты

- Сайт: `https://lumsberg.pages.dev` (после деплоя)
- Репозиторий: `https://github.com/YOUR_USERNAME/lumsberg-site`
- Автор: Александр Люмсберг (lnpscoop@gmail.com, Instagram: gooselovesuckinglemons)
- Email: lnpscoop@gmail.com
- Instagram: gooselovesuckinglemons
- Telegram: @your_telegram

---
*Сделано с ♥ для читателей*