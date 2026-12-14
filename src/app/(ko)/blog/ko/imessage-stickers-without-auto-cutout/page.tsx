import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { KO_GUIDES } from "@/app/blog/_lib/i18n/ko";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ko/imessage-stickers-without-auto-cutout",
  title: "아이폰 스티커 자동 누끼 없이 원본 그대로 만드는 법",
  description:
    "아이폰 기본 스티커 기능이 밈 글자와 배경을 잘라버릴 때 해결법. MemePouch로 자동 누끼 없이 이미지 전체를 아이메시지 스티커로 저장하세요.",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "ko_KR",
  languages: cashCowLanguages("imessage-stickers-without-auto-cutout"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={KO_GUIDES["imessage-stickers-without-auto-cutout"]} />;
}
