'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Lang } from '@/types';
import { splitText } from './split-text';
import { Band, BandTitle, FIELD, LABEL, PRIMARY, RANGE, SECONDARY, type ToolProps } from './ui';

const COPY = {
  'zh-TW': {
    title: '閃字閱讀', more: '貼上自己的文章', less: '收起文章', sample: '專心看這一個字就好，眼睛不用移動。按下開始，文字會一個一個出現在同一個地方，讀起來比你想的還快。',
    text: '要讀的文字', placeholder: '把文章貼在這裡', play: '開始', pause: '暫停', reset: '從頭開始', full: '全螢幕', exit: '離開全螢幕', stage: '閱讀區',
    speed: '速度', perMinute: (n: number) => `每分鐘 ${n} 個`, skip: '略過特殊符號', light: '淺色背景', progress: '進度', empty: '貼上文字，按開始', time: '已讀',
    keys: '全螢幕時：空白鍵開始或暫停，左右鍵前後移動，Esc 離開。手機點畫面就能暫停。',
  },
  en: {
    title: 'Flash Reader', more: 'Paste your own text', less: 'Hide text', sample: 'Focus on one word at a time. Your eyes can stay still while the text comes to you. Press start and see how fast you can read.',
    text: 'Text to read', placeholder: 'Paste your text here', play: 'Start', pause: 'Pause', reset: 'Restart', full: 'Full screen', exit: 'Exit full screen', stage: 'Reading area',
    speed: 'Speed', perMinute: (n: number) => `${n} per minute`, skip: 'Skip special symbols', light: 'Light background', progress: 'Progress', empty: 'Paste some text and press Start', time: 'Read for',
    keys: 'In full screen: Space starts or pauses, left and right arrows step, Esc exits. On a phone, tap the screen to pause.',
  },
} satisfies Record<Lang, unknown>;

const clock = (seconds: number) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

