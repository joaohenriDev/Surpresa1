const club = $("#club"),
  field = $("#round canvas"),
  brush = field.getContext("2d");
const modes = ["Voo a Dois", "Chuva de Pão de Queijo"];
const sock = [
  "..kkkkk",
  "..kwwwk",
  "..kfffk",
  "..kwwwk",
  "..kuuuk",
  "..kuuwk",
  ".kuuuuk",
  "kwwuukk",
  "kwwwk..",
  ".kkk...",
];
const bun = [
  "...bbbb...",
  "..byyyyb..",
  ".byawyaab.",
  "byayyylyyb",
  "byyylyyyyb",
  "blyyyylylb",
  ".bllllllb.",
  "..bbbbbb..",
];
function plane(c, x, y, t) {
  for (let a = 0; a < 4; a++)
    rect(
      c,
      x - 33 - a * 7 - ((t * 35) % 7),
      y + 6 + (a % 2) * 2,
      5 - a,
      2,
      "#fff3eaab",
    );
  sprite(c, girl.slice(0, 15), x - 16, y - 17);
  sprite(c, boy.slice(0, 16), x, y - 18, 1, true);
  const paint = (a, b, w, h, color) => rect(c, x + a, y + b, w, h, color);
  paint(-28, -7, 10, 15, colors.k);
  paint(-26, -5, 6, 12, colors.f);
  paint(-26, -3, 6, 2, colors.w);
  oval(c, x, y + 5, 24, 9, colors.k);
  oval(c, x, y + 5, 22, 7, "#bd3059");
  paint(-24, 0, 42, 7, colors.f);
  paint(-25, 2, 44, 2, "#ffeab3");
  paint(17, -2, 6, 13, colors.k);
  paint(18, 0, 4, 9, colors.y);
  paint(24, 5, 5, 2, colors.k);
  let blade = Math.round(11 * Math.cos(t * 26));
  paint(26, 5 - blade, 2, blade * 2 + 1, "#fffbea");
  paint(25, 4, 4, 3, colors.k);
  for (let i = 0; i < 7; i++) paint(-6 - i * 2, 6 + i, 16, 2, colors.k);
  for (let i = 1; i < 7; i++)
    paint(-5 - i * 2, 6 + i, 13, 1, i === 2 ? colors.w : colors.y);
}
function basket(c, x, y, t) {
  sprite(c, girl, x - 17, y - 18 + Math.round(Math.sin(t * 8)));
  sprite(c, boy, x + 1, y - 19 + Math.round(Math.cos(t * 8)));
  rect(c, x - 23, y - 1, 46, 5, colors.k);
  rect(c, x - 22, y, 44, 3, colors.y);
  rect(c, x - 20, y + 4, 40, 12, colors.b);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 6; i++)
      rect(
        c,
        x - 18 + i * 6,
        y + 4 + 4 * j,
        6,
        3,
        (i + j) % 2 ? "#f39b49" : "#ffce72",
      );
  sprite(c, love, x - 6, y + 3);
}
function backdrop(c, w, h, t, flight) {
  let sky = c.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, flight ? "#5657aa" : "#f18399");
  sky.addColorStop(0.62, flight ? "#85ceed" : "#ffda9f");
  sky.addColorStop(1, "#ffdec3");
  rect(c, 0, 0, w, h, sky);
  oval(
    c,
    w * 0.77,
    h * 0.21,
    Math.min(16, Math.round(h * 0.16)),
    Math.min(16, Math.round(h * 0.16)),
    "#fff7b9",
  );
  for (let i = 0; i < 9; i++) {
    let x = ((i * 87 + 40 + ((t * -9) % (w + 80)) + w + 80) % (w + 80)) - 40,
      y = (i * 43 + 13) % (h * 0.76);
    oval(c, x, y, 20, 4, "#ffefe4");
    oval(c, x - 4, y - 4, 9, 7, "#fff7ea");
    oval(c, x + 5, y - 3, 6, 5, "#fff7ea");
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < w; i += 2) {
      let top =
        h * (0.76 + 0.073 * j) +
        Math.sin((i + t * (j + 1) * 10) / 26 + j * 4) * h * 0.045;
      rect(c, i, top, 2, h, ["#8681af", "#507e8b", "#388474"][j]);
    }
  if (!flight) {
    rect(c, 0, h - 18, w, 18, "#94c663");
    for (let i = 0; i < w; i += 17)
      rect(c, i, h - 14 + Math.sin(i) * 3, 3, 2, "#fff4b1");
  }
}
let mode,
  phase = "menu",
  frame,
  lastTick,
  time,
  points,
  items,
  velocity,
  altitude,
  target,
  catchX,
  streak,
  spawn,
  pressed = new Set();
