((app) => {
  'use strict';

  const cakeTop = { x: 210, y: 123, rx: 145, ry: 56 };
  const artHalfSize = 19;

  // Keep the rotated illustration's four corners inside the oval.
  function constrainDecoration(item, x, y) {
    const { x: cx, y: cy, rx, ry } = cakeTop;
    const angle = item.rotation * Math.PI / 180;
    const cos = Math.cos(angle), sin = Math.sin(angle);
    const half = artHalfSize * item.scale;
    const corners = [[-half, -half], [-half, half], [half, half], [half, -half]]
      .map(([dx, dy]) => [dx * cos - dy * sin, dx * sin + dy * cos]);
    const fits = (px, py) => corners.every(([dx, dy]) =>
      ((px - cx + dx) / rx) ** 2 + ((py - cy + dy) / ry) ** 2 <= 1);
    if (fits(x, y)) return { x, y };

    let low = 0, high = 1;
    for (let step = 0; step < 14; step += 1) {
      const middle = (low + high) / 2;
      if (fits(cx + (x - cx) * middle, cy + (y - cy) * middle)) low = middle;
      else high = middle;
    }
    return { x: cx + (x - cx) * low, y: cy + (y - cy) * low };
  }

  app.geometry = { cakeTop, artHalfSize, constrainDecoration };
})(window.BirthdayBakery);