export function FlashReader({ lang, solo, top }: ToolProps) {
  const copy = COPY[lang];
  const overlayRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const [text, setText] = useState<string>(copy.sample);
  const [open, setOpen] = useState(!!solo);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [perMinute, setPerMinute] = useState(240);
  const [skipSymbols, setSkipSymbols] = useState(false);
  const [light, setLight] = useState(false);
  const [full, setFull] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const words = useMemo(() => splitText(text, skipSymbols), [text, skipSymbols]);
  const last = Math.max(words.length - 1, 0);
  const at = Math.min(index, last);
  const word = words[at];

  // 每個字停留固定時間，讀到最後一個就停
  useEffect(() => {
    if (!playing) return;
    if (at >= last) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setIndex(at + 1), 60000 / perMinute);
    return () => window.clearTimeout(timer);
  }, [playing, at, last, perMinute]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const restart = useCallback(() => {
    setPlaying(false);
    setIndex(0);
    setElapsed(0);
  }, []);

  const toggle = useCallback(() => {
    if (words.length === 0) return;
    // 讀完再按開始，就從頭來
    if (!playing && at >= last) {
      setIndex(0);
      setElapsed(0);
    }
    setPlaying(!playing);
  }, [words.length, playing, at, last]);

  const close = useCallback(() => {
    setFull(false);
    setPlaying(false);
    openerRef.current?.focus();
  }, []);

  // 全螢幕時鎖住背後的頁面並接手鍵盤
  useEffect(() => {
    if (!full) return;
    const overflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => { document.documentElement.style.overflow = overflow; };
  }, [full]);

  useEffect(() => {
    if (full) overlayRef.current?.focus();
  }, [full]);

  useEffect(() => {
    if (!full) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') setIndex(Math.max(0, at - 1));
      else if (e.key === 'ArrowRight') setIndex(Math.min(last, at + 1));
      // 焦點在按鈕上時，空白鍵照常按那顆按鈕
      else if (e.key === ' ' && !(e.target instanceof HTMLButtonElement)) toggle();
      else if (e.key === 'Tab') {
        const items = overlayRef.current?.querySelectorAll<HTMLElement>('button');
        if (!items?.length) return;
        const [first, end] = [items[0], items[items.length - 1]];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === overlayRef.current)) end.focus();
        else if (!e.shiftKey && document.activeElement === end) first.focus();
        else return;
      } else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [full, at, last, toggle, close]);

  // 字越長字級越小，長單字在手機上也放得下
  const fontSize = (max: number) => ({ fontSize: `min(${max}rem, ${Math.max(5, 110 / Math.max(word?.length ?? 1, 2))}vw)` });
  const percent = words.length > 1 ? Math.round((at / last) * 100) : 0;
  const tone = light ? 'bg-[#fafaf9] text-zinc-950' : 'bg-[#0a0a0a] text-white';
  const barButton = `min-h-11 rounded-full border px-5 text-sm font-medium ${light ? 'border-zinc-950/30 text-zinc-950 hover:border-zinc-950' : 'border-white/25 text-white hover:border-yellow-400'}`;

  return (
    <Band slug="flash-reader" bg={light ? '#FAFAF9' : undefined} ink={light ? '#111111' : undefined} solo={solo} top={top}>
      <div className={`flex flex-wrap items-center justify-between gap-x-10 gap-y-3 ${top ? 'mt-10' : ''}`}>
        <BandTitle slug="flash-reader" solo={solo} className="text-2xl font-semibold tracking-tight md:text-3xl">{copy.title}</BandTitle>
        <label className="flex w-full items-center gap-4 text-base font-semibold sm:w-auto">
          <span className="sr-only">{copy.speed}</span>
          <span className="flex-none tabular-nums">{copy.perMinute(perMinute)}</span>
          <input type="range" min={60} max={900} step={20} value={perMinute} onChange={(e) => setPerMinute(Number(e.target.value))} className={`${RANGE} min-w-0 sm:w-48`} />
        </label>
      </div>

      <div role="group" aria-label={copy.stage} className="flex h-64 items-center justify-center overflow-hidden text-center md:h-[24rem]">
        {word ? <span className="whitespace-nowrap font-semibold leading-none tracking-tight" style={fontSize(15)}>{word}</span> : <span className="text-xl font-semibold">{copy.empty}</span>}
      </div>

      <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
        <button type="button" onClick={toggle} disabled={words.length === 0} className={`${PRIMARY} min-w-32`}>{playing ? copy.pause : copy.play}</button>
        <input type="range" aria-label={copy.progress} min={0} max={last} value={at} disabled={words.length < 2} onChange={(e) => setIndex(Number(e.target.value))} className={`${RANGE} min-w-0 flex-1 basis-40`} />
        <span data-pos className="flex-none text-base font-semibold tabular-nums">{words.length ? at + 1 : 0} / {words.length}</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-7">
        <button type="button" aria-expanded={open} aria-controls="reader-options" onClick={() => setOpen(!open)} className={SECONDARY}>{open ? copy.less : copy.more}</button>
        <button type="button" onClick={restart} disabled={words.length === 0} className={SECONDARY}>{copy.reset}</button>
        <button ref={openerRef} type="button" onClick={() => setFull(true)} disabled={words.length === 0} className={SECONDARY}>{copy.full}</button>
        <span className="text-base tabular-nums">{copy.time} {clock(elapsed)}</span>
      </div>

      <div id="reader-options" hidden={!open} className="mt-8">
        <label className={LABEL}>
          {copy.text}
          <textarea
            value={text}
            onChange={(e) => { setText(e.target.value); restart(); }}
            onFocus={(e) => { if (text === copy.sample) e.target.select(); }}
            placeholder={copy.placeholder}
            rows={5}
            className={`${FIELD} mt-2 resize-y py-2 text-lg font-normal leading-relaxed md:text-xl`}
          />
        </label>
        <div className="mt-4 flex flex-wrap gap-x-10">
          {[{ label: copy.skip, value: skipSymbols, set: setSkipSymbols }, { label: copy.light, value: light, set: setLight }].map((item) => (
            <label key={item.label} className="flex min-h-11 cursor-pointer items-center gap-3 text-base font-semibold">
              <input type="checkbox" checked={item.value} onChange={(e) => item.set(e.target.checked)} className="h-5 w-5 accent-[var(--ink)]" />
              {item.label}
            </label>
          ))}
        </div>
        <p className="mt-3 max-w-3xl leading-relaxed">{copy.keys}</p>
      </div>

      {full && (
        <div ref={overlayRef} role="dialog" aria-modal="true" aria-label={copy.stage} tabIndex={-1} className={`fixed inset-0 z-[90] flex flex-col !rounded-none !outline-none ${tone}`}>
          {/* 整個畫面都能點，鍵盤使用者用空白鍵或下面的按鈕 */}
          <div onClick={toggle} className="flex min-h-0 flex-1 cursor-pointer items-center justify-center overflow-hidden px-4">
            <span className="whitespace-nowrap font-semibold leading-none" style={fontSize(14)}>{word}</span>
          </div>
          <div className={`flex flex-wrap items-center justify-center gap-3 px-4 pb-8 transition-opacity duration-300 focus-within:opacity-100 hover:opacity-100 ${playing ? 'opacity-30' : ''}`}>
            <button type="button" onClick={toggle} className={barButton}>{playing ? copy.pause : copy.play}</button>
            <button type="button" onClick={restart} className={barButton}>{copy.reset}</button>
            <button type="button" onClick={close} className={barButton}>{copy.exit}</button>
            <span className="font-geist-mono w-12 text-center text-xs">{percent}%</span>
          </div>
        </div>
      )}
    </Band>
  );
}
