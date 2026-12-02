((app) => {
  'use strict';

  const { config, colors, icings } = app.settings;
  const { decorations, decorationIcon } = app.decorationCatalog;
  const { state } = app.cakeState;
  const { createCakeView } = app.cakeView;
  const { bindCeremony } = app.ceremony;
  const { bindSurprise } = app.surprise;

  const $ = id => document.getElementById(id);
  const pages = [...document.querySelectorAll('[data-page]')];
  const steps = [...document.querySelectorAll('.journey li')];
  const tabs = [...document.querySelectorAll('[data-tool]')];
  const editor = createCakeView($('editor-cake'), 'editor', true);
  const ceremonyView = createCakeView($('ceremony-cake'), 'ceremony', false);
  const ceremony = bindCeremony(ceremonyView, showPage);
  const surprise = bindSurprise(showPage);
  const status = $('editor-status');
  document.querySelectorAll('[data-mole]').forEach(image => {
    image.src = config.mole[image.dataset.mole];
  });
  document.querySelector('link[rel="icon"]').href = config.mole.brand;

  function showPage(name) {
    state.page = name;
    pages.forEach((page, index) => {
      const current = page.dataset.page === name;
      page.hidden = !current;
      if (current) steps[index].setAttribute('aria-current', 'step');
      else steps[index].removeAttribute('aria-current');
    });
    if (name === 'workshop') renderEditor();
    if (name === 'ceremony') ceremony.render();
    if (name === 'surprise') surprise.enter();
    const heading = pages.find(page => page.dataset.page === name).querySelector('h1');
    heading.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }

  function makeOptions(container, options, renderIcon, group) {
    const buttons = options.map(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option';
      button.innerHTML = `${renderIcon(option)}<span>${option.name}</span>`;
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        if (group === 'decorations') {
          const selected = state.cake.decorations.includes(option.id);
          state.cake.decorations = selected ? state.cake.decorations.filter(id => id !== option.id) : [...state.cake.decorations,option.id];
          status.textContent = (selected ? '已取下' : '已摆好') + option.name;
        } else {
          state.cake[group] = option.id;
        }
        renderEditor();
      });
      return button;
    });
    container.append(...buttons);
    return options.map((option, index) => [option.id, buttons[index]]);
  }

  const colorButtons = makeOptions($('color-options'),colors,decorationIcon,'color');
  const icingButtons = makeOptions($('icing-options'),icings,decorationIcon,'icing');
  const toppingButtons = makeOptions($('decoration-options'),decorations,decorationIcon,'decorations');
  function selectTool(tool) {
    state.tool = tool;
    tabs.forEach(tab => {
      const selected = tab.dataset.tool === tool;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      $(tab.getAttribute('aria-controls')).hidden = !selected;
    });
  }

  tabs.forEach(tab => tab.addEventListener('click', () => selectTool(tab.dataset.tool)));
  $('editor-tabs').addEventListener('keydown', event => {
    const index = tabs.indexOf(event.target);
    const destinations = { ArrowLeft: (index + tabs.length - 1) % tabs.length, ArrowRight: (index + 1) % tabs.length, Home: 0, End: tabs.length - 1 };
    const target = tabs[destinations[event.key]];
    if (index < 0 || !target) return;
    event.preventDefault();
    selectTool(target.dataset.tool);
    target.focus();
  });

  function renderEditor() {
    selectTool(state.tool);
    editor.render(state.cake);
    for (const [id, button] of colorButtons) button.setAttribute('aria-pressed', String(id === state.cake.color));
    for (const [id, button] of icingButtons) button.setAttribute('aria-pressed', String(id === state.cake.icing));
    for (const [id,b] of toppingButtons) b.setAttribute('aria-pressed',String(state.cake.decorations.includes(id)));
  }

  $('start').addEventListener('click', () => showPage('workshop'));
  $('to-welcome').addEventListener('click', () => showPage('welcome'));
  $('finish-cake').addEventListener('click', () => showPage('ceremony'));
})(window.BirthdayBakery);
