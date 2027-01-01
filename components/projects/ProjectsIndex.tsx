'use client'

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { projectCopy } from '@/data/translations/project-pages';
import type { HeroArt } from '@/lib/project-art';
import type { Lang } from '@/types';
import { PROJECT_STATUSES, type ProjectStatus } from '@/types/project-status';
import { HeroPicture } from './HeroPicture';
import { ProjectRow, type ProjectSummary } from './ProjectRow';
import { ProjectShell } from './ProjectShell';
import { STATUS_LABELS, StatusText } from './StatusText';
import { WRAP } from './wrap';

type IndexItem = ProjectSummary & { keywords: string };
type FeaturedItem = ProjectSummary & { art: HeroArt };
type Filters = { query: string; category: string | null; status: ProjectStatus | null; availableOnly: boolean };
const NO_FILTERS: Filters = { query: '', category: null, status: null, availableOnly: false };

// 文字頁籤：選到的加底線，會換行，所以手機也看得到每個選項
function Tab({ label, count, active, onClick }: { label: string; count: number; active: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`border-b-2 py-1.5 text-sm font-medium transition-colors duration-200 md:text-base ${active ? 'border-yellow-400 text-white' : 'border-transparent text-zinc-200 hover:text-yellow-400'}`}
    >
      {label}
      <span className="ml-1.5 font-geist-mono text-xs">{count}</span>
    </button>
  );
}

// 開頭的主打，一件一張大圖
function Featured({ items, base, lang }: { items: FeaturedItem[]; base: string; lang: Lang }) {
  return (
    <section aria-label={projectCopy[lang].featured}>
      {items.map((item, i) => (
        <article key={item.slug} className="group relative isolate flex h-[58svh] min-h-[24rem] items-end overflow-hidden md:h-[66svh] md:max-h-[44rem]">
          <div className="absolute inset-0 -z-10">
            <HeroPicture art={item.art} priority={i === 0} />
          </div>
          <div className={`${WRAP} pb-9 md:pb-14`}>
            <h2 className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight text-white [text-wrap:balance] md:text-6xl">
              {/* 整張圖都能點 */}
              <Link href={`${base}/${item.slug}`} className="transition-colors duration-200 after:absolute after:inset-0 after:content-[''] group-hover:text-yellow-400">{item.name}</Link>
            </h2>
            <p className="mt-3 max-w-2xl text-lg text-white md:text-xl">{item.tagline}</p>
            <StatusText status={item.status} release={item.release} lang={lang} className="mt-3" />
          </div>
        </article>
      ))}
    </section>
  );
}

