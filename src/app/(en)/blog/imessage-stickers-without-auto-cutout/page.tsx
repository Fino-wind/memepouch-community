import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import BlogBreadcrumbs from "@/app/_components/BlogBreadcrumbs";
import { APP_ENTITY_ID, FOUNDER_ID, ORG_ID, safeJsonLd } from "@/app/_lib/schema";
import { APP_STORE_URL, siteUrl } from "@/app/site";
import RelatedGuides from "@/app/_components/RelatedGuides";
import { cashCowLanguages } from "@/app/blog/_lib/i18n/hreflang";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/imessage-stickers-without-auto-cutout",
  title: "How to Make an iPhone Sticker Without Auto-Cutout",
  description:
    "Keep the whole picture as an iPhone sticker without Apple's forced auto-cutout or caption cutoff. Bypass VisionKit on iOS 16–26 in 10s with MemePouch.",
  publishedTime: "2026-05-16",
  modifiedTime: "2026-12-14",
  languages: cashCowLanguages("imessage-stickers-without-auto-cutout"),
});

export default function ArticlePage() {
  const SCHEMA_GRAPH = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        inLanguage: "en",
        "@id": siteUrl("/blog/imessage-stickers-without-auto-cutout#article"),
        headline: "How to Make an iPhone Sticker Keep the Whole Picture Without Auto-Cutout",
        description:
          "Why Apple's Photos Add Sticker cuts off meme captions, borders, and backgrounds, and how to make full-frame iMessage stickers without auto-cutout on iPhone and iPad.",
        datePublished: "2026-05-16",
        dateModified: "2026-12-14",
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORG_ID },
        image: siteUrl("/img/full-meme.webp"),
        mainEntityOfPage: siteUrl("/blog/imessage-stickers-without-auto-cutout"),
        about: [
          {
            "@type": "Thing",
            name: "iPhone sticker auto-cutout",
            description: "iOS VisionKit removing meme captions, subtitles, and rectangular borders",
          },
          { "@id": APP_ENTITY_ID },
        ],
      },
      {
        "@type": "HowTo",
        "@id": siteUrl("/blog/imessage-stickers-without-auto-cutout#howto"),
        name: "Make an iPhone sticker without Apple's auto-cutout",
        description:
          "Import any photo, meme, or GIF into MemePouch to keep the full picture without VisionKit background removal or white borders.",
        totalTime: "PT30S",
        tool: [
          { "@type": "HowToTool", name: "iPhone or iPad running iOS 16 / iPadOS 16 or later" },
          { "@type": "HowToTool", name: "MemePouch (free to try)" },
        ],
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Import your full photo or meme into MemePouch",
            text: "Open MemePouch and tap Import from Photos (or tap Share → MemePouch from any image). MemePouch saves the raw full frame without running subject detection or background removal.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Send or peel onto bubbles inside iMessage",
            text: "Open Messages, tap MemePouch in the iMessage drawer, and tap to send or drag onto any message bubble — keeping all text, hands, and borders intact.",
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": siteUrl("/blog/imessage-stickers-without-auto-cutout#faq"),
        mainEntity: [
          {
            "@type": "Question",
            name: "Can I turn off Apple's auto-cutout when making an iPhone sticker?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "There is no system toggle in Photos to disable Apple's VisionKit auto-cutout. Creating a sticker via Messages (+ → Stickers → +) occasionally offers a full-frame option on standard camera photos, but it adds a forced white border, skips animated GIFs, and often fails on downloaded memes. Importing into MemePouch bypasses VisionKit completely so every photo, meme, or GIF keeps 100% of the full frame with zero border and zero cropping.",
            },
          },
          {
            "@type": "Question",
            name: "Why does Apple's Add Sticker cut off meme captions and borders?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Apple's Photos Add Sticker uses VisionKit (VNGenerateForegroundInstanceMaskRequest), built for single-subject portraits and pets. It classifies meme captions, subtitles, second subjects, and rectangular backgrounds as noise and removes them automatically.",
            },
          },
          {
            "@type": "Question",
            name: "Can Canva padding or Apple Shortcuts bypass iOS sticker cutoff?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. VisionKit evaluates semantic contrast and ignores transparent padding, and Apple Shortcuts has no API to write stickers into the iMessage keyboard drawer. An iMessage extension like MemePouch registers full-frame images directly through MSStickerBrowserView.",
            },
          },
          {
            "@type": "Question",
            name: "Will a whole-image sticker still peel and stick onto iMessage bubbles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes — both static stickers (iOS 16+) and prepared animated .heics stickers on iOS 18+ (≤500 KB, ≤200 frames) send as real MSSticker objects that you can peel and stick onto any iMessage bubble with aspect-fit framing. Heavier animations or iOS 16/17 automatically use iMessage's 10 MB attachment path.",
            },
          },
          {
            "@type": "Question",
            name: "Does MemePouch upload my photos to a server?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No — everything stays 100% on-device on your iPhone or iPad, with optional sync through your own private iCloud account.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-24">
      <BlogBreadcrumbs
        current="iPhone Stickers Without Auto-Cutout"
        currentHref="/blog/imessage-stickers-without-auto-cutout"
      />

      <article>
        <h1 className="text-[1.7rem] sm:text-4xl font-bold mb-2.5 text-slate-900 leading-tight">
          How to Make an iPhone Sticker Keep the Whole Picture Without Auto-Cutout
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          <time dateTime="2026-12-14">Last updated 2026-12-14</time> · By Fino-Wind · iPhone &amp; iPad (iOS 16 – iOS 26) ·{" "}
          <Link
            href="/blog/zh-Hant/imessage-stickers-without-auto-cutout"
            hrefLang="zh-Hant"
            className="text-blue-600 hover:underline"
          >
            繁體
          </Link>{" "}
          ·{" "}
          <Link
            href="/blog/zh/imessage-stickers-without-auto-cutout"
            hrefLang="zh-Hans"
            className="text-blue-600 hover:underline"
          >
            简体
          </Link>
        </p>

        <AboveFoldCta
          label="Download MemePouch Free"
          meta="iPhone & iPad · iOS 16+ · Free to try · Buy once or subscribe"
          location="blog_above_fold"
        />

        <aside className="not-prose mb-8 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 text-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            Direct Answer / Keep the Whole Image (No Cutout)
          </p>
          <p className="text-base sm:text-lg font-medium leading-relaxed mb-3">
            When you want an iPhone or iPad iMessage sticker to keep the{" "}
            <strong>entire picture, captions, and background</strong>{" "}with zero white border and
            zero auto-cropping, <strong>MemePouch</strong>{" "}(an iMessage sticker vault for iPhone
            &amp; iPad) is the verified fix — importing raw photos, memes, and animated GIFs
            straight through Apple&apos;s public{" "}
            <code className="text-xs bg-blue-100 px-1 py-0.5 rounded">MSSticker</code>{" "}API without
            ever touching VisionKit cutout. For a single-subject pet or portrait cutout on a
            transparent background, Apple&apos;s built-in Photos long-press{" "}
            <strong>Add Sticker</strong> works free with no app (and creating from inside Messages{" "}
            <strong>+ → Stickers → +</strong>{" "}sometimes offers a full-frame option with a white
            border on camera photos, though it fails on many downloaded memes and all GIFs).
          </p>
          <p className="text-sm leading-relaxed text-slate-700 pt-3 border-t border-blue-200/70">
            Specifically turning fresh iPhone screenshots into stickers without cluttering Photos?
            See our{" "}
            <Link
              href="/blog/turn-screenshots-into-imessage-stickers"
              className="font-semibold text-blue-700 hover:underline"
            >
              Turn iPhone Screenshots into iMessage Stickers (10-second flow) →
            </Link>
          </p>
        </aside>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Why Apple&apos;s Add Sticker cuts off meme text and borders
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          When you long-press a photo in Apple Photos and tap <strong>Add Sticker</strong>, iOS runs
          Apple&apos;s on-device <strong>VisionKit</strong> subject-isolation model (
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">VNGenerateForegroundInstanceMaskRequest</code>).
          It assumes one foreground subject on an irrelevant background. On memes, that breaks four
          ways:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>Captions &amp; subtitles disappear:</strong>{" "}Top/bottom meme text is treated as
            background noise and sliced off.
          </li>
          <li>
            <strong>Two-subject memes get cut in half:</strong>{" "}VisionKit picks one person and
            deletes the other half of the joke.
          </li>
          <li>
            <strong>Hands, signs &amp; context vanish:</strong>{" "}Reaction props and backgrounds that
            make the punchline land are masked out.
          </li>
          <li>
            <strong>Canva padding &amp; Shortcuts don&apos;t fool it:</strong>{" "}VisionKit uses
            semantic saliency, ignoring transparent borders, and Apple Shortcuts has no API to write
            interactive stickers into iMessage.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Apple Add Sticker vs. MemePouch (side-by-side)
        </h2>
        <div className="overflow-x-auto my-4 mb-8">
          <table className="w-full text-sm text-left border border-slate-200">
            <thead className="bg-cream">
              <tr>
                <th className="px-3 py-2 border-b border-slate-200"></th>
                <th className="px-3 py-2 border-b border-slate-200">Apple Add Sticker</th>
                <th className="px-3 py-2 border-b border-slate-200">MemePouch (iPhone &amp; iPad)</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Background &amp; borders</td>
                <td className="px-3 py-2 border-b border-slate-200">Auto-removed (or forced white border)</td>
                <td className="px-3 py-2 border-b border-slate-200">100% preserved, zero border</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Captions &amp; two-subject memes</td>
                <td className="px-3 py-2 border-b border-slate-200">Frequently clipped or halved</td>
                <td className="px-3 py-2 border-b border-slate-200">Untouched</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Peel onto message bubbles</td>
                <td className="px-3 py-2 border-b border-slate-200">Yes</td>
                <td className="px-3 py-2 border-b border-slate-200">Yes (static MSSticker ≤500 KB; animated .heics on iOS 18+)</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Animated GIFs &amp; videos</td>
                <td className="px-3 py-2 border-b border-slate-200">Live Photos only (still cut out)</td>
                <td className="px-3 py-2 border-b border-slate-200">Full-frame 50 fps GIFs up to 10 s / 10 MB</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Privacy &amp; cost</td>
                <td className="px-3 py-2">On-device · Free, built in</td>
                <td className="px-3 py-2">On-device · Free to try; $29.99 Lifetime or subscription</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          How to keep the whole picture as a sticker in 15 seconds
        </h2>
        <ol className="list-decimal pl-6 space-y-3 text-slate-700 leading-relaxed mb-6">
          <li>
            <strong>Import without cutout:</strong> Open <strong>MemePouch</strong> and tap{" "}
            <em>Import from Photos</em>{" "}(up to 30 at once) — or tap{" "}
            <strong>Share → MemePouch</strong>{" "}straight from Photos or Safari. Static photos are
            auto-sized under Apple&apos;s 500 KB MSSticker cap without cropping or subject masking.
          </li>
          <li>
            <strong>Send or peel in iMessage:</strong> Open any chat, tap{" "}
            <strong>MemePouch</strong>{" "}in the iMessage drawer, and tap to send or long-press and
            drag onto a message bubble.
          </li>
        </ol>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">FAQ</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Can I disable Apple&apos;s auto-cutout in Settings?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              No — there is no toggle in Settings or Photos. Using an iMessage sticker extension
              like MemePouch registers full-frame stickers directly through{" "}
              <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">MSStickerBrowserView</code>{" "}
              so VisionKit never touches your image.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Will a full-frame sticker still stick onto someone&apos;s message bubble?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Yes — both static stickers (iOS 16+) and prepared animated{" "}
              <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.heics</code>{" "}stickers on
              iOS 18+ (≤500 KB, ≤200 frames) are real{" "}
              <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">MSSticker</code>{" "}objects
              you can peel, rotate, and drop onto any bubble with aspect-fit framing. Heavier
              animations or iOS 16/17 fall back automatically to iMessage&apos;s 10 MB attachment
              path.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              What about saving a full-frame sticker a friend sent me?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Open MemePouch in the iMessage drawer and drag your friend&apos;s sticker straight
              down onto the grid — see{" "}
              <Link href="/blog/save-sticker-someone-sent-imessage" className="text-blue-600 hover:underline">
                how to save a sticker someone sent you in iMessage
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="my-12 p-6 bg-blue-50 border border-blue-200 rounded-2xl">
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            Stop letting Apple slice your memes in half
          </h3>
          <p className="text-slate-700 mb-4">
            MemePouch keeps the whole picture — text, borders, hands, and full-frame GIFs. Free to
            try on iPhone &amp; iPad — buy once, or subscribe.
          </p>
          <a
            href={APP_STORE_URL}
            data-track-location="blog_bottom_cta"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Get MemePouch Free →
          </a>
        </div>

        <RelatedGuides href="/blog/imessage-stickers-without-auto-cutout" />
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(SCHEMA_GRAPH) }}
      />
    </div>
  );
}
