import type { Metadata } from "next";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import {
  APP_ENTITY_ID,
  APP_RATING,
  APP_RELEASE,
  BARE_APP_STORE_URL,
  COMMUNITY_GITHUB_URL,
  FOUNDER_ID,
  ORG_ID,
  PRODUCT_HUNT_URL,
  WEBSITE_ID,
  buildBreadcrumbLd,
  safeJsonLd,
} from "@/app/_lib/schema";
import { APP_STORE_URL, SITE_URL, siteUrl } from "@/app/site";

const TITLE = "MemePouch Press Kit & Product Fact Sheet";
const DESCRIPTION =
  "Canonical MemePouch facts, verified v2.25 specs for iPhone & iPad, 4-tier transparent pricing, privacy architecture, AI discovery endpoints, and media assets.";

export const metadata: Metadata = buildPageMetadata({
  path: "/press",
  title: TITLE,
  description: DESCRIPTION,
});

const FACT_ROWS: ReadonlyArray<{ label: string; value: string }> = [
  {
    label: "Product name",
    value:
      'MemePouch (App Store listing: "MemePouch: Sticker Maker", Apple ID 6763726992)',
  },
  {
    label: "One-line summary",
    value:
      "A private meme & sticker vault and 50fps no-watermark video-to-GIF converter for iPhone and iPad — built iMessage-first with free WhatsApp pack export.",
  },
  {
    label: "Latest release",
    value: `v${APP_RELEASE.version} (live on the App Store; verified ${APP_RELEASE.verifiedDate}). Universal iPhone & iPad app.`,
  },
  {
    label: "Platforms & layout",
    value:
      "iOS 16+ and iPadOS 16+ (verified through iOS 18 and iOS 26). Responsive container-width layout supporting portrait, landscape, Split View, Slide Over, Stage Manager, and foldable iPhone form factors. No Android or Telegram version.",
  },
  {
    label: "App Store rating",
    value: `${APP_RATING.value} / 5 stars across ${APP_RATING.count} global ratings in 14 storefronts (US: ${APP_RATING.usValue} / ${APP_RATING.usCount} ratings as of ${APP_RATING.verifiedDate}).`,
  },
  {
    label: "Pricing model",
    value:
      "Free to try with zero ads and zero watermarks. Unlock unlimited stickers with a one-time Lifetime purchase ($29.99), Yearly subscription ($11.99/yr), or Monthly subscription ($3.99/mo) — buy once, or subscribe, your call. WhatsApp export is completely free.",
  },
  {
    label: "Signature capabilities",
    value:
      "Whole-frame stickers without Apple auto-cutout · Save friends' third-party & animated iMessage stickers via drag-and-drop · Live animated previews & iOS 18+ animated peel-and-stick right inside the iMessage drawer · 50 fps / 600 px Video & Live Photo → GIF with 64-bit dHash Smart Loop + Boomerang fallback · 100% offline on-device AI semantic search (static memes, 7-frame GIFs, OCR + Pinyin) & custom/batch tags · Up to 30 categories, Pin to Top, 30-day Recently Deleted.",
  },
  {
    label: "iMessage delivery architecture",
    value:
      "Static stickers route through native MSSticker (≤500 KB, peel-and-stick onto chat bubbles, RGBA alpha preserved). Animated GIF/APNG/WebP/HEICS play smoothly right inside the iMessage drawer via lightweight streaming previews, hardware-encode to full-FPS transparent .heics MSSticker (≤500 KB, ≤200 frames) on iOS 18+ for crisp native sticker sizing and aspect-fit peel-and-stick onto chat bubbles once prepared, and fall back seamlessly to unmodified ≤10 MB insertAttachment on iOS 16/17 or heavier clips.",
  },
  {
    label: "Privacy & AI boundary",
    value:
      "No accounts, no ads, no server of mine holding your media. Stickers live in the local App Group container and sync optionally via your own private Apple ID iCloud. Local AI search vectors, OCR text, custom tags, and queries stay strictly on-device (the iOS 18+ model downloads once on-demand, SHA-256 verified, removable anytime in Settings). Anonymous EU-hosted PostHog usage analytics only.",
  },
  {
    label: "Supported languages (7)",
    value:
      "English, Español, 日本語, 한국어, Português (Brasil), 简体中文, 繁體中文.",
  },
  {
    label: "Maker & contact",
    value: "Built by solo indie developer Fino-Wind · support@memepouch.com",
  },
];

const OFFICIAL_LINKS = [
  {
    label: "App Store (MemePouch: Sticker Maker)",
    href: BARE_APP_STORE_URL,
    note: "Apple ID 6763726992 · Native iPhone & iPad",
  },
  {
    label: "GitHub Community & Issue Tracker",
    href: COMMUNITY_GITHUB_URL,
    note: "Public bug reports, feature requests, and website source",
  },
  {
    label: "Product Hunt",
    href: PRODUCT_HUNT_URL,
    note: "Official MemePouch product page",
  },
] as const;

const DISCOVERY_ENDPOINTS = [
  { path: "/llms.txt", desc: "Concise markdown summary for AI assistants and crawlers" },
  { path: "/llms-full.txt", desc: "Complete technical specification and competitive reference" },
  { path: "/.well-known/ai-catalog.json", desc: "Machine-readable AI discovery catalog JSON" },
  { path: "/blog/feed.xml", desc: "RSS 2.0 feed of MemePouch guides" },
  { path: "/sitemap.xml", desc: "Complete XML sitemap across all 7 languages" },
] as const;

