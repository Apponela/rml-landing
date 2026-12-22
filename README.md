# RML landing page

Одностраничный адаптивный сайт RML (Rust Minecraft Launcher) — чистый HTML, CSS и JavaScript, без сборки.

- Лаунчер: <https://github.com/musdev13/rml>
- Релизы: <https://github.com/musdev13/rml/releases/latest>
- Официальная документация: <https://musdev13.github.io/rml/>

## Запуск

Открой `index.html` в браузере. Для локальной разработки можно запустить простой сервер из этой папки:

```bash
python3 -m http.server 8000
```

Затем открой `http://localhost:8000`.

## Публикация на GitHub Pages

Репозиторий раздаётся как статический сайт: Settings → Pages → источник `main`, ветка `/ (root)`. Все ссылки внутри уже указывают на реальные репозиторий, релизы и документацию лаунчера.

## Структура

- `index.html` — разметка: hero, возможности, загрузка, быстрый старт и карточки всех команд со ссылками на официальную документацию.
- `styles.css` — стили, адаптив под мобильные, анимации (reveal при скролле, параллакс hero, бегущая строка команд, shine на кнопках).
- `script.js` — мобильная навигация, RU/EN, scroll-spy, reveal-анимации, печатающийся терминал и кнопки копирования.
- `assets/hero-world.png` — фон главного экрана.
- `assets/logo-mark.png`, `assets/logo-word.png`, `assets/logo-lockup.png` — логотипы.
