'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { WRAP } from '@/components/projects/wrap';
import { toolColors, toolsCopy, type ToolSlug } from '@/data/tools/catalog';
import type { Lang } from '@/types';

// 每條色帶自己帶底色與字色，裡面的元件只認這兩個變數
export const FIELD = 'w-full rounded-none border-0 border-b-[3px] border-current bg-transparent px-0 text-current placeholder:text-current placeholder:opacity-70 focus:outline-none';
export const LABEL = 'block text-base font-semibold';
export const RANGE = 'h-8 w-full accent-[var(--ink)]';
export const PRIMARY = 'inline-flex min-h-12 items-center justify-center rounded-full bg-[var(--ink)] px-7 py-3 text-base font-semibold text-[var(--band)] transition-opacity duration-200 hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40';
export const SECONDARY = 'inline-flex min-h-12 items-center gap-2 text-base font-semibold underline decoration-2 underline-offset-[6px] transition-opacity duration-200 hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40';

export interface ToolProps {
  lang: Lang;
  // 單一工具頁：標題用 h1，進階設定直接打開
  solo?: boolean;
  // 色帶最上面那排：目錄或回上一頁
  top?: ReactNode;
}

interface BandProps {
  slug: ToolSlug;
  bg?: string;
  ink?: string;
  solo?: boolean;
  top?: ReactNode;
  children: ReactNode;
}

// 一個工具就是一整條滿版色塊
export function Band({ slug, bg = toolColors[slug].bg, ink = toolColors[slug].ink, solo, top, children }: BandProps) {
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-title`}
      style={{ '--band': bg, '--ink': ink, '--site-accent': ink } as CSSProperties}
      className={`relative bg-[var(--band)] text-[var(--ink)] transition-colors duration-300 ${solo ? 'md:min-h-[85vh]' : ''}`}
    >
      <div className={`${WRAP} ${top ? 'pb-16 pt-6 md:pb-24 md:pt-24' : 'py-16 md:py-24'}`}>
        {top}
        {children}
      </div>
    </section>
  );
}

export function BandTitle({ slug, solo, className, children }: { slug: ToolSlug; solo?: boolean; className: string; children: ReactNode }) {
  const Tag = solo ? 'h1' : 'h2';
  return <Tag id={`${slug}-title`} className={className}>{children}</Tag>;
}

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
          className={`min-h-11 border-b-[3px] text-base font-semibold transition-colors duration-200 md:text-lg ${option.id === value ? 'border-current' : 'border-transparent hover:border-current'}`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

// 中文標題只在逗號後換行，不會斷在詞中間
export function Phrases({ text }: { text: string }) {
  return text.split(/(?<=，)/).map((part) => <span key={part} className="inline-block">{part}</span>);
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
