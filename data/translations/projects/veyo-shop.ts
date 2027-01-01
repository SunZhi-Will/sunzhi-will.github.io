export const veyoShop = {
    'zh-TW': {
        title: "VeyoShop - 電商介面原型",
        description: "用 Next.js 15 製作的電商介面原型，買家可以逛商品、搜尋、加入購物車，賣家也有自己的管理畫面。登入、商品、訂單和付款都是模擬的，資料只存在瀏覽器裡，沒有連接後端，也沒有串接真實金流。",
        category: "全端開發",
        achievements: [
            "商品展示、分類、搜尋與篩選，使用示範商品",
            "購物車內容會存在瀏覽器裡（Zustand）",
            "模擬結帳流程，不會真的付款",
            "訂單與配送狀態畫面，使用示範資料",
            "商品評分與評論畫面，使用示範資料",
            "React Hook Form + Zod 表單驗證"
        ],
        media: [
            { type: 'image' as const, src: "/projects/veyo_shop/home.png", alt: "VeyoShop 首頁" },
            { type: 'image' as const, src: "/projects/veyo_shop/cart.png", alt: "購物車頁面" }
        ],
        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Zustand",
            "React Hook Form",
            "Zod",
            "Lucide React"
        ],
        link: "https://github.com/sunzhi-will/veyo-shop"
    },
    'en': {
        title: "VeyoShop - Online Store Interface Prototype",
        description: "An online store interface prototype built with Next.js 15. Buyers can browse, search, and fill a cart, and sellers have their own management screens. Sign-in, products, orders, and payments are all simulated. Data stays in the browser, with no backend and no real payment processing.",
        category: "Full Stack Development",
        achievements: [
            "Product pages, categories, search, and filters with sample products",
            "Cart contents saved in the browser (Zustand)",
            "Simulated checkout that never takes a real payment",
            "Order and delivery status screens with sample data",
            "Product rating and review screens with sample data",
            "React Hook Form + Zod form validation"
        ],
        media: [
            { type: 'image' as const, src: "/projects/veyo_shop/home.png", alt: "VeyoShop Home" },
            { type: 'image' as const, src: "/projects/veyo_shop/cart.png", alt: "Shopping Cart Page" }
        ],
        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Zustand",
            "React Hook Form",
            "Zod",
            "Lucide React"
        ],
        link: "https://github.com/sunzhi-will/veyo-shop"
    }
};
