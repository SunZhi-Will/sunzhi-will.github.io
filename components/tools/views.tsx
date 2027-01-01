import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectShell } from '@/components/projects/ProjectShell';
import { WRAP } from '@/components/projects/wrap';
import { TOOL_SLUGS, toolColors, tools, toolsCopy, type ToolSlug } from '@/data/tools/catalog';
import { localePath, localizedMetadata } from '@/lib/seo';
import type { Lang } from '@/types';
import { ToolView } from './ToolView';

const isTool = (slug: string): slug is ToolSlug => (TOOL_SLUGS as readonly string[]).includes(slug);
const owner = (lang: Lang) => (lang === 'en' ? 'Sun' : '謝上智');

export const toolParams = () => TOOL_SLUGS.map((slug) => ({ slug }));

export function toolMetadata(lang: Lang, slug?: string): Metadata {
  if (slug && !isTool(slug)) return {};
  const { name, lead } = slug && isTool(slug) ? tools[slug][lang] : { name: toolsCopy[lang].title, lead: toolsCopy[lang].lead };
  return localizedMetadata({ path: slug ? `/tools/${slug}` : '/tools', lang, title: `${name} | ${owner(lang)}`, description: lead });
}

export function ToolsIndexView({ lang }: { lang: Lang }) {
  const copy = toolsCopy[lang];
  const top = (
    <div className="flex flex-wrap items-baseline gap-x-7 gap-y-1 pr-16 md:pr-0">
      <h1 className="text-lg font-semibold">{copy.title}</h1>
      <nav aria-label={copy.jump} className="contents">
        {TOOL_SLUGS.map((slug) => (
          <a key={slug} href={`#${slug}`} className="py-2 text-base underline-offset-4 hover:underline">{tools[slug][lang].name}</a>
        ))}
      </nav>
    </div>
  );
  return (
    <ProjectShell lang={lang} path="/tools">
      {TOOL_SLUGS.map((slug, i) => <ToolView key={slug} slug={slug} lang={lang} top={i === 0 ? top : undefined} />)}
      <div className={`${WRAP} py-14 text-lg leading-relaxed text-white`}>
        <p>{copy.lead}</p>
        <p className="mt-2">
          {copy.origin} <Link href={localePath('/projects/toolnest', lang)} className="font-semibold text-yellow-400 underline underline-offset-4 hover:text-white">{copy.originLink}</Link>
        </p>
      </div>
    </ProjectShell>
  );
}

export function ToolPageView({ lang, slug }: { lang: Lang; slug: string }) {
  if (!isTool(slug)) notFound();
  const copy = toolsCopy[lang];
  const top = (
    <nav aria-label={copy.breadcrumb}>
      <Link href={localePath('/tools', lang)} className="inline-flex min-h-11 items-center gap-2 text-base font-semibold underline-offset-4 hover:underline"><span aria-hidden="true">←</span> {copy.title}</Link>
    </nav>
  );
  return (
    <ProjectShell lang={lang} path={`/tools/${slug}`}>
      <ToolView slug={slug} lang={lang} solo top={top} />
      <nav aria-label={copy.others}>
        {TOOL_SLUGS.filter((item) => item !== slug).map((item) => (
          <Link key={item} href={localePath(`/tools/${item}`, lang)} style={{ background: toolColors[item].bg, color: toolColors[item].ink }} className="group block focus-visible:!-outline-offset-4 focus-visible:!outline-current">
            <span className={`${WRAP} flex items-center justify-between py-6 text-2xl font-semibold tracking-tight md:py-7 md:text-4xl`}>
              {tools[item][lang].name}
              <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        ))}
      </nav>
    </ProjectShell>
  );
}
