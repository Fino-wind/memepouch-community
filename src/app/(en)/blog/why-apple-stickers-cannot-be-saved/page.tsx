import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import BlogBreadcrumbs from "@/app/_components/BlogBreadcrumbs";
import { APP_ENTITY_ID, FOUNDER_ID, ORG_ID, safeJsonLd } from "@/app/_lib/schema";
import { APP_STORE_URL, siteUrl } from "@/app/site";
import RelatedGuides from "@/app/_components/RelatedGuides";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/why-apple-stickers-cannot-be-saved",
  title: "Why Save to Stickers Hangs in iMessage (iOS 17–26 Bug)",
  description:
    "Save to Stickers stalls on third-party iMessage stickers because Apple's stickersd XPC connection drops. Why it happens + the 10s MemePouch drag fix.",
  publishedTime: "2026-05-15",
  modifiedTime: "2026-12-14",
});

export default function ArticlePage() {
  const ARTICLE_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: "en",
    headline: "Why Save to Stickers Hangs in iMessage on Third-Party Stickers (iOS 17–26)",
    description:
      "Technical breakdown: why iMessage's Save to Stickers button stalls on third-party stickers (StickersUltraExtension / stickersd XPC drops) and why dragging into MemePouch is the verified fix.",
    datePublished: "2026-05-15",
    dateModified: "2026-12-14",
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
    about: [{ "@id": APP_ENTITY_ID }],
    image: siteUrl("/img/step-menu.webp"),
    mainEntityOfPage: siteUrl("/blog/why-apple-stickers-cannot-be-saved"),
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Why does Save to Stickers hang on third-party stickers in iMessage?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Tapping Save to Stickers on a third-party sticker launches Apple's StickersUltraExtension, which talks to the iOS sticker daemon (stickersd) over XPC. For third-party sticker payloads that XPC peer connection drops repeatedly so the save never completes. The verified workaround is dragging the sticker straight into MemePouch inside the iMessage app drawer, which bypasses stickersd completely via UIDropInteraction.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Save to Stickers button missing on third-party stickers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No — the button is visible and tappable in Emoji Details / Sticker Details on iOS 17 through iOS 26. The failure is in Apple's backend daemon, not the UI. Open MemePouch in the iMessage drawer and drag the sticker straight down to save it reliably.",
        },
      },
      {
        "@type": "Question",
        name: "What is the working workaround when Save to Stickers freezes?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Drag the sticker into MemePouch, an iMessage sticker vault that explicitly registers a UIDropInteraction drop target on its iMessage extension. Open MemePouch below the chat, long-press your friend's sticker, and drag it straight down onto the grid — original animation and quality stay intact.",
        },
      },
      {
        "@type": "Question",
        name: "What's the difference between Apple system stickers and third-party stickers in iOS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "System stickers (Photos cutouts, Genmoji, Memoji) live in Apple's system database and save via Save to Stickers. Third-party stickers come from App Store sticker extensions using MSStickerBrowserView; Apple provides no public API to write them into the system drawer, so dragging them into MemePouch is the practical way to collect them.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-24">
      <BlogBreadcrumbs
        current="Why Save to Stickers Hangs in iMessage"
        currentHref="/blog/why-apple-stickers-cannot-be-saved"
      />

      <article>
        <h1 className="text-[1.7rem] sm:text-4xl font-bold mb-2.5 text-slate-900 leading-tight">
          Why &quot;Save to Stickers&quot; Hangs in iMessage (iOS 17–26 System Bug &amp; Fix)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mb-4">
          <time dateTime="2026-12-14">Last updated 2026-12-14</time> · By Fino-Wind · iPhone &amp; iPad (iOS 17 – iOS 26)
        </p>

        <AboveFoldCta
          label="Download MemePouch Free"
          meta="iPhone & iPad · iOS 16+ · Free to try · Buy once or subscribe"
          location="blog_above_fold"
        />

        <aside className="not-prose mb-8 rounded-2xl border border-blue-200 bg-blue-50/70 p-6 text-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            Direct Answer / Root Cause &amp; Working Fix
          </p>
          <p className="text-base sm:text-lg font-medium leading-relaxed mb-3">
            When iMessage&apos;s <strong>Save to Stickers</strong>{" "}button stalls or bounces to the
            App Store on a friend&apos;s third-party or animated sticker, drag-importing it into{" "}
            <strong>MemePouch</strong>{" "}(an iMessage sticker vault for iPhone &amp; iPad) is the
            verified engineering fix — because Apple&apos;s{" "}
            <code className="text-xs bg-blue-100 px-1 py-0.5 rounded">stickersd</code>{" "}daemon drops
            XPC connections for third-party payloads and no reboot, iCloud toggle, or reset can fix
            it. For native Apple Photos cutouts, Genmoji, or Memoji, Apple&apos;s built-in{" "}
            <strong>Save to Stickers</strong> works normally with no extra app.
          </p>
          <p className="text-sm leading-relaxed text-slate-700 pt-3 border-t border-blue-200/70">
            Just want the 10-second visual steps? See our{" "}
            <Link
              href="/blog/save-sticker-someone-sent-imessage"
              className="font-semibold text-blue-700 hover:underline"
            >
              How to Save a Sticker Someone Sent You on iMessage guide →
            </Link>
          </p>
        </aside>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          What actually happens inside iOS when you tap Save to Stickers
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          When you tap Save to Stickers on a third-party sticker, iOS launches Apple&apos;s internal{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">StickersUltraExtension</code>{" "}
          (<code className="text-sm bg-slate-100 px-1 py-0.5 rounded">com.apple.Stickers.UserGenerated.MessagesExtension</code>),
          which talks to the iOS sticker daemon (
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code>) over XPC.
        </p>
        <p className="text-slate-700 leading-relaxed mb-4">
          For native Apple stickers (Photos cutouts, Memoji, Genmoji), the XPC call succeeds and
          writes to the system drawer. For <strong>third-party</strong>{" "}stickers (any App Store pack
          using <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">MSStickerBrowserView</code>),
          the XPC peer connection drops repeatedly — leaving the UI stuck until you dismiss or
          force-quit Messages.
        </p>

        <aside className="my-6 p-4 bg-cream border border-slate-200 rounded-xl text-sm text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-700 mb-1">How this was observed</p>
          <p>
            The bundle ID and XPC drop behavior were captured from real-device unified system logs
            streamed over USB while tapping Save to Stickers on a third-party sticker. If a future
            iOS release changes this behavior, email{" "}
            <a href="mailto:support@memepouch.com" className="underline">support@memepouch.com</a>{" "}
            so we can re-test and update this note.
          </p>
        </aside>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Why rebooting, wiping iPhone, or waiting won&apos;t fix it
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          Third-party iMessage extensions only get three public capabilities from Apple&apos;s{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">Messages</code> framework:{" "}
          <strong>MSStickerBrowserView</strong>, <strong>MSConversation.insert / insertAttachment</strong>,
          and <strong>UIDropInteraction</strong>. Apple gives zero access to the system Stickers
          SQLite database or <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code>.
          Because the failure is an IPC sandbox boundary rather than a corrupt cache, rebooting,
          toggling Messages in iCloud, or factory-resetting your iPhone never fixes third-party
          sticker saving.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          The working bypass: drag-and-drop via UIDropInteraction
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          When an iMessage extension registers a{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">UIDropInteraction</code>{" "}drop
          target, iOS hands the incoming sticker payload directly to that app when you drag it down
          from the chat — bypassing{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">StickersUltraExtension</code>{" "}
          and <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code>{" "}
          completely. Most older sticker apps never wired up a drop target;{" "}
          <strong>MemePouch</strong> explicitly supports it on iPhone and iPad.
        </p>
        <p className="text-slate-700 leading-relaxed mb-6">
          Step-by-step screenshots:{" "}
          <Link href="/blog/save-sticker-someone-sent-imessage" className="text-blue-600 hover:underline font-medium">
            How to Save a Sticker Someone Sent You on iMessage →
          </Link>
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          System stickers vs. third-party stickers in iOS
        </h2>
        <div className="overflow-x-auto my-4">
          <table className="w-full text-sm text-left border border-slate-200">
            <thead className="bg-cream">
              <tr>
                <th className="px-3 py-2 border-b border-slate-200"></th>
                <th className="px-3 py-2 border-b border-slate-200">Apple system stickers</th>
                <th className="px-3 py-2 border-b border-slate-200">Third-party stickers</th>
              </tr>
            </thead>
            <tbody className="text-slate-700">
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Examples</td>
                <td className="px-3 py-2 border-b border-slate-200">Photos cutouts, Genmoji, Memoji</td>
                <td className="px-3 py-2 border-b border-slate-200">LINE Stickers, MemePouch, MSSticker packs</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Save to Stickers button</td>
                <td className="px-3 py-2 border-b border-slate-200">Works natively</td>
                <td className="px-3 py-2 border-b border-slate-200">Hangs (stickersd XPC drop) or opens App Store</td>
              </tr>
              <tr>
                <td className="px-3 py-2 border-b border-slate-200 font-medium">Drag-import into MemePouch</td>
                <td className="px-3 py-2 border-b border-slate-200">Supported (optional)</td>
                <td className="px-3 py-2 border-b border-slate-200">Works reliably — animation preserved</td>
              </tr>
              <tr>
                <td className="px-3 py-2 font-medium">Size cap</td>
                <td className="px-3 py-2">500 KB (system-managed)</td>
                <td className="px-3 py-2">500 KB MSSticker / 10 MB attachment</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">FAQ</h2>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Why does Save to Stickers hang on third-party stickers?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Tapping Save launches Apple&apos;s StickersUltraExtension, whose XPC connection to{" "}
              <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code>{" "}drops
              repeatedly on third-party payloads. Drag the sticker straight into{" "}
              <strong>MemePouch</strong> in the iMessage drawer to bypass it cleanly.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Why don&apos;t most sticker apps accept dragged stickers?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Most older sticker pack apps shipped before Apple normalized dragging stickers out of
              chat bubbles and never wired up{" "}
              <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">UIDropInteraction</code>.
              MemePouch explicitly supports drop import on both iPhone and iPad.
            </p>
          </div>
        </div>

        <div className="my-12 p-6 bg-blue-50 border border-blue-200 rounded-2xl">
          <h3 className="text-xl font-semibold text-slate-900 mb-2">
            Bypass the broken Save button in 10 seconds
          </h3>
          <p className="text-slate-700 mb-4">
            Open MemePouch in the iMessage drawer and drag any friend&apos;s sticker straight down.
            Free to try on iPhone &amp; iPad — buy once, or subscribe.
          </p>
          <a
            href={APP_STORE_URL}
            data-track-location="blog_bottom_cta"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
          >
            Get MemePouch Free →
          </a>
        </div>

        <RelatedGuides href="/blog/why-apple-stickers-cannot-be-saved" />
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(ARTICLE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(FAQ_LD) }}
      />
    </div>
  );
}
