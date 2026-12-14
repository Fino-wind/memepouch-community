import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_HANT_GUIDES } from "@/app/blog/_lib/i18n/zh-Hant";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh-Hant/save-stickers-to-camera-roll",
  title: "TikTok 貼圖怎麼存到 iPhone 相簿？（靜態與 GIF）",
  description: "TikTok 沒有儲存按鈕？教你把留言區靜態貼圖與動圖存成高畫質圖片或標準無限循環 .GIF 檔到 iPhone 相簿，無浮水印。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "zh_TW",
  languages: cashCowLanguages("save-stickers-to-camera-roll"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_HANT_GUIDES["save-stickers-to-camera-roll"]} />;
}
