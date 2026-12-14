import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { KO_GUIDES } from "@/app/blog/_lib/i18n/ko";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ko/trim-video-into-looping-gif-sticker",
  title: "아이폰 동영상 워터마크 없이 GIF 변환 방법 (50fps)",
  description: "아이폰 동영상·화면 기록·Live Photo를 워터마크 없이 최대 50fps 루프 GIF로 변환 (Smart Loop 자동 보정).",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "ko_KR",
  languages: cashCowLanguages("trim-video-into-looping-gif-sticker"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={KO_GUIDES["trim-video-into-looping-gif-sticker"]} />;
}
