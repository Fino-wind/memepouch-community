import type { LocalizedGuideData } from "../../_components/LocalizedGuideView";
import type { CashCowSlug } from "./hreflang";

export const ZH_GUIDES: Record<CashCowSlug, LocalizedGuideData> = {
  "save-tiktok-gifs-to-imessage": {
    slug: "save-tiktok-gifs-to-imessage",
    href: "/blog/zh/save-tiktok-gifs-to-imessage",
    lang: "zh-Hans",
    homeLabel: "首页",
    guidesLabel: "教程",
    breadcrumbLabel: "TikTok 贴纸和动图存到 iMessage",
    updatedLabel: "更新于 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "TikTok 评论区贴纸和动图怎么存到 iMessage？（2026 iPhone 教程）",
    headlineLd: "如何把 TikTok 评论区贴纸和 GIF 动图保存到 iPhone 的 iMessage 贴纸库",
    descriptionLd:
      "TikTok 没有直接存到 iMessage 的按钮？教你 10 秒把 TikTok 评论区静态贴纸和无水印动图导入 MemePouch，不自动抠图、不污染相册、最高 50 fps。",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "一句话答案 / 10 秒实操流",
    directAnswerLead:
      "TikTok 不支持直接导出贴纸到 iMessage，而 iPhone 相册自带的「添加贴纸」会强制抠图切掉配文、且不支持普通视频。用 MemePouch（专为 iPhone 与 iPad 打造的 iMessage 贴纸与 GIF 私人百宝箱）最快 10 秒搞定：",
    directAnswerBullets: [
      {
        label: "TikTok 评论区静态贴纸",
        text: "截屏 → 点左下角预览裁切 → 分享 → MemePouch → 点「完成 → 删除截屏」。保留整图配文不抠图，且截图从头到尾不进相册。",
      },
      {
        label: "TikTok 动态贴纸 / GIF（无平台水印）",
        text: "用 iPhone 录屏（没有跳动的 TikTok 用户名水印）→ 在照片里分享给 MemePouch → 裁剪最长 10 秒并开启 Smart Loop（最高 50 fps）→ 直接在 iMessage 抽屉一键发送。",
      },
    ],
    ctaPrimary: "下载 MemePouch — 免费试用",
    ctaMeta: "iPhone & iPad · iOS 16+ · 无水印 · 不自动抠图",
    stepsHeading: "4 步把 TikTok 贴纸和动图存进 iMessage",
    steps: [
      {
        name: "截屏静态梗图，或录屏动态贴纸",
        text: "遇到评论区静态表情包，按侧边键 + 音量加截屏后立刻点左下角缩略图裁好；遇到动态贴纸或搞笑片段，下拉控制中心开启「屏幕录制」，彻底绕开 TikTok 水印和禁止下载限制。",
      },
      {
        name: "通过系统分享面板直接导入 MemePouch",
        text: "点「分享 → MemePouch」。静态截图会原封不动保留完整画幅与文字（随后可直接删掉截图，不留相册垃圾）；录屏视频会自动唤起 MemePouch 裁剪界面。",
      },
      {
        name: "裁剪循环动图（最高 50 fps）",
        text: "拖动起止滑块截取 2–4 秒精华（最长支持 10 秒），保持 Smart Loop 开启即可用 dHash 感知哈希自动找最顺滑的循环点，自动控制在 iMessage 10 MB 附件上限内。",
      },
      {
        name: "在 iMessage 聊天里一键发出",
        text: "打开 iMessage 点底部 MemePouch 抽屉选中即可发出，键盘会自动收起回到聊天；静态贴纸支持直接拖到对方气泡上贴，还可免费一键导出 WhatsApp 贴纸包。",
      },
    ],
    whyHeading: "为什么 iPhone 自带贴纸工具搞不定 TikTok 表情包？",
    whyParagraphs: [
      "iOS 照片里长按触发的「添加贴纸」底层强制走 VisionKit 主体抠图且没有关闭开关，带文字的梗图、评论区截图经常被切得支离破碎。",
      "另外系统自带贴纸只认实况照片（Live Photo），不支持普通视频或录屏。MemePouch 不仅完整保留画幅与 50 fps 动图，还自带 100% 端侧离线 AI 语义搜索和拼音/文字识别，存几百张也能秒搜。",
    ],
    checkerPromo: "想检测手头的 PNG 贴纸或 GIF 动图有没有超过 iMessage 的 500 KB / 10 MB 限制？",
    checkerLinkLabel: "试试免费浏览器本地检测工具",
    faqHeading: "常见问题",
    faqs: [
      {
        q: "这样导入会把手机相册塞满截图吗？",
        a: "不会。截屏后直接点左下角浮窗裁切 → 分享给 MemePouch → 点右上角「完成 → 删除截屏」，这张截图从头到尾不会进入你的相册。",
      },
      {
        q: "MemePouch 怎么收费？有水印或广告吗？",
        a: "免费试用且全程零广告、零水印。如需无限容量贴纸库，可自由选择一次性买断解锁，或按月/按年订阅，权益完全一致。",
      },
    ],
    bottomTitle: "把刷到的 TikTok 神级表情包全部收进你的私人百宝箱。",
    bottomSubtitle: "免费试用 · 无广告无水印 · 支持买断或订阅",
    bottomCta: "前往 App Store 下载",
  },

  "save-stickers-to-camera-roll": {
    slug: "save-stickers-to-camera-roll",
    href: "/blog/zh/save-stickers-to-camera-roll",
    lang: "zh-Hans",
    homeLabel: "首页",
    guidesLabel: "教程",
    breadcrumbLabel: "TikTok 贴纸存到 iPhone 相册",
    updatedLabel: "更新于 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "TikTok 贴纸和动图怎么存到 iPhone 相册？（静态图与真 GIF）",
    headlineLd: "如何把 TikTok 评论区贴纸和动图保存到 iPhone 相机胶卷（照片 App）",
    descriptionLd:
      "TikTok 评论区没有保存按钮？教你把静态贴纸和动态 GIF 干净存成高清图片或真正的循环 .GIF 文件到 iPhone 相册，无水印、最高 50 fps。",
    imagePath: "/img/full-meme.webp",
    directAnswerBadge: "一句话答案 / 存相册与存键盘两全",
    directAnswerLead:
      "TikTok 评论区贴纸没有下载按钮：截屏会让动图变成死图，直接录屏存进相册只是笨重的 .MOV 视频。用 MemePouch 把动图转成最高 50 fps 无水印真 GIF 后，长按「保存到照片」即可导出标准 .GIF 到 iPhone 相册：",
    directAnswerBullets: [
      {
        label: "静态贴纸",
        text: "截屏裁切 → 分享给 MemePouch（既能在 iMessage 直接发，需要相册副本时在 App 内长按 → 保存到照片即可无损导出）。",
      },
      {
        label: "动态贴纸（导出真正的循环 .GIF 到相册）",
        text: "录屏动图 → 分享到 MemePouch 剪成 50 fps Smart Loop 动图 → 在 MemePouch 内长按 → 保存到照片（Save to Photos），相册里直接出现会动的真 GIF。",
      },
    ],
    ctaPrimary: "下载 MemePouch — 免费试用",
    ctaMeta: "支持真 GIF 导出到相册 · 无水印 · iOS 16+",
    stepsHeading: "把 TikTok 动态贴纸存成相册真 GIF 的 3 个步骤",
    steps: [
      {
        name: "录屏捕捉动态贴纸",
        text: "在 TikTok 评论区看到会动的表情包，下拉控制中心录屏 3–5 秒。如需去掉四周界面杂边，可先在系统「照片」App 里顺手把画面裁干净。",
      },
      {
        name: "分享给 MemePouch 转为无水印循环 GIF",
        text: "点「分享 → MemePouch」，截取精华片段（最长 10 秒），保持 Smart Loop 自动对齐首尾帧，生成最高 50 fps 的无水印真 GIF。",
      },
      {
        name: "一键导出到 iPhone 相册（Save to Photos）",
        text: "回到 MemePouch 主界面长按刚才生成的动图，点击「保存到照片」，标准无限循环 .GIF 文件立刻落入你的 iPhone 相机胶卷，微信/Discord/X/Instagram 都能直接发。",
      },
    ],
    whyHeading: "朋友在 iMessage 发来的贴纸也能顺手存进相册",
    whyParagraphs: [
      "如果你在 iMessage 收到朋友发来的第三方贴纸或动图，长按点系统「保存到贴纸」往往会卡死没反应。只要先打开聊天下方的 MemePouch 抽屉，把贴纸直接往下拖进网格即可无损保留动画，再回到 App 里长按「保存到照片」导出。",
      "平时把上百张表情包养在 MemePouch 独立库里，既不弄乱生活相册，还能用端侧离线 AI 语义搜索和拼音秒找。",
    ],
    checkerPromo: "想确认导出的 GIF 真实帧率（FPS）、循环标记和体积是否达标？",
    checkerLinkLabel: "打开免费 GIF 帧率与体积检测器",
    faqHeading: "常见问题",
    faqs: [
      {
        q: "导出到相册的 GIF 能在 Discord、X 或其他聊天软件里动吗？",
        a: "可以。导出的是带无限循环头的标准动态 .GIF 文件，支持在系统照片预览以及其他支持 GIF 的 App 中直接发送。",
      },
      {
        q: "我的表情包和录屏会上传到你们的服务器吗？",
        a: "不会。我们没有存放用户素材的后端服务器（no server of ours），转换与 AI 搜索全部在 iPhone 本地完成，仅通过你自己的私有 iCloud 可选同步。",
      },
    ],
    bottomTitle: "相册留真 GIF，iMessage 秒发不翻找。",
    bottomSubtitle: "免费试用 · 无广告无水印 · 支持买断或订阅",
    bottomCta: "下载 MemePouch",
  },

  "trim-video-into-looping-gif-sticker": {
    slug: "trim-video-into-looping-gif-sticker",
    href: "/blog/zh/trim-video-into-looping-gif-sticker",
    lang: "zh-Hans",
    homeLabel: "首页",
    guidesLabel: "教程",
    breadcrumbLabel: "iPhone 视频转无水印 GIF",
    updatedLabel: "更新于 2026-12-03",
    updatedDate: "2026-12-03",
    publishedDate: "2026-12-03",
    h1: "iPhone 视频和录屏怎么转无水印循环 GIF？（最高 50 fps）",
    headlineLd: "iPhone 本地将视频、录屏和实况照片转为 50 fps 无水印无缝循环 GIF 贴纸",
    descriptionLd:
      "不用上传网页也不加水印：在 iPhone 本地把 MP4、录屏或实况照片转成最高 50 fps 循环 GIF，dHash 智能接缝自动适配 iMessage 10 MB 限额。",
    imagePath: "/img/video-trim-gif.webp",
    directAnswerBadge: "一句话答案 / 本地 50 fps 无缝循环",
    directAnswerLead:
      "网页在线转换器需要上传隐私视频且在手机浏览器里容易崩，系统快捷指令做出的 GIF 接缝跳帧明显。使用 MemePouch 在 iPhone 本地即可将任意视频、录屏或实况照片转成最高 50 fps 无水印循环 GIF：",
    directAnswerBullets: [
      {
        label: "Smart Loop 感知哈希智能接缝",
        text: "基于 dHash 自动在截取点附近寻找最相似的首尾帧吸附成平滑循环；没有自然循环点的片段自动回退到 Boomerang 往复模式。",
      },
      {
        label: "7 档编码瀑布自动压进 10 MB",
        text: "按 50 fps / 600 px 到 10 fps / 200 px 逐档自动探测，始终取不超过 iMessage 10 MB 上限的最高清档位。",
      },
    ],
    ctaPrimary: "免费试用视频转 GIF",
    ctaMeta: "100% 本机处理 · 最高 50 fps · 零水印",
    stepsHeading: "4 步在 iPhone 上做出顺滑循环 GIF",
    steps: [
      {
        name: "导入视频、录屏或实况照片（Live Photo）",
        text: "在 MemePouch 点选视频，或直接在「照片」里点「分享 → MemePouch」。原生读取 HEVC 编码，无需漫长转码等待；仅在 iCloud 的实况照片也会自动拉取。",
      },
      {
        name: "拖动时间轴选取精华片段（最长 10 秒）",
        text: "拖动起止把手选出最带感的 2–4 秒动作（短片段可一键点「使用完整片段」），预览按原视频真实宽高比实时定位。",
      },
      {
        name: "选择循环模式（Smart Loop / Boomerang / 关闭）",
        text: "默认 Smart Loop 自动匹配最平滑的循环接缝；鬼畜或单向动作可选 Boomerang 往复播放。",
      },
      {
        name: "生成并一键发出或存相册",
        text: "点击生成后立刻进入 iMessage 抽屉可用，也可长按「保存到照片」导出真 GIF，或免费打包成 WhatsApp 动态贴纸包。",
      },
    ],
    whyHeading: "为什么本机原生引擎远胜网页在线工具？",
    whyParagraphs: [
      "手机 Safari 运行网页 WASM 视频转 GIF 在高分辨率或长录屏上容易触发内存限制崩溃，而云端工具要把私人录屏传给陌生服务器，导出后还得去文件/相册里翻找。",
      "MemePouch 纯本机 Swift 引擎毫秒级响应、不经过任何我方服务器，转完直接住进你的 iMessage 表情包百宝箱，并支持离线 AI 语义搜索。",
    ],
    checkerPromo: "想检测已有 GIF 的真实帧率、总帧数和是否超过 500 KB / 10 MB 限制？",
    checkerLinkLabel: "立即使用免费本地 GIF 检测器",
    faqHeading: "常见问题",
    faqs: [
      {
        q: "为什么 50 fps 是 GIF 的最高帧率上限？",
        a: "GIF89a 标准以 1/100 秒（厘秒）记录帧延迟，iOS 与主流浏览器最小稳定帧间隔为 2 厘秒（20 ms），换算下来恰好是 50 fps。",
      },
      {
        q: "免费试用导出的 GIF 会带水印吗？",
        a: "绝不带水印，也没有任何广告。如果需要无限库容量，支持一次性买断或月/年订阅任选。",
      },
    ],
    bottomTitle: "把手机里的名场面变成 50 fps 无水印顺滑 GIF。",
    bottomSubtitle: "免费试用 · 100% 本地隐私 · 支持买断或订阅",
    bottomCta: "下载 MemePouch",
  },
};
