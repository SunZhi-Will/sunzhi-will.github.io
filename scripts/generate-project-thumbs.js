// 作品列表手機版用的小圖（160x100），以及每張圖的原始寬高。
// 規則：data/translations/projects/*.ts 提到的每張圖，各產生一張「原檔名.thumb.webp」，
// 寬高寫進 data/project-image-sizes.json，讓頁面先留好位置、也不會把小圖放大。
// 新增或更換作品圖片後執行 npm run optimize:projects，會一起跑這一支。
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const dataDir = path.join(root, 'data', 'translations', 'projects');
const sizesPath = path.join(root, 'data', 'project-image-sizes.json');

async function generateThumbs() {
  const text = fs.readdirSync(dataDir).map((file) => fs.readFileSync(path.join(dataDir, file), 'utf8')).join('\n');
  // 主打大圖是 WebP，寫在 lib/project-art.ts 的 src
  const art = fs.readFileSync(path.join(root, 'lib', 'project-art.ts'), 'utf8');
  const sources = [...new Set([...text.match(/\/projects\/[^"']+\.(?:png|jpe?g)/g), ...[...art.matchAll(/src: '(\/projects\/[^']+\.webp)'/g)].map((match) => match[1])])].sort();
  const sizes = {};
  for (const src of sources) {
    const file = path.join(root, 'public', src);
    const { width, height } = await sharp(file).metadata();
    sizes[src] = [width, height];
    // 直式與方形圖完整顯示，橫式截圖從上緣裁切
    const wide = width / height >= 1.25;
    await sharp(file)
      .resize(160, 100, wide ? { fit: 'cover', position: 'top' } : { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .webp({ quality: 72 })
      .toFile(`${file}.thumb.webp`);
  }
  fs.writeFileSync(sizesPath, `${JSON.stringify(sizes, null, 2)}\n`);
  console.log(`✓ ${sources.length} 張作品小圖`);
}

module.exports = { generateThumbs };

if (require.main === module) {
  generateThumbs().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}
