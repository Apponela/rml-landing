const translations = {
  ru: {
    chooseLanguage: "Выбрать язык", openMenu: "Открыть меню", closeMenu: "Закрыть меню",
    navHome: "Главная", navFeatures: "Возможности", navDownload: "Скачать", navDocs: "Документация", navDevelopment: "Разработка",
    heroSubtitle: "Универсальный лаунчер для Minecraft", downloadRml: "Скачать RML",
    featuresEyebrow: "RML / ВОЗМОЖНОСТИ", featuresTitle: "Всё необходимое для запуска Minecraft", featuresLead: "Один лаунчер в терминале — версии, модлоадеры, аккаунты и моды без лишнего шума.",
    feat1Title: "Игра и модлоадеры", feat1Text: "Vanilla, Fabric и NeoForge: установка и запуск одной командой.",
    feat2Title: "Аккаунты и профили", feat2Text: "Microsoft по device code и Ely.by; сохранённый профиль подхватывается при запуске.",
    feat3Title: "Modrinth из CLI", feat3Text: "Поиск и установка модов, модпаков, шейдеров и датапаков — прямо из терминала.",
    feat4Title: "Ресурсы под контролем", feat4Text: "Список модов и ресурспаков, enable/disable, lock-снапшоты хешей SHA-1.",
    feat5Title: "Java подберётся сама", feat5Text: "Нужная версия Java ставится при установке игры, рантаймы видны в одном списке.",
    feat6Title: "Лёгкий и открытый", feat6Text: "CLI на Rust поверх библиотеки rmlib, лицензия MIT, разработка — на GitHub.",
    downloadEyebrow: "RML / ЗАГРУЗКА", downloadTitle: "Готов начать?", downloadLead: "Скачай лаунчер или библиотеку — версии и ссылки подтягиваются из GitHub API с последнего релиза.",
    dlLinux: "Linux-бинарь", dlWindows: "Windows .exe",
    downloadNote: "Нужна JRE/JDK подходящей версии. macOS: сборка из исходников — cargo build --release.",
    rmlCardDesc: "CLI-лаунчер для Minecraft: готовые бинари для Windows и Linux, исходный код и документация.",
    rmlibCardDesc: "Библиотека с логикой лаунчера на Rust — на ней построен сам rml. Для Linux: librmlib.so и заголовочный файл.",
    downloadRmlib: "Скачать rmlib", repoLink: "Репозиторий", allReleases: "Все релизы",
    docsEyebrow: "RML / ДОКУМЕНТАЦИЯ", docsTitle: "Быстрый старт и документация", docsLead: "Выполняй команды по одной в терминале, чтобы подготовить и запустить ванильную версию Minecraft.",
    openDocs: "Вся документация", copyBtn: "Копировать", copyDone: "Скопировано ✓", copyFailed: "Не удалось",
    step1Title: "Скачай бинарь", step1Text: "Готовая сборка для Windows и Linux лежит в Releases; для macOS — сборка из исходников. Нужна JRE/JDK.",
    step2Title: "Инициализируй", step2Text: "rml init создаст paths.json и каталоги ~/rml — assets, libs, versions, auth и runtime.",
    step3Title: "Установи версию", step3Text: "Команда скачает клиент, библиотеки, ассеты и нужную этой версии Java.",
    step4Title: "Запускайся", step4Text: "Игра стартует одной командой; никнейм, Ely.by, Fabric и память — флагами rml run.",
    configContext: "после rml init",
    commandsTitle: "Все команды", readDocs: "Читать",
    cmdInstall: "Готовые бинари Windows/Linux, требования к Java и сборка из исходников.",
    cmdInit: "Первый запуск: paths.json и каталоги assets, libs, versions, auth, runtime.",
    cmdVersions: "Список версий Mojang и установка клиента, библиотек, ассетов и Java.",
    cmdRun: "Запуск игры: RAM, профили, инстансы, Fabric/NeoForge, свои JVM-аргументы.",
    cmdJava: "Список, установка и ремонт рантаймов Java: Mojang, Adoptium, OpenJDK.",
    cmdLoginMs: "Вход в Microsoft-аккаунт по device code, сохранение профиля и refresh токена.",
    cmdLoginEly: "Ely.by: вход по логину или через браузер, патч Authlib, скины и профиль.",
    cmdFabric: "Список и установка версий Fabric Loader под нужную версию игры.",
    cmdNeoforge: "Список и установка версий NeoForge под нужную версию игры.",
    cmdModrinth: "Поиск и установка модов, модпаков, шейдеров и датапаков из каталога Modrinth.",
    cmdResmanMods: "Список установленных модов, enable/disable/toggle и lock-снапшоты хешей.",
    cmdResmanPacks: "Управление установленными ресурс-паками: список и переключение состояния.",
    cmdVerify: "Проверка целостности версии по хешам манифестов и ремонт флагами --repair.",
    cmdCompletions: "Динамические подсказки для bash, zsh и fish: версии игры и рантаймы Java.",
    noticeTitle: "RML — неофициальная утилита для запуска Minecraft.",
    noticeText: "Все права на Minecraft и товарные знаки игры принадлежат Mojang Studios и Microsoft. RML не связан с этими компаниями и не одобрен ими.",
    footerReleases: "Релизы", backTop: "Наверх ↑"
  },
  en: {
    chooseLanguage: "Choose language", openMenu: "Open menu", closeMenu: "Close menu",
    navHome: "Home", navFeatures: "Features", navDownload: "Download", navDocs: "Documentation", navDevelopment: "Development",
    heroSubtitle: "A universal launcher for Minecraft", downloadRml: "Download RML",
    featuresEyebrow: "RML / FEATURES", featuresTitle: "Everything you need to launch Minecraft", featuresLead: "One launcher in your terminal — versions, modloaders, accounts and mods, zero clutter.",
    feat1Title: "Game + modloaders in one command", feat1Text: "Vanilla, Fabric and NeoForge: install and launch with a single command.",
    feat2Title: "Accounts & profiles", feat2Text: "Microsoft via device code and Ely.by; a saved profile is picked up automatically at launch.",
    feat3Title: "Modrinth from the CLI", feat3Text: "Search and install mods, modpacks, shaders and datapacks — right from your terminal.",
    feat4Title: "Resources under control", feat4Text: "List mods and resource packs, enable/disable them, snapshot SHA-1 locks of what's installed.",
    feat5Title: "Java picks itself", feat5Text: "The Java version your game needs is installed with the game; list all runtimes in one place.",
    feat6Title: "Lightweight & open", feat6Text: "A Rust CLI built on the rmlib library, MIT licensed, developed openly on GitHub.",
    downloadEyebrow: "RML / DOWNLOAD", downloadTitle: "Ready to get started?", downloadLead: "Download the launcher or the library — versions and links are fetched live from the GitHub API latest release.",
    dlLinux: "Linux binary", dlWindows: "Windows .exe",
    downloadNote: "Requires a suitable JRE/JDK. macOS: build from source with cargo build --release.",
    rmlCardDesc: "The Minecraft CLI launcher: pre-built binaries for Windows and Linux, source code and documentation.",
    rmlibCardDesc: "The Rust library with the launcher logic that rml itself is built on. For Linux: librmlib.so and the header file.",
    downloadRmlib: "Download rmlib", repoLink: "Repository", allReleases: "All releases",
    docsEyebrow: "RML / DOCUMENTATION", docsTitle: "Quick start & documentation", docsLead: "Run the commands one at a time in your terminal to set up and launch vanilla Minecraft.",
    openDocs: "Full documentation", copyBtn: "Copy", copyDone: "Copied ✓", copyFailed: "Copy failed",
    step1Title: "Download the binary", step1Text: "Pre-built binaries for Windows and Linux are in Releases; macOS builds from source. A JRE/JDK is required.",
    step2Title: "Initialize", step2Text: "rml init creates paths.json and the ~/rml directories — assets, libs, versions, auth and runtime.",
    step3Title: "Install a version", step3Text: "The command downloads the client, libraries, assets and the Java this version needs.",
    step4Title: "Launch", step4Text: "The game starts with one command; username, Ely.by, Fabric and memory are all rml run flags.",
    configContext: "after rml init",
    commandsTitle: "All commands", readDocs: "Read",
    cmdInstall: "Pre-built Windows/Linux binaries, Java requirements and building from source.",
    cmdInit: "First launch: paths.json and the assets, libs, versions, auth, runtime directories.",
    cmdVersions: "Browse Mojang versions and install the client, libraries, assets and Java.",
    cmdRun: "Launch the game: RAM, profiles, instances, Fabric/NeoForge, custom JVM args.",
    cmdJava: "List, install and repair Java runtimes: Mojang, Adoptium, OpenJDK.",
    cmdLoginMs: "Sign in to a Microsoft account via device code, save a profile and refresh the token.",
    cmdLoginEly: "Ely.by: sign in with a login or through the browser, Authlib patch, skins and profiles.",
    cmdFabric: "List and install Fabric Loader versions for your Minecraft version.",
    cmdNeoforge: "List and install NeoForge versions for your Minecraft version.",
    cmdModrinth: "Search and install mods, modpacks, shaders and datapacks from the Modrinth catalog.",
    cmdResmanMods: "List installed mods, enable/disable/toggle them and snapshot hashes with locks.",
    cmdResmanPacks: "Manage installed resource packs: list them and toggle their state.",
    cmdVerify: "Check a version's integrity against manifest hashes and repair it with --repair.",
    cmdCompletions: "Dynamic completions for bash, zsh and fish: game versions and Java runtimes.",
    noticeTitle: "RML is an unofficial utility for launching Minecraft.",
    noticeText: "Mojang Studios and Microsoft own all rights to Minecraft and its trademarks. RML is not approved by or associated with either company.",
    footerReleases: "Releases", backTop: "Back to top ↑"
  }
};

