// 連結頁的分享預覽圖（橫 1200x630、方 800x800），跟 /links 同一套像素遊戲風格
// 用法：node scripts/generate-links-og.js [輸出資料夾，預設 public]
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(ROOT, 'public'));
const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(ROOT, file)).toString('base64')}`;
const art = (name) => data(`public/links-art/${name}.png`, 'image/png');

// 從角色長條圖取一格：size 是一格的寬高，frame 是第幾格，zoom 是放大倍數
const sprite = (name, [w, h], frame, zoom, style) =>
  `<i style="position:absolute;width:${w * zoom}px;height:${h * zoom}px;background:url(${art(name)}) -${frame * w * zoom}px 0/auto ${h * zoom}px;${style}"></i>`;
const HERO = [48, 48];
const FOLK = [24, 32];
const PET = [16, 12];

const tile = (text, color, who) => `<div class="tile" style="background:${color}">${text}${who}</div>`;
const tiles = (z) =>
  tile('作品', '#ffd23f', sprite('builder', FOLK, 4, z, 'right:6px;bottom:0')) +
  tile('文章', '#ff9ecb', sprite('scholar', FOLK, 4, z, 'right:6px;bottom:0')) +
  tile('課程', '#ffa24a', sprite('zhugeliang', HERO, 4, 2, 'right:6px;bottom:0;')) +
  tile('社群', '#4be07f', sprite('girl', FOLK, 4, z, 'right:6px;bottom:0'));

const html = (square) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:P;src:url(${data('app/links/fonts/pixel-core.woff2', 'font/woff2')})}
*{box-sizing:border-box;margin:0;image-rendering:pixelated}
body{position:relative;overflow:hidden;width:${square ? 800 : 1200}px;height:${square ? 800 : 630}px;font-family:P;color:#1d1836;background:linear-gradient(#3fb4ff,#8ad8ff 50%,#d9f6ff 88%)}
.abs{position:absolute}
.hills{left:0;right:0;bottom:60px;height:200px;background:url(${art('hills')}) 0 100%/1200px 200px}
.village{left:0;right:0;bottom:66px;height:128px;background:url(${art('village')}) ${square ? '-20px' : '0'} 100%/960px 128px}
.ground{left:0;right:0;bottom:0;height:96px;background:url(${art('ground')}) 0 0/256px 96px}
.box{border:6px solid #1d1836;border-radius:24px;box-shadow:0 12px 0 #1d1836}
.avatar{object-fit:cover}
.bubble{background:#fff;padding:16px 30px 22px;white-space:nowrap}
.bubble:before{content:'';position:absolute;left:-19px;top:50%;width:28px;height:28px;background:#fff;border:solid #1d1836;border-width:0 0 6px 6px;transform:translateY(-50%) rotate(45deg)}
.tiles{display:grid;gap:26px 22px}
.tile{position:relative;overflow:hidden;border:6px solid #1d1836;border-radius:22px;box-shadow:inset 0 6px 0 rgb(255 255 255/.55),0 12px 0 #1d1836}
</style><body>
<img class="abs" src="${art('cloud')}" style="left:${square ? 560 : 880}px;top:${square ? 20 : 26}px;width:210px">
<img class="abs" src="${art('cloud')}" style="left:-60px;top:${square ? 300 : 290}px;width:180px">
<div class="abs hills"></div><div class="abs village"></div><div class="abs ground"></div>
${square ? `
<img class="abs box avatar" src="${data('public/profile.jpg', 'image/jpeg')}" style="left:44px;top:40px;width:190px;height:190px">
<div class="abs box bubble" style="left:276px;top:52px"><div style="font-size:72px;line-height:1.1">我是 Sun</div><div style="font-size:36px;margin-top:8px">用 AI 做遊戲和工具</div></div>
<div class="abs tiles" style="left:44px;right:44px;top:272px;grid-template-columns:1fr 1fr;font-size:60px">${tiles(4)}</div>
<style>.tile{height:132px;padding:26px 28px}</style>
${sprite('guanyu', HERO, 0, 3, 'left:60px;bottom:72px')}${sprite('sunshangxiang', HERO, 0, 3, 'left:560px;bottom:72px;scale:-1 1')}${sprite('cat', PET, 0, 5, 'left:330px;bottom:72px')}` : `
<img class="abs box avatar" src="${data('public/profile.jpg', 'image/jpeg')}" style="left:60px;top:38px;width:190px;height:190px">
<div class="abs box bubble" style="left:294px;top:36px"><div style="font-size:84px;line-height:1.1">我是 Sun</div><div style="font-size:48px;margin-top:8px">一個人用 AI 做遊戲和工具</div></div>
<div class="abs tiles" style="left:60px;right:60px;top:278px;grid-template-columns:repeat(4,1fr);font-size:60px">${tiles(4)}</div>
<style>.tile{height:138px;padding:28px 20px}</style>
${sprite('guanyu', HERO, 0, 3, 'left:90px;bottom:70px')}${sprite('child', FOLK, 0, 3, 'left:290px;bottom:70px')}${sprite('cat', PET, 0, 5, 'left:560px;bottom:70px')}${sprite('sunshangxiang', HERO, 0, 3, 'left:790px;bottom:70px;scale:-1 1')}${sprite('zhaoyun', HERO, 0, 3, 'left:980px;bottom:70px;scale:-1 1')}`}
</body>`;

(async () => {
  const shell = process.env.CHROME_PATH;
  const browser = await chromium.launch({ args: ['--mute-audio'], ...(shell ? { executablePath: shell } : {}) });
  for (const [name, width, height] of [['og-links', 1200, 630], ['og-links-square', 800, 800]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.setContent(html(width === height));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(OUT, `${name}.png`) });
  }
  await browser.close();
})();
