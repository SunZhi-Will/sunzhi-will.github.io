'use client'

import { useState } from 'react';
import prompts from '@/data/tools/prompts.json';
import type { Lang } from '@/types';
import { Band, BandTitle, Choice, CopyButton, Phrases, SECONDARY, type ToolProps } from './ui';

const COPY = {
  'zh-TW': { title: '寫好的提示詞，複製就能用', hint: '把方括號裡的字換成你的內容。', showAll: (n: number) => `看全部 ${n} 則`, type: '依類型篩選', level: '依難度篩選', all: '全部', design: '設計', writing: '寫作', coding: '程式', business: '商業', beginner: '初級', intermediate: '中級', advanced: '進階', any: '不分難度', results: (n: number) => `${n} 則提示詞`, empty: '這個組合沒有提示詞，換個條件看看。' },
  en: { title: 'Ready-made prompts to copy', hint: 'Replace the words in square brackets with your own.', showAll: (n: number) => `Show all ${n}`, type: 'Filter by type', level: 'Filter by level', all: 'All', design: 'Design', writing: 'Writing', coding: 'Coding', business: 'Business', beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced', any: 'Any level', results: (n: number) => `${n} prompts`, empty: 'No prompts match. Try another filter.' },
} satisfies Record<Lang, unknown>;

const TYPES = ['all', 'design', 'writing', 'coding', 'business'] as const;
const LEVELS = ['any', 'beginner', 'intermediate', 'advanced'] as const;

// 全部工具的頁面先列幾則，不讓這一條拉得太長
const FIRST = 5;

export function PromptLibrary({ lang, solo, top }: ToolProps) {
  const [all, setAll] = useState(false);
  const copy = COPY[lang];
  const [type, setType] = useState<(typeof TYPES)[number]>('all');
  const [level, setLevel] = useState<(typeof LEVELS)[number]>('any');
  const visible = prompts.filter((item) => (type === 'all' || item.type === type) && (level === 'any' || item.level === level));

  const shown = solo || all ? visible : visible.slice(0, FIRST);

  return (
    <Band slug="prompts" solo={solo} top={top}>
      <BandTitle slug="prompts" solo={solo} className={`text-[2.6rem] [text-wrap:balance] font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl ${top ? 'mt-10' : ''}`}><Phrases text={copy.title} /></BandTitle>
      <p className="mt-4 text-lg md:text-xl">{copy.hint}</p>
      <div className="mt-8 flex flex-col gap-1 lg:flex-row lg:justify-between">
        <Choice label={copy.type} options={TYPES.map((id) => ({ id, label: copy[id] }))} value={type} onChange={setType} />
        <Choice label={copy.level} options={LEVELS.map((id) => ({ id, label: copy[id] }))} value={level} onChange={setLevel} />
      </div>
      <p aria-live="polite" className="mt-4 text-base">{visible.length ? copy.results(visible.length) : copy.empty}</p>
      <ul className="mt-4">
        {shown.map((item) => (
          <li key={item.id} className="border-t border-current">
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block text-2xl font-semibold tracking-tight md:text-3xl">{item.title[lang]}</span>
                  {/* 說明只有中文 */}
                  {lang === 'zh-TW' && <span className="mt-1 block text-base">{item.description}</span>}
                </span>
                <span aria-hidden="true" className="text-3xl transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <div className="pb-8">
                <CopyButton text={item.content} lang={lang} />
                <pre lang="en" className="font-geist-mono mt-5 max-w-[56rem] whitespace-pre-wrap text-sm leading-relaxed [overflow-wrap:anywhere]">{item.content}</pre>
              </div>
            </details>
          </li>
        ))}
      </ul>
      {shown.length < visible.length && <button type="button" onClick={() => setAll(true)} className={`${SECONDARY} mt-4`}>{copy.showAll(visible.length)}</button>}
    </Band>
  );
}
