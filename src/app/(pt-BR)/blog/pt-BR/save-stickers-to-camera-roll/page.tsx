import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { PT_BR_GUIDES } from "@/app/blog/_lib/i18n/pt-BR";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/pt-BR/save-stickers-to-camera-roll",
  title: "Salvar figurinhas do TikTok na galeria do iPhone",
  description: "Sem botão de download no TikTok? Salve figurinhas fixas e GIFs reais em loop no Rolo da Câmera do iPhone sem marca d'água.",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "pt_BR",
  languages: cashCowLanguages("save-stickers-to-camera-roll"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={PT_BR_GUIDES["save-stickers-to-camera-roll"]} />;
}
