'use client'

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { MotionConfig } from 'framer-motion';
import { About } from '@/components/home/About';
import { Activities } from '@/components/home/Activities';
import { Backdrop } from '@/components/home/Backdrop';
import { Contact } from '@/components/home/Contact';
import { FloatingDock } from '@/components/home/FloatingDock';
import { Hero } from '@/components/home/Hero';
import { SiteNav } from '@/components/home/SiteNav';
import { TabBar } from '@/components/TabBar';
import { Skills } from '@/components/home/Skills';
import { Work } from '@/components/home/Work';
import { Writing } from '@/components/home/Writing';
import type { HomePost } from '@/lib/home';
import { rememberLang, useSiteLang } from '@/lib/use-site-lang';
import type { Lang } from '@/types';

interface HomePageProps {
  posts: Record<Lang, HomePost[]>;
  // /en 固定英文；根網址不傳，依訪客偏好決定
  routeLang?: Lang;
}

export function HomePage({ posts, routeLang }: HomePageProps) {
  const router = useRouter();
  const [lang, setLangState] = useSiteLang(routeLang);

  // 切到英文時換到 /en，網址才能分享；在 /en 切回中文則回到根網址
  const setLang = (next: Lang) => {
    if (next === 'en' || routeLang) {
      rememberLang(next);
      router.push(next === 'en' ? '/en' : '/');
    } else {
      setLangState(next);
    }
  };

  useEffect(() => {
    document.title = lang === 'zh-TW'
      ? '謝上智 - 軟體工程師 | AI 開發者'
      : 'Sun Zhi - Software Engineer | AI Developer';
  }, [lang]);

  // 讓瀏覽器的捲軸、過度捲動露出的底色都跟著深色版面
  useEffect(() => {
    document.documentElement.classList.add('site-dark');
    return () => document.documentElement.classList.remove('site-dark');
  }, []);

  return (
    // reducedMotion="user"：訪客開啟「減少動態效果」時，位移與縮放動畫自動停用，只保留淡入
    <MotionConfig reducedMotion="user">
      <div className="site relative isolate min-h-screen [overflow-x:clip]">
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-zinc-950"
        >
          {lang === 'zh-TW' ? '跳到主要內容' : 'Skip to content'}
        </a>
        <Backdrop />
        <SiteNav lang={lang} setLang={setLang} />
        <TabBar current="home" lang={lang} />
        {/* 手機版沒有頂部導覽列，語言切換放在右上角，跟著頁面捲走 */}
        <button
          type="button"
          onClick={() => setLang(lang === 'zh-TW' ? 'en' : 'zh-TW')}
          className="font-geist-mono absolute right-4 top-4 z-30 flex h-10 items-center rounded-full border border-white/15 bg-[#141416]/80 px-4 text-xs text-zinc-200 backdrop-blur-xl md:hidden"
          aria-label={lang === 'zh-TW' ? 'Switch to English' : '切換為中文'}
        >
          {lang === 'zh-TW' ? 'EN' : '中'}
        </button>
        <main>
          <Hero lang={lang} />
          <About lang={lang} />
          <Work lang={lang} />
          <Skills lang={lang} />
          <Activities lang={lang} />
          <Writing lang={lang} posts={posts[lang]} />
        </main>
        <Contact lang={lang} />
        <FloatingDock lang={lang} />
      </div>
    </MotionConfig>
  );
}