const best = (i) => Number(localStorage.getItem("mariano-best-" + i) || 0);
function openClub() {
  enterScreen();
  route = [];
  showMenu();
  club.showModal();
}
function showMenu() {
  cancelAnimationFrame(frame);
  phase = "menu";
  all(".pop").forEach((el) => el.remove());
  $("#choices").hidden = false;
  $("#round").hidden = true;
  $("#backClub").textContent = "← Jardim";
  $("#hold").hidden = true;
  $(".clubTop b").textContent = "Minijogos";
  $("#stats").textContent = "";
  all("#choices button").forEach((b, i) => {
    let c = b.querySelector("canvas").getContext("2d");
    backdrop(c, 180, 56, 0, !i);
    if (i) {
      basket(c, 90, 34, 0);
      sprite(c, bun, 36, 12, 2);
      sprite(c, sock, 135, 20, 2);
    } else {
      plane(c, 90, 28, 0);
      sprite(c, love, 137, 16);
    }
    b.querySelector("span").textContent = "Recorde • " + best(i);
    b.onclick = () => prepare(i);
  });
}
$("#arcade").innerHTML = icon(0) + " Minijogos";
$("#arcade").onclick = openClub;
$("#backClub").onclick = () => (phase === "menu" ? club.close() : showMenu());
club.oncancel = (e) => {
  if (phase !== "menu") {
    e.preventDefault();
    showMenu();
  }
};
club.onclose = () => {
  leaveScreen();
  cancelAnimationFrame(frame);
  phase = "menu";
  pressed.clear();
};
function notice(title, copy, label, fn) {
  $("#notice").hidden = false;
  $("#notice h3").textContent = title;
  $("#notice p").textContent = copy;
  $("#notice button").textContent = label;
  $("#notice button").onclick = fn;
  $("#hold").hidden = true;
  all(".pop").forEach((el) => el.remove());
}
function prepare(i) {
  enterScreen();
  mode = i;
  phase = "ready";
  $("#choices").hidden = true;
  $("#round").hidden = false;
  $("#backClub").textContent = "← Jogos";
  $(".clubTop b").textContent = modes[i];
  field.ariaLabel = modes[i];
  initialize();
  notice(
    i ? "Café da tarde" : "Embarque imediato",
    i
      ? "Arraste a cesta ou use ← e →. Pegue os pães por 30 segundos. A cada 5 seguidos, ganhe 3 pontos extras. Meias tiram 2!"
      : "Toque na tela ou aperte espaço para subir. Passe entre as torres e pegue corações para marcar pontos extras.",
    i ? "Pegar a cesta" : "Decolar",
    resume,
  );
}
function popup(text, x, y) {
  const mark = document.createElement("b");
  mark.className = "pop";
  mark.textContent = text;
  mark.style.left = Math.max(22, Math.min(78, x / 2.4)) + "%";
  mark.style.top = Math.max(12, y / 2.64) + "%";
  $("#round").append(mark);
  mark.animate(
    [
      { transform: "translate(-50%,-100%)" },
      { opacity: 0, transform: "translate(-50%,-190%)" },
    ],
    720,
  ).onfinish = () => mark.remove();
}
function initialize() {
  points = streak = velocity = time = 0;
  target = catchX = 120;
  altitude = 132;
  spawn = 0.25;
  items = mode ? [] : [{ x: 257, y: 132, gap: 108 }];
  draw();
}
function resume() {
  enterScreen();
  $("#notice").hidden = true;
  $("#hold").hidden = false;
  phase = !mode && time === 0 ? "takeoff" : "running";
  pressed.clear();
  field.focus({ preventScroll: true });
  if (phase === "takeoff") {
    $("#stats").textContent = "Toque para voar • Espaço no teclado";
    return;
  }
  lastTick = performance.now();
  frame = requestAnimationFrame(tick);
}
function freeze() {
  if (phase !== "running" && phase !== "takeoff") return;
  phase = "paused";
  cancelAnimationFrame(frame);
  notice(
    "Pausa",
    mode
      ? "Quem colocou uma meia no forno?"
      : "O piloto foi pedir informação a um pombo.",
    "Continuar",
    resume,
  );
}
$("#hold").onclick = freeze;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) freeze();
});
function finish() {
  phase = "over";
  draw();
  let record = points > best(mode);
  if (record) localStorage.setItem("mariano-best-" + mode, points);
  chime(...(record ? [523, 659, 784, 1047] : [392, 294, 262]));
  const jokes = mode
    ? [
        "João jura que a meia era recheada.",
        "O café esfriou, mas o pão tá quentinho!",
        "Vitória pediu um pãozinho. João abriu uma padaria.",
      ]
    : [
        "João, o freio de mão era pra soltar!",
        "Apertem os cintos, o piloto é o amor.",
        "A torre pediu um autógrafo. De longe, por favor.",
      ];
  notice(
    record ? "Novo recorde!" : mode ? "Hora do café!" : "Pouso surpresa!",
    points + " pontos • " + jokes[points % 3],
    "Jogar de novo",
    () => {
      initialize();
      resume();
    },
  );
}
function flap() {
  if (phase === "takeoff") {
    phase = "running";
    lastTick = performance.now();
    frame = requestAnimationFrame(tick);
  }
  velocity = -125;
  chime(440);
}
function steer(e) {
  let r = field.getBoundingClientRect();
  let margin = (23 * 240) / field.width;
  target = Math.min(
    240 - margin,
    Math.max(margin, (240 * (e.clientX - r.left)) / r.width),
  );
}
field.onpointerdown = (e) => {
  if (phase !== "running" && phase !== "takeoff") return;
  field.setPointerCapture(e.pointerId);
  if (mode) steer(e);
  else flap();
};
field.onpointermove = (e) => {
  if (mode && phase === "running" && field.hasPointerCapture(e.pointerId))
    steer(e);
};
club.addEventListener("keydown", (e) => {
  if (phase !== "running" && phase !== "takeoff") return;
  if (e.key === "Escape") {
    e.preventDefault();
    freeze();
    return;
  }
  if (e.target !== field) return;
  if (["Space", "ArrowUp", "ArrowLeft", "ArrowRight"].includes(e.code)) {
    e.preventDefault();
    if (!mode && !e.repeat && ["Space", "ArrowUp"].includes(e.code)) flap();
    pressed.add(e.code);
  }
});
addEventListener("keyup", (e) => pressed.delete(e.code));
addEventListener("blur", freeze);
function fly(dt) {
  const sx = field.width / 240,
    sy = field.height / 264;
  velocity += 342 * dt;
  altitude += velocity * dt;
  if (altitude < 13 || altitude > 253) return finish();
  for (let gate of items) {
    gate.x -= dt * Math.min(111, 68 + time * 0.64);
    let dx = Math.abs(gate.x - 58),
      dy = altitude - gate.y;
    if (
      dx * sx < 18 + 11 * Math.min(sx, 1.3) &&
      (dy < 12 / sy - gate.gap / 2 || dy > gate.gap / 2 - 10 / sy)
    )
      return finish();
    if (dx * sx < 19 && Math.abs(dy) * sy < 16 && !gate.heart) {
      gate.heart = true;
      points += 2;
      chime(784, 988);
    }
    if (!gate.passed && gate.x < 29) {
      gate.passed = true;
      points++;
      chime(659);
    }
  }
  if (items[0].x < -15) items.shift();
  let tail = items.at(-1);
  if (tail.x < 117)
    items.push({
      x: tail.x + 155,
      y: Math.min(188, Math.max(76, tail.y + Math.random() * 106 - 53)),
      gap: Math.max(81, 108 - time * 0.65),
    });
}
function catchFood(dt) {
  const sx = field.width / 240;
  if (time >= 30) return finish();
  let direction =
    Number(pressed.has("ArrowRight")) - Number(pressed.has("ArrowLeft"));
  if (direction)
    target = Math.max(
      23 / sx,
      Math.min(240 - 23 / sx, catchX + direction * dt * 220),
    );
  catchX += Math.max(-350 * dt, Math.min(350 * dt, target - catchX));
  spawn -= dt;
  if (spawn <= 0) {
    items.push({
      x: 15 + Math.random() * 210,
      y: -10,
      sock: time > 3 && Math.random() < 0.24,
      speed: 79 + time * 1.8 + Math.random() * 18,
    });
    spawn = 0.77 - time * 0.011;
  }
  items = items.filter((o) => {
    o.y += dt * o.speed;
    if (o.y >= 217 && o.y <= 231 && Math.abs(o.x - catchX) * sx < 28) {
      if (o.sock) {
        popup("Eca, João!", catchX, 202);
        points = Math.max(0, points - 2);
        streak = 0;
        chime(220, 155);
      } else {
        streak++;
        popup(streak % 5 ? "+1" : "Combo! +4", catchX, 202);
        points += streak % 5 ? 1 : 4;
        chime(523 + (streak % 5) * 65, 784);
      }
      return false;
    }
    if (o.y > 243) {
      if (!o.sock) streak = 0;
      return false;
    }
    return true;
  });
}
function draw() {
  let c = brush;
  // Keep physics in a fixed coordinate system, independent of rotation.
  let sx = field.width / 240,
    sy = field.height / 264;
  backdrop(c, field.width, field.height, time, !mode);
  const towerWidth = Math.min(sx, 1.3);
  if (!mode) {
    for (let g of items) {
      c.save();
      c.translate(g.x * sx, 0);
      c.scale(towerWidth, sy);
      c.translate(-g.x, 0);
      for (let side of [-1, 1]) {
        let y = g.y + (side * g.gap) / 2;
        rect(c, g.x - 10, y, 20, side * 264, "#552a58");
        rect(c, g.x - 8, y, 16, side * 264, "#e65473");
        for (let k = 0; k < 14; k++)
          rect(c, g.x - 8, y + side * (k * 16 + 6), 16, side * 7, "#fff0cf");
        rect(c, g.x + 4, y, 4, side * 264, "#6e245965");
        rect(c, g.x - 13, y, 26, side * 8, "#552a58");
        rect(c, g.x - 11, y + side * 2, 22, side * 4, "#ffb44d");
      }
      c.restore();
      if (!g.heart) sprite(c, love, g.x * sx - 6, g.y * sy - 6);
    }
    plane(c, 58 * sx, altitude * sy, time);
  } else {
    for (let o of items)
      sprite(
        c,
        o.sock ? sock : bun,
        o.x * sx - (o.sock ? 7 : 10),
        o.y * sy - 9,
        2,
      );
    basket(c, catchX * sx, 226 * sy, time);
  }
  let info =
    points +
    " pts • " +
    (mode
      ? Math.ceil(Math.max(0, 30 - time)) + " s • Série " + streak
      : "Recorde " + Math.max(points, best(mode)));
  if (phase === "takeoff") info = "Toque para voar • Espaço no teclado";
  if ($("#stats").textContent !== info) $("#stats").textContent = info;
}
new ResizeObserver(([entry]) => {
  let { width, height } = entry.contentRect;
  if (!width || !height || phase === "menu") return;
  let unit = Math.min(width / 240, height / 264);
  field.width = Math.round(width / unit);
  field.height = Math.round(height / unit);
  draw();
}).observe(field);
function tick(now) {
  if (phase !== "running") return;
  let dt = Math.max(0, Math.min(0.04, (now - lastTick) / 1000));
  lastTick = now;
  time += dt;
  if (mode) catchFood(dt);
  else fly(dt);
  if (phase === "running") {
    draw();
    frame = requestAnimationFrame(tick);
  }
}
