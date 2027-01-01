'use client'

import { useEffect, useRef, useState } from 'react';
import { toolsCopy } from '@/data/tools/catalog';
import type { Lang } from '@/types';

// 小工具共用的表單外觀，和作品頁的搜尋框、頁籤同一套
export const FIELD = 'w-full rounded-2xl border border-white/20 bg-[#111113] px-4 text-base text-white placeholder:text-zinc-300 focus:border-yellow-400 focus:outline-none focus-visible:!rounded-2xl';
export const LABEL = 'block text-sm font-medium text-zinc-200';
export const PRIMARY = 'inline-flex min-h-11 items-center justify-center rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition-colors duration-200 hover:bg-white disabled:cursor-not-allowed disabled:bg-white/15 disabled:text-zinc-300';
export const SECONDARY = 'inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:border-yellow-400 hover:text-yellow-400 disabled:cursor-not-allowed disabled:border-white/10 disabled:text-zinc-400';

interface ChoiceProps<T extends string> {
  label: string;
  options: ReadonlyArray<{ id: T; label: string }>;
  value: T;
  onChange: (value: T) => void;
}

// 文字頁籤，選到的加底線
export function Choice<T extends string>({ label, options, value, onChange }: ChoiceProps<T>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-5">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          aria-pressed={option.id === value}
          onClick={() => onChange(option.id)}
          className={`min-h-11 border-b-2 text-sm font-medium transition-colors duration-200 ${option.id === value ? 'border-yellow-400 text-white' : 'border-transparent text-zinc-200 hover:text-yellow-400'}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function CopyButton({ text, lang, className = PRIMARY, disabled = false }: { text: string; lang: Lang; className?: string; disabled?: boolean }) {
  const [state, setState] = useState<'copy' | 'copied' | 'copyFailed'>('copy');
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('copyFailed');
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('copy'), 2000);
  };

  return (
    <button type="button" onClick={copy} disabled={disabled} className={className}>
      <span aria-live="polite">{toolsCopy[lang][state]}</span>
    </button>
  );
}
