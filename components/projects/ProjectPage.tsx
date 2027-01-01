import type { ReactNode } from 'react';
import Link from 'next/link';
import type { ShowcaseItem } from '@/components/home/showcase';
import { projectCopy } from '@/data/translations/project-pages';
import type { HeroArt, Shot } from '@/lib/project-art';
import type { Lang } from '@/types';
import type { ProjectStatus, ProjectStory as Story, ResolvedMerge } from '@/types/project-status';
import { HeroPicture } from './HeroPicture';
import { ProjectShell } from './ProjectShell';
import { ProjectShot } from './ProjectShot';
import { MergeLink, ProjectStory } from './ProjectStory';
import { STATUS_LABELS, StatusText } from './StatusText';
import { WRAP } from './wrap';

type NameLink = { slug: string; name: string };

interface ProjectPageProps {
  lang: Lang;
  project: ShowcaseItem & { slug: string; status?: ProjectStatus; mergedInto?: ResolvedMerge; story?: Story; source?: string };
  name: string;
  tagline: string;
  art?: HeroArt;
  shots: Shot[];
  prev: NameLink;
  next: NameLink;
  related: NameLink[];
  caseStudy?: ReactNode;
}

const TITLE = 'text-3xl font-semibold tracking-tight text-white md:text-5xl';

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 border-t border-white/10 py-4 text-base md:grid-cols-[12rem_minmax(0,1fr)] md:gap-6">
      <dt className="text-zinc-200">{label}</dt>
      <dd className="font-medium leading-relaxed text-white">{children}</dd>
    </div>
  );
}

// 一段文字配一張圖，左右交錯。沒有圖就改成左標題、右內文
function StoryRow({ title, shot, flip, lang, children }: { title: string; shot?: Shot; flip: boolean; lang: Lang; children: ReactNode }) {
  if (!shot) {
    return (
      <section className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12">
        <h2 className={TITLE}>{title}</h2>
        <div className="max-w-[46rem]">{children}</div>
      </section>
    );
  }
  return (
    <section className={`grid items-center gap-8 lg:gap-16 ${flip ? 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]' : 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]'}`}>
      <div>
        <h2 className={TITLE}>{title}</h2>
        <div className="mt-5">{children}</div>
      </div>
      <div className={flip ? 'lg:order-first' : 'lg:justify-self-end'}>
        <ProjectShot shot={shot} lang={lang} />
      </div>
    </section>
  );
}

