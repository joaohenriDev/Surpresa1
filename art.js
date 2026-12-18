const $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
const colors = {
  G: "#e9af31",
  L: "#ffe664",
  S: "#fffad2",
  k: "#231635",
  b: "#4e2939",
  c: "#854638",
  l: "#bb6750",
  s: "#df8867",
  p: "#ffbd91",
  a: "#ffe1b2",
  r: "#f57879",
  w: "#fff4df",
  n: "#21244f",
  d: "#353a74",
  u: "#5662a1",
  y: "#ffce5c",
  f: "#ee476d",
  h: "#ff90a0",
  g: "#49ac78",
  v: "#23625c",
  t: "#ad254d",
};
const girl = [
  ".....kkkkkk.....",
  "...kkLLLLLLkk...",
  "..kLLLSSSSLLGk..",
  ".kLLSSLLLLLLLGk.",
  ".kLSLLLLGLLGLLk.",
  "kLSLLGLGpsGLLLGk",
  "kLLLGGspppsGLLGk",
  "kLLGspppppppsLGk",
  "kLSGppkkpppkkpGk",
  "kLLGppkwpppkwpsk",
  "kLGsppkkpppkkppk",
  "kLGwprrpppppprrk",
  "kLLGspppbppbppsk",
  "kLSGGssppbbpssk.",
  "kLLGkddssssdkk..",
  "kSLGukddwwdduk..",
  "kLLGudddyddddk..",
  "kLGddkddddddksk.",
  "kLGppknddddnpak.",
  "kGksskddddddkk..",
  "..kkndduddundk..",
  "...kndddndddnk..",
  "...kkkkkkkkkkk..",
  ".....kpskkpsk...",
  ".....kwakkwak...",
  "....kwwwkkwwwk..",
  "....kkkkkkkkkk..",
];
const boy = [
  "......kkk.......",
  "....kkbbkkkkk...",
  "..kkbbbbbbbbkk..",
  ".kkbbkbbkkbbkbk.",
  ".kbkkbbkbbkkkbk.",
  "kkbkbbkkkkkkkbkk",
  "kbbkkkbbkkkskkbk",
  "kkksssssssssckkk",
  ".kspPPPPPPPPpskk",
  ".kppbbppppbbppsk",
  ".kppkkppppkkppck",
  ".kppwkppppwkpppk",
  ".kppkkppppkkpssk",
  ".ksrrpppppprrck.",
  ".kcsppbppbppscK.",
  "..kccssbbsssck..",
  "...kkccsssckk...",
  "..kuddnssndduk..",
  "..kududnnddddk..",
  "..kddudddddddk..",
  "..kskdddddndpk..",
  "..kpknddddnsak..",
  "..kkknnnnnnkkk..",
  "....kdddnnddk...",
  "....kdnnknndk...",
  "....knnnknnnk...",
  "...kwwwkkwwwk...",
  "...kkkkkkkkkk...",
].map((row) => row.toLowerCase());
const love = [
  "..kkk...kkk..",
  ".khhhk.khhhk.",
  "khwwhhkhhhhhk",
  "khwhhhhhhhhhk",
  "khhhhhhhhhhfk",
  "kfhhhhhhhhffk",
  ".kfhhhhhhffk.",
  "..kfhhhhffk..",
  "...kfffffk...",
  "....kfffk....",
  ".....kfk.....",
  "......k......",
];
const flower = [
  "..tt.tt..",
  ".thhfhhft",
  "thwfthhft",
  "thftffft.",
  ".tffffft.",
  "..ttftt..",
  "....v..gg",
  "gg..v.ggv",
  "vgg.vvvv.",
  ".vvvv....",
  "....v....",
];
function rect(c, x, y, w, h, color) {
  c.fillStyle = color;
  c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
}
function sprite(c, rows, x, y, size = 1, flip = false) {
  rows.forEach((row, j) =>
    [...row].forEach((ch, i) => {
      if (colors[ch])
        rect(
          c,
          x + (flip ? row.length - i - 1 : i) * size,
          y + j * size,
          size,
          size,
          colors[ch],
        );
    }),
  );
}
function oval(c, x, y, w, h, color) {
  for (let j = -h; j <= h; j++) {
    let a = Math.round(w * Math.sqrt(1 - (j * j) / (h + 0.3) ** 2));
    rect(c, x - a, y + j, 2 * a + 1, 1, color);
  }
}
function chapel(c, x, y, s) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  let box = (...args) => rect(c, ...args),
    ink = "#472651",
    roof = "#984775",
    cream = "#ffdfaf";
  box(-12, -13, 27, 14, ink);
  box(-11, -12, 25, 12, "#b67392");
  for (let i = 0; i < 10; i++)
    box(-14 + i, -13 - i, 32 - 2 * i, 1, i % 3 ? roof : "#c36078");
  box(-9, -27, 13, 27, ink);
  box(-8, -27, 11, 27, cream);
  box(1, -27, 2, 27, "#efa58e");
  for (let i = 0; i < 13; i++) {
    let w = Math.ceil((13 - i) * 0.63);
    box(-3 - w, -26 - i, 2 * w + 1, 1, ink);
    box(-2 - w, -26 - i, w, 1, roof);
  }
  box(-3, -43, 1, 7, "#ffdf80");
  box(-5, -41, 5, 1, "#fff3bd");
  for (let [a, b, r] of [
    [-3, -6, 3],
    [-3, -21, 2],
    [8, -7, 2],
  ]) {
    oval(c, a, b, r, r, ink);
    box(a - r, b, 2 * r + 1, r * 2, ink);
    box(a - r + 1, b - 1, 2 * r - 1, r * 2, "#ffb054");
    box(a, b - 1, 1, r * 2, "#fff9bb");
  }
  box(-5, -14, 5, 1, roof);
  box(-3, -16, 1, 6, roof);
  box(-11, -1, 16, 2, "#d79891");
  c.restore();
}
sprite($("#home canvas").getContext("2d"), love, 0, 0);
const bg = $("#sky"),
  ctx = bg.getContext("2d");
