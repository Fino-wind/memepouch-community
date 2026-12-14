import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ES_GUIDES } from "@/app/blog/_lib/i18n/es";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/es/trim-video-into-looping-gif-sticker",
  title: "Convertir video a GIF en iPhone sin marca de agua",
  description: "Convierte videos, Live Photos y grabaciones de pantalla en GIFs fluidos hasta 50 fps en iPhone sin marca de agua ni servidores.",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "es_ES",
  languages: cashCowLanguages("trim-video-into-looping-gif-sticker"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ES_GUIDES["trim-video-into-looping-gif-sticker"]} />;
}
