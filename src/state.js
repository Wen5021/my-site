((app) => {
  'use strict';

  const state = {
    page: 'welcome',
    tool: 'color',
    cake: { color: 'royal', icing: 'wave', decorations: [], selectedId: null },
    ceremony: { count: 0, phase: 'setup' },
    letterOpen: false,
  };

  function resetStory() {
    Object.assign(state, {
      tool: 'color',
      cake: { color: 'royal', icing: 'wave', decorations: [], selectedId: null },
      ceremony: { count: 0, phase: 'setup' },
      letterOpen: false,
    });
  }

  app.cakeState = {state,resetStory};
})(window.BirthdayBakery);