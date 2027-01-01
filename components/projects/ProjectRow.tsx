import Link from 'next/link';
import { projectCopy } from '@/data/translations/project-pages';
import type { Shot } from '@/lib/project-art';
import type { Lang } from '@/types';
import type { ProjectStatus } from '@/types/project-status';
import { StatusText } from './StatusText';

export type ProjectSummary = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  startYear?: number;
  release?: 'live' | 'demo';
  status?: ProjectStatus;
  mergedName?: string;
  // 停下來的作品「後來怎麼了」的第一句
  after?: string;
  cover?: Shot;
};

// 片單的一列：名稱、一句話、現況。整列都能點，手機另外放一張小圖
export function ProjectRow({ item, href, lang, active, onActive }: {
  item: ProjectSummary;
  href: string;
  lang: Lang;
  active: boolean;
  onActive: () => void;
}) {
  const copy = projectCopy[lang];
  return (
    <li className="border-t border-white/10">
      <Link href={href} onPointerEnter={onActive} onFocus={onActive} className="group flex gap-4 py-3.5 lg:py-4">
        <span aria-hidden="true" className="mt-1 flex h-[45px] w-[72px] shrink-0 items-center justify-center overflow-hidden lg:hidden">
          {item.cover?.thumb ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={item.cover.thumb} alt="" width={160} height={100} loading="lazy" decoding="async" className="h-full w-full object-cover" />
          ) : (
            <span className="text-3xl font-semibold text-yellow-400">{Array.from(item.name)[0]}</span>
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline justify-between gap-x-6">
            <span className={`text-xl font-semibold leading-snug tracking-tight transition-colors duration-200 group-hover:text-yellow-400 group-focus-visible:text-yellow-400 md:text-2xl ${active ? 'text-white lg:text-yellow-400' : 'text-white'}`}>
              {item.name}
            </span>
            <StatusText status={item.status} release={item.release} mergedName={item.mergedName} lang={lang} />
          </span>
          <span className="mt-0.5 block text-sm leading-relaxed text-zinc-200 md:text-base">{item.tagline}</span>
          {item.after && (
            <span className="mt-0.5 block text-sm leading-relaxed text-zinc-200">
              <span className="mr-2 font-medium text-yellow-400">{copy.after}</span>
              {item.after}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}
