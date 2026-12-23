'use client'

import Image from 'next/image';
import Link from 'next/link';
import { ReaderCount } from '@/components/blog/ReaderCount';
import { NewsletterSubscribe } from '@/components/blog/NewsletterSubscribe';
import { Reveal } from '@/components/motion/Reveal';
import { homeCopy } from '@/data/translations/home';
import { formatDate } from '@/lib/blog-utils';
import type { HomePost } from '@/lib/home';
import type { Lang } from '@/types';
import { SectionHeading } from './SectionHeading';

// 首頁的最新文章：讓訪客不用先進部落格就看得到近期內容
export function Writing({ lang, posts }: { lang: Lang; posts: HomePost[] }) {
  const copy = homeCopy[lang].writing;
  if (posts.length === 0) return null;

  return (
    <section id="writing" className="px-5 py-20 md:px-10 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="05"
          title={copy.title}
          aside={
            <Link href="/blog" className="link-draw text-sm font-medium text-zinc-200 hover:text-yellow-400">
              {copy.all} <span aria-hidden="true">→</span>
            </Link>
          }
        />
        <ul>
          {posts.map((post, i) => (
            <li key={post.slug} className="border-b border-white/10 first:-mt-12 md:first:-mt-20">
              <Reveal delay={i * 0.06}>
                <Link href={`/blog/${post.slug}`} className="group grid gap-5 py-8 md:grid-cols-[17rem_minmax(0,1fr)] md:items-center md:gap-10">
                  {post.cover && (
                    <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                      <Image
                        src={post.cover}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 272px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="flex flex-wrap items-center gap-x-2 font-geist-mono text-xs text-zinc-200">
                      <span>
                        {formatDate(post.date, lang === 'zh-TW' ? 'zh-TW' : 'en-US')}
                        {post.minutes ? ` · ${copy.minutes(post.minutes)}` : ''}
                      </span>
                      <ReaderCount slug={post.slug} lang={lang} prefix={<span aria-hidden="true">·</span>} />
                    </p>
                    <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-white transition-colors duration-200 [text-wrap:balance] group-hover:text-yellow-400 md:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-2 max-w-2xl text-[15px] leading-relaxed text-zinc-200">{post.description}</p>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-12 md:mt-16">
          <NewsletterSubscribe lang={lang} />
        </Reveal>
      </div>
    </section>
  );
}
