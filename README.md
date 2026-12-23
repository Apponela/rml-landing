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

RML запускает Minecraft из терминала. На сайте можно скачать лаунчер, посмотреть примеры команд и узнать, как установить Fabric или NeoForge.

Здесь хранится код **сайта**. Если хочешь поиграть, скачай [готовый лаунчер](https://github.com/musdev13/rml/releases/latest). Клонировать этот репозиторий не нужно.

## Как пользоваться сайтом

1. Нажми **«Скачать RML»**. В [разделе загрузки](https://apponela.github.io/rml-landing/#download) выбери карточку **`rml`**. Рядом лежит `rmlib`, библиотека для разработчиков.
2. Выбери **Windows .exe** или **Linux-бинарь**. Для macOS есть [инструкция по сборке](https://musdev13.github.io/rml/pages/getting-started/installation/). Для игры понадобится подходящая версия Java.
3. Открой [«Документацию»](https://apponela.github.io/rml-landing/#docs). Кнопка **«Копировать»** в первом окне копирует примеры команд без символов `$`. Выполняй их по одной. Последняя строка показывает отдельный вариант запуска с Fabric.
4. Ниже выбери карточку нужной команды и нажми **«Читать»**. Откроется страница документации с примерами и параметрами.

Язык можно переключить в шапке сайта. На телефоне разделы открываются через меню справа.

### Первый запуск

Когда команда `rml` доступна в терминале, выполни:

```sh
rml init
rml versions install 1.21.1
rml run 1.21.1 --ram 8G
```

Первая команда создаёт настройки, вторая устанавливает Minecraft 1.21.1, третья запускает игру. `8G` задаёт объём памяти для Java. Его можно изменить или убрать параметр `--ram 8G`.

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
| `index.html` | Разделы, примеры команд, ссылки и исходный текст на русском |
| `script.js` | Переводы RU/EN, данные релизов с GitHub, копирование и навигацию |
| `styles.css` | Оформление, анимации и адаптацию под телефон |
| `assets/` | Логотипы и фон сайта |

Если GitHub API недоступен, сайт использует версии и ссылки из `index.html`. Для публикации на GitHub Pages выбери ветку `main` и папку `/ (root)`.

</details>

## Куда сообщить об ошибке

- [Проблема на сайте](https://github.com/Apponela/rml-landing/issues) — приложи ссылку на раздел, название браузера и скриншот.
- [Проблема с лаунчером](https://github.com/musdev13/rml/issues) — укажи версию RML, систему и текст ошибки без личных данных.

---

RML — неофициальная утилита для Minecraft. Проект не связан с Mojang Studios или Microsoft и не одобрен ими. Права на Minecraft и товарные знаки игры принадлежат Mojang Studios и Microsoft.
