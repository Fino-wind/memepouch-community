export type CashCowSlug =
  | "save-tiktok-gifs-to-imessage"
  | "save-stickers-to-camera-roll"
  | "trim-video-into-looping-gif-sticker"
  | "turn-screenshots-into-imessage-stickers"
  | "imessage-stickers-without-auto-cutout";

export function cashCowLanguages(slug: CashCowSlug): Record<string, string> {
  return {
    en: `/blog/${slug}`,
    es: `/blog/es/${slug}`,
    "pt-BR": `/blog/pt-BR/${slug}`,
    ja: `/blog/ja/${slug}`,
    ko: `/blog/ko/${slug}`,
    "zh-Hans": `/blog/zh/${slug}`,
    "zh-Hant": `/blog/zh-Hant/${slug}`,
    "x-default": `/blog/${slug}`,
  };
}

export const LANG_SWITCH_LABELS: Array<{ code: string; label: string; prefix: string }> = [
  { code: "en", label: "English", prefix: "" },
  { code: "es", label: "Español", prefix: "/es" },
  { code: "pt-BR", label: "Português", prefix: "/pt-BR" },
  { code: "ja", label: "日本語", prefix: "/ja" },
  { code: "ko", label: "한국어", prefix: "/ko" },
  { code: "zh-Hans", label: "简体中文", prefix: "/zh" },
  { code: "zh-Hant", label: "繁體中文", prefix: "/zh-Hant" },
];
