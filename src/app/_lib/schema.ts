import { APP_STORE_URL, SITE_URL, siteUrl } from "../site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const APP_ENTITY_ID = `${SITE_URL}/#app`;

export const SAME_AS = [
  "https://apps.apple.com/us/app/memepouch/id6763726992",
  "https://github.com/Fino-wind/memepouch-community",
  "https://www.producthunt.com/products/memepouch",
  "https://www.tiktok.com/@finowind",
  "https://www.instagram.com/fino_wind/",
  "https://www.youtube.com/channel/UCUy40hl0RCWZ9bNYaHMWBJA",
] as const;

// Global App Store aggregate across 14 storefronts via `mp reviews` (4.70 avg / 50 ratings; US: 4.58 / 31).
export const APP_RATING = {
  value: "4.70",
  count: 50,
  verifiedDate: "2026-12-14",
} as const;

/**
 * Unified Knowledge Graph for MemePouch.
 * Injected once in RootLayout so every page references stable @id entities
 * instead of emitting conflicting MobileApplication vs SoftwareApplication blocks.
 */
export const GLOBAL_SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORG_ID,
      name: "MemePouch",
      url: `${SITE_URL}/`,
      email: "support@memepouch.com",
      logo: {
        "@type": "ImageObject",
        url: siteUrl("/icon.png"),
        width: 512,
        height: 512,
      },
      sameAs: [...SAME_AS],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: "MemePouch",
      alternateName: [
        "Meme Pouch",
        "MemePouch App",
        "MemePouch: Sticker Maker",
      ],
      url: `${SITE_URL}/`,
      description:
        "MemePouch is a personal private meme & sticker vault and video-to-GIF converter for iPhone and iPad. Keep whole-image stickers without auto-cutout, convert videos to 50fps looping GIFs with no watermark, save third-party stickers received in iMessage, and search 100+ memes & GIFs in your own words 100% offline.",
      publisher: { "@id": ORG_ID },
      inLanguage: ["en", "es", "ja", "ko", "pt-BR", "zh-Hans", "zh-Hant"],
    },
    {
      "@type": ["SoftwareApplication", "MobileApplication"],
      "@id": APP_ENTITY_ID,
      name: "MemePouch",
      alternateName: "MemePouch: Sticker Maker",
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      author: { "@id": ORG_ID },
      description:
        "MemePouch is your private meme & sticker vault and video-to-GIF converter for iPhone and iPad (iOS 16+ / iPadOS 16+). Search memes, animated GIFs, and in-image text in your own words 100% offline on Apple's Neural Engine, tag stickers individually or in batches, convert videos and Live Photos into seamless looping GIFs up to 50 fps with no watermark, preserve full-frame memes without Apple's forced auto-cutout, save third-party stickers friends send you in iMessage via drag-and-drop, and export packs to WhatsApp for free.",
      applicationCategory: "UtilitiesApplication",
      applicationSubCategory: "Video to GIF Converter, iMessage Sticker Manager",
      operatingSystem:
        "iOS 16 or later, iPadOS 16 or later (iOS 16, iOS 17, iOS 18, iOS 26)",
      softwareVersion: "2.24",
      url: `${SITE_URL}/`,
      downloadUrl: APP_STORE_URL,
      installUrl: APP_STORE_URL,
      // GEO: AI 引擎与目录站靠这两个属性确认「去哪里问 / 隐私边界在哪」。
      softwareHelp: siteUrl("/support"),
      privacyPolicy: siteUrl("/privacy"),
      sameAs: "https://apps.apple.com/us/app/memepouch/id6763726992",
      screenshot: [
        siteUrl("/img/app-home.webp"),
        siteUrl("/img/ai-search-imessage.webp"),
        siteUrl("/img/drag-save.webp"),
        siteUrl("/img/imessage-vault.webp"),
        siteUrl("/img/video-trim-gif.webp"),
        siteUrl("/img/screenshot-crop-vault.webp"),
        siteUrl("/img/full-meme.webp"),
      ],
      inLanguage: ["en", "es-MX", "ja", "ko", "pt-BR", "zh-Hans", "zh-Hant"],
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
        description:
          "Free to try on iOS 16+. Unlock unlimited stickers with a one-time purchase or a monthly/yearly subscription.",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: APP_RATING.value,
        bestRating: "5",
        worstRating: "1",
        ratingCount: APP_RATING.count,
      },
      featureList: [
        "Native iPhone & iPad adaptive layout (Split View, Slide Over, Stage Manager, and foldable form factors) with private iCloud sync",
        "On-device AI semantic search in your own words for static memes, animated GIFs, and in-image text (100% offline)",
        "Self-learning search phrasing plus custom tags and batch tagging inside the app and iMessage drawer",
        "Video and screen recording to GIF converter up to 50 fps and 600 px, no watermark",
        "Full-FPS native animated iMessage stickers on iOS 18+ (hardware HEICS MSSticker) with automatic 10 MB attachment fallback",
        "Screenshot anything on your screen — TikTok comments, social posts, movie frames, chats — crop in iOS preview and Share → MemePouch with zero camera roll clutter",
        "Smart Loop perceptual dHash seam matching and Boomerang fallback",
        "Whole-image iMessage stickers with no auto-cutout or background removal",
        "Save third-party iMessage stickers friends send you via drag-and-drop",
        "Live Photo to looping GIF sticker in one tap",
        "Free export to WhatsApp sticker packs (static and animated WebP)",
        "Up to 30 custom categories, pin to top, smart usage sort, and 30-day Recently Deleted",
        "Private on-device storage with optional iCloud sync across iPhone and iPad through your own Apple ID",
      ],
    },
  ],
};

export type BreadcrumbItem = {
  name: string;
  href?: string;
};

export function buildBreadcrumbLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      ...(item.href ? { item: siteUrl(item.href) } : {}),
    })),
  };
}
