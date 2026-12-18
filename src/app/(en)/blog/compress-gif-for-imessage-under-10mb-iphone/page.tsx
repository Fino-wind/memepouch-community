import type { Metadata } from "next";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import BlogBreadcrumbs from "@/app/_components/BlogBreadcrumbs";
import RelatedGuides from "@/app/_components/RelatedGuides";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import {
  APP_ENTITY_ID,
  FOUNDER_ID,
  ORG_ID,
  WEBSITE_ID,
  safeJsonLd,
} from "@/app/_lib/schema";
import { APP_STORE_URL, siteUrl } from "@/app/site";

const SLUG = "/blog/compress-gif-for-imessage-under-10mb-iphone";
const TITLE = "Compress a GIF for iMessage Under 10 MB on iPhone";
const DESCRIPTION =
  "GIF too big or freezing in iMessage? Check Apple's 500 KB vs 10 MB limits in our free browser tool and auto-size 50 fps GIFs on iPhone without watermarks.";

export const metadata: Metadata = buildArticleMetadata({
  path: SLUG,
  title: TITLE,
  description: DESCRIPTION,
  publishedTime: "2026-12-14",
  modifiedTime: "2026-12-14",
});

export default function ArticlePage() {
  const ARTICLE_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: "en",
    headline: TITLE,
    description: DESCRIPTION,
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    about: [{ "@id": APP_ENTITY_ID }],
    image: siteUrl("/img/video-trim-gif.webp"),
    mainEntityOfPage: siteUrl(SLUG),
  };

  const HOWTO_LD = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Compress a GIF or video clip for iMessage under Apple's size limits on iPhone",
    description:
      "Inspect your GIF file size and frame rate locally with MemePouch's free browser checker, or let MemePouch auto-size your clip on iPhone under Apple's 500 KB / 10 MB limits.",
    totalTime: "PT30S",
    tool: [
      { "@type": "HowToTool", name: "Free iMessage Sticker & GIF Checker (in-browser)" },
      { "@type": "HowToTool", name: "MemePouch for iPhone & iPad (iOS 16+)" },
    ],
    step: [
      {
        "@type": "HowToStep",
        name: "Check your GIF's current size, dimensions, and frame rate",
        text: "Drop your GIF into the free MemePouch iMessage Sticker Checker right in Safari. Everything runs locally in your browser (zero uploads) and shows whether the file fits under 500 KB or 10 MB.",
      },
      {
        "@type": "HowToStep",
        name: "Trim the clip to the tightest reaction beat (2–5 seconds)",
        text: "File size scales linearly with duration and pixels. In MemePouch on iPhone or iPad, trim your source video or screen recording to one crisp loop (up to 10 seconds max; 2–5 seconds stays sharpest).",
      },
      {
        "@type": "HowToStep",
        name: "Let MemePouch's 7-step encoder pick the highest smooth quality under 10 MB",
        text: "Instead of manually guessing resolution and frame-skip sliders, MemePouch steps down automatically from 50 fps / 600 px through 33.3, 25, 20, 16.7, 12.5, and 10 fps until the GIF fits cleanly under 10 MB.",
      },
      {
        "@type": "HowToStep",
        name: "Send smoothly in iMessage (iOS 18+ full-FPS HEICS or 10 MB fallback)",
        text: "Visible animated stickers play live right inside the iMessage drawer (iOS 16+). On iOS 18+, MemePouch hardware-encodes ≤200-frame animated stickers into ≤500 KB .heics MSStickers for crisp native sizing and aspect-fit peel-and-stick onto chat bubbles once prepared, automatically falling back to the unmodified 10 MB animated attachment when a clip exceeds 200 frames or 500 KB as .heics (or on iOS 16/17).",
      },
    ],
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is the maximum GIF file size for iMessage on iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Apple enforces two separate caps in iMessage: native MSSticker items must stay under 500 KB, while animated message attachments can be up to 10 MB. MemePouch automatically encodes GIFs under 10 MB via a 7-step quality ladder, and on iOS 18+ hardware-encodes animated stickers into full-FPS HEICS under 500 KB when sending, falling back seamlessly to the 10 MB attachment whenever needed.",
        },
      },
      {
        "@type": "Question",
        name: "Why does compressing a GIF on web tools make it choppy or blurry?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Web compressors like Ezgif require guessing lossy sliders and dropping every second frame by hand, which turns smooth 30–50 fps clips into stuttery slideshows while forcing you to upload your private videos to a remote server. On-device encoding in MemePouch keeps full smooth motion up to 50 fps and 600 px without uploading anything.",
        },
      },
      {
        "@type": "Question",
        name: "How can I check why my GIF failed in iMessage right now?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Use the free in-browser MemePouch iMessage Sticker Checker at memepouch.com/tools/imessage-sticker-checker. It inspects file size, pixel dimensions, transparency, frame count, and FPS locally in your browser with zero uploads.",
        },
      },
      {
        "@type": "Question",
        name: "Why is 50 fps the highest frame rate for a real .gif file?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The GIF89a specification stores frame delays in hundredths of a second (centiseconds), and browsers/iOS clamp 1 cs delays up — making 2 cs (50 fps) the fastest smooth GIF frame rate on iPhone.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-24">
      <BlogBreadcrumbs
        current="Compress a GIF for iMessage Under 10 MB"
        currentHref={SLUG}
      />

      <article>
        <h1 className="text-[1.7rem] sm:text-4xl font-bold mb-2.5 text-slate-900 leading-tight">
          How to Compress a GIF for iMessage Under 10 MB on iPhone (2026)
        </h1>
        <p className="text-xs sm:text-sm text-ink-soft mb-4">
          <time dateTime="2026-12-18">Last updated 2026-12-18</time> · iPhone &amp; iPad
          (iOS 16 – 26) · 4 min read · By Fino-Wind
        </p>

        <AboveFoldCta
          label="Download MemePouch Free"
          meta="Auto-sizes GIFs under 10 MB · Up to 50 fps / 600 px · No watermark"
          location="blog_above_fold"
        />

        <aside className="not-prose mb-10 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-5 sm:p-7 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            Direct Answer / Check Free First, Then Auto-Size On-Device
          </p>
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug mb-3">
            When an animated GIF freezes as a still image or refuses to send in iMessage, it has
            crossed Apple&apos;s <strong>500 KB native sticker cap</strong> or{" "}
            <strong>10 MB animated attachment limit</strong>. Check the exact file size and frame
            rate locally in our{" "}
            <Link
              href="/tools/imessage-sticker-checker"
              className="text-blue-700 underline font-semibold"
            >
              free iMessage Sticker &amp; GIF Checker
            </Link>
            , or import the clip into <strong>MemePouch</strong>{" "}on iPhone or iPad to auto-size it
            on-device without watermarks, trial-and-error sliders, or uploading your video to web
            compressors. If you are on a desktop computer editing a one-off public GIF,{" "}
            <strong>Ezgif</strong> is a handy manual browser utility.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/tools/compress-gif-for-imessage"
              className="inline-flex items-center justify-center text-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition"
            >
              Compress GIF Under 10 MB Locally →
            </Link>
            <Link
              href="/tools/imessage-sticker-checker"
              className="inline-flex items-center justify-center text-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-slate-500 transition"
            >
              Check GIF Size &amp; FPS →
            </Link>
          </div>
        </aside>

        <p className="text-lg text-slate-700 mb-6 leading-relaxed">
          Compressing a GIF for iPhone Messages by hand is miserable: cut the resolution too far
          and the caption becomes unreadable; drop half the frames and your smooth reaction turns
          into a 10 fps flipbook; leave it at 12 MB and Messages either stalls or flattens it into
          a frozen first frame.
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Apple&apos;s Two iMessage Size Limits Explained
        </h2>
        <div className="not-prose overflow-x-auto my-6 rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-900">
              <tr>
                <th className="py-3 px-4 font-semibold">iMessage Delivery Path</th>
                <th className="py-3 px-4 font-semibold">Size Limit</th>
                <th className="py-3 px-4 font-semibold">Best For</th>
                <th className="py-3 px-4 font-semibold">How MemePouch Handles It</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Native Animated Sticker (iOS 18+ HEICS)</td>
                <td className="py-3 px-4">500 KB</td>
                <td className="py-3 px-4">Crisp animated stickers with transparent background, live drawer preview &amp; bubble peel-and-stick (once prepared)</td>
                <td className="py-3 px-4">Hardware-encodes ≤200-frame clips to ≤500 KB .heics MSSticker (aspect-fit bubble peel once cached)</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Animated Attachment Fallback</td>
                <td className="py-3 px-4">10 MB</td>
                <td className="py-3 px-4">Longer high-detail GIFs (&gt;200 frames, &gt;500 KB, or iOS 16–17)</td>
                <td className="py-3 px-4">Automatic 7-step ladder guarantees &lt;10 MB and falls back seamlessly</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Static Sticker (PNG / JPEG)</td>
                <td className="py-3 px-4">500 KB</td>
                <td className="py-3 px-4">Full-frame reaction memes that peel onto any chat bubble</td>
                <td className="py-3 px-4">Full-bleed sizing under 500 KB with alpha channel preserved</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          How MemePouch Auto-Compresses Without Ruining Motion
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          When you convert a video, screen recording, or Live Photo (up to 10 seconds) in MemePouch,
          you never have to guess compression percentages. MemePouch runs a deterministic 7-step
          quality ladder on-device until the finished GIF fits cleanly under 10 MB:
        </p>
        <ul className="text-slate-700 leading-relaxed mb-6 list-disc pl-6 space-y-2">
          <li>
            <strong>Step 1 (Peak smooth):</strong> <strong>50 fps</strong>, max 600 px on the
            longest edge (ideal for 1–3s clips).
          </li>
          <li>
            <strong>Steps 2–4 (Balanced motion):</strong> Steps down smoothly through{" "}
            <strong>33.3 fps</strong>, <strong>25 fps</strong>, and <strong>20 fps</strong>{" "}only
            when a longer or noisier clip exceeds the budget.
          </li>
          <li>
            <strong>Steps 5–7 (Long-clip safety net):</strong> Falls back to{" "}
            <strong>16.7 fps</strong>, <strong>12.5 fps</strong>, or <strong>10 fps</strong>{" "}so
            even a full 10-second busy recording always lands safely under iMessage&apos;s 10 MB
            limit without crashing or failing to send.
          </li>
        </ul>
        <p className="text-slate-700 leading-relaxed mb-8">
          Even better: visible animated stickers now play live right inside the MemePouch iMessage
          drawer (iOS 16+), and on iOS 18+ MemePouch hardware-encodes ≤200-frame animations into a
          compact animated HEICS sticker under Apple&apos;s 500 KB native cap — so it sends with
          zero gray border, peels cleanly onto chat bubbles once prepared, and automatically uses
          the 10 MB original attachment if the clip exceeds 200 frames or 500 KB as HEICS. (Deep
          dive:{" "}
          <Link
            href="/blog/why-imessage-gifs-stop-moving-send-as-still-image"
            className="text-pouch-deep underline"
          >
            why iMessage GIFs stop moving on iPhone
          </Link>
          .)
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          3 Quick Tips to Keep Every Reaction GIF Sharp &amp; Small
        </h2>
        <ol className="text-slate-700 leading-relaxed mb-8 list-decimal pl-6 space-y-3">
          <li>
            <strong>Crop away black bars and app UI first:</strong>{" "}Cropping out TikTok, X, or
            status-bar margins in Apple Photos before importing cuts pixel count by 30%–50%, giving
            the encoder way more budget for smooth frame rate.
          </li>
          <li>
            <strong>Keep loops between 1.5 and 5 seconds:</strong>{" "}A tight 3-second Smart Loop
            almost always fits at the top 50 fps / 33.3 fps rungs AND compresses cleanly under the
            500 KB iOS 18+ HEICS native sticker cap.
          </li>
          <li>
            <strong>Test suspicious files in 2 seconds before sending:</strong> Drop any existing{" "}
            <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.gif</code>,{" "}
            <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.png</code>, or{" "}
            <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.webp</code> into our{" "}
            <Link
              href="/tools/imessage-sticker-checker"
              className="text-pouch-deep underline"
            >
              free browser-side iMessage Sticker Checker
            </Link>{" "}
            to inspect exact byte size, frame count, and alpha channel locally.
          </li>
        </ol>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">FAQ</h2>
        <div className="space-y-6 mb-10">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Does the browser GIF checker upload my files to a server?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              No. The checker runs 100% client-side inside your browser memory with zero file
              uploads, and MemePouch&apos;s iOS encoder also runs 100% on-device with no server of
              mine.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Can I also compress a GIF for WhatsApp stickers?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Yes. WhatsApp requires animated stickers to be 512×512 WebP under 500 KB — MemePouch
              automatically re-encodes 3–30 stickers from your library to animated WebP and hands
              them straight to WhatsApp for free (
              <Link
                href="/blog/make-whatsapp-stickers-iphone"
                className="text-pouch-deep underline"
              >
                WhatsApp sticker pack guide
              </Link>
              ).
            </p>
          </div>
        </div>

        <div className="not-prose my-10 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">
              Never fight a GIF compressor slider on your iPhone again.
            </p>
            <p className="text-slate-400 text-sm">
              Auto-sized up to 50 fps / 600 px · No watermark · Free to try on iPhone &amp; iPad.
            </p>
          </div>
          <a
            href={APP_STORE_URL}
            data-track-location="blog_bottom_cta"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md hover:bg-slate-100 transition self-start sm:self-auto whitespace-nowrap"
          >
            Download MemePouch →
          </a>
        </div>

        <p className="text-xs text-ink-soft mt-6">
          Disclosure: I am the independent developer behind MemePouch. All encoding limits and iOS
          18+ HEICS details above reflect live v2.25 on the App Store as of December 2026.
        </p>

        <RelatedGuides href={SLUG} />
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(ARTICLE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(HOWTO_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(FAQ_LD) }}
      />
    </div>
  );
}
