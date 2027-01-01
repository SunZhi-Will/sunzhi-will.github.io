export const bladeAppraiser = {
    'zh-TW': {
        title: "武器庫 - 十件可以轉動拆解的 3D 武器",
        description: "十件 3D 武器的展示頁，有像素與細緻手繪兩種畫風。點一格打開一件武器，可以轉動、縮放、換配色，有些還能拆開看零件或發動招式。",
        category: "前端開發",
        achievements: [
            "十件武器都有另一個方塊版，由同一份造型自動產生",
            "錦鯉劍有魚繞著刀身游，霜雨會落下劍雨",
            "鶴洲短刀可以出鞘、拆開，再組回去",
            "收著一個分辨真刀與假刀的鑑定小遊戲",
            "其中七件是原創造型，櫻花太刀、大黃蜂與 F-35 來自 aimrdy 的開源專案（MIT 授權）"
        ],
        media: [
            { type: 'image' as const, src: "/projects/blade_appraiser/koi.jpg", alt: "武器庫的錦鯉劍" },
            { type: 'image' as const, src: "/projects/blade_appraiser/rain.jpg", alt: "武器庫的霜雨" },
            { type: 'image' as const, src: "/projects/blade_appraiser/tanto.jpg", alt: "武器庫的鶴洲短刀" }
        ],
        technologies: ["Three.js", "WebGL2", "JavaScript", "Vite"]
    },
    'en': {
        title: "The Armory - Ten 3D Weapons to Turn and Take Apart",
        description: "A showcase of ten 3D weapons in two styles, pixel art and detailed hand-painted looks. Open one to turn it, zoom in, and change its colors. Some can be taken apart or perform a move.",
        category: "Frontend Development",
        achievements: [
            "Every weapon has a second block version generated from the same shape",
            "Fish swim around the Koi Sword, and Frost Rain calls down a shower of blades",
            "The Crane Isle short blade can be drawn, taken apart, and put back together",
            "Includes a small appraisal game about telling a real blade from a fake",
            "Seven are original designs. The sakura tachi, Bumblebee, and F-35 come from aimrdy's open source project (MIT License)"
        ],
        media: [
            { type: 'image' as const, src: "/projects/blade_appraiser/koi.jpg", alt: "Koi Sword from The Armory" },
            { type: 'image' as const, src: "/projects/blade_appraiser/rain.jpg", alt: "Frost Rain from The Armory" },
            { type: 'image' as const, src: "/projects/blade_appraiser/tanto.jpg", alt: "Crane Isle short blade from The Armory" }
        ],
        technologies: ["Three.js", "WebGL2", "JavaScript", "Vite"]
    }
};
