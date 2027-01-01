'use client'

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import QRCode from 'qrcode';
import type { Lang } from '@/types';
import { FIELD, LABEL, PRIMARY, SECONDARY } from './ui';

const COPY = {
  'zh-TW': {
    text: '網址或文字', placeholder: '例如 https://example.com', colors: '配色', fg: '前景色', bg: '背景色', size: '圖片大小',
    logo: 'Logo（選填）', addLogo: '選擇圖片', removeLogo: '移除 Logo', logoSize: 'Logo 大小', download: '下載 PNG',
    empty: '輸入內容後，QR Code 會出現在這裡', tooLong: '內容太長，放不進一個 QR Code，請縮短一點。', badImage: '這個檔案讀不出圖片，請換一張。', alt: 'QR Code 預覽',
    presets: ['經典黑', '低調灰', '暗夜黑', '優雅銀', '石墨黑'],
  },
  en: {
    text: 'Link or text', placeholder: 'For example https://example.com', colors: 'Colors', fg: 'Foreground', bg: 'Background', size: 'Image size',
    logo: 'Logo (optional)', addLogo: 'Choose an image', removeLogo: 'Remove logo', logoSize: 'Logo size', download: 'Download PNG',
    empty: 'Your QR code will appear here', tooLong: 'That is too long for one QR code. Please shorten it.', badImage: 'That file could not be read as an image. Please try another.', alt: 'QR code preview',
    presets: ['Classic', 'Muted', 'Night', 'Silver', 'Graphite'],
  },
} satisfies Record<Lang, unknown>;

const PRESETS = [
  { fg: '#000000', bg: '#FFFFFF' },
  { fg: '#525252', bg: '#F5F5F5' },
  { fg: '#262626', bg: '#D4D4D4' },
  { fg: '#404040', bg: '#E5E5E5' },
  { fg: '#171717', bg: '#A3A3A3' },
];

