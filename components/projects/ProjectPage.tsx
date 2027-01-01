'use client'

import type { ReactNode } from 'react';
import Link from 'next/link';
import { MediaCarousel } from '@/components/home/MediaCarousel';
import type { ShowcaseItem } from '@/components/home/showcase';
import { projectCopy } from '@/data/translations/project-pages';
import type { Lang } from '@/types';
import { ProjectCard, type ProjectSummary } from './ProjectCard';
import { ProjectShell } from './ProjectShell';
import { MergeLink, ProjectStory } from './ProjectStory';
import { ReleaseBadge } from './ReleaseBadge';
import { StatusBadge, STATUS_LABELS } from './StatusBadge';
import type { ProjectStatus, ProjectStory as Story, ResolvedMerge } from '@/types/project-status';

interface ProjectPageProps {
  lang: Lang;
  project: ShowcaseItem & { slug: string; status?: ProjectStatus; mergedInto?: ResolvedMerge; story?: Story; source?: string };
  name: string;
  tagline: string;
  prev: { slug: string; name: string };
  next: { slug: string; name: string };
  related: ProjectSummary[];
  caseStudy?: ReactNode;
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-white/10 py-3 text-sm">
      <dt className="text-zinc-200">{label}</dt>
      <dd className="text-right font-medium text-white">{children}</dd>
    </div>
  );
}

export function ProjectPage({ lang, project, name, tagline, prev, next, related, caseStudy }: ProjectPageProps) {
  const copy = projectCopy[lang];
  const base = `${lang === 'en' ? '/en' : ''}/projects`;
  const links = [
    project.link && { href: project.link, label: project.buttonText || copy.visit },
    project.demo && { href: project.demo, label: copy.demo },
  ].filter((link): link is { href: string; label: string } => Boolean(link));

  return (
    <ProjectShell lang={lang} path={`/projects/${project.slug}`}>
      <nav aria-label={copy.breadcrumb} className="text-sm text-zinc-200">
        <Link href={base} className="link-draw hover:text-yellow-400">
          <span aria-hidden="true">←</span> {copy.allProjects}
        </Link>
      </nav>

      <header className="mt-8 md:mt-12">
        {(project.status || project.release) && (
          <div className="mb-5 flex flex-wrap gap-2">
            <StatusBadge status={project.status} lang={lang} />
            <ReleaseBadge release={project.release} lang={lang} />
          </div>
        )}
        <h1 className="max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-white [text-wrap:balance] md:text-6xl">{name}</h1>
        {tagline !== project.category && <p className="mt-4 text-xl text-zinc-200 md:text-2xl">{tagline}</p>}
        {project.mergedInto && (
          <p className="mt-5 text-base leading-relaxed text-zinc-200">
            {copy.mergedInto} <MergeLink target={project.mergedInto} base={base} />
          </p>
        )}
        {links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {links.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors duration-300 ${
                  i === 0 ? 'bg-white text-zinc-950 hover:bg-yellow-400' : 'border border-white/15 text-zinc-200 hover:border-white/40 hover:text-white'
                }`}
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        )}
      </header>

      {project.media && project.media.length > 0 && (
        <div className="mt-10 overflow-hidden rounded-[20px] border border-white/10 md:mt-14 md:rounded-[28px]">
          <MediaCarousel media={project.media} title={name} labels={{ play: copy.play, prev: copy.prevImage, next: copy.nextImage }} />
        </div>
      )}

      <div className="mt-12 grid gap-12 md:mt-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-white">{copy.about}</h2>
          <p className="mt-5 max-w-[42rem] text-base leading-[1.9] text-zinc-200 md:text-[17px]">{project.description}</p>

          {project.achievements && project.achievements.length > 0 && (
            <>
              <h2 className="mt-14 text-2xl font-semibold tracking-tight text-white">{copy.highlights}</h2>
              <ul className="mt-5 max-w-[42rem]">
                {project.achievements.map((achievement) => (
                  <li key={achievement} className="flex gap-4 border-t border-white/10 py-4 text-base leading-relaxed text-zinc-200 last:border-b">
                    <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-yellow-400" />
                    {achievement}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <aside>
          <dl className="border-b border-white/10">
            <Fact label={copy.category}>
              <Link href={`${base}?category=${encodeURIComponent(project.category)}`} className="link-draw hover:text-yellow-400">{project.category}</Link>
            </Fact>
            {project.status && (
              <Fact label={copy.status}>
                <Link href={`${base}?status=${project.status}`} className="link-draw hover:text-yellow-400">{STATUS_LABELS[project.status][lang]}</Link>
              </Fact>
            )}
            {project.startYear && <Fact label={copy.year}>{project.startYear}</Fact>}
            {project.source && (
              <Fact label={copy.source}>
                <a href={project.source} target="_blank" rel="noopener noreferrer" className="link-draw hover:text-yellow-400">{copy.sourceOpen} <span aria-hidden="true">↗</span></a>
              </Fact>
            )}
            {!project.source && project.sourcePrivate && <Fact label={copy.source}>{copy.sourcePrivate}</Fact>}
            {project.siteOffline && <Fact label={copy.site}>{copy.siteOffline}</Fact>}
          </dl>
          {project.technologies && project.technologies.length > 0 && (
            <>
              <h2 className="mt-10 text-base font-semibold text-white">{copy.tech}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li key={tech} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-zinc-200">{tech}</li>
                ))}
              </ul>
            </>
          )}
        </aside>
      </div>

      {project.story && <ProjectStory story={project.story} lang={lang} />}

      {caseStudy}

      <section className="mt-20 border-t border-white/10 pt-12 md:mt-32">
        <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{copy.related}</h2>
        <ul className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <li key={item.slug}>
              <ProjectCard item={item} href={`${base}/${item.slug}`} lang={lang} />
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/10 pt-8">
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
    </ProjectShell>
  );
}
