export const vibegame = {
    'zh-TW': {
        title: "Mimibox 寶箱怪 - 打開箱子，裡面都是遊戲",
        description: "把自己做的遊戲集中在一個地方，不用登入就能逛和玩。正式作品會開到各自的網站或商店頁，並標示現在能不能玩；用 AI 工具做的小型實驗作品直接在站內執行。前身是 VibeGame。",
        category: "全端開發",
        achievements: [
            "每款遊戲都有介紹頁，大圖、截圖、操作說明一次看完",
            "實驗小遊戲在獨立的環境裡執行，不影響網站本身",
            "沒有登入時，收藏和開啟紀錄只存在自己的裝置",
            "用 Google 登入並同意後，才會記錄遊玩時間與成就",
            "停止開發的原型留在年表裡，看得到介紹與截圖"
        ],
        media: [
            { type: 'image' as const, src: "/projects/vibegame/mimibox-home.jpg", alt: "Mimibox 寶箱怪首頁，主打遊戲異能破界的大圖" },
            { type: 'image' as const, src: "/projects/vibegame/mimibox-library.jpg", alt: "Mimibox 寶箱怪的遊戲清單，右側顯示選到的遊戲畫面" }
        ],
        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Three.js",
            "Cloudflare Workers",
            "Cloudflare D1",
            "Playwright"
        ],
        link: "https://github.com/sunzhi-will/vibegame"
    },
    'en': {
        title: "Mimibox - Open the Box, Find a Game",
        description: "One place for the games I make, open to browse and play without signing in. Finished games link to their own sites or store pages and show whether they can be played right now, while small experiments made with AI tools run on the site itself. Formerly VibeGame.",
        category: "Full Stack Development",
        achievements: [
            "Every game has its own page with artwork, screenshots, and controls",
            "Experimental games run in an isolated environment, apart from the site itself",
            "Without an account, favorites and history stay on your own device",
            "Play time and achievements are recorded only after you sign in with Google and agree",
            "Retired prototypes stay on a timeline with their descriptions and screenshots"
        ],
        media: [
            { type: 'image' as const, src: "/projects/vibegame/mimibox-home.jpg", alt: "Mimibox home page with large ArcBreakers artwork" },
            { type: 'image' as const, src: "/projects/vibegame/mimibox-library.jpg", alt: "Mimibox game list with the selected game shown on the right" }
        ],
        technologies: [
            "Next.js",
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Framer Motion",
            "Three.js",
            "Cloudflare Workers",
            "Cloudflare D1",
            "Playwright"
        ],
        link: "https://github.com/sunzhi-will/vibegame"
    }
};