export function QrCodeTool({ lang }: { lang: Lang }) {
  const copy = COPY[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const [fg, setFg] = useState(PRESETS[0].fg);
  const [bg, setBg] = useState(PRESETS[0].bg);
  const [size, setSize] = useState(1024);
  const [logo, setLogo] = useState<HTMLImageElement>();
  const [logoPercent, setLogoPercent] = useState(20);
  const [error, setError] = useState<'tooLong' | 'badImage'>();
  const [ready, setReady] = useState(false);

  // 每次都先畫在新的畫布上，完成後才換到畫面，連續打字時不會看到畫到一半的圖
  useEffect(() => {
    let stale = false;
    const canvas = canvasRef.current;
    if (!text.trim() || !canvas) {
      setReady(false);
      setError((prev) => (prev === 'tooLong' ? undefined : prev));
      return;
    }
    const draft = document.createElement('canvas');
    // 固定用最高容錯，中間放 Logo 也掃得到
    QRCode.toCanvas(draft, text, { width: size, margin: 4, errorCorrectionLevel: 'H', color: { dark: fg, light: bg } })
      .then(() => {
        if (stale) return;
        canvas.width = draft.width;
        canvas.height = draft.height;
        const ctx = canvas.getContext('2d')!;
        ctx.drawImage(draft, 0, 0);
        if (logo) {
          const box = (draft.width * logoPercent) / 100;
          const ratio = Math.min(box / logo.naturalWidth, box / logo.naturalHeight);
          const [w, h] = [logo.naturalWidth * ratio, logo.naturalHeight * ratio];
          const pad = draft.width * 0.012;
          const [x, y] = [(draft.width - w) / 2, (draft.height - h) / 2];
          ctx.fillStyle = bg;
          ctx.fillRect(x - pad, y - pad, w + pad * 2, h + pad * 2);
          ctx.drawImage(logo, x, y, w, h);
        }
        setError(undefined);
        setReady(true);
      })
      .catch(() => {
        if (stale) return;
        setReady(false);
        setError('tooLong');
      });
    return () => { stale = true; };
  }, [text, fg, bg, size, logo, logoPercent]);

  const pickLogo = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      // 沒有寫尺寸的 SVG 讀不到寬高，畫不上去
      if (!image.naturalWidth || !image.naturalHeight) return setError('badImage');
      setError(undefined);
      setLogo(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      setError('badImage');
    };
    image.src = url;
  };

  const download = () => {
    canvasRef.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `qrcode-${Date.now()}.png`;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }, 'image/png');
  };

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-20">
      <div className="space-y-8">
        <label className={LABEL}>
          {copy.text}
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={copy.placeholder} rows={4} className={`${FIELD} mt-2 resize-y py-3`} />
        </label>

        <fieldset>
          <legend className={LABEL}>{copy.colors}</legend>
          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            {PRESETS.map((preset, i) => {
              const active = preset.fg === fg && preset.bg === bg;
              return (
                <button
                  key={preset.fg}
                  type="button"
                  aria-pressed={active}
                  onClick={() => { setFg(preset.fg); setBg(preset.bg); }}
                  className={`flex min-h-11 items-center gap-2 border-b-2 text-sm font-medium transition-colors duration-200 ${active ? 'border-yellow-400 text-white' : 'border-transparent text-zinc-200 hover:text-yellow-400'}`}
                >
                  <span aria-hidden="true" className="h-4 w-4 rounded-full border border-white/40" style={{ background: `linear-gradient(90deg, ${preset.fg} 50%, ${preset.bg} 50%)` }} />
                  {copy.presets[i]}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex flex-wrap gap-6">
            {[{ label: copy.fg, value: fg, set: setFg }, { label: copy.bg, value: bg, set: setBg }].map((item) => (
              <label key={item.label} className="flex min-h-11 items-center gap-3 text-sm text-zinc-200">
                <input type="color" value={item.value} onChange={(e) => item.set(e.target.value)} className="h-9 w-12 cursor-pointer rounded border border-white/20 bg-transparent" />
                {item.label} <span className="font-geist-mono text-xs uppercase">{item.value}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className={LABEL}>
          {copy.size} <span className="font-geist-mono ml-2 text-xs">{size} px</span>
          <input type="range" min={256} max={2048} step={128} value={size} onChange={(e) => setSize(Number(e.target.value))} className="mt-2 h-8 w-full accent-yellow-400" />
        </label>

        <div>
          <p className={LABEL}>{copy.logo}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <button type="button" onClick={() => fileRef.current?.click()} className={SECONDARY}>{copy.addLogo}</button>
            {logo && <button type="button" onClick={() => setLogo(undefined)} className={SECONDARY}>{copy.removeLogo}</button>}
          </div>
          <input ref={fileRef} type="file" accept="image/*" onChange={pickLogo} className="hidden" aria-label={copy.logo} />
          {logo && (
            <label className={`${LABEL} mt-5`}>
              {copy.logoSize} <span className="font-geist-mono ml-2 text-xs">{logoPercent}%</span>
              <input type="range" min={10} max={25} value={logoPercent} onChange={(e) => setLogoPercent(Number(e.target.value))} className="mt-2 h-8 w-full accent-yellow-400" />
            </label>
          )}
        </div>
      </div>

      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className={`relative mx-auto aspect-square w-full max-w-[26rem] ${ready ? '' : 'border border-dashed border-white/20'}`}>
          <canvas ref={canvasRef} role="img" aria-label={copy.alt} className={`h-full w-full ${ready ? '' : 'invisible'}`} />
          {!ready && !error && <p className="absolute inset-0 flex items-center justify-center p-8 text-center text-zinc-200">{copy.empty}</p>}
        </div>
        <p role="alert" className="mx-auto mt-4 max-w-[26rem] text-sm text-yellow-400 empty:hidden">{error ? copy[error] : ''}</p>
        <div className="mx-auto mt-5 max-w-[26rem]">
          <button type="button" onClick={download} disabled={!ready} className={`${PRIMARY} w-full`}>{copy.download}</button>
        </div>
      </div>
    </div>
  );
}
