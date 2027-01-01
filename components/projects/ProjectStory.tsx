import Link from 'next/link';
import { projectCopy } from '@/data/translations/project-pages';
import type { Lang } from '@/types';
import { WRAP } from './wrap';
import type { ProjectStory as Story, ResolvedMerge } from '@/types/project-status';

// 併入對象的名稱：有作品頁連站內，沒有就連它的網站，都沒有只寫名稱
export function MergeLink({ target, base }: { target: ResolvedMerge; base: string }) {
  const className = 'font-semibold text-yellow-400 underline decoration-yellow-400/40 underline-offset-4 hover:text-white';
  if (target.slug) return <Link href={`${base}/${target.slug}`} className={className}>{target.name}</Link>;
  // 併到本站其他頁面：跟著目前的語言走
  if (target.href?.startsWith('/')) return <Link href={`${base.replace(/\/projects$/, '')}${target.href}`} className={className}>{target.name}</Link>;
  if (target.href) return <a href={target.href} target="_blank" rel="noopener noreferrer" className={className}>{target.name} <span aria-hidden="true">↗</span></a>;
  return <span className="font-semibold text-white">{target.name}</span>;
}

// 典藏與已併入的作品：為什麼做、學到什麼、現在去哪裡看
export function ProjectStory({ story, lang }: { story: Story; lang: Lang }) {
  const copy = projectCopy[lang];
  const parts = [
    { label: copy.storyWhy, text: story.why },
    { label: copy.storyLearned, text: story.learned },
    { label: copy.storyNow, text: story.now },
  ].filter((part) => part.text);

  return (
    <section aria-labelledby="afterwards" className="bg-[#131316] py-16 md:py-28">
      <div className={WRAP}>
        <h2 id="afterwards" className="text-3xl font-semibold tracking-tight text-white md:text-5xl">{copy.storyTitle}</h2>
        <dl className="mt-8 border-b border-white/10 md:mt-12">
          {parts.map((part) => (
            <div key={part.label} className="border-t border-white/10 py-5 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-6 md:py-6">
              <dt className="text-sm font-semibold leading-[1.9] text-yellow-400 md:text-base">{part.label}</dt>
              <dd className="mt-1 max-w-[46rem] text-base leading-[1.9] text-zinc-200 md:mt-0 md:text-lg md:leading-[1.8]">{part.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
