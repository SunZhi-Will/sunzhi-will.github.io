'use client'

import { useEffect, useMemo, useState } from 'react';
import { ProjectCard, type ProjectSummary } from './ProjectCard';
import { ProjectShell } from './ProjectShell';
import { projectCopy } from '@/data/translations/project-pages';
import type { Lang } from '@/types';

export type IndexItem = ProjectSummary & { keywords: string };

// 全部專案：分類篩選加關鍵字搜尋，條件寫進網址，可以直接分享篩選結果
export function ProjectsIndex({ lang, items }: { lang: Lang; items: IndexItem[] }) {
  const copy = projectCopy[lang];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [availableOnly, setAvailableOnly] = useState(false);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1));
    return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  }, [items]);

  // 靜態匯出的頁面沒有查詢參數，載入後才讀網址
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery(params.get('q') ?? '');
    const wanted = params.get('category');
    setCategory(categories.some((item) => item.name === wanted) ? wanted : null);
    setAvailableOnly(params.get('available') === '1');
  }, [categories]);

  const apply = (nextQuery: string, nextCategory: string | null, nextAvailable = availableOnly) => {
    setQuery(nextQuery);
    setCategory(nextCategory);
    setAvailableOnly(nextAvailable);
    const params = new URLSearchParams();
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    if (nextCategory) params.set('category', nextCategory);
    if (nextAvailable) params.set('available', '1');
    const search = params.toString();
    window.history.replaceState(window.history.state, '', `${window.location.pathname}${search ? `?${search}` : ''}`);
  };

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = items.filter(
    (item) => (!availableOnly || item.release) && (!category || item.category === category) && words.every((word) => item.keywords.includes(word))
  );
  const prefix = lang === 'en' ? '/en' : '';

  return (
    <ProjectShell lang={lang} path="/projects">
      <header>
        <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-6xl">{copy.allProjects}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-200 md:text-lg">{copy.indexLead}</p>
      </header>

      <div className="mt-10 border-t border-white/10 pt-8">
        <label className="block max-w-md">
          <span className="text-sm font-medium text-zinc-200">{copy.search}</span>
          <input
            type="search"
            value={query}
            onChange={(e) => apply(e.target.value, category)}
            placeholder={copy.searchHint}
            className="mt-2 w-full rounded-full border border-white/15 bg-[#111113] px-5 py-3 text-base text-white placeholder:text-zinc-400 focus:border-yellow-400 focus:outline-none"
          />
        </label>

        <button
          type="button"
          aria-pressed={availableOnly}
          onClick={() => apply(query, category, !availableOnly)}
          className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
            availableOnly ? 'border-white bg-white text-zinc-950' : 'border-white/10 text-zinc-200 hover:text-yellow-400'
          }`}
        >
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${availableOnly ? 'bg-emerald-600' : 'bg-emerald-400'}`} />
          {copy.available}
          <span className="font-geist-mono text-[11px]">{items.filter((item) => item.release).length}</span>
        </button>

        <div className="-mx-5 mt-3 overflow-x-auto px-5 scrollbar-hide md:mx-0 md:px-0">
          <div className="flex w-max gap-2 md:w-auto md:flex-wrap" role="group" aria-label={copy.filter}>
            {[{ name: null, label: copy.all, count: items.length }, ...categories.map((item) => ({ ...item, label: item.name }))].map((chip) => {
              const active = chip.name === category;
              return (
                <button
                  key={chip.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => apply(query, chip.name)}
                  className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? 'border-white bg-white text-zinc-950' : 'border-white/10 text-zinc-200 hover:text-yellow-400'
                  }`}
                >
                  {chip.label}
                  <span className="ml-1.5 font-geist-mono text-[11px]">{chip.count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-8 text-sm text-zinc-200" aria-live="polite">{copy.results(visible.length)}</p>

      {visible.length > 0 ? (
        <ul className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => (
            <li key={item.slug}>
              <ProjectCard item={item} href={`${prefix}/projects/${item.slug}`} lang={lang} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-2xl border border-white/10 px-6 py-16 text-center">
          <p className="text-zinc-200">{copy.empty}</p>
          <button
            type="button"
            onClick={() => apply('', null, false)}
            className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-white/40 hover:text-white"
          >
            {copy.reset}
          </button>
        </div>
      )}
    </ProjectShell>
  );
}
