import type { Lang } from '@/types';
import type { ProjectStory } from '@/types/project-status';

// 「這個作品後來怎麼了」。鍵是 index.ts 的 slug。
// 內容取自各專案的 README、文件與提交紀錄；不寫用戶數、營收，也不寫沒有紀錄的感想
export const projectStories: Record<string, Record<Lang, ProjectStory>> = {
    'chronicle-realms': {
        'zh-TW': {
            why: "想讓一個人也能跑團：玩家用自己的話說出行動，不必先找齊一桌人。",
            learned: "AI 適合理解玩家的話和說故事，不適合管規則。所以骰子、數值和存檔都交給程式，AI 只能提案。",
            now: "停止加新功能，網站留著，用 Google 登入就能玩。AI 每天有免費額度，用完要等隔天。",
        },
        en: {
            why: "To let one person play a tabletop adventure by saying what they want to do, without gathering a full table first.",
            learned: "AI is good at understanding players and telling stories, but not at keeping rules. Dice, numbers, and saves belong to code, and the AI may only propose.",
            now: "No new features, but the site stays up and you can play after signing in with Google. The AI has a free daily allowance, so once it runs out you need to wait until the next day.",
        },
    },
    'mending-isles': {
        'zh-TW': {
            why: "想驗證一個問題：採集開始自動化之後，玩家會主動去玩下一階段，還是就開始掛機？",
            learned: "開發筆記的結論是：內容多不等於好玩，要有一條主線把它們串起來。另外，改了很多版卻還沒找人試玩，就沒辦法證明真的變好玩。",
            now: "停止開發，但從開頭到結局都能玩，打開網頁就能開始。",
        },
        en: {
            why: "To test one question: once gathering is automated, do players move on to the next stage, or just leave it running?",
            learned: "My development notes concluded that more content does not mean more fun without a main thread tying it together. They also note that many rounds of changes prove nothing until someone else has played them.",
            now: "No longer developed, but playable from start to ending in the browser.",
        },
    },
    blendseek: {
        'zh-TW': {
            why: "想做一個不必同時在線的找找看：有人負責藏，有人負責找，關卡由玩家自己做。",
            learned: "曾經把玩法改成 3D 場景，實際在瀏覽器看過之後不符合預期，當天就退回 2D。先看到畫面再決定，比照著計畫做完更省事。",
            now: "2026 年 7 月後停工，還沒有公開網址。",
        },
        en: {
            why: "To make a hide-and-seek game that does not need everyone online at once: some hide, some seek, and players build the levels.",
            learned: "I once rebuilt it as a 3D scene, saw it in a real browser, and went back to 2D the same day because it did not look right. Seeing it first beats finishing the plan.",
            now: "Paused since July 2026, with no public site yet.",
        },
    },
    'ai-mixer-talk': {
        'zh-TW': {
            why: "主辦方給的題目是如何用 AI 開發產品，以及過程中累積的經驗。",
            learned: "準備時一路刪減，最後每頁只留標題、一行說明和一個重點。「AI 壓縮得了執行，壓縮不了真實回饋和決定」這個論點，也從一整頁數據改成一句口頭說明。",
            now: "活動已經結束。這一頁保留演講重點和其中三張投影片。",
        },
        en: {
            why: "The organizers asked for a talk on building products with AI and what I had learned along the way.",
            learned: "Preparing it was mostly cutting. Each slide ended up with a title, one line, and one point. The argument that AI compresses execution, but not real feedback or decisions, went from a full page of data to one spoken sentence.",
            now: "The event is over. This page keeps the main points and three of the slides.",
        },
    },
    'white-glove': {
        'zh-TW': {
            why: "想在瀏覽器裡做出搶案射擊遊戲：計畫崩掉之後怎麼收拾，才是好玩的地方。",
            learned: "原名「午夜金庫」把遊戲綁死在夜晚和銀行。加入封鎖區和對戰之後名字就不合了，所以改成「白手套」，指替人做髒活的小隊。",
            now: "停在可以玩的原型，目前沒有公開網址，先看這一頁的畫面。",
        },
        en: {
            why: "To make a heist shooter in the browser, where the fun is in recovering after the plan falls apart.",
            learned: "The first name, Midnight Vault, tied the game to night and to banks. Once it had quarantine zones and versus matches, the name no longer fit, so it became White Glove, for a crew that does other people's dirty work.",
            now: "Paused as a playable prototype. There is no public link yet, so the screenshots here are the best look at it.",
        },
    },
    'blade-appraiser': {
        'zh-TW': {
            why: "一開始是分辨真刀與假刀的鑑定小遊戲，後來決定先不做成遊戲，改成武器展示。",
            learned: "同一份造型可以自動產生方塊版，不必每件武器做兩次。",
            now: "原創的七件武器已經搬進 SunAssets 遊戲素材庫，可以在那裡轉動、看招式。鑑定小遊戲沒有搬過去，但程式碼已經公開，還找得到。",
        },
        en: {
            why: "It began as a small game about telling real blades from fakes, then became a weapon showcase when I decided not to make it a game yet.",
            learned: "One shape can generate its own block version, so no weapon has to be made twice.",
            now: "The seven original weapons now live in SunAssets, where you can turn them and watch their moves. The appraisal game did not move with them, but it is still in the public source code.",
        },
    },
    'sword-trio': {
        'zh-TW': {
            why: "看到一支三把劍對決的短片，想用自己的造型做出武士刀、藍焰劍、巨劍在月夜同框的樣子。",
            learned: "造型、火焰、月夜和陰影都能在瀏覽器裡用程式即時產生，不需要外部模型或貼圖。",
            now: "三把劍與各自的招式都搬進 SunAssets 遊戲素材庫。原本的展示頁不再更新，程式碼已經公開。",
        },
        en: {
            why: "A short clip of three swords facing off made me want to build my own katana, flame sword, and greatsword under one moon.",
            learned: "Shapes, fire, moonlight, and shadows can all be generated in the browser by code, with no outside models or textures.",
            now: "All three swords and their moves are now in SunAssets. The original showcase is no longer updated, and its source code is public.",
        },
    },
    'crystal-axe': {
        'zh-TW': {
            why: "看到有人把同一把水晶斧用 Blender 與 three.js 各做一次，想試試只靠程式能做到什麼程度。",
            learned: "一開始就把斧頭分成 14 個零件來做，拆開、合起的動畫就能直接沿用同一份造型。",
            now: "戰斧與「潮湧」招式都搬進 SunAssets 遊戲素材庫。原本的展示頁不再更新，程式碼已經公開。",
        },
        en: {
            why: "Someone had made the same crystal axe once in Blender and once in three.js, and I wanted to see how far code alone could go.",
            learned: "Building the axe as 14 separate parts from the start meant the take-apart animation could reuse the same shapes.",
            now: "The axe and its shockwave move are now in SunAssets. The original showcase is no longer updated, and its source code is public.",
        },
    },
    threado: {
        'zh-TW': {
            why: "想把 Threads 的寫文、排程和發布放在同一個地方。",
            now: "同樣的需求後來由 Broadvize 接手，而且不只支援 Threads。Threado 不再更新。",
        },
        en: {
            why: "To put writing, scheduling, and publishing for Threads in one place.",
            now: "Broadvize took over the same job and covers more than Threads. Threado is no longer updated.",
        },
    },
    skyvize: {
        'zh-TW': {
            why: "想把不同平台的社群討論收在一起，再用時間軸、搜尋和 AI 問答來整理。",
            now: "2026 年 5 月後停止開發，海巡與整理情報的想法留給 Broadvize。",
        },
        en: {
            why: "To collect community discussions from different platforms and make sense of them with a timeline, search, and AI questions.",
            now: "Development stopped after May 2026. The ideas about monitoring and sorting discussions were handed to Broadvize.",
        },
    },
    allvibe: {
        'zh-TW': {
            why: "想做一個類似 Steam、但不只放遊戲的地方，軟體、課程、設計資源都能上架。",
            now: "2025 年 10 月後沒有新功能。「讓作品有像樣的展示櫃」這個想法，後來縮小成只放遊戲的 Mimibox 寶箱怪。",
        },
        en: {
            why: "To make something like Steam, but for more than games: software, courses, and design resources too.",
            now: "No new features since October 2025. The idea of giving work a proper showcase later narrowed into Mimibox, a library just for games.",
        },
    },
    'threads-story-recap': {
        'zh-TW': {
            why: "想把一年的 Threads 貼文變成像限時動態一樣的回顧，一頁一頁點著看。",
            now: "2025 年 12 月做完第一版後沒有再加功能，年度回顧的點子併入 PostVault（原名 Threads Saver）。",
        },
        en: {
            why: "To turn a year of Threads posts into a recap you tap through like stories.",
            now: "No features were added after the first version in December 2025. The year-in-review idea moved into PostVault, formerly Threads Saver.",
        },
    },
    schedary: {
        'zh-TW': {
            why: "從智慧排班的展示原型分支出來，想做成多家店都能用的排班服務，有登入、權限和班表版本。",
            learned: "班表交給最佳化演算法計算，不讓生成式 AI 決定，結果才能重現，也說得清楚。",
            now: "沒有上線，排班的方向回到智慧排班繼續做。",
        },
        en: {
            why: "It branched from the SmartShift AI prototype to become a scheduling service for many stores, with logins, permissions, and schedule versions.",
            learned: "Schedules are computed by an optimization solver instead of generative AI, so results can be repeated and explained.",
            now: "It never launched, and the scheduling work continues in SmartShift AI.",
        },
    },
    prism: {
        'zh-TW': {
            why: "想做一款戰鬥前動腦、戰鬥中不用一直點的手機戰術遊戲，讓顏色本身就是玩法。",
            now: "停在設定階段，沒有做成遊戲。角色圖與設定文件都留著，之後的遊戲可以拿來用。",
        },
        en: {
            why: "To design a mobile tactics game where you think before the fight instead of tapping through it, with color itself as the mechanic.",
            now: "It stopped at the design stage and never became a game. The art and documents are kept for future games.",
        },
    },
    'student-games': {
        'zh-TW': {
            why: "學校作業、GameJam 和畢業專題，都是剛開始學做遊戲時一款一款做出來的。",
            now: "不再更新，也沒有提供試玩版。之後的遊戲都從這裡長出來，最新的可以看方界和異能破界。",
        },
        en: {
            why: "A class assignment, a game jam, and a graduation project, each made while I was first learning to build games.",
            now: "No longer updated, and there is no playable version. Later games grew from here, most recently Fangjie and ArcBreakers.",
        },
    },
    geoseeker: {
        'zh-TW': {
            why: "想解決「現在要去哪」的選擇困難，把附近的地方變成可以收集的驚喜。",
            now: "停止開發。網站首頁還打得開，但資料已經載入不了，所以先不放連結。",
        },
        en: {
            why: "To take the indecision out of where to go by turning nearby places into something you collect.",
            now: "No longer developed. The home page still opens but its data no longer loads, so there is no link for now.",
        },
    },
    'website-to-markdown': {
        'zh-TW': {
            why: "讓 AI 讀網頁時，不必先處理一大堆和內容無關的東西。",
            now: "2025 年 6 月發布 1.2.0 版之後沒有再更新，原始碼和 npm 套件都還在。",
        },
        en: {
            why: "So an AI can read a web page without wading through everything around the content.",
            now: "No updates since version 1.2.0 in June 2025. The source and the npm package are still available.",
        },
    },
    toolnest: {
        'zh-TW': {
            why: "想把常用的小工具放在同一個地方，打開就能用，內容也不必上傳到別人的伺服器。",
            now: "2027 年 1 月，五個工具都搬進這個網站的「小工具」頁，可以直接使用。",
        },
        en: {
            why: "To keep everyday tools in one place, ready to use, without uploading anything to someone else's server.",
            now: "In January 2027 all five tools moved into the Tools page on this site, where you can use them directly.",
        },
    },
    zettelify: {
        'zh-TW': {
            why: "想用卡片盒筆記法整理知識，讓筆記之間可以互相連結。",
            now: "2025 年 9 月後沒有功能更新。筆記的想法後來重新做成 Notivoya。",
        },
        en: {
            why: "To organize knowledge with the Zettelkasten method, where notes link to one another.",
            now: "No feature updates since September 2025. The note-taking idea was later rebuilt as Notivoya.",
        },
    },
    veyoshop: {
        'zh-TW': {
            why: "想練習規劃一個完整的電商介面，買家和賣家兩邊都做。",
            now: "開店的方向由 LocalCommerce 接手，還在原型階段，目前沒有公開網站。VeyoShop 本身是介面原型，商品、登入和付款都是模擬的，程式碼已經公開。",
        },
        en: {
            why: "To practice planning a complete store interface, for both buyers and sellers.",
            now: "LocalCommerce took over the idea and is still a prototype with no public site. VeyoShop itself is an interface prototype with simulated products, sign-in, and payments. Its source code is public.",
        },
    },
    vibeacademy: {
        'zh-TW': {
            why: "想教的不是背語法，而是怎麼和 AI 合作：說清楚問題、看懂結果、發現 AI 走錯方向。",
            learned: "教材後期把重點從語法移到技術選擇，並補上給完全沒寫過程式的人看的說明。",
            now: "2026 年 6 月後沒有新教材，課程改在 Sunkoro 進行。",
        },
        en: {
            why: "To teach working with AI instead of memorizing syntax: stating the problem, reading the result, and noticing when the AI goes wrong.",
            learned: "Later revisions moved the focus from syntax to choosing technology, and added explanations for people who had never written code.",
            now: "No new material since June 2026. Courses now happen on Sunkoro.",
        },
    },
    vibeworkshop: {
        'zh-TW': {
            why: "2025 年春天做的課程平台，想把課程介紹、報名和學員後台放在一起。",
            now: "已由 Sunkoro 取代，課程與活動都在那裡。",
        },
        en: {
            why: "A course platform from spring 2025, meant to bring course pages, sign-ups, and a student dashboard together.",
            now: "Sunkoro replaced it, and courses and events are there now.",
        },
    },
    resumeai: {
        'zh-TW': {
            why: "想把零散的經歷變成可以編輯的履歷，再用對話一點一點修改。",
            learned: "README 寫下的做法是依指令局部修改、保留原本的內容，並避免 AI 捏造經歷。",
            now: "功能停在 2026 年 4 月的版本，不再開發，原始碼沒有公開。",
        },
        en: {
            why: "To turn scattered experience into an editable resume, then refine it through conversation.",
            learned: "The approach written in its README is to edit only what was asked, keep the rest, and avoid letting the AI invent experience.",
            now: "It stopped at the April 2026 version. The source is not public.",
        },
    },
    codeltp: {
        'zh-TW': {
            why: "想把 AI 寫程式的學習、練習、評估和求職放在同一個平台。",
            learned: "採用先寫規格再開發的方式，產品、資料庫、介面都先有文件。",
            now: "2026 年 2 月後沒有新功能，原始碼沒有公開。",
        },
        en: {
            why: "To put learning, practice, assessment, and job seeking for AI-assisted coding on one platform.",
            learned: "It was built specification first, with documents for the product, database, and interface before the code.",
            now: "No new features since February 2026. The source is not public.",
        },
    },
    trycodescan: {
        'zh-TW': {
            why: "AI 寫的程式越來越多，想有一個地方專門檢查它留下的技術債。",
            now: "主要功能停在 2025 年 11 月。登入、專案管理和儀表板做好了，完整的掃描規則在文件裡仍列為規劃中。原始碼沒有公開。",
        },
        en: {
            why: "With more code written by AI, I wanted one place to check the technical debt it leaves behind.",
            now: "Main development stopped in November 2025. Login, project management, and the dashboard were done, while the full scanning rules are still listed as planned in its documents. The source is not public.",
        },
    },
    cardflow: {
        'zh-TW': {
            why: "想把個人名片做成可以翻轉的 3D 卡片，填資料時馬上看到結果。",
            now: "2025 年 11 月初完成後沒有再更新，原始碼沒有公開，先看這一頁的畫面。",
        },
        en: {
            why: "To make a personal card that flips in 3D and updates as you type.",
            now: "No updates since early November 2025. The source is not public, so this page is the best look at it.",
        },
    },
    promptly: {
        'zh-TW': {
            why: "想在任何網頁的輸入框旁邊，直接挑選和組合提示詞。",
            now: "停在 1.0.0 版，沒有上架 Chrome 線上應用程式商店，原始碼沒有公開。",
        },
        en: {
            why: "To pick and combine prompts right next to the input box on any page.",
            now: "It stopped at version 1.0.0 and was never listed on the Chrome Web Store. The source is not public.",
        },
    },
    fliptok: {
        'zh-TW': {
            why: "想把短影音的滑動瀏覽和購物放進同一個 App。",
            now: "開發停在 2025 年 10 月，原始碼沒有公開，先看這一頁的畫面。",
        },
        en: {
            why: "To combine swiping through short videos with shopping in one app.",
            now: "Development stopped in October 2025. The source is not public, so this page is the best look at it.",
        },
    },
    kapzoom: {
        'zh-TW': {
            why: "想在 Windows 上做出會自動放大操作重點的教學錄影工具，而且不必把影片傳到雲端。",
            learned: "為了錄到沒有系統游標的乾淨畫面，自己寫了 Windows 的擷取引擎，游標和鏡頭移動才能事後調整。",
            now: "目前只做維護，最新是 2026 年 11 月的測試版。功能介紹和購買方式在官網 kapzoom.synvize.com。",
        },
        en: {
            why: "To make a Windows tutorial recorder that zooms in on the action by itself, without sending video to the cloud.",
            learned: "Recording a clean picture without the system cursor meant writing my own Windows capture engine, which is what lets cursor and camera movement be adjusted afterward.",
            now: "It is in maintenance only, and the latest version is the November 2026 beta. Features and purchase options are at kapzoom.synvize.com.",
        },
    },
    postly: {
        'zh-TW': {
            why: "想做一個每天寫下反思、也能看看別人怎麼想的地方。",
            now: "2025 年 6 月後沒有更新。網站還開著，原始碼公開在 GitHub。",
        },
        en: {
            why: "To make a place for writing a daily reflection and seeing how others think.",
            now: "No updates since June 2025. The site is still up, and the source is public on GitHub.",
        },
    },
    memorylane: {
        'zh-TW': {
            why: "想用時間軸和彈幕重看 LINE 聊天紀錄，而且對話不必離開自己的裝置。",
            now: "2025 年 4 月後沒有更新。網站還開著，原始碼公開在 GitHub。",
        },
        en: {
            why: "To look back at LINE chats with a timeline and floating comments, without the conversation leaving your device.",
            now: "No updates since April 2025. The site is still up, and the source is public on GitHub.",
        },
    },
    snapraze: {
        'zh-TW': {
            why: "想把圖片儲存、標記和前後比對放在同一個地方。",
            now: "2025 年 3 月後沒有更新，原始碼公開在 GitHub。",
        },
        en: {
            why: "To keep image storage, markup, and before-and-after comparison in one place.",
            now: "No updates since March 2025. The source is public on GitHub.",
        },
    },
    coinhub: {
        'zh-TW': {
            why: "資產分散在不同交易所和錢包，想用一個 App 一次看完。",
            now: "2026 年 5 月後停止開發，沒有公開的下載點，先看這一頁的畫面。",
        },
        en: {
            why: "With assets spread across exchanges and wallets, I wanted one app to see them all.",
            now: "Development stopped after May 2026. There is no public download, so this page is the best look at it.",
        },
    },
    'google-form-ai': {
        'zh-TW': {
            why: "想省下重複填 Google 表單的時間：給網址和基本資料，就產生填好的連結。",
            now: "2025 年 5 月後沒有更新。網站還開著，原始碼公開在 GitHub。",
        },
        en: {
            why: "To save time on repetitive Google Forms: give it a link and some basics, and get a pre-filled link back.",
            now: "No updates since May 2025. The site is still up, and the source is public on GitHub.",
        },
    },
    deepcrawlai: {
        'zh-TW': {
            why: "想讓爬蟲順著連結往下找，再由 AI 整理出問題的答案。",
            now: "2025 年 5 月後沒有更新，原始碼公開在 GitHub。",
        },
        en: {
            why: "To have a crawler follow links deeper, then let AI pull together an answer to the question.",
            now: "No updates since May 2025. The source is public on GitHub.",
        },
    },
    'sun-dev-orchestrator': {
        'zh-TW': {
            why: "想試試把工作分派給多個 AI 開發工具，並把規劃、執行和檢查拆開。",
            learned: "預覽和執行分開後，動手前就能先確認 AI 會在哪個資料夾工作、可以改哪些檔案。",
            now: "2026 年 6 月後不再加新功能。程式碼已經公開，歡迎取用與改作。",
        },
        en: {
            why: "To try handing work to several AI coding tools while keeping planning, running, and reviewing apart.",
            learned: "With preview and run separated, you can check which folder the AI will work in and which files it may change before anything happens.",
            now: "No new features since June 2026. The source code is public, and you are welcome to use and adapt it.",
        },
    },
};
