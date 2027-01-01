import Link from 'next/link';
import { CoverImage } from '@/components/home/CoverImage';
import { ReleaseBadge } from '@/components/projects/ReleaseBadge';
import { CoverPlaceholder } from '@/components/projects/CoverPlaceholder';
import { StatusBadge } from '@/components/projects/StatusBadge';
import type { Lang } from '@/types';
import type { ProjectStatus } from '@/types/project-status';

export type ProjectSummary = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  startYear?: number;
  release?: 'live' | 'demo';
  status?: ProjectStatus;
  cover?: string;
};

// 專案索引與「相關專案」共用的卡片，外觀與首頁作品格一致
export function ProjectCard({ item, href, lang }: { item: ProjectSummary; href: string; lang: Lang }) {
  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        {item.cover ? (
          <CoverImage
            src={item.cover}
            alt=""
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        ) : (
          <CoverPlaceholder name={item.name} />
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <StatusBadge status={item.status} lang={lang} />
          <ReleaseBadge release={item.release} lang={lang} />
        </div>
      </div>
      <div className="mt-3.5 flex items-baseline justify-between gap-3">
        <h3 className="truncate text-base font-medium text-zinc-100 transition-colors duration-200 group-hover:text-yellow-400">{item.name}</h3>
        {item.startYear && <span className="font-geist-mono text-xs text-zinc-200">{item.startYear}</span>}
      </div>
      <p className="mt-0.5 truncate text-sm text-zinc-200">{item.tagline}</p>
    </Link>
  );
}
