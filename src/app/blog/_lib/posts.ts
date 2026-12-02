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
    href: "/blog/search-imessage-stickers-and-gifs-offline",
    title: "Search iMessage Stickers & GIFs Offline by Mood or Text",
    description:
      "Find the exact reaction among 100+ memes and animated GIFs in your own words 100% offline — inside iMessage or the app, with self-learning phrasing and batch tags.",
    badge: "New · v2.22",
  },
  {
    href: "/blog/best-video-to-gif-apps-iphone-no-watermark",
    title: "Best Video to GIF Apps for iPhone (No Watermark)",
    description:
      "Honest 2026 comparison of the best no-watermark video-to-GIF apps on iPhone: MemePouch (up to 50 fps + Smart Loop + iMessage drawer), GIFit, Apple Shortcuts, ImgPlay, and web converters.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/save-gif-from-x-twitter-to-iphone",
    title: "How to Save a GIF from X (Twitter) on iPhone (2026)",
    description:
      "X converts every GIF to a looping MP4 with no Save GIF button. Screen-record once, share to MemePouch for a 50 fps Smart Loop GIF in iMessage or Camera Roll — no downloader sites or bots.",
    badge: "New · 2026-12-02",
  },
  {
    href: "/blog/save-stickers-and-gifs-from-instagram-to-imessage",
    title: "How to Save Instagram Stickers & GIFs on iPhone (2026)",
    description:
      "Save Instagram Reels comment stickers & DM GIFs to iMessage or Camera Roll in 10s — full frame with no Apple auto-cutout and 50 fps Smart Loop GIFs.",
    badge: "New · 2026-12-02",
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
    badge: "New · 2026-12-02",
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
    badge: "New · 2026-12-02",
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
    title: "Fix Missing or Blank iMessage Stickers (iOS 18 & 26)",
    description:
      "Troubleshoot iMessage stickers disappearing, all stickers gone after an update, or the blank sticker drawer on iOS 17–26. Fix iCloud sync lockups and protect stickers permanently.",
    badge: "Updated · 2026-11-22",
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
    title: "How to Save TikTok Stickers & GIFs to iMessage",
    description:
      "Use any TikTok comment sticker, GIF, or video clip in iMessage permanently: screenshot or screen-record watermark-free, share into MemePouch, trim up to 10 seconds, send in one tap.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/save-stickers-to-camera-roll",
    title: "How to Save TikTok Stickers to Camera Roll (GIFs, 2026)",
    description:
      "No Save button on TikTok? Save comment stickers as crisp photos or real looping GIFs in your iPhone Camera Roll in 10s — full frame, no watermark.",
    badge: "Updated · 2026-11-22",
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
    title: "iMessage Stickers Without Auto-Cutout (Fix Cutoff)",
    description:
      "Apple's Add Sticker causes sticker cutoff, removing meme text, subtitles, and image borders with forced VisionKit cutout. Why iOS does it, why you can't disable it, and how to stop Apple from cutting off your stickers using MemePouch.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/save-sticker-someone-sent-imessage",
    title: "Save Third-Party iMessage Stickers & GIFs (No Cutout)",
    description:
      "Apple's Save to Stickers only keeps native cutouts. Save third-party iMessage stickers & animated GIFs someone sent — full frame, no auto-cutout.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/best-imessage-sticker-apps-compared",
    title: "Best iMessage Sticker Apps (2026 Honest Comparison)",
    description:
      "Three categories of iMessage sticker apps cover the actual landscape: Apple's built-in tool, generic cross-platform sticker makers, and iMessage-native sticker apps. What each does well, what each gets wrong — written by a developer who built one of them.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/why-apple-stickers-cannot-be-saved",
    title: "Why Can't I Save Third-Party iMessage Stickers? (Fix)",
    description:
      "Apple's native cutout stickers save fine, but third-party iMessage stickers hang on Save to Stickers (iOS 17–26 stickersd bug). Why + the 10s drag fix.",
    badge: "Updated · 2026-11-22",
  },
  {
    href: "/blog/turn-screenshots-into-imessage-stickers",
    title: "Turn Screenshots into iMessage Stickers (No Auto-Cutout)",
    description:
      "Apple's long-press \"lift subject\" often clips away the punchline of a meme — the text overlay, the half-cropped hand, the background that IS the joke. Here's how to keep the whole image.",
    badge: "Updated · 2026-11-22",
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
];

/** 按网址取文章；找不到就让构建失败 —— 首页链向一篇已删除的文章不该上线。 */
export function postByHref(href: string): Post {
  const post = POSTS.find((p) => p.href === href);
  if (!post) throw new Error(`blog/_lib/posts: no post at ${href}`);
  return post;
}
