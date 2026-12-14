import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_GUIDES } from "@/app/blog/_lib/i18n/zh";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh/trim-video-into-looping-gif-sticker",
  title: "iPhone 视频转无水印循环 GIF 教程（最高 50 fps）",
  description: "在 iPhone 本地把视频、录屏或实况照片转成最高 50 fps 无水印循环 GIF，dHash 智能接缝自动适配 iMessage 10 MB 限额。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "zh_CN",
  languages: cashCowLanguages("trim-video-into-looping-gif-sticker"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_GUIDES["trim-video-into-looping-gif-sticker"]} />;
}
