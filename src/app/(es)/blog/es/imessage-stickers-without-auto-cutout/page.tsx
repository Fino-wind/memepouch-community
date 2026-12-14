import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ES_GUIDES } from "@/app/blog/_lib/i18n/es";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/es/imessage-stickers-without-auto-cutout",
  title: "Stickers de iMessage sin recorte automático (iPhone)",
  description:
    "¿Apple corta el texto o los bordes de tus memes al crear stickers? Crea stickers de imagen completa sin recorte automático en iPhone y iPad.",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "es_ES",
  languages: cashCowLanguages("imessage-stickers-without-auto-cutout"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ES_GUIDES["imessage-stickers-without-auto-cutout"]} />;
}
