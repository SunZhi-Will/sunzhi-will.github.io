import type { Lang } from '@/types';
import type { ProjectStatus } from '@/types/project-status';

export const STATUS_LABELS: Record<ProjectStatus, Record<Lang, string>> = {
  active: { 'zh-TW': '進行中', en: 'In progress' },
  maintained: { 'zh-TW': '維護中', en: 'Maintained' },
  prototype: { 'zh-TW': '原型', en: 'Prototype' },
  merged: { 'zh-TW': '已併入', en: 'Merged' },
  archived: { 'zh-TW': '典藏', en: 'Archived' },
};

// 作品現況。外觀刻意和 ReleaseBadge 的綠燈不同：那個說「現在能不能用」，這個說「還有沒有在做」
export function StatusBadge({ status, lang }: { status?: ProjectStatus; lang: Lang }) {
  if (!status) return null;
  return (
    <span className="inline-flex w-fit items-center rounded-full border border-white/15 bg-black/80 px-3 py-1 text-xs font-medium text-white">
      {STATUS_LABELS[status][lang]}
    </span>
  );
}