const quietMotion = matchMedia("(prefers-reduced-motion: reduce)");
let paintCouple;
// Pose the pixel rows separately so the feet stay grounded while breathing.
function actor(
  c,
  model,
  x,
  y,
  size,
  clock,
  step = 0,
  flip = false,
  cheer = false,
) {
  const isGirl = model === girl;
  const tick = clock + (isGirl ? 0 : 740);
  const blink = tick % 3460 < 130;
  const breathing = !step && Math.sin(tick / 385) > 0.35;
  const startEyes = isGirl ? 8 : 10;
  const hairSway = isGirl && (step || Math.sin(tick / 455) > 0.5);
  c.save();
  c.translate(Math.round(x), Math.round(y));
  c.scale(flip ? -size : size, size);
  model.forEach((row, i) => {
    const leg = i >= model.length - 4;
    if (blink && i >= startEyes && i < startEyes + 3) {
      if (!isGirl && i === 10) row = ".kppppppppppppck";
      if (!isGirl && i === 11) row = ".kppkkppppkkpppk";
      if (!isGirl && i === 12) row = ".kpppppppppppssk";
      if (isGirl && i === 8) row = "kLSGppppppppppGk";
      if (isGirl && i === 9) row = "kLLGppkkpppkkpsk";
      if (isGirl && i === 10) row = "kLGspppppppppppk";
    }
    for (let j = 0; j < row.length; j++) {
      const color = colors[row[j]];
      if (!color) continue;
      const side = j < 8 ? -1 : 1;
      let dx = 0,
        dy = 0;
      if (leg && step) {
        dx = side * step;
        if (step === side) dy = -2;
      } else if (i < model.length - 6 && breathing) dy = -1;
      if (hairSway && j < 3 && i >= 15 && i <= 18) dx = -1;
      if (
        i >= 17 &&
        i < model.length - 5 &&
        (j >= 12 || j < 5) &&
        "psa".includes(row[j])
      ) {
        if (cheer) {
          dx = side * 2;
          dy = -4;
        } else if (step) dy = side * step;
      }
      rect(c, j - 8 + dx, i - model.length + dy, 1, 1, color);
    }
  });
  c.restore();
}
function landscape() {
  const c = ctx,
    W = (bg.width = Math.round(
      innerWidth / Math.max(2, innerHeight / 244, innerWidth / 540),
    )),
    H = (bg.height = Math.round((innerHeight * W) / innerWidth)),
    X = Math.floor(W / 2),
    Y = Math.floor(H * 0.84);
  let seed = 71;
  function rand(n) {
    seed = (seed * 16807) % 2147483647;
    return Math.floor((seed / 2147483647) * n);
  }
  let box = (...a) => rect(c, ...a),
    blob = (...a) => oval(c, ...a);
  let sky = c.createLinearGradient(0, 0, 0, H * 0.76);
  ["#181641", "#33266f", "#754397", "#d773ae", "#ffaf9c", "#ffdd9d"].forEach(
    (v, i) => sky.addColorStop([0, 0.32, 0.61, 0.8, 0.92, 1][i], v),
  );
  box(0, 0, W, H, sky);
  for (let i = 0; i < W * 0.7; i++) {
    let x = rand(W),
      y = rand(H * 0.61);
    if (Math.abs(x - X) < W * 0.21 && y < H * 0.55) continue;
    box(x, y, 1, 1, i % 2 ? "#ffd6c5" : "#ffffff85");
    if (i % 10 === 0) {
      box(x - 1, y, 3, 1, "#fff2bc");
      box(x, y - 2, 1, 5, "#fff2bc");
    }
  }
  let mx = Math.round(W * (W < 240 ? 0.1 : 0.155)),
    my = Math.round(H * (W < 240 ? 0.19 : 0.28)),
    mr = Math.min(11, Math.floor(W * 0.043));
  c.shadowColor = "#ffd698";
  c.shadowBlur = 9;
  blob(mx, my, mr, mr, "#fff1b5");
  c.shadowBlur = 0;
  blob(mx + 4, my - 3, mr - 1, mr - 1, sky);
  for (let i = 0; i < 39; i++) {
    let x = rand(W),
      y = H * (0.39 + rand(33) / 100);
    if (y < H * 0.59 && Math.abs(x - X) < W * 0.32) continue;
    for (let j = 0; j < 8; j++) {
      let a = x + rand(35),
        r = rand(9) + 2;
      blob(a, y, r * 2, r, "#ffb2b455");
      blob(a, y + 2, r * 2, r, "#df82ad");
    }
    box(x - 15, y + 4, rand(72) + 16, 2, "#ffb49e");
  }
  for (let j = 0; j < 4; j++)
    for (let x = 0; x < W; x++) {
      let y =
        H * (0.67 + 0.033 * j) +
        Math.sin(x / 21 + j * 3) * 6 +
        Math.cos(x / 12 + j) * 3 -
        rand(j + 1);
      box(x, y, 1, H, ["#b46599", "#895190", "#603f81", "#403566"][j]);
    }
  let shore = H * 0.755;
  box(0, shore, W, H, "#8c669f");
  for (let i = 0; i < W * 2; i++) {
    let x = rand(W);
    box(
      x,
      shore + rand(H * 0.12),
      rand(13) + 1,
      1,
      Math.abs(x - X) < rand(W * 0.4) ? "#ffc398" : "#705496",
    );
  }
  let cx = Math.floor(0.79 * W),
    cy = Math.floor(0.7 * H);
  blob(cx + 20, cy + 11, Math.floor(W * 0.24), 13, "#453769");
  chapel(c, cx, cy, W < 175 ? 0.75 : 1);
  function bush(x, y, r, palette) {
    for (let i = 0; i < 16; i++) {
      let a = x + rand(r * 2) - r,
        b = y + rand(r) - r / 2,
        z = rand(r * 0.44) + 2;
      blob(a, b, z, z, palette[0]);
      blob(a, b + 2, z, z, palette[1]);
      blob(a, b + 5, z, z, palette[2]);
    }
  }
  for (let side of [0, 1]) {
    let edge = W * side,
      sign = side ? -1 : 1;
    for (let j = 0; j < 8; j++)
      bush(edge + sign * rand(W * 0.17), Y - 15 - rand(18), 9, [
        "#735184",
        "#433869",
        "#312952",
      ]);
    box(edge + sign * W * 0.055 - 5, H * 0.45, 10, H * 0.55, "#251b40");
    for (let i = 0; i < 55; i++)
      box(
        edge + sign * (W * 0.055 + i * Math.min(0.44, W * 0.001)) - 3,
        H * 0.66 - i,
        5,
        5,
        "#251b40",
      );
    for (let j = 0; j < 16; j++)
      bush(
        edge + sign * rand(W * 0.09),
        H * 0.35 + rand(H * 0.22),
        Math.min(19, Math.floor(W * 0.055)),
        ["#ad578d", "#703d80", "#43265f"],
      );
  }
  for (let x = 0; x < W; x++) {
    let y = Y - 4 - Math.floor((1 - Math.cos(((x - X) / W) * 6)) * 4) - rand(3);
    box(x, y, 1, H, "#342650");
    box(x, y, 1, 12, "#456372");
    box(x, y, 1, 5, "#84a679");
    for (let j = 0; j < 6; j++)
      box(x, y + rand(15), 2, 1, ["#c7bd75", "#627e77", "#364460"][rand(3)]);
  }
  for (let i = 0; i < W * 0.6; i++) {
    let x = rand(W),
      y = Y + rand(H - Y);
    if (Math.abs(x - X) < 24 && y < Y + 16) continue;
    blob(x, y, 6, 4, "#253055");
    box(x, y - 4, 1, 6, "#488579");
    if (i % 5 === 0) sprite(c, flower, x - 4, y - 9);
    else {
      box(x - 1, y - 5, 3, 2, ["#ff95ab", "#ffc580", "#bc86d9"][rand(3)]);
      box(x, y - 6, 1, 2, "#fff5b2");
    }
  }
  let size = Math.max(1, W > 180 ? Math.floor(H / 117) : 1);
  blob(X, Y + 1, size * 17, 2, "#32204499");
  const still = document.createElement("canvas");
  still.width = W;
  still.height = H;
  still.getContext("2d").drawImage(bg, 0, 0);
  paintCouple = (t) => {
    c.drawImage(still, 0, 0);
    actor(c, girl, X - 8 * size, Y, size, t);
    actor(c, boy, X + 8 * size, Y, size, t);
    sprite(
      c,
      love,
      X - 6,
      Y - 28 * size - 15 + Math.round(2 * Math.sin(t / 380)),
    );
  };
  paintCouple(1400);
}
landscape();
addEventListener("resize", landscape);
