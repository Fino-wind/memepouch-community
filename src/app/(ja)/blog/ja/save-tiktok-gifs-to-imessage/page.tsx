import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { JA_GUIDES } from "@/app/blog/_lib/i18n/ja";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ja/save-tiktok-gifs-to-imessage",
  title: "TikTokステッカー・GIFをiMessageに保存する方法",
  description: "TikTokのコメントステッカーや動くGIFを自動切り抜き・透かしなしで10秒保存。最大50fps対応のiPhone向け手順。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "ja_JP",
  languages: cashCowLanguages("save-tiktok-gifs-to-imessage"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={JA_GUIDES["save-tiktok-gifs-to-imessage"]} />;
}