const languageSelect = document.querySelector("#language");
const languageToggle = document.querySelector("#language-toggle");
const languageLabel = languageToggle.querySelector(".language-current");
const languageMenu = document.querySelector("#language-menu");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

document.querySelector("#year").textContent = new Date().getFullYear();

let currentLang = "ru";

/* GitHub API: latest rml / rmlib release info (hardcoded defaults stay if fetch fails) */
const releaseState = { rml: null, rmlib: null };
function shortVersion(tag) { return (tag || "").split("-")[0]; }
function formatReleaseDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(currentLang === "ru" ? "ru-RU" : "en-US", { day: "numeric", month: "short", year: "numeric" });
  } catch (e) { return ""; }
}
function formatSize(bytes) {
  if (!bytes && bytes !== 0) return "";
  return bytes >= 1048576 ? `${(bytes / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}
function applyAssetLink(linkId, sizeId, asset) {
  if (!asset) return;
  const link = document.querySelector(linkId);
  if (link) link.href = asset.browser_download_url;
  const size = document.querySelector(sizeId);
  if (size) size.textContent = `· ${formatSize(asset.size)}`;
}
function renderReleaseMetas() {
  const rml = releaseState.rml;
  if (rml) {
    const version = document.querySelector("#rml-version");
    if (version) version.textContent = shortVersion(rml.tag_name);
    const heroVersion = document.querySelector("#release-version");
    if (heroVersion) heroVersion.textContent = shortVersion(rml.tag_name);
    const meta = document.querySelector("#rml-release-meta");
    if (meta) meta.textContent = `${rml.name} · ${formatReleaseDate(rml.published_at)}`;
    const btn = document.querySelector("#rml-download-btn");
    if (btn) btn.href = rml.html_url;
    const byName = (name) => (rml.assets || []).find((a) => a.name === name);
    applyAssetLink("#dl-rml-linux", "#dl-rml-linux-size", byName("rml"));
    applyAssetLink("#dl-rml-windows", "#dl-rml-windows-size", byName("rml.exe"));
  }
  const rmlib = releaseState.rmlib;
  if (rmlib) {
    const version = document.querySelector("#rmlib-version");
    if (version) version.textContent = shortVersion(rmlib.tag_name);
    const meta = document.querySelector("#rmlib-release-meta");
    if (meta) meta.textContent = `${rmlib.name} · ${formatReleaseDate(rmlib.published_at)}`;
    const btn = document.querySelector("#rmlib-download-btn");
    if (btn) btn.href = rmlib.html_url;
    const byName = (name) => (rmlib.assets || []).find((a) => a.name === name);
    applyAssetLink("#dl-rmlib-so", "#dl-rmlib-so-size", byName("librmlib.so"));
    applyAssetLink("#dl-rmlib-h", "#dl-rmlib-h-size", byName("rmlib.h"));
  }
}

/* GitHub API: repo stats (stars / forks / updated), rendered under each card meta */
const repoState = { rml: null, rmlib: null };
function renderRepoStats() {
  const rml = repoState.rml;
  if (rml) {
    const el = document.querySelector("#rml-repo-stats");
    if (el) el.textContent = `★ ${rml.stargazers_count} · ⑂ ${rml.forks_count} · ${formatReleaseDate(rml.updated_at)}`;
  }
  const rmlib = repoState.rmlib;
  if (rmlib) {
    const el = document.querySelector("#rmlib-repo-stats");
    if (el) el.textContent = `★ ${rmlib.stargazers_count} · ⑂ ${rmlib.forks_count} · ${formatReleaseDate(rmlib.updated_at)}`;
  }
}

/* Keep the native select as the source of language names and values. */
const languageItems = Array.from(languageSelect.options, (option) => {
  const item = document.createElement("button");
  item.type = "button";
  item.tabIndex = -1;
  item.lang = option.lang;
  item.textContent = option.label;
  item.setAttribute("role", "menuitemradio");
  item.addEventListener("click", () => {
    closeLanguageMenu(true);
    if (option.value === currentLang) return;
    setLanguage(option.value);
    if (!reducedMotion.matches) {
      languageLabel.animate({ opacity: [.35, 1] }, { duration: 180, easing: "ease-out" });
    }
  });
  languageMenu.append(item);
  return item;
});

function setLanguage(language) {
  languageSelect.value = language;
  if (languageSelect.selectedIndex < 0) languageSelect.value = "ru";
  currentLang = languageSelect.value;
  const dict = translations[currentLang];
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dict[key]) element.textContent = dict[key];
  });
  languageSelect.setAttribute("aria-label", dict.chooseLanguage);
  languageLabel.textContent = languageSelect.selectedOptions[0].label;
  languageToggle.setAttribute("aria-label", `${dict.chooseLanguage}: ${languageLabel.textContent}`);
  languageItems.forEach((item, index) => item.setAttribute("aria-checked", String(index === languageSelect.selectedIndex)));
  setNavOpen(false);
  renderReleaseMetas();
  renderRepoStats();
  try { localStorage.setItem("rml-lang", currentLang); } catch (e) { /* private mode */ }
}

let savedLang = "ru";
try { savedLang = localStorage.getItem("rml-lang") || "ru"; } catch (e) { /* ignore */ }
setLanguage(savedLang);
languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
if ("inert" in languageMenu) {
  languageSelect.hidden = true;
  languageToggle.hidden = false;
}

function setNavOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", translations[currentLang][open ? "closeMenu" : "openMenu"]);
  mainNav.classList.toggle("open", open);
}
menuToggle.addEventListener("click", () => setNavOpen(!mainNav.classList.contains("open")));
mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setNavOpen(false)));

function openLanguageMenu(index = languageSelect.selectedIndex) {
  setNavOpen(false);
  languageToggle.setAttribute("aria-expanded", "true");
  languageMenu.inert = false;
  languageItems[index].focus({ preventScroll: true });
}

function closeLanguageMenu(restoreFocus = false) {
  languageToggle.setAttribute("aria-expanded", "false");
  if (restoreFocus) languageToggle.focus({ preventScroll: true });
  languageMenu.inert = true;
}

languageToggle.addEventListener("click", () => {
  if (languageMenu.inert) openLanguageMenu();
  else closeLanguageMenu();
});
languageToggle.addEventListener("keydown", (event) => {
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
  event.preventDefault();
  openLanguageMenu(event.key === "ArrowDown" ? 0 : languageItems.length - 1);
});
languageMenu.addEventListener("keydown", (event) => {
  const index = languageItems.indexOf(event.target);
  const count = languageItems.length;
  let next;
  switch (event.key) {
    case "Escape": event.preventDefault(); closeLanguageMenu(true); return;
    case "Tab": closeLanguageMenu(true); return;
    case "ArrowDown": next = (index + 1) % count; break;
    case "ArrowUp": next = (index + count - 1) % count; break;
    case "Home": next = 0; break;
    case "End": next = count - 1; break;
    default: return;
  }
  event.preventDefault();
  languageItems[next].focus();
});
function dismissLanguageMenu(event) {
  if (!languageMenu.inert && !languageToggle.parentElement.contains(event.target)) closeLanguageMenu();
}
document.addEventListener("click", dismissLanguageMenu);
document.addEventListener("focusin", dismissLanguageMenu);

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeId = entry.target.id;
      navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`));
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

