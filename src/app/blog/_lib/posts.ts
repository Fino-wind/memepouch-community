// 所有博客文章的卡片文字（标题、简介），顺序就是 /blog 列出来的顺序。只有这一份：
// /blog 列表和首页「指南」区都从这里读，改标题一处生效。改这里会改变那两页的内容，
// 所以 sitemap.ts 给 / 和 /blog 算 lastmod 时也把这个文件算进去。

export type Post = {
  href: string;
  title: string;
  description: string;
  badge?: string;
  lang?: string;
  cta?: string;
};

export const POSTS: Post[] = [
  {
    href: "/blog/best-imessage-sticker-maker-for-ipad",
    title: "Best iMessage Sticker Maker for iPad (2026 Guide)",
    description:
      "Native iPad iMessage sticker & GIF maker with Split View, Stage Manager, full-frame memes, 50 fps GIFs, offline AI search, and private iCloud sync.",
    badge: "New · 2026-12-14",
  },
  {
    href: "/blog/best-iphone-sticker-app-no-weekly-subscription",
    title: "Best iPhone Sticker App Without Weekly Subscriptions",
    description:
      "Tired of $7.99/week sticker apps? Compare MemePouch ($29.99 Lifetime one-time unlock or $3.99/mo · $11.99/yr) against weekly subscription traps on iPhone.",
    badge: "New · 2026-12-14",
  },
  {
    href: "/blog/compress-gif-for-imessage-under-10mb-iphone",
    title: "Compress a GIF for iMessage Under 10 MB on iPhone",
    description:
      "GIF too big or freezing in iMessage? Check Apple's 500 KB vs 10 MB limits in our free browser tool and auto-size 50 fps GIFs on iPhone without watermarks.",
    badge: "New · 2026-12-14",
  },
  {
    href: "/blog/save-snapchat-stickers-and-gifs-to-imessage",
    title: "How to Save Snapchat Stickers & GIFs to iMessage",
    description:
      "Save Snapchat chat stickers, custom cutouts, and looping Snap reactions to iMessage and Camera Roll on iPhone — full frame, up to 50 fps, no watermark.",
    badge: "New · 2026-12-14",
  },
  {
    href: "/blog/save-telegram-stickers-to-imessage-iphone",
    title: "How to Save Telegram Stickers to iMessage on iPhone",
    description:
      "Move static WebP, animated video stickers, and Telegram GIFs to iMessage on iPhone & iPad — transparent PNGs intact, 50 fps GIFs, no watermark.",
    badge: "New · 2026-12-14",
  },
  {
    href: "/blog/why-imessage-gifs-stop-moving-send-as-still-image",
    title: "Why Do GIFs Stop Moving in iMessage? (500KB vs 10MB)",
    description:
      "GIF freezing in iMessage? Learn Apple's 500 KB MSSticker cap vs 10 MB attachment limit, iOS 18+ .heics delivery, and how to fix it on iPhone & iPad.",
    badge: "Updated · 2026-12-14",
  },
  {
    href: "/blog/search-imessage-stickers-and-gifs-offline",
    title: "Search iMessage Stickers & GIFs Offline by Mood or Text",
    description:
      "Find the exact reaction among 100+ memes and animated GIFs in your own words 100% offline — inside iMessage or the app, with self-learning phrasing and batch tags.",
    badge: "Offline AI",
  },
  {
    href: "/blog/best-video-to-gif-apps-iphone-no-watermark",
    title: "Best Video to GIF Apps for iPhone (No Watermark, 2026)",
    description:
      "Compare the best no-watermark video-to-GIF apps on iPhone: MemePouch (50 fps + Smart Loop + iMessage drawer), GIFit, Apple Shortcuts, ImgPlay & web tools.",
    badge: "Updated · 2026-12-14",
  },
  {
    href: "/blog/sticker-ly-alternative-for-imessage",
    title: "Best Sticker.ly Alternative for iMessage (2026)",
    description:
      "Honest comparison of Sticker.ly vs MemePouch for iPhone iMessage users: private ad-free vault, full-frame screenshots, drag-saving friends' stickers, 50 fps GIFs, and free WhatsApp export.",
    badge: "New · 2026-12-03",
  },
  {
    href: "/blog/gifit-alternative-iphone-imessage",
    title: "Best GIFit Alternative for iPhone & iMessage (2026)",
    description:
      "Love GIFit's no-watermark exports, but want an iMessage keyboard drawer, perceptual Smart Loop, 50 fps auto-sizing under 10 MB, and offline AI search? Compare MemePouch vs GIFit.",
    badge: "New · 2026-12-03",
  },
  {
    href: "/blog/giphy-alternative-save-own-gifs-imessage",
    title: "Best GIPHY Alternative for Personal iMessage GIFs",
    description:
      "Stop re-searching GIPHY or losing favorite GIFs to takedowns. Paste from GIPHY, turn clips into 50 fps GIFs, and search your private vault 100% offline inside iMessage.",
    badge: "New · 2026-12-03",
  },
  {
    href: "/blog/save-gif-from-x-twitter-to-iphone",
    title: "How to Save a GIF from X on iPhone (2026)",
    description:
      "X converts every GIF to a looping MP4 with no Save GIF button. Screen-record once, share to MemePouch for a 50 fps Smart Loop GIF in iMessage or Camera Roll — no downloader sites or bots.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/save-stickers-and-gifs-from-instagram-to-imessage",
    title: "Save & Download Instagram Comment Stickers & GIFs (2026)",
    description:
      "Instagram has no Download button for Reels comment stickers or DM GIFs. Save static memes & 50 fps looping GIFs to iPhone Camera Roll or iMessage in 10s.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/save-gifs-from-youtube-comments-to-imessage",
    title: "How to Save GIFs from YouTube Comments on iPhone (2026)",
    description:
      "Capture moving GIFs from YouTube comment threads or Shorts moments as 50 fps Smart Loop GIFs for iMessage and Camera Roll — no web converters or watermarks.",
    badge: "New · 2026-12-02",
  },
  {
    href: "/blog/save-gifs-and-memes-from-reddit-to-iphone",
    title: "How to Save a GIF from Reddit on iPhone (2026)",
    description:
      "Reddit hosts post GIFs as v.redd.it MP4s and has no Save button for comment GIFs. Save any Reddit GIF or meme cleanly to iMessage & Camera Roll — up to 50 fps, no watermark.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/save-discord-gifs-and-stickers-to-imessage",
    title: "How to Save Discord GIFs & Stickers to iMessage (2026)",
    description:
      "Discord favorites and server stickers stay trapped inside Discord. Bring animated Discord GIFs, Nitro stickers & transparent emotes to iMessage with custom tags & offline search.",
    badge: "New · 2026-12-02",
  },
  {
    href: "/blog/save-gifs-from-pinterest-to-iphone",
    title: "How to Save a GIF from Pinterest on iPhone (2026)",
    description:
      "Pinterest turns animated GIF Pins into frozen photos or video Pins. Save real 50 fps looping Pinterest GIFs to Camera Roll & iMessage on iPhone — no downloader sites.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/how-to-save-transparent-stickers-in-imessage",
    title: "Save Transparent iMessage Stickers (No White Box)",
    description:
      "Keep transparent PNG stickers clean in iMessage without Apple's forced white background box or bad auto-cutout edges. Respects true RGBA alpha channels on iOS 16–26.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/turn-video-into-animated-gif-stickers-ios-18",
    title: "Turn a Video into a Moving Sticker on iPhone (iOS 26)",
    description:
      "Convert any MP4 video or screen recording into a looping iMessage animated sticker on iOS 16–26. Bypass the Live Photo restriction with built-in trimming via Messages' 10 MB pipeline.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/fix-stickers-missing-in-imessage-drawer-bug",
    title: "Stickers Disappeared on iPhone? Get Them Back (iOS 26)",
    description:
      "How to get disappeared iMessage stickers back on iPhone & iPad (iOS 18–26): 3-step Apple cache reset to recover your tray + an isolated backup vault.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/make-whatsapp-stickers-iphone",
    title: "Make WhatsApp Stickers on iPhone (Static & GIF)",
    description:
      "WhatsApp has no built-in way to turn your own photos and GIFs into stickers. Import your memes into MemePouch once, pick 3–30, tap Add — full frame, no watermark, GIFs become animated WhatsApp stickers, and the same library works in iMessage too.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/zh-Hant/make-whatsapp-stickers-iphone",
    title: "iPhone 怎麼自製 WhatsApp 貼圖?用自己的迷因做貼圖包",
    description:
      "WhatsApp 沒有內建自製貼圖功能。把迷因匯入 MemePouch 一次,選 3-30 張按加入——完整畫面、無浮水印、GIF 變動態貼圖,同一批貼圖 iMessage 也能用。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
  {
    href: "/blog/zh/make-whatsapp-stickers-iphone",
    title: "iPhone 怎么自制 WhatsApp 贴纸?用自己的表情包做贴纸包",
    description:
      "WhatsApp 没有内置自制贴纸功能。把表情包导入 MemePouch 一次,选 3-30 张点添加——完整画面、无水印、GIF 变动态贴纸,同一批贴纸 iMessage 也能用。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  {
    href: "/blog/zh-Hant/save-imessage-sticker-friend",
    title: "朋友傳的 iMessage 貼圖怎麼存?",
    description:
      "iMessage 收到一張超好笑的貼圖，長按點「儲存至貼圖」會卡住沒反應——這是 Apple 系統 Bug，不是你操作錯了。本文講清楚背後原理，以及先打開抽屜、直接拖入抽屜的真正可用操作步驟。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
  {
    href: "/blog/zh/save-imessage-sticker-friend",
    title: "朋友发的 iMessage 贴纸怎么保存?",
    description:
      "iMessage 里收到一张超好笑的贴纸，长按点「保存到贴纸」会卡住没反应——这是 Apple 系统 Bug，不是你操作错了。本文讲清楚背后原理，以及先打开抽屉、直接拖入抽屉的真正可用操作步骤。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  {
    href: "/blog/zh-Hant/imessage-stickers-without-auto-cutout",
    title: "不自動去背的 iMessage 貼圖：保留整張原圖",
    description:
      "Apple 的「加入貼圖」會自動把背景摳掉，毀掉迷因的字、手、反應臉。為什麼 iOS 一定要去背、為什麼沒有設定可關，以及保留整張原圖的 iMessage 貼圖做法。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
  {
    href: "/blog/zh/imessage-stickers-without-auto-cutout",
    title: "不自动去背的 iMessage 贴纸：保留整张原图",
    description:
      "Apple 的「添加贴纸」会自动把背景抠掉，毁掉表情包的字、手、反应脸。为什么 iOS 一定要抠图、为什么没有设置可关，以及保留整张原图的 iMessage 贴纸做法。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  {
    href: "/blog/save-tiktok-gifs-to-imessage",
    title: "How to Save TikTok Stickers & GIFs to iMessage (2026)",
    description:
      "Use any TikTok comment sticker or animated GIF directly inside iMessage: 10s full-frame import with zero auto-cutout and 50 fps no-watermark Smart Loop.",
    badge: "Updated · 2026-12-14",
  },
  {
    href: "/blog/save-stickers-to-camera-roll",
    title: "Save TikTok Stickers to Phone & Camera Roll (GIFs, 2026)",
    description:
      "No Save button on TikTok? Save comment stickers to your iPhone or Camera Roll as crisp photos or real 50 fps looping GIFs — full frame, zero watermark.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/import-stickers-five-ways",
    title: "5 Ways to Import iMessage Stickers on iPhone",
    description:
      "Every input path: multi-select up to 30 from Photos, one-tap paste from clipboard, Share Sheet from any app (including the video handoff to the trim view), drag-drop into the main app, and drag-import from an iMessage chat to save stickers your friends sent you.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/auto-delete-photos-after-sticker-import",
    title: "Auto-Delete Original Photos After Sticker Import",
    description:
      "MemePouch's optional Auto-delete setting removes the source meme from Photos the moment it's a sticker — so your camera roll stays photos of your life, not a junk drawer. Routes through iOS's Recently Deleted (30-day grace period), handles iCloud, skips read-only Shared Library items.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/live-photo-to-gif-sticker",
    title: "Live Photo to Looping GIF Sticker on iPhone",
    description:
      "Live Photos are already 1.5–3 s of motion — ideal sticker material. How MemePouch converts them with one tap (or trim first), handles iCloud-only Live Photos automatically, runs Smart loop on the paired motion video, and how this compares to Apple's Live Stickers (cutout-forced vs full-frame).",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/trim-video-into-looping-gif-sticker",
    title: "Turn a Video into a Looping GIF on iPhone (50 fps)",
    description:
      'Turn any video or screen recording into a looping GIF on iPhone with no watermark — up to 50 fps. Smart loop finds the cleanest seam with dHash, with Boomerang fallback and instant iMessage keyboard access.',
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/organize-imessage-sticker-library",
    title: "Organize Your iMessage Sticker Library (AI Search, Tags & Pin)",
    description:
      "Find 100+ stickers in seconds: 100% offline AI semantic search, custom & batch tags, auto usage sorting, up to 30 categories, pin to top, Images vs GIF filter, and SHA-256 dedup.",
    badge: "Updated · 2026-11-25",
  },
  {
    href: "/blog/imessage-stickers-without-auto-cutout",
    title: "How to Make an iPhone Sticker Without Auto-Cutout",
    description:
      "Keep the whole picture, meme text, and borders in iMessage without Apple's forced VisionKit subject cutout or white background boxes.",
    badge: "Updated · 2026-12-14",
  },
  {
    href: "/blog/save-sticker-someone-sent-imessage",
    title: "Save a Friend's iMessage Sticker (Even When Save Hangs)",
    description:
      "Apple's Save to Stickers hangs on third-party & animated stickers. Drag any friend's sticker straight into MemePouch in 10s — full frame, no cutout.",
    badge: "Updated · 2026-12-15",
  },
  {
    href: "/blog/best-imessage-sticker-apps-compared",
    title: "Best iMessage Sticker Apps for iPhone & iPad (2026)",
    description:
      "Compare Apple Photos, MemePouch (native iPhone & iPad, $29.99 Lifetime option), Sticker.ly, and Sticker Maker Studio across cutout, drag-save, GIFs & pricing.",
    badge: "Updated · 2026-12-14",
  },
  {
    href: "/blog/why-apple-stickers-cannot-be-saved",
    title: "Why Save to Stickers Hangs in iMessage (iOS 17–26 Bug)",
    description:
      "Apple's native cutouts save fine, but third-party iMessage stickers hang on Save to Stickers (stickersd XPC bug). Why it stalls + the 10s MemePouch drag fix.",
    badge: "Updated · 2026-12-14",
  },
  {
    href: "/blog/turn-screenshots-into-imessage-stickers",
    title: "Make iPhone Stickers from Screenshots (Full Image, 2026)",
    description:
      "Can you make stickers from screenshots on iPhone without Apple cutting off text? Crop in preview, Share → MemePouch, Delete Screenshot — full frame in 10s.",
    badge: "Updated · 2026-12-17",
  },
  {
    href: "/blog/make-gif-stickers-for-imessage",
    title: "Make GIF Stickers for iMessage (Video & Live Photo)",
    description:
      "iMessage doesn't ship a way to turn arbitrary videos into GIF stickers. This guide covers the 30-second flow with MemePouch — up to 10 seconds long, full quality, with or without a Live Photo source.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/turn-photos-into-imessage-stickers",
    title: "Turn Photos into iMessage Stickers (2026 Guide)",
    description:
      "A walkthrough of making custom iMessage stickers from your photos, GIFs, and short videos with MemePouch — plus how to drag stickers others send you into your own library.",
    badge: "Updated · 2026-11-22",
  },
  // ── Español (es) ──
  {
    href: "/blog/es/save-tiktok-gifs-to-imessage",
    title: "Cómo guardar stickers de TikTok en iMessage (iPhone)",
    description:
      "Guarda stickers de comentarios y GIFs de TikTok en iMessage en 10 segundos sin recorte automático ni marca de agua (hasta 50 fps).",
    badge: "Español",
    lang: "es",
    cta: "Leer guía",
  },
  {
    href: "/blog/es/save-stickers-to-camera-roll",
    title: "Guardar stickers de TikTok en el carrete del iPhone",
    description:
      "TikTok no tiene botón de guardar: aprende a guardar stickers fijos y GIFs reales en bucle en el carrete de tu iPhone sin marca de agua.",
    badge: "Español",
    lang: "es",
    cta: "Leer guía",
  },
  {
    href: "/blog/es/trim-video-into-looping-gif-sticker",
    title: "Convertir video a GIF en iPhone sin marca de agua",
    description:
      "Convierte videos, Live Photos y grabaciones de pantalla en GIFs fluidos hasta 50 fps en iPhone con Smart Loop 100% local.",
    badge: "Español",
    lang: "es",
    cta: "Leer guía",
  },
  {
    href: "/blog/es/turn-screenshots-into-imessage-stickers",
    title: "Cómo convertir capturas en stickers de iMessage (2026)",
    description:
      "Convierte cualquier captura de pantalla en un sticker de iMessage en 10 segundos sin recorte automático y sin llenar tu carrete.",
    badge: "Español",
    lang: "es",
    cta: "Leer guía",
  },
  {
    href: "/blog/es/imessage-stickers-without-auto-cutout",
    title: "Stickers de iMessage sin recorte automático (iPhone)",
    description:
      "Conserva la imagen completa, textos y bordes en tus stickers de iMessage sin que Apple recorte el fondo automáticamente.",
    badge: "Español",
    lang: "es",
    cta: "Leer guía",
  },
  // ── Português (pt-BR) ──
  {
    href: "/blog/pt-BR/save-tiktok-gifs-to-imessage",
    title: "Como salvar figurinhas do TikTok no iMessage (2026)",
    description:
      "Salve figurinhas de comentários e GIFs do TikTok no iMessage em 10 segundos sem recorte automático nem marca d'água (até 50 fps).",
    badge: "Português",
    lang: "pt-BR",
    cta: "Ler guia",
  },
  {
    href: "/blog/pt-BR/save-stickers-to-camera-roll",
    title: "Salvar figurinhas do TikTok na galeria do iPhone",
    description:
      "Sem botão de download no TikTok? Salve figurinhas fixas e GIFs reais em loop no Rolo da Câmera do iPhone sem marca d'água.",
    badge: "Português",
    lang: "pt-BR",
    cta: "Ler guia",
  },
  {
    href: "/blog/pt-BR/trim-video-into-looping-gif-sticker",
    title: "Transformar vídeo em GIF no iPhone sem marca d'água",
    description:
      "Converta vídeos, gravações de tela e Live Photos em GIFs até 50 fps no iPhone sem marca d'água com Smart Loop local.",
    badge: "Português",
    lang: "pt-BR",
    cta: "Ler guia",
  },
  {
    href: "/blog/pt-BR/turn-screenshots-into-imessage-stickers",
    title: "Como transformar print em figurinha no iMessage (2026)",
    description:
      "Transforme qualquer print de tela em figurinha no iMessage em 10 segundos sem recorte automático e sem bagunçar sua galeria.",
    badge: "Português",
    lang: "pt-BR",
    cta: "Ler guia",
  },
  {
    href: "/blog/pt-BR/imessage-stickers-without-auto-cutout",
    title: "Criar figurinha no iPhone sem recorte automático (2026)",
    description:
      "Mantenha a imagem inteira, legendas e bordas nas figurinhas do iMessage sem o recorte automático forçado do iOS.",
    badge: "Português",
    lang: "pt-BR",
    cta: "Ler guia",
  },
  // ── 日本語 (ja) ──
  {
    href: "/blog/ja/save-tiktok-gifs-to-imessage",
    title: "TikTokステッカー・GIFをiMessageに保存する方法",
    description:
      "TikTokのコメントステッカーや動くGIFを自動切り抜き・透かしなしで10秒保存。最大50fps対応のiPhone向け手順。",
    badge: "日本語",
    lang: "ja",
    cta: "記事を読む",
  },
  {
    href: "/blog/ja/save-stickers-to-camera-roll",
    title: "TikTokステッカーをカメラロールに保存する方法",
    description:
      "保存ボタンがないTikTokステッカーをiPhoneの写真アプリに高画質画像や本物のループGIFとして保存する手順。",
    badge: "日本語",
    lang: "ja",
    cta: "記事を読む",
  },
  {
    href: "/blog/ja/trim-video-into-looping-gif-sticker",
    title: "iPhoneで動画を透かしなしGIFに変換する方法",
    description:
      "iPhoneの動画・画面収録・Live Photosを透かしなしで最大50fpsの滑らかなループGIFに変換。Smart Loop対応。",
    badge: "日本語",
    lang: "ja",
    cta: "記事を読む",
  },
  {
    href: "/blog/ja/turn-screenshots-into-imessage-stickers",
    title: "スクショをiMessageステッカーにする方法（10秒・写真整理不要）",
    description:
      "画面のスクショを切り抜いて10秒でiMessageステッカー化。自動切り抜きなし・写真アプリを散らかさず保存。",
    badge: "日本語",
    lang: "ja",
    cta: "記事を読む",
  },
  {
    href: "/blog/ja/imessage-stickers-without-auto-cutout",
    title: "iPhoneステッカーを自動切り抜きなしで作る方法（画像そのまま）",
    description:
      "iOS標準の自動切り抜きで文字や背景が消える悩みを解決。画像全体そのままをiMessageステッカーにする手順。",
    badge: "日本語",
    lang: "ja",
    cta: "記事を読む",
  },
  // ── 한국어 (ko) ──
  {
    href: "/blog/ko/save-tiktok-gifs-to-imessage",
    title: "아이폰 틱톡 스티커·GIF 아이메시지 저장 방법",
    description:
      "틱톡 댓글 스티커와 움직이는 GIF를 자동 누끼·워터마크 없이 10초 만에 아이메시지에 저장하는 방법 (최대 50fps).",
    badge: "한국어",
    lang: "ko",
    cta: "가이드 읽기",
  },
  {
    href: "/blog/ko/save-stickers-to-camera-roll",
    title: "틱톡 스티커 아이폰 사진첩 저장 방법 (이미지·GIF)",
    description:
      "저장 버튼이 없는 틱톡 스티커를 아이폰 카메라 롤에 선명한 사진 또는 진짜 반복 GIF 파일로 저장하는 방법.",
    badge: "한국어",
    lang: "ko",
    cta: "가이드 읽기",
  },
  {
    href: "/blog/ko/trim-video-into-looping-gif-sticker",
    title: "아이폰 동영상 워터마크 없이 GIF 변환 방법 (50fps)",
    description:
      "아이폰 동영상·화면 기록·Live Photo를 워터마크 없이 최대 50fps 루프 GIF로 변환 (Smart Loop 자동 보정).",
    badge: "한국어",
    lang: "ko",
    cta: "가이드 읽기",
  },
  {
    href: "/blog/ko/turn-screenshots-into-imessage-stickers",
    title: "아이폰 스크린샷 아이메시지 스티커 만들기 (10초 완성)",
    description:
      "화면 캡처 후 10초 만에 자동 누끼 없이 아이메시지 스티커로 저장하고 사진첩까지 깔끔하게 유지하는 방법.",
    badge: "한국어",
    lang: "ko",
    cta: "가이드 읽기",
  },
  {
    href: "/blog/ko/imessage-stickers-without-auto-cutout",
    title: "아이폰 스티커 자동 누끼 없이 원본 그대로 만드는 법",
    description:
      "애플 기본 스티커의 강제 배경 제거로 밈 자막이 잘리는 문제를 해결하고 원본 화면 전체를 그대로 저장하는 방법.",
    badge: "한국어",
    lang: "ko",
    cta: "가이드 읽기",
  },
  // ── 简体中文现金牛补齐 (zh-Hans) ──
  {
    href: "/blog/zh/save-tiktok-gifs-to-imessage",
    title: "TikTok 贴纸和动图怎么存到 iMessage？(2026)",
    description:
      "TikTok 评论区静态贴纸和动态 GIF 10 秒导入 iMessage 教程：保留整图不抠图、不污染相册、最高 50 fps 无水印。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  {
    href: "/blog/zh/save-stickers-to-camera-roll",
    title: "TikTok 贴纸怎么存到 iPhone 相册？（静态与 GIF）",
    description:
      "TikTok 没有保存按钮？教你把评论区静态贴纸和动图存成高清图片或真正的循环 .GIF 文件到 iPhone 相册，无水印。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  {
    href: "/blog/zh/trim-video-into-looping-gif-sticker",
    title: "iPhone 视频转无水印循环 GIF 教程（最高 50 fps）",
    description:
      "在 iPhone 本地把视频、录屏或实况照片转成最高 50 fps 无水印循环 GIF，dHash 智能接缝自动适配 iMessage 10 MB 限额。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  {
    href: "/blog/zh/turn-screenshots-into-imessage-stickers",
    title: "iPhone 截图怎么做成 iMessage 贴纸？10 秒不占相册",
    description:
      "截屏预览裁切 → 分享进 MemePouch → 直接删除截图，10 秒把屏幕上任何画面变成完整不抠图的 iMessage 贴纸。",
    badge: "简体中文",
    lang: "zh-Hans",
    cta: "阅读文章",
  },
  // ── 繁體中文現金牛補齊 (zh-Hant) ──
  {
    href: "/blog/zh-Hant/save-tiktok-gifs-to-imessage",
    title: "TikTok 貼圖與 GIF 怎麼存進 iMessage？(2026)",
    description:
      "TikTok 留言區靜態貼圖與動態 GIF 10 秒匯入 iMessage 教學：保留整圖不去背、不塞爆相簿、最高 50 fps 無浮水印。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
  {
    href: "/blog/zh-Hant/save-stickers-to-camera-roll",
    title: "TikTok 貼圖怎麼存到 iPhone 相簿？（靜態與 GIF）",
    description:
      "TikTok 沒有儲存按鈕？教你把留言區靜態貼圖與動圖存成高畫質圖片或標準無限循環 .GIF 檔到 iPhone 相簿，無浮水印。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
  {
    href: "/blog/zh-Hant/trim-video-into-looping-gif-sticker",
    title: "iPhone 影片轉無浮水印循環 GIF 教學（最高 50 fps）",
    description:
      "在 iPhone 本機將影片、螢幕錄影或原況照片轉為最高 50 fps 無浮水印循環 GIF，Smart Loop 自動對齊接縫並符合 10 MB 上限。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
  {
    href: "/blog/zh-Hant/turn-screenshots-into-imessage-stickers",
    title: "iPhone 截圖怎麼做成 iMessage 貼圖？10 秒不佔相簿",
    description:
      "截圖預覽裁切 → 分享至 MemePouch → 直接刪除截圖，10 秒把螢幕上任何畫面變成完整不去背的 iMessage 貼圖。",
    badge: "繁體中文",
    lang: "zh-Hant",
    cta: "閱讀文章",
  },
];

/** 按网址取文章；找不到就让构建失败 —— 首页链向一篇已删除的文章不该上线。 */
export function postByHref(href: string): Post {
  const post = POSTS.find((p) => p.href === href);
  if (!post) throw new Error(`blog/_lib/posts: no post at ${href}`);
  return post;
}
