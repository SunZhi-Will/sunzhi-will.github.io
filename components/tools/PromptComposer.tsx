'use client'

import { useState } from 'react';
import fragments from '@/data/tools/fragments.json';
import type { Lang } from '@/types';
import { Band, BandTitle, Choice, CopyButton, FIELD, Phrases, SECONDARY, type ToolProps } from './ui';

const COPY = {
  'zh-TW': { title: '點幾個詞，組成一段提示詞', group: '片段分類', design: '設計', coding: '程式', writing: '寫作', business: '商業', creative: '創意', learning: '學習', productivity: '生產力', search: '搜尋全部片段', none: '找不到符合的片段。', result: '組合結果', picked: (n: number) => `已選 ${n} 個片段`, empty: '點幾個詞，結果會出現在這裡。', clear: '全部清除' },
  en: { title: 'Tap a few words, get a full prompt', group: 'Fragment group', design: 'Design', coding: 'Coding', writing: 'Writing', business: 'Business', creative: 'Creative', learning: 'Learning', productivity: 'Productivity', search: 'Search all fragments', none: 'No fragments match.', result: 'Result', picked: (n: number) => `${n} selected`, empty: 'Tap a few words and the result appears here.', clear: 'Clear all' },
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

export function PromptComposer({ lang, solo, top }: ToolProps) {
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
    <Band slug="prompt-composer" solo={solo} top={top}>
      <BandTitle slug="prompt-composer" solo={solo} className={`text-[2.6rem] [text-wrap:balance] font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl ${top ? 'mt-10' : ''}`}><Phrases text={copy.title} /></BandTitle>
      <div className="mt-10 grid gap-12 md:mt-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20">
        <div className="min-w-0">
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label={copy.search} placeholder={copy.search} className={`${FIELD} h-12 text-lg md:text-xl`} />
          {!word && <div className="mt-4"><Choice label={copy.group} options={GROUPS.map((id) => ({ id, label: copy[id] }))} value={group} onChange={setGroup} /></div>}
          {visible.length === 0 && <p className="mt-6 text-lg font-semibold">{copy.none}</p>}
          <ul className="-ml-3.5 mt-5 flex flex-wrap gap-x-1 gap-y-1.5">
            {visible.map((item) => {
              const on = ids.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={on}
                    title={lang === 'zh-TW' ? item.description : undefined}
                    onClick={() => toggle(item.id)}
                    className={`min-h-11 rounded-full px-3.5 py-1 text-left text-xl font-semibold tracking-tight transition-colors duration-200 md:text-2xl ${on ? 'bg-[var(--ink)] text-[var(--band)]' : 'hover:bg-black/10'}`}
                  >
                    {item.title[lang]}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <section aria-labelledby="result" className="min-w-0">
          <h3 id="result" className="text-2xl font-semibold tracking-tight">{copy.result}</h3>
          <p aria-live="polite" className="mt-1 text-base">{copy.picked(ids.length)}</p>
          {picked.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {picked.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => toggle(item.id)} className="min-h-11 text-base font-semibold hover:opacity-70">{item.title[lang]} <span aria-hidden="true">✕</span><span className="sr-only">{lang === 'zh-TW' ? '移除' : 'remove'}</span></button>
                </li>
              ))}
            </ul>
          )}
          {result ? (
            <pre lang="en" tabIndex={0} data-lenis-prevent className="font-geist-mono mt-3 max-h-80 overflow-y-auto whitespace-pre-wrap border-y-[3px] border-current py-4 text-sm leading-relaxed [overflow-wrap:anywhere]">{result}</pre>
          ) : (
            <p className="mt-4 border-t-[3px] border-current pt-4 text-lg">{copy.empty}</p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-7">
            <CopyButton text={result} lang={lang} disabled={!ids.length} />
            <button type="button" onClick={() => setIds([])} disabled={!ids.length} className={SECONDARY}>{copy.clear}</button>
          </div>
        </section>
      </div>
    </Band>
  );
}
