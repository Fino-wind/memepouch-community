import type { Metadata } from "next";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import {
  APP_ENTITY_ID,
  FOUNDER_ID,
  ORG_ID,
  WEBSITE_ID,
  buildBreadcrumbLd,
  safeJsonLd,
} from "@/app/_lib/schema";
import { siteUrl } from "@/app/site";
import GifCompressorClient from "./GifCompressorClient";

const SLUG = "/tools/compress-gif-for-imessage";
const TITLE = "Free iMessage GIF Compressor & MP4 to GIF (No Upload)";
const DESCRIPTION =
  "Compress GIFs under 500 KB or 10 MB and convert MP4, MOV, or X/Reddit clips into looping GIFs 100% locally in your browser — zero uploads, zero watermarks.";

export const metadata: Metadata = buildPageMetadata({
  path: SLUG,
  title: TITLE,
  description: DESCRIPTION,
});

const TOOL_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "iMessage GIF Compressor & MP4 to GIF Converter",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any (runs locally in browser)",
  url: siteUrl(SLUG),
  isPartOf: { "@id": WEBSITE_ID },
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: { "@id": FOUNDER_ID },
  creator: { "@id": ORG_ID },
  isRelatedTo: { "@id": APP_ENTITY_ID },
  description: DESCRIPTION,
};

const BREADCRUMB_LD = buildBreadcrumbLd([
  { name: "Home", href: "/" },
  { name: "Tools", href: "/tools/imessage-sticker-checker" },
  { name: "iMessage GIF Compressor & MP4 to GIF", href: SLUG },
]);

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Does this GIF compressor or MP4-to-GIF converter upload my files?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Decoding, resizing, color quantization, and GIF89a LZW encoding all run 100% inside your browser memory using JavaScript and Canvas — there is no server of mine receiving your GIFs or videos.",
      },
    },
    {
      "@type": "Question",
      name: "Should I compress my GIF under 500 KB or under 10 MB for iMessage?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pick Under 500 KB if you need to fit Apple's strict MSSticker file-size ceiling, or Under 10 MB to keep sharp motion for iMessage animated attachments. On iPhone and iPad, MemePouch handles both automatically (including hardware full-FPS HEICS stickers under 500 KB on iOS 18+ with automatic 10 MB fallback).",
      },
    },
    {
      "@type": "Question",
      name: "Can I convert X (Twitter) or Reddit MP4 files into looping GIFs here?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Switch to the MP4 / Video to GIF tab, drop any .mp4, .mov, or .webm clip, set Start and End times (up to 10 seconds), pick your frame rate and width, and download a real infinitely looping .gif with zero watermarks.",
      },
    },
  ],
};

export default function CompressGifToolPage() {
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
          <li>
            <Link
              href="/tools/imessage-sticker-checker"
              className="hover:text-ink transition-colors"
            >
              Tools
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-ink-soft font-medium">GIF Compressor &amp; MP4 to GIF</li>
        </ol>
      </nav>

      <h1 className="text-[1.75rem] sm:text-4xl font-bold tracking-tight text-slate-900 mb-2.5 leading-tight">
        Free iMessage GIF Compressor &amp; MP4 to GIF Converter
      </h1>
      <p className="text-sm sm:text-base text-slate-600 mb-4 leading-relaxed">
        Shrink oversized GIFs under Apple&apos;s <strong>500 KB</strong> or{" "}
        <strong>10 MB</strong> iMessage caps, or turn saved <strong>MP4 / MOV / WebM</strong>{" "}
        clips (from X, Reddit, or screen recordings) into infinitely looping GIFs — 100% locally in
        your browser with zero uploads and zero watermarks.
      </p>

      <AboveFoldCta
        label="Auto-Convert on iPhone & iPad with MemePouch"
        meta="iPhone & iPad · 50 fps Smart Loop · iOS 18+ HEICS + 10 MB fallback · Free to try"
        location="tool_cta"
      />

      <GifCompressorClient />

      <section className="mt-14">
        <h2 className="text-2xl font-semibold text-slate-900 mb-4">
          Browser Tool vs Native iPhone &amp; iPad App
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white mb-8">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="py-3 px-4 font-semibold text-slate-900">Workflow</th>
                <th className="py-3 px-4 font-semibold text-slate-900">This Browser Tool</th>
                <th className="py-3 px-4 font-semibold text-slate-900">MemePouch (iPhone &amp; iPad)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Privacy</td>
                <td className="py-3 px-4">100% local in browser RAM (zero uploads)</td>
                <td className="py-3 px-4">100% on-device + optional private iCloud sync</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Video → GIF speed &amp; loops</td>
                <td className="py-3 px-4">Manual Start / End trim &amp; FPS picker</td>
                <td className="py-3 px-4">Share Sheet 1-tap + Smart Loop + 50 fps 7-step ladder</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">Sending inside Messages</td>
                <td className="py-3 px-4">Download .gif to Files / Photos first</td>
                <td className="py-3 px-4">One tap inside the iMessage drawer + offline AI search</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-slate-900">iOS 18+ full-FPS .heics</td>
                <td className="py-3 px-4">GIF89a output only</td>
                <td className="py-3 px-4">Hardware full-FPS .heics (&le;500 KB) + 10 MB fallback</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold text-slate-900 mb-4">FAQ</h2>
        <div className="space-y-5 mb-10">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-1.5">
              Does this tool upload my GIFs or videos to any server?
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Never. Every pixel is decoded, resized, quantized, and LZW-encoded locally inside
              your browser tab — there is no server of mine receiving your files.
            </p>
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-1.5">
              Why does my compressed GIF still loop cleanly in iMessage?
            </h3>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Every multi-frame GIF produced here writes the{" "}
              <code className="text-xs bg-slate-100 px-1 py-0.5 rounded">NETSCAPE2.0</code>{" "}
              infinite-loop extension and enforces frame delays of at least 20 ms (50 fps GIF89a
              ceiling) so iOS Messages never freezes playback after one loop.
            </p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-slate-900 mb-4">Related Tools &amp; Guides</h2>
        <ul className="space-y-2 text-sm sm:text-base text-slate-700 list-disc pl-5">
          <li>
            <Link
              href="/tools/imessage-sticker-checker"
              className="text-pouch-deep hover:underline font-medium"
            >
              Free iMessage Sticker &amp; GIF Size / FPS Checker
            </Link>
          </li>
          <li>
            <Link
              href="/blog/compress-gif-for-imessage-under-10mb-iphone"
              className="text-pouch-deep hover:underline font-medium"
            >
              How to Compress a GIF for iMessage Under 10 MB on iPhone (2026)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/why-imessage-gifs-stop-moving-send-as-still-image"
              className="text-pouch-deep hover:underline font-medium"
            >
              Why Do GIFs Stop Moving in iMessage? (500 KB vs 10 MB)
            </Link>
          </li>
          <li>
            <Link
              href="/blog/save-gif-from-x-twitter-to-iphone"
              className="text-pouch-deep hover:underline font-medium"
            >
              How to Save a GIF from X (Twitter) on iPhone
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
        dangerouslySetInnerHTML={{ __html: safeJsonLd(BREADCRUMB_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(FAQ_LD) }}
      />
    </div>
  );
}
