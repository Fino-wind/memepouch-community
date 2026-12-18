import { APP_STORE_URL, SITE_URL, siteUrl } from "../site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const APP_ENTITY_ID = `${SITE_URL}/#app`;

export const BARE_APP_STORE_URL =
  "https://apps.apple.com/us/app/memepouch/id6763726992";
export const COMMUNITY_GITHUB_URL =
  "https://github.com/Fino-wind/memepouch-community";
export const PRODUCT_HUNT_URL = "https://www.producthunt.com/products/memepouch";

export const FOUNDER_GITHUB_URL = "https://github.com/Fino-wind";
export const FOUNDER_BLOG_URL = "https://finowind.com";
export const FOUNDER_TIKTOK_URL = "https://www.tiktok.com/@finowind";
export const FOUNDER_INSTAGRAM_URL = "https://www.instagram.com/fino_wind/";
export const FOUNDER_YOUTUBE_URL =
  "https://www.youtube.com/channel/UCUy40hl0RCWZ9bNYaHMWBJA";

/**
 * Pure single-product entity links for Organization.sameAs.
 * Multi-product creator handles live on the #founder Person node so crawlers
 * never conflate MemePouch with unrelated products by the same indie developer.
 */
export const SAME_AS = [
  BARE_APP_STORE_URL,
  COMMUNITY_GITHUB_URL,
  PRODUCT_HUNT_URL,
] as const;

export const FOUNDER_SAME_AS = [
  FOUNDER_GITHUB_URL,
  FOUNDER_BLOG_URL,
  FOUNDER_TIKTOK_URL,
  FOUNDER_INSTAGRAM_URL,
  FOUNDER_YOUTUBE_URL,
] as const;

// Live App Store release metadata (decoupled from rating snapshots).
export const APP_RELEASE = {
  version: "2.25",
  verifiedDate: "2026-12-18",
} as const;

// Global App Store aggregate across 14 storefronts via `mp reviews --snapshot` (4.63 avg / 52 ratings; US: 4.49 / 33).
export const APP_RATING = {
  value: "4.63",
  count: 52,
  usValue: "4.49",
  usCount: 33,
  verifiedDate: "2026-12-18",
} as const;

export function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, "\\u003c");
}

/**
 * Unified Knowledge Graph for MemePouch, parameterized by route-group locale.
 * Injected once at the bottom of <body> in RootHtmlShell so every page stays
 * near byte 0 for <h1> / Direct Answer while linking stable @id entities.
 */
export function buildRootGraphJsonLd(inLanguage = "en-US") {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: "MemePouch",
        url: `${SITE_URL}/`,
        email: "support@memepouch.com",
        founder: { "@id": FOUNDER_ID },
        logo: {
          "@type": "ImageObject",
          url: siteUrl("/icon.png"),
          width: 512,
          height: 512,
        },
        contactPoint: {
          "@type": "ContactPoint",
          email: "support@memepouch.com",
          contactType: "customer support",
        },
        sameAs: [...SAME_AS],
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        name: "Fino-Wind",
        url: FOUNDER_GITHUB_URL,
        sameAs: [...FOUNDER_SAME_AS],
        worksFor: { "@id": ORG_ID },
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
        inLanguage,
      },
      {
        "@type": ["SoftwareApplication", "MobileApplication"],
        "@id": APP_ENTITY_ID,
        name: "MemePouch",
        alternateName: "MemePouch: Sticker Maker",
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        author: { "@id": FOUNDER_ID },
        creator: { "@id": FOUNDER_ID },
        description:
          "MemePouch is your private meme & sticker vault and video-to-GIF converter for iPhone and iPad (iOS 16+ / iPadOS 16+). Search memes, animated GIFs, and in-image text in your own words 100% offline on Apple's Neural Engine, tag stickers individually or in batches, convert videos and Live Photos into seamless looping GIFs up to 50 fps with no watermark, preserve full-frame memes without Apple's forced auto-cutout, save third-party stickers friends send you in iMessage via drag-and-drop, and export packs to WhatsApp for free.",
        applicationCategory: "UtilitiesApplication",
        applicationSubCategory:
          "Video to GIF Converter, iMessage Sticker Manager",
        operatingSystem:
          "iOS 16 or later, iPadOS 16 or later (iOS 16, iOS 17, iOS 18, iOS 26)",
        softwareVersion: APP_RELEASE.version,
        url: `${SITE_URL}/`,
        downloadUrl: APP_STORE_URL,
        installUrl: APP_STORE_URL,
        softwareHelp: siteUrl("/support"),
        privacyPolicy: siteUrl("/privacy"),
        sameAs: BARE_APP_STORE_URL,
        screenshot: [
          siteUrl("/img/app-home.webp"),
          siteUrl("/img/ai-search-imessage.webp"),
          siteUrl("/img/drag-save.webp"),
          siteUrl("/img/imessage-vault.webp"),
          siteUrl("/img/video-trim-gif.webp"),
          siteUrl("/img/screenshot-crop-vault.webp"),
          siteUrl("/img/full-meme.webp"),
        ],
        inLanguage: [
          "en",
          "es-MX",
          "ja",
          "ko",
          "pt-BR",
          "zh-Hans",
          "zh-Hant",
        ],
        offers: [
          {
            "@type": "Offer",
            name: "Free",
            price: "0",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            description:
              "Free to try on iPhone and iPad (iOS 16+ / iPadOS 16+) with zero ads, zero watermarks, and free WhatsApp sticker pack export.",
          },
          {
            "@type": "Offer",
            name: "Pro Monthly",
            price: "3.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "3.99",
              priceCurrency: "USD",
              billingDuration: "P1M",
              unitCode: "MON",
            },
            description:
              "Monthly subscription unlocking unlimited stickers, GIFs, and every MemePouch feature across iPhone and iPad.",
          },
          {
            "@type": "Offer",
            name: "Pro Yearly",
            price: "11.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "11.99",
              priceCurrency: "USD",
              billingDuration: "P1Y",
              unitCode: "ANN",
            },
            description:
              "Annual subscription unlocking unlimited stickers, GIFs, and every MemePouch feature across iPhone and iPad.",
          },
          {
            "@type": "Offer",
            name: "Pro Lifetime",
            price: "29.99",
            priceCurrency: "USD",
            availability: "https://schema.org/InStock",
            description:
              "One-time purchase that never expires — unlocks unlimited stickers, GIFs, and every MemePouch feature across iPhone and iPad.",
          },
        ],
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
          "Live streaming animated sticker previews right inside the iMessage drawer (iOS 16+, Reduce Motion aware)",
          "Full-FPS native animated iMessage stickers on iOS 18+ (hardware .heics MSSticker ≤500 KB / ≤200 frames, peel-and-stick onto chat bubbles with aspect-fit framing once prepared) with automatic 10 MB attachment fallback",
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
}

export const GLOBAL_SCHEMA_GRAPH = buildRootGraphJsonLd("en-US");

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
