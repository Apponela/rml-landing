/* Pixel glints, like the two on the logo: scattered over the page and thrown by clicks. */
(function () {
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const COLORS = {
    logo: ["#ffdc78", "#f2bd3f", "#84eaff", "#39b0dc"],
    blue: ["#84eaff", "#55b8ff", "#d8f6ff"],
    green: ["#9af0c4", "#68d391", "#e0ffee"]
  };
  const random = (from, to) => from + Math.random() * (to - from);

  /* ---- glints that sit in the page ---- */
  // [left %, top %, colour, size px]. The middle of a section stays free for its text.
  const PLACES = {
    ".hero": [[9, 30, "#84eaff", 4], [17, 66, "#ffdc78", 3], [27, 21, "#ffdc78", 3], [74, 25, "#84eaff", 3], [84, 58, "#ffdc78", 4], [92, 34, "#84eaff", 3], [79, 80, "#84eaff", 3]],
    ".features-section": [[3, 22, "#84eaff", 3], [95, 9, "#ffdc78", 4], [78, 14, "#84eaff", 3], [97, 62, "#84eaff", 3], [2, 78, "#ffdc78", 3]],
    ".gui-section": [[72, 13, "#84eaff", 4], [90, 25, "#ffdc78", 3], [4, 48, "#84eaff", 3], [96, 66, "#84eaff", 4]],
    "#tui": [[72, 13, "#9af0c4", 4], [90, 25, "#84eaff", 3], [4, 48, "#9af0c4", 3], [96, 66, "#9af0c4", 4], [3, 83, "#84eaff", 3]],
    ".download-section": [[82, 16, "#ffdc78", 4], [95, 40, "#84eaff", 3], [3, 60, "#84eaff", 3], [70, 25, "#84eaff", 3]],
    ".docs-section": [[60, 4, "#84eaff", 3], [96, 18, "#ffdc78", 3], [2, 36, "#84eaff", 3], [97, 58, "#84eaff", 4], [3, 88, "#ffdc78", 3]]
  };
  const seen = "IntersectionObserver" in window && new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle("is-away", !entry.isIntersecting));
  });
  Object.entries(PLACES).forEach(([selector, places]) => {
    const section = document.querySelector(selector);
    if (!section) return;
    const layer = document.createElement("div");
    layer.className = "glints";
    layer.setAttribute("aria-hidden", "true");
    places.forEach(([x, y, color, size]) => {
      const glint = document.createElement("i");
      glint.style.cssText = `left:${x}%;top:${y}%;color:${color};font-size:${size}px;` +
        `animation-duration:${random(5, 9).toFixed(1)}s;animation-delay:${random(0, 6).toFixed(1)}s`;
      layer.append(glint);
    });
    section.prepend(layer);
    if (seen) seen.observe(layer);
  });

  /* ---- bursts ---- */
  let canvas, context, frame = 0, before = 0;
  let sparks = [];

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  function draw(now) {
    const step = Math.min((now - before) / 1000, .04);
    before = now;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);
    sparks = sparks.filter((spark) => (spark.age += step) < spark.life && spark.y < window.innerHeight + 20);
    sparks.forEach((spark) => {
      if (spark.age < 0) return;
      const drag = Math.exp(-2.2 * step);
      spark.vx *= drag;
      spark.vy = spark.vy * drag + spark.fall * step;
      spark.x += spark.vx * step;
      spark.y += spark.vy * step;
      const left = 1 - spark.age / spark.life;
      // Whole pixels only: the glints shrink in steps, like sprites
      const size = Math.max(1, Math.round(spark.size * Math.min(1, left * 1.6)));
      const x = Math.round(spark.x), y = Math.round(spark.y);
      context.globalAlpha = Math.min(1, left * 2.4);
      context.fillStyle = spark.color;
      context.fillRect(x - size, y, size * 3, size);
      context.fillRect(x, y - size, size, size * 3);
    });
    if (sparks.length) { frame = requestAnimationFrame(draw); return; }
    frame = 0;
    canvas.remove();
  }

  function add(list) {
    if (still.matches) return;
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "sparks";
      canvas.setAttribute("aria-hidden", "true");
      context = canvas.getContext("2d");
      window.addEventListener("resize", () => { if (canvas.isConnected) resize(); });
    }
    if (!canvas.isConnected) { document.body.append(canvas); resize(); }
    sparks = sparks.concat(list).slice(-260);
    if (!frame) { before = performance.now(); frame = requestAnimationFrame(draw); }
  }

  /* Sparks fly off the edges of an element, or off one point of it. Colours: a name from above or a list. */
  function burst(element, colors = "blue", count = 16, point, force = 1) {
    const palette = COLORS[colors] || colors;
    const box = element.getBoundingClientRect();
    const middle = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    add(Array.from({ length: count }, () => {
      const angle = random(0, Math.PI * 2), speed = random(90, 300) * force;
      const from = point || { x: middle.x + Math.cos(angle) * box.width * .45, y: middle.y + Math.sin(angle) * box.height * .45 };
      return {
        x: from.x, y: from.y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 70, fall: 260,
        age: 0, life: random(.5, 1.05), size: random(2, 4.4), color: palette[Math.floor(random(0, palette.length))]
      };
    }));
  }
  window.RML = window.RML || {};
  window.RML.burst = burst;

  const logo = document.querySelector(".hero-logo");
  logo?.addEventListener("click", (event) => {
    burst(logo, "logo", 44, { x: event.clientX, y: event.clientY }, 2.4);
    if (!still.matches) logo.animate([{ scale: 1 }, { scale: .93 }, { scale: 1.05 }, { scale: 1 }], { duration: 420, easing: "ease-out" });
  });
  document.querySelectorAll(".button-primary, .dl-link, .dl-variant").forEach((button) =>
    button.addEventListener("click", () => burst(button, "blue", 20)));

  /* Typing the name of the launcher anywhere on the page makes it rain. */
  let typed = "";
  document.addEventListener("keydown", (event) => {
    if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
    typed = (typed + event.key.toLowerCase()).slice(-3);
    if (typed !== "rml") return;
    typed = "";
    window.RML.achieve?.("secret");
    rain();
  });
  function rain() {
    add(Array.from({ length: 150 }, () => ({
      x: random(0, window.innerWidth), y: random(-60, -10), vx: random(-30, 30), vy: random(40, 160), fall: random(380, 760),
      age: -random(0, 1.4), life: random(2.4, 3.8), size: random(2, 5), color: COLORS.logo[Math.floor(random(0, 4))]
    })));
  }
  window.RML.rain = rain;

  /* ---- light under the pointer on cards ---- */
  if (window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".feature-card, .step-card, .command-card, .dl-card, .dl-variant, .tui-tab").forEach((card) => {
      card.classList.add("has-light");
      card.addEventListener("pointermove", (event) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${Math.round(event.clientX - box.left)}px`);
        card.style.setProperty("--my", `${Math.round(event.clientY - box.top)}px`);
      });
    });
  }
})();
