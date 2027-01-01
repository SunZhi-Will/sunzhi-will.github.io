export const studentGames = {
    'zh-TW': {
        title: "我的遊戲起點 - 學生時期的 Unity 遊戲",
        description: "2021 年學生時期做的四款 Unity 遊戲：一份課堂作業、一個 GameJam 作品、一個方塊解謎，還有畢業專題。畫面和程式都很青澀，但關卡編輯器、敵人行為、回合制戰鬥這些後來一直在用的東西，都是從這裡開始學的。",
        category: "遊戲開發",
        achievements: [
            "Tree or Trick（GameJam）：同一台電腦雙人對抗，一人替樹瞄準，另一人混在一群電腦小孩裡搗蛋",
            "希望帝國（畢業專題）：斜角地圖的戰棋遊戲，可以部署角色、輪流行動，也有新手教學",
            "方塊解謎：滾動方塊走到終點，還做了自己的關卡編輯器，把地板排好存成檔案再讀回來玩",
            "2D 射擊（課堂作業）：殭屍有普通、快速和魔王三種，玩家能換槍、立木牆，也能打掉殭屍巢穴"
        ],
        technologies: [
            "Unity",
            "C#",
            "關卡編輯器",
            "回合制戰鬥",
            "2D 遊戲"
        ],
        media: [
            { type: 'image' as const, src: "/projects/student_games/tree-or-trick.png", alt: "Tree or Trick 的主選單畫面與標誌" }
        ]
    },
    'en': {
        title: "Where My Games Began - Student Unity Games",
        description: "Four Unity games from my student days in 2021: a class assignment, a game jam entry, a block puzzle, and a graduation project. They are rough, but level editors, enemy behavior, and turn-based combat all started here and stayed with me.",
        category: "Game Development",
        achievements: [
            "Tree or Trick (game jam): two players on one computer, one aiming for the tree, the other hiding among computer-controlled kids",
            "Spero Empire (graduation project): an isometric tactics game with unit deployment, turns, and a tutorial",
            "Block puzzle: roll a block to the goal, with a level editor that saves floor layouts to a file and loads them back",
            "2D shooter (class assignment): normal, fast, and boss zombies, two guns, wooden walls, and nests you can destroy"
        ],
        technologies: [
            "Unity",
            "C#",
            "Level Editor",
            "Turn-based Combat",
            "2D Games"
        ],
        media: [
            { type: 'image' as const, src: "/projects/student_games/tree-or-trick.png", alt: "Main menu art and logo of Tree or Trick" }
        ]
    }
};
