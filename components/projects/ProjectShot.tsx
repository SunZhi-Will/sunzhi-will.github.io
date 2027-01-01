'use client'

import { useState } from 'react';
import { VideoModal } from '@/components/YouTubePlayer';
import { projectCopy } from '@/data/translations/project-pages';
import type { Shot } from '@/lib/project-art';
import type { Lang } from '@/types';

// 一張截圖或一支影片，沒有外框。圖片最大只到原始寬度，小圖不會被放大到模糊
export function ProjectShot({ shot, lang, priority = false }: { shot: Shot; lang: Lang; priority?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const { type, src, alt, width, height } = shot;

  if (type === 'image') {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        className={`h-auto max-h-[44rem] w-auto max-w-full ${shot.blend ? 'mix-blend-lighten' : ''}`}
      />
    );
  }
  return (
    <>
      <button type="button" onClick={() => setPlaying(true)} aria-label={`${projectCopy[lang].play}: ${alt}`} className="group relative block aspect-video w-full">
        {type === 'youtube' ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`https://img.youtube.com/vi/${src}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <video src={src} muted playsInline preload="metadata" className="h-full w-full object-contain" />
        )}
        <span className="absolute inset-0 flex items-center justify-center bg-black/25">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-zinc-950 transition-colors duration-200 group-hover:bg-yellow-400">
            <svg className="ml-0.5 h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </span>
      </button>
      {playing && <VideoModal video={{ src, alt, type }} isOpen onClose={() => setPlaying(false)} />}
    </>
  );
}
