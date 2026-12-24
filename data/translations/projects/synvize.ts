export const synvize = {
    'zh-TW': {
        title: "Synvize 新維境",
        description: "由 Sun 獨立創立與經營的 AI 原生產品公司（籌備中），打造遊戲、瀏覽器擴充、AI 工具與網站。官網是所有作品的入口（Next.js 16 + Tailwind CSS v4，繁中／英雙語），每個專案都標示目前狀態，點一下就能進入，打不開的也會直接標明維護中。",
        category: "AI 開發",
        achievements: [
            "獨立設計、開發並維運公司官網，繁中／英雙語內容同步一致",
            "作品集首頁集中所有公開專案，可依類型篩選，也能用名稱或用途搜尋",
            "專案清單只有一個資料來源，首頁、企業合作頁、介紹頁與 sitemap 都從這裡取資料",
            "Lighthouse CI、Playwright E2E、無障礙（jsx-a11y）與降低動態偏好測試齊備",
            "WebSite／Person 結構化資料、SEO 與 OG 圖自動產生",
            "部署在 Cloudflare Workers：整站輸出成靜態檔，只有聯絡表單與找不到的網址才執行程式"
        ],
        media: [
            { type: 'image' as const, src: "/projects/synvize/home.png", alt: "Synvize 新維境首頁的專案列表" },
        ],
        technologies: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Cloudflare Workers",
            "Zod",
            "Playwright",
        ],
    },
    'en': {
        title: "Synvize",
        description: "An AI-native product company (registration in progress) independently founded and run by Sun, building games, browser extensions, AI tools, and websites. The bilingual site (Next.js 16 + Tailwind CSS v4) is the front door to all of them: every project shows its current status, opens in one click, and is clearly marked when it is under maintenance.",
        category: "AI Development",
        achievements: [
            "Independently designed, built, and operate the company site with synchronized bilingual (zh-TW/en) content",
            "A portfolio home page that gathers every public project, with filters by type and search by name or purpose",
            "One data source feeds the home page, business page, project pages, and sitemap",
            "Full Lighthouse CI, Playwright E2E, accessibility (jsx-a11y), and reduced-motion test coverage",
            "Auto-generated WebSite/Person structured data, SEO metadata, and OG images",
            "Runs on Cloudflare Workers: the site ships as static files, and code only runs for the contact form and unknown URLs"
        ],
        media: [
            { type: 'image' as const, src: "/projects/synvize/home.png", alt: "Project list on the Synvize home page" },
        ],
        technologies: [
            "Next.js 16",
            "React 19",
            "TypeScript",
            "Tailwind CSS v4",
            "Cloudflare Workers",
            "Zod",
            "Playwright",
        ],
    }
};
