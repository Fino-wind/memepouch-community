import type { Metadata } from "next";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import {
  APP_ENTITY_ID,
  APP_RATING,
  ORG_ID,
  WEBSITE_ID,
  buildBreadcrumbLd,
  safeJsonLd,
} from "@/app/_lib/schema";
import { siteUrl } from "@/app/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/alternatives",
  title: "MemePouch Alternatives & Comparisons (iPhone & iPad)",
  description:
    "Compare MemePouch against ImgPlay, Ezgif, Top Stickers, Stickies, Apple Stickers, StickerGrab, Sticker Maker Studio, Pixtide, PAPLO, Sticker.ly & GIFit.",
});

const COMPARISONS = [
  {
    href: "/alternatives/imgplay",
    badge: "Video to GIF",
    name: "MemePouch vs. ImgPlay",
    summary:
      "ImgPlay adds a watermark on free exports and locks removal behind recurring Pro billing. MemePouch exports up to 50 fps Smart Loop GIFs with zero watermark, an iMessage drawer, and a $29.99 lifetime option.",
  },
  {
    href: "/alternatives/ezgif",
    badge: "Web Converter",
    name: "MemePouch vs. Ezgif",
    summary:
      "Ezgif is a great free browser toolbox (with optional local WebAssembly mode), but Safari has no Share Sheet workflow, no Smart Loop, and no iMessage keyboard drawer. MemePouch turns clips into ready-to-send stickers in 10 seconds.",
  },
  {
    href: "/alternatives/topstickers",
    badge: "Sticker Makers",
    name: "MemePouch vs. Top Stickers",
    summary:
      "Skip ad-heavy public pack feeds and weekly subscription traps. Keep your own full-frame memes private with offline AI search, native iPad support, and your choice of monthly, yearly, or lifetime unlock.",
  },
  {
    href: "/alternatives/stickies-store",
    badge: "iMessage Packs",
    name: "MemePouch vs. Stickies.Store",
    summary:
      "Stickies.Store shines for curated artist packs and importing chat packs. MemePouch is built for your own personal memes, TikTok/X screen recordings, drag-saving friends' stickers, and offline visual + text search.",
  },
  {
    href: "/alternatives/apple-stickers",
    badge: "iOS Built-in",
    name: "MemePouch vs. Apple Built-in Stickers",
    summary:
      "Apple's Add Sticker forces subject auto-cutout, hangs when saving third-party iMessage stickers, and offers zero offline search. MemePouch keeps the whole picture intact and adds 50 fps GIFs plus iPad iCloud sync.",
  },
  {
    href: "/alternatives/stickergrab",
    badge: "TikTok Stickers",
    name: "MemePouch vs. StickerGrab",
    summary:
      "Save TikTok stickers and looping reaction GIFs into iMessage without DMing a bot or linking your TikTok handle — 100% local on iPhone & iPad with offline AI search.",
  },
  {
    href: "/alternatives/sticker-maker-studio",
    badge: "iPad & Pack Maker",
    name: "MemePouch vs. Sticker Maker Studio",
    summary:
      "Skip ad-heavy pack ceremony and manual tracing. Keep full-frame memes intact with native iPad Split View & Stage Manager, 50 fps Smart Loop GIFs, and private iCloud sync.",
  },
  {
    href: "/alternatives/pixtide",
    badge: "One-Time Unlock",
    name: "MemePouch vs. Pixtide Sticker",
    summary:
      "Compare MemePouch ($29.99 Lifetime, plus $3.99/mo & $11.99/yr options) vs. Pixtide ($39.99 Lifetime) for full-frame memes, drag-saving friends' stickers, and offline AI search.",
  },
  {
    href: "/alternatives/paplo",
    badge: "50fps GIFs & Vault",
    name: "MemePouch vs. PAPLO",
    summary:
      "PAPLO excels at still photo cutouts and printable sheets. MemePouch adds 50 fps video & Live Photo GIFs, drag-saving friends' iMessage stickers, and 100% offline semantic search.",
  },
  {
    href: "/blog/sticker-ly-alternative-for-imessage",
    badge: "Community Feed",
    name: "MemePouch vs. Sticker.ly",
    summary:
      "Built for iMessage first instead of a noisy public WhatsApp feed — zero ads, no forced pack ceremony, drag-save for friends' stickers, and free WhatsApp sticker pack export included.",
  },
  {
    href: "/blog/gifit-alternative-iphone-imessage",
    badge: "GIF Exporter",
    name: "MemePouch vs. GIFit",
    summary:
      "Love GIFit's clean no-watermark exports, but want 50 fps Smart Loop seam matching, Live Photo to GIF, an instant iMessage keyboard drawer, and offline AI search? Compare both side by side.",
  },
  {
    href: "/blog/giphy-alternative-save-own-gifs-imessage",
    badge: "GIF Search",
    name: "MemePouch vs. GIPHY",
    summary:
      "Stop re-searching public GIPHY catalogs or losing favorite reaction GIFs to takedowns. Keep your personal reactions offline in one searchable iPhone & iPad vault.",
  },
] as const;

