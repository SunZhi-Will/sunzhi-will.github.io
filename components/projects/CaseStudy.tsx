import type { CaseStudy as CaseStudyData } from '@/data/translations/case-studies';

// 專案案例：過程、數字與來源。沒有案例的專案不會顯示這一段
export function CaseStudy({ study }: { study: CaseStudyData }) {
  return (
    <section aria-labelledby="case-study" className="mt-20 border-t border-white/10 pt-12 md:mt-32 md:pt-16">
      <h2 id="case-study" className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{study.title}</h2>
      <p className="mt-5 max-w-[42rem] text-lg leading-[1.8] text-zinc-200 md:text-xl">{study.lead}</p>

      <div className="mt-12 rounded-[20px] border border-white/10 p-6 md:mt-16 md:rounded-[28px] md:p-10">
        <h3 className="text-base font-semibold text-white">{study.figures.title}</h3>
        <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
          {study.figures.items.map((item) => (
            <div key={item.label} className="flex flex-col-reverse justify-end gap-2">
              <dt className="text-sm leading-relaxed text-zinc-200">{item.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-8 text-sm leading-relaxed text-zinc-200">{study.figures.note}</p>
      </div>

      {study.sections.map((section) => (
        <div key={section.heading} className="mt-14 md:mt-20">
          <h3 className="max-w-[42rem] text-2xl font-semibold leading-snug tracking-tight text-white [text-wrap:balance]">{section.heading}</h3>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 max-w-[42rem] text-base leading-[1.9] text-zinc-200 md:text-[17px]">{paragraph}</p>
          ))}
          {section.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              {...section.image}
              alt={section.image.alt}
              loading="lazy"
              className="mt-8 h-auto w-full rounded-[20px] border border-white/10 md:rounded-[28px]"
            />
          )}
        </div>
      ))}

      <div className="mt-14 md:mt-20">
        <h3 className="text-base font-semibold text-white">{study.sources.title}</h3>
        <ul className="mt-4 max-w-[42rem]">
          {study.sources.items.map((source) => (
            <li key={source.href} className="border-t border-white/10 last:border-b">
              <a href={source.href} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 py-3 text-sm text-zinc-200 hover:text-yellow-400">
                {source.label} <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
