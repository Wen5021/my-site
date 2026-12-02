((app) => {
  'use strict';

  const { config } = app.settings;
  const { state } = app.cakeState;

  const setupText = '蛋糕快完成啦！现在插上蜡烛吧！';
  const readyText = '准备好了吗？点亮蜡烛，许一个愿望吧～';
  const litText = '呼——快把蜡烛吹灭，惊喜马上出现！';

  function bindCeremony(view, showPage) {
    const page = document.querySelector('[data-page="ceremony"]');
    const countButtons = [...page.querySelectorAll('[data-count]')];
    const picker = page.querySelector('#candle-picker');
    const guide = page.querySelector('#ceremony-guide');
    const light = page.querySelector('#light');
    const blow = page.querySelector('#blow');
    const edit = page.querySelector('#edit-again');
    const wish = page.querySelector('#wish');
    const audio = page.querySelector('#birthday-audio');
    const musicStatus = page.querySelector('#music-status');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let musicRequest = 0;

    if (config.audio) {
      audio.src = config.audio;
    }


    function stopMusic() {
      musicRequest += 1;
      audio.pause();
      if (audio.readyState > 0) audio.currentTime = 0;
      musicStatus.textContent = '';
    }

    async function playMusic() {
      musicStatus.textContent = '';
      const request = ++musicRequest;
      try {
        await audio.play();
      } catch {
        if (request !== musicRequest) return;
        musicStatus.textContent = '生日歌暂时播不了，仍然可以继续许愿。';
      }
    }

    function render() {
      const { count, phase } = state.ceremony;
      const isSetup = phase === 'setup';
      const isLit = phase === 'lit';
      guide.textContent = isSetup ? (count ? readyText : setupText) : litText;
      picker.disabled = !isSetup;
      light.hidden = !isSetup;
      light.disabled = !count;
      blow.hidden = !isLit;
      edit.disabled = phase === 'blown';
      wish.hidden = !isLit;
      page.classList.toggle('is-lit', isLit);
      page.classList.toggle('is-blown', phase === 'blown');
      countButtons.forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.count) === count)));
      view.render(state.cake, state.ceremony);
    }

    countButtons.forEach(button => button.addEventListener('click', () => {
      if (state.ceremony.phase !== 'setup') return;
      state.ceremony.count = Number(button.dataset.count);
      render();
    }));

    light.addEventListener('click', () => {
      if (!state.ceremony.count || state.ceremony.phase !== 'setup') return;
      state.ceremony.phase = 'lit';
      if (config.audio && audio.paused) playMusic();
      render();
      blow.focus();
    });

    edit.addEventListener('click', () => {
      stopMusic();
      state.ceremony.phase = 'setup';
      showPage('workshop');
    });

    blow.addEventListener('click', () => {
      if (state.ceremony.phase !== 'lit') return;
      state.ceremony.phase = 'blown';
      render();
      window.setTimeout(() => {
        stopMusic();
        showPage('surprise');
      }, reducedMotion.matches ? 100 : 900);
    });

    return { render };
  }

  app.ceremony = { bindCeremony };
})(window.BirthdayBakery);
