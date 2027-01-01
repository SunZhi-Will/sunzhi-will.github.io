// 為 public/projects 的大圖另存 WebP，並寫出對照表 data/project-image-manifest.json。
// 原檔保留給社群分享圖使用，頁面上改載入 WebP。新增或更換專案圖片後手動執行一次，結果要進版控：
//   npm run optimize:projects
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const { generateThumbs } = require('./generate-project-thumbs');

const publicDir = path.join(__dirname, '..', 'public');
const root = path.join(publicDir, 'projects');
const manifestPath = path.join(__dirname, '..', 'data', 'project-image-manifest.json');
const MIN_BYTES = 80 * 1024;
const MAX_WIDTH = 1600;
const CONCURRENCY = 4;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });

async function main() {
  const files = walk(root)
    .filter((file) => /\.(png|jpe?g)$/i.test(file) && fs.statSync(file).size > MIN_BYTES)
    .sort();
  const manifest = {};
  let before = 0;
  let after = 0;

  const convert = async (file) => {
    const target = `${file}.webp`;
    await sharp(file).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).webp({ quality: 80 }).toFile(target);
    const size = fs.statSync(file).size;
    const webpSize = fs.statSync(target).size;
    // 省不到兩成就不值得多一個檔案
    if (webpSize > size * 0.8) {
      fs.unlinkSync(target);
      return;
    }
    before += size;
    after += webpSize;
    const toUrl = (p) => `/${path.relative(publicDir, p).split(path.sep).join('/')}`;
    manifest[toUrl(file)] = toUrl(target);
  };

  for (let i = 0; i < files.length; i += CONCURRENCY) {
    await Promise.all(files.slice(i, i + CONCURRENCY).map(convert));
  }

  const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
  fs.writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
  const mb = (bytes) => (bytes / 1024 / 1024).toFixed(1);
  console.log(`✓ ${Object.keys(sorted).length} 張圖片：${mb(before)} MB → ${mb(after)} MB`);
  await generateThumbs();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
