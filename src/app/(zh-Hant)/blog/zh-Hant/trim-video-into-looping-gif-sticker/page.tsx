import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_HANT_GUIDES } from "@/app/blog/_lib/i18n/zh-Hant";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh-Hant/trim-video-into-looping-gif-sticker",
  title: "iPhone 影片轉無浮水印循環 GIF 教學（最高 50 fps）",
  description: "在 iPhone 本機將影片、螢幕錄影或原況照片轉為最高 50 fps 無浮水印循環 GIF，Smart Loop 自動對齊接縫並符合 10 MB 上限。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "zh_TW",
  languages: cashCowLanguages("trim-video-into-looping-gif-sticker"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_HANT_GUIDES["trim-video-into-looping-gif-sticker"]} />;
}
