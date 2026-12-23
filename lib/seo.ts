import type { Metadata } from 'next';
import type { Lang } from '@/types';

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sunzhi-will.github.io';

// 中文是預設網址，英文版放在 /en 底下
export const localePath = (path: string, lang: Lang) => (lang === 'en' ? `/en${path === '/' ? '' : path}` : path);

export const absoluteUrl = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path === '/' ? '' : path}`);

const feeds = {
  'application/rss+xml': `${SITE_URL}/feed.xml`,
  'application/atom+xml': `${SITE_URL}/feed.atom`,
};

interface PageMetaInput {
  path: string;
  lang: Lang;
  title: string;
  description: string;
  image?: { url: string; width?: number; height?: number; alt: string };
}

// 有中英兩個網址的頁面共用：canonical、hreflang、社群分享一次給齊
export function localizedMetadata({ path, lang, title, description, image }: PageMetaInput): Metadata {
  const url = absoluteUrl(localePath(path, lang));
  const ogImage = image ?? { url: '/og-home.png', width: 1200, height: 630, alt: 'Sun Zhi - Software Engineer and AI Developer' };
  const images = [{ ...ogImage, url: absoluteUrl(ogImage.url) }];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: url,
      languages: {
        'zh-TW': absoluteUrl(path),
        en: absoluteUrl(localePath(path, 'en')),
        'x-default': absoluteUrl(path),
      },
      types: feeds,
    },
    openGraph: { title, description, url, siteName: 'Sun', locale: lang === 'en' ? 'en_US' : 'zh_TW', type: 'website', images },
    twitter: { card: 'summary_large_image', title, description, images: images.map((item) => item.url) },
  };
}
