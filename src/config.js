window.BirthdayBakery = (() => {
  'use strict';

  // Paths are relative to index.html. Leave audio empty until a track is ready.
  const config = {
    mole: {
      brand: './assets/mole/welcome.png',
      welcome: './assets/mole/cake.png',
      workshop: './assets/mole/workshop.png',
      ceremony: './assets/mole/cake.png',
      surprise: './assets/mole/letter.png',
    },
    audio: './assets/audio/birthday.wav',
    letterAudio: './assets/audio/long-live.wav',
    letter: {
      title: '给周斯羽：',
      paragraphs: [
        '生日快乐！希望这个小鼠鼠在新的一岁里有丰富的人生体验，抓住每一个值得记录的瞬间！',
      ],
      signature: '一个充了GPT的入',
    },
  };

  const colors = [['royal','海盐蓝'],['sky','冰川蓝'],['aqua','浅湖蓝'],['denim','矢车菊蓝'],['cream','香草奶油'],['taro','香芋紫']].map(([id,name])=>({id,name}));
  const icings = [['wave','珍珠奶油花'],['ruffle','蓝丝带蝴蝶结'],['pearl','彩糖奶油尖'],['drip','粉色荷叶边'],['cloud','小雏菊花边']].map(([id,name])=>({id,name}));
  return {settings:{config,colors,icings}};
})();
