import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { KO_GUIDES } from "@/app/blog/_lib/i18n/ko";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ko/save-stickers-to-camera-roll",
  title: "틱톡 스티커 아이폰 사진첩 저장 방법 (이미지·GIF)",
  description: "저장 버튼이 없는 틱톡 스티커를 아이폰 카메라 롤에 선명한 사진 또는 진짜 반복 GIF 파일로 저장하는 방법.",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "ko_KR",
  languages: cashCowLanguages("save-stickers-to-camera-roll"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={KO_GUIDES["save-stickers-to-camera-roll"]} />;
}
