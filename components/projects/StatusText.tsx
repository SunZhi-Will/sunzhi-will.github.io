import { RELEASE_LABELS } from '@/components/projects/ReleaseBadge';
import type { Lang } from '@/types';
import type { ProjectStatus } from '@/types/project-status';

export const STATUS_LABELS: Record<ProjectStatus, Record<Lang, string>> = {
  active: { 'zh-TW': '進行中', en: 'In progress' },
  maintained: { 'zh-TW': '維護中', en: 'Maintained' },
  prototype: { 'zh-TW': '原型', en: 'Prototype' },
  merged: { 'zh-TW': '已併入', en: 'Merged' },
  archived: { 'zh-TW': '典藏', en: 'Archived' },
};

// 一行字說完兩件事：還有沒有在做（已併入的直接寫併到哪裡）、現在能不能用（綠色）
export function StatusText({ status, release, mergedName, lang, className = '' }: {
  status?: ProjectStatus;
  release?: 'live' | 'demo';
  mergedName?: string;
  lang: Lang;
  className?: string;
}) {
  if (!status && !release) return null;
  return (
    <span className={`inline-flex flex-wrap gap-x-3 text-sm font-medium ${className}`}>
      {status && (
        <span className="text-white">
          {mergedName ? (lang === 'en' ? `Merged into ${mergedName}` : `已併入 ${mergedName}`) : STATUS_LABELS[status][lang]}
        </span>
      )}
      {release && <span className="text-emerald-300">{RELEASE_LABELS[release][lang]}</span>}
    </span>
  );
}
