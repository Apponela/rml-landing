<p align="center">
  <a href="https://apponela.github.io/rml-landing/"><img src="./.github/rml-banner.webp" width="100%" alt="RML · Rust Minecraft Launcher — открыть сайт"></a>
</p>

<p align="center">
  <strong><a href="https://apponela.github.io/rml-landing/">Открыть сайт</a></strong> ·
  <a href="https://apponela.github.io/rml-landing/#download">Скачать RML</a> ·
  <a href="https://apponela.github.io/rml-landing/#docs">Быстрый старт</a> ·
  <a href="https://musdev13.github.io/rml/">Документация RML</a>
</p>

# Сайт RML · Rust Minecraft Launcher

RML — лаунчер Minecraft на Rust. Им можно пользоваться в окне (открывается двойным кликом), в полноэкранном интерфейсе терминала (`rml tui`) или командами. На сайте можно скачать лаунчер, посмотреть на окно и TUI и найти примеры команд.

Здесь хранится код **сайта**. Если хочешь поиграть, скачай [готовый лаунчер](https://github.com/musdev13/rml/releases/latest). Клонировать этот репозиторий не нужно.

## Как пользоваться сайтом

1. Нажми **«Скачать RML»**. В [разделе загрузки](https://apponela.github.io/rml-landing/#download) выбери карточку **`rml`**. Рядом лежат `rmlib`, библиотека для разработчиков, и `rml-ingame.jar` — Java-агент игрового меню для других лаунчеров (в самом rml он уже есть).
2. Выбери **Windows** или **Linux**, затем вариант: `rml-gui` (окно), `rml-tui` (интерфейс в терминале), `rml-cli` (только команды) или `rml-all` (всё сразу). Команды есть в каждом. Для macOS есть [инструкция по сборке](https://musdev13.github.io/rml/pages/getting-started/installation/). Java для игры RML скачает сам.
3. Открой [«Документацию»](https://apponela.github.io/rml-landing/#docs). Кнопка **«Копировать»** в первом окне копирует примеры команд без символов `$`. Выполняй их по одной: они создадут сборку с Fabric и запустят её.
4. В разделах [GUI](https://apponela.github.io/rml-landing/#gui) и [TUI](https://apponela.github.io/rml-landing/#tui) показаны экраны `rml gui` и `rml tui`. Панель проседает под курсором; кнопки под ней переключают экраны.
5. В документации выбери карточку нужной команды и нажми **«Читать»**. Откроется страница документации с примерами и параметрами.

Язык можно переключить в шапке сайта. На телефоне разделы открываются через меню справа.

### Первый запуск

Чтобы открыть окно, запусти `rml-gui` или `rml-all` двойным кликом. На Linux сначала разреши запуск: `chmod +x rml-gui`. Если файловый менеджер не запускает программы, выполни `./rml-gui gui`.

Для команд в терминале переименуй скачанный файл в `rml` (на Windows — `rml.exe`). Когда команда `rml` доступна в терминале, выполни:

```sh
rml init
rml instance create fun --version 1.21.1 --ram 8G
rml run fun
```

Первая команда создаёт настройки, вторая — сборку `fun` с Minecraft 1.21.1, третья скачивает игру и Java и запускает её. Всё то же самое есть в окне и в `rml tui`, если они входят в твой вариант. `8G` задаёт объём памяти для Java. Его можно изменить или убрать параметр `--ram 8G`.

В окне [`paths.json`](https://apponela.github.io/rml-landing/#config-snippet) показано, где RML хранит файлы игры. Это пример конфигурации, а не команда для терминала. Если подходят стандартные папки, менять файл не нужно. [Подробнее о путях](https://musdev13.github.io/rml/pages/getting-started/init/).

<details>
<summary><strong>Как запустить сайт локально</strong></summary>

Сборка не нужна. Открой `index.html` в браузере или запусти сервер с Python 3:

```sh
git clone https://github.com/Apponela/rml-landing.git
cd rml-landing
python3 -m http.server 8080 --bind 127.0.0.1
```

Открой <http://127.0.0.1:8080/>. Чтобы остановить сервер, нажми `Ctrl+C`.

| Файл | Что в нём менять |
| --- | --- |
| `index.html` | Структура страницы, примеры команд и ссылки |
| `js/` | Переводы RU/UK/EN, данные GitHub, копирование и навигация |
| `css/styles.css` | Оформление, анимации и адаптацию под телефон |
| `js/tui-terminal.js` | Панели в разделах GUI и TUI: наклон под курсором и переключение экранов |
| `js/releases.js` | Версии, размеры и ссылки из релизов GitHub, выбор системы. Имена файлов: `rml-gui`, `rml-all`, `rml-tui`, `rml-cli` |
| `js/hero-title.js` | Титул из блоков (сборка, разлом по клику) и фразы рядом с ним; сами фразы — `splashes` в переводах |
| `js/achievements.js` | Достижения и окно со списком; названия и подсказки — `achievements` в переводах |
| `js/ground.js` | Земля над футером: блоки, руда и крипер |
| `js/sparks.js` | Пиксельные искры на фоне и по клику, свет под курсором на карточках |
| `<head>` в `index.html` | Описание для поисковиков и карточка ссылки для Telegram. Адрес сайта там указан полностью: при переезде его нужно заменить |
| `assets/` | Логотипы, фон сайта, снимки окна (`assets/gui/`) и TUI (`assets/tui/`) и картинка карточки `preview.jpg` |

Если GitHub API недоступен, сайт использует версии и ссылки из `index.html`. Для публикации на GitHub Pages выбери ветку `main` и папку `/ (root)`.

</details>

## Куда сообщить об ошибке

- [Проблема на сайте](https://github.com/Apponela/rml-landing/issues) — приложи ссылку на раздел, название браузера и скриншот.
- [Проблема с лаунчером](https://github.com/musdev13/rml/issues) — укажи версию RML, систему и текст ошибки без личных данных.

---

RML — неофициальная утилита для Minecraft. Проект не связан с Mojang Studios или Microsoft и не одобрен ими. Права на Minecraft и товарные знаки игры принадлежат Mojang Studios и Microsoft.
