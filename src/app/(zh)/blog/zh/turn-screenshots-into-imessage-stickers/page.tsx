import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ZH_GUIDES } from "@/app/blog/_lib/i18n/zh";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/zh/turn-screenshots-into-imessage-stickers",
  title: "iPhone 截图怎么做成 iMessage 贴纸？10 秒不占相册",
  description:
    "教你 10 秒把 iPhone 或 iPad 截图变成 iMessage 贴纸：截完直接预览裁切并分享到 MemePouch，删掉原图不占相册，完整保留配文不抠图。",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "zh_CN",
  languages: cashCowLanguages("turn-screenshots-into-imessage-stickers"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ZH_GUIDES["turn-screenshots-into-imessage-stickers"]} />;
}
