import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { JA_GUIDES } from "@/app/blog/_lib/i18n/ja";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ja/trim-video-into-looping-gif-sticker",
  title: "iPhoneで動画を透かしなしGIFに変換する方法",
  description: "iPhoneの動画・画面収録・Live Photosを透かしなしで最大50fpsの滑らかなループGIFに変換。Smart Loop対応。",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "ja_JP",
  languages: cashCowLanguages("trim-video-into-looping-gif-sticker"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={JA_GUIDES["trim-video-into-looping-gif-sticker"]} />;
}
