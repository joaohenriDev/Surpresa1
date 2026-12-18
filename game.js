const icons = [
  "M3 5h18v3h2v12h-6v-3H7v3H1V8h2zm2 2v2H3v8h2v-2h14v2h2V9h-2V7zm2 1h2v2h2v2H9v2H7v-2H5v-2h2zm8 3h2v2h-2zm3-3h2v2h-2z",
  "M9 1h6v6h6v5h-6v11H9V12H3V7h6zm2 2v6H5v1h6v11h2V10h6V9h-6V3z",
  "M1 4h9v2h4V4h9v16h-9v2h-4v-2H1zm2 2v12h7V8H8V6zm18 0h-5v2h-2v10h7z",
  "M4 2h6v2h4V2h6v5h3v7h-2v8H3v-8H1V7h3zm2 2v3h4V6H8V4zm12 0h-2v2h-2v1h4zM3 9v3h7V9zm18 0h-7v3h7zM5 14v6h5v-6zm14 0h-5v6h5z",
  "M2 9h5V7h2V5h2V3h2v18h-2v-2H9v-2H7v-2H2zm14-1h2v2h2V8h2v2h-2v4h2v2h-2v-2h-2v2h-2v-2h2v-4h-2z",
  "M2 9h5V7h2V5h2V3h2v18h-2v-2H9v-2H7v-2H2zm14-1h2v8h-2zm3-4h2v3h2v10h-2v3h-2v-4h2V8h-2z",
];
const icon = (i) =>
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path fill-rule="evenodd" d="' +
  icons[i] +
  '"/></svg>';
let audioCtx,
  enabled = false;
function chime(...notes) {
  if (!enabled) return;
  notes.forEach((f, i) => {
    let o = audioCtx.createOscillator(),
      g = audioCtx.createGain(),
      t = audioCtx.currentTime + 0.11 * i;
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.09, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
    o.connect(g).connect(audioCtx.destination);
    o.start(t);
    o.stop(t + 0.4);
  });
}
$("#sound").innerHTML = icon(4);
$("#sound").onclick = () => {
  audioCtx ??= new AudioContext();
  audioCtx.resume();
  enabled = !enabled;
  $("#sound").innerHTML = icon(enabled ? 5 : 4);
  $("#sound").ariaLabel = enabled ? "Desativar som" : "Ativar som";
  chime(523, 659, 784);
};
const dialog = $("#story"),
  map = $("#map"),
  pen = map.getContext("2d");
function story(title, text, choices) {
  let c = $("#story canvas").getContext("2d");
  c.clearRect(0, 0, 100, 40);
  sprite(c, girl, 32, 12);
  sprite(c, boy, 50, 11);
  sprite(c, love, 44, 0);
  $("#story h2").textContent = title;
  $("#story p").textContent = text;
  let actions = $("#story div");
  actions.replaceChildren();
  for (let [label, fn] of Object.entries(choices)) {
    let b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => {
      dialog.close();
      fn();
    };
    actions.append(b);
  }
  dialog.showModal();
}
let route = [],
  playing = false;
// Keep the document as the fullscreen root so modal dialogs stay usable.
let ownScreen = false,
  requesting = false;
