import type { Metadata } from "next";
import { buildArticleMetadata } from "@/app/_lib/metadata";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import BlogBreadcrumbs from "@/app/_components/BlogBreadcrumbs";
import { APP_ENTITY_ID, FOUNDER_ID, ORG_ID, safeJsonLd } from "@/app/_lib/schema";
import { APP_STORE_URL, siteUrl } from "@/app/site";
import RelatedGuides from "@/app/_components/RelatedGuides";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/save-sticker-someone-sent-imessage",
  title: "Save a Friend's iMessage Sticker (Even When Save Hangs)",
  description:
    "Apple's Save to Stickers hangs on third-party & animated stickers. Drag any friend's sticker straight into MemePouch in 10s — full frame, no cutout.",
  publishedTime: "2026-05-07",
  modifiedTime: "2026-12-15",
  languages: {
    en: "/blog/save-sticker-someone-sent-imessage",
    "zh-Hans": "/blog/zh/save-imessage-sticker-friend",
    "zh-Hant": "/blog/zh-Hant/save-imessage-sticker-friend",
    "x-default": "/blog/save-sticker-someone-sent-imessage",
  },
});

export default function ArticlePage() {
  const ARTICLE_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: "en",
    headline: "How to Save a Sticker Someone Sent You on iMessage (Even When Save Hangs)",
    description:
      "How to save a sticker a friend sent in iMessage: native Apple cutouts save via Save to Stickers, while third-party, full-frame, and animated stickers hang and require dragging straight into MemePouch.",
    datePublished: "2026-05-07",
    dateModified: "2026-12-15",
    author: { "@id": FOUNDER_ID },
    publisher: { "@id": ORG_ID },
    about: [{ "@id": APP_ENTITY_ID }],
    image: siteUrl("/img/drag-save.webp"),
    mainEntityOfPage: siteUrl("/blog/save-sticker-someone-sent-imessage"),
  };

  const HOWTO_LD = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Save an iMessage sticker someone sent you",
    description:
      "Open MemePouch in the iMessage app drawer below the chat and drag your friend's sticker straight down onto the grid — works even when Apple's Save to Stickers hangs.",
    totalTime: "PT10S",
    tool: [
      { "@type": "HowToTool", name: "iPhone or iPad running iOS 16 / iPadOS 16 or later" },
      { "@type": "HowToTool", name: "MemePouch (free to try on the App Store)" },
    ],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Open MemePouch in the iMessage drawer",
        text: "Tap the MemePouch icon in the iMessage app drawer below the chat so your sticker grid is open.",
        url: siteUrl("/blog/save-sticker-someone-sent-imessage#step-open-drawer"),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Long-press your friend's sticker",
        text: "Touch and hold the sticker in the conversation until it detaches into a floating preview under your finger.",
        url: siteUrl("/blog/save-sticker-someone-sent-imessage#step-long-press"),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Drag straight down into the MemePouch grid",
        text: "Drag the floating sticker straight down onto the MemePouch grid and release. The sticker saves instantly with full animation and quality intact.",
        url: siteUrl("/blog/save-sticker-someone-sent-imessage#step-drop"),
      },
    ],
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "My friend sent me a sticker on iMessage — how do I save it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If it is a third-party sticker, full-frame meme, or animated sticker where Apple's Save to Stickers hangs or redirects to the App Store, open MemePouch in the iMessage app drawer, long-press the sticker in chat, and drag it straight down onto the MemePouch grid to save it permanently with animation intact. If your friend sent a native Apple Photos cutout, Genmoji, or Memoji, long-press → Sticker Details / Emoji Details → Save to Stickers works natively.",
        },
      },
      {
        "@type": "Question",
        name: "Why does Save to Stickers hang when I tap it on a friend's sticker?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On third-party sticker payloads, tapping Save to Stickers launches Apple's StickersUltraExtension and the iOS sticker daemon (stickersd) drops its XPC connection, causing the save to stall indefinitely. Dragging the sticker into an iMessage extension with a drop target like MemePouch bypasses that stalled system path.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need two fingers to drag a sticker into MemePouch?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No — open MemePouch in the iMessage drawer first so the grid sits below the chat, then drag the sticker straight down with one finger. You only need a second finger if you already started holding the sticker before opening the drawer.",
        },
      },
      {
        "@type": "Question",
        name: "Does the GIF animation survive the drag?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. MemePouch saves the incoming animated bytes verbatim without re-encoding, so frame timing and quality match what your friend sent.",
        },
      },
      {
        "@type": "Question",
        name: "Why doesn't screenshotting a friend's sticker work well?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Screenshots freeze animated stickers into frame 0, capture chat bubbles, and save a flat photo instead of a reusable sticker in your keyboard drawer. Dragging into MemePouch keeps animation and puts it one tap away inside iMessage.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-24">
      <BlogBreadcrumbs
        current="Save an iMessage Sticker Someone Sent You"
        currentHref="/blog/save-sticker-someone-sent-imessage"
      />

      <article>
        <h1 className="text-[1.7rem] sm:text-4xl font-bold mb-2.5 text-slate-900 leading-tight">
          My Friend Sent Me a Sticker on iMessage — How Do I Save It? (2026)
        </h1>
        <p className="text-xs sm:text-sm text-ink-soft mb-4">
          <time dateTime="2026-12-15">Last updated 2026-12-15</time> · By Fino-Wind · iPhone &amp; iPad (iOS 16 – iOS 26) ·{" "}
          <Link
            href="/blog/zh/save-imessage-sticker-friend"
            hrefLang="zh-Hans"
            className="text-pouch-deep underline"
          >
            简体中文
          </Link>{" "}
          ·{" "}
          <Link
            href="/blog/zh-Hant/save-imessage-sticker-friend"
            hrefLang="zh-Hant"
            className="text-pouch-deep underline"
          >
            繁體中文
          </Link>
        </p>

        <AboveFoldCta
          label="Save Friends' Stickers Free"
          meta="iPhone & iPad · iOS 16+ · Free to try · Buy once or subscribe"
          location="blog_above_fold"
        />

        <aside className="not-prose mb-10 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-5 sm:p-7 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            Direct Answer / Save Any Received iMessage Sticker
          </p>
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug mb-3">
            When a friend sends a third-party, full-frame, or animated sticker on iMessage and
            Apple&apos;s <strong>Save to Stickers</strong> button hangs or opens the App Store,{" "}
            <strong>MemePouch</strong>{" "}(an iMessage sticker vault for iPhone &amp; iPad) is the
            verified drag-and-drop fix: open MemePouch in the iMessage drawer, long-press the
            sticker, and drag it straight down onto the grid to save it permanently with animation
            intact. For native Apple Photos cutouts, Genmoji, or Memoji, long-press →{" "}
            <strong>Sticker Details</strong>{" "}(or <strong>Emoji Details</strong>) →{" "}
            <strong>Save to Stickers</strong> works natively with no extra app.
          </p>
          <a
            href={APP_STORE_URL}
            data-track-location="blog_direct_answer_card"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-700 hover:underline"
          >
            Get MemePouch Free on App Store →
          </a>
        </aside>

        <figure className="not-prose mb-10 rounded-2xl border border-slate-200 bg-slate-900 p-5 sm:p-6 text-white">
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {[
              {
                src: "/img/step-menu.webp",
                n: "1",
                caption: "iOS Save hangs on 3rd-party stickers",
                alt: "iMessage long-press menu on a third-party sticker where Save to Stickers hangs",
              },
              {
                src: "/img/drag-save.webp",
                n: "2",
                caption: "Drag straight down into MemePouch",
                alt: "Long-pressing a friend's cat sticker in iMessage and dragging it straight into the MemePouch drawer grid",
              },
              {
                src: "/img/imessage-vault.webp",
                n: "3",
                caption: "Saved in your vault — ready to search",
                alt: "Friend's sticker saved inside the MemePouch iMessage vault with search bar and GIFs ready",
              },
            ].map((s) => (
              <div key={s.n} className="text-center">
                <div className="relative rounded-[1.6rem] bg-white/10 p-1">
                  <img src={s.src} alt={s.alt} className="block w-full h-auto rounded-[1.35rem]" loading="lazy" />
                  <span className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-amber-300 text-slate-900 text-xs font-bold flex items-center justify-center shadow">
                    {s.n}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-300 leading-snug">{s.caption}</p>
              </div>
            ))}
          </div>
        </figure>

        <section aria-labelledby="three-step-summary" className="not-prose mb-10">
          <h2 id="three-step-summary" className="text-2xl font-semibold mb-4 text-slate-900">
            How to save a friend&apos;s sticker in 10 seconds (one finger)
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <li id="step-open-drawer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center mb-2.5 text-sm">1</div>
              <h3 className="font-semibold text-slate-900 mb-1">Open MemePouch drawer</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Tap MemePouch in the iMessage apps bar below the chat so your grid is already visible.</p>
            </li>
            <li id="step-long-press" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center mb-2.5 text-sm">2</div>
              <h3 className="font-semibold text-slate-900 mb-1">Long-press the sticker</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Hold your friend&apos;s sticker in the chat until it lifts into a floating preview.</p>
            </li>
            <li id="step-drop" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-700 font-bold flex items-center justify-center mb-2.5 text-sm">3</div>
              <h3 className="font-semibold text-slate-900 mb-1">Drag down onto the grid</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Drop it onto the MemePouch grid. Saved verbatim — animation &amp; quality intact.</p>
            </li>
          </ol>
          <p className="text-sm text-slate-600 mt-3 leading-relaxed">
            Already started holding a sticker before opening the drawer? Keep holding with one
            finger, tap MemePouch in the iMessage apps bar with another finger, then release.
          </p>
        </section>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Why Apple&apos;s &quot;Save to Stickers&quot; hangs on third-party stickers
        </h2>
        <p className="text-slate-700 leading-relaxed mb-4">
          On iOS 17 through iOS 26, long-pressing a friend&apos;s third-party sticker shows the same
          <strong> Save to Stickers</strong>{" "}button Apple uses for native Photos cutouts. When you
          tap it, Apple&apos;s{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">StickersUltraExtension</code>{" "}
          calls the system sticker daemon (
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code>) over XPC —
          and on third-party payloads that XPC connection drops repeatedly, stalling forever or
          redirecting to the App Store.{" "}
          <Link href="/blog/why-apple-stickers-cannot-be-saved" className="text-pouch-deep underline">
            Read the full iOS stickersd XPC breakdown →
          </Link>
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Why conventional workarounds fail
        </h2>
        <ul className="list-disc pl-6 space-y-2.5 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>Restarting or toggling iCloud Messages:</strong> Cannot alter the sandboxed{" "}
            <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code>{" "}XPC drop on
            third-party payloads.
          </li>
          <li>
            <strong>Screenshotting or forwarding:</strong>{" "}Screenshots freeze animated stickers into
            frame 0 and capture chat bubbles; forwarding only copies the same un-saveable payload.
          </li>
          <li>
            <strong>Older third-party sticker apps:</strong> Most never registered a{" "}
            <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">UIDropInteraction</code>{" "}drop
            target on their iMessage extension. MemePouch explicitly wires up drop import and writes
            animated payloads verbatim without re-encoding.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Sending it back — instant auto-collapse &amp; bubble peel
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          Once saved in MemePouch, animated stickers play smoothly right inside the iMessage
          drawer, and tapping any sticker{" "}
          <strong>auto-collapses the drawer back to your chat</strong>{" "}with the sticker ready to
          send. Static stickers peel and stick onto bubbles via{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">MSSticker</code>, and on iOS
          18+ animated stickers hardware-encode to{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.heics</code>{" "}so prepared
          moving stickers can peel and stick onto bubbles too (with automatic 10 MB attachment
          fallback for heavier clips or iOS 16/17). Need the file in Photos too? Long-press it in
          MemePouch and tap <strong>Save to Photos</strong>.
        </p>

        <h2 className="text-2xl font-semibold mt-10 mb-4 text-slate-900">
          Troubleshooting: if the drag snaps back
        </h2>
        <ul className="list-disc pl-6 space-y-2 mb-8 text-slate-700 leading-relaxed">
          <li>
            <strong>Context menu opened instead of lifting:</strong>{" "}Hold slightly steadier until
            the sticker visibly detaches into a floating preview before dragging down.
          </li>
          <li>
            <strong>Released outside the grid:</strong>{" "}Wait until your finger is inside
            MemePouch&apos;s lower drawer area before letting go.
          </li>
        </ul>

        <p className="text-slate-700 leading-relaxed mb-8">
          Want to build your own stickers from photos, TikToks, or videos too? See{" "}
          <Link
            href="/blog/import-stickers-five-ways"
            className="text-pouch-deep underline font-medium"
          >
            all 5 ways to import stickers into MemePouch
          </Link>{" "}
          or check the{" "}
          <Link href="/faq" className="text-pouch-deep underline font-medium">
            FAQ
          </Link>
          .
        </p>

        <div className="not-prose mt-10 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">Save the next sticker your friend sends you.</p>
            <p className="text-slate-300 text-sm">
              Free to try on iPhone &amp; iPad. Buy once, or subscribe — your call.
            </p>
          </div>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md hover:bg-slate-100 transition self-start sm:self-auto whitespace-nowrap"
          >
            Get MemePouch Free →
          </a>
        </div>

        <RelatedGuides href="/blog/save-sticker-someone-sent-imessage" />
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
