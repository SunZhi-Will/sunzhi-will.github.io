'use client'

import { useEffect, useState, type ReactNode } from 'react';
import { fetchAllReaders, recordView } from '@/lib/blog-api';
import type { Lang } from '@/types';

interface ReaderCountProps {
  slug: string;
  lang: Lang;
  /** 文章頁用：取得含這次造訪的最新人次；列表用一次讀回的總表 */
  live?: boolean;
  prefix?: ReactNode;
  className?: string;
}

// 觀看數：同一人同一天只算一次。還沒有人看過顯示 0，讀不到後端時才不顯示
export function ReaderCount({ slug, lang, live = false, prefix, className }: ReaderCountProps) {
  const [readers, setReaders] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const path = `/blog/${slug}`;
    const params = new URLSearchParams(window.location.search);
    const load = live
      ? recordView(path, { ref: params.get('ref') ?? undefined, referrer: document.referrer })
      : fetchAllReaders().then((all) => all && (all[slug] ?? 0));
    void load.then((value) => active && setReaders(value));
    return () => {
      active = false;
    };
  }, [slug, live]);

  if (readers === null) return null;
  const count = readers.toLocaleString(lang === 'zh-TW' ? 'zh-TW' : 'en-US');
  return (
    <>
      {prefix}
      <span className={`inline-flex items-center gap-1.5 whitespace-nowrap tabular-nums ${className ?? ''}`}>
        <svg className="h-[1.1em] w-[1.1em]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
          <circle cx="12" cy="12" r="2.75" />
        </svg>
        {lang === 'zh-TW' ? `${count} 次觀看` : `${count} ${readers === 1 ? 'view' : 'views'}`}
      </span>
    </>
  );
}
