import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ES_GUIDES } from "@/app/blog/_lib/i18n/es";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/es/save-tiktok-gifs-to-imessage",
  title: "Cómo guardar stickers de TikTok en iMessage (iPhone)",
  description: "Guarda stickers de comentarios y GIFs de TikTok en iMessage en 10s sin recorte automático ni marca de agua (hasta 50 fps).",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "es_ES",
  languages: cashCowLanguages("save-tiktok-gifs-to-imessage"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ES_GUIDES["save-tiktok-gifs-to-imessage"]} />;
}
