"use strict";
(() => {
  const dict = Object.fromEntries(
    `dream sonho
light luz
ocean oceano
sky céu
moon lua
star estrela
cloud nuvem
night noite
learn aprender
speak falar
listen escutar
read ler
write escrever
sound som
smile sorriso
friend amigo
music música
river rio
sun sol
flower flor
road estrada
story história
travel viajar
hope esperança
bright brilhante
wind vento
garden jardim
rain chuva
morning manhã
water água
voice voz
calm calma
open abrir
close fechar
window janela
world mundo
home lar
feel sentir
start começar
again novamente
after depois
before antes
enjoy aproveitar
green verde
blue azul
happy feliz
book livro
city cidade
snow neve
quiet silencioso
coffee café
tea chá
school escola
space espaço
walk caminhar
time tempo
work trabalho
dance dançar
think pensar
know saber
sleep dormir
summer verão
winter inverno
spring primavera
autumn outono
day dia
warm morno
cold frio
new novo
old velho
play brincar
never nunca
always sempre
look olhar
watch assistir
meet encontrar
small pequeno
big grande
hello olá
today hoje
tomorrow amanhã
easy fácil
right direita
left esquerda
heart coração
fly voar
high alto
free livre
fire fogo
gold ouro
silver prata
tree árvore
mountain montanha
sand areia
beach praia
wave onda
move mover
slow lento
fast rápido
bird pássaro
fish peixe
jump pular
laugh rir
kind gentil
young jovem
keep manter
find encontrar
bring trazer
change mudar
grow crescer
share compartilhar
choose escolher
build construir
believe acreditar
imagine imaginar
discover descobrir
remember lembrar`.split("\n").map((row) => row.split(" ")),
  );
  const words = Object.keys(dict),
    hearts = document.querySelector("#lives"),
    meaning = document.querySelector("#meaning"),
    restart = document.querySelector("#restart");
  let lives = 3, previousWord = "";
  const canvas = document.querySelector("canvas"),
    ctx = canvas.getContext("2d"),
    field = document.querySelector("input"),
    hint = document.querySelector("#tip");
  const stage = document.querySelector(".trail-stage"),
    score = document.querySelector("#score"),
    record = document.querySelector("#best"),
    caption = document.querySelector("#caption");
  const storageKey = "nightclass-trilha-recorde";
  const soundKey = "nightclass-trilha-sem-som";
  const soundButton = document.querySelector("#trail-sound");
  let muted = false;
  try {
    muted = localStorage.getItem(soundKey) === "1";
  } catch {}
  function showSoundState() {
    soundButton.setAttribute("aria-pressed", String(!muted));
    soundButton.textContent = muted ? "Som desligado" : "Som ligado";
  }
  if (soundButton && window.NCSound) {
    soundButton.hidden = false;
    showSoundState();
    soundButton.addEventListener("click", () => {
      muted = !muted;
      try {
        localStorage.setItem(soundKey, muted ? "1" : "0");
      } catch {}
      showSoundState();
    });
  }
  let points = 0, best = 0;
  try {
    best = Number(localStorage.getItem(storageKey)) || 0;
  } catch {}
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let line = "",
    i = 0,
    view = 0,
    wrong = -1000,
    last = 0,
    frame = 0,
    W,
    H,
    S,
    bag = [],
    birth = new Map();
  function extend() {
    while (line.length < i + 100) {
      if (!bag.length) {
        bag = words.slice();
        for (let j = bag.length - 1; j > 0; j--) {
          let r = Math.floor(Math.random() * (j + 1));
          [bag[j], bag[r]] = [bag[r], bag[j]];
        }
      }
      if (bag.at(-1) === previousWord && bag.length > 1) bag.reverse();
      previousWord = bag.pop();
      line += previousWord + " ";
    }
  }
  function update() {
    const word = line.slice(
      i ? line.lastIndexOf(" ", i - 1) + 1 : 0,
      line.indexOf(" ", i),
    );

    const space = line[i] === " ";
    field.setAttribute(
      "aria-label",
      space ? "Pressione espaço" : "Digite em inglês: " + word,
    );
    const translation = lives
      ? dict[word]
      : points + (points === 1 ? " palavra" : " palavras");
    if (meaning.textContent !== translation) meaning.textContent = translation;
    caption.textContent = lives ? "Em português" : "Fim de jogo";
    hearts.textContent = "♥".repeat(lives) + "♡".repeat(3 - lives);
    hearts.setAttribute("aria-label", lives + " de 3 vidas");
    restart.hidden = lives > 0;
    score.textContent = points;
    if (points > best) {
      best = points;
      try {
        localStorage.setItem(storageKey, String(best));
      } catch {}
    }
    record.textContent = best;
    const touch = matchMedia("(pointer:coarse)").matches;
    const message = !lives
      ? ""
      : touch && document.activeElement !== field
      ? "Toque para digitar"
      : space
      ? "Pressione espaço"
      : !i
      ? "Digite a palavra para começar"
      : "";
    if (hint.textContent !== message) hint.textContent = message;
    if (!frame) frame = requestAnimationFrame(draw);
  }
  function reset() {
    previousWord = line.split(" ")[0];
    line = "";
    bag = [];
    birth.clear();
    points = i = view = 0;
    lives = 3;
    wrong = -1000;
    extend();
    update();
    field.focus({ preventScroll: true });
  }
  restart.onclick = reset;
  function press(c) {
    if (!lives) return;
    if (c === "Backspace") {
      if (i > 0) {
        window.NCSound?.tap(muted);
        if (line[i] === " ") points--;
        birth.delete(--i);
      }
      wrong = -1000;
    } else if (c.toLowerCase() === line[i]) {
      window.NCSound?.tap(muted);
      birth.set(i++, performance.now());
      if (line[i] === " ") points++;
      wrong = -1000;
      extend();
      if (i > 120) {
        const cut = line.indexOf(" ", 55) + 1;
        line = line.slice(cut);
        i -= cut;
        view = Math.max(0, view - cut);
        birth = new Map(
          [...birth].filter(([k]) => k >= cut).map(([k, t]) => [k - cut, t]),
        );
      }
    } else {
      wrong = performance.now();
      lives--;
      window.NCSound?.buzz(muted);
      if (!lives) {
        field.blur();
        restart.hidden = false;
        restart.focus({ preventScroll: true });
      }
    }
    update();
  }
  function resize() {
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    S = Math.min(66, W / 12, H / 6.7);
    const ratio = Math.min(2, devicePixelRatio || 1);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    update();
  }
  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function project(x, y, z) {
    const k = S / (1 + .021 * x + .035 * z);
    return [
      W * .37 + k * (x - .35 * z),
      H * .57 + k * (y - .145 * x - .64 * z),
    ];
  }
  function label(x, y, letter, color, size) {
    const [a, b] = project(x, y, 0),
      [u, v] = project(x + .01, y, 0),
      k = S / (1 + .021 * x);
    ctx.save();
    ctx.translate(a, b);
    ctx.rotate(Math.atan2(v - b, u - a));
    ctx.fillStyle = color;
    ctx.font = "700 " + (k * size) + 'px "Trebuchet MS",system-ui';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(letter, 0, 0);
    ctx.restore();
  }
  function cube(x, t, outline = false) {
    const r = .49 * t, h = .535 * t;
    const face = (z) => [
      project(x - r, -h, z),
      project(x + r, -h, z),
      project(x + r, h, z),
      project(x - r, h, z),
    ];
    const a = face(0), b = face(t);
    if (outline) {
      const color = outline, weight = Math.max(1.6, S * .046);
      ctx.save();
      ctx.shadowColor = color;
      ctx.shadowBlur = S * .16;
      poly(b, color + "12", color, weight * .75);
      for (let k = 0; k < 4; k++) poly([a[k], b[k]], null, color, weight * .7);
      poly(a, color + "14", color, weight);
      ctx.restore();
    } else {
      const edge = "#153e3f";
      poly([a[0], a[1], b[1], b[0]], "#87ed91", edge);
      poly([a[1], a[2], b[2], b[1]], "#176457", edge);
      const g = ctx.createLinearGradient(...a[0], ...a[3]);
      g.addColorStop(0, "#34ac75");
      g.addColorStop(1, "#17705c");
      poly(a, g, edge);
      poly([a[0], a[1]], null, "#c7ffb5", 1.2);
    }
  }
  function draw(now) {
    frame = 0;
    const dt = Math.min(50, now - last);
    last = now;
    view = reduced ? i : view + (i - view) * (1 - Math.exp(-dt / 53));
    if (Math.abs(view - i) < .002) view = i;
    let moving = view !== i;
    ctx.clearRect(0, 0, W, H);
    for (let j = 1; j < 108; j++) {
      ctx.fillStyle = "rgba(202,219,255," + (.08 + j % 5 * .055) + ")";
      ctx.beginPath();
      ctx.arc(
        (j * 317.33 % 997) / 997 * W,
        (j * j * 19.11 % 811) / 811 * H,
        .45 + j % 3 * .35,
        0,
        7,
      );
      ctx.fill();
    }
    // Uma lua crescente e três planos de montanhas abaixo das letras.
    const mx = W * .135, my = H * .27, r = Math.min(W * .047, H * .075);
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(-.42);
    ctx.shadowColor = "#ffc77988";
    ctx.shadowBlur = r * .9;
    ctx.fillStyle = "#ffdb9d";
    ctx.beginPath();
    ctx.arc(0, 0, r, Math.PI * .5, Math.PI * 1.5);
    ctx.bezierCurveTo(-r * .62, -r * .56, -r * .62, r * .56, 0, r);
    ctx.fill();
    ctx.restore();
    for (
      const [x, y, size] of [[.17, .22, 4], [.20, .28, 2], [.81, .22, 3], [
        .91,
        .34,
        4,
      ], [.73, .31, 1.7]]
    ) {
      ctx.save();
      ctx.translate(x * W, y * H);
      ctx.scale(size, size);
      poly([[0, -1.6], [.25, -.3], [1.2, 0], [.25, .3], [0, 1.6], [-.25, .3], [
        -1.2,
        0,
      ], [-.25, -.3]], "#ffdc9e");
      ctx.restore();
    }
    for (const [layer, color] of ["#262945", "#191e35", "#0e1221"].entries()) {
      let contour = [[0, H]];
      for (let n = 0; n <= 100; n++) {
        const x = n / 100;
        const y = .80 + .071 * layer - .05 * Math.cos(6 * x) +
          .026 * Math.sin(22 * x + layer * 3) +
          .018 * Math.cos(47 * x - layer) + .007 * Math.sin(215 * x);
        contour.push([W * x, H * y]);
      }
      contour.push([W, H]);
      poly(contour, color);
    }
    const start = Math.max(0, Math.floor(view) - 24),
      end = Math.min(
        line.length,
        Math.ceil(view) + Math.min(50, Math.ceil(W / S) + 2),
      );
    for (let j = start; j < end; j++) {
      let x = j - view;
      if (j < i) {
        const age = (now - birth.get(j)) / 170;
        const t = reduced
          ? 1
          : 1 - Math.pow(1 - Math.max(0, Math.min(1, age)), 3);
        if (t < 1) moving = true;
        cube(x, t);
        label(x, 0, line[j], "white", .62 * t);
      }
    }
    const error = now - wrong < 260;
    const shake = error && !reduced
      ? .1 * Math.sin((now - wrong) * .075) * (1 - (now - wrong) / 260)
      : 0;
    cube(shake, 1.035, error ? "#ff758d" : "#ffc671");
    for (let j = Math.max(start, i); j < end; j++) {
      const active = j === i;
      label(
        j - view,
        0,
        line[j] === " " ? (active ? "␣" : "") : line[j],
        active ? (error ? "#ff889f" : "#ffffff") : "#edeafa",
        active ? .72 : .62,
      );
    }
    if (moving || error) frame = requestAnimationFrame(draw);
  }
  document.addEventListener("keydown", (e) => {
    if (e.target.closest("a,summary,button") && e.target !== restart) return;
    if (e.metaKey || e.altKey || e.ctrlKey || e.isComposing) return;
    if (!lives) {
      if (e.key === "Enter" && !e.repeat && e.target !== restart) {
        e.preventDefault();
        reset();
      }
      return;
    }
    if (e.key === " " && document.activeElement !== field && i === 0) return;
    if (e.repeat && e.key.length === 1) {
      e.preventDefault();
      return;
    }
    if (e.key === "Backspace" || e.key.length === 1) {
      e.preventDefault();
      press(e.key);
    }
  });
  field.addEventListener("beforeinput", (e) => {
    if (e.inputType === "deleteContentBackward") {
      e.preventDefault();
      press("Backspace");
    } else if (e.inputType === "insertFromPaste") e.preventDefault();
  });
  field.addEventListener("input", (e) => {
    if (e.isComposing) return;
    for (const c of field.value) press(c);
    field.value = "";
  });

  function centerStage() {
    if (
      document.activeElement === field &&
      matchMedia("(pointer: coarse)").matches
    ) {
      stage.scrollIntoView({ block: "center", behavior: "instant" });
    }
  }
  stage.addEventListener("click", () => {
    if (lives) {
      field.focus({ preventScroll: true });
      centerStage();
    }
  });
  field.addEventListener("focus", update);
  field.addEventListener("blur", update);
  window.visualViewport?.addEventListener("resize", centerStage);
  window.addEventListener("resize", resize);
  new ResizeObserver(resize).observe(canvas);
  document.fonts.ready.then(update);
  extend();
  resize();
})();
