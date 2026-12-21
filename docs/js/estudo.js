"use strict";

function showPlace(code) {
  const target = document.getElementById("last-place");
  const entry = document.getElementById("place-" + code);
  target.replaceChildren();
  target.hidden = !entry;
  if (entry) {
    for (const child of entry.children) target.append(child.cloneNode(true));
  }
}

(() => {
  const search = document.getElementById("lookup");
  if (search) {
    const entries = Array.from(document.querySelectorAll(".directory li"));
    const fold = value => value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
    search.addEventListener("input", () => {
      const query = fold(search.value);
      let visible = 0;
      for (const entry of entries) {
        const name = entry.querySelector("strong").textContent;
        const details = entry.querySelector("span").textContent;
        entry.hidden = !fold(name + " " + details).includes(query);
        if (!entry.hidden) visible++;
      }
      document.getElementById("no-match").hidden = visible > 0;
    });
  }

  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return;
  document.body.classList.add("can-speak");
  const notice = document.getElementById("voice-note");
  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-say]");
    if (!button) return;
    notice.hidden = true;
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(button.dataset.say);
    utterance.lang = "en-US";
    utterance.rate = 0.85;
    utterance.onerror = event => {
      if (event.error !== "canceled" && event.error !== "interrupted") {
        button.closest(".place-result, .study-notes").after(notice);
        notice.hidden = false;
      }
    };
    speechSynthesis.speak(utterance);
  });
})();
