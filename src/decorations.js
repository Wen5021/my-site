((app) => {
  const decorations = [['blueberry','鲜蓝莓'],['strawberry','草莓双拼'],['mango','芒果奶油花'],['cherry','蝴蝶结樱桃'],['chocolate','双色巧克力珠'],['flower','小雏菊'],['wafer','巧克力卷'],['star','星星饼干'],['heart','爱心饼干'],['mountain','雪山糖牌'],
    ['gingerbread','姜饼人'],['crab','蓝蟹小厨师'],['macaron','小雏菊马卡龙'],['bow','粉色蝴蝶结'],['paw','猫爪饼干']].map(([id,name])=>({id,name}));
  function decorationIcon(item) {
    const file=item.id==='chocolate'?'pearls':item.id;
    return `<img class="ingredient-sample" alt="" src="./assets/patisserie/${file}.png">`;
  }
  app.decorationCatalog={decorations,decorationIcon};
})(window.BirthdayBakery);
