((app) => {
  'use strict';

  const { config } = app.settings;
  const { resetStory, state } = app.cakeState;

  const celebration = document.querySelector('#celebration');
  const letter = document.querySelector('#letter');
  const envelope = document.querySelector('#envelope');
  const openButton = document.querySelector('#open-letter');
  const replay = document.querySelector('#replay');
  const title = document.querySelector('#letter-title');
  const colors = ['#efd08a', '#abd7fc', '#f0a9c3', '#c4b5ec', '#f7f1dc'];

  function makeCelebration() {
    const bursts = [[18, 26], [80, 19], [86, 61], [13, 65]];
    const sparks = bursts.flatMap(([x, y], index) =>
      Array.from({ length: 11 }, (_, i) => {
        const angle = 2 * Math.PI * i / 11;
        const radius = 36 + (i % 3) * 12;
        const dx = Math.cos(angle) * radius;
        const dy = Math.sin(angle) * radius;
        return `<i class="spark" style="--x:${x}%;--y:${y}%;--dx:${dx}px;--dy:${dy}px;--delay:${index * .27}s;--particle:${colors[(index + i) % colors.length]}"></i>`;
      }));
    const confetti = Array.from({ length: 24 }, (_, i) =>
      `<i class="confetti" style="--x:${(i * 31 + 7) % 99}%;--delay:${(i % 8) * .12}s;--particle:${colors[i % colors.length]};--turn:${160 + i * 29}deg"></i>`);
    const stars = [[10, 15], [21, 52], [34, 25], [67, 32], [75, 54], [91, 14], [90, 74], [7, 79]]
      .map(([x, y], i) => `<i class="night-star" style="--x:${x}%;--y:${y}%;--delay:${i * .11}s">✦</i>`);
    celebration.innerHTML = [...sparks, ...confetti, ...stars].join('');
  }

  function bindSurprise(showPage) {
    title.textContent = config.letter.title;
    document.querySelector('#letter-signature').textContent = config.letter.signature;
    const paragraphs = config.letter.paragraphs.map(text => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    });
    document.querySelector('#letter-body').append(...paragraphs);

    function render() {
      envelope.setAttribute('aria-expanded', String(state.letterOpen));
      openButton.setAttribute('aria-expanded', String(state.letterOpen));
      envelope.disabled = state.letterOpen;
      openButton.hidden = state.letterOpen;
      letter.hidden = !state.letterOpen;
      replay.hidden = !state.letterOpen;
    }

    const music = new Audio();
    music.loop = true;
    let context, gain, frame;
    function playLetterMusic() {
      if (!config.letterAudio) return;
      music.src = config.letterAudio;
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext && location.protocol !== 'file:' && !gain) {
        context = new AudioContext();
        gain = context.createGain();
        context.createMediaElementSource(music).connect(gain);
        gain.connect(context.destination);
      }
      function fade() {
        const level = .04 + .66 * Math.min(music.currentTime / 5, 1);
        if (gain) gain.gain.value = level;
        else music.volume = level;
        if (!music.paused && music.currentTime < 5) frame = requestAnimationFrame(fade);
      }
      if (context) context.resume().catch(() => {});
      fade();
      music.play().then(fade).catch(() => {});
    }

    function openLetter() {
      if (state.letterOpen) return;
      state.letterOpen = true;
      render();
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      title.focus({ preventScroll: true });
      letter.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
      playLetterMusic();
    }

    envelope.addEventListener('click', openLetter);
    openButton.addEventListener('click', openLetter);
    replay.addEventListener('click', () => {
      cancelAnimationFrame(frame);
      music.pause();
      celebration.textContent = '';
      resetStory();
      showPage('welcome');
    });

    return { enter() { render(); makeCelebration(); } };
  }

  app.surprise = { bindSurprise };
})(window.BirthdayBakery);
