export const chronicleRealms = {
    'zh-TW': {
        title: "Chronicle Realms - 一個人也能開團的 AI 跑團",
        description: "AI 當地下城主的單人文字冒險。先挑冒險、建立角色，再用自己的話說出想做的事。規則與骰子由程式處理，AI 只負責理解你的行動和說故事。繁體中文，手機就能玩。",
        category: "AI 開發",
        achievements: [
            "骰子只在伺服器擲，AI 不能決定成敗或竄改數值",
            "角色、戰鬥、法術與狀態依 D&D 5e 的公開規則（SRD 5.1）計算",
            "內建多個原創劇本，包含《失蹤的商隊》與《熄燈的燈塔》",
            "進度保存在雲端，隔天可以接著玩",
            "劇本沒寫到的嘗試也會給難度，讓玩家擲骰決定"
        ],
        media: [
            { type: 'image' as const, src: "/projects/chronicle_realms/cover.jpg", alt: "Chronicle Realms 主視覺" }
        ],
        technologies: ["React", "TypeScript", "vinext", "Cloudflare Workers", "Cloudflare D1", "Workers AI", "Drizzle ORM"],
        link: "https://realms.synvize.com/"
    },
    'en': {
        title: "Chronicle Realms - Solo Tabletop Adventures with an AI Dungeon Master",
        description: "A single-player text adventure with an AI as the dungeon master. Pick an adventure, create a character, and say what you want to do in your own words. Code handles the rules and dice, while the AI only interprets your action and tells the story. In Traditional Chinese, and playable on a phone.",
        category: "AI Development",
        achievements: [
            "Dice are rolled only on the server, so the AI cannot decide outcomes or change numbers",
            "Characters, combat, spells, and conditions follow the open D&D 5e rules (SRD 5.1)",
            "Several original adventures, including The Missing Caravan and The Dark Lighthouse",
            "Progress is saved in the cloud, so you can continue the next day",
            "Actions the script never planned for still get a difficulty and a roll"
        ],
        media: [
            { type: 'image' as const, src: "/projects/chronicle_realms/cover.jpg", alt: "Chronicle Realms key art" }
        ],
        technologies: ["React", "TypeScript", "vinext", "Cloudflare Workers", "Cloudflare D1", "Workers AI", "Drizzle ORM"],
        link: "https://realms.synvize.com/"
    }
};
