/* The screenshots of the window and the TUI on a solid panel: the side under the pointer gives way. */
document.querySelectorAll(".tui-stage").forEach((stage) => {
  const shots = [...stage.querySelectorAll(".tui-shot")];
  const tabs = [...stage.parentElement.querySelectorAll(".tui-tab")];
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");

  tabs.forEach((tab, index) => tab.addEventListener("click", () => {
    shots.forEach((shot, i) => {
      shot.classList.toggle("is-active", i === index);
      shot.setAttribute("aria-hidden", String(i !== index));
    });
    tabs.forEach((other, i) => other.setAttribute("aria-pressed", String(i === index)));
  }));

  const limit = (value) => Math.max(-1, Math.min(1, value));
  function press(event) {
    if (still.matches) return;
    // The stage stays in place, so the panel does not run from the pointer
    const box = stage.getBoundingClientRect();
    stage.style.setProperty("--x", limit((event.clientX - box.left) / box.width * 2 - 1).toFixed(3));
    stage.style.setProperty("--y", limit((event.clientY - box.top) / box.height * 2 - 1).toFixed(3));
    stage.classList.add("is-pressed");
  }
  function release() {
    stage.classList.remove("is-pressed");
    stage.style.removeProperty("--x");
    stage.style.removeProperty("--y");
  }
  stage.addEventListener("pointermove", press);
  stage.addEventListener("pointerdown", press);
  stage.addEventListener("pointerleave", release);
  stage.addEventListener("pointercancel", release);
});
