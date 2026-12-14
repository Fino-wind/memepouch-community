import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { JA_GUIDES } from "@/app/blog/_lib/i18n/ja";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ja/save-stickers-to-camera-roll",
  title: "TikTokステッカーをカメラロールに保存する方法",
  description: "保存ボタンがないTikTokステッカーをiPhoneの写真アプリに高画質画像や本物のループGIFとして保存する手順。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "ja_JP",
  languages: cashCowLanguages("save-stickers-to-camera-roll"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={JA_GUIDES["save-stickers-to-camera-roll"]} />;
}
