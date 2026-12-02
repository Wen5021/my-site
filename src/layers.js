((app) => {
  const { decorations } = app.decorationCatalog;
  function ring(n, rx, ry, phase, scale, cy = 120) {
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n * 2 + phase) * Math.PI;
      return [210 + rx * Math.cos(a), cy + ry * Math.sin(a), scale * (.93 + .07 * Math.sin(a)), 0];
    });
  }
  // Space the visible beads by arc length so the base reads as a single strand.
  function baseBeads() {
    const beads = [];
    let length = 0, next = 0;
    let prevX = 66, prevY = 203;
    for (let i = 0; i <= 720; i++) {
      const a = Math.PI * (1 - i/720);
      const x = 210 + 144*Math.cos(a), y = 203 + 53*Math.sin(a);
      length += Math.hypot(x-prevX, y-prevY);
      if (length >= next) {
        beads.push([x,y,.49,0]);
        next += 11.5;
      }
      prevX=x; prevY=y;
    }
    return beads;
  }
  const layers = {
    chocolate: baseBeads(),
    blueberry: ring(5,105,34,-.5,.93,125),
    strawberry: ring(5,105,34,-.3,.74,122),
    mango: [[181,127,.77,-6],[239,127,.77,6],[210,138,.72,0]],
    cherry: [[244,99,.72,5]], mountain: [[178,103,.72,0]], wafer: [[210,114,.78,-8]],
    heart: [[162,206,.70,-9],[258,206,.70,9]], star: [[209,217,.72,0]],
    flower: [[110,193,.53,-12],[310,193,.53,12]]
  };
  const side = new Set(['chocolate','heart','star','flower']);
  function draw(cake, face) {
    const marks = [];
    for (const item of decorations) {
      if (!cake.decorations.includes(item.id) || side.has(item.id) !== face) continue;
      for (const [i,point] of layers[item.id].entries()) {
        const [x,y,s,r] = point;
        let file = item.id;
        let size = 33;
        if (file === 'blueberry') { file = 'berry-single'; size = 21; }
        if (file === 'chocolate') { file = i%2 ? 'ivory-bead' : 'bead'; size = 24; }
        marks.push({y, html:`<image data-topping="${item.id}" href="./assets/patisserie/${file}.png" x="${-size/2}" y="${-size*.65}" width="${size}" height="${size}" transform="translate(${x} ${y}) rotate(${r}) scale(${s})"/>`});
      }
    }
    return marks.sort((a,b) => a.y-b.y).map(m=>m.html).join('');
  }
  app.toppingLayers = { draw };
})(window.BirthdayBakery);
