(function () {
  'use strict';

  const scenes = window.NC_DIALOGOS;
  if (!scenes || !scenes.length) return;

  const get = id => document.getElementById(id);
  const intro = get('game-intro');
  const round = get('game-round');
  const result = get('game-result');
  const choices = get('round-choices');
  const transcript = get('round-transcript');
  const feedback = get('round-feedback');
  const next = get('round-next');
  const audioStatus = get('round-audio-status');
  const review = get('game-review');
  let session, audio;

  function shuffled(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function stopAudio() {
    if (audio) audio.pause();
    audio = null;
  }

  function play(file, rate) {
    stopAudio();
    const recording = new Audio('audio/dialogos/' + file + '.mp3');
    audio = recording;
    audioStatus.textContent = '';
    recording.playbackRate = rate;
    recording.play().catch(() => {
      if (audio !== recording) return;
      audioStatus.textContent = 'O áudio não tocou. A fala e a tradução estão disponíveis em texto.';
      transcript.open = true;
    });
  }

  function start(items, reviewing) {
    session = { items, reviewing, index: 0, score: 0, missed: [], answered: false };
    intro.hidden = true;
    result.hidden = true;
    round.hidden = false;
    renderRound();
  }

  function renderRound() {
    stopAudio();
    session.answered = false;
    const scene = session.items[session.index];
    const progress = get('round-bar');
    progress.max = session.items.length;
    progress.value = session.index;
    get('round-count').textContent = (session.reviewing ? 'Revisão' : 'Cena') + ' ' +
      (session.index + 1) + ' de ' + session.items.length;
    get('round-title').textContent = scene.title;
    get('round-context').textContent = scene.situation;
    get('round-speaker').textContent = scene.speaker;
    get('round-line').textContent = scene.line;
    get('round-translation').textContent = scene.translation;
    transcript.open = false;
    feedback.hidden = true;
    audioStatus.textContent = '';
    choices.replaceChildren();

    for (const text of shuffled(scene.choices)) {
      const choice = document.createElement('button');
      choice.type = 'button';
      choice.lang = 'en';
      choice.textContent = text;
      choice.addEventListener('click', () => answer(scene, choice));
      choices.appendChild(choice);
    }
    get('round-title').focus();
  }

  function answer(scene, choice) {
    if (session.answered) return;
    session.answered = true;
    const correct = choice.textContent === scene.answer;
    if (correct) session.score++;
    else session.missed.push(scene);

    for (const button of choices.children) {
      button.disabled = true;
      if (button.textContent === scene.answer) button.classList.add('right');
    }
    if (!correct) choice.classList.add('wrong');
    get('round-bar').value = session.index + 1;
    feedback.dataset.result = correct ? 'right' : 'wrong';
    get('feedback-title').textContent = correct ? 'Resposta certa' : 'Veja a resposta';
    get('feedback-en').textContent = scene.answer;
    get('feedback-pt').textContent = scene.reply;
    get('feedback-note').textContent = scene.note;
    next.textContent = session.index + 1 === session.items.length ? 'Ver resultado' : 'Próxima cena';
    feedback.hidden = false;
    get('feedback-title').focus();
  }

  function finish() {
    stopAudio();
    round.hidden = true;
    result.hidden = false;
    review.hidden = session.missed.length === 0;
    get('result-title').textContent = session.reviewing ? 'Revisão concluída' : 'Rodada concluída';
    get('result-score').textContent = session.score + ' de ' + session.items.length;
    const remaining = session.missed.length;
    get('result-summary').textContent = remaining
      ? (remaining === 1 ? 'Você tem uma cena para rever.' : 'Você tem ' + remaining + ' cenas para rever.')
      : 'Você acertou todas as cenas desta rodada.';
    get('result-title').focus();
  }

  get('game-start').addEventListener('click', () => start(scenes, false));
  get('game-restart').addEventListener('click', () => start(scenes, false));
  review.addEventListener('click', () => start(session.missed, true));
  get('round-listen').addEventListener('click', () => play(session.items[session.index].id, 1));
  get('round-slow').addEventListener('click', () => play(session.items[session.index].id, .78));
  get('feedback-listen').addEventListener('click', () => play(session.items[session.index].id + '-resposta', 1));
  next.addEventListener('click', () => {
    if (!session.answered) return;
    session.index++;
    if (session.index === session.items.length) finish();
    else renderRound();
  });
  window.addEventListener('pagehide', stopAudio);
  get('game-start').hidden = false;
})();
