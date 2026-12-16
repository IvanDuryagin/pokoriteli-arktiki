# Покорители Арктики

Статический лендинг настольной игры «Покорители Арктики» — стратегической игры для 2–6 игроков (60–90 минут, 14+). Нужно собрать экспедицию, пройти море и льды, водрузить флаг на Северном полюсе и доставить его в свой Порт.

Сайт опубликован на GitHub Pages: <https://ivanduryagin.github.io/pokoriteli-arktiki/>

## Технологии

- HTML5 (семантическая разметка, нативный `<dialog>` для галереи);
- CSS3 (переменные, `@font-face`, `prefers-color-scheme`, `prefers-reduced-motion`, медиазапросы);
- Vanilla JavaScript (ES5-синтаксис, IIFE, без сборщиков и зависимостей) — `script.js`;
- GitHub Pages (`.nojekyll`, `robots.txt`, `sitemap.xml`).

## Структура проекта

```text
pokoriteli-arktiki/
├── index.html                        # разметка лендинга, подключение style.css и script.js
├── style.css                         # стили: светлая/тёмная тема, адаптив
├── script.js                         # модалка галереи, бургер-меню, тема, активный пункт меню, прогресс скролла
├── README.md
├── struct.txt                        # карта файлов
├── .nojekyll                         # отключает Jekyll на GitHub Pages
├── robots.txt
├── sitemap.xml
├── googlea0d621d766b55184.html       # подтверждение прав в Google Search Console
├── files/
│   └── pravila-pokoriteli-arktiki.pdf  # правила игры (PDF)
├── fonts/
│   ├── Pobeda-Regular.woff2          # используется (400)
│   ├── Pobeda-Bold.woff2             # используется (700)
│   ├── Roboto-Black.woff2            # не используется
│   ├── Roboto-Light.woff2            # не используется
│   ├── Roboto-Medium.woff2           # не используется
│   ├── ubuntu.woff2                  # не используется
│   └── open-sans.woff2               # не используется
└── img/
    ├── hero-cover.webp               # фон hero
    ├── og-image.jpg                  # 1200×630, подготовлен для Open Graph, пока не подключён
    ├── favicon-32.png
    ├── favicon-180.png
    ├── gallery-scientist.webp        # карта специалиста «Учёный»
    ├── gallery-guide.webp            # карта специалиста «Проводник»
    ├── gallery-doctor.webp           # карта специалиста «Врач»
    ├── gallery-engineer.webp         # карта специалиста «Инженер»
    ├── gallery-data-fram.webp        # карта данных «Фрам»
    ├── gallery-data-norge.webp       # карта данных «Норге»
    ├── gallery-hex-pole.webp         # гекс «Северный полюс»
    ├── gallery-hex-aurora.webp       # гекс «Полярное сияние»
    ├── gallery-res-food.webp         # не используется
    ├── gallery-res-fuel.webp         # не используется
    ├── gallery-tool-compass.webp     # не используется
    └── gallery-tool-iceaxe.webp      # не используется
```

## Локальный запуск

Из корня проекта:

```bash
python -m http.server 8000
```

Откройте <http://localhost:8000/>. Страницу также можно открыть напрямую через `index.html` — все пути относительные.

## Возможности

- Адаптивная вёрстка (медиазапросы 980/900/860/768/600/480 px);
- переключение светлой/тёмной темы (`html.dark-mode`): выбор сохраняется в `localStorage` (`theme`), при первом входе учитывается `prefers-color-scheme`;
- бургер-меню на узких экранах (`aria-expanded`, `body.nav-open`);
- галерея: увеличенное изображение открывается в модальном окне `<dialog>` по клику на карточку; закрытие — по клику вне окна, кнопкой и клавишей Escape;
- индикатор прогресса прокрутки (`#scroll-progress`) и подсветка активного пункта меню (`aria-current="page"`);
- поддержка `prefers-reduced-motion`.

## Примечания и рекомендации

- `canonical` указывает на <https://ivanduryagin.github.io/pokoriteli-arktiki/>.
- Не используются шрифты `Roboto-Black.woff2`, `Roboto-Light.woff2`, `Roboto-Medium.woff2`, `ubuntu.woff2`, `open-sans.woff2`; подключены только `Pobeda-Regular.woff2` и `Pobeda-Bold.woff2`.
- Не используются изображения `gallery-res-food.webp`, `gallery-res-fuel.webp`, `gallery-tool-compass.webp`, `gallery-tool-iceaxe.webp`.
- `img/og-image.jpg` (1200×630) подготовлен, но Open Graph / Twitter Card мета-теги в `<head>` не добавлены. Рекомендуется добавить `og:title`, `og:description`, `og:image`, `og:url`, `og:type` и `twitter:card`.
- В CSS для заголовков и текста встречаются `font-weight: 900` и `300`, тогда как подключены только начертания Pobeda 400 и 700; браузер подставляет ближайшие. Рекомендуется подключить недостающие начертания или выровнять веса.
- Фактический формат файлов не совпадает с расширением: все `img/*.webp` и `img/og-image.jpg` — это PNG/JPEG (определяется по сигнатуре файла). Браузеры отображают их корректно, но для корректных заголовков `Content-Type` и экономии трафика рекомендуется конвертировать изображения в заявленные форматы (WebP/JPEG) либо переименовать файлы и обновить ссылки.
