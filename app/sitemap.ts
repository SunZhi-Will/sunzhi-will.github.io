import { MetadataRoute } from 'next';
import { TOOL_SLUGS } from '@/data/tools/catalog';
import { getAllPosts } from '@/lib/blog';
import { getProjectSlugs } from '@/lib/projects';
import { absoluteUrl, localePath } from '@/lib/seo';

export const dynamic = 'force-static';

const baseUrl = 'https://sunzhi-will.github.io';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const posts = getAllPosts();

    const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    // 沒有可靠的更新日期就不寫 lastModified，寫建置時間會讓搜尋引擎不再相信這個欄位
    const latestPost = posts[0] ? new Date(posts[0].date) : undefined;
    const localized = (path: string, priority: number, lastModified?: Date): MetadataRoute.Sitemap => {
        const languages = {
            'zh-TW': absoluteUrl(path),
            en: absoluteUrl(localePath(path, 'en')),
        };
        return [languages['zh-TW'], languages.en].map((url) => ({ url, lastModified, priority, alternates: { languages } }));
    };

    return [
        ...localized('/', 1.0, latestPost),
        ...localized('/projects', 0.9),
        ...getProjectSlugs().flatMap((slug) => localized(`/projects/${slug}`, 0.7)),
        ...localized('/tools', 0.7),
        ...TOOL_SLUGS.flatMap((slug) => localized(`/tools/${slug}`, 0.6)),
        { url: `${baseUrl}/blog`, lastModified: latestPost, changeFrequency: 'weekly' as const, priority: 0.9 },
        { url: `${baseUrl}/pricing`, priority: 0.7 },
        { url: `${baseUrl}/links`, priority: 0.5 },
        ...blogEntries,
    ];
}