// 電腦版右側的大圖，跟著滑鼠或鍵盤停留的那一列換。沒有好圖的作品放大字
function Preview({ item }: { item: ProjectSummary }) {
  const wide = item.cover && item.cover.width / item.cover.height >= 1.25;
  return (
    <div aria-hidden="true" className="sticky top-28 hidden aspect-[16/10] w-full overflow-hidden lg:block">
      <AnimatePresence initial={false}>
        <motion.div key={item.slug} className="absolute inset-0 flex items-center bg-[#0a0a0a]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {item.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.cover.src} alt="" width={item.cover.width} height={item.cover.height} loading="lazy" className={`h-full w-full ${wide ? 'object-cover object-top' : 'object-contain'}`} />
          ) : (
            <span className="text-6xl font-semibold leading-[1.05] tracking-tight text-white [overflow-wrap:anywhere]">{item.name}</span>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

// 全部專案：主打大圖，下面是依年份排的片單。篩選條件寫進網址，可以直接分享結果。
// 典藏和已併入的作品和其他作品排在一起，列裡直接寫後來怎麼了
export function ProjectsIndex({ lang, items, featured }: { lang: Lang; items: IndexItem[]; featured: FeaturedItem[] }) {
  const copy = projectCopy[lang];
  const base = `${lang === 'en' ? '/en' : ''}/projects`;
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [activeSlug, setActiveSlug] = useState<string>();
  const hoverTimer = useRef<number | undefined>(undefined);
  const [skipFeatured, setSkipFeatured] = useState(false);
  const { query, category, status, availableOnly } = filters;

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1));
    return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  }, [items]);

  const statuses = PROJECT_STATUSES
    .map((name) => ({ name, label: STATUS_LABELS[name][lang], count: items.filter((item) => item.status === name).length }))
    .filter((item) => item.count > 0);

  // 靜態匯出的頁面沒有查詢參數，載入後才讀網址。帶著條件進來的人要看結果，所以不放主打，列表直接在最上面
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wantedCategory = params.get('category');
    const wantedStatus = params.get('status');
    const wanted: Filters = {
      query: params.get('q') ?? '',
      category: categories.some((item) => item.name === wantedCategory) ? wantedCategory : null,
      status: PROJECT_STATUSES.find((name) => name === wantedStatus) ?? null,
      availableOnly: params.get('available') === '1',
    };
    setFilters(wanted);
    setSkipFeatured(Boolean(wanted.query || wanted.category || wanted.status || wanted.availableOnly));
  }, [categories]);

  useEffect(() => () => window.clearTimeout(hoverTimer.current), []);

  const apply = (change: Partial<Filters>) => {
    const next = { ...filters, ...change };
    setFilters(next);
    const params = new URLSearchParams();
    if (next.query.trim()) params.set('q', next.query.trim());
    if (next.status) params.set('status', next.status);
    if (next.category) params.set('category', next.category);
    if (next.availableOnly) params.set('available', '1');
    const search = params.toString();
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${search ? `?${search}` : ''}`);
  };

  // 滑鼠快速掃過時不換圖，也就不會一路下載每一張
  const activate = (slug: string) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setActiveSlug(slug), 70);
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = items.filter(
    (item) => (!availableOnly || item.release) && (!status || item.status === status) && (!category || item.category === category) && words.every((word) => item.keywords.includes(word))
  );
  const years = Array.from(new Set(visible.map((item) => item.startYear)));
  const active = visible.find((item) => item.slug === activeSlug) ?? visible[0];

  return (
    <ProjectShell lang={lang} path="/projects">
      {!skipFeatured && <Featured items={featured} base={base} lang={lang} />}

      <section aria-labelledby="all-projects" className={`${WRAP} pb-20 md:pb-32 ${skipFeatured ? 'pt-20 md:pt-36' : 'pt-16 md:pt-24'}`}>
        <h1 id="all-projects" className="text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-6xl">{copy.allProjects}</h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-200 [text-wrap:pretty] md:text-lg">{copy.indexLead}</p>

        <div className="mt-8 flex flex-col gap-4 md:mt-10 lg:flex-row-reverse lg:items-center lg:justify-between">
          <div className="flex gap-3">
            <input
              type="search"
              value={query}
              onChange={(e) => apply({ query: e.target.value })}
              aria-label={copy.search}
              placeholder={copy.search}
              className="h-11 w-0 min-w-0 flex-1 rounded-full border border-white/20 bg-[#111113] px-4 text-base text-white placeholder:text-zinc-300 focus:border-yellow-400 focus:outline-none focus-visible:!rounded-full lg:w-56 lg:flex-none"
            />
            <select
              value={category ?? ''}
              onChange={(e) => apply({ category: e.target.value || null })}
              aria-label={copy.filter}
              className="h-11 max-w-[9.5rem] rounded-full border border-white/20 bg-[#111113] px-3 text-sm text-white focus:border-yellow-400 focus:outline-none focus-visible:!rounded-full lg:max-w-none"
            >
              <option value="">{copy.allCategories}</option>
              {categories.map((item) => (
                <option key={item.name} value={item.name}>{item.name} ({item.count})</option>
              ))}
            </select>
          </div>
          <div role="group" aria-label={copy.filterStatus} className="flex flex-wrap gap-x-5">
            <Tab label={copy.all} count={items.length} active={!status && !availableOnly} onClick={() => apply({ status: null, availableOnly: false })} />
            {statuses.map((item) => (
              <Tab key={item.name} label={item.label} count={item.count} active={status === item.name} onClick={() => apply({ status: status === item.name ? null : item.name })} />
            ))}
            <Tab label={copy.available} count={items.filter((item) => item.release).length} active={availableOnly} onClick={() => apply({ availableOnly: !availableOnly })} />
          </div>
        </div>

        <p className="mt-4 text-sm text-zinc-200" aria-live="polite">
          {copy.results(visible.length)}
          {status && <span className="ml-3">{copy.statusHint[status]}</span>}
        </p>

        {active ? (
          <div className="mt-6 lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-14">
            <div>
              {years.map((year) => (
                <section key={year ?? 'none'} className="mb-10 last:mb-0 md:mb-14 md:grid md:grid-cols-[6rem_minmax(0,1fr)]">
                  <h2 className="pb-3 text-2xl font-semibold tracking-tight text-white md:sticky md:top-28 md:self-start md:py-4">{year}</h2>
                  <ul className="border-b border-white/10">
                    {visible.filter((item) => item.startYear === year).map((item) => (
                      <ProjectRow key={item.slug} item={item} href={`${base}/${item.slug}`} lang={lang} active={item.slug === active.slug} onActive={() => activate(item.slug)} />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
            <Preview item={active} />
          </div>
        ) : (
          <div className="mt-8 border-t border-white/10 py-16">
            <p className="text-2xl font-semibold text-white md:text-3xl">{copy.empty}</p>
            <p className="mt-3 text-zinc-200">{copy.emptyHint}</p>
            <button type="button" onClick={() => apply(NO_FILTERS)} className="mt-6 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:border-yellow-400 hover:text-yellow-400">
              {copy.reset}
            </button>
          </div>
        )}
      </section>
    </ProjectShell>
  );
}
