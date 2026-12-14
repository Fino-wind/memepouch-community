import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { PT_BR_GUIDES } from "@/app/blog/_lib/i18n/pt-BR";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/pt-BR/turn-screenshots-into-imessage-stickers",
  title: "Como transformar print em figurinha no iMessage (2026)",
  description:
    "Transforme qualquer print do iPhone ou iPad em figurinha de iMessage em 10s direto da prévia — imagem inteira, sem lotar a galeria.",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "pt_BR",
  languages: cashCowLanguages("turn-screenshots-into-imessage-stickers"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={PT_BR_GUIDES["turn-screenshots-into-imessage-stickers"]} />;
}
