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

// 閱讀人次：同一人同一天只算一次。讀不到或還沒有資料時什麼都不顯示
export function ReaderCount({ slug, lang, live = false, prefix, className }: ReaderCountProps) {
  const [readers, setReaders] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const path = `/blog/${slug}`;
    const params = new URLSearchParams(window.location.search);
    const load = live
      ? recordView(path, { ref: params.get('ref') ?? undefined, referrer: document.referrer })
      : fetchAllReaders().then((all) => all[slug] ?? null);
    void load.then((value) => active && setReaders(value));
    return () => {
      active = false;
    };
  }, [slug, live]);

  if (!readers) return null;
  const count = readers.toLocaleString(lang === 'zh-TW' ? 'zh-TW' : 'en-US');
  return (
    <>
      {prefix}
      <span className={className}>{lang === 'zh-TW' ? `${count} 人次閱讀` : `${count} ${readers === 1 ? 'read' : 'reads'}`}</span>
    </>
  );
}
