import { notFound } from 'next/navigation';
import { getCaseStudy } from '@/data/translations/case-studies';
import { splitShowcaseTitle } from '@/components/home/showcase';
import { coverShotOf, FEATURED_SLUGS, heroArtOf, shotsOf } from '@/lib/project-art';
import { getProjectPage, getProjects, jsonLdHtml, projectJsonLd } from '@/lib/projects';
import type { Lang } from '@/types';
import { CaseStudy } from './CaseStudy';
import { ProjectPage } from './ProjectPage';
import type { ProjectSummary } from './ProjectRow';
import { ProjectsIndex } from './ProjectsIndex';

// 中英兩組路由共用的伺服器端組裝：只把畫面需要的欄位交給瀏覽器
type ProjectData = ReturnType<typeof getProjects>[number];

// 列表只放第一句，完整內容在作品頁
const firstSentence = (text: string, lang: Lang) => (lang === 'en' ? text.split(/(?<=\.)\s/)[0] : `${text.split('。')[0]}。`);

const summarize = (project: ProjectData, lang: Lang): ProjectSummary => ({
  slug: project.slug,
  ...splitShowcaseTitle(project),
  category: project.category,
  startYear: project.startYear,
  release: project.release,
  status: project.status,
  mergedName: project.mergedInto?.name,
  after: project.story && project.status !== 'maintained' ? firstSentence(project.story.now, lang) : undefined,
  cover: coverShotOf(project),
});

export function ProjectsIndexView({ lang }: { lang: Lang }) {
  const projects = getProjects(lang);
  // 年份新到舊，同一年維持資料裡的順序
  const items = [...projects]
    .sort((a, b) => (b.startYear ?? 0) - (a.startYear ?? 0))
    .map((project) => ({
      ...summarize(project, lang),
      keywords: [project.title, project.category, project.description, ...project.technologies].join(' ').toLowerCase(),
    }));
  const featured = FEATURED_SLUGS.map((slug) => {
    const project = projects.find((item) => item.slug === slug);
    const art = heroArtOf(slug);
    if (!project || !art) throw new Error(`主打作品 ${slug} 沒有資料或大圖`);
    return { ...summarize(project, lang), art };
  });
  return <ProjectsIndex lang={lang} items={items} featured={featured} />;
}

export function ProjectPageView({ lang, slug }: { lang: Lang; slug: string }) {
  const page = getProjectPage(slug, lang);
  if (!page) notFound();
  const { project, prev, next, related } = page;
  const study = getCaseStudy(slug, lang);
  const toLink = (item: ProjectData) => ({ slug: item.slug, name: splitShowcaseTitle(item).name });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(projectJsonLd(slug, lang))} />
      <ProjectPage
        lang={lang}
        project={project}
        {...splitShowcaseTitle(project)}
        prev={toLink(prev)}
        next={toLink(next)}
        art={heroArtOf(slug)}
        shots={shotsOf(project)}
        related={related.map(toLink)}
        caseStudy={study && <CaseStudy study={study} />}
      />
    </>
  );
}
