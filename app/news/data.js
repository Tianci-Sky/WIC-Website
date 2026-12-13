export const newsItems = [
  {
    slug: 'studio-foundation',
    date: '2026.11.25',
    category: 'STUDIO NOTE',
    title: '確立工作室基本目標',
    summary: 'Wish Contract 開始整理團隊的創作方向與基本目標。',
    paragraphs: [
      'Wish Contract 以兩位核心成員的協作為起點，嘗試把美術設計、技術開發、音樂與遊戲設計連結起來。',
      '我們希望用持續實踐的方式，逐步建立屬於團隊的創作流程，並把想法發展成真正可以被體驗的作品。',
    ],
  },
  {
    slug: 'website-created',
    date: '2026.11.26',
    category: 'WEBSITE UPDATE',
    title: '官方網站開始建立',
    summary: 'Wish Contract 開始建立官方網站，作為作品展示與工作室資訊的入口。',
    paragraphs: [
      '官方網站採用多頁式架構，分別呈現工作室介紹、遊戲作品、創作領域、新聞更新及聯絡方式。',
      '網站會隨著作品與團隊內容逐步完善，成為 Wish Contract 對外分享創作成果的主要平台。',
    ],
  },
  {
    slug: 'brand-identity-update',
    date: '2026.11.28',
    category: 'BRAND IDENTITY',
    title: '整合品牌識別與網站視覺',
    summary: '月亮雲朵主標誌與黑白輔助標誌正式納入網站，並統一使用 WIC 作為品牌簡稱。',
    paragraphs: [
      'Wish Contract 整理了不同用途的品牌標誌：月亮與雲朵的彩色標誌作為主要品牌識別，黑白字標則用於需要單色呈現的場合。',
      '網站視覺延續夢幻紫藍的方向，並逐步建立從明亮的工作室介紹，到較深色的遊戲企劃頁面的視覺層次。品牌簡稱統一為 WIC。',
    ],
  },
  {
    slug: 'phase0-development-planning',
    date: '2026.12.13',
    category: 'DEVELOPMENT NOTE',
    title: '完成 Phase 0 開發規劃與工具鏈驗證',
    summary: '《Glitch Purple》的規格文件、平衡數據表與 backlog 完成，並通過完整的工具鏈驗證。',
    paragraphs: [
      '《Glitch Purple》完成 Phase 0 規劃：把原有藍圖拆分為 20 份規格文件、平衡數據表、6 張流程圖與 140 項以上的 backlog，並建立 Rojo、StyLua、Selene、luau-lsp、Lune 的開發工具鏈。',
      '本階段通過文件結構、繁體中文、文件同步、Luau 語法與 Rojo 建置等驗證。Phase 1 將從 Bootstrap、資料骨架與可測試的垂直切片開始。',
    ],
  },
  {
    slug: 'website-v05-game-pages',
    date: '2026.12.13',
    category: 'WEBSITE UPDATE',
    title: '官方網站 v0.5：遊戲專頁全面升級',
    summary: '《Glitch Purple》從概念介紹改為開發中呈現，新增遊戲特色、開發藍圖與常見問題三個頁面。',
    paragraphs: [
      '本次更新把《Glitch Purple》專頁從概念構思升級為開發中狀態：新增共用子導覽，並加入遊戲特色、開發藍圖與常見問題三個子頁面。',
      '遊戲特色頁整理已定案的玩法方向，包括許願契約、三線戰鬥、疼痛與止痛藥系統、學院六門課程、世界 Codex 與多人玩法；異能與 Boss 內容仍在開發中，確認後會陸續公開。',
      '開發藍圖頁公開 M0 至 M10 的里程碑與垂直切片目標，但不承諾具體日期。網站同步更新 sitemap，並完成桌面與手機版的版面驗證，已完成部署上線。',
    ],
  },
  {
    slug: 'consistency-audit-v05',
    date: '2026.12.14',
    category: 'DEVELOPMENT NOTE',
    title: '文件與網站口徑一致性整理',
    summary: '交叉稽核規格文件與官方網站，統一進度、角色、異能等關鍵敘述，消除前後矛盾。',
    paragraphs: [
      '我們完成了一輪規格文件與官方網站的交叉稽核，並以已定案的設計文件為準，統一多處口徑。開發藍圖狀態重新對齊：Phase 0 文件已完成，程式實作（M1 起）尚未開始，不再標示未經確認的「已完成／進行中」進度。',
      '角色專頁與概覽頁統一為「內容仍在整理、完成後公開」，不再斷言角色設計已完成；異能說明也明確首發為水／火／雷，風／地／光／暗列為後續更新。首頁用語由「概念／規劃中」更新為「開發中」。',
      '同步整理導向不存在的 Devlog 的連結、對齊第一頁與 README 的部署／新聞／路由描述，並修正規格文件中技能升級上限、PvP 地點與分級、教師課表、重生點、精通 XP、Poise 確認等遺留舊值。玩法數值（疼痛、課程、Codex、平台、團隊、品牌、語言）經核對一致，未改動。',
    ],
  },
  {
    slug: 'atmospheric-lighting-v05',
    date: '2026.12.14',
    category: 'WEBSITE UPDATE',
    title: '網站光影質感升級',
    summary: '在不改變既有紫色調的前提下，為首頁與《Glitch Purple》頁面加入內斂的體積光、光暈與行星高光。',
    paragraphs: [
      '這次更新延續網站既有的夢幻紫藍語言，加入一層獨立的氛围光影：柔和的體積光束、擴散光暈、極淡的極光流動，以及緩慢掃過的行星高光。所有效果都維持低透明度、置於內容之後，並遵守系統的減少動態設定。',
      '首頁商標周圍多了溫柔的光暈與光暈呼吸，星球主視覺補上更可信的高光與光環；《Glitch Purple》與各子頁面的深色 hero 則加入若隱若現的光束與天際光感。整體追求華麗但不張揚，讓既有的編輯式排版與視覺層次保持清晰。',
    ],
  },
  {
    slug: 'roman-space-telescope-pixel',
    date: '2026.12.14',
    category: 'STUDIO NOTE',
    title: '我們從太空收到了一個像素',
    summary: 'Wish Contract 正式認領 NASA 南希·格雷斯·羅曼太空望遠鏡首批影像中的一個像素——編號 01501058。',
    paragraphs: [
      '在 NASA 與羅曼太空望遠鏡（Nancy Grace Roman Space Telescope）的「認領一個像素」活動中，Wish Contract 認領了首批影像裡的一顆像素，最新穎的編號是 01501058。證書上寫著：Wish Contract has officially adopted one pixel from Space Telescope’s first images。',
      '它很小，卻承載著更大的圖景——一束由 NASA 捕捉的光，如今交到我們手上。無論落在畫面的哪個位置，它都讓整幅圖像更加完整，也提醒我們：再小的想像，都是宇宙的一部分。',
      '這份紫色的小證明，正好和 Wish Contract 的品牌色不謀而合。我們把它收藏在關於我們頁面，作為工作室旅程裡一個有趣的小里程碑。',
    ],
    image: {
      src: '/certificates/roman-pixel-certificate.webp',
      alt: 'NASA 南希·格雷斯·羅曼太空望遠鏡像素認領證書，Wish Contract 認領編號 01501058',
      caption: 'ROMAN SPACE TELESCOPE · ADOPT A PIXEL · ID 01501058',
    },
  },
];
