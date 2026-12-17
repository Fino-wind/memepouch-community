import type { Metadata } from "next";
import Link from "next/link";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import BlogBreadcrumbs from "@/app/_components/BlogBreadcrumbs";
import RelatedGuides from "@/app/_components/RelatedGuides";
import { APP_ENTITY_ID, FOUNDER_ID, ORG_ID, safeJsonLd } from "@/app/_lib/schema";
import { APP_STORE_URL, siteUrl } from "@/app/site";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/why-imessage-gifs-stop-moving-send-as-still-image",
  title: "Why Do GIFs Stop Moving in iMessage? (500KB vs 10MB)",
  description:
    "GIFs freeze into still images in iMessage? Fix Low Quality Image Mode, Apple's 500 KB MSSticker cap vs 10 MB limit, and keep every frame moving.",
  publishedTime: "2026-12-05",
  modifiedTime: "2026-12-14",
});

export default function WhyIMessageGifsStopMovingPage() {
  const SCHEMA_GRAPH = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        inLanguage: "en",
        "@id": siteUrl(
          "/blog/why-imessage-gifs-stop-moving-send-as-still-image#article",
        ),
        headline:
          "Why Do GIFs Stop Moving When Sent in iMessage on iPhone? (500 KB vs 10 MB Fix)",
        description:
          "Why animated GIFs, APNGs, WebPs, and stickers freeze into still images in iMessage: Low Quality Image Mode, Apple's 500 KB MSSticker ceiling vs 10 MB insertAttachment limit, GIF89a 50 fps clamping, and automatic .heics / 7-tier encoding.",
        datePublished: "2026-12-05",
        dateModified: "2026-12-14",
        author: { "@id": FOUNDER_ID },
        publisher: { "@id": ORG_ID },
        about: [{ "@id": APP_ENTITY_ID }],
        image: siteUrl("/img/video-trim-gif.webp"),
        mainEntityOfPage: siteUrl(
          "/blog/why-imessage-gifs-stop-moving-send-as-still-image",
        ),
      },
      {
        "@type": "FAQPage",
        "@id": siteUrl(
          "/blog/why-imessage-gifs-stop-moving-send-as-still-image#faq",
        ),
        mainEntity: [
          {
            "@type": "Question",
            name: "Why do my GIFs stop moving when I send them in iMessage?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Three root causes cover nearly every frozen GIF in iMessage: (1) Settings → Messages → Low Quality Image Mode is on (or Accessibility → Motion → Auto-Play Animated Images is off); (2) an app pushed a >500 KB animation through Apple's strict MSSticker path or flattened it to frame 0; or (3) the file saved from X/TikTok/Safari was actually an MP4 or JPEG instead of a .gif. MemePouch fixes file-size and routing freezes automatically via iOS 18+ hardware .heics MSStickers (≤500 KB) with a 7-tier 50 fps encoder and seamless 10 MB attachment fallback.",
            },
          },
          {
            "@type": "Question",
            name: "What is Apple's file size limit for animated GIFs and stickers in iMessage?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Apple's peel-and-stick MSSticker API enforces a hard 500 KB limit, while MSConversation.insertAttachment allows up to 10 MB for animated GIFs, APNGs, WebPs, and HEICS sequences. MemePouch automatically routes each file through the right track so animations never freeze or get stripped.",
            },
          },
          {
            "@type": "Question",
            name: "What is the maximum smooth FPS for a GIF in iMessage?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "50 fps (20 ms / 2 centiseconds per frame). Because GIF89a stores delays in 1/100 s increments and iOS clamps delays ≤10 ms down to 100 ms (10 fps), 50 fps is the real smooth ceiling.",
            },
          },
          {
            "@type": "Question",
            name: "How can I check why a specific GIF stopped moving before sending?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Drop the file into MemePouch's free local iMessage Sticker & GIF Size / FPS Checker at memepouch.com/tools/imessage-sticker-checker — it runs 100% in your browser with zero uploads and flags >500 KB / >10 MB sizes, ≤10 ms clamped frame delays, or static single-frame files instantly.",
            },
          },
        ],
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-24">
      <BlogBreadcrumbs
        current="Why iMessage GIFs Stop Moving"
        currentHref="/blog/why-imessage-gifs-stop-moving-send-as-still-image"
      />

      <article>
        <h1 className="text-[1.7rem] sm:text-4xl font-bold mb-2.5 text-ink leading-tight">
          Why Do GIFs Stop Moving When Sent in iMessage? (500 KB vs 10 MB Fix)
        </h1>
        <p className="text-xs sm:text-sm text-ink-soft mb-4">
          <time dateTime="2026-12-14">Last updated 2026-12-14</time> · By Fino-Wind · iPhone &amp; iPad (iOS 16 – iOS 26)
        </p>

        <AboveFoldCta
          label="Download MemePouch Free"
          meta="iPhone & iPad · iOS 16+ · Free to try · Buy once or subscribe"
          location="blog_above_fold"
        />

        {/* Direct Answer / Scoped Verdict */}
        <aside className="not-prose mb-10 pouch-card p-5 sm:p-7 border-pouch/25 bg-cream">
          <p className="text-xs font-bold uppercase tracking-wider text-pouch-deep mb-2">
            Direct Answer / Keep Every GIF Moving in iMessage
          </p>
          <p className="text-base sm:text-lg font-medium text-ink leading-snug mb-3">
            When animated GIFs freeze into still images in iMessage after ruling out{" "}
            <strong>Low Quality Image Mode</strong>{" "}and <strong>Reduce Motion</strong>,{" "}
            <strong>MemePouch</strong>{" "}(a private meme vault and video-to-GIF app for iPhone &amp;
            iPad) fixes the underlying size and routing limits automatically — hardware-encoding
            full-FPS{" "}
            <code className="text-xs bg-paper border border-line px-1 py-0.5 rounded">.heics</code>{" "}
            stickers on iOS 18+ (≤500 KB), auto-cascading videos down a 7-tier 50 fps ladder under
            10 MB, and falling back cleanly to iMessage&apos;s 10 MB attachment track so frames
            never freeze. Before changing apps, check two iOS switches (Low Quality Image Mode off,
            Auto-Play Animated Images on) or drop a broken file into our free local{" "}
            <strong>500 KB / 10 MB GIF Checker &amp; Compressor</strong>{" "}below.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/tools/imessage-sticker-checker"
              className="inline-flex items-center justify-center text-center rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-ink hover:border-pouch transition"
            >
              Inspect a Frozen GIF Locally (500 KB / 10 MB Tool) →
            </Link>
            <Link
              href="/tools/compress-gif-for-imessage"
              className="inline-flex items-center justify-center text-center rounded-full border border-line bg-paper px-5 py-2.5 text-sm font-semibold text-pouch-deep hover:border-pouch transition"
            >
              Compress GIF Under 10 MB in Browser →
            </Link>
          </div>
        </aside>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-ink">
          1. Quick 30-second iOS settings check (rule this out first)
        </h2>
        <ul className="list-disc pl-6 space-y-2 mb-6 text-ink-soft leading-relaxed">
          <li>
            <strong>Turn off Low Quality Image Mode:</strong>{" "}Open{" "}
            <strong>Settings → Apps → Messages</strong>{" "}(or <strong>Settings → Messages</strong>)
            and toggle <strong>Low Quality Image Mode</strong>{" "}off — when on, iOS strips animation
            frames to save cellular data.
          </li>
          <li>
            <strong>Enable Auto-Play Animated Images:</strong>{" "}Open{" "}
            <strong>Settings → Accessibility → Motion</strong>{" "}and verify{" "}
            <strong>Auto-Play Animated Images</strong>{" "}is <strong>On</strong>{" "}(and{" "}
            <strong>Reduce Motion</strong>{" "}isn&apos;t pausing previews).
          </li>
          <li>
            <strong>Check file type &amp; bubble color:</strong>{" "}Swipe up on the file in Photos — if
            it says <strong>JPEG/HEIF</strong>{" "}or <strong>MP4</strong>{" "}(common when saving from X or
            copy-pasting from Safari), it is not a real{" "}
            <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">.gif</code>.
            Green SMS/MMS bubbles also flatten large GIFs on carrier networks.
          </li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-ink">
          2. The real engineering cause: Apple&apos;s 500 KB vs. 10 MB split
        </h2>
        <p className="text-ink-soft leading-relaxed mb-4">
          Even with iOS settings fixed, GIFs freeze because Apple&apos;s Messages framework splits
          media across two hard caps:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6 text-ink-soft leading-relaxed">
          <li>
            <strong>
              Peel-and-stick{" "}
              <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">MSSticker</code>{" "}
              track — hard 500 KB cap:
            </strong>{" "}
            Push an uncompressed 1–5 MB reaction GIF into{" "}
            <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">MSSticker</code>{" "}
            and iOS either rejects it or strips it down to frame 0.
          </li>
          <li>
            <strong>
              Inline{" "}
              <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">insertAttachment</code>{" "}
              track — up to 10 MB:
            </strong>{" "}
            Keeps every raw frame and timing intact across GIF, APNG, animated WebP, and HEICS.
          </li>
          <li>
            <strong>GIF89a 10 ms frame-delay clamping:</strong>{" "}iOS clamps any GIF frame delay
            ≤10 ms (1 centisecond) all the way down to 100 ms (10 fps). The real smooth ceiling on
            iPhone is <strong>20 ms = 50 fps</strong>.
          </li>
        </ol>
        <p className="text-ink-soft leading-relaxed mb-8">
          <strong>How MemePouch solves all three automatically:</strong>{" "}Static stickers route
          through <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">MSSticker</code>{" "}
          (≤500 KB, peel-and-stick, RGBA transparency intact). On iOS 18+, animated stickers
          hardware-encode to full-FPS{" "}
          <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">.heics</code>{" "}
          MSStickers (≤500 KB, native sticker scale with no frosted box) — and on iOS 16/17 or any
          animation over 200 frames / 500 KB, MemePouch seamlessly falls back to{" "}
          <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">insertAttachment</code>{" "}
          (≤10 MB) with zero lost frames.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-ink">
          3. How each iPhone path handles animated GIFs &amp; stickers
        </h2>
        <div className="overflow-x-auto mb-10 rounded-2xl border border-line bg-cream shadow-sticker">
          <table className="w-full text-left border-collapse text-sm min-w-[620px]">
            <thead>
              <tr className="border-b-2 border-line">
                <th className="py-3 px-4 font-semibold text-ink">Capability</th>
                <th className="py-3 px-4 font-bold text-pouch-deep bg-pouch/8 border-x border-line">
                  MemePouch (iPhone &amp; iPad)
                </th>
                <th className="py-3 px-4 font-semibold text-ink-soft">Apple Stickers / #images</th>
                <th className="py-3 px-4 font-semibold text-ink-soft">Web Tools (Ezgif)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              <tr>
                <td className="py-3 px-4 font-medium text-ink">500 KB vs 10 MB routing</td>
                <td className="py-3 px-4 font-semibold text-emerald-700 bg-pouch/8 border-x border-line">
                  iOS 18+ .heics MSSticker (≤500 KB) + auto ≤10 MB fallback
                </td>
                <td className="py-3 px-4 text-ink-soft">Live Photos only / online #images only</td>
                <td className="py-3 px-4 text-ink-soft">Manual compress &amp; download</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-ink">Video → GIF auto-sizing</td>
                <td className="py-3 px-4 font-semibold text-emerald-700 bg-pouch/8 border-x border-line">
                  7-tier cascade: 50 fps / 600 px → 10 fps / 200 px (&lt;10 MB) + Smart Loop
                </td>
                <td className="py-3 px-4 text-ink-soft">No standard video import</td>
                <td className="py-3 px-4 text-ink-soft">Cloud upload required</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-ink">Save friends&apos; animated stickers</td>
                <td className="py-3 px-4 font-semibold text-emerald-700 bg-pouch/8 border-x border-line">
                  Drag-and-drop in drawer (raw bytes kept)
                </td>
                <td className="py-3 px-4 text-ink-soft">Hangs on third-party stickers</td>
                <td className="py-3 px-4 text-rose-700">Not possible</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-medium text-ink">Offline search</td>
                <td className="py-3 px-4 font-semibold text-emerald-700 bg-pouch/8 border-x border-line">
                  7-frame Neural Engine AI (iOS 18+) + OCR &amp; tags (iOS 16+)
                </td>
                <td className="py-3 px-4 text-rose-700">#images requires internet</td>
                <td className="py-3 px-4 text-rose-700">None</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-ink">
          4. Fix a broken GIF or convert a clip in 30 seconds
        </h2>
        <ol className="list-decimal pl-6 space-y-3 mb-8 text-ink-soft leading-relaxed">
          <li>
            <strong>Diagnose any existing file locally:</strong>{" "}Drop it into our{" "}
            <Link href="/tools/imessage-sticker-checker" className="text-pouch-deep underline font-medium">
              iMessage Sticker &amp; GIF Size / FPS Checker
            </Link>{" "}
            to spot &gt;500 KB / &gt;10 MB files, clamped ≤10 ms delays, or single-frame stills in
            your browser with zero uploads.
          </li>
          <li>
            <strong>Convert MP4s or screen recordings cleanly:</strong>{" "}Share any video, Live Photo,
            or screen recording from Photos → <strong>MemePouch</strong>, trim up to 10 seconds with{" "}
            <strong>Smart Loop</strong>{" "}(dHash + Boomerang fallback), and MemePouch encodes down the
            exact centisecond-aligned ladder (<strong>50 fps / 600 px</strong> →{" "}
            <strong>33.3 fps</strong> → <strong>25 fps</strong> → <strong>20 fps</strong> →{" "}
            <strong>16.7 fps</strong> → <strong>12.5 fps</strong> → <strong>10 fps / 200 px</strong>)
            under 10 MB with zero watermarks.
          </li>
          <li>
            <strong>Keep friends&apos; animated stickers moving:</strong>{" "}Open MemePouch in the
            iMessage drawer and drag the sticker straight down — raw animated bytes save verbatim (
            <Link href="/blog/save-sticker-someone-sent-imessage" className="text-pouch-deep underline font-medium">
              drag-save guide
            </Link>
            ).
          </li>
        </ol>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-ink">FAQ</h2>
        <div className="space-y-6 mb-10">
          <div>
            <h3 className="text-lg font-semibold text-ink mb-2">
              Why do my GIFs stop moving when I send them in iMessage?
            </h3>
            <p className="text-ink-soft leading-relaxed">
              Either <strong>Low Quality Image Mode</strong> / <strong>Reduce Motion</strong>{" "}is
              blocking playback, the file wasn&apos;t saved as a true{" "}
              <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">.gif</code>,
              or an app pushed a &gt;500 KB animation through Apple&apos;s strict{" "}
              <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">MSSticker</code>{" "}
              path. MemePouch auto-routes via iOS 18+{" "}
              <code className="text-sm bg-paper border border-line px-1 py-0.5 rounded">.heics</code>{" "}
              and the 10 MB attachment path so animations play every time.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-ink mb-2">
              What is the maximum smooth FPS for an animated GIF in iMessage?
            </h3>
            <p className="text-ink-soft leading-relaxed">
              <strong>50 fps</strong>{" "}(20 ms per frame). Delays ≤10 ms get clamped back to 10 fps by
              iOS ImageIO.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-ink mb-2">
              Does MemePouch work on iPad and WhatsApp too?
            </h3>
            <p className="text-ink-soft leading-relaxed">
              Yes — native on iPhone and iPad (iOS 16+ / iPadOS 16+) with private iCloud sync,
              offline 7-frame AI GIF search, and free animated WebP pack export to WhatsApp. Free to
              try — $29.99 one-time Lifetime unlock or monthly/yearly subscription.
            </p>
          </div>
        </div>

        <div className="not-prose mt-10 rounded-3xl bg-ink text-paper p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">
              Keep every animated GIF &amp; sticker moving in iMessage.
            </p>
            <p className="text-paper/75 text-sm">
              Free to try on iPhone &amp; iPad (iOS 16+). Buy once, or subscribe — your call. Zero
              ads.
            </p>
          </div>
          <a
            href={APP_STORE_URL}
            data-track-location="blog_bottom_cta"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink shadow-md hover:bg-sun transition self-start sm:self-auto whitespace-nowrap shrink-0"
          >
            Download MemePouch →
          </a>
        </div>

        <RelatedGuides href="/blog/why-imessage-gifs-stop-moving-send-as-still-image" />
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(SCHEMA_GRAPH) }}
      />
    </div>
  );
}
