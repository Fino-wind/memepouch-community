import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { KO_GUIDES } from "@/app/blog/_lib/i18n/ko";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/ko/turn-screenshots-into-imessage-stickers",
  title: "아이폰 스크린샷 아이메시지 스티커 만들기 (10초 완성)",
  description:
    "사진첩을 어지럽히지 않고 아이폰·아이패드 스크린샷을 10초 만에 아이메시지 스티커로 만드는 법. 자동 누끼 없이 글자와 전체 화면 그대로 저장.",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "ko_KR",
  languages: cashCowLanguages("turn-screenshots-into-imessage-stickers"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={KO_GUIDES["turn-screenshots-into-imessage-stickers"]} />;
}