/* scroll reveal */
const revealEls = [...document.querySelectorAll("[data-reveal]")];
if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* header state, scroll progress and hero effects */
const header = document.querySelector(".site-header");
const hero = document.querySelector(".hero");
const scrollCue = document.querySelector(".scroll-cue");
const cueFadeDistance = 180;
const progress = document.querySelector("#scroll-progress");
let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = Math.max(0, window.scrollY);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const cueVisibility = Math.max(0, 1 - y / cueFadeDistance);
    header.classList.toggle("scrolled", y > 24);
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    scrollCue.style.setProperty("--cue-visibility", cueVisibility);
    scrollCue.classList.toggle("is-hidden", cueVisibility === 0);
    if (!reducedMotion.matches && y < window.innerHeight) {
      hero.style.setProperty("--hero-y", `${Math.round(y * 0.18)}px`);
    }
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* copy buttons */
document.querySelectorAll("[data-copy-command]").forEach((button) => {
  let resetTimer;
  const copyLabel = "Скопировать команду";
  button.addEventListener("click", async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(button.dataset.copyCommand);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = button.dataset.copyCommand;
      ta.readOnly = true;
      ta.style.position = "fixed";
      document.body.appendChild(ta);
      try { ta.select(); copied = document.execCommand("copy"); }
      catch { copied = false; }
      finally { ta.remove(); }
    }
    clearTimeout(resetTimer);
    button.classList.toggle("is-copied", copied);
    button.classList.toggle("is-error", !copied);
    button.setAttribute("aria-label", copied ? "Команда скопирована" : "Не удалось скопировать команду");
    resetTimer = setTimeout(() => {
      button.classList.remove("is-copied", "is-error");
      button.setAttribute("aria-label", copyLabel);
    }, 1600);
  });
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  let resetTimer;
  button.addEventListener("click", async () => {
    const target = document.querySelector(button.dataset.copy);
    if (!target) return;
    // The typewriter may still be running. Copy the source, not its current frame.
    const commands = target.querySelectorAll(".cmd");
    const text = commands.length
      ? Array.from(commands, (cmd) => cmd.dataset.text).join("\n")
      : target.textContent.trim();
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.readOnly = true;
      ta.style.position = "fixed";
      document.body.appendChild(ta);
      try {
        ta.select();
        copied = document.execCommand("copy");
      } catch { /* Clipboard access is blocked. */ }
      finally { ta.remove(); }
    }
    clearTimeout(resetTimer);
    button.textContent = translations[currentLang][copied ? "copyDone" : "copyFailed"];
    resetTimer = setTimeout(() => { button.textContent = translations[currentLang].copyBtn; }, 1600);
  });
});

