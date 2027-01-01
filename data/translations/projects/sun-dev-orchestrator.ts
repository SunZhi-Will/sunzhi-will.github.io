export const sunDevOrchestrator = {
    'zh-TW': {
        title: "Sun Dev Orchestrator - 把工作派給多個 AI 開發工具",
        description: "在自己電腦上執行的派工工具。先選一個專案、預覽 AI 打算做什麼，確認後才執行，做完再看改了哪些地方。",
        category: "AI 開發",
        achievements: [
            "規劃、執行、檢查分成三步，不會直接動手改檔案",
            "可以選擇只預覽，或交給 Codex、OpenCode 執行",
            "限制 AI 能碰的資料夾與指令",
            "報告會先遮掉敏感字串",
            "可以用指令操作，也可以開本機 API"
        ],
        // 倉庫裡沒有畫面截圖，不放圖
        media: [],
        technologies: ["Python", "Codex", "OpenCode"]
    },
    'en': {
        title: "Sun Dev Orchestrator - Hand Work to Several AI Coding Tools",
        description: "A task runner that lives on your own computer. Pick a project, preview what the AI plans to do, run it once you agree, then review what changed.",
        category: "AI Development",
        achievements: [
            "Planning, running, and reviewing are separate steps, so files are never changed right away",
            "Preview only, or hand the work to Codex or OpenCode",
            "Limits which folders and commands the AI can touch",
            "Sensitive strings are masked in reports",
            "Works from the command line or through a local API"
        ],
        // 倉庫裡沒有畫面截圖，不放圖
        media: [],
        technologies: ["Python", "Codex", "OpenCode"]
    }
};
