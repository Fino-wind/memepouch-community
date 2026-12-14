import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_HANT_GUIDES } from "@/app/blog/_lib/i18n/zh-Hant";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh-Hant/turn-screenshots-into-imessage-stickers",
  title: "iPhone 截圖怎麼做成 iMessage 貼圖？10 秒不佔相簿",
  description:
    "教你 10 秒把 iPhone 或 iPad 截圖變成 iMessage 貼圖：預覽裁切後直接分享進 MemePouch 並刪除截圖，相簿零垃圾、完整保留文字不去背。",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "zh_TW",
  languages: cashCowLanguages("turn-screenshots-into-imessage-stickers"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_HANT_GUIDES["turn-screenshots-into-imessage-stickers"]} />;
}
