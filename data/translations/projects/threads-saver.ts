export const threadsSaver = {
    'zh-TW': {
        title: "PostVault - 把社群貼文存到自己的電腦",
        buttonText: "Chrome擴充功能",
        description: "Chrome 擴充功能，把 Threads、Instagram、X、TikTok 等社群平台的貼文存到自己的電腦，文字、圖片、影片一次保存。所有處理都在瀏覽器裡完成，不用註冊帳號。原名 Threads Saver。",
        category: "前端開發",
        achievements: [
            "貼文旁多一個下載按鈕，點一下就打包存檔",
            "往下捲動收集多則貼文，一次打包成 ZIP",
            "可存成 Markdown、JSON、HTML、純文字或 CSV",
            "多圖貼文可以合併成一張圖或 PDF",
            "海巡雷達幫忙找出剛發布、還不擁擠的貼文，不會自動留言",
            "單則下載免費，部分批次下載與進階設定需要付費"
        ],
        technologies: [
            "Chrome Extension",
            "TypeScript",
            "JSZip",
            "Manifest V3",
            "CSS3",
            "Webpack",
            "Sharp"
        ],
        media: [
            { type: 'image' as const, src: "/projects/threads_saver/postvault-overview-zh.jpg", alt: "PostVault 介紹圖，列出支援的社群平台與下載視窗" },
            { type: 'image' as const, src: "/projects/threads_saver/postvault-download-zh.jpg", alt: "貼文旁的下載選單，可選全部下載、媒體、影片或批次下載" },
            { type: 'image' as const, src: "/projects/threads_saver/postvault-batch-zh.jpg", alt: "整頁批次下載，每則貼文分開整理再打包成 ZIP" },
            { type: 'image' as const, src: "/projects/threads_saver/postvault-formats-zh.jpg", alt: "五種輸出格式的設定畫面" }
        ],
        link: "https://chromewebstore.google.com/detail/oiagfaepaaonlmebghabgglgbnblialm"
    },
    'en': {
        title: "PostVault - Save Social Posts to Your Own Computer",
        buttonText: "Chrome Extension",
        description: "A Chrome extension that saves posts from Threads, Instagram, X, TikTok, and other social platforms to your own computer, with text, images, and videos together. Everything runs in the browser and no account is needed. Formerly Threads Saver.",
        category: "Frontend Development",
        achievements: [
            "Adds a download button beside each post and packs it up in one click",
            "Collects posts as you scroll and bundles them into one ZIP",
            "Saves as Markdown, JSON, HTML, plain text, or CSV",
            "Merges multi-image posts into a single picture or a PDF",
            "A patrol view finds fresh, uncrowded posts and never comments for you",
            "Single downloads are free, while some bulk downloads and advanced settings are paid"
        ],
        technologies: [
            "Chrome Extension",
            "TypeScript",
            "JSZip",
            "Manifest V3",
            "CSS3",
            "Webpack",
            "Sharp"
        ],
        media: [
            { type: 'image' as const, src: "/projects/threads_saver/postvault-overview-en.jpg", alt: "PostVault overview with supported platforms and the download window" },
            { type: 'image' as const, src: "/projects/threads_saver/postvault-download-en.jpg", alt: "The download menu beside a post" },
            { type: 'image' as const, src: "/projects/threads_saver/postvault-batch-en.jpg", alt: "Bulk download with each post kept separate inside a ZIP" },
            { type: 'image' as const, src: "/projects/threads_saver/postvault-formats-en.jpg", alt: "Settings for the five output formats" }
        ],
        link: "https://chromewebstore.google.com/detail/oiagfaepaaonlmebghabgglgbnblialm"
    }
};
