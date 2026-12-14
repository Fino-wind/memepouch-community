import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import LocalizedGuideView from "@/app/blog/_components/LocalizedGuideView";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";
import { PT_BR_GUIDES } from "@/app/blog/_lib/i18n/pt-BR";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/pt-BR/trim-video-into-looping-gif-sticker",
  title: "Transformar vídeo em GIF no iPhone sem marca d'água",
  description: "Converta vídeos, gravações de tela e Live Photos em GIFs até 50 fps no iPhone sem marca d'água com Smart Loop local.",
  publishedTime: "2026-12-03",
  modifiedTime: "2026-12-03",
  locale: "pt_BR",
  languages: cashCowLanguages("trim-video-into-looping-gif-sticker"),
});

export default function ArticlePage() {
  return <LocalizedGuideView guide={PT_BR_GUIDES["trim-video-into-looping-gif-sticker"]} />;
}
