import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export const dynamic = "force-static";

// lastmod = the last commit that touched the page's own source, never the build time.
// Until 2026-10-10 every entry said `new Date()`, so each deploy told crawlers that all
// 27 pages had just changed; Google stopped using the sitemap (GSC: 27 submitted, 0
// indexed through it) and newer posts sat "unknown to Google". It needs full git
// history — a shallow clone would stamp every page with the one commit it has, so the
// build refuses to run on one (deploy.yml checks out with fetch-depth: 0).

// Pages whose content also comes from a shared file: that file's commits count as their changes.
const ALSO_FROM: Record<string, string[]> = {
  "/": ["src/app/blog/_lib/posts.ts"], // homepage "Guides" cards
  "/blog": ["src/app/blog/_lib/posts.ts"], // the list itself
  "/tools/imessage-sticker-checker": [
    "src/app/(en)/tools/imessage-sticker-checker/StickerCheckerClient.tsx",
  ],
  "/tools/compress-gif-for-imessage": [
    "src/app/(en)/tools/compress-gif-for-imessage/GifCompressorClient.tsx",
    "src/app/(en)/tools/compress-gif-for-imessage/_lib/gifEncoder.ts",
  ],
};

function routeGroupFor(path: string): string {
  const m = path.match(/^\/blog\/(es|pt-BR|ja|ko|zh|zh-Hant)(?:\/|$)/);
  return m ? `(${m[1]})` : "(en)";
}

function extraDeps(path: string): string[] {
  const m = path.match(
    /^\/blog\/(es|pt-BR|ja|ko|zh|zh-Hant)\/(save-tiktok-gifs-to-imessage|save-stickers-to-camera-roll|trim-video-into-looping-gif-sticker|turn-screenshots-into-imessage-stickers|imessage-stickers-without-auto-cutout)$/,
  );
  if (m) {
    if (m[2] === "imessage-stickers-without-auto-cutout" && (m[1] === "zh" || m[1] === "zh-Hant")) {
      return [];
    }
    return [
      `src/app/blog/_lib/i18n/${m[1]}.ts`,
      "src/app/blog/_components/LocalizedGuideView.tsx",
    ];
  }
  if (path.startsWith("/alternatives/")) {
    return ["src/app/(en)/alternatives/_components/AlternativePageLayout.tsx"];
  }
  return ALSO_FROM[path] ?? [];
}

function lastModified(path: string): string | undefined {
  const group = routeGroupFor(path);
  const pageFile = `src/app/${group}${path === "/" ? "" : path}/page.tsx`;
  const files = [pageFile, ...extraDeps(path)];
  const shallow = execFileSync("git", ["rev-parse", "--is-shallow-repository"], { encoding: "utf8" }).trim();
  if (shallow === "true") {
    throw new Error("sitemap: shallow git clone, so page dates would be wrong — check out with fetch-depth: 0");
  }
  const date = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
  return date || undefined; // not committed yet: claim nothing rather than "now"
}

