import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { ES_GUIDES } from "@/app/blog/_lib/i18n/es";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/es/turn-screenshots-into-imessage-stickers",
  title: "Cómo convertir capturas en stickers de iMessage (2026)",
  description:
    "Convierte cualquier captura de pantalla del iPhone o iPad en sticker de iMessage en 10s sin llenar Fotos ni recorte automático con MemePouch.",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "es_ES",
  languages: cashCowLanguages("turn-screenshots-into-imessage-stickers"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={ES_GUIDES["turn-screenshots-into-imessage-stickers"]} />;
}
