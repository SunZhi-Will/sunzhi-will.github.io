// 靜態匯出時所有頁面共用根版面的 <html lang="zh-Hant-TW">，這裡把 /en 底下的頁面改成 en。
// 由 package.json 的 postbuild 自動執行
const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, '..', 'out');
const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name);
        return entry.isDirectory() ? walk(full) : [full];
      })
    : [];

const pages = [path.join(out, 'en.html'), ...walk(path.join(out, 'en'))].filter((file) => file.endsWith('.html') && fs.existsSync(file));
for (const file of pages) {
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace('<html lang="zh-Hant-TW"', '<html lang="en"'));
}
console.log(`✓ ${pages.length} 個英文頁面已標示 lang="en"`);
