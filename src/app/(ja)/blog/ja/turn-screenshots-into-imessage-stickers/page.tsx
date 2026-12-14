import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { JA_GUIDES } from "@/app/blog/_lib/i18n/ja";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ja/turn-screenshots-into-imessage-stickers",
  title: "スクショをiMessageステッカーにする方法（10秒・写真整理不要）",
  description:
    "iPhoneやiPadのスクショを写真アプリに残さず10秒でiMessageステッカー化。文字や会話枠も切り抜かずフルフレーム保存（MemePouch）。",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "ja_JP",
  languages: cashCowLanguages("turn-screenshots-into-imessage-stickers"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={JA_GUIDES["turn-screenshots-into-imessage-stickers"]} />;
}
