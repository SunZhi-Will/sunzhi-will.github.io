// 連結頁最上面的「最新」那一格。要換內容只改這個檔案，圖片放 public/links-art/（橫圖，寬 880px 左右）。
// logo 是疊在圖上的標題圖，沒有就不寫，會改用文字標題。
// 沒有要放的時候，把 LATEST 改成 null，那一格就不會出現。
type Text = { zh: string; en: string };
type Latest = { title: Text; note: Text; button: Text; href: string; image: string; logo?: Text };

export const LATEST: Latest | null = {
  title: { zh: '小小天下', en: 'Little Realm' },
  note: { zh: '你不在時也會自己過日子的三國小城', en: 'A Three Kingdoms town that runs without you' },
  button: { zh: '開始玩', en: 'Play' },
  href: 'https://sanguo.synvize.com/',
  image: '/links-art/sanguo-town.webp',
  logo: { zh: '/links-art/sanguo-title-zh.png', en: '/links-art/sanguo-title-en.png' },
};
