"use strict";

(() => {
  const storageKey = "nightclass-country-flags-v1";
  const codes = Object.keys(countryFlags);
  const quiz = document.getElementById("flag-quiz");
  const image = document.getElementById("quiz-flag");
  const imageError = document.getElementById("flag-asset-error");
  const form = document.getElementById("flag-form");
  const input = document.getElementById("flag-answer");
  const hint = document.getElementById("flag-hint");
  const skip = document.getElementById("flag-skip");
  const feedback = document.getElementById("flag-feedback");
  const count = document.getElementById("flag-count");
  const progress = document.getElementById("flag-progress");
  const complete = document.getElementById("flag-complete");
  const completeTitle = document.getElementById("flag-complete-title");
  const reset = document.getElementById("flag-reset");
  let pending = loadRound();
  let hints = 0;

  function shuffledCodes() {
    const order = [...codes];
    for (let index = order.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [order[index], order[other]] = [order[other], order[index]];
    }
    return order;
  }

  function loadRound() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(saved) && new Set(saved).size === saved.length && saved.every(code => codes.includes(code))) {
        return saved;
      }
    } catch {
      // Storage may be unavailable or contain a damaged round.
    }
    return shuffledCodes();
  }

  function saveRound() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(pending));
    } catch {
      // The round remains playable in memory.
    }
  }

  function normalize(value) {
    return value.normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
      .trim().replace(/^the\s+/, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
  }

  function showFlag() {
    imageError.hidden = true;
    image.hidden = false;
    image.src = `img/bandeiras/${pending[0]}.svg`;
  }

  function say(message, kind = "", englishName = "") {
    feedback.dataset.kind = kind;
    feedback.textContent = message;
    if (englishName) {
      const english = document.createElement("span");
      english.lang = "en";
      english.textContent = englishName;
      feedback.append(" ", english, ".");
    }
  }

  function render() {
    const finished = pending.length === 0;
    count.textContent = codes.length - pending.length;
    progress.value = codes.length - pending.length;
    quiz.hidden = finished;
    complete.hidden = !finished;
    reset.hidden = false;
    if (finished) return;
    input.value = "";
    input.removeAttribute("aria-invalid");
    hint.textContent = "Dica";
    hint.disabled = false;
    hints = 0;
    skip.disabled = pending.length === 1;
    showFlag();
  }

  image.addEventListener("error", () => {
    image.hidden = true;
    imageError.hidden = false;
  });
  document.getElementById("flag-retry").addEventListener("click", showFlag);

  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!pending.length) return;
    const guess = normalize(input.value);
    const names = countryFlags[pending[0]];
    if (!guess || !names.some(name => normalize(name) === guess)) {
      input.setAttribute("aria-invalid", "true");
      say(guess ? "Ainda não. Tente outro nome em inglês." : "Digite o nome de um país em inglês.", "wrong");
      input.focus();
      return;
    }
    const solved = pending.shift();
    showPlace(solved);
    saveRound();
    render();
    if (!pending.length) {
      completeTitle.focus();
      return;
    }
    say("Acertou!", "correct", names[0]);
    input.focus();
  });

  input.addEventListener("input", () => {
    input.removeAttribute("aria-invalid");
    if (feedback.dataset.kind === "wrong") say("");
  });

  hint.addEventListener("click", () => {
    const name = countryFlags[pending[0]][0];
    if (hints === 0) {
      say("O nome começa com", "", name.replace(/^The /, "")[0]);
      hint.textContent = "Mostrar nome";
      hints = 1;
      return;
    }
    say("Digite o nome para praticar.", "", name);
    hint.disabled = true;
    input.focus();
  });

  skip.addEventListener("click", () => {
    if (pending.length < 2) return;
    pending.push(pending.shift());
    saveRound();
    render();
    say("Essa bandeira volta no fim da rodada.");
    input.focus();
  });

  reset.addEventListener("click", () => {
    if (pending.length !== codes.length && !window.confirm("Reiniciar e apagar os acertos desta rodada?")) return;
    showPlace();
    pending = shuffledCodes();
    saveRound();
    render();
    say("Nova rodada iniciada.");
    input.focus();
  });

  saveRound();
  render();
})();
