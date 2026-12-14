import type { LocalizedGuideData } from "../../_components/LocalizedGuideView";
import type { CashCowSlug } from "./hreflang";

export const ZH_HANT_GUIDES: Record<
  Exclude<CashCowSlug, "imessage-stickers-without-auto-cutout">,
  LocalizedGuideData
> = {
  "save-tiktok-gifs-to-imessage": {
    slug: "save-tiktok-gifs-to-imessage",
    href: "/blog/zh-Hant/save-tiktok-gifs-to-imessage",
    lang: "zh-Hant",
    homeLabel: "首頁",
    guidesLabel: "教學",
    breadcrumbLabel: "TikTok 貼圖與 GIF 存進 iMessage",
    updatedLabel: "更新於 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "TikTok 留言貼圖與 GIF 怎麼存進 iMessage？（2026 iPhone 教學）",
    headlineLd: "如何將 TikTok 留言區貼圖與動態 GIF 儲存到 iPhone 的 iMessage 貼圖庫",
    descriptionLd:
      "TikTok 沒有直接匯出到 iMessage 的按鈕？教你 10 秒把 TikTok 靜態迷因與無浮水印動圖存進 MemePouch，不自動去背、不塞爆相簿、最高 50 fps。",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "一句話答案 / 10 秒操作流程",
    directAnswerLead:
      "TikTok 沒有提供匯出貼圖到 iMessage 的功能，而 iOS 內建「加入貼圖」會強制自動去背切掉迷因文字，也不支援一般影片。使用 MemePouch（專為 iPhone 與 iPad 打造的 iMessage 貼圖與 GIF 私人百寶箱）10 秒就能搞定：",
    directAnswerBullets: [
      {
        label: "TikTok 留言區靜態貼圖",
        text: "截圖 → 點左下角預覽裁切 → 分享 → MemePouch → 點「完成 → 刪除截圖」。完整保留文字與背景，截圖完全不進相簿。",
      },
      {
        label: "TikTok 動態貼圖 / GIF（無平台浮水印）",
        text: "使用 iPhone 螢幕錄影（沒有跳動的 TikTok 帳號浮水印）→ 在照片分享給 MemePouch → 剪輯最長 10 秒並開啟 Smart Loop（最高 50 fps）→ 直接從 iMessage 抽屜一鍵傳送。",
      },
    ],
    ctaPrimary: "下載 MemePouch — 免費試用",
    ctaMeta: "iPhone & iPad · iOS 16+ · 無浮水印 · 不自動去背",
    stepsHeading: "4 步驟把 TikTok 貼圖與動圖加入 iMessage",
    steps: [
      {
        name: "截圖靜態迷因，或螢幕錄影動態貼圖",
        text: "靜態貼圖按側邊鍵 + 音量增鍵截圖後，直接點左下角縮圖裁切；動態貼圖改用控制中心的「螢幕錄影」，不僅沒有 TikTok 浮水印，創作者關閉下載時也一樣可用。",
      },
      {
        name: "透過系統分享選單直接送進 MemePouch",
        text: "點選「分享 → MemePouch」。靜態截圖會原汁原味保留完整畫面（接著直接刪除截圖即可，不留相簿垃圾）；影片則自動開啟 GIF 剪輯介面。",
      },
      {
        name: "設定循環動圖（最高 50 fps）",
        text: "拖動起訖滑桿選取 2–4 秒精華（最長 10 秒），保持 Smart Loop 開啟即可自動對齊最滑順的首尾幀，並自動壓在 iMessage 10 MB 附件上限內。",
      },
      {
        name: "在 iMessage 抽屜一鍵發送",
        text: "打開 iMessage 點底部 MemePouch 抽屜即可秒傳，送出後鍵盤自動收合；同時還內建免費 WhatsApp 貼圖包匯出功能。",
      },
    ],
    whyHeading: "為什麼 iPhone 內建貼圖工具不適合 TikTok 迷因？",
    whyParagraphs: [
      "iOS 照片長按的「加入貼圖」強制執行 VisionKit 主體去背且無法關閉，帶字幕的迷因或留言框截圖經常被切得殘缺不全。",
      "此外內建功能只接受原況照片（Live Photo），不支援一般影片與螢幕錄影。MemePouch 完整保留整張畫面與 50 fps 流暢動圖，並支援 100% 離線本機 AI 語意搜尋。",
    ],
    checkerPromo: "想檢查手上的 PNG 貼圖或 GIF 動圖是否超過 iMessage 500 KB / 10 MB 上限？",
    checkerLinkLabel: "立即使用免費瀏覽器本機檢測工具",
    faqHeading: "常見問題",
    faqs: [
      {
        q: "這樣存貼圖會讓 iPhone 相簿塞滿截圖嗎？",
        a: "不會。截圖後直接在左下角預覽裁切 → 分享給 MemePouch → 點右上角「完成 → 刪除截圖」，截圖完全不會寫入相簿。",
      },
      {
        q: "MemePouch 如何計費？會有浮水印或廣告嗎？",
        a: "可免費試用且全程零廣告、零浮水印。若需要無限貼圖庫，可自由選擇一次買斷永久解鎖，或按月／按年訂閱。",
      },
    ],
    bottomTitle: "把刷到的 TikTok 爆笑迷因全部收進你的 iMessage 私人百寶箱。",
    bottomSubtitle: "免費試用 · 無廣告無浮水印 · 支援買斷或訂閱",
    bottomCta: "前往 App Store 下載",
  },

  "save-stickers-to-camera-roll": {
    slug: "save-stickers-to-camera-roll",
    href: "/blog/zh-Hant/save-stickers-to-camera-roll",
    lang: "zh-Hant",
    homeLabel: "首頁",
    guidesLabel: "教學",
    breadcrumbLabel: "TikTok 貼圖存到 iPhone 相簿",
    updatedLabel: "更新於 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "TikTok 貼圖與動圖怎麼存到 iPhone 相簿？（靜態圖與真 GIF）",
    headlineLd: "如何把 TikTok 留言貼圖與動態 GIF 儲存到 iPhone 相簿（相機膠卷）",
    descriptionLd:
      "TikTok 沒有下載貼圖按鈕？教你把靜態貼圖與動態 GIF 乾淨存成高畫質圖片或標準無限循環 .GIF 檔到 iPhone 相簿，無浮水印、最高 50 fps。",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "一句話答案 / 存相簿與存鍵盤一次搞定",
    directAnswerLead:
      "TikTok 留言貼圖沒有儲存按鈕：截圖會讓動圖定格，直接螢幕錄影只會得到笨重的 .MOV 影片。透過 MemePouch 轉成最高 50 fps 無浮水印真 GIF 後，長按「儲存到照片」即可匯出標準 .GIF 到 iPhone 相簿：",
    directAnswerBullets: [
      {
        label: "靜態貼圖",
        text: "截圖裁切 → 分享給 MemePouch（立即可在 iMessage 使用；需要存相簿時在 App 內長按 → 儲存到照片即可無損匯出）。",
      },
      {
        label: "動態貼圖（匯出標準循環 .GIF 到相簿）",
        text: "螢幕錄影動圖 → 分享到 MemePouch 轉為 50 fps Smart Loop 動圖 → 長按 → 儲存到照片（Save to Photos），相簿裡直接出現會動的真 GIF。",
      },
    ],
    ctaPrimary: "下載 MemePouch — 免費試用",
    ctaMeta: "支援真 GIF 匯出至相簿 · 無浮水印 · iOS 16+",
    stepsHeading: "3 步驟把 TikTok 動態貼圖存成相簿真 GIF",
    steps: [
      {
        name: "螢幕錄影捕捉動態貼圖",
        text: "看到 TikTok 留言區會動的貼圖時，下拉控制中心螢幕錄影 3–5 秒。若想去掉四周黑邊，可先在「照片」App 順手裁切畫面。",
      },
      {
        name: "分享給 MemePouch 轉為無浮水印循環 GIF",
        text: "點「分享 → MemePouch」，截取最長 10 秒精華並保留 Smart Loop 自動對齊首尾幀，輸出最高 50 fps 的無浮水印動圖。",
      },
      {
        name: "一鍵匯出至 iPhone 相簿（Save to Photos）",
        text: "在 MemePouch 主畫面長按剛做好的動圖，點選「儲存到照片」，標準無限循環 .GIF 檔就會存入相機膠卷，Discord、X、Instagram 都能直接使用。",
      },
    ],
    whyHeading: "朋友在 iMessage 傳來的貼圖也能輕鬆存進相簿",
    whyParagraphs: [
      "在 iMessage 收到朋友傳來的第三方貼圖或動圖時，點擊系統「儲存至貼圖」常會卡住毫無反應。只要先打開聊天底部的 MemePouch 抽屜，直接把貼圖往下拖進網格即可無損保留動畫，再於 App 內長按「儲存到照片」匯出。",
      "平時將大量迷因收在 MemePouch 獨立貼圖庫，既不弄亂生活相簿，也能用本機離線 AI 語意搜尋一秒找到。",
    ],
    checkerPromo: "想確認匯出的 GIF 真實 FPS、循環標記與檔案容量是否達標？",
    checkerLinkLabel: "開啟免費 GIF 幀率與容量檢測器",
    faqHeading: "常見問題",
    faqs: [
      {
        q: "匯出到相簿的 GIF 能在 Discord、X 或其他 App 播放嗎？",
        a: "可以。匯出的是含無限循環標頭的標準動態 .GIF 檔，支援在相簿預覽與各大支援 GIF 的社群 App 直接傳送。",
      },
      {
        q: "圖片或影片會被上傳到外部伺服器嗎？",
        a: "不會。我們沒有儲存使用者檔案的後端伺服器（no server of ours），所有轉換與 AI 搜尋皆在 iPhone 本機完成。",
      },
    ],
    bottomTitle: "相簿存真 GIF，iMessage 一秒出圖不必翻找。",
    bottomSubtitle: "免費試用 · 無廣告無浮水印 · 支援買斷或訂閱",
    bottomCta: "下載 MemePouch",
  },

  "trim-video-into-looping-gif-sticker": {
    slug: "trim-video-into-looping-gif-sticker",
    href: "/blog/zh-Hant/trim-video-into-looping-gif-sticker",
    lang: "zh-Hant",
    homeLabel: "首頁",
    guidesLabel: "教學",
    breadcrumbLabel: "iPhone 影片轉無浮水印 GIF",
    updatedLabel: "更新於 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "iPhone 影片與螢幕錄影轉無浮水印循環 GIF 教學（最高 50 fps）",
    headlineLd: "在 iPhone 本機把影片、螢幕錄影與原況照片轉成 50 fps 無浮水印循環 GIF 貼圖",
    descriptionLd:
      "免上傳網站、零浮水印：在 iPhone 本機將 MP4、螢幕錄影或原況照片轉為最高 50 fps 滑順循環 GIF，Smart Loop 智慧接縫自動貼合 iMessage 10 MB 限額。",
    imagePath: "/img/video-trim-gif.webp",
    directAnswerBadge: "一句話答案 / 本機 50 fps 無縫循環",
    directAnswerLead:
      "線上網頁工具得上傳私人影片且在手機瀏覽器容易當掉，Apple 捷徑做出的 GIF 接縫又常跳幀。用 MemePouch 在 iPhone 本機就能把任意影片、螢幕錄影或原況照片轉成最高 50 fps 無浮水印循環 GIF：",
    directAnswerBullets: [
      {
        label: "Smart Loop 智慧循環接縫",
        text: "透過 dHash 感知雜湊自動在剪輯點附近尋找最相似的首尾幀銜接；若片段無自然循環點，自動退回 Boomerang 往復播放。",
      },
      {
        label: "7 檔自動降階貼合 10 MB 上限",
        text: "由 50 fps / 600 px 至 10 fps / 200 px 自動偵測，挑選低於 iMessage 10 MB 上限的最高畫質檔位。",
      },
    ],
    ctaPrimary: "免費試用影片轉 GIF",
    ctaMeta: "100% 本機處理 · 最高 50 fps · 零浮水印",
    stepsHeading: "4 步驟在 iPhone 做出流暢循環 GIF",
    steps: [
      {
        name: "匯入影片、螢幕錄影或原況照片",
        text: "在 MemePouch 挑選影片，或直接從「照片」點選「分享 → MemePouch」。原生讀取 HEVC 格式不需漫長轉檔，僅存於 iCloud 的原況照片也會自動下載處理。",
      },
      {
        name: "拖曳時間軸截取精華（最長 10 秒）",
        text: "滑動起訖把手挑出最有梗的 2–4 秒片段（短片可直接點「使用完整片段」），依原片真實比例預覽。",
      },
      {
        name: "選擇循環模式（Smart Loop / Boomerang / 關閉）",
        text: "預設 Smart Loop 自動找出最平滑的銜接點；單向動作可改用 Boomerang 來回播放。",
      },
      {
        name: "建立 GIF 並立即傳送或匯出",
        text: "完成後立刻出現在 iMessage 抽屜，也可長按「儲存到照片」匯出真 GIF，或免費匯出成 WhatsApp 動態貼圖包。",
      },
    ],
    whyHeading: "為什麼本機原生引擎比網頁轉換工具更可靠？",
    whyParagraphs: [
      "在 iPhone Safari 執行網頁端 WASM 轉 GIF 遇到高解析度錄影很容易因記憶體上限閃退，而雲端轉換站會把私密影片上傳至第三方伺服器，轉完還得手動去檔案翻找。",
      "MemePouch 採用 iOS 原生引擎 100% 本機運算（不經過任何我方伺服器），轉好立刻住進你的 iMessage 抽屜，並支援離線 AI 語意搜尋。",
    ],
    checkerPromo: "想檢測現有 GIF 的真實 FPS、總幀數以及是否超出 500 KB / 10 MB 上限？",
    checkerLinkLabel: "立即開啟免費本機 GIF 檢測器",
    faqHeading: "常見問題",
    faqs: [
      {
        q: "為什麼 50 fps 是 GIF 格式的最高上限？",
        a: "GIF89a 標準以 1/100 秒紀錄幀延遲，iOS 與瀏覽器最穩定的最短幀間隔為 2/100 秒（20 ms），正好對應 50 fps。",
      },
      {
        q: "免費試用轉出來的 GIF 會有浮水印嗎？",
        a: "完全不會，全程零浮水印、零廣告。如需無限空間，可選擇一次買斷或月／年訂閱。",
      },
    ],
    bottomTitle: "把手機裡的經典畫面變成 50 fps 無浮水印循環 GIF。",
    bottomSubtitle: "免費試用 · 100% 本機隱私 · 支援買斷或訂閱",
    bottomCta: "下載 MemePouch",
  },

  "turn-screenshots-into-imessage-stickers": {
    slug: "turn-screenshots-into-imessage-stickers",
    href: "/blog/zh-Hant/turn-screenshots-into-imessage-stickers",
    lang: "zh-Hant",
    homeLabel: "首頁",
    guidesLabel: "教學",
    breadcrumbLabel: "截圖做成 iMessage 貼圖",
    updatedLabel: "更新於 2026-12-14",
    updatedDate: "2026-12-14",
    publishedDate: "2026-12-14",
    h1: "iPhone 截圖怎麼做成 iMessage 貼圖？10 秒完成又不佔相簿",
    headlineLd: "如何 10 秒把 iPhone 與 iPad 截圖做成完整畫面的 iMessage 貼圖且不塞爆相簿",
    descriptionLd:
      "對話截圖、脆或 IG 梗圖、電影台詞怎麼快速變成 iMessage 貼圖？截完圖直接在預覽裁切並分享到 MemePouch，刪掉截圖相簿零垃圾、文字完整保留。",
    imagePath: "/img/screenshot-crop-vault.webp",
    directAnswerBadge: "一句話答案 / 10 秒相簿零垃圾流程",
    directAnswerLead:
      "想把 iPhone 或 iPad 上的搞笑對話截圖、社群梗圖或電影台詞變成 iMessage 貼圖，又不想讓相簿塞滿截圖，最快的方法是用 MemePouch（原生支援 iPhone 與 iPad 的私人貼圖百寶箱）：截圖後馬上點左下角縮圖裁切 → 分享 → MemePouch → 點「完成 → 刪除截圖」，10 秒就存進貼圖抽屜且完全不進相簿。如果截圖只有單一寵物或人像且你想去背，系統內建相簿的長按「加入貼圖」也能免費使用。",
    directAnswerBullets: [
      {
        label: "相簿不再塞滿截圖垃圾",
        text: "趁截圖還在左下角浮動預覽時就裁切、匯入並刪除，原本的截圖完全不會存進「照片」相簿。",
      },
      {
        label: "文字、對話框、邊框完整保留",
        text: "完全跳過 Apple 主體偵測去背，就算只有純文字吐槽或雙格迷因也能整張原圖變成貼圖。",
      },
    ],
    ctaPrimary: "免費試用 MemePouch（App Store）",
    ctaMeta: "iPhone & iPad · iOS 16+ · 零廣告 · 支援買斷或訂閱",
    stepsHeading: "3 步驟把截圖秒變 iMessage 貼圖",
    steps: [
      {
        name: "截圖後立刻點左下角預覽縮圖",
        text: "按側邊鍵 + 音量增鍵截圖，趁左下角縮圖還沒消失前點開，拉動四邊裁切到剛好框住想留下的迷因或對話。",
      },
      {
        name: "分享到 MemePouch，接著直接刪除截圖",
        text: "點右上角「分享 → MemePouch」直接匯入，再點「完成 → 刪除截圖」。貼圖已存進私人百寶箱，相簿乾乾淨淨。",
      },
      {
        name: "從 iMessage 抽屜一鍵傳送或貼上訊息泡泡",
        text: "打開任何 iMessage 對話，點下方 MemePouch 圖示一鍵傳送；靜態截圖貼圖一樣能長按拖到對方訊息泡泡上黏貼。",
      },
    ],
    whyHeading: "為什麼用 iPhone 內建相簿做截圖貼圖常常失敗？",
    whyParagraphs: [
      "iOS 內建的「加入貼圖」靠 VisionKit 判斷單一前景主體（例如人臉或寵物）。遇到聊天記錄截圖、純文字迷因或社群留言時，長按往往完全沒反應，或把最重要的字幕直接裁掉。",
      "若相簿裡已經累積一堆迷因截圖，打開 MemePouch 可一次批次匯入最多 30 張（可開啟「匯入後自動移至最近刪除」，享有 30 天緩衝），並透過你自己的私人 iCloud 在 iPhone 與 iPad 間同步，還能 100% 離線用 AI 搜尋找圖。",
    ],
    checkerPromo: "想先檢查手上的截圖或 GIF 是否符合 iMessage 500 KB / 10 MB 限制？",
    checkerLinkLabel: "開啟免費本機貼圖與 GIF 檢測工具",
    faqHeading: "常見問題",
    faqs: [
      {
        q: "為什麼純文字或對話截圖在相簿長按不會出現「加入貼圖」？",
        a: "因為 Apple VisionKit 只在偵測到明確人物或物件時才會顯示「加入貼圖」。直接從截圖預覽點「分享 → MemePouch」，任何截圖都能原封不動做成貼圖。",
      },
      {
        q: "截圖做成的貼圖也能黏在別人的 iMessage 訊息泡泡上嗎？",
        a: "可以。MemePouch 的靜態貼圖採用 Apple 官方 MSSticker API（自動最佳化至 500 KB 以內），長按拖曳就能像系統貼圖一樣黏在訊息泡泡上。",
      },
      {
        q: "MemePouch 需要綁定訂閱嗎？",
        a: "可免費試用，全程零廣告、零浮水印。解鎖無限容量時可自由選擇一次買斷（Lifetime $29.99）或月／年訂閱，沒有惱人的週訂閱陷阱。",
      },
    ],
    bottomTitle: "下一張爆笑截圖，10 秒變成專屬 iMessage 貼圖。",
    bottomSubtitle: "iPhone & iPad 原生支援 · 相簿零垃圾 · 買斷或訂閱任選",
    bottomCta: "下載 MemePouch",
  },
};