async function enterScreen() {
  if (
    requesting ||
    document.fullscreenElement ||
    document.webkitFullscreenElement
  )
    return;
  const root = document.documentElement;
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (!request) return;
  try {
    requesting = true;
    await request.call(root, { navigationUI: "hide" });
    ownScreen = true;
    if (!playing && !$("#club").open && !dialog.open) leaveScreen();
  } catch {
    /* The full viewport layout also works without native fullscreen. */
  } finally {
    requesting = false;
  }
}
async function leaveScreen() {
  if (!ownScreen || playing || $("#club").open) return;
  ownScreen = false;
  if (document.fullscreenElement || document.webkitFullscreenElement) {
    try {
      await (document.exitFullscreen || document.webkitExitFullscreen).call(
        document,
      );
    } catch {}
  }
}
function page(id) {
  stopCamera();
  boxContent.style.display = "none";
  boxContent.replaceChildren();
  playing = id === "game";
  if (playing) enterScreen();
  else leaveScreen();
  route = [];
  all("main > *").forEach(
    (el) => (el.hidden = el.id !== (id === "home" ? "title" : id)),
  );
  document.body.classList.toggle("inside", id !== "home");
  all("nav button").forEach((b) => {
    b.removeAttribute("aria-current");
    if (b.dataset.page === (playing ? "home" : id))
      b.setAttribute("aria-current", "page");
  });
  scrollTo(0, 0);
}
$("#home").onclick = () => page("home");
all("nav button").forEach((b, i) => {
  b.insertAdjacentHTML("afterbegin", icon(i));
  b.onclick = () => page(b.dataset.page);
});
all(".surprise-card").forEach((card) => {
  card.tabIndex = 0;
  card.role = "button";
  card.onkeydown = (e) => {
    if (["Enter", " "].includes(e.key)) {
      e.preventDefault();
      card.click();
    }
  };
  card.addEventListener("click", () =>
    boxContent.scrollIntoView({ block: "start" }),
  );
});
const levels = [
  [
    "O primeiro encontro",
    "O vento espalhou as rosas do nosso buquê! Ajude Vitória a colher três e encontrar João na capela.",
    [
      "R..#....C",
      ".#...##..",
      ".#.#...#.",
      "...###.R.",
      "##...#.#.",
      "...#...#.",
      ".#.###...",
      ".#...#.##",
      "S..#....R",
    ],
  ],
  [
    "Chuva de verão",
    "Agora é a vez de João. Cada passo move a nuvem até a marca vermelha. Se pegar chuva, você volta ao início com as rosas que já colheu.",
    [
      "R..##...C",
      ".#....#..",
      "...##.#.R",
      "##.##.###",
      ".........",
      ".###.##..",
      "...#....#",
      ".#.####..",
      "S#......R",
    ],
    [36, 37, 38, 39, 40, 41, 42, 43, 44],
  ],
  [
    "A ponte dourada",
    "Vitória achou um riacho. Pegue a chave para baixar a ponte e atravessar.",
    [
      "R..#....C",
      ".#.#.##.#",
      ".#...#...",
      "...#...#R",
      "~~~~B~~~~",
      "..#...#..",
      "R...#...#",
      "###.###..",
      "S.......K",
    ],
    [45, 46, 55, 56, 57],
  ],
  [
    "Cartas de longe",
    "João encontrou duas estrelas irmãs. Pise em uma para aparecer na outra.",
    [
      "R...#..#C",
      "###.#.#..",
      "....#...#",
      ".#.###.##",
      ".#..#...R",
      "###.#.###",
      "..R.#...#",
      ".#.##.#..",
      "S#..*#..*",
    ],
    [18, 19, 20, 21],
  ],
  [
    "Sob o manto de Maria",
    "Falta pouco para o sino tocar! Reúna as últimas rosas e leve o buquê a Nossa Senhora.",
    [
      "*..#R...C",
      ".#.#.###.",
      ".#...#...",
      "...#...#R",
      "~~~~~~B~~",
      "..#......",
      "R...#...#",
      "##.###.#.",
      "S....K#.*",
    ],
    [27, 28, 29, 20, 21, 22],
    [48, 49, 50, 51, 52, 53],
  ],
];
const letters = [
  "Guardei a primeira rosa entre as páginas do seu livro. Assim, quando a história acabar, a nossa continua.",
  "Se chover no caminho de volta, a gente divide o guarda-chuva. E, se não couber, dança.",
  "Gosto de quando você segura a minha mão para atravessar e esquece de soltar do outro lado.",
  "Quando bater a saudade, olha pro céu. Nas minhas orações, eu já estou aí com você.",
  "Quinze rosas e uma oração por nós dois. Maria, cuida do nosso amor nos dias de sol e nos de chuva. Vitória, cada pedacinho do meu coração é seu!",
];
let state = JSON.parse(localStorage.getItem("jardim-v1") || "null");
function save() {
  localStorage.setItem("jardim-v1", JSON.stringify(state));
  $("#start span").textContent = state?.done
    ? "Jogar de novo"
    : state
      ? "Continuar"
      : "Jogar agora";
}
save();
const tiles = () => levels[state.n][2].join("");
function begin(n) {
  motion = null;
  let pos = levels[n][2].join("").indexOf("S");
  state = { n, pos, turn: 0, key: false, roses: [] };
  save();
  page("game");
  render();
}
function intro(n) {
  story(levels[n][0], levels[n][1], {
    Começar: () => begin(n),
    Voltar: () => page("home"),
  });
}
$("#start").onclick = () => {
  enterScreen();
  if (!state || state.done) intro(0);
  else if (state.pending) intro(state.n);
  else {
    page("game");
    render();
  }
};
$("#help").onclick = () =>
  story(
    "Como jogar",
    "Toque em um ponto do jardim para caminhar até ele ou dê um passo por vez com as setas. Colha três rosas em cada fase e vá até a capela. Fuja das nuvens, pegue a chave da ponte e use as estrelas para saltar entre caminhos.",
    { Entendi: () => {} },
  );
