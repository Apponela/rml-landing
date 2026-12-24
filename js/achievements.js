/* Small achievements for poking around the page. Each shows once per visit. */
(function () {
  const names = { copy: "achCopy", smash: "achSmash", tour: "achTour", secret: "achSecret" };
  const got = new Set();
  try { JSON.parse(sessionStorage.getItem("rml-achievements") || "[]").forEach((name) => got.add(name)); } catch { /* private mode */ }
  const box = document.createElement("div");
  box.className = "achievements";
  box.setAttribute("role", "status");
  document.body.append(box);

  window.RML = window.RML || {};
  window.RML.achieve = (name) => {
    if (got.has(name) || !names[name]) return;
    got.add(name);
    try { sessionStorage.setItem("rml-achievements", JSON.stringify([...got])); } catch { /* private mode */ }
    const all = window.RML.translations;
    const text = (key) => (all[window.RML.currentLanguage] || all.en)[key] ?? all.en[key];
    const toast = document.createElement("div");
    toast.className = "achievement";
    const mark = new Image(34, 34);
    mark.src = "assets/logo.svg";
    mark.alt = "";
    const words = document.createElement("p");
    const head = document.createElement("strong");
    head.textContent = text("achGot");
    words.append(head, text(names[name]));
    toast.append(mark, words);
    box.append(toast);
    setTimeout(() => toast.classList.add("is-leaving"), 4200);
    setTimeout(() => toast.remove(), 4700);
  };

  const seen = new Set([0]);
  document.querySelectorAll(".tui-tab").forEach((tab, index, tabs) => tab.addEventListener("click", () => {
    if (seen.add(index).size === tabs.length) window.RML.achieve("tour");
  }));
})();
