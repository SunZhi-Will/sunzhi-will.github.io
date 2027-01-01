import sizes from '@/data/project-image-sizes.json';
import type { MediaContent } from '@/types';

// 作品頁的圖片安排：哪些當大圖、哪些不放。只管 /projects，首頁用的封面不受影響

export type HeroArt = { src: string; tall?: string; position?: string; brightness?: number; layout: 'full' | 'side' };
export type Shot = { type: MediaContent['type']; src: string; alt: string; thumb?: string; width: number; height: number; blend?: boolean };

// 列表頁開頭的主打，照這個順序。換主打只改這一行，作品要先在 HERO_ART 有乾淨的大圖
export const FEATURED_SLUGS = ['fangjie', 'arcbreakers', 'where-the-mountains-await'];

// 上面沒有印字、可以把名稱壓上去的圖。side 是黑底的武器圖，放在右邊融進背景
const HERO_ART: Record<string, HeroArt> = {
  fangjie: { src: '/projects/fangjie/case-world.webp', tall: '/projects/fangjie/hero-tall.webp', position: '50% 40%', layout: 'full' },
  arcbreakers: { src: '/projects/arcbreakers/hero.webp', tall: '/projects/arcbreakers/hero-tall.webp', position: '50% 20%', layout: 'full' },
  'where-the-mountains-await': { src: '/projects/mountains_unreturned/hero.webp', tall: '/projects/mountains_unreturned/hero-tall.webp', position: '50% 30%', brightness: 1.6, layout: 'full' },
  'blade-appraiser': { src: '/projects/blade_appraiser/koi.jpg', layout: 'side' },
  'sword-trio': { src: '/projects/sword_trio/flame.jpg', layout: 'side' },
  'crystal-axe': { src: '/projects/crystal_axe/axe.jpg', layout: 'side' },
};

// 只有標誌、空白畫面、錯誤訊息或 GitHub 預設圖，放大不好看，作品頁改用大字
const SKIPPED = new Set([
  '/projects/fangjie/home.jpg',
  '/projects/nexusos/home.png',
  '/projects/openring/home.png',
  '/projects/broadvize/home.png',
  '/projects/broadvize/editor.png',
  '/projects/skyvize/home.png',
  '/projects/resumeai/home.png',
  '/projects/codeltp/home.png',
  '/projects/allvibe/explore.png',
  '/projects/ticktive/home.png',
  '/projects/ticktive/dashboard.png',
  '/projects/promptly/popup.png',
  '/projects/fliptok/home.png',
  '/projects/liminal/home.png',
  '/projects/taipei_dashboard/home.png',
  '/projects/vibeacademy/home.png',
  '/projects/vibe_workshop/home.png',
  '/projects/ithome_helper/logo.png',
  '/projects/ithome_helper/screenshot1.png',
  '/projects/ithome_helper/screenshot2.png',
  '/projects/postly/logo.png',
  '/projects/coinhub/logo.png',
  '/projects/snapraze/logo.png',
  '/projects/memory_lane/preview.png',
  '/projects/games/hqdefault.jpg',
  '/projects/threado/home.png',
  '/projects/veyo_shop/cart.png',
  '/projects/ai_debt_scanner/dashboard.png',
]);

const sizeOf = sizes as unknown as Record<string, [number, number]>;

export const heroArtOf = (slug: string): HeroArt | undefined => HERO_ART[slug];

// 作品頁要放的圖片與影片，附上寬高與小圖。外部圖片沒有寬高可查，不放
export function shotsOf({ slug, media = [], title }: { slug: string; media?: (MediaContent & { original?: string })[]; title: string }): Shot[] {
  // 黑底的武器圖融進頁面底色，不會看到一塊黑色方框
  const blend = HERO_ART[slug]?.layout === 'side';
  return media.flatMap((item): Shot[] => {
    const alt = item.alt || title;
    if (item.type !== 'image') return [{ type: item.type, src: item.src, alt, width: 1280, height: 720 }];
    const original = item.original ?? item.src;
    const size = sizeOf[original];
    if (!size || SKIPPED.has(original)) return [];
    return [{ type: 'image', src: item.src, alt, thumb: `${original}.thumb.webp`, width: size[0], height: size[1], blend }];
  });
}

// 列表用的代表圖：有乾淨大圖就用它，否則用第一張截圖
export function coverShotOf(project: Parameters<typeof shotsOf>[0]): Shot | undefined {
  const art = HERO_ART[project.slug];
  const size = art?.layout === 'full' ? sizeOf[art.src] : undefined;
  if (size) return { type: 'image', src: art.src, alt: project.title, thumb: `${art.src}.thumb.webp`, width: size[0], height: size[1] };
  return shotsOf(project).find((shot) => shot.type === 'image');
}
