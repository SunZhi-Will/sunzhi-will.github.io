import type { Lang } from '@/types';
import type { CaseStudy } from './index';

// 數字來自官網公開的 Steamworks 快照（2026-11-22）。更新時連同日期一起改，專案卡的 projects/fangjie.ts 也要改
export const fangjieCase: Record<Lang, CaseStudy> = {
  'zh-TW': {
    title: '開發過程',
    lead: '一個人把網頁上的方塊世界，做成能在 Steam 下載的合作遊戲。下面是過程中三個影響最大的決定，以及上架之後的真實數字。',
    sections: [
      {
        heading: '起點：一個網頁原型',
        paragraphs: [
          '我原本是軟體工程師，因為喜歡方塊風格的 RPG，決定自己做一款。2026 年 2 月，它還是用 Three.js 和 React 寫的網頁原型。同年 8 月 21 日，免費試玩版在 Steam 推出。',
          '遊戲由我一人開發。多數視覺素材、背景音樂、部分遊戲內文字，以及大部分程式碼使用生成式 AI 製作，Steam 商店頁有揭露。整體結構、職業與技能、首領招式和數值平衡，由我設計並反覆試玩調整。',
        ],
      },
      {
        heading: '決定一：不重寫，把網頁版搬上 Steam',
        paragraphs: [
          '上 Steam 最直接的想法是換成遊戲引擎重做，但那等於把已經能玩的東西丟掉。我選擇保留整套遊戲程式，用 Electron 包成桌面版，再接上 Steam 的好友邀請、成就與雲端存檔。',
          '代價是要自己處理瀏覽器與桌面的差異。例如地形在背景執行緒產生，但 Chromium 不允許從本機檔案載入這種程式。最後改用自訂的 app:// 協定載入整個遊戲，才在桌面版正常運作。',
        ],
        image: { src: '/projects/fangjie/case-village-zh.webp', alt: '《方界》村莊的實機畫面，包含生命值、技能列與小地圖', width: 1600, height: 900 },
      },
      {
        heading: '決定二：更新遊戲，但不動玩家的世界',
        paragraphs: [
          '世界不是整份存下來的，而是每次由種子碼重新算出來。這讓世界可以一直延伸，也帶來一個風險：只要改了地形公式，玩家熟悉的村莊和道路，下次進遊戲可能就換了位置。',
          '所以每個世界都會記住自己是用哪一版規則產生的，舊規則全部保留。新的地形、道路和村莊只出現在新開的世界。想把舊世界升級，要由玩家自己選，而且可以還原。',
        ],
        image: { src: '/projects/fangjie/case-world.webp', alt: '騎馬前往雷環的實機畫面，地形與地標由程序生成', width: 1600, height: 900 },
      },
      {
        heading: '決定三：讓玩家當房主',
        paragraphs: [
          '一個人很難長期維護遊戲伺服器。桌面版的多人連線走 Steam 點對點，由其中一位玩家開房，其他人從好友邀請直接加入，一個世界最多 48 人。',
          '這樣不用等官方開伺服器就能一起玩。相對地，連線品質也會受到房主的電腦與網路影響。',
        ],
        image: { src: '/projects/fangjie/case-boss-zh.webp', alt: '對戰首領石像守護者的實機畫面，法師正在施放冰系技能', width: 1600, height: 900 },
      },
      {
        heading: '上架之後：有人留下來，但曝光很短',
        paragraphs: [
          '試玩版玩家中，74% 玩超過 10 分鐘，42% 玩超過 1 小時。',
          '被看見則是另一回事。Steam 新品節那一週（10/20 到 10/26）淨增 262 個願望清單，約占目前總數的一半。接下來四週依序是 24、12、5、16 個（最後一週只統計到 11/22）。活動能帶來一次高峰，之後還是要靠持續更新與宣傳。',
          '正式版還沒上市，Steam 商店頁目前顯示 2027 年推出。',
        ],
      },
    ],
    figures: {
      title: '目前的數字',
      items: [
        { value: '389', label: '位玩家安裝並玩過試玩版' },
        { value: '521', label: '人加入願望清單' },
        { value: '42 分鐘', label: '試玩版遊玩時間中位數' },
        { value: '17', label: '個頻道與媒體實況或報導' },
      ],
      note: '玩家、願望清單與遊玩時間為 Steamworks 數據，資料日期 2026-11-22，公開於方界官網。',
    },
    sources: {
      title: '資料來源',
      items: [
        { label: '方界官網：公開數據與媒體報導', href: 'https://fangjie.synvize.com' },
        { label: '方界媒體資料：開發者與 AI 使用說明', href: 'https://fangjie.synvize.com/press' },
        { label: 'Steam：免費試玩版', href: 'https://store.steampowered.com/app/5103920/' },
        { label: 'Steam：正式版商店頁', href: 'https://store.steampowered.com/app/5101170/' },
      ],
    },
  },
  en: {
    title: 'How it was made',
    lead: 'One person turning a block world in the browser into a co-op game you can download on Steam. Here are the three decisions that mattered most, and the real numbers after release.',
    sections: [
      {
        heading: 'It started as a web prototype',
        paragraphs: [
          'I am a software engineer who loves blocky RPGs, so I decided to make one. In February 2026 it was a web prototype built with Three.js and React. The free demo came out on Steam on August 21 of the same year.',
          'I develop the game alone. Most of the visual assets, the music, some in-game text and most of the code were made with generative AI, as disclosed on the Steam store page. The overall structure, classes and skills, boss attacks and balance are my own design, tuned through repeated playtesting.',
        ],
      },
      {
        heading: 'Decision 1: bring the web version to Steam without a rewrite',
        paragraphs: [
          'The obvious route to Steam was to rebuild the game in a game engine, but that meant throwing away something already playable. I kept the whole game codebase, wrapped it with Electron, and connected Steam friend invites, achievements and cloud saves.',
          'The cost was handling the gaps between browser and desktop myself. Terrain, for example, is generated in background threads, and Chromium refuses to load that kind of script from local files. Serving the whole game through a custom app:// protocol is what made it work on desktop.',
        ],
        image: { src: '/projects/fangjie/case-village-en.webp', alt: 'In-game view of a Fangjie village with health, skill bar and minimap', width: 1600, height: 900 },
      },
      {
        heading: "Decision 2: update the game, leave players' worlds alone",
        paragraphs: [
          'A world is not stored as one big file. It is recalculated from a seed every time. That lets it keep extending, but it carries a risk: change the terrain formula, and the villages and roads a player knows could be somewhere else the next time they log in.',
          'So every world remembers which version of the rules created it, and the old rules all stay in the game. New terrain, roads and villages appear only in newly created worlds. Upgrading an old world is up to the player, and it can be undone.',
        ],
        image: { src: '/projects/fangjie/case-world.webp', alt: 'Riding toward the Thunder Ring, with procedurally generated terrain and landmarks', width: 1600, height: 900 },
      },
      {
        heading: 'Decision 3: let a player host',
        paragraphs: [
          'Running game servers for years is hard for one person. Multiplayer on desktop uses Steam peer-to-peer: one player opens a room, friends join straight from an invite, and a world holds up to 48 people.',
          "Nobody has to wait for an official server to play together. In return, connection quality also depends on the host's computer and network.",
        ],
        image: { src: '/projects/fangjie/case-boss-en.webp', alt: 'Fighting the Stone Guardian boss while a mage casts ice skills', width: 1600, height: 900 },
      },
      {
        heading: 'After release: people stay, but attention is brief',
        paragraphs: [
          'Among demo players, 74% played for more than 10 minutes and 42% for more than an hour.',
          'Being seen is another matter. The week of Steam Next Fest (October 20 to 26) added a net 262 wishlists, about half of the current total. The four weeks after that added 24, 12, 5 and 16 (the last one counted only through November 22). An event brings one peak; what follows depends on steady updates and promotion.',
          'The full game is not out yet. Its Steam page currently lists 2027.',
        ],
      },
    ],
    figures: {
      title: 'Where it stands',
      items: [
        { value: '389', label: 'players installed and played the demo' },
        { value: '521', label: 'people wishlisted the game' },
        { value: '42 min', label: 'median demo playtime' },
        { value: '17', label: 'channels and outlets streamed or covered it' },
      ],
      note: 'Player, wishlist and playtime figures are Steamworks data as of 2026-11-22, published on the official Fangjie site.',
    },
    sources: {
      title: 'Sources',
      items: [
        { label: 'Official site: public stats and coverage', href: 'https://fangjie.synvize.com' },
        { label: 'Press kit: developer and AI disclosure', href: 'https://fangjie.synvize.com/press/en' },
        { label: 'Steam: free demo', href: 'https://store.steampowered.com/app/5103920/' },
        { label: 'Steam: full game page', href: 'https://store.steampowered.com/app/5101170/' },
      ],
    },
  },
};
