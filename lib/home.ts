import { getAllPosts } from '@/lib/blog';
import { localizedMetadata } from '@/lib/seo';
import type { Lang } from '@/types';

export type HomePost = { slug: string; title: string; date: string; description: string; cover?: string; minutes?: number };

const HOME_POST_COUNT = 3;

// 首頁文章區：各語言最新幾篇。沒有英文版的文章不放進英文首頁，避免中英混雜
export function getHomePosts(): Record<Lang, HomePost[]> {
  const pick = (lang: Lang) =>
    getAllPosts(lang)
      .filter((post) => post.lang === lang)
      .slice(0, HOME_POST_COUNT)
      .map((post) => ({
        slug: post.slug,
        title: post.title,
        date: post.date,
        description: post.description,
        cover: post.coverImageDisplay ?? post.coverImage,
        minutes: post.readingMinutes,
      }));
  return { 'zh-TW': pick('zh-TW'), en: pick('en') };
}

export const homeMetadata = (lang: Lang) =>
  localizedMetadata({
    path: '/',
    lang,
    title: lang === 'en' ? 'Sun Zhi - Software Engineer | AI Developer' : '謝上智 - 軟體工程師 | AI 開發者',
    description:
      lang === 'en'
        ? 'Sun is a full-stack engineer in Taiwan who builds AI apps, web products and Unity games, and teaches others how to do it.'
        : '謝上智（Sun）是全端工程師，專注 AI 應用、Web 產品與 Unity 遊戲開發，也開設課程與接受委託。這裡有作品集、技術文章與服務費用。',
  });