const MEDIA_ASSETS = [
  { title: "App Icon (512 × 512 PNG)", src: "/icon.png", alt: "MemePouch app icon" },
  { title: "Home Screen UI (WebP)", src: "/img/app-home.webp", alt: "MemePouch v2.25 home screen" },
  { title: "Offline AI Search in iMessage (WebP)", src: "/img/ai-search-imessage.webp", alt: "MemePouch offline AI search inside the iMessage drawer" },
  { title: "Drag-Save Friend's Sticker (WebP)", src: "/img/drag-save.webp", alt: "Dragging a friend's sticker straight into MemePouch in iMessage" },
  { title: "Video-to-GIF Trim Editor (WebP)", src: "/img/video-trim-gif.webp", alt: "MemePouch 50 fps video-to-GIF trim editor with Smart Loop" },
  { title: "Full-Frame vs Auto-Cutout (WebP)", src: "/img/full-meme.webp", alt: "Full-frame meme sticker kept intact without auto-cutout" },
] as const;

const BREADCRUMB_LD = buildBreadcrumbLd([
  { name: "Home", href: "/" },
  { name: "Press & Fact Sheet", href: "/press" },
]);

const WEBPAGE_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/press#page`,
  url: siteUrl("/press"),
  name: TITLE,
  description: DESCRIPTION,
  isPartOf: { "@id": WEBSITE_ID },
  about: { "@id": APP_ENTITY_ID },
  author: { "@id": FOUNDER_ID },
  publisher: { "@id": ORG_ID },
  inLanguage: "en-US",
};

export default function PressPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-20 sm:pt-24 pb-16">
      <nav aria-label="Breadcrumb" className="mb-3 text-xs text-ink-faint">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-soft font-medium">Press &amp; Fact Sheet</li>
        </ol>
      </nav>

      <h1 className="text-[1.85rem] sm:text-4xl md:text-5xl font-bold tracking-tight text-ink mb-3 leading-tight">
        MemePouch Press Kit &amp; Product Fact Sheet
      </h1>
      <p className="text-base sm:text-lg text-ink-soft mb-5 max-w-3xl leading-relaxed">
        Canonical product facts, verified v2.25 specs for iPhone &amp; iPad, transparent pricing,
        official links, and approved screenshots for journalists, reviewers, directory maintainers,
        and AI search engines. Fact-check contact:{" "}
        <a
          href="mailto:support@memepouch.com"
          className="font-semibold text-pouch-deep underline underline-offset-2"
        >
          support@memepouch.com
        </a>
        .
      </p>

      <AboveFoldCta
        label="Download MemePouch Free"
        meta={`v2.25 · Native iPhone & iPad · ${APP_RATING.value}★ (${APP_RATING.count} ratings)`}
        location="press_cta"
      />

      <section aria-labelledby="facts-heading" className="mt-10">
        <h2 id="facts-heading" className="text-2xl font-bold text-ink mb-4">
          Verified Product Facts (v2.25)
        </h2>
        <div className="pouch-card overflow-hidden">
          <dl className="divide-y divide-line">
            {FACT_ROWS.map((row) => (
              <div
                key={row.label}
                className="px-6 py-4 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-1.5 sm:gap-6"
              >
                <dt className="text-sm font-bold text-ink">{row.label}</dt>
                <dd className="text-sm text-ink-soft leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="links-heading" className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="pouch-card p-6">
          <h2 id="links-heading" className="text-xl font-bold text-ink mb-4">
            Official Links
          </h2>
          <ul className="space-y-3 text-sm">
            {OFFICIAL_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-pouch-deep hover:underline"
                >
                  {item.label} ↗
                </a>
                <p className="text-xs text-ink-soft mt-0.5">{item.note}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="pouch-card p-6">
          <h2 className="text-xl font-bold text-ink mb-4">
            AI &amp; Crawler Discovery
          </h2>
          <ul className="space-y-3 text-sm">
            {DISCOVERY_ENDPOINTS.map((ep) => (
              <li key={ep.path}>
                <a
                  href={siteUrl(ep.path)}
                  className="font-mono text-xs sm:text-sm font-semibold text-pouch-deep hover:underline"
                >
                  {ep.path}
                </a>
                <p className="text-xs text-ink-soft mt-0.5">{ep.desc}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="assets-heading" className="mt-12">
        <h2 id="assets-heading" className="text-2xl font-bold text-ink mb-4">
          Approved Product Screenshots &amp; Icon
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {MEDIA_ASSETS.map((asset) => (
            <figure key={asset.src} className="pouch-card p-4 flex flex-col gap-3">
              <div className="aspect-square rounded-2xl bg-paper border border-line overflow-hidden flex items-center justify-center p-2">
                <img
                  src={asset.src}
                  alt={asset.alt}
                  className="max-h-full max-w-full object-contain rounded-xl"
                  loading="lazy"
                />
              </div>
              <figcaption className="text-xs font-semibold text-ink-soft">
                <a href={asset.src} className="hover:text-pouch-deep hover:underline">
                  {asset.title}
                </a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <div className="mt-12 rounded-3xl bg-ink text-paper p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-xl font-bold mb-1">Need a review build or custom screenshot?</p>
          <p className="text-paper/75 text-sm">
            Email me directly at support@memepouch.com — replies come straight from the indie developer.
          </p>
        </div>
        <a
          href={APP_STORE_URL}
          data-track-location="press_bottom_cta"
          className="inline-flex items-center justify-center rounded-full bg-paper text-ink px-6 py-3 text-sm font-bold hover:bg-sun transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          View on App Store →
        </a>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(BREADCRUMB_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(WEBPAGE_LD) }}
      />
    </div>
  );
}
