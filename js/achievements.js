/* Achievements for poking around the page. The browser remembers them; the list opens from the footer or a toast. */
(function () {
  const KEY = "rml-achievements";
  const ORDER = ["copy", "copies", "download", "tour", "language", "bottom", "logo", "smash", "splashes", "dig", "diamond", "creeper", "night", "secret", "all"];
  const dialog = document.querySelector("#achievements");
  const list = dialog.querySelector("ul");
  const count = document.querySelector("#achievements-count");
  let got = [];
  try { got = JSON.parse(localStorage.getItem(KEY) || "[]").filter((name) => ORDER.includes(name)); } catch { /* private mode */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(got)); } catch { /* private mode */ } };

  const all = window.RML.translations;
  const text = (key) => (all[window.RML.currentLanguage] || all.en)[key] ?? all.en[key];

  const box = document.createElement("div");
  box.className = "toasts";
  box.setAttribute("role", "status");
  document.body.append(box);

  function mark() {
    const image = new Image(34, 34);
    image.src = "assets/logo.svg";
    image.alt = "";
    return image;
  }
  function words(head, line) {
    const element = document.createElement("span");
    const strong = document.createElement("strong");
    strong.textContent = head;
    element.append(strong, line);
    return element;
  }

  function render() {
    count.textContent = `${got.length}/${ORDER.length}`;
    list.replaceChildren(...ORDER.map((name) => {
      const item = document.createElement("li");
      const [title, hint] = text("achievements")[name];
      item.classList.toggle("is-got", got.includes(name));
      item.append(mark(), words(title, hint));
      return item;
    }));
  }
  window.RML.renderAchievements = render;

  function open() {
    render();
    if (!dialog.open) dialog.showModal();
  }

  window.RML.achieve = (name) => {
    if (got.includes(name) || !ORDER.includes(name)) return;
    got.push(name);
    save();
    render();
    const toast = document.createElement("button");
    toast.type = "button";
    toast.className = "achievement";
    toast.append(mark(), words(text("achGot"), text("achievements")[name][0]));
    toast.addEventListener("click", open);
    box.append(toast);
    setTimeout(() => toast.classList.add("is-leaving"), 4200);
    setTimeout(() => toast.remove(), 4700);
    if (got.length === ORDER.length - 1 && !got.includes("all")) {
      setTimeout(() => { window.RML.achieve("all"); window.RML.rain?.(); }, 1500);
    }
  };
  const achieve = window.RML.achieve;

  document.querySelector("#achievements-open").addEventListener("click", open);
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  dialog.querySelector("#achievements-reset").addEventListener("click", () => { got = []; save(); render(); });

  /* ---- the simple ones ---- */
  const screens = new Set([0]), commands = new Set();
  document.querySelectorAll("#tui .tui-tab").forEach((tab, index, tabs) => tab.addEventListener("click", () => {
    if (screens.add(index).size === tabs.length) achieve("tour");
  }));
  window.RML.copied = (command) => {
    achieve("copy");
    if (commands.add(command).size >= 5) achieve("copies");
  };
  document.querySelectorAll("#download .button, .dl-link, .dl-variant").forEach((link) => link.addEventListener("click", () => achieve("download")));
  document.querySelector(".hero-logo").addEventListener("click", () => achieve("logo"));
  document.querySelector("#language-menu").addEventListener("click", (event) => { if (event.target.closest("button")) achieve("language"); });
  if (new Date().getHours() < 5) setTimeout(() => achieve("night"), 4000);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) achieve("bottom"); })
      .observe(document.querySelector(".footer-links"));
  }
})();
