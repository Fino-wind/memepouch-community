import type { Metadata } from "next";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import { APP_ENTITY_ID, ORG_ID, safeJsonLd } from "@/app/_lib/schema";
import { siteUrl } from "@/app/site";
import StickerCheckerClient from "./StickerCheckerClient";

export const metadata: Metadata = buildPageMetadata({
  path: "/tools/imessage-sticker-checker",
  title: "Free iMessage Sticker & GIF Size Checker (500KB / 10MB)",
  description:
    "Check if your PNG, JPEG, GIF, or video fits iMessage's 500 KB sticker limit and 10 MB GIF limit. Inspect exact FPS, frame count, and alpha locally — zero uploads.",
});

const TOOL_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "iMessage Sticker & GIF Size / FPS Checker",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any (runs locally in browser)",
  url: siteUrl("/tools/imessage-sticker-checker"),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  creator: { "@id": ORG_ID },
  isRelatedTo: { "@id": APP_ENTITY_ID },
  description:
    "Client-side diagnostic tool that checks PNG, JPEG, WebP, GIF, and video files against Apple iMessage's 500 KB MSSticker cap, 10 MB attachment ceiling, GIF frame rate (up to 50 fps), infinite loop flag, and RGBA transparency without uploading files to any server.",
};

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the maximum file size for an iMessage sticker?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Apple's MSSticker API enforces a strict 500 KB maximum file size for peelable iMessage stickers (static PNG/JPEG/WebP on iOS 16+, and hardware-encoded .heics animated stickers up to 200 frames on iOS 18+). Heavier animated GIFs (>200 frames or >500 KB encoded) and iOS 16/17 devices fall back to iMessage's attachment path (up to 10 MB) to preserve full motion.",
      },
    },
    {
      "@type": "Question",
      name: "What is the maximum FPS for a GIF in iMessage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The GIF89a specification stores frame delays in hundredths of a second (centiseconds), and iOS/browsers treat 2 cs (20 ms) as the fastest reliable frame delay — making 50 fps the real-world ceiling for animated GIFs in iMessage.",
      },
    },
    {
      "@type": "Question",
      name: "Does this checker upload my memes or videos to a server?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. All GIF binary parsing, dimension checks, and PNG alpha inspection run 100% inside your browser memory using JavaScript. There is no server of ours receiving your files.",
      },
    },
  ],
};

export default function StickerCheckerPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-24">
      <nav aria-label="Breadcrumb" className="mb-3 text-xs text-ink-faint">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-soft font-medium">iMessage Sticker &amp; GIF Checker</li>
        </ol>
      </nav>

      <h1 className="text-[1.75rem] sm:text-4xl font-bold tracking-tight text-slate-900 mb-2.5 leading-tight">
        Free iMessage Sticker &amp; GIF Size / FPS Checker
      </h1>
      <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
        Instantly inspect any image, GIF, or clip against Apple&apos;s real iMessage constraints —{" "}
        <strong>500 KB MSSticker limit</strong> (static &amp; iOS 18+ animated{" "}
        <code>.heics</code>), <strong>10 MB animated attachment fallback</strong>,
        exact <strong>50 fps GIF ceiling</strong>, and PNG transparency. 100% local in your browser.
      </p>

      <AboveFoldCta
        label="Auto-Fix & Convert with MemePouch"
        meta="iPhone & iPad · Auto-sizes under 500 KB / 10 MB · Up to 50 fps"
        location="tool_cta"
      />

      <StickerCheckerClient />

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">
          Apple iMessage Sticker &amp; GIF Technical Reference (iOS 16 – iOS 26)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white mb-8">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-3 px-4 font-semibold text-slate-900">Constraint</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Static MSSticker (iOS 16+)</th>
                <th className="py-3 px-4 font-semibold text-slate-900">Animated .heics MSSticker (iOS 18+)</th>
                <th className="py-3 px-4 font-semibold text-slate-900">10 MB Attachment Fallback</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">File size cap</td>
                <td className="py-3 px-4 text-slate-700">≤ 500 KB (strict Apple limit)</td>
                <td className="py-3 px-4 text-slate-700">≤ 500 KB encoded (≤ 200 source frames)</td>
                <td className="py-3 px-4 text-slate-700">≤ 10 MB unmodified original bytes</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Peel onto chat bubbles</td>
                <td className="py-3 px-4 text-slate-700">Yes (iOS 16+)</td>
                <td className="py-3 px-4 text-slate-700">Yes once prepared (aspect-fit framing)</td>
                <td className="py-3 px-4 text-slate-700">Tap-to-send inline (heavier clips / iOS 16–17)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Max smooth frame rate</td>
                <td className="py-3 px-4 text-slate-700">Single frame (PNG / JPEG / WebP)</td>
                <td className="py-3 px-4 text-slate-700">Full-FPS across first 3 rungs (2× stride 4th rung)</td>
                <td className="py-3 px-4 text-slate-700">50 fps (20 ms GIF89a ceiling)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Recommended size</td>
                <td className="py-3 px-4 text-slate-700">300 – 618 px</td>
                <td className="py-3 px-4 text-slate-700">Up to 480 px longest edge</td>
                <td className="py-3 px-4 text-slate-700">Up to 600 px longest edge</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold text-slate-900 mb-4">Related Tools &amp; Guides</h2>
        <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
          <li>
            <Link href="/tools/compress-gif-for-imessage" className="text-pouch-deep hover:underline font-medium">
              Free Browser GIF Compressor &amp; MP4-to-GIF Converter (≤500 KB / ≤10 MB, zero uploads)
            </Link>
          </li>
          <li>
            <Link href="/blog/compress-gif-for-imessage-under-10mb-iphone" className="text-pouch-deep hover:underline font-medium">
              How to compress a GIF for iMessage under 10 MB on iPhone
            </Link>
          </li>
          <li>
            <Link href="/blog/trim-video-into-looping-gif-sticker" className="text-pouch-deep hover:underline font-medium">
              How MemePouch&apos;s 7-tier 50 fps → 10 fps encoder keeps GIFs under 10 MB
            </Link>
          </li>
          <li>
            <Link href="/blog/how-to-save-transparent-stickers-in-imessage" className="text-pouch-deep hover:underline font-medium">
              How to keep transparent PNG stickers clean in iMessage (no white box)
            </Link>
          </li>
          <li>
            <Link href="/blog/best-video-to-gif-apps-iphone-no-watermark" className="text-pouch-deep hover:underline font-medium">
              Best Video to GIF Apps for iPhone (No Watermark, 2026)
            </Link>
          </li>
        </ul>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(TOOL_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(FAQ_LD) }}
      />
    </div>
  );
}
