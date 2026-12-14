import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_HANT_GUIDES } from "@/app/blog/_lib/i18n/zh-Hant";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh-Hant/save-tiktok-gifs-to-imessage",
  title: "TikTok 貼圖與 GIF 怎麼存進 iMessage？(2026)",
  description: "TikTok 留言區靜態貼圖與動態 GIF 10 秒匯入 iMessage 教學：保留整圖不去背、不塞爆相簿、最高 50 fps 無浮水印。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "zh_TW",
  languages: cashCowLanguages("save-tiktok-gifs-to-imessage"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_HANT_GUIDES["save-tiktok-gifs-to-imessage"]} />;
}
