import { notFound } from 'next/navigation';
import { getCaseStudy } from '@/data/translations/case-studies';
import { coverOf, splitShowcaseTitle } from '@/components/home/showcase';
import { getProjectPage, getProjects, jsonLdHtml, projectJsonLd } from '@/lib/projects';
import type { Lang } from '@/types';
import { CaseStudy } from './CaseStudy';
import type { ProjectSummary } from './ProjectCard';
import { ProjectPage } from './ProjectPage';
import { ProjectsIndex } from './ProjectsIndex';

// 中英兩組路由共用的伺服器端組裝：只把畫面需要的欄位交給瀏覽器
type ProjectData = ReturnType<typeof getProjects>[number];

const summarize = (project: ProjectData): ProjectSummary => ({
  slug: project.slug,
  ...splitShowcaseTitle(project),
  category: project.category,
  startYear: project.startYear,
  release: project.release,
  status: project.status,
  cover: coverOf(project)?.src,
});

export function ProjectsIndexView({ lang }: { lang: Lang }) {
  const items = getProjects(lang).map((project) => ({
    ...summarize(project),
    keywords: [project.title, project.category, project.description, ...project.technologies].join(' ').toLowerCase(),
  }));
  return <ProjectsIndex lang={lang} items={items} />;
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
        related={related.map(summarize)}
        caseStudy={study && <CaseStudy study={study} />}
      />
    </>
  );
}
