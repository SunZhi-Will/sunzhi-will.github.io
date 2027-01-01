'use client'

import type { ComponentType } from 'react';
import dynamic from 'next/dynamic';
import type { ToolSlug } from '@/data/tools/catalog';
import type { Lang } from '@/types';

// 分開載入：打開一個工具時，不會連其他工具和提示詞資料一起下載
const VIEWS: Record<ToolSlug, ComponentType<{ lang: Lang }>> = {
  'qr-code': dynamic(() => import('./QrCodeTool').then((mod) => mod.QrCodeTool)),
  'flash-reader': dynamic(() => import('./FlashReader').then((mod) => mod.FlashReader)),
  'unit-converter': dynamic(() => import('./UnitConverter').then((mod) => mod.UnitConverter)),
  'prompt-composer': dynamic(() => import('./PromptComposer').then((mod) => mod.PromptComposer)),
  prompts: dynamic(() => import('./PromptLibrary').then((mod) => mod.PromptLibrary)),
};

export function ToolView({ slug, lang }: { slug: ToolSlug; lang: Lang }) {
  const View = VIEWS[slug];
  return <View lang={lang} />;
}
