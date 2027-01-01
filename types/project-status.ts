import type { Lang } from '@/types';

// 作品現況。順序就是列表頁篩選鈕的順序
export const PROJECT_STATUSES = ['active', 'maintained', 'prototype', 'merged', 'archived'] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

export type MergeTarget = { slug: string } | { name: Record<Lang, string>; href?: string };
export type ResolvedMerge = { name: string; slug?: string; href?: string };

// 典藏與已併入的作品「後來怎麼了」。只寫專案文件或提交紀錄查得到的事，查不到就省略那一段
export type ProjectStory = { why?: string; learned?: string; now: string };