const entry = (
  path: string,
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>,
  priority: number,
): MetadataRoute.Sitemap[number] => ({ url: siteUrl(path), lastModified: lastModified(path), changeFrequency, priority });

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", "weekly", 1.0),
    entry("/support", "monthly", 0.7),
    entry("/privacy", "yearly", 0.3),
    entry("/faq", "monthly", 0.8),
    entry("/compare", "monthly", 0.7),
    entry("/press", "monthly", 0.7),
    entry("/alternatives", "monthly", 0.8),
    entry("/alternatives/imgplay", "monthly", 0.8),
    entry("/alternatives/ezgif", "monthly", 0.8),
    entry("/alternatives/topstickers", "monthly", 0.8),
    entry("/alternatives/stickies-store", "monthly", 0.8),
    entry("/alternatives/apple-stickers", "monthly", 0.8),
    entry("/alternatives/stickergrab", "monthly", 0.8),
    entry("/alternatives/sticker-maker-studio", "monthly", 0.8),
    entry("/alternatives/pixtide", "monthly", 0.8),
    entry("/alternatives/paplo", "monthly", 0.8),
    entry("/tools/imessage-sticker-checker", "monthly", 0.8),
    entry("/tools/compress-gif-for-imessage", "monthly", 0.85),
    entry("/blog", "weekly", 0.7),
    entry("/blog/best-imessage-sticker-maker-for-ipad", "monthly", 0.9),
    entry("/blog/best-iphone-sticker-app-no-weekly-subscription", "monthly", 0.9),
    entry("/blog/compress-gif-for-imessage-under-10mb-iphone", "monthly", 0.9),
    entry("/blog/save-snapchat-stickers-and-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/save-telegram-stickers-to-imessage-iphone", "monthly", 0.8),
    entry("/blog/why-imessage-gifs-stop-moving-send-as-still-image", "monthly", 0.9),
    entry("/blog/search-imessage-stickers-and-gifs-offline", "monthly", 0.9),
    entry("/blog/best-video-to-gif-apps-iphone-no-watermark", "monthly", 0.9),
    entry("/blog/sticker-ly-alternative-for-imessage", "monthly", 0.8),
    entry("/blog/gifit-alternative-iphone-imessage", "monthly", 0.8),
    entry("/blog/giphy-alternative-save-own-gifs-imessage", "monthly", 0.8),
    entry("/blog/save-gif-from-x-twitter-to-iphone", "monthly", 0.9),
    entry("/blog/save-stickers-and-gifs-from-instagram-to-imessage", "monthly", 0.9),
    entry("/blog/save-gifs-from-youtube-comments-to-imessage", "monthly", 0.8),
    entry("/blog/save-gifs-and-memes-from-reddit-to-iphone", "monthly", 0.9),
    entry("/blog/save-discord-gifs-and-stickers-to-imessage", "monthly", 0.8),
    entry("/blog/save-gifs-from-pinterest-to-iphone", "monthly", 0.8),
    entry("/blog/how-to-save-transparent-stickers-in-imessage", "monthly", 0.8),
    entry("/blog/turn-video-into-animated-gif-stickers-ios-18", "monthly", 0.8),
    entry("/blog/fix-stickers-missing-in-imessage-drawer-bug", "monthly", 0.8),
    entry("/blog/make-whatsapp-stickers-iphone", "monthly", 0.8),
    entry("/blog/zh/make-whatsapp-stickers-iphone", "monthly", 0.6),
    entry("/blog/zh-Hant/make-whatsapp-stickers-iphone", "monthly", 0.6),
    entry("/blog/save-tiktok-gifs-to-imessage", "monthly", 0.9),
    entry("/blog/save-stickers-to-camera-roll", "monthly", 0.9),
    entry("/blog/turn-photos-into-imessage-stickers", "monthly", 0.6),
    entry("/blog/save-sticker-someone-sent-imessage", "monthly", 0.9),
    entry("/blog/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
    entry("/blog/make-gif-stickers-for-imessage", "monthly", 0.7),
    entry("/blog/best-imessage-sticker-apps-compared", "monthly", 0.8),
    entry("/blog/why-apple-stickers-cannot-be-saved", "monthly", 0.8),
    entry("/blog/imessage-stickers-without-auto-cutout", "monthly", 0.8),
    entry("/blog/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/organize-imessage-sticker-library", "monthly", 0.7),
    entry("/blog/import-stickers-five-ways", "monthly", 0.7),
    entry("/blog/auto-delete-photos-after-sticker-import", "monthly", 0.6),
    entry("/blog/live-photo-to-gif-sticker", "monthly", 0.7),
    entry("/blog/zh/save-imessage-sticker-friend", "monthly", 0.6),
    entry("/blog/zh-Hant/save-imessage-sticker-friend", "monthly", 0.6),
    entry("/blog/zh/imessage-stickers-without-auto-cutout", "monthly", 0.6),
    entry("/blog/zh-Hant/imessage-stickers-without-auto-cutout", "monthly", 0.6),
    // Localized Top 5 High-CVR Guides (es, pt-BR, ja, ko, zh, zh-Hant)
    entry("/blog/es/save-tiktok-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/es/save-stickers-to-camera-roll", "monthly", 0.8),
    entry("/blog/es/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/es/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
    entry("/blog/es/imessage-stickers-without-auto-cutout", "monthly", 0.8),
    entry("/blog/pt-BR/save-tiktok-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/pt-BR/save-stickers-to-camera-roll", "monthly", 0.8),
    entry("/blog/pt-BR/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/pt-BR/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
    entry("/blog/pt-BR/imessage-stickers-without-auto-cutout", "monthly", 0.8),
    entry("/blog/ja/save-tiktok-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/ja/save-stickers-to-camera-roll", "monthly", 0.8),
    entry("/blog/ja/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/ja/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
    entry("/blog/ja/imessage-stickers-without-auto-cutout", "monthly", 0.8),
    entry("/blog/ko/save-tiktok-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/ko/save-stickers-to-camera-roll", "monthly", 0.8),
    entry("/blog/ko/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/ko/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
    entry("/blog/ko/imessage-stickers-without-auto-cutout", "monthly", 0.8),
    entry("/blog/zh/save-tiktok-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/zh/save-stickers-to-camera-roll", "monthly", 0.8),
    entry("/blog/zh/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/zh/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
    entry("/blog/zh-Hant/save-tiktok-gifs-to-imessage", "monthly", 0.8),
    entry("/blog/zh-Hant/save-stickers-to-camera-roll", "monthly", 0.8),
    entry("/blog/zh-Hant/trim-video-into-looping-gif-sticker", "monthly", 0.7),
    entry("/blog/zh-Hant/turn-screenshots-into-imessage-stickers", "monthly", 0.8),
  ];
}