function pauseGame() {
  route = [];
  story("Uma pausa", levels[state.n][1], {
    Continuar: enterScreen,
    Minijogos: openClub,
    "Reiniciar fase": () => begin(state.n),
    Sair: () => page("home"),
  });
}
$("#pause").onclick = pauseGame;
document.addEventListener("visibilitychange", () => {
  if (document.hidden && playing && !dialog.open && !$("#club").open)
    pauseGame();
});
const coord = (i) => [(i % 9) * 22 + 11, Math.floor(i / 9) * 22 + 11];
function clouds(t) {
  return levels[state.n]
    .slice(3)
    .map(
      (path) => path[Math.abs((t % (2 * path.length - 2)) - path.length + 1)],
    );
}
function adjacent(i) {
  return [-1, -9, 9, 1].map((d) => {
    let j = i + d;
    return j < 0 ||
      j >= 81 ||
      Math.abs((j % 9) - (i % 9)) > 1 ||
      ("#~" + (state.key ? "" : "B")).includes(tiles()[j])
      ? -1
      : j;
  });
}
function pathTo(end) {
  let queue = [[state.pos]],
    seen = new Set([state.pos]);
  for (let path of queue) {
    let i = path.at(-1);
    if (i === end) return path.slice(1);
    for (let j of adjacent(i))
      if (j >= 0 && !seen.has(j)) {
        seen.add(j);
        queue.push([...path, j]);
      }
  }
  return [];
}
map.onclick = (e) => {
  let r = map.getBoundingClientRect();
  let x = Math.floor(
      ((e.clientX - r.left - map.clientLeft) * 9) / map.clientWidth,
    ),
    y = Math.floor(
      ((e.clientY - r.top - map.clientTop) * 9) / map.clientHeight,
    );
  route = pathTo(y * 9 + x);
  if (!route.length) render("Escolha um caminho livre.");
  else step(route.shift());
};
function move(d) {
  route = [];
  let j = adjacent(state.pos)[d];
  if (j >= 0) step(j);
}
all("#pad button").forEach((b) => (b.onclick = () => move(+b.dataset.dir)));
addEventListener("keydown", (e) => {
  if (!playing || dialog.open || $("#club").open) return;
  if (e.key === "Escape") return pauseGame();
  let d = ["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"].indexOf(e.key);
  if (d >= 0) {
    e.preventDefault();
    move(d);
  }
});
function burst(j) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const [x, y] = coord(j),
    r = map.getBoundingClientRect();
  for (let i = 0; i < 7; i++) {
    let star = document.createElement("span");
    star.textContent = i % 2 ? "♥" : "✦";
    star.style.cssText =
      "position:fixed;pointer-events:none;color:" +
      (i % 2 ? "#ff457c" : "#fff5ac") +
      ";left:" +
      (r.x + (x * r.width) / 198) +
      "px;top:" +
      (r.y + (y * r.height) / 198) +
      "px";
    $("#game").append(star);
    star.animate(
      [
        { transform: "translate(-50%,-50%)" },
        {
          opacity: 0,
          transform:
            "translate(" +
            Math.round(48 * Math.cos(i)) +
            "px," +
            Math.round(40 * Math.sin(i) - 35) +
            "px)",
        },
      ],
      650,
    ).onfinish = () => star.remove();
  }
}
function step(j) {
  let { pos, n, roses } = state,
    grid = tiles(),
    tile = grid[j],
    old = clouds(state.turn),
    now = clouds(++state.turn);
  let msg = "";
  motion = { from: pos, to: j, at: performance.now(), celebrate: false };
  if (Math.abs(j - pos) === 1) facesLeft = j < pos;
  state.pos = j;
  if (now.includes(j) || old.some((p, k) => p === j && now[k] === pos)) {
    state.pos = grid.indexOf("S");
    motion = null;
    route = [];
    msg = [
      "Banho grátis! As rosas sobreviveram.",
      "Cadê o guarda-chuva, João?",
      "Cabelo molhado, buquê intacto!",
    ][turnJoke++ % 3];
    chime(392, 294);
  } else if (tile === "R" && !roses.includes(j)) {
    roses.push(j);
    motion.celebrate = true;
    burst(j);
    chime(523, 659, 784);
    msg =
      roses.length === 3
        ? "Buquê pronto! Vá à capela."
        : "Mais uma rosa para Maria!";
  } else if (tile === "K" && !state.key) {
    state.key = true;
    chime(659, 880);
    msg = "Ponte aberta!";
  } else if (tile === "*") {
    motion = null;
    state.pos =
      j === grid.indexOf("*") ? grid.lastIndexOf("*") : grid.indexOf("*");
    route = [];
    chime(880, 1100);
    msg = "Um salto pelas estrelas!";
  } else if (tile === "C") {
    route = [];
    if (roses.length < 3) msg = "Ainda faltam rosas no jardim.";
    else {
      chime(523, 659, 784, 1046);
      render();
      let last = n === 4;
      if (last) {
        state.done = true;
        save();
      } else {
        let next = n + 1;
        state = {
          n: next,
          pos: levels[next][2].join("").indexOf("S"),
          roses: [],
          key: false,
          turn: 0,
          pending: true,
        };
        save();
      }
      playing = false;
      story(
        last ? "Um buquê para Maria" : "Bilhete " + (n + 1) + " de 5",
        letters[n],
        last
          ? {
              "Rezar o terço": () => page("rosary"),
              Surpresas: () => page("gifts"),
              Início: () => page("home"),
            }
          : {
              "Próxima fase": () => intro(n + 1),
              Minijogos: () => {
                page("home");
                openClub();
              },
              Sair: () => page("home"),
            },
      );
      return;
    }
  }
  save();
  render(msg);
}
dialog.oncancel = () => {
  if (!playing) page("home");
};
setInterval(() => {
  if (playing && !dialog.open && route.length) step(route.shift());
}, 210);
let turnJoke = 0;
function render(msg) {
  let { n, pos, turn, key, roses } = state;
  $("#level").textContent = n + 1 + "/5 • " + levels[n][0];
  $("#score").textContent = "♥ " + roses.length + "/3";
  $("#tip").textContent =
    msg ||
    (roses.length === 3
      ? "Encontre a capela!"
      : !key && tiles().includes("K")
        ? "Ache a chave para abrir a ponte."
        : "Toque no caminho para colher as rosas.");
  let c = pen;
  const grid = tiles();
  const path = ["#f8d690", "#f2c89d", "#ffe0a4", "#dac4db", "#f0bfaa"][n];
  const walkable = (j) => grid[j] && !"#~B".includes(grid[j]);
  [...grid].forEach((t, i) => {
    let [x, y] = coord(i);
    rect(
      c,
      x - 11,
      y - 11,
      22,
      22,
      ["#9ac77e", "#80bd9a", "#b3c57c", "#88b1ad", "#b2adce"][n],
    );
    for (let a = 0; a < 6; a++)
      rect(
        c,
        x - 10 + ((13 * i + 7 * a) % 20),
        y - 10 + ((i * 17 + 3 * a) % 20),
        2,
        1,
        a % 2 ? "#fff2b857" : "#29586740",
      );
    if (walkable(i)) {
      oval(c, x, y, 8, 8, path);
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        if ((i % 9) + dx < 0 || (i % 9) + dx > 8 || !walkable(i + dx + 9 * dy))
          continue;
        rect(c, x - 7 + dx * 5, y - 7 + dy * 5, 14, 14, path);
      }
      for (let k = 0; k < 4; k++)
        rect(
          c,
          x - 6 + ((i * 7 + k * 4) % 12),
          y - 6 + ((i * 3 + k * 5) % 12),
          2,
          1,
          k % 2 ? "#cd875953" : "#fffbe491",
        );
      if (i % 3 === 1) {
        rect(c, x - 10, y - 9, 3, 1, "#fff7dc");
        rect(c, x - 9, y - 10, 1, 3, "#fff7dc");
        rect(c, x - 9, y - 9, 1, 1, "#f5964d");
      }
    }
    if (t === "#") {
      let pink = (i + n) % 4 === 0 || n === 3;
      oval(c, x, y + 7, 10, 4, "#33435166");
      rect(c, x - 3, y + 3, 6, 7, "#643349");
      rect(c, x - 2, y + 4, 2, 5, "#af6252");
      for (let [a, b, r] of [
        [0, -4, 7],
        [-5, 0, 5],
        [5, 0, 5],
        [0, 2, 5],
      ]) {
        oval(c, x + a, y + b, r, r, pink ? "#763b68" : "#244d53");
        oval(c, x + a, y + b - 1, r - 1, r - 1, pink ? "#dc6590" : "#33856a");
        oval(
          c,
          x + a - 1,
          y + b - 3,
          r - 2,
          r - 3,
          pink ? "#ffa7ab" : "#75b854",
        );
      }
      for (let k = 0; k < 4; k++)
        rect(
          c,
          x - 7 + k * 4,
          y - 7 + ((i + k * 7) % 10),
          2,
          2,
          pink ? "#fff2bf" : "#c1e36f",
        );
    }
    if (t === "~" || t === "B") {
      rect(c, x - 11, y - 11, 22, 22, "#3684ba");
      for (let side of [-1, 1]) {
        rect(c, x - 11, y + side * 9 - 2, 22, 4, "#46c2ca");
        rect(c, x - 11, y + side * 10, 22, 1, "#e8f7c9");
      }
      for (let a = 0; a < 4; a++)
        rect(
          c,
          x - 9 + ((a * 7 + i + turn) % 13),
          y - 8 + a * 5,
          6,
          1,
          "#99e5e0",
        );
      if (t === "B" && key)
        for (let a = 0; a < 5; a++)
          rect(c, x - 10, y - 10 + a * 4, 20, 3, "#ffd090");
    }
    if (t === "R" && !roses.includes(i)) {
      oval(c, x, y, 10, 10, "#d58152");
      oval(c, x, y - 1, 9, 9, "#fff6c5");
      rect(c, x + 5, y - 9, 1, 5, "white");
      rect(c, x + 3, y - 7, 5, 1, "white");
      sprite(c, flower, x - 4, y - 6);
    }
    if (t === "C") chapel(c, x + 1, y + 9, 0.5);
    if (t === "K" && !key)
      sprite(
        c,
        [
          "..yyy..",
          ".yaayy.",
          ".y..yy.",
          ".yyyyy.",
          "...y...",
          "...y...",
          "...yyy.",
          "...y...",
          "...yyy.",
        ],
        x - 7,
        y - 9,
        2,
      );
    if (t === "*")
      sprite(
        c,
        [
          "...y...",
          "..yay..",
          "yyyayyy",
          ".yaaay.",
          "..yyy..",
          ".yy.yy.",
          ".y...y.",
        ],
        x - 7,
        y - 7,
        2,
      );
    if (route.includes(i)) oval(c, x, y, 2, 2, "#fff8e8");
  });
  for (let i of clouds(turn)) {
    let [x, y] = coord(i);
    sprite(
      c,
      [
        "...ddd...",
        "..duuudd.",
        ".duuuuuud",
        "duknunkud",
        "ddduuuddd",
        "..u.u.u..",
        ".u.u.u...",
      ],
      x - 9,
      y - 7,
      2,
    );
  }
  clouds(turn + 1).forEach((i) => {
    let [x, y] = coord(i);
    rect(c, x - 5, y + 8, 11, 2, "#bd3a61");
  });
  scenery.getContext("2d").drawImage(map, 0, 0);
  paintHero(performance.now());
}
const scenery = document.createElement("canvas");
scenery.width = map.width;
scenery.height = map.height;
let motion = null,
  facesLeft = false;
