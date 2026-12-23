'use client'

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordView } from '@/lib/blog-api';

// 只統計公開頁面。驗證信箱、取消訂閱這類頁面不送
const TRACKED = /^\/(?:$|en(?:\/|$)|blog(?:\/|$)|projects(?:\/|$)|pricing$|links$)/;

export const normalizePath = (pathname: string) => pathname.replace(/\.html$/, '').replace(/(.)\/$/, '$1');

// 送出網址路徑與來源網站，不使用 cookie，也不送查詢參數
export function ViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const path = normalizePath(pathname);
    if (!TRACKED.test(path)) return;

    const url = new URL(window.location.href);
    const ref = url.searchParams.get('ref') === 'newsletter' ? 'newsletter' : undefined;
    void recordView(path, { ref, referrer: document.referrer });
    if (ref) {
      // 拿掉網址上的標記，讀者複製分享時才不會被算成電子報來源
      url.searchParams.delete('ref');
      window.history.replaceState(window.history.state, '', url);
    }
  }, [pathname]);

  return null;
}
