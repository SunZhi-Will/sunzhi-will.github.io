'use client'

import { useEffect, type ReactNode } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { Backdrop } from '@/components/home/Backdrop';
import { LangToggle } from '@/components/LangToggle';
import { PageNav } from '@/components/PageNav';
import { TabBar } from '@/components/TabBar';
import { toolsCopy } from '@/data/tools/catalog';
import { projectCopy } from '@/data/translations/project-pages';
import type { Lang } from '@/types';

interface ProjectShellProps {
  lang: Lang;
  // 不含語言前綴的路徑，例如 /projects/fangjie
  path: string;
  children: ReactNode;
}

// 專案索引與專案頁共用的外框：導覽、語言切換、頁尾。語言由網址決定，不看瀏覽器設定
export function ProjectShell({ lang, path, children }: ProjectShellProps) {
  const copy = projectCopy[lang];
  const prefix = lang === 'en' ? '/en' : '';
  const otherHref = lang === 'en' ? path : `/en${path}`;

  useEffect(() => {
    document.documentElement.classList.add('site-dark');
    document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant-TW' : 'en';
    return () => document.documentElement.classList.remove('site-dark');
  }, [lang]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site relative isolate min-h-screen [overflow-x:clip]">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950"
        >
          {copy.skip}
        </a>
        <Backdrop />
        <PageNav
          current="projects"
          lang={lang}
          tools={
            <LangToggle
              lang={lang}
              href={otherHref}
              className="font-geist-mono rounded-2xl px-3 py-2 text-xs text-zinc-200 transition-colors duration-200 hover:text-yellow-400"
            />
          }
        />
        <TabBar current="projects" lang={lang} />
        <LangToggle
          lang={lang}
          href={otherHref}
          className="font-geist-mono absolute right-4 top-4 z-30 flex h-10 items-center rounded-full border border-white/15 bg-[#141416]/80 px-4 text-xs text-zinc-200 backdrop-blur-xl md:hidden"
        />

        <main id="main">{children}</main>

        <footer className="border-t border-white/10 px-5 pb-28 pt-14 md:px-10 md:pb-10">
          <div className="mx-auto max-w-6xl">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <p className="max-w-xl text-2xl font-semibold tracking-tight text-white md:text-4xl">{copy.ctaTitle}</p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:sun055676@gmail.com"
                  className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-300 hover:bg-white"
                >
                  {copy.ctaMail} <span aria-hidden="true">→</span>
                </a>
                <Link
                  href="/pricing"
                  className="rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors duration-300 hover:border-white/40 hover:text-white"
                >
                  {copy.pricing}
                </Link>
              </div>
            </div>
            <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-sm text-zinc-200">
              <p>© {new Date().getFullYear()} {copy.owner}</p>
              <nav aria-label={copy.footerNav} className="flex flex-wrap gap-x-6 gap-y-2">
                <Link href={prefix || '/'} className="link-draw hover:text-white">{copy.home}</Link>
                <Link href={`${prefix}/projects`} className="link-draw hover:text-white">{copy.allProjects}</Link>
                <Link href={`${prefix}/tools`} className="link-draw hover:text-white">{toolsCopy[lang].title}</Link>
                <Link href="/blog" className="link-draw hover:text-white">{copy.blog}</Link>
              </nav>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