export default function AlternativesHubPage() {
  const canonicalUrl = siteUrl("/alternatives");
  const hubJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: "MemePouch Alternatives & Comparisons (iPhone & iPad)",
        description:
          "Side-by-side comparisons of MemePouch against ImgPlay, Ezgif, Top Stickers, Stickies.Store, Apple Stickers, StickerGrab, Sticker Maker Studio, Pixtide, PAPLO, Sticker.ly, GIFit, and GIPHY.",
        inLanguage: "en-US",
        about: { "@id": APP_ENTITY_ID },
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: COMPARISONS.length,
          itemListElement: COMPARISONS.map((c, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: c.name,
            url: siteUrl(c.href),
          })),
        },
      },
      {
        ...buildBreadcrumbLd([
          { name: "Home", href: "/" },
          { name: "Alternatives", href: "/alternatives" },
        ]),
        "@id": `${canonicalUrl}#breadcrumb`,
      },
    ],
  };

  return (
    <>
      <div className="mx-auto max-w-5xl px-6 pt-20 pb-20 sm:pt-24">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 flex items-center gap-1.5 text-xs sm:text-sm text-ink-faint"
        >
          <Link href="/" className="hover:text-ink transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-ink-soft font-medium">Alternatives</span>
        </nav>

        <h1 className="max-w-3xl text-[1.9rem] sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.08] mb-3">
          How MemePouch compares to other sticker &amp; GIF tools
        </h1>

        <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-ink-soft mb-5">
          Every tool on this page is good at something specific. If you want a private
          iPhone &amp; iPad vault that keeps whole-frame memes without auto-cutout,
          converts clips into 50 fps Smart Loop GIFs with zero watermark, and searches
          100+ saved reactions 100% offline inside iMessage, pick your current tool below
          for an honest side-by-side breakdown.
        </p>

        <AboveFoldCta
          label="Download MemePouch Free"
          meta={`iPhone & iPad · ${APP_RATING.value}★ (${APP_RATING.count} ratings) · Buy once or subscribe`}
          location="compare_cta"
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {COMPARISONS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group pouch-card p-6 flex flex-col justify-between hover:shadow-lifted hover:-translate-y-0.5 transition-[transform,box-shadow]"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-pouch-deep mb-2">
                  {item.badge}
                </p>
                <h2 className="text-xl font-bold text-ink group-hover:text-pouch-deep transition-colors mb-2">
                  {item.name}
                </h2>
                <p className="text-sm leading-relaxed text-ink-soft">{item.summary}</p>
              </div>
              <p className="mt-4 text-sm font-semibold text-pouch-deep">
                Read comparison{" "}
                <span className="inline-block group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </p>
            </Link>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-line bg-cream p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-pouch-deep mb-1">
              Want the full multi-app matrix?
            </p>
            <p className="text-sm sm:text-base font-semibold text-ink">
              Compare every major iMessage sticker &amp; GIF workflow in one table, or
              inspect your own GIF limits in the browser.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/compare"
              className="rounded-full bg-ink text-paper px-4 py-2 text-sm font-semibold hover:bg-pouch transition-colors"
            >
              Open Full Matrix →
            </Link>
            <Link
              href="/tools/compress-gif-for-imessage"
              className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-ink transition-colors"
            >
              Free GIF Compressor
            </Link>
            <Link
              href="/tools/imessage-sticker-checker"
              className="rounded-full border border-line bg-paper px-4 py-2 text-sm font-semibold text-ink hover:border-ink transition-colors"
            >
              Free GIF Checker
            </Link>
          </div>
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(hubJsonLd) }}
      />
    </>
  );
}
