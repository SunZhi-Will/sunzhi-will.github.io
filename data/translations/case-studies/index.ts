import type { Lang } from '@/types';
import { fangjieCase } from './fangjie';

export type CaseStudy = {
  title: string;
  lead: string;
  sections: {
    heading: string;
    paragraphs: string[];
    image?: { src: string; alt: string; width: number; height: number };
  }[];
  // 數字一律附資料日期與來源
  figures: { title: string; items: { value: string; label: string }[]; note: string };
  sources: { title: string; items: { label: string; href: string }[] };
};

// 有寫案例的專案才會出現在這裡，key 是專案的 slug
const caseStudies: Record<string, Record<Lang, CaseStudy>> = {
  fangjie: fangjieCase,
};

export const getCaseStudy = (slug: string, lang: Lang): CaseStudy | undefined => caseStudies[slug]?.[lang];
