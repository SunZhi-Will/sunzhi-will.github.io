'use client'

import { useEffect } from 'react';
import Link from 'next/link';
import { LogoIcon } from '@/components/LogoIcon';
import { Backdrop } from '@/components/home/Backdrop';
import { useSiteLang } from '@/lib/use-site-lang';

const COPY = {
  'zh-TW': { title: '這個頁面不存在', body: '網址可能打錯了，或內容已經搬走。從這裡繼續：', home: '回首頁', projects: '全部專案', blog: '部落格' },
  en: { title: "This page doesn't exist", body: 'The address may be mistyped, or the content has moved. Try one of these:', home: 'Home', projects: 'All projects', blog: 'Blog' },
};

export function NotFoundPage() {
  const [lang] = useSiteLang();
  const copy = COPY[lang];
  const prefix = lang === 'en' ? '/en' : '';

  useEffect(() => {
    document.documentElement.classList.add('site-dark');
    return () => document.documentElement.classList.remove('site-dark');
  }, []);

  return (
    <div className="site relative isolate flex min-h-screen flex-col justify-center px-5 md:px-10">
      <Backdrop />
      <main className="mx-auto w-full max-w-6xl">
        <LogoIcon className="h-12 w-12 text-white" />
        <h1 className="mt-8 text-4xl font-semibold leading-[1.1] tracking-tight text-white md:text-6xl">{copy.title}</h1>
        <p className="mt-5 text-base text-zinc-200 md:text-lg">{copy.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={prefix || '/'} className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-300 hover:bg-yellow-400">{copy.home}</Link>
          {[{ href: `${prefix}/projects`, label: copy.projects }, { href: '/blog', label: copy.blog }].map((item) => (
            <Link key={item.href} href={item.href} className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-white/40 hover:text-white">{item.label}</Link>
          ))}
        </div>
      </main>
    </div>
  );
}
