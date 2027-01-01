'use client'

import { useState } from 'react';
import prompts from '@/data/tools/prompts.json';
import type { Lang } from '@/types';
import { Choice, CopyButton, SECONDARY } from './ui';

const COPY = {
  'zh-TW': { type: '依類型篩選', level: '依難度篩選', all: '全部', design: '設計', writing: '寫作', coding: '程式', business: '商業', beginner: '初級', intermediate: '中級', advanced: '進階', any: '不分難度', results: (n: number) => `${n} 則提示詞`, empty: '這個組合沒有提示詞，換個條件看看。' },
  en: { type: 'Filter by type', level: 'Filter by level', all: 'All', design: 'Design', writing: 'Writing', coding: 'Coding', business: 'Business', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', any: 'Any level', results: (n: number) => `${n} prompts`, empty: 'No prompts match. Try another filter.' },
} satisfies Record<Lang, unknown>;

const TYPES = ['all', 'design', 'writing', 'coding', 'business'] as const;
const LEVELS = ['any', 'beginner', 'intermediate', 'advanced'] as const;

export function PromptLibrary({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const [type, setType] = useState<(typeof TYPES)[number]>('all');
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('any');
  const visible = prompts.filter((item) => (type === 'all' || item.type === type) && (level === 'any' || item.level === level));

  return (
    <div>
      <div className="flex flex-col gap-1 lg:flex-row lg:justify-between">
        <Choice label={copy.type} options={TYPES.map((id) => ({ id, label: copy[id] }))} value={type} onChange={setType} />
        <Choice label={copy.level} options={LEVELS.map((id) => ({ id, label: copy[id] }))} value={level} onChange={setLevel} />
      </div>
      <p aria-live="polite" className="mt-4 text-sm text-zinc-200">{visible.length ? copy.results(visible.length) : copy.empty}</p>
      <ul className="mt-6 border-b border-white/10">
        {visible.map((item) => (
          <li key={item.id} className="border-t border-white/10">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-xl font-semibold text-white transition-colors duration-200 group-hover:text-yellow-400 md:text-2xl">{item.title[lang]}</span>
                  {/* 說明只有中文 */}
                  {lang === 'zh-TW' && <span className="mt-1 block text-base text-zinc-200">{item.description}</span>}
                </span>
                <span aria-hidden="true" className="text-2xl text-zinc-200 transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <div className="pb-8">
                <CopyButton text={item.content} lang={lang} className={SECONDARY} />
                <pre lang="en" className="font-geist-mono mt-5 max-w-[56rem] whitespace-pre-wrap border-l-2 border-yellow-400 pl-5 text-sm leading-relaxed text-zinc-200 [overflow-wrap:anywhere]">{item.content}</pre>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </div>
  );
}
