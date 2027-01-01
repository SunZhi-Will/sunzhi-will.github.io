'use client'

import { useState } from 'react';
import fragments from '@/data/tools/fragments.json';
import type { Lang } from '@/types';
import { Choice, CopyButton, FIELD, SECONDARY } from './ui';

const COPY = {
  'zh-TW': { group: '片段分類', design: '設計', coding: '程式', writing: '寫作', business: '商業', creative: '創意', learning: '學習', productivity: '生產力', search: '搜尋全部片段', none: '找不到符合的片段。', result: '組合結果', picked: (n: number) => `已選 ${n} 個片段`, empty: '從片段清單點選，結果會出現在這裡。', clear: '全部清除' },
  en: { group: 'Fragment group', design: 'Design', coding: 'Coding', writing: 'Writing', business: 'Business', creative: 'Creative', learning: 'Learning', productivity: 'Productivity', search: 'Search all fragments', none: 'No fragments match.', result: 'Result', picked: (n: number) => `${n} selected`, empty: 'Pick fragments from the list and the result appears here.', clear: 'Clear all' },
} satisfies Record<Lang, unknown>;

const GROUPS = ['design', 'coding', 'writing', 'business', 'creative', 'learning', 'productivity'] as const;
type Fragment = (typeof fragments)[number];

// 同名的片段放在同一個標題下，順序照選取的先後
function combine(picked: Fragment[]) {
  const sections = new Map<string, string[]>();
  picked.forEach((item) => sections.set(item.title.en, [...(sections.get(item.title.en) ?? []), item.content]));
  return [
    'You are an expert professional. Please create content based on the following comprehensive requirements:',
    ...Array.from(sections, ([name, contents]) => `## ${name} Requirements\n${contents.join('\n\n')}`),
    '## Final Instructions\nPlease ensure all requirements are met and provide high-quality, professional results that exceed expectations.',
  ].join('\n\n');
}

export function PromptComposer({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('design');
  const [query, setQuery] = useState('');
  const [ids, setIds] = useState<string[]>([]);

  const word = query.trim().toLowerCase();
  const visible = fragments.filter((item) => (word ? `${item.title['zh-TW']} ${item.title.en} ${item.description}`.toLowerCase().includes(word) : item.group === group));
  const picked = ids.map((id) => fragments.find((item) => item.id === id)!);
  const result = picked.length ? combine(picked) : '';
  const toggle = (id: string) => setIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="min-w-0">
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label={copy.search} placeholder={copy.search} className={`${FIELD} h-12`} />
        {!word && <div className="mt-3"><Choice label={copy.group} options={GROUPS.map((id) => ({ id, label: copy[id] }))} value={group} onChange={setGroup} /></div>}
        {visible.length === 0 && <p className="mt-6 text-zinc-200">{copy.none}</p>}
        <ul className="mt-5 border-b border-white/10">
          {visible.map((item) => (
            <li key={item.id} className="border-t border-white/10">
              <label className="group flex cursor-pointer items-center gap-4 py-3.5">
                <input type="checkbox" checked={ids.includes(item.id)} onChange={() => toggle(item.id)} className="h-5 w-5 flex-none accent-yellow-400" />
                <span>
                  <span className="block font-semibold text-white transition-colors duration-200 group-hover:text-yellow-400">{item.title[lang]}</span>
                  {lang === 'zh-TW' && <span className="block text-sm text-zinc-200">{item.description}</span>}
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>

      <section aria-labelledby="result" className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="result" className="text-2xl font-semibold tracking-tight text-white">{copy.result}</h2>
            <p aria-live="polite" className="mt-1 text-sm text-zinc-200">{copy.picked(ids.length)}</p>
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => setIds([])} disabled={!ids.length} className={SECONDARY}>{copy.clear}</button>
            <CopyButton text={result} lang={lang} disabled={!ids.length} />
          </div>
        </div>
        {picked.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-x-5">
            {picked.map((item) => (
              <li key={item.id}>
                <button type="button" onClick={() => toggle(item.id)} className="min-h-11 text-sm text-white hover:text-yellow-400">{item.title[lang]} <span aria-hidden="true">✕</span><span className="sr-only">{lang === 'zh-TW' ? '移除' : 'remove'}</span></button>
              </li>
            ))}
          </ul>
        )}
        {result ? (
          <pre lang="en" tabIndex={0} data-lenis-prevent className="font-geist-mono mt-5 max-h-[60vh] overflow-y-auto whitespace-pre-wrap border-l-2 border-yellow-400 pl-5 text-sm leading-relaxed text-zinc-200 [overflow-wrap:anywhere]">{result}</pre>
        ) : (
          <p className="mt-5 border-l-2 border-white/20 pl-5 text-zinc-200">{copy.empty}</p>
        )}
      </section>
    </div>
  );
}
