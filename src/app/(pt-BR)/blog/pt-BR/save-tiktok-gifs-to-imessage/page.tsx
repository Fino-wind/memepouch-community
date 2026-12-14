import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { PT_BR_GUIDES } from "@/app/blog/_lib/i18n/pt-BR";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/pt-BR/save-tiktok-gifs-to-imessage",
  title: "Como salvar figurinhas do TikTok no iMessage (2026)",
  description: "Salve figurinhas de comentários e GIFs do TikTok no iMessage em 10s sem recorte automático nem marca d'água (até 50 fps).",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "pt_BR",
  languages: cashCowLanguages("save-tiktok-gifs-to-imessage"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={PT_BR_GUIDES["save-tiktok-gifs-to-imessage"]} />;
}
