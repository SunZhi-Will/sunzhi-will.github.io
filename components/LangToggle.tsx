'use client'

import Link from 'next/link';
import { rememberLang } from '@/lib/use-site-lang';
import type { Lang } from '@/types';

interface LangToggleProps {
  lang: Lang;
  // 另一個語言版本的網址
  href: string;
  className: string;
}

// 有中英兩個網址的頁面用這個切換語言，順便記住選擇，其他頁面會跟著變
export function LangToggle({ lang, href, className }: LangToggleProps) {
  const next: Lang = lang === 'zh-TW' ? 'en' : 'zh-TW';
  return (
    <Link href={href} hrefLang={next} onClick={() => rememberLang(next)} className={className} aria-label={next === 'en' ? 'Switch to English' : '切換為中文'}>
      {next === 'en' ? 'EN' : '中'}
    </Link>
  );
}
