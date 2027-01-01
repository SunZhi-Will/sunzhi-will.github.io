import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProjectShell } from '@/components/projects/ProjectShell';
import { WRAP } from '@/components/projects/wrap';
import { TOOL_SLUGS, tools, toolsCopy, type ToolSlug } from '@/data/tools/catalog';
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
  return (
    <ProjectShell lang={lang} path="/tools">
      <div className={`${WRAP} pb-20 pt-20 md:pb-32 md:pt-36`}>
        <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight text-white md:text-8xl">{copy.title}</h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-zinc-200 [text-wrap:pretty] md:text-xl">{copy.lead}</p>
        <ul className="mt-12 border-b border-white/10 md:mt-20">
          {TOOL_SLUGS.map((slug) => (
            <li key={slug} className="border-t border-white/10">
              <Link href={localePath(`/tools/${slug}`, lang)} className="group grid gap-2 py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_2rem] md:items-baseline md:gap-10 md:py-9">
                <span className="text-3xl font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-yellow-400 md:text-5xl">{tools[slug][lang].name}</span>
                <span className="text-base leading-relaxed text-zinc-200 md:text-lg">{tools[slug][lang].lead}</span>
                <span aria-hidden="true" className="hidden text-2xl text-zinc-200 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-yellow-400 md:block">→</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-base text-zinc-200">
          {copy.origin} <Link href={localePath('/projects/toolnest', lang)} className="font-medium text-yellow-400 underline decoration-yellow-400/40 underline-offset-4 hover:text-white">{copy.originLink}</Link>
        </p>
      </div>
    </ProjectShell>
  );
}

export function ToolPageView({ lang, slug }: { lang: Lang; slug: string }) {
  if (!isTool(slug)) notFound();
  const copy = toolsCopy[lang];
  return (
    <ProjectShell lang={lang} path={`/tools/${slug}`}>
      <div className={`${WRAP} pb-16 pt-20 md:pb-24 md:pt-36`}>
        <nav aria-label={copy.breadcrumb} className="text-sm text-white">
          <Link href={localePath('/tools', lang)} className="link-draw hover:text-yellow-400"><span aria-hidden="true">←</span> {copy.title}</Link>
        </nav>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">{tools[slug][lang].name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-zinc-200">{tools[slug][lang].lead}</p>
        <div className="mt-10 md:mt-14"><ToolView slug={slug} lang={lang} /></div>
      </div>
      <section aria-labelledby="others" className={`${WRAP} pb-20 md:pb-28`}>
        <h2 id="others" className="border-t border-white/10 pt-10 text-2xl font-semibold tracking-tight text-white md:text-3xl">{copy.others}</h2>
        <ul className="mt-5 flex flex-wrap gap-x-10 gap-y-3">
          {TOOL_SLUGS.filter((item) => item !== slug).map((item) => (
            <li key={item}><Link href={localePath(`/tools/${item}`, lang)} className="text-xl font-semibold text-white transition-colors duration-200 hover:text-yellow-400">{tools[item][lang].name}</Link></li>
          ))}
        </ul>
      </section>
    </ProjectShell>
  );
}
