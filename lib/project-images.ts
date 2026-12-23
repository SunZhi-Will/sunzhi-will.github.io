import manifest from '@/data/project-image-manifest.json';

const webpOf = manifest as Record<string, string>;

// 頁面載入 WebP，original 留給社群分享圖。對照表由 scripts/optimize-project-images.js 產生
export function withWebp<T extends { type: string; src: string }>(media: T): T & { original?: string } {
  const webp = media.type === 'image' ? webpOf[media.src] : undefined;
  return webp ? { ...media, src: webp, original: media.src } : media;
}
