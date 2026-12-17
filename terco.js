const mysteries = {
  Gozosos: [
    "A Anunciação do anjo a Maria",
    "A visita de Maria a Isabel",
    "O nascimento de Jesus",
    "A apresentação de Jesus no Templo",
    "O encontro de Jesus no Templo",
  ],
  Luminosos: [
    "O batismo de Jesus no Jordão",
    "As bodas de Caná",
    "O anúncio do Reino de Deus",
    "A transfiguração de Jesus",
    "A instituição da Eucaristia",
  ],
  Dolorosos: [
    "A agonia de Jesus no Horto",
    "A flagelação de Jesus",
    "A coroação de espinhos",
    "Jesus carrega a cruz",
    "A crucificação e morte de Jesus",
  ],
  Gloriosos: [
    "A ressurreição de Jesus",
    "A ascensão de Jesus ao céu",
    "A vinda do Espírito Santo",
    "A assunção de Maria",
    "A coroação de Maria no céu",
  ],
};
const cross = [
  "Sinal da cruz",
  "Em nome do Pai e do Filho e do Espírito Santo. Amém.",
];
const creed = [
  "Creio",
  "Creio em Deus Pai todo-poderoso, criador do céu e da terra. E em Jesus Cristo, seu único Filho, nosso Senhor, que foi concebido pelo poder do Espírito Santo, nasceu da Virgem Maria, padeceu sob Pôncio Pilatos, foi crucificado, morto e sepultado, desceu à mansão dos mortos, ressuscitou ao terceiro dia, subiu aos céus, está sentado à direita de Deus Pai todo-poderoso, donde há de vir a julgar os vivos e os mortos. Creio no Espírito Santo, na santa Igreja Católica, na comunhão dos santos, na remissão dos pecados, na ressurreição da carne e na vida eterna. Amém.",
];
const father = [
  "Pai-Nosso",
  "Pai nosso que estais nos céus, santificado seja o vosso nome. Venha a nós o vosso Reino. Seja feita a vossa vontade, assim na terra como no céu. O pão nosso de cada dia nos dai hoje. Perdoai-nos as nossas ofensas, assim como nós perdoamos a quem nos tem ofendido. E não nos deixeis cair em tentação, mas livrai-nos do mal. Amém.",
];
const hail = [
  "Ave-Maria",
  "Ave Maria, cheia de graça, o Senhor é convosco. Bendita sois vós entre as mulheres e bendito é o fruto do vosso ventre, Jesus. Santa Maria, Mãe de Deus, rogai por nós, pecadores, agora e na hora da nossa morte. Amém.",
];
const glory = [
  "Glória ao Pai",
  "Glória ao Pai, ao Filho e ao Espírito Santo. Como era no princípio, agora e sempre. Amém.",
];
const fatima = [
  "Jaculatória de Fátima",
  "Ó meu Jesus, perdoai-nos, livrai-nos do fogo do inferno, levai as almas todas para o céu e socorrei principalmente as que mais precisarem.",
];
const queen = [
  "Salve-Rainha",
  "Salve, Rainha, Mãe de misericórdia, vida, doçura e esperança nossa, salve! A vós bradamos, os degredados filhos de Eva. A vós suspiramos, gemendo e chorando neste vale de lágrimas. Eia, pois, advogada nossa, esses vossos olhos misericordiosos a nós volvei. E depois deste desterro, mostrai-nos Jesus, bendito fruto do vosso ventre. Ó clemente, ó piedosa, ó doce sempre Virgem Maria!\nRogai por nós, santa Mãe de Deus, para que sejamos dignos das promessas de Cristo. Amém.",
];
const select = $("#mystery"),
  today = [
    "Gloriosos",
    "Gozosos",
    "Dolorosos",
    "Gloriosos",
    "Luminosos",
    "Dolorosos",
    "Gozosos",
  ][new Date().getDay()];
for (let m of Object.keys(mysteries))
  select.add(new Option("Mistérios " + m + (today === m ? " • hoje" : ""), m));
let rosary = JSON.parse(localStorage.getItem("terco-v1") || "null") || {
  m: today,
  i: 0,
};
if (!rosary.i) rosary.m = today;
function showPrayer() {
  const { i, m } = rosary;
  select.value = m;
  let groups = [
    [cross, creed, father, hail, hail, hail, glory],
    ...mysteries[m].map(() => [father, ...Array(10).fill(hail), glory, fatima]),
    [queen, cross],
    [["Terço concluído", "Que Maria acompanhe seus passos."]],
  ];
  let g = 0,
    j = i;
  while (j >= groups[g].length) {
    j -= groups[g].length;
    g++;
  }
  let group = groups[g],
    item = group[j];
  $("#decade").textContent =
    g === 0
      ? "Orações iniciais"
      : g <= 5
        ? g + "º mistério • " + mysteries[m][g - 1]
        : "Encerramento";
  $("#prayer").textContent =
    item[0] +
    (item === hail ? " • " + (g ? j : j - 2) + " de " + (g ? 10 : 3) : "");
  $("#words").textContent = item[1];
  $("#beads").innerHTML =
    g === 7
      ? "♥"
      : group
          .map((_, k) => '<i class="' + (k === j ? "lit" : "") + '"></i>')
          .join("");
  $("#prev").disabled = !i;
  $("#next").textContent =
    g === 7 ? "Início" : i === 73 ? "Concluir" : "Próxima";
  localStorage.setItem("terco-v1", JSON.stringify(rosary));
}
function changePrayer(i) {
  rosary.i = i;
  showPrayer();
  scrollTo(0, 0);
}
$("#next").onclick = () => {
  if (rosary.i === 74) {
    changePrayer(0);
    page("home");
  } else changePrayer(rosary.i + 1);
};
$("#prev").onclick = () => changePrayer(rosary.i - 1);
function restart(m) {
  if (
    rosary.i &&
    rosary.i < 74 &&
    !confirm("Recomeçar o terço desde a primeira oração?")
  ) {
    select.value = rosary.m;
    return;
  }
  rosary.m = m;
  changePrayer(0);
}
select.onchange = () => restart(select.value);
$("#reset").onclick = () => restart(select.value);
showPrayer();
