/* The title is built of blocks: it assembles on load, and a click breaks it. The splash is as in the game's menu. */
(function () {
  const title = document.querySelector("#hero-name");
  if (!title) return;
  const art = title.querySelector(".hero-title-art");
  const splash = title.querySelector(".splash");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const COLUMNS = 64, PAD = 170, FLIGHT = .62, RETURN = .6;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.className = "title-blocks";
  canvas.setAttribute("aria-hidden", "true");
  let running = false;

  const easeOut = (t) => 1 - (1 - t) ** 3;
  const easeInOut = (t) => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
  const part = (time, from, length) => Math.max(0, Math.min(1, (time - from) / length));

  /* Each scene says where a block is at a moment: [dx, dy, opacity]. */
  const scenes = {
    build: {
      length: 1.35,
      plan: (x, y) => ({ wait: (1 - y) * .5 + Math.random() * .22, from: -90 - Math.random() * 130, side: (Math.random() - .5) * 60 }),
      at: (block, time) => {
        const t = part(time, block.wait, .6), left = 1 - easeOut(t);
        return [block.side * left, block.from * left, Math.min(1, t * 3)];
      }
    },
    smash: {
      length: FLIGHT + RETURN + .3,
      plan: (x, y, hit) => {
        const dx = x - hit.x, dy = (y - hit.y) * .3, far = Math.hypot(dx, dy) + .06;
        const force = 70 + 60 / (far + .25) * (.6 + Math.random() * .8);
        return { vx: dx / far * force * 1.5 + (Math.random() - .5) * 90, vy: dy / far * force - 130 - Math.random() * 120, wait: Math.random() * .25 };
      },
      at: (block, time) => {
        const t = Math.min(time, FLIGHT), back = 1 - easeInOut(part(time, FLIGHT + block.wait, RETURN));
        return [block.vx * t * back, (block.vy * t + 460 * t * t) * back, 1];
      }
    }
  };

  function play(scene, hit) {
    if (running || still.matches || !art.naturalWidth) return;
    running = true;
    const width = art.clientWidth, height = art.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = (width + PAD * 2) * ratio;
    canvas.height = (height + PAD * 2) * ratio;
    canvas.style.cssText = `left:${-PAD}px;top:${-PAD}px;width:${width + PAD * 2}px;height:${height + PAD * 2}px`;
    const source = art.naturalWidth / COLUMNS;
    const rows = Math.ceil(art.naturalHeight / source);
    const size = width / COLUMNS;
    const blocks = [];
    for (let row = 0; row < rows; row++) for (let column = 0; column < COLUMNS; column++) {
      const tall = Math.min(source, art.naturalHeight - row * source);
      blocks.push({ column, row, tall, ...scene.plan(column / COLUMNS, row / rows, hit) });
    }
    title.append(canvas);
    title.classList.add("is-blocks");
    let start = 0;
    function draw(now) {
      start ||= now;
      const time = (now - start) / 1000;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      context.clearRect(0, 0, width + PAD * 2, height + PAD * 2);
      if (time >= scene.length) {
        title.classList.remove("is-blocks");
        canvas.remove();
        running = false;
        return;
      }
      blocks.forEach((block) => {
        const [dx, dy, opacity] = scene.at(block, time);
        if (!opacity) return;
        context.globalAlpha = opacity;
        // Half a pixel of overlap hides the seams between blocks at rest
        context.drawImage(art, block.column * source, block.row * source, source, block.tall,
          PAD + block.column * size + dx, PAD + block.row * size + dy, size + .5, block.tall / source * size + .5);
      });
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  /* ---- splash ---- */
  const read = new Set();
  let line = Math.floor(Math.random() * 1000);
  window.RML = window.RML || {};
  window.RML.renderSplash = () => {
    const all = window.RML.translations;
    const lines = (all[window.RML.currentLanguage] || all.en).splashes || all.en.splashes;
    splash.firstElementChild.textContent = lines[line % lines.length];
    if (read.add(line % lines.length).size === lines.length) window.RML.achieve?.("splashes");
  };

  title.addEventListener("click", (event) => {
    const box = art.getBoundingClientRect();
    line++;
    window.RML.renderSplash();
    window.RML.achieve?.("smash");
    if (running) return;
    window.RML.burst?.(title, "logo", 26, { x: event.clientX, y: event.clientY }, 1.8);
    play(scenes.smash, { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height });
  });

  // Until then the styles keep the title hidden, so it does not flash before it is built
  art.decode().catch(() => {}).then(() => {
    play(scenes.build);
    title.classList.add("is-ready");
  });
})();
