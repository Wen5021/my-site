((app) => {
  const spaces = n => Array.from({length:n},(_,i)=>i);
  function candleMarkup(ceremony, key) {
    const { count, phase } = ceremony;
    const lit = phase === 'lit';
    return spaces(count).map(i => {
      const offset = i - (count - 1) / 2;
      const x = 210 + offset * 19;
      const y = 112 + (count === 1 ? 0 : (i % 2 ? -4 : 4));
      const color = ['#e8a6bf', '#9ac5f7', '#ebbd74', '#b5a8e3', '#9fcdb0'][i];
      return `<g transform="translate(${x} ${y})">
        <ellipse rx="4.4" ry="1.8" fill="#42577c" opacity=".19"/>
        <g transform="rotate(${offset * 1.2}) scale(.45 1.12)" stroke-linejoin="round" stroke-linecap="round">
          <path d="M-6 0q-2-18-1-39 7-4 14 0l-1 39q-5 4-12 0Z" fill="${color}" stroke="#514e55" stroke-width="1.5"/>
          <path d="m-5-6 10-5m-11-4 11-5m-11-4 11-5" fill="none" stroke="#fff7df" stroke-width="4"/>
          <path d="M-7-39q6-3 14 0v4q-1 4-3 2-1 5-4 3l-1-5q-4 3-6-1Z" fill="#fff0d8" stroke="#a99482" stroke-width=".8"/>
          <path d="M0-39q-2-4 1-8" fill="none" stroke="#4e4849" stroke-width="1.8"/>
          ${lit ? `<g class="flame" style="--delay:${i * -.12}s"><circle cy="-57" r="24" fill="url(#${key}-glow)"/><path d="M1-47C-10-46-10-57-4-62Q1-66 3-71Q4-63 8-59C13-52 8-46 1-47Z" fill="#ffa74b" stroke="#a56842" stroke-width="1.1"/><path d="M1-48Q-5-51 1-59Q1-55 4-54Q7-49 1-48Z" fill="#fff5a9"/></g>` : ''}
        </g>
        ${phase === 'blown' ? '<path class="smoke" d="M0-47q-7-7 1-13t0-13" fill="none" stroke="#e0e4f4" stroke-width="2.5" stroke-linecap="round"/>' : ''}
      </g>`;
    }).join('');
  }

  function border(id) {
    return spaces(4).map(i=>{
      const a=Math.PI*(1-i/4), b=a-Math.PI/4, x=210+142*Math.cos(a), y=114+44*Math.sin(a);
      const dx=142*(Math.cos(b)-Math.cos(a)),dy=44*(Math.sin(b)-Math.sin(a));
      return `<image href="./assets/patisserie/${id}.png" width="${dx+.6}" height="${26+10*Math.sin((a+b)/2)}" preserveAspectRatio="none" transform="matrix(1 ${dy/dx} 0 1 ${x} ${y-6})"/>`;
    }).join('');
  }
  // Place fruit at equal screen-space intervals along the projected rim.
  function oval(count, rx, ry, cy, start=-Math.PI/2, sweep=2*Math.PI) {
    const points=[], distances=[0];
    for(let i=0;i<=360;i++){
      const a=start+sweep*i/360;
      const pt=[210+rx*Math.cos(a),cy+ry*Math.sin(a)];
      if(i) distances.push(distances[i-1]+Math.hypot(pt[0]-points[i-1][0],pt[1]-points[i-1][1]));
      points.push(pt);
    }
    const closed=sweep===2*Math.PI;
    return spaces(count).map(i=>points[distances.findIndex(d=>d>=distances[360]*(i/(closed?count:count-1)))]);
  }
  function toppings(ids) {
    const marks=[];
    function put(id,file,x,y,size,angle=0){
      marks.push({y,html:`<image data-topping="${id}" href="./assets/patisserie/${file}.png" x="${-size/2}" y="${-size*.62}" width="${size}" height="${size}" transform="translate(${x} ${y}) rotate(${angle})"/>`});
    }
    const blue=ids.includes('blueberry'),red=ids.includes('strawberry');
    if(blue||red){
      oval(blue?16:10,110,28,110).forEach(([x,y],i)=>{
        const berry=blue && (!red || i%2===0);
        const depth = (y - 82) / 56;
        const size = (berry ? 22 : 40) * (.86 + .20 * depth);
        put(berry?'blueberry':'strawberry',berry?'berry-single':'strawberry',x,y,size,berry?0:(i%3-1)*8);
      });
    }
    const groups={
      mango:[[210,118,65,0]],cherry:[[268,115,39,5]],
      wafer:[[250,99,49,10]],mountain:[[154,109,40,-4]],
      flower:[[111,190,30,-12],[309,190,30,12]],macaron:[[264,123,34,-4]]
    };
    for(const [id,group] of Object.entries(groups)) if(ids.includes(id)) for(const [x,y,size,angle] of group) put(id,id,x,y,size,angle);

    // Anchor each biscuit at its insertion line. The viewport hides the buried edge.
    const biscuits = [
      ['crab', 43, 194/240], ['gingerbread', 32, 240/232],
      ['heart', 31, 143/159], ['bow', 34, 165/240],
      ['star', 31, 144/147], ['paw', 31, 207/240]
    ].filter(([id]) => ids.includes(id));
    const seats = [[151,93,-9],[285,99,8],[120,114,-13],[304,112,12],[176,128,-5],[245,133,7]];
    biscuits.forEach(([id,width,ratio], index) => {
      const [x,y,angle] = seats[index];
      const height = width * ratio;
      const above = height * .81;
      marks.push({y,html:`<g data-topping="${id}" transform="translate(${x} ${y})">
        <ellipse cy=".2" rx="${width*.30}" ry="1.45" fill="#554464" opacity=".18"/>
        <svg x="${-width*.65}" y="${-height*1.12}" width="${width*1.3}" height="${height*1.12}" viewBox="${-width*.65} ${-height*1.12} ${width*1.3} ${height*1.12}" overflow="hidden">
          <image href="./assets/patisserie/${id}.png" x="${-width/2}" y="${-above}" width="${width}" height="${height}" transform="rotate(${angle})"/>
        </svg></g>`});
    });
    if(ids.includes('chocolate')) oval(30,144,53,203,0,Math.PI).forEach(([x,y],i)=>put('chocolate',i%2?'ivory-bead':'bead',x,y,13.5));
    const ordered = marks.sort((a,b)=>a.y-b.y);
    return {
      back: ordered.filter(m=>m.y<104).map(m=>m.html).join(''),
      front: ordered.filter(m=>m.y>=104).map(m=>m.html).join('')
    };
  }
  function createCakeView(mount,key,editable){
    mount.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" class="cake-svg" viewBox="${editable?'24 49 372 237':'15 -6 390 295'}" aria-label="生日蛋糕" role="img"><defs><radialGradient id="${key}-glow"><stop stop-color="#ffd67d" stop-opacity=".8"/><stop offset="1" stop-color="#ffc05d" stop-opacity="0"/></radialGradient></defs><image data-body x="40" y="66" width="340" height="212" preserveAspectRatio="none"/><g data-icing></g><g data-back></g><g data-candles></g><g data-decorations></g></svg>`;
    const svg=mount.querySelector('svg');
    function render(cake,ceremony){
      svg.querySelector('[data-body]').setAttribute('href',`./assets/patisserie/${cake.color}.png`);
      svg.querySelector('[data-icing]').innerHTML=border(cake.icing);
      const fruit = toppings(cake.decorations);
      svg.querySelector('[data-back]').innerHTML=fruit.back;
      svg.querySelector('[data-decorations]').innerHTML=fruit.front;
      svg.querySelector('[data-candles]').innerHTML=ceremony?candleMarkup(ceremony,key):'';
    }
    return {svg,render};
  }
  app.cakeView={createCakeView};
})(window.BirthdayBakery);
