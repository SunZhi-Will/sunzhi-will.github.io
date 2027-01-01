'use client'

import { useEffect, useMemo, useState } from 'react';
import { ProjectCard, type ProjectSummary } from './ProjectCard';
import { ProjectShell } from './ProjectShell';
import { STATUS_LABELS } from './StatusBadge';
import { projectCopy } from '@/data/translations/project-pages';
import type { Lang } from '@/types';
import { PROJECT_STATUSES, type ProjectStatus } from '@/types/project-status';

export type IndexItem = ProjectSummary & { keywords: string };

type Filters = { query: string; category: string | null; status: ProjectStatus | null; availableOnly: boolean };
const NO_FILTERS: Filters = { query: '', category: null, status: null, availableOnly: false };

// 一排篩選鈕，手機可以左右滑。wrap 則改成換行，讓每個選項都直接看得到
function ChipRow<T extends string>({ label, all, total, chips, value, onSelect, wrap = false }: {
  label: string;
  all: string;
  total: number;
  chips: { name: T; label: string; count: number }[];
  value: T | null;
  onSelect: (next: T | null) => void;
  wrap?: boolean;
}) {
  return (
    <div className="mt-6">
      <p className="text-sm font-medium text-zinc-200">{label}</p>
      <div className={wrap ? 'mt-2' : '-mx-5 mt-2 overflow-x-auto px-5 scrollbar-hide md:mx-0 md:px-0'}>
        <div className={`flex gap-2 ${wrap ? 'flex-wrap' : 'w-max md:w-auto md:flex-wrap'}`} role="group" aria-label={label}>
          {[{ name: null, label: all, count: total }, ...chips].map((chip) => (
            <button
              key={chip.label}
              type="button"
              aria-pressed={chip.name === value}
              onClick={() => onSelect(chip.name)}
              className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                chip.name === value ? 'border-white bg-white text-zinc-950' : 'border-white/10 text-zinc-200 hover:text-yellow-400'
              }`}
            >
              {chip.label}
              <span className="ml-1.5 font-geist-mono text-[11px]">{chip.count}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// 全部專案：現況與分類篩選加關鍵字搜尋，條件寫進網址，可以直接分享篩選結果。
// 預設列出全部，典藏作品和其他作品排在一起，不收進折疊區
export function ProjectsIndex({ lang, items }: { lang: Lang; items: IndexItem[] }) {
  const copy = projectCopy[lang];
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const { query, category, status, availableOnly } = filters;

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    items.forEach((item) => counts.set(item.category, (counts.get(item.category) ?? 0) + 1));
    return Array.from(counts, ([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  }, [items]);

  const statuses = PROJECT_STATUSES
    .map((name) => ({ name, label: STATUS_LABELS[name][lang], count: items.filter((item) => item.status === name).length }))
    .filter((item) => item.count > 0);

  // 靜態匯出的頁面沒有查詢參數，載入後才讀網址
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const wantedCategory = params.get('category');
    const wantedStatus = params.get('status');
    setFilters({
      query: params.get('q') ?? '',
      category: categories.some((item) => item.name === wantedCategory) ? wantedCategory : null,
      status: PROJECT_STATUSES.find((name) => name === wantedStatus) ?? null,
      availableOnly: params.get('available') === '1',
    });
  }, [categories]);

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

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const visible = items.filter(
    (item) => (!availableOnly || item.release) && (!status || item.status === status) && (!category || item.category === category) && words.every((word) => item.keywords.includes(word))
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
            onChange={(e) => apply({ query: e.target.value })}
            placeholder={copy.searchHint}
            className="mt-2 w-full rounded-full border border-white/15 bg-[#111113] px-5 py-3 text-base text-white placeholder:text-zinc-400 focus:border-yellow-400 focus:outline-none"
          />
        </label>

        <button
          type="button"
          aria-pressed={availableOnly}
          onClick={() => apply({ availableOnly: !availableOnly })}
          className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 ${
            availableOnly ? 'border-white bg-white text-zinc-950' : 'border-white/10 text-zinc-200 hover:text-yellow-400'
          }`}
        >
          <span aria-hidden="true" className={`h-2 w-2 rounded-full ${availableOnly ? 'bg-emerald-600' : 'bg-emerald-400'}`} />
          {copy.available}
          <span className="font-geist-mono text-[11px]">{items.filter((item) => item.release).length}</span>
        </button>

        <ChipRow wrap label={copy.filterStatus} all={copy.all} total={items.length} chips={statuses} value={status} onSelect={(next) => apply({ status: next })} />
        {status && <p className="mt-3 text-sm leading-relaxed text-zinc-200">{copy.statusHint[status]}</p>}
        <ChipRow
          label={copy.filter}
          all={copy.all}
          total={items.length}
          chips={categories.map((item) => ({ ...item, label: item.name }))}
          value={category}
          onSelect={(next) => apply({ category: next })}
        />
      </div>

      <p className="mt-8 text-sm text-zinc-200" aria-live="polite">{copy.results(visible.length)}</p>

      {visible.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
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
            onClick={() => apply(NO_FILTERS)}
            className="mt-5 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-white/40 hover:text-white"
          >
            {copy.reset}
          </button>
        </div>
      )}
    </ProjectShell>
  );
}
