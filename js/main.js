const translations = window.RML.translations;
const languageSelect = document.querySelector("#language");
const languageToggle = document.querySelector("#language-toggle");
const languageLabel = languageToggle.querySelector(".language-current");
const languageMenu = document.querySelector("#language-menu");
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.classList.add("js");

document.querySelector("#year").textContent = new Date().getFullYear();

let currentLang = "en";
window.RML.currentLanguage = currentLang;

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
  if (languageSelect.selectedIndex < 0) languageSelect.value = "en";
  currentLang = languageSelect.value;
  const dict = translations[currentLang] || translations.en;
  window.RML.currentLanguage = currentLang;
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = dict[key] ?? translations.en[key] ?? "";
  });
  document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
    element.dataset.i18nAttr.split(",").forEach((mapping) => {
      const [attribute, key] = mapping.split(":");
      if (attribute && key) element.setAttribute(attribute, dict[key] ?? translations.en[key] ?? "");
    });
  });
  document.querySelectorAll("option[data-i18n]").forEach((option) => {
    option.label = dict[option.dataset.i18n] ?? translations.en[option.dataset.i18n] ?? "";
  });
  languageItems.forEach((item, index) => { item.textContent = languageSelect.options[index].label; });
  languageSelect.setAttribute("aria-label", dict.chooseLanguage ?? translations.en.chooseLanguage);
  languageLabel.textContent = languageSelect.selectedOptions[0].label;
  languageToggle.setAttribute("aria-label", `${dict.chooseLanguage}: ${languageLabel.textContent}`);
  languageItems.forEach((item, index) => item.setAttribute("aria-checked", String(index === languageSelect.selectedIndex)));
  setNavOpen(false);
  window.RML.renderReleaseMetas?.();
  window.RML.renderRepoStats?.();
  window.RML.renderSplash?.();
  window.RML.renderAchievements?.();
  try { localStorage.setItem("rml-lang", currentLang); } catch (e) { /* private mode */ }
}

function detectLanguage() {
  const candidates = navigator.languages?.length ? navigator.languages : [navigator.language || ""];
  for (const candidate of candidates) {
    const locale = candidate.toLowerCase();
    if (locale === "ru" || locale.startsWith("ru-")) return "ru";
    if (locale === "uk" || locale.startsWith("uk-")) return "uk";
    if (locale === "en" || locale.startsWith("en-")) return "en";
  }
  return "en";
}
let savedLang = null;
try { savedLang = localStorage.getItem("rml-lang"); } catch (e) { /* ignore */ }
setLanguage(Object.hasOwn(translations, savedLang) ? savedLang : detectLanguage());
languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));
if ("inert" in languageMenu) {
  languageSelect.hidden = true;
  languageToggle.hidden = false;
}

function setNavOpen(open) {
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", (translations[currentLang] || translations.en)[open ? "closeMenu" : "openMenu"]);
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


window.RML.initInteractions?.();
window.RML.loadReleaseData?.();
