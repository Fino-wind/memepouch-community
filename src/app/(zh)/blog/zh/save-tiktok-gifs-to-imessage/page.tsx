import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_GUIDES } from "@/app/blog/_lib/i18n/zh";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh/save-tiktok-gifs-to-imessage",
  title: "TikTok 贴纸和动图怎么存到 iMessage？(2026)",
  description: "TikTok 评论区静态贴纸和动态 GIF 10 秒导入 iMessage 教程：保留整图不抠图、不污染相册、最高 50 fps 无水印。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "zh_CN",
  languages: cashCowLanguages("save-tiktok-gifs-to-imessage"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_GUIDES["save-tiktok-gifs-to-imessage"]} />;
}
