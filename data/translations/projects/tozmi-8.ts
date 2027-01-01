export const tozmi8 = {
    'zh-TW': {
        title: "TOZMI 8 - 點開就能玩的圓形音樂遊戲",
        description: "原名 RING 8。八個鍵圍成一圈，音符從中心往外飛，碰到白圈時按下對應的鍵。背景是自己做的動畫 MV，電腦與手機的瀏覽器都能直接玩。",
        category: "遊戲開發",
        achievements: [
            "六首歌，每首有 CALM、DRIVE、RUSH、PEAK 四種難度",
            "同一首歌有四種玩法，從八鍵圓盤到只有左右兩鍵",
            "第一次打開就直接邊玩邊學，不必先看說明",
            "支援鍵盤與觸控，並有延遲校正",
            "成績圖在玩家的裝置上產生，不會上傳",
            "可以和別人對戰，分數由伺服器依操作紀錄重算"
        ],
        media: [
            { type: 'image' as const, src: "/projects/tozmi8/cover.jpg", alt: "TOZMI 8 主視覺，角色 Tozmi 與八角標誌" },
            { type: 'image' as const, src: "/projects/tozmi8/ring8-play.jpg", alt: "改名前的 RING 8 遊玩畫面" },
            { type: 'image' as const, src: "/projects/tozmi8/ring8-select.jpg", alt: "改名前的 RING 8 選歌畫面" }
        ],
        technologies: ["JavaScript", "Canvas", "Web Audio", "Cloudflare Workers", "Cloudflare D1"],
        link: "https://ring8.synvize.com/"
    },
    'en': {
        title: "TOZMI 8 - A Circular Rhythm Game You Can Just Open",
        description: "Formerly RING 8. Eight keys form a ring, notes fly out from the center, and you hit the matching key as each one reaches the white circle. Animated music videos I made play behind it, and it runs in desktop and mobile browsers.",
        category: "Game Development",
        achievements: [
            "Six songs, each with four difficulties: CALM, DRIVE, RUSH, and PEAK",
            "Four ways to play the same song, from the eight-key ring to just left and right",
            "First-time players learn while playing, with no manual to read first",
            "Keyboard and touch support, plus latency calibration",
            "Score images are made on the player's device and never uploaded",
            "Versus matches, with scores recalculated on the server from the input record"
        ],
        media: [
            { type: 'image' as const, src: "/projects/tozmi8/cover.jpg", alt: "TOZMI 8 key art with the character Tozmi and the octagon logo" },
            { type: 'image' as const, src: "/projects/tozmi8/ring8-play.jpg", alt: "Gameplay from when it was called RING 8" },
            { type: 'image' as const, src: "/projects/tozmi8/ring8-select.jpg", alt: "Song select from when it was called RING 8" }
        ],
        technologies: ["JavaScript", "Canvas", "Web Audio", "Cloudflare Workers", "Cloudflare D1"],
        link: "https://ring8.synvize.com/"
    }
};
