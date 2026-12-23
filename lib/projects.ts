import { projects } from '@/data/translations/projects';
import { splitShowcaseTitle } from '@/components/home/showcase';
import { absoluteUrl, localePath, localizedMetadata, SITE_URL } from '@/lib/seo';
import type { Lang } from '@/types';

export const getProjects = (lang: Lang) => projects[lang];
export const getProjectSlugs = () => projects['zh-TW'].map((project) => project.slug);

const trim = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1)}…` : text);

export function getProjectPage(slug: string, lang: Lang) {
  const list = getProjects(lang);
  const index = list.findIndex((project) => project.slug === slug);
  if (index < 0) return undefined;
  const project = list[index];
  const related = list.filter((item) => item.slug !== slug && item.category === project.category);
  const others = list.filter((item) => item.slug !== slug && item.category !== project.category);
  return {
    project,
    prev: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
    related: [...related, ...others].slice(0, 3),
  };
}

export function projectsIndexMetadata(lang: Lang) {
  const count = getProjects(lang).length;
  return localizedMetadata({
    path: '/projects',
    lang,
    title: lang === 'en' ? 'All Projects | Sun' : '全部專案 | 謝上智',
    description:
      lang === 'en'
        ? `${count} projects by Sun: AI apps, full-stack web, Unity games, desktop and mobile tools. Browse by category or search by technology.`
        : `謝上智的 ${count} 個專案：AI 應用、全端 Web、Unity 遊戲、桌面與行動工具，可依分類瀏覽或用技術名稱搜尋。`,
  });
}

export function projectMetadata(slug: string, lang: Lang) {
  const page = getProjectPage(slug, lang);
  if (!page) return {};
  const { project } = page;
  // 社群分享用原檔，部分平台不支援 WebP
  const cover = project.media.find((item) => item.type === 'image');
  return localizedMetadata({
    path: `/projects/${slug}`,
    lang,
    title: `${project.title} | ${lang === 'en' ? 'Sun' : '謝上智'}`,
    description: trim(project.description, lang === 'en' ? 158 : 100),
    image: cover ? { url: cover.original ?? cover.src, alt: cover.alt } : undefined,
  });
}

export function projectJsonLd(slug: string, lang: Lang) {
  const page = getProjectPage(slug, lang);
  if (!page) return undefined;
  const { project } = page;
  const { name } = splitShowcaseTitle(project);
  const url = absoluteUrl(localePath(`/projects/${slug}`, lang));
  const cover = project.media.find((item) => item.type === 'image');
  const crumbs = [
    { name: lang === 'en' ? 'Home' : '首頁', item: absoluteUrl(localePath('/', lang)) },
    { name: lang === 'en' ? 'Projects' : '專案', item: absoluteUrl(localePath('/projects', lang)) },
    { name, item: url },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        '@id': `${url}#project`,
        name,
        description: project.description,
        url,
        inLanguage: lang,
        keywords: project.technologies.join(', '),
        genre: project.category,
        ...(project.release ? { creativeWorkStatus: project.release === 'live' ? 'Published' : 'Demo' } : {}),
        ...(cover ? { image: absoluteUrl(cover.original ?? cover.src) } : {}),
        // 別人的開源專案不標示成本人作品
        ...(project.authored ? { creator: { '@id': `${SITE_URL}/#person` } } : {}),
        ...(project.link ? { sameAs: project.link } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, ...crumb })),
      },
    ],
  };
}

export const jsonLdHtml = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') });
