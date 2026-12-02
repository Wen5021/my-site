((app) => {
  'use strict';

  const { state, transformDecoration } = app.cakeState;

  function svgPoint(svg, event) {
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    return point.matrixTransform(svg.getScreenCTM().inverse());
  }

  function bindDecorationGestures(view, onSelection) {
    const { svg } = view;
    let drag = null;

    function select(id) {
      state.cake.selectedId = id;
      view.updateSelection(id);
      onSelection();
    }

    svg.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || drag) return;
      const node = event.target.closest('[data-decoration-id]');
      if (!node) {
        select(null);
        return;
      }
      const item = state.cake.decorations.find(entry => entry.id === node.dataset.decorationId);
      const point = svgPoint(svg, event);
      drag = { pointerId: event.pointerId, item, dx: item.x - point.x, dy: item.y - point.y };
      svg.setPointerCapture(event.pointerId);
      node.focus({ preventScroll: true });
      select(item.id);
      svg.classList.add('dragging');
      event.preventDefault();
    });

    svg.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      const point = svgPoint(svg, event);
      transformDecoration(drag.item, { x: point.x + drag.dx, y: point.y + drag.dy });
      view.updateDecoration(drag.item);
    });

    function stop(event) {
      if (!drag || event.pointerId !== drag.pointerId) return;
      drag = null;
      svg.classList.remove('dragging');
    }

    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      svg.addEventListener(name, stop);
    }

    svg.addEventListener('keydown', event => {
      const node = event.target.closest('[data-decoration-id]');
      if (!node) return;
      const item = state.cake.decorations.find(entry => entry.id === node.dataset.decorationId);
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        select(item.id);
        return;
      }
      const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
      const direction = directions[event.key];
      if (!direction) return;
      event.preventDefault();
      select(item.id);
      const step = event.shiftKey ? 10 : 3;
      transformDecoration(item, { x: item.x + direction[0] * step, y: item.y + direction[1] * step });
      view.updateDecoration(item);
    });
  }

  app.gestures = { bindDecorationGestures };
})(window.BirthdayBakery);
