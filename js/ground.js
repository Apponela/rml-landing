/* A strip of ground above the footer: blocks can be dug, ore hides inside, and a creeper walks on top. */
(function () {
  const stage = document.querySelector("#ground");
  if (!stage) return;
  const canvas = stage.querySelector("canvas");
  const context = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ROWS = 5, SKY = 120;
  const random = (from, to) => from + Math.random() * (to - from);
  const pick = (list) => list[Math.floor(Math.random() * list.length)];

  /* ---- pixel art ---- */
  const KINDS = {
    grass: { colors: ["#79553a", "#6b4a31", "#866043", "#5f4029"], hits: 1 },
    dirt: { colors: ["#79553a", "#6b4a31", "#866043", "#5f4029"], hits: 1 },
    stone: { colors: ["#6f747c", "#646971", "#7b8089", "#5a5f67"], hits: 2 },
    coal: { colors: ["#6f747c", "#646971", "#7b8089"], ore: ["#23262b", "#33373e"], hits: 2 },
    gold: { colors: ["#6f747c", "#646971", "#7b8089"], ore: ["#ffdc78", "#f2bd3f"], hits: 3 },
    diamond: { colors: ["#6f747c", "#646971", "#7b8089"], ore: ["#84eaff", "#d8f6ff", "#39b0dc"], hits: 3 }
  };
  const ORE = [[1, 1], [2, 1], [2, 2], [5, 2], [6, 2], [6, 3], [1, 5], [2, 5], [4, 5], [5, 6], [4, 6]];
  function paint(width, height, colorAt) {
    const tile = document.createElement("canvas");
    tile.width = width; tile.height = height;
    const pen = tile.getContext("2d");
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const color = colorAt(x, y);
      if (color) { pen.fillStyle = color; pen.fillRect(x, y, 1, 1); }
    }
    return tile;
  }
  const textures = {};
  Object.entries(KINDS).forEach(([kind, { colors, ore }]) => {
    textures[kind] = Array.from({ length: 4 }, () => {
      const edge = Array.from({ length: 8 }, () => pick([2, 2, 3]));
      return paint(8, 8, (x, y) => {
        if (kind === "grass" && y < edge[x]) return pick(["#6fae45", "#7fbf4f", "#5f9a3b"]);
        if (ore && ORE.some(([ox, oy]) => ox === x && oy === y)) return pick(ore);
        return pick(colors);
      });
    });
  });
  const FACE = ["........", "........", ".##..##.", ".##..##.", "...##...", "..####..", "..####..", "..#..#.."];
  const greens = ["#5fb24a", "#4f9c3d", "#74c25d", "#8bd077"];
  const head = paint(8, 8, (x, y) => FACE[y][x] === "#" ? "#0d160b" : pick(greens));
  const body = paint(6, 9, () => pick(greens));
  const foot = paint(4, 4, (x, y) => y === 3 ? "#26401f" : pick(greens));

  /* A pixel pickaxe instead of the arrow */
  const PICK = ["...ccccc...", "..cddddddc.", "...ccccdddc", "......bcddc", ".....bb.cdc", "....bb..cdc", "...bb...cdc", "..bb.....c.", ".bb........", "bb.........", "b.........."];
  const colors = { c: "#1d5f78", d: "#84eaff", b: "#a8743f" };
  const small = paint(11, 11, (x, y) => colors[PICK[y][x]]);
  const cursor = document.createElement("canvas");
  cursor.width = cursor.height = 33;
  const cursorPen = cursor.getContext("2d");
  cursorPen.imageSmoothingEnabled = false;
  cursorPen.drawImage(small, 0, 0, 33, 33);
  canvas.style.cursor = `url(${cursor.toDataURL()}) 30 12, crosshair`;

  /* ---- the ground ---- */
  let width = 0, size = 40, columns = 0, blocks = [];
  let hover = null, creeper = null, bornAt = 0;

  function build() {
    if (stage.clientWidth === width) return;
    width = stage.clientWidth;
    size = width < 600 ? 32 : 40;
    columns = Math.ceil(width / size);
    const height = SKY + ROWS * size, ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.imageSmoothingEnabled = false;
    blocks = Array.from({ length: ROWS }, (_, row) => Array.from({ length: columns }, () => {
      const luck = Math.random();
      const kind = row === 0 ? "grass" : row === 1 ? "dirt" : luck < .13 ? "coal" : luck < .19 && row > 2 ? "gold" : luck < .23 && row > 2 ? "diamond" : "stone";
      return { kind, look: Math.floor(random(0, 4)), hits: 0 };
    }));
    // There is always something to find
    blocks[ROWS - 1][Math.floor(random(1, columns - 1))].kind = "diamond";
    creeper = null;
  }

  const at = (row, column) => blocks[row]?.[column];
  // Only what touches the air can be seen and dug, as in the game
  const isOpen = (row, column) => row === 0 || [[row - 1, column], [row + 1, column], [row, column - 1], [row, column + 1]]
    .some(([r, c]) => r < ROWS && c >= 0 && c < columns && !at(r, c));

  function crumble(row, column, count) {
    const block = at(row, column), box = canvas.getBoundingClientRect(), { colors: base, ore } = KINDS[block.kind];
    window.RML.burst?.(canvas, ore ? [...ore, ...ore, base[0]] : base, count,
      { x: box.left + (column + .5) * size, y: box.top + SKY + (row + .5) * size }, .8);
  }

  function dig(cell) {
    const block = cell && at(cell.row, cell.column);
    if (!block || !isOpen(cell.row, cell.column)) return;
    block.hits++;
    const done = block.hits >= KINDS[block.kind].hits;
    crumble(cell.row, cell.column, done ? 14 : 4);
    if (!done) return;
    blocks[cell.row][cell.column] = null;
    window.RML.achieve?.("dig");
    if (block.kind === "diamond") window.RML.achieve?.("diamond");
  }

  /* ---- the creeper ---- */
  const PIXEL = 3, TALL = 21 * PIXEL;
  function floorAt(x) {
    const column = Math.max(0, Math.min(columns - 1, Math.floor(x / size)));
    let row = 0;
    while (row < ROWS && !at(row, column)) row++;
    return SKY + row * size;
  }
  function explode() {
    const { x, y } = creeper, box = canvas.getBoundingClientRect();
    creeper = null;
    bornAt = performance.now() + 12000;
    window.RML.burst?.(canvas, ["#8bd077", "#5fb24a", "#ffffff", "#c9ced6"], 60, { x: box.left + x, y: box.top + y - TALL / 2 }, 2.2);
    for (let row = 0; row < ROWS; row++) for (let column = 0; column < columns; column++) {
      const far = Math.hypot((column + .5) * size - x, SKY + (row + .5) * size - y);
      if (at(row, column) && far < size * 2.3) { crumble(row, column, 5); blocks[row][column] = null; }
    }
    if (!still.matches) canvas.animate([{ translate: "0 0" }, { translate: "-6px 4px" }, { translate: "5px -4px" }, { translate: "-3px 2px" }, { translate: "0 0" }], 320);
    window.RML.achieve?.("creeper");
  }
  function live(now, step) {
    if (!creeper) {
      if (now < bornAt) return;
      const x = random(width * .15, width * .85);
      creeper = { x, y: bornAt ? -10 : floorAt(x), fall: 0, goal: x, rest: now + 1500, fuse: 0, walked: 0 };
    }
    const it = creeper, floor = floorAt(it.x);
    if (it.y < floor) { it.fall += 900 * step; it.y = Math.min(floor, it.y + it.fall * step); }
    else { it.fall = 0; it.y += (floor - it.y) * Math.min(1, step * 14); }
    if (it.fuse) { if (now > it.fuse) explode(); return; }
    if (now < it.rest) return;
    const way = it.goal - it.x;
    if (Math.abs(way) < 2) {
      it.goal = Math.max(30, Math.min(width - 30, it.x + random(-220, 220)));
      it.rest = now + random(900, 3200);
      return;
    }
    it.x += Math.sign(way) * 26 * step;
    it.walked += step;
  }
  function drawCreeper(now) {
    const { x, y, fuse, walked } = creeper;
    const swell = fuse ? 1 + .16 * (1 - (fuse - now) / 1100) : 1;
    const lift = Math.sin(walked * 11) > 0 ? 1 : 0;
    const look = hover ? Math.sign(Math.round((hover.x - x) / 60)) : 0;
    context.save();
    context.translate(Math.round(x), Math.round(y));
    context.scale(PIXEL * swell, PIXEL * swell);
    context.drawImage(foot, -4, -4 - lift, 4, 4);
    context.drawImage(foot, 0, -5 + lift, 4, 4);
    context.drawImage(body, -3, -13, 6, 9);
    context.drawImage(head, -4 + look * .67, -21, 8, 8);
    if (fuse && Math.floor((fuse - now) / 130) % 2) {
      context.fillStyle = "rgba(255,255,255,.75)";
      context.fillRect(-4 + look * .67, -21, 8, 8);
      context.fillRect(-3, -13, 6, 9);
      context.fillRect(-4, -4, 8, 4);
    }
    context.restore();
    if (!fuse) return;
    const all = window.RML.translations;
    context.fillStyle = "#e9ffe0";
    context.font = '10px "Press Start 2P", monospace';
    context.textAlign = "center";
    context.fillText((all[window.RML.currentLanguage] || all.en).creeperHiss, Math.max(50, Math.min(width - 50, x)), y - TALL * swell - 10);
  }

  /* ---- drawing ---- */
  function draw(now) {
    context.clearRect(0, 0, width, SKY + ROWS * size);
    const cave = context.createLinearGradient(0, SKY, 0, SKY + ROWS * size);
    cave.addColorStop(0, "rgba(20,16,16,0)");
    cave.addColorStop(.25, "#0c0c12");
    cave.addColorStop(1, "#05070d");
    context.fillStyle = cave;
    context.fillRect(0, SKY, width, ROWS * size);
    for (let row = 0; row < ROWS; row++) for (let column = 0; column < columns; column++) {
      const block = at(row, column);
      if (!block) continue;
      const open = isOpen(row, column), x = column * size, y = SKY + row * size;
      const kind = open || !KINDS[block.kind].ore ? block.kind : "stone";
      context.drawImage(textures[kind][block.look], x, y, size, size);
      context.fillStyle = `rgba(6,10,20,${open ? .12 + row * .06 : .42 + row * .1})`;
      context.fillRect(x, y, size, size);
      if (block.hits) {
        const pixel = size / 8;
        context.fillStyle = "rgba(5,7,12,.7)";
        [[3, 1], [3, 2], [4, 3], [4, 4], [3, 5], [5, 5], [2, 6]].concat(block.hits > 1 ? [[1, 3], [2, 3], [5, 2], [6, 1], [6, 6], [1, 6]] : [])
          .forEach(([px, py]) => context.fillRect(x + px * pixel, y + py * pixel, pixel, pixel));
      }
    }
    if (hover && at(hover.row, hover.column) && isOpen(hover.row, hover.column)) {
      context.strokeStyle = "rgba(255,255,255,.75)";
      context.lineWidth = 2;
      context.strokeRect(hover.column * size + 1, SKY + hover.row * size + 1, size - 2, size - 2);
    }
    if (creeper) drawCreeper(now);
  }

  /* ---- input ---- */
  function cellOf(event) {
    const box = canvas.getBoundingClientRect(), x = event.clientX - box.left, y = event.clientY - box.top;
    return { x, y, column: Math.floor(x / size), row: Math.floor((y - SKY) / size) };
  }
  const onCreeper = (cell) => creeper && Math.abs(cell.x - creeper.x) < 18 && cell.y < creeper.y + 2 && cell.y > creeper.y - TALL - 6;
  function redraw() { if (still.matches) draw(performance.now()); }
  // A tap, not a swipe: the strip must not catch the scrolling of a phone
  let pointer = "";
  canvas.addEventListener("click", (event) => {
    if (pointer !== "mouse") act(cellOf(event));
  });
  function act(cell) {
    if (onCreeper(cell)) {
      if (still.matches) explode();
      else creeper.fuse ||= performance.now() + 1100;
    } else dig(cell);
    redraw();
  }
  canvas.addEventListener("pointerdown", (event) => {
    pointer = event.pointerType;
    if (pointer === "mouse" && event.button === 0) act(cellOf(event));
  });
  canvas.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse") return;
    const cell = cellOf(event);
    const moved = !hover || hover.row !== cell.row || hover.column !== cell.column;
    hover = cell;
    if (moved && event.buttons === 1 && !onCreeper(cell)) dig(cell);
    if (moved) redraw();
  });
  canvas.addEventListener("pointerleave", () => { hover = null; redraw(); });

  /* ---- only while on screen ---- */
  let frame = 0, before = 0;
  function tick(now) {
    const step = Math.min((now - before) / 1000, .05);
    before = now;
    live(now, step);
    draw(now);
    frame = requestAnimationFrame(tick);
  }
  function wake(visible) {
    cancelAnimationFrame(frame);
    frame = 0;
    if (!visible) return;
    build();
    if (still.matches) { live(performance.now(), 0); redraw(); return; }
    before = performance.now();
    frame = requestAnimationFrame(tick);
  }
  let visible = false;
  build();
  new IntersectionObserver((entries) => { visible = entries.at(-1).isIntersecting; wake(visible); }, { rootMargin: "80px" }).observe(stage);
  window.addEventListener("resize", () => { build(); wake(visible); });
})();
