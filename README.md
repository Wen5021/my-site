# 小鼹鼠的生日工坊

用手机打开，跟小鼹鼠一起装饰蛋糕、点蜡烛、许愿和拆生日信。项目使用原生 HTML、CSS、JavaScript 和 SVG，可直接发布到静态托管。

## 本地运行

双击 `index.html` 即可在电脑浏览器中体验完整贺卡。也可以在本目录打开终端，运行以下命令，再在浏览器打开 `http://127.0.0.1:8080/`。

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

在本工作区根目录运行时，使用 `python -m http.server 8080 --bind 127.0.0.1 --directory outputs/birthday-card`。

## 使用与修改

- 配料点一次铺上一层，再点一次取下。蓝莓单选时为十六颗一圈，搭配草莓时交错排列。
- 从生日仪式返回编辑页时，蛋糕和蜡烛数量会保留。刷新页面或点「再看一遍」会开始一轮新的制作。
- 修改 `src/config.js` 的 `letter` 对象即可替换标题、正文段落和落款。
- 点亮蜡烛时播放生日歌。拆信配乐使用 `assets/audio/long-live.wav`，前五秒渐入。两首歌的路径分别在 `src/config.js` 的 `audio` 和 `letterAudio` 中设置。
- `assets/mole/` 包含提供的角色原图。可以通过 `config.mole` 替换各阶段和页眉的角色图。替换抱信动作时，在 `styles/main.css` 中把 `.envelope` 点击区域对齐新图里的信封。
- 欢迎页的中文标题是 `assets/welcome-title.svg` 中逐字绘制的字形。修改标题时，请同时更新 `index.html` 中供读屏使用的标题文字。
- 蛋糕配色和奶油选项定义在 `src/config.js`，装饰路径定义在 `src/decorations.js`，蛋糕形状和裱花绘图位于 `src/cake.js`。

## 部署到 HTTPS 并写入 NFC

1. 在 [Netlify Drop](https://app.netlify.com/drop) 登录，把完整的 `birthday-card` 文件夹拖进部署区域。该文件夹的顶层应包含 `index.html`，并保留 `src/`、`styles/` 和 `assets/` 的位置。见 [Netlify 手动部署指南](https://docs.netlify.com/start/quickstarts/netlify-drop-quickstart/)。
2. 使用托管平台分配的长期 HTTPS 地址。用收礼人的手机网络打开，确认页面能直接访问，并走一遍编辑、许愿和拆信流程。见 [Netlify HTTPS 文档](https://docs.netlify.com/manage/domains/secure-domains-with-https/https-ssl/)。
3. 用手机的 NFC 写入工具新建 **URL／URI** 记录，填入完整的 `https://…` 地址，再写入贺卡标签。写好后用另一台支持 NFC 的手机读取一次，确认跳转到正确页面。标签里的网址保持原样时，更新同一个托管站点即可换祝福或歌曲。

无登录的静态站点可被任何拿到链接的人访问。祝福内容随网页资源一起部署，请按实际分享范围选择措辞。
