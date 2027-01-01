export const gcpBillingGuard = {
    'zh-TW': {
        title: "Google Cloud 帳單防護 - 花費超過門檻就自動煞車",
        description: "有贈金時，帳單上的實付金額可能一直是零，用量卻在增加。這個服務接收 Google Cloud 的預算通知，把「還沒扣贈金的用量」和「真正要付的錢」分開看，超過門檻就縮減資源，必要時解除帳單連結。",
        category: "後端開發",
        achievements: [
            "預設用量達到預算八成，或實付達到 1 元，就縮減資源",
            "實付達到 5 元，就解除帳單連結（金額依通知的幣別計算）",
            "可以送測試通知，只查詢雲端現況，不動任何資源",
            "附巡檢腳本，每天檢查一次，結果用 macOS 通知提醒",
            "正式動作會停機，甚至影響同一帳戶下的所有專案，使用前請先看說明"
        ],
        // 沒有畫面的後端服務，不放圖
        media: [],
        technologies: ["Python", "Flask", "Google Cloud", "Pub/Sub", "Shell"]
    },
    'en': {
        title: "Google Cloud Billing Guard - An Automatic Brake on Cloud Spending",
        description: "With free credits, the amount due can stay at zero while usage keeps growing. This service receives Google Cloud budget notifications, looks at usage before credits and the real amount due separately, scales resources down past a threshold, and unlinks billing when needed.",
        category: "Backend Development",
        achievements: [
            "By default, scales resources down at 80% of the budget or once the amount due reaches 1",
            "Unlinks billing once the amount due reaches 5, in the currency of the notification",
            "Test notifications only query the cloud and change nothing",
            "Includes audit scripts for a daily check with macOS notifications",
            "Real actions can stop services and affect every project on the billing account, so read the guide first"
        ],
        // 沒有畫面的後端服務，不放圖
        media: [],
        technologies: ["Python", "Flask", "Google Cloud", "Pub/Sub", "Shell"]
    }
};
