'use client'

import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import QRCode from 'qrcode';
import type { Lang } from '@/types';
import { Band, BandTitle, FIELD, LABEL, PRIMARY, RANGE, SECONDARY, type ToolProps } from './ui';

const COPY = {
  'zh-TW': {
    title: ['網址貼上，', 'QR Code 就好了'], more: '放 Logo、自己調色', less: '收起設定',
    text: '網址或文字', placeholder: '例如 https://example.com', colors: '配色', fg: '前景色', bg: '背景色', size: '圖片大小',
    logo: 'Logo（選填）', addLogo: '選擇圖片', removeLogo: '移除 Logo', logoSize: 'Logo 大小', download: '下載 PNG',
    empty: '輸入內容後，QR Code 會出現在這裡', tooLong: '內容太長，放不進一個 QR Code，請縮短一點。', badImage: '這個檔案讀不出圖片，請換一張。', alt: 'QR Code 預覽',
    presets: ['黃底黑碼', '白底黑碼', '粉底酒紅碼', '淺藍底深藍碼', '淺綠底深綠碼'],
  },
  en: {
    title: ['Paste a link,', 'get a QR code'], more: 'Add a logo or custom colors', less: 'Hide options',
    text: 'Link or text', placeholder: 'For example https://example.com', colors: 'Colors', fg: 'Foreground', bg: 'Background', size: 'Image size',
    logo: 'Logo (optional)', addLogo: 'Choose an image', removeLogo: 'Remove logo', logoSize: 'Logo size', download: 'Download PNG',
    empty: 'Your QR code will appear here', tooLong: 'That is too long for one QR code. Please shorten it.', badImage: 'That file could not be read as an image. Please try another.', alt: 'QR code preview',
    presets: ['Black on yellow', 'Black on white', 'Wine on pink', 'Navy on pale blue', 'Forest on pale green'],
  },
} satisfies Record<Lang, unknown>;

const PRESETS = [
  { fg: '#111111', bg: '#FACC15' },
  { fg: '#000000', bg: '#FFFFFF' },
  { fg: '#7A1238', bg: '#FFC9D6' },
  { fg: '#14245C', bg: '#C9D9FF' },
  { fg: '#0F4C3A', bg: '#D3F5C9' },
];
const SAMPLE = 'https://sunzhi-will.github.io';

// 底色可以自由挑，字色跟著換成黑或白，才不會看不見
function inkOn(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#111111' : '#FFFFFF';
}

export function QrCodeTool({ lang, solo, top }: ToolProps) {
  const copy = COPY[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState(SAMPLE);
  const [open, setOpen] = useState(false);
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
    <Band slug="qr-code" bg={bg} ink={inkOn(bg)} solo={solo} top={top}>
      <div className={`grid gap-12 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-20 ${top ? 'mt-10 md:mt-14' : ''}`}>
        <div className="min-w-0">
          <BandTitle slug="qr-code" solo={solo} className="text-[2.6rem] font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-[5rem]">{copy.title[0]}<br />{copy.title[1]}</BandTitle>
          <label className="mt-9 block md:mt-12">
            <span className="sr-only">{copy.text}</span>
            <textarea
              value={text}
              rows={1}
              onChange={(e) => setText(e.target.value)}
              // 第一次點進來先選取範例網址，直接打字就會換掉
              onFocus={(e) => { if (text === SAMPLE) e.target.select(); }}
              placeholder={copy.placeholder}
              className={`${FIELD} max-h-56 resize-none pb-3 text-xl leading-snug [field-sizing:content] [overflow-wrap:anywhere] md:text-3xl`}
            />
          </label>

          <div role="group" aria-label={copy.colors} className="mt-6 flex flex-wrap gap-2">
            {PRESETS.map((preset, i) => (
              <button
                key={preset.bg}
                type="button"
                title={copy.presets[i]}
                aria-label={copy.presets[i]}
                aria-pressed={preset.fg === fg && preset.bg === bg}
                onClick={() => { setFg(preset.fg); setBg(preset.bg); }}
                className={`grid h-11 w-11 place-items-center rounded-full border-[3px] ${preset.fg === fg && preset.bg === bg ? 'border-current' : 'border-transparent'}`}
              >
                <span aria-hidden="true" className="h-8 w-8 rounded-full border border-current" style={{ background: `linear-gradient(135deg, ${preset.bg} 50%, ${preset.fg} 50%)` }} />
              </button>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <button type="button" onClick={download} disabled={!ready} className={PRIMARY}>{copy.download}</button>
            <button type="button" aria-expanded={open} aria-controls="qr-options" onClick={() => setOpen(!open)} className={SECONDARY}>{open ? copy.less : copy.more}</button>
          </div>

          <div id="qr-options" hidden={!open} className="mt-8 max-w-xl space-y-6">
            <div className="flex flex-wrap gap-x-8 gap-y-2">
              {[{ label: copy.fg, value: fg, set: setFg }, { label: copy.bg, value: bg, set: setBg }].map((item) => (
                <label key={item.label} className="flex min-h-11 items-center gap-3 font-semibold">
                  <input type="color" value={item.value} onChange={(e) => item.set(e.target.value)} className="h-10 w-12 cursor-pointer border-0 bg-transparent p-0" />
                  {item.label}
                </label>
              ))}
            </div>
            <label className={LABEL}>
              <span className="flex justify-between">{copy.size} <span>{size} px</span></span>
              <input type="range" min={256} max={2048} step={128} value={size} onChange={(e) => setSize(Number(e.target.value))} className={RANGE} />
            </label>
            <div className="flex flex-wrap items-center gap-x-7">
              <button type="button" onClick={() => fileRef.current?.click()} className={SECONDARY}>{copy.addLogo}</button>
              {logo && <button type="button" onClick={() => setLogo(undefined)} className={SECONDARY}>{copy.removeLogo}</button>}
              <input ref={fileRef} type="file" accept="image/*" onChange={pickLogo} className="hidden" aria-label={copy.logo} />
            </div>
            {logo && (
              <label className={LABEL}>
                <span className="flex justify-between">{copy.logoSize} <span>{logoPercent}%</span></span>
                <input type="range" min={10} max={25} value={logoPercent} onChange={(e) => setLogoPercent(Number(e.target.value))} className={RANGE} />
              </label>
            )}
          </div>
        </div>

        <div>
          {/* 圖的底色和色帶一樣，看到的就是下載到的 */}
          <div className={`relative mx-auto aspect-square w-full max-w-[20rem] sm:max-w-[27rem] lg:mr-0 ${ready ? '' : 'border-[3px] border-dashed border-current'}`}>
            <canvas ref={canvasRef} role="img" aria-label={copy.alt} className={`h-full w-full ${ready ? '' : 'invisible'}`} />
            {!ready && <p role="alert" className="absolute inset-0 flex items-center justify-center p-8 text-center text-lg font-semibold">{error === 'tooLong' ? copy.tooLong : copy.empty}</p>}
          </div>
          <p role="alert" className="mx-auto mt-4 max-w-[27rem] font-semibold empty:hidden lg:mr-0">{error === 'badImage' ? copy.badImage : ''}</p>
        </div>
      </div>
    </Band>
  );
}
