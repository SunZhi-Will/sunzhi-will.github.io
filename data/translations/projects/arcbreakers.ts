export const arcbreakers = {
    'zh-TW': {
        title: "異能破界 ArcBreakers - 自己組流派的 3D 格鬥",
        description: "瀏覽器直接玩的 3D 一對一格鬥。不是選現成的英雄，而是從技能池挑三個技能，再加一個終極技，組出自己的打法。可以和電腦對打，也能跟朋友同機或連線對戰。",
        category: "遊戲開發",
        achievements: [
            "從 9 個技能與 3 個終極技組出自己的流派",
            "技能之間可以互相搭配，例如先用重力牽引拉住對手再突進",
            "同一台電腦雙人對戰，或用房間代碼連線對戰",
            "連線採用回滾同步，降低網路延遲對手感的影響",
            "支援鍵盤、手把與手機觸控，內建新手教學與練習模式"
        ],
        media: [
            { type: 'image' as const, src: "/projects/arcbreakers/cover.jpg", alt: "異能破界主視覺" },
            { type: 'image' as const, src: "/projects/arcbreakers/title.jpg", alt: "異能破界標題畫面" },
            { type: 'image' as const, src: "/projects/arcbreakers/result.jpg", alt: "異能破界對戰結算畫面" }
        ],
        technologies: ["Three.js", "TypeScript", "Vite", "PeerJS", "Vitest"],
        link: "https://arcbreakers.synvize.com/"
    },
    'en': {
        title: "ArcBreakers - Build-your-own-style 3D Fighter",
        description: "A one-on-one 3D fighter that runs in the browser. Instead of picking a ready-made hero, you choose three skills and one ultimate to build your own style. Fight the computer, share a keyboard with a friend, or play online.",
        category: "Game Development",
        achievements: [
            "Build a style from 9 skills and 3 ultimates",
            "Skills combine, such as pulling an opponent in with gravity before rushing them",
            "Local two-player matches, or online matches with a room code",
            "Rollback netcode to soften the effect of network delay",
            "Keyboard, gamepad, and touch support, with a tutorial and practice mode"
        ],
        media: [
            { type: 'image' as const, src: "/projects/arcbreakers/cover.jpg", alt: "ArcBreakers key art" },
            { type: 'image' as const, src: "/projects/arcbreakers/title.jpg", alt: "ArcBreakers title screen" },
            { type: 'image' as const, src: "/projects/arcbreakers/result.jpg", alt: "ArcBreakers match result screen" }
        ],
        technologies: ["Three.js", "TypeScript", "Vite", "PeerJS", "Vitest"],
        link: "https://arcbreakers.synvize.com/"
    }
};