export function ProjectPage({ lang, project, name, tagline, art, shots, prev, next, related, caseStudy }: ProjectPageProps) {
  const copy = projectCopy[lang];
  const base = `${lang === 'en' ? '/en' : ''}/projects`;
  const links = [
    project.link && { href: project.link, label: project.buttonText || copy.visit },
    project.demo && { href: project.demo, label: copy.demo },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  // 名稱能壓在圖上的，圖已經在開場用掉；其他作品把第一張圖完整放在名稱下面
  const lead = !art && shots[0]?.type === 'image' && shots[0].width >= 1000 && shots[0].width > shots[0].height ? shots[0] : undefined;
  const rest = shots.filter((shot) => shot !== lead && shot.src !== art?.src);
  const highlights = project.achievements ?? [];
  const extra = rest.slice(highlights.length > 0 ? 2 : 1);

  return (
    <ProjectShell lang={lang} path={`/projects/${project.slug}`}>
      <header className={`relative flex items-end overflow-hidden ${art ? 'min-h-[36rem] md:min-h-[min(84svh,48rem)]' : ''}`}>
        {art && <HeroPicture art={art} priority />}
        <div className={`${WRAP} relative ${art ? 'pb-10 pt-64 md:pb-16 md:pt-36' : 'pt-20 md:pt-36'}`}>
          <nav aria-label={copy.breadcrumb} className="text-sm text-white">
            <Link href={base} className="link-draw hover:text-yellow-400">
              <span aria-hidden="true">←</span> {copy.allProjects}
            </Link>
          </nav>
          <h1 className={`mt-5 max-w-5xl font-semibold leading-[1.05] tracking-tight text-white [overflow-wrap:anywhere] [text-wrap:balance] md:mt-7 ${art || lead ? 'text-5xl md:text-7xl' : 'text-5xl md:text-8xl'}`}>{name}</h1>
          {tagline !== project.category && <p className="mt-4 max-w-2xl text-xl text-white md:text-2xl">{tagline}</p>}
          <StatusText status={project.mergedInto ? undefined : project.status} release={project.release} lang={lang} className="mt-4" />
          {project.mergedInto && (
            <p className="mt-4 text-base leading-relaxed text-white">
              {copy.mergedInto} <MergeLink target={project.mergedInto} base={base} />
            </p>
          )}
          {links.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {links.map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 ${
                    i === 0 ? 'bg-white text-zinc-950 hover:bg-yellow-400' : 'border border-white/30 text-white hover:border-white'
                  }`}
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {lead && (
        <div className={`${WRAP} mt-10 md:mt-14`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={lead.src} alt={lead.alt} width={lead.width} height={lead.height} fetchPriority="high" className="h-auto w-full" />
        </div>
      )}

      <div className={`${WRAP} space-y-20 py-16 md:space-y-32 md:py-28`}>
        <StoryRow title={copy.about} shot={rest[0]} flip={false} lang={lang}>
          <p className="text-base leading-[1.9] text-zinc-200 md:text-lg md:leading-[1.8]">{project.description}</p>
        </StoryRow>
        {highlights.length > 0 && (
          <StoryRow title={copy.highlights} shot={rest[1]} flip lang={lang}>
            <ul className="border-b border-white/10">
              {highlights.map((item) => (
                <li key={item} className="border-t border-white/10 py-3.5 text-base leading-relaxed text-zinc-200">{item}</li>
              ))}
            </ul>
          </StoryRow>
        )}
        {extra.map((shot, i) => (
          <div key={shot.src} className={`lg:w-3/4 ${i % 2 === 0 ? 'lg:ml-auto' : ''}`}>
            <ProjectShot shot={shot} lang={lang} />
          </div>
        ))}
      </div>

      {project.story && <ProjectStory story={project.story} lang={lang} />}

      {caseStudy}

      <section aria-labelledby="facts" className={`${WRAP} py-16 md:py-28`}>
        <h2 id="facts" className={TITLE}>{copy.facts}</h2>
        <dl className="mt-8 border-b border-white/10 md:mt-12">
          {project.status && (
            <Fact label={copy.status}>
              <Link href={`${base}?status=${project.status}`} className="link-draw hover:text-yellow-400">{STATUS_LABELS[project.status][lang]}</Link>
            </Fact>
          )}
          <Fact label={copy.category}>
            <Link href={`${base}?category=${encodeURIComponent(project.category)}`} className="link-draw hover:text-yellow-400">{project.category}</Link>
          </Fact>
          {project.startYear && <Fact label={copy.year}>{project.startYear}</Fact>}
          {project.source && (
            <Fact label={copy.source}>
              <a href={project.source} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-yellow-400">{copy.sourceOpen} <span aria-hidden="true">↗</span></a>
            </Fact>
          )}
          {!project.source && project.sourcePrivate && <Fact label={copy.source}>{copy.sourcePrivate}</Fact>}
          {project.siteOffline && <Fact label={copy.site}>{copy.siteOffline}</Fact>}
          {project.technologies && project.technologies.length > 0 && (
            <Fact label={copy.tech}>{project.technologies.join(lang === 'en' ? ', ' : '、')}</Fact>
          )}
        </dl>
      </section>

      <section aria-labelledby="related" className={`${WRAP} pb-20 md:pb-28`}>
        <h2 id="related" className={TITLE}>{copy.related}</h2>
        <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-3 md:mt-8">
          {related.map((item) => (
            <li key={item.slug}>
              <Link href={`${base}/${item.slug}`} className="text-xl font-semibold text-white transition-colors duration-200 hover:text-yellow-400 md:text-2xl">{item.name}</Link>
            </li>
          ))}
        </ul>
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 md:mt-20">
          {[
            { item: prev, label: copy.prev, className: '' },
            { item: next, label: copy.next, className: 'text-right' },
          ].map(({ item, label, className }) => (
            <Link key={label} href={`${base}/${item.slug}`} className={`group min-w-0 ${className}`}>
              <span className="text-sm text-zinc-200">{label}</span>
              <span className="mt-1 block truncate text-lg font-semibold text-white transition-colors duration-200 group-hover:text-yellow-400">{item.name}</span>
            </Link>
          ))}
        </div>
      </section>
    </ProjectShell>
  );
}
