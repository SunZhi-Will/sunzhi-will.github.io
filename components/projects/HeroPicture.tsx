import type { HeroArt } from '@/lib/project-art';

// 大圖與壓暗層。文字一律放在左下，所以下緣與左側壓得最暗，確保字看得清楚
export function HeroPicture({ art, priority = false }: { art: HeroArt; priority?: boolean }) {
  const loading = priority ? 'eager' : 'lazy';
  if (art.layout === 'side') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={art.src} alt="" width={720} height={720} loading={loading} className="absolute right-0 top-0 h-3/4 w-full object-contain object-right-top mix-blend-lighten md:right-[6%] md:h-full md:w-auto" />
    );
  }
  return (
    <>
      <picture>
        {art.tall && <source media="(max-width: 640px)" srcSet={art.tall} />}
        <img src={art.src} alt="" loading={loading} fetchPriority={priority ? 'high' : 'auto'} style={{ objectPosition: art.position, filter: art.brightness ? `brightness(${art.brightness})` : undefined }} className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,#0a0a0a_0%,rgba(10,10,10,0.82)_28%,rgba(10,10,10,0.25)_62%,rgba(10,10,10,0.35)_100%)] md:bg-[linear-gradient(to_top,#0a0a0a_0%,rgba(10,10,10,0.45)_35%,transparent_65%),linear-gradient(to_right,rgba(10,10,10,0.82)_0%,rgba(10,10,10,0.45)_40%,transparent_70%)]" />
    </>
  );
}
