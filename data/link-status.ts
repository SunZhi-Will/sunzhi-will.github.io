// 對外連結的狀態。專案資料照實保留原始連結，這裡決定哪些要顯示給訪客。
// 用 `npm run check:links` 可以找出需要更新的項目。

// 訪客會看到 404 的 GitHub repo（私人或已改名）。公開之後把那一行刪掉，連結就會自動出現
export const PRIVATE_REPOS = [
  'nexusos', 'broadvize', 'threado', 'skyvize', 'resumeai', 'codeltp', 'aidebtscanner', 'vibegame',
  'allvibe', 'inboxcrm', 'threadsstoryrecap', 'cardflow', 'veyo-shop', 'promptly', 'filptok',
  'vibeacademy', 'vibe-workshop', 'specformula-desktop-app', 'zettelify', 'toolnest',
];

// 目前打不開的網站。2026-12-24 檢查時 Vercel 回 402 DEPLOYMENT_DISABLED。恢復之後把那一行刪掉
export const OFFLINE_HOSTS = [
  'wtma.synvize.com',
  'sunui.vercel.app',
  'postly-gilt.vercel.app',
  'auto-form-ai.vercel.app',
  'memorylane-nine.vercel.app',
];

export type LinkState = 'ok' | 'private' | 'offline';

export function linkState(href: string): LinkState {
  const url = new URL(href);
  if (OFFLINE_HOSTS.includes(url.hostname)) return 'offline';
  if (url.hostname === 'github.com') {
    const [owner, repo] = url.pathname.toLowerCase().split('/').filter(Boolean);
    if (owner === 'sunzhi-will' && PRIVATE_REPOS.includes(repo)) return 'private';
  }
  return 'ok';
}
