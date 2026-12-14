import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { KO_GUIDES } from "@/app/blog/_lib/i18n/ko";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ko/save-tiktok-gifs-to-imessage",
  title: "아이폰 틱톡 스티커·GIF 아이메시지 저장 방법",
  description: "틱톡 댓글 스티커와 움직이는 GIF를 자동 누끼·워터마크 없이 10초 만에 아이메시지에 저장하세요 (최대 50fps).",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "ko_KR",
  languages: cashCowLanguages("save-tiktok-gifs-to-imessage"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={KO_GUIDES["save-tiktok-gifs-to-imessage"]} />;
}
