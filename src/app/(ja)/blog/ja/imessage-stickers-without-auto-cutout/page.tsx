import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { JA_GUIDES } from "@/app/blog/_lib/i18n/ja";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ja/imessage-stickers-without-auto-cutout",
  title: "iPhoneステッカーを自動切り抜きなしで作る方法（画像そのまま）",
  description:
    "iOS標準のステッカー作成で文字や背景が消えるのを防ぐ方法。MemePouchなら自動切り抜きなしでフル画像のままiMessageステッカーにできます。",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "ja_JP",
  languages: cashCowLanguages("imessage-stickers-without-auto-cutout"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={JA_GUIDES["imessage-stickers-without-auto-cutout"]} />;
}