/* fetch latest releases from the GitHub API */
async function loadLatestRelease(repo, key) {
  try {
    const resp = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
      headers: { "Accept": "application/vnd.github+json" }
    });
    if (!resp.ok) return;
    releaseState[key] = await resp.json();
    renderReleaseMetas();
  } catch (e) { /* offline / rate-limited: hardcoded defaults stay */ }
}
loadLatestRelease("musdev13/rml", "rml");
loadLatestRelease("musdev13/rmlib", "rmlib");

async function loadRepoStats(repo, key) {
  try {
    const resp = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { "Accept": "application/vnd.github+json" }
    });
    if (!resp.ok) return;
    repoState[key] = await resp.json();
    renderRepoStats();
  } catch (e) { /* offline / rate-limited: hardcoded defaults stay */ }
}
loadRepoStats("musdev13/rml", "rml");
loadRepoStats("musdev13/rmlib", "rmlib");

/* typing terminal */
const cmdEls = [...document.querySelectorAll(".term-line .cmd")];
const terminalEl = document.querySelector("#terminal");
let skipTyping = false;
function fillTerminalInstantly() {
  skipTyping = true;
  terminalEl.querySelector(".caret")?.remove();
  cmdEls.forEach((el) => { el.textContent = el.dataset.text || ""; });
}
async function typeTerminal() {
  if (reducedMotion.matches) { fillTerminalInstantly(); return; }
  const caret = document.createElement("span");
  caret.className = "caret";
  for (const el of cmdEls) {
    if (skipTyping) return;
    el.after(caret);
    const text = el.dataset.text || "";
    for (let i = 1; i <= text.length; i++) {
      if (skipTyping) return;
      el.textContent = text.slice(0, i);
      await new Promise((r) => setTimeout(r, 34));
    }
    await new Promise((r) => setTimeout(r, 320));
  }
}
if (terminalEl && cmdEls.length) {
  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const termObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        typeTerminal();
        termObserver.disconnect();
      }
    }, { threshold: 0.35 });
    termObserver.observe(terminalEl);
  } else {
    fillTerminalInstantly();
  }
  reducedMotion.addEventListener?.("change", (e) => { if (e.matches) fillTerminalInstantly(); });
}
