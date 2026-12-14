import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ES_GUIDES } from "@/app/blog/_lib/i18n/es";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/es/save-stickers-to-camera-roll",
  title: "Guardar stickers de TikTok en el carrete del iPhone",
  description: "TikTok no tiene botón de guardar: guarda stickers fijos y GIFs reales en bucle en el carrete de tu iPhone sin marca de agua.",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "es_ES",
  languages: cashCowLanguages("save-stickers-to-camera-roll"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ES_GUIDES["save-stickers-to-camera-roll"]} />;
}
