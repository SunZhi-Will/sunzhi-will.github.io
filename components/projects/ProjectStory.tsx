import Link from 'next/link';
import { projectCopy } from '@/data/translations/project-pages';
import type { Lang } from '@/types';
import type { ProjectStory as Story, ResolvedMerge } from '@/types/project-status';

// 併入對象的名稱：有作品頁連站內，沒有就連它的網站，都沒有只寫名稱
export function MergeLink({ target, base }: { target: ResolvedMerge; base: string }) {
  const className = 'font-semibold text-yellow-400 underline decoration-yellow-400/40 underline-offset-4 hover:text-white';
  if (target.slug) return <Link href={`${base}/${target.slug}`} className={className}>{target.name}</Link>;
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
    <section aria-labelledby="afterwards" className="mt-16 rounded-[20px] border border-white/10 p-6 md:mt-24 md:rounded-[28px] md:p-10">
      <h2 id="afterwards" className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{copy.storyTitle}</h2>
      <dl className="mt-6 max-w-[46rem] md:mt-8">
        {parts.map((part) => (
          <div key={part.label} className="border-t border-white/10 py-5 last:pb-0 md:grid md:grid-cols-[9rem_minmax(0,1fr)] md:gap-6">
            <dt className="text-sm font-semibold leading-[1.9] text-yellow-400">{part.label}</dt>
            <dd className="mt-1 text-base leading-[1.9] text-zinc-200 md:mt-0">{part.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
