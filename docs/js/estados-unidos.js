"use strict";

(() => {
  const $ = id => document.getElementById(id);
  const form = $("state-form");
  const input = $("state-name");
  const submit = $("state-submit");
  const feedback = $("state-feedback");
  const reset = $("state-reset");
  const foundList = $("state-found");
  const stateMap = $("state-map");
  const paths = Array.from(stateMap.querySelectorAll("[data-state]"));
  const states = new Map(paths.map(path => [path.dataset.state, path.dataset.name]));
  const labels = new Map(Array.from(stateMap.querySelectorAll("[data-label]"), label => [label.dataset.label, label]));
  const total = states.size;
  const storageKey = "nightclass-us-states-v1";

  const normalize = name => name.normalize("NFD").replace(/[\u0300-\u036f'‘’ʻ]/g, "")
    .trim().replace(/\s+/g, " ").toLowerCase();
  const codesByName = new Map(Array.from(states, ([code, name]) => [normalize(name), code]));
  const found = readProgress();

  function readProgress() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(saved)) return new Set(saved.filter(code => states.has(code)));
    } catch (_) {
      // The activity can run with temporary progress when storage is unavailable.
    }
    return new Set();
  }

  function saveProgress() {
    try {
      localStorage.setItem(storageKey, JSON.stringify([...found]));
    } catch (_) {
      // Keep using the progress in memory.
    }
  }

  function render(justFound) {
    $("state-count").textContent = found.size;
    $("state-progress").value = found.size;
    $("state-empty").hidden = found.size > 0;
    const complete = found.size === total;

    input.disabled = complete;
    submit.disabled = complete;
    reset.disabled = found.size === 0;
    stateMap.classList.toggle("is-complete", complete);

    for (const path of paths) {
      const code = path.dataset.state;
      const known = found.has(code);
      path.classList.toggle("is-found", known);
      path.classList.toggle("is-new", code === justFound);
      labels.get(code)?.classList.toggle("is-found", known);
    }

    showPlace(justFound || [...found].pop());
    const items = [...found].reverse().map(code => {
      const item = document.createElement("li");
      item.textContent = states.get(code);
      return item;
    });
    foundList.replaceChildren(...items);
    if (complete) message("Você encontrou todos os 50 estados!", "correct");
  }

  function message(text, kind = "") {
    feedback.textContent = text;
    feedback.dataset.kind = kind;
  }

  function showResult(code) {
    feedback.replaceChildren();
    feedback.dataset.kind = "correct";
    const name = document.createElement("span");
    name.lang = "en";
    name.textContent = states.get(code);
    feedback.append(name, " entrou no mapa!");
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (found.size === total) return;
    const guess = normalize(input.value);
    const code = codesByName.get(guess);

    if (!guess || !code) {
      message(guess ? "Confira a grafia do nome em inglês." : "Digite o nome de um estado.", "error");
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }

    input.removeAttribute("aria-invalid");
    input.value = "";
    if (found.has(code)) {
      message("Você já encontrou esse estado.");
      input.focus();
      return;
    }

    found.add(code);
    saveProgress();
    showResult(code);
    render(code);
    if (!input.disabled) input.focus();
  });

  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    if (feedback.dataset.kind === "error") message("");
  });

  reset.addEventListener("click", () => {
    found.clear();
    saveProgress();
    input.value = "";
    input.removeAttribute("aria-invalid");
    message("Mapa reiniciado.");
    render();
    input.focus();
  });

  render();
})();
