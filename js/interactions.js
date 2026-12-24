(function () {
(function () {
window.RML = window.RML || {};
window.RML.initInteractions = () => {
/* copy buttons */
document.querySelectorAll("[data-copy-command]").forEach((button) => {
  let resetTimer;
  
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
    if (copied) { window.RML.burst?.(button, "green", 12); window.RML.copied?.(button.dataset.copyCommand); }
    clearTimeout(resetTimer);
    button.classList.toggle("is-copied", copied);
    button.classList.toggle("is-error", !copied);
    button.setAttribute("aria-label", copied ? ((window.RML.translations[window.RML.currentLanguage] || window.RML.translations.en).commandCopied ?? window.RML.translations.en.commandCopied) : ((window.RML.translations[window.RML.currentLanguage] || window.RML.translations.en).copyCommandFailed ?? window.RML.translations.en.copyCommandFailed));
    resetTimer = setTimeout(() => {
      button.classList.remove("is-copied", "is-error");
      const current = window.RML.translations[window.RML.currentLanguage] || window.RML.translations.en;
      button.setAttribute("aria-label", current.copyCommand ?? window.RML.translations.en.copyCommand);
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
    if (copied) { window.RML.burst?.(button, "green", 12); window.RML.copied?.(text); }
    clearTimeout(resetTimer);
    const dict = window.RML.translations[window.RML.currentLanguage] || window.RML.translations.en;
    button.textContent = dict[copied ? "copyDone" : "copyFailed"] ?? window.RML.translations.en[copied ? "copyDone" : "copyFailed"];
    resetTimer = setTimeout(() => { const current = window.RML.translations[window.RML.currentLanguage] || window.RML.translations.en;
      button.textContent = current.copyBtn ?? window.RML.translations.en.copyBtn; }, 1600);
  });
});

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

};

})();

})();
