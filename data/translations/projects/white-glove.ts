export const whiteGlove = {
    'zh-TW': {
        title: "白手套 WHITE GLOVE - 瀏覽器裡的搶案射擊遊戲",
        description: "第一人稱射擊遊戲的原型，直接在瀏覽器裡跑。你是一支戴面具的小隊，替中間人接各種髒活：潛進銀行、搶珠寶行、闖進生化封鎖區。原名午夜金庫 Midnight Vault。",
        category: "遊戲開發",
        achievements: [
            "可以全程潛行，也可以隨時翻臉強攻",
            "銀行、珠寶行、碼頭三個場地，各有不同的任務目標",
            "生化模式：在封鎖區守住據點，撐到直升機來接",
            "紅藍對戰與個人混戰，可以和朋友連線，空位由電腦補上",
            "76 個技能的六邊形技能網，可以隨時免費重置"
        ],
        media: [
            { type: 'image' as const, src: "/projects/white_glove/cabin.jpg", alt: "白手套夜晚的封鎖區野外" },
            { type: 'image' as const, src: "/projects/white_glove/map.jpg", alt: "白手套的封鎖區地圖" },
            { type: 'image' as const, src: "/projects/white_glove/hunt-on-hill.jpg", alt: "白手套的獵殺任務" }
        ],
        technologies: ["Three.js", "JavaScript", "Vite", "WebRTC", "Trystero"]
    },
    'en': {
        title: "WHITE GLOVE - A Heist Shooter in the Browser",
        description: "A first-person shooter prototype that runs in the browser. You are a masked crew taking dirty jobs from a middleman: slipping into a bank, robbing a jeweler, or pushing into a biohazard quarantine zone. Originally called Midnight Vault.",
        category: "Game Development",
        achievements: [
            "Stay hidden the whole way, or go loud at any moment",
            "Three venues, a bank, a jeweler, and a pier, each with its own objective",
            "Biohazard mode: hold positions in the quarantine zone until the helicopter arrives",
            "Team and free-for-all matches with friends online, with bots filling empty slots",
            "A hexagonal web of 76 skills that can be reset for free at any time"
        ],
        media: [
            { type: 'image' as const, src: "/projects/white_glove/cabin.jpg", alt: "White Glove, the quarantine zone outskirts at night" },
            { type: 'image' as const, src: "/projects/white_glove/map.jpg", alt: "White Glove quarantine zone map" },
            { type: 'image' as const, src: "/projects/white_glove/hunt-on-hill.jpg", alt: "White Glove hunt mission" }
        ],
        technologies: ["Three.js", "JavaScript", "Vite", "WebRTC", "Trystero"]
    }
};
