import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { PT_BR_GUIDES } from "@/app/blog/_lib/i18n/pt-BR";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/pt-BR/imessage-stickers-without-auto-cutout",
  title: "Criar figurinha no iPhone sem recorte automático (2026)",
  description:
    "O recurso da Apple corta legendas e fundo dos seus memes? Veja como manter a imagem inteira nas figurinhas do iMessage no iPhone e iPad.",
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
  locale: "pt_BR",
  languages: cashCowLanguages("imessage-stickers-without-auto-cutout"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={PT_BR_GUIDES["imessage-stickers-without-auto-cutout"]} />;
}
