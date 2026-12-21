"use strict";

(() => {
  const page = document.getElementById("anatomy");
  const $ = id => document.getElementById(id);
  const text = {
    en: {
      lang: "en", breadcrumb: "Vocabulary", kicker: "3D practice", title: "Human anatomy",
      intro: "Rotate the model and type the name of the highlighted structure.",
      pick: "Structure", categories: "Categories", language: "Practice language",
      model: "3D model", resetView: "Reset view", highlight: "Highlighted structure", drag: "Drag to rotate",
      prev: "Previous structure", next: "Next structure", keyboard: "On-screen keyboard",
      rotate: "Rotate the model with the arrow keys after focusing it.",
      instruction: "TYPE THIS NAME", restart: "Restart category", correct: "Correct!",
      typingSound: "Typing sound", soundOn: "Sound on", soundOff: "Sound off",
      complete: "Category complete!", space: "Space", erase: "Delete character",
      progress: "Category progress", loading: "Loading 3D model…",
      modelError: "The 3D model could not load. Typing is still available.",
      unsupported: "This browser could not start WebGL. Typing is still available.",
      typed: (n, total) => n + " of " + total + " characters typed",
      completed: (n, total) => n + " of " + total + " completed"
    },
    pt: {
      lang: "pt-BR", breadcrumb: "Vocabulário", kicker: "Prática em 3D", title: "Anatomia humana",
      intro: "Gire o modelo e digite o nome da estrutura em destaque.",
      pick: "Estrutura", categories: "Categorias", language: "Idioma da prática",
      model: "Modelo 3D", resetView: "Restaurar vista", highlight: "Estrutura em destaque", drag: "Arraste para girar",
      prev: "Estrutura anterior", next: "Próxima estrutura", keyboard: "Teclado virtual",
      rotate: "Com o foco no modelo, use as setas para girar.",
      instruction: "DIGITE ESTE NOME", restart: "Reiniciar categoria", correct: "Correto!",
      typingSound: "Som de digitação", soundOn: "Som ligado", soundOff: "Som desligado",
      complete: "Categoria concluída!", space: "Espaço", erase: "Apagar caractere",
      progress: "Progresso na categoria", loading: "Carregando modelo 3D…",
      modelError: "O modelo 3D não carregou. Você pode continuar digitando.",
      unsupported: "O navegador não iniciou o WebGL. Você pode continuar digitando.",
      typed: (n, total) => n + " de " + total + " caracteres digitados",
      completed: (n, total) => n + " de " + total + " concluídos"
    }
  };
  const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const categories = Object.keys(anatomyCatalog);
  const solved = new Map(categories.map(key => [key, new Set()]));
  const lastItem = new Map(categories.map(key => [key, 0]));
  const keyButtons = new Map();
  const categoryButtons = new Map();
  const initial = new URLSearchParams(location.search).get("category");
  let category = categories.includes(initial) ? initial : "bones";
  let language = "en";
  let index = 0;
  let cursor = 0;
  let incorrect = "";
  let errorTimer, advanceTimer;
  let digitRow;
  let modelStatus = "";
  let request = 0;
  let viewer;
  const muteKey = "nightclass-anatomy-muted";
  let muted = false;
  try {
    muted = localStorage.getItem(muteKey) === "true";
  } catch (error) { /* Typing works when local storage is unavailable. */ }

  try {
    viewer = createAnatomyViewer($("model"));
  } catch (error) {
    console.error(error);
  }

  const entries = () => anatomyCatalog[category].entries;
  const name = () => entries()[index].name[language];
  const currentProgress = () => solved.get(category);
  const wrap = (value, length) => (value % length + length) % length;
  const focusTyping = () => $("answer").focus({preventScroll:true});

  function choose(id, action) {
    $(id).addEventListener("click", event => {
      action();
      if (event.detail) focusTyping();
    });
  }

  function refreshModelStatus() {
    $("model-message").textContent = text[language][modelStatus] || "";
    $("stage").classList.toggle("anatomy-unavailable", !!modelStatus);
    $("reset-view").disabled = !!modelStatus;
  }

  function refreshSound() {
    const button = $("typing-sound");
    const copy = text[language];
    button.setAttribute("aria-label", copy.typingSound);
    button.setAttribute("aria-pressed", String(!muted));
    button.textContent = muted ? copy.soundOff : copy.soundOn;
  }

  async function showModel(direction) {
    const pending = ++request;
    if (!viewer) {
      modelStatus = "unsupported";
      refreshModelStatus();
      return;
    }
    const items = entries();
    const triplet = [-1, 0, 1].map(offset => items[wrap(index + offset, items.length)]);
    modelStatus = viewer.available(category) ? "" : "loading";
    refreshModelStatus();
    try {
      await viewer.show(category, triplet, direction);
      if (pending !== request) return;
      modelStatus = "";
    } catch (error) {
      if (pending !== request) return;
      console.error(error);
      modelStatus = "modelError";
    }
    refreshModelStatus();
  }

  function refreshAnswer() {
    const answer = $("answer");
    const characters = [...name()];
    let word = document.createElement("span");
    word.className = "anatomy-word";
    const nodes = [word];
    characters.forEach((letter, position) => {
      const slot = document.createElement("span");
      slot.className = "anatomy-slot";
      slot.setAttribute("aria-hidden", "true");
      const isSpace = letter === " ";
      const current = position === cursor;
      const filled = position < cursor;
      slot.classList.toggle("current", current);
      slot.classList.toggle("filled", filled);
      slot.classList.toggle("space", isSpace);
      slot.classList.toggle("wrong", current && incorrect !== "");
      slot.textContent = filled ? (isSpace ? "·" : letter.toUpperCase()) : current ? incorrect.toUpperCase() : "";
      if (isSpace) {
        word = document.createElement("span");
        word.className = "anatomy-word";
        nodes.push(slot, word);
      } else {
        word.append(slot);
      }
    });
    answer.replaceChildren(...nodes);
    answer.setAttribute("aria-label", text[language].typed(cursor, characters.length));
  }

  function refreshItem() {
    const copy = text[language];
    const done = currentProgress();
    const length = entries().length;
    $("term").textContent = name();
    const pair = entries()[index].name;
    $("term-en").textContent = pair.en;
    $("term-pt").textContent = pair.pt;
    $("term-pair").querySelector("button").dataset.say = pair.en;
    $("item").value = String(index);
    $("progress").max = length;
    $("progress").value = done.size;
    $("progress-label").textContent = copy.completed(done.size, length);
    $("feedback").textContent = done.has(index) ? (done.size === length ? copy.complete : copy.correct) : "";
    digitRow.hidden = !/\d/.test(name());
    keyButtons.get("-").hidden = !name().includes("-");
    refreshAnswer();
  }

  function refreshPicker() {
    const items = entries().map((entry, position) => {
      const option = document.createElement("option");
      option.value = String(position);
      option.textContent = entry.name[language];
      return option;
    });
    $("item").replaceChildren(...items);
    for (const [key, button] of categoryButtons) {
      button.textContent = anatomyCatalog[key].name[language];
      button.setAttribute("aria-pressed", String(category === key));
    }
    refreshItem();
  }

  function resetInput() {
    clearTimeout(errorTimer);
    clearTimeout(advanceTimer);
    incorrect = "";
    cursor = currentProgress().has(index) ? name().length : 0;
  }

  function selectItem(nextIndex, direction) {
    if (index === nextIndex) return;
    const step = direction ?? Math.sign(nextIndex - index);
    index = nextIndex;
    lastItem.set(category, index);
    resetInput();
    refreshItem();
    showModel(step);
  }

  function selectCategory(key) {
    if (key === category) return;
    category = key;
    index = lastItem.get(key);
    resetInput();
    refreshPicker();
    showModel(1);
  }

  function applyLanguage(nextLanguage) {
    const typed = normalize(name()).slice(0, cursor);
    language = nextLanguage;
    const copy = text[language];
    const target = normalize(name());
    const mismatch = [...typed].findIndex((character, position) => character !== target[position]);
    cursor = currentProgress().has(index) ? target.length : (mismatch === -1 ? typed.length : mismatch);
    clearTimeout(errorTimer);
    incorrect = "";
    page.lang = copy.lang;
    page.querySelectorAll("[data-text]").forEach(element => {
      element.textContent = copy[element.dataset.text];
    });
    const labelKeys = {
      language: "language", categories: "categories", prev: "prev", next: "next", model: "rotate",
      keyboard: "keyboard", progress: "progress"
    };
    for (const [id, key] of Object.entries(labelKeys)) $(id).setAttribute("aria-label", copy[key]);
    $("en").setAttribute("aria-pressed", String(language === "en"));
    $("pt").setAttribute("aria-pressed", String(language === "pt"));
    keyButtons.get(" ").textContent = copy.space;
    keyButtons.get("Backspace").setAttribute("aria-label", copy.erase);
    refreshPicker();
    refreshModelStatus();
    refreshSound();
  }

  function advance() {
    const length = entries().length;
    for (let offset = 1; offset < length; offset++) {
      const next = wrap(index + offset, length);
      if (!currentProgress().has(next)) {
        selectItem(next, 1);
        return;
      }
    }
  }

  function flash(character, isCorrect) {
    const button = keyButtons.get(character);
    if (!button) return;
    clearTimeout(button.flashTimer);
    button.classList.remove("right", "wrong");
    button.classList.add(isCorrect ? "right" : "wrong");
    button.flashTimer = setTimeout(() => button.classList.remove("right", "wrong"), 220);
  }

  function type(character) {
    const done = currentProgress();
    if (done.has(index)) return;
    window.NCSound?.tap?.(muted);
    clearTimeout(errorTimer);
    if (character === "Backspace") {
      if (incorrect) incorrect = "";
      else cursor = Math.max(0, cursor - 1);
      refreshAnswer();
      return;
    }
    const target = normalize(name());
    const correct = target[cursor] === character;
    flash(character, correct);
    if (correct) {
      incorrect = "";
      cursor++;
      if (cursor === target.length) {
        done.add(index);
        refreshItem();
        if (done.size < entries().length) advanceTimer = setTimeout(advance, 660);
      } else refreshAnswer();
    } else {
      incorrect = character === " " ? "␣" : character;
      refreshAnswer();
      errorTimer = setTimeout(() => { incorrect = ""; refreshAnswer(); }, 360);
    }
  }

  const keys = [
    [..."1234567890"],
    [..."qwertyuiop"],
    [..."asdfghjkl"],
    [..."zxcvbnm", "Backspace"],
    ["-", " "]
  ];
  for (const rowKeys of keys) {
    const row = document.createElement("div");
    row.className = "anatomy-key-row";
    if (rowKeys[0] === "1") digitRow = row;
    for (const value of rowKeys) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "anatomy-key";
      button.textContent = value === "Backspace" ? "⌫" : value.toUpperCase();
      if (value === "Backspace") button.classList.add("erase-key");
      if (value === " ") button.classList.add("space-key");
      button.addEventListener("click", event => {
        if (event.detail) button.blur();
        type(value);
      });
      keyButtons.set(value, button);
      row.append(button);
    }
    $("keyboard").append(row);
  }

  for (const key of categories) {
    const button = document.createElement("button");
    button.type = "button";
    button.addEventListener("click", event => {
      selectCategory(key);
      if (event.detail) focusTyping();
    });
    categoryButtons.set(key, button);
    $("categories").append(button);
  }

  choose("en", () => applyLanguage("en"));
  choose("pt", () => applyLanguage("pt"));
  choose("typing-sound", () => {
    muted = !muted;
    try {
      localStorage.setItem(muteKey, String(muted));
    } catch (error) { /* Keep the preference for the current page. */ }
    refreshSound();
  });
  $("item").addEventListener("change", event => {
    selectItem(Number(event.target.value));
    focusTyping();
  });
  choose("prev", () => selectItem(wrap(index - 1, entries().length), -1));
  choose("next", () => selectItem(wrap(index + 1, entries().length), 1));
  $("reset-view").addEventListener("click", () => viewer?.reset());
  choose("restart", () => {
    currentProgress().clear();
    if (index === 0) {
      resetInput();
      refreshItem();
    } else selectItem(0, -1);
  });
  $("model").addEventListener("anatomygraphicslost", () => {
    request++;
    viewer = null;
    modelStatus = "unsupported";
    refreshModelStatus();
  });
  document.addEventListener("keydown", event => {
    const { key, target } = event;
    if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing ||
        target.closest(".study-notes, .place-result") || target.matches("select,input,textarea,[contenteditable]") ||
        (target !== document.body && !page.contains(target))) return;
    if (target === $("model") && key.startsWith("Arrow")) {
      event.preventDefault();
      viewer?.rotate((Number(key === "ArrowRight")-Number(key === "ArrowLeft"))*.14,
        (Number(key === "ArrowDown")-Number(key === "ArrowUp"))*.12);
    } else if (key === "ArrowLeft" || key === "ArrowRight") {
      event.preventDefault();
      const delta = key === "ArrowRight" ? 1 : -1;
      selectItem(wrap(index + delta, entries().length), delta);
    } else if (key === "Enter" && (target === document.body || target === $("answer")) && currentProgress().has(index)) {
      advance();
    } else if (key === "Backspace" || (key === " " && !target.matches("button,a")) || /^[a-z0-9-]$/.test(normalize(key))) {
      event.preventDefault();
      if (!event.repeat) type(key === "Backspace" ? key : normalize(key));
    }
  });

  applyLanguage("en");
  showModel(1);
})();
