'use client'

import { useRef, useState } from 'react';
import localFont from 'next/font/local';
import Image from 'next/image';
import Link from 'next/link';
import QRCode from 'qrcode';
import { useSiteLang } from '@/lib/use-site-lang';
import { LATEST } from './latest';
import { SOCIAL } from './social';
import css from './links.module.css';

const PAGE_URL = 'https://sunzhi-will.github.io/links';

type Text = { zh: string; en: string };

// 主要入口只放四個。單一產品不放這裡，都從「作品」進去。who 是站在按鈕上做事的角色
const MAIN: { title: Text; note: Text; href: Text; color: string; who: string }[] = [
  {
    title: { zh: '作品', en: 'Work' },
    note: { zh: '遊戲、工具、網站', en: 'Games, tools, sites' },
    href: { zh: 'https://synvize.com/zh-TW', en: 'https://synvize.com/en' },
    color: '#ffd23f',
    who: 'builder',
  },
  {
    title: { zh: '文章', en: 'Writing' },
    note: { zh: '部落格', en: 'Blog' },
    href: { zh: '/blog', en: '/blog' },
    color: '#ff9ecb',
    who: 'scholar',
  },
  {
    title: { zh: '課程與聚會', en: 'Courses' },
    note: { zh: 'Sunkoro', en: 'Sunkoro' },
    href: { zh: 'https://sunkoro.com', en: 'https://sunkoro.com' },
    color: '#ffa24a',
    who: 'zhugeliang',
  },
  {
    title: { zh: 'LINE 交流群', en: 'LINE group' },
    note: { zh: '密碼 SunAI', en: 'Password SunAI' },
    href: {
      zh: 'https://line.me/ti/g2/b47YJlzPu89JxQ5yOu1r2hvupywQvXNUlGn4wA',
      en: 'https://line.me/ti/g2/b47YJlzPu89JxQ5yOu1r2hvupywQvXNUlGn4wA',
    },
    color: '#4be07f',
    who: 'girl',
  },
];

// 點了會跳起來說話的路人。seconds 是走過整個畫面的時間，rest 是不播動畫時站的位置
const WALKERS: { who: string; kind: 'hero' | 'kid' | 'pet'; seconds: number; delay: number; back?: boolean; rest: string; say: Text }[] = [
  { who: 'guanyu', kind: 'hero', seconds: 26, delay: -6, rest: '8%', say: { zh: '關某在此！', en: 'Guan Yu is here!' } },
  { who: 'sunshangxiang', kind: 'hero', seconds: 21, delay: -14, back: true, rest: '34%', say: { zh: '看我百步穿楊', en: 'Never miss!' } },
  { who: 'child', kind: 'kid', seconds: 15, delay: -3, rest: '58%', say: { zh: '別追我～', en: 'Catch me!' } },
  { who: 'cat', kind: 'pet', seconds: 17, delay: -12, rest: '76%', say: { zh: '喵', en: 'Meow' } },
  { who: 'zhaoyun', kind: 'hero', seconds: 23, delay: -20, back: true, rest: '84%', say: { zh: '常山趙子龍！', en: 'Zhao Yun!' } },
];

const CLOUDS = [
  { top: 14, width: 120, seconds: 48, delay: -20, rest: '60%' },
  { top: 120, width: 84, seconds: 66, delay: -50, rest: '5%' },
  { top: 330, width: 150, seconds: 58, delay: -8, rest: '75%' },
  { top: 520, width: 96, seconds: 72, delay: -36, rest: '20%' },
];

const pixel = localFont({ src: './fonts/pixel-core.woff2', display: 'swap', fallback: ['system-ui', 'sans-serif'] });
const art = (name: string) => ({ backgroundImage: `url(/links-art/${name}.png)` });

const newTab = (href: string) =>
  href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};

