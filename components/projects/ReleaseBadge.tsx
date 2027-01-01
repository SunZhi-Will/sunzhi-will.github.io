import type { Lang } from '@/types';

export const RELEASE_LABELS = {
  live: { 'zh-TW': '正式上線', en: 'Live' },
  demo: { 'zh-TW': '開放試玩', en: 'Demo available' },
};

// 訪客現在就能使用的專案才會出現。沒有 release 的專案不顯示
export function ReleaseBadge({ release, lang, className = '' }: { release?: 'live' | 'demo'; lang: Lang; className?: string }) {
  if (!release) return null;
  return (
    <span className={`inline-flex w-fit items-center gap-1.5 rounded-full border border-white/15 bg-black/80 px-3 py-1 text-xs font-medium text-white ${className}`}>
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-emerald-400" />
      {RELEASE_LABELS[release][lang]}
    </span>
  );
}