function paintHero(t) {
  const { pos, n, turn } = state;
  let [x, y] = coord(pos);
  let stride = 0,
    jump = 0;
  if (motion && motion.to === pos && !quietMotion.matches) {
    const elapsed = t - motion.at;
    const progress = Math.min(1, elapsed / 175);
    const [a, b] = coord(motion.from);
    x = a + (x - a) * progress;
    y = b + (y - b) * progress;
    if (progress < 1) {
      stride = turn % 2 ? 1 : -1;
      jump = 2 * Math.sin(progress * Math.PI);
    }
    if (motion.celebrate)
      jump += 6 * Math.sin(Math.PI * Math.min(1, elapsed / 350));
    if (elapsed > 350) motion = null;
  }
  pen.drawImage(scenery, 0, 0);
  const foot = Math.max(29 + jump, y + 10);
  oval(pen, x, foot - 2, 9, 3, "#24153370");
  actor(
    pen,
    n % 2 ? boy : girl,
    x,
    foot - jump,
    1,
    quietMotion.matches ? 1400 : t,
    stride,
    facesLeft,
    jump > 3,
  );
}
let lastPaint = 0;
function animateGarden(t) {
  requestAnimationFrame(animateGarden);
  if (
    quietMotion.matches ||
    $("#club").open ||
    t - lastPaint < (playing && motion ? 25 : 80)
  )
    return;
  lastPaint = t;
  if (dialog.open) {
    const c = $("#story canvas").getContext("2d");
    c.clearRect(0, 0, 100, 40);
    actor(c, girl, 40, 40, 1, t);
    actor(c, boy, 58, 40, 1, t);
    sprite(c, love, 44, Math.round(Math.sin(t / 320)));
  } else if (playing) paintHero(t);
  else if (!$("#title").hidden) paintCouple(t);
}
requestAnimationFrame(animateGarden);