export default function LinksPage() {
  const [lang, setLang] = useSiteLang();
  const [qr, setQr] = useState('');
  const [talking, setTalking] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dialog = useRef<HTMLDialogElement>(null);
  const key = lang === 'zh-TW' ? 'zh' : 'en';
  const zh = key === 'zh';

  const poke = (who: string) => {
    clearTimeout(timer.current);
    setTalking(who);
    timer.current = setTimeout(() => setTalking(''), 1600);
  };

  const openQr = async () => {
    dialog.current?.showModal();
    if (!qr) setQr(await QRCode.toDataURL(PAGE_URL, { width: 480, margin: 1 }));
  };

  return (
    <main className={`${css.page} ${pixel.className}`}>
      {CLOUDS.map((c) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={c.top}
          src="/links-art/cloud.png"
          alt=""
          className={css.cloud}
          style={{ top: c.top, width: c.width, animationDuration: `${c.seconds}s`, animationDelay: `${c.delay}s`, ['--rest' as string]: c.rest }}
        />
      ))}

      <div className={css.content}>
        <header className={`${css.intro} ${css.pop}`}>
          <Link href="/" aria-label={zh ? '回個人網站' : 'Home'} className={`${css.block} ${css.avatar}`}>
            <Image src="/profile.jpg" alt="" width={184} height={184} priority />
          </Link>
          <div className={css.bubble}>
            <h1 className={css.name}>{zh ? '你好，我是 Sun！' : "Hi, I'm Sun!"}</h1>
            <p>{zh ? '一個人用 AI 做遊戲和工具' : 'I make games and tools with AI'}</p>
          </div>
        </header>

        {LATEST && (
          <div className={css.pop} style={{ animationDelay: '.08s' }}>
            <a href={LATEST.href} {...newTab(LATEST.href)} className={`${css.block} ${css.latest}`}>
              <div className={css.shot}>
                <Image src={LATEST.image} alt="" width={880} height={440} priority />
                {LATEST.logo && (
                  <Image src={LATEST.logo[key]} alt={LATEST.title[key]} width={520} height={172} className={css.logo} priority />
                )}
                <span className={css.tag}>{zh ? '最新' : 'NEW'}</span>
              </div>
              <div className={css.latestText}>
                <span>
                  {!LATEST.logo && <strong className="block">{LATEST.title[key]}</strong>}
                  {LATEST.note[key]}
                </span>
                <span className={css.play}>{LATEST.button[key]}</span>
              </div>
            </a>
          </div>
        )}

        <ul className={css.grid}>
          {MAIN.map((item, i) => (
            <li key={item.title.en} className={css.pop} style={{ animationDelay: `${0.16 + i * 0.07}s` }}>
              <a href={item.href[key]} {...newTab(item.href[key])} className={`${css.block} ${css.tile}`} style={{ background: item.color }}>
                <strong>{item.title[key]}</strong>
                <small>{item.note[key]}</small>
                <svg viewBox="0 0 8 8" className={css.go} shapeRendering="crispEdges" aria-hidden="true">
                  <path d="M0 3h4V1h1v1h1v1h1v2H6v1H5v1H4V5H0z" fill="currentColor" />
                </svg>
                <span className={`${css.sprite} ${item.who === 'zhugeliang' ? css.teacher : css.worker}`} style={art(item.who)} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>

        <nav aria-label={zh ? '社群' : 'Social'}>
          <ul className={css.social}>
            {SOCIAL.map((item, i) => (
              <li key={item.name} className={css.pop} style={{ animationDelay: `${0.44 + i * 0.04}s` }}>
                <a href={item.href} {...newTab(item.href)} aria-label={item.name} title={item.name} className={css.block} style={{ background: item.color }}>
                  <svg viewBox={item.viewBox} fill="currentColor" aria-hidden="true">
                    <path d={item.path} />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={css.scene}>
        <div className={css.hills} />
        <div className={css.village} />
        <div className={css.ground} />
        {WALKERS.map((w) => (
          <button
            key={w.who}
            type="button"
            onClick={() => poke(w.who)}
            aria-label={w.say[key]}
            className={`${css.walker} ${w.back ? css.back : ''} ${talking === w.who ? css.talking : ''}`}
            style={{ animationDuration: `${w.seconds}s`, animationDelay: `${w.delay}s`, ['--rest' as string]: w.rest }}
          >
            <span className={talking === w.who ? css.jump : 'block'}>
              {talking === w.who && <span className={css.say}>{w.say[key]}</span>}
              <span className={`${css.sprite} ${css[w.kind]}`} style={art(w.who)} />
            </span>
          </button>
        ))}
      </div>

      <footer className={css.footer}>
        <div>
          <button type="button" onClick={openQr} className={css.block}>QR Code</button>
          <a href="mailto:sun055676@gmail.com" className={css.block}>Email</a>
          <button type="button" onClick={() => setLang(zh ? 'en' : 'zh-TW')} aria-label={zh ? 'Switch to English' : '切換為中文'} className={css.block}>
            {zh ? 'English' : '中文'}
          </button>
        </div>
      </footer>

      {/* 點任何地方或按 Esc 都會關閉 */}
      <dialog ref={dialog} aria-label={zh ? '這一頁的 QR Code' : 'QR code for this page'} onClick={() => dialog.current?.close()} className={css.dialog}>
        <div className="h-60 w-60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {qr && <img src={qr} alt="QR Code" className="h-full w-full" />}
        </div>
        <button type="button" className={css.block}>{zh ? '關閉' : 'Close'}</button>
      </dialog>
    </main>
  );
}
