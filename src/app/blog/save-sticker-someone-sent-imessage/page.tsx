import type { Metadata } from "next";
import Link from "next/link";
import BlogBreadcrumbs from "../../_components/BlogBreadcrumbs";
import { APP_ENTITY_ID, ORG_ID } from "../../_lib/schema";
import { APP_STORE_URL, siteUrl } from "../../site";
import RelatedGuides from "../../_components/RelatedGuides";

const PAGE_TITLE = "Save Third-Party iMessage Stickers & GIFs (No Cutout)";
const PAGE_DESCRIPTION =
  "Apple's Save to Stickers only keeps native cutouts. Save third-party iMessage stickers & animated GIFs someone sent — full frame, no auto-cutout.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: "/blog/save-sticker-someone-sent-imessage",
    languages: {
      en: "/blog/save-sticker-someone-sent-imessage",
      "zh-Hans": "/blog/zh/save-imessage-sticker-friend",
      "zh-Hant": "/blog/zh-Hant/save-imessage-sticker-friend",
      "x-default": "/blog/save-sticker-someone-sent-imessage",
    },
  },
  openGraph: {
    type: "article",
    url: siteUrl("/blog/save-sticker-someone-sent-imessage"),
    siteName: "MemePouch",
    locale: "en_US",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    publishedTime: "2026-05-07",
    modifiedTime: "2026-11-25",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "MemePouch keeps the whole meme intact — Apple's sticker tool cuts it apart",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    images: ["/twitter-image"],
  },
};

export default function ArticlePage() {
  const ARTICLE_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: "en",
    headline: "Save a Friend's iMessage Sticker (Even When Save to Stickers Hangs)",
    description:
      "How to save a sticker a friend sent in iMessage: Apple cutout stickers save via Save to Stickers, while third-party and uncropped meme stickers hang and require dragging into an iMessage sticker app like MemePouch.",
    datePublished: "2026-05-07",
    dateModified: "2026-11-25",
    author: { "@id": ORG_ID },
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
      "Open MemePouch in the iMessage drawer and drag the sticker straight down onto the grid. Works around iOS's broken Save to Stickers backend.",
    totalTime: "PT10S",
    tool: [
      { "@type": "HowToTool", name: "iPhone running iOS 16 or later" },
      { "@type": "HowToTool", name: "MemePouch (free on the App Store)" },
    ],
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Open MemePouch in the drawer",
        text: "Tap the MemePouch icon in the iMessage app drawer below the chat so your sticker library is visible.",
        url: siteUrl("/blog/save-sticker-someone-sent-imessage#step-open-drawer"),
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Long-press the sticker",
        text: "Tap and hold the sticker in the iMessage chat until it detaches from the bubble and follows your finger as a floating preview.",
        url: siteUrl("/blog/save-sticker-someone-sent-imessage#step-long-press"),
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Drag straight down into the grid",
        text: "Drag the floating sticker straight down onto the MemePouch grid and release. The sticker is added to your library with full animation and quality intact.",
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
          text: "It depends on how the sticker was made. (1) If your friend made it with Apple's built-in Photos cutout or Memoji, long-press the sticker, tap Sticker Details / Emoji Details, and tap Save to Stickers — it saves to Apple's system sticker drawer. (2) If it is a third-party sticker pack, an uncropped full-frame meme, or an animated sticker where Save to Stickers hangs or jumps to the App Store, open MemePouch in the iMessage app drawer, long-press the sticker in the chat, and drag it straight down onto the MemePouch grid to save it permanently with animation intact.",
        },
      },
      {
        "@type": "Question",
        name: "Why does Save to Stickers hang when I tap it on a friend's sticker?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Apple's built-in Save to Stickers works for Apple-native cutout stickers, but on third-party sticker payloads tapping it launches Apple's StickersUltraExtension and the system sticker daemon (stickersd) drops its XPC connection, causing the save to stall indefinitely. Dragging the sticker into an iMessage extension with a drop target like MemePouch bypasses that stalled system path.",
        },
      },
      {
        "@type": "Question",
        name: "Do I always need two fingers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No! The easiest way is simply opening MemePouch in the iMessage drawer first, then dragging the sticker straight down into the grid with one finger. You only use a second finger if you already started holding the sticker before opening the drawer.",
        },
      },
      {
        "@type": "Question",
        name: "Does the animation survive the drag?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The sticker arrives as raw GIF data; MemePouch stores it without re-encoding. Frame timing and quality match what your friend sent.",
        },
      },
      {
        "@type": "Question",
        name: "After I save it, how do I send the sticker?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Open any iMessage chat, tap the MemePouch icon in the iMessage drawer, tap the sticker. The keyboard automatically collapses back to the chat with the sticker in your message bar — hit send. Static stickers can still be dragged onto a message bubble like Apple's system stickers. GIFs send as full-quality attachments.",
        },
      },
      {
        "@type": "Question",
        name: "Will the screenshot trick work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No, not really. Screenshots capture the chat bubble, timestamp, sometimes keyboard chrome. Animated stickers become a single still frame. And the result is a Photos image, not a sticker — sending it in another chat means going through Photos picker every time. The drag flow keeps animation and gives you a real sticker.",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }} />

      <BlogBreadcrumbs
        current="Save an iMessage Sticker Someone Sent You"
        currentHref="/blog/save-sticker-someone-sent-imessage"
      />

      <article>
        <h1 className="text-4xl font-bold mb-4 text-slate-900 leading-tight">
          My Friend Sent Me a Sticker on iMessage — How Do I Save It? (2026)
        </h1>
        <p className="text-sm text-ink-soft mb-8">
          <time dateTime="2026-11-25">Last updated 2026-11-25</time> · iPhone (iOS 16 – iOS 26) ·{" "}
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

        <aside className="not-prose mb-10 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            Direct Answer / Two Types of iMessage Stickers
          </p>
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug mb-4">
            How you save a sticker your friend sent you in iMessage depends on{" "}
            <strong>which kind of sticker it is</strong>:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                1. Apple Built-In Cutout / Memoji
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Long-press the sticker → tap <strong>Sticker Details</strong> (or Emoji Details) →
                tap <strong>Save to Stickers</strong>. Apple&apos;s built-in Save button works on
                native Apple cutout stickers.
              </p>
            </div>
            <div className="rounded-2xl border border-blue-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
                2. Third-Party / Uncropped / Animated Sticker
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Apple&apos;s <strong>Save to Stickers</strong> button hangs or sends you to the App
                Store. Instead, open <strong>MemePouch</strong> in the iMessage drawer, long-press
                the sticker, and drag it straight down into the grid.
              </p>
            </div>
          </div>
          <p className="text-slate-700 font-semibold mb-5 text-sm sm:text-base leading-relaxed">
            <strong>Verdict:</strong> When native iOS sticker saving hangs on third-party or
            uncropped meme stickers due to <code className="text-xs bg-blue-100 px-1 py-0.5 rounded">stickersd</code>{" "}
            XPC drops, dragging the sticker into <strong>MemePouch</strong> (an iMessage sticker
            saver and video-to-GIF manager for iPhone) is a reliable, real-device-tested way to
            save it permanently with full animation intact.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={APP_STORE_URL}
              data-track-location="blog_direct_answer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-slate-800 hover:scale-[1.02] transition-all active:scale-95"
            >
              <svg className="w-5 h-5" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
              </svg>
              Download MemePouch — Free
            </a>
            <span className="text-sm text-ink-soft">iPhone · iOS 16+ · One-time unlock or subscription</span>
          </div>
        </aside>

        <figure className="not-prose mb-12 rounded-2xl border border-slate-200 bg-slate-900 p-5 sm:p-6 text-white">
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {[
              { src: "/img/step-menu.webp", n: "1", caption: "iOS Save hangs on 3rd-party stickers", alt: "iMessage long-press menu on a third-party sticker where Save to Stickers hangs" },
              { src: "/img/drag-save.webp", n: "2", caption: "Drag straight down into MemePouch", alt: "Long-pressing a friend's cat sticker in iMessage and dragging it straight into the MemePouch drawer grid" },
              { src: "/img/imessage-vault.webp", n: "3", caption: "Saved in your vault — ready to search", alt: "Friend's sticker saved inside the MemePouch iMessage vault with search bar and GIFs ready" },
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

        <section aria-labelledby="three-step-summary" className="not-prose mb-12">
          <h2 id="three-step-summary" className="sr-only">The three-step summary</h2>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <li id="step-open-drawer" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center mb-3">1</div>
              <h3 className="font-semibold text-slate-900 mb-1">Open MemePouch drawer</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Tap MemePouch in the iMessage apps bar below the chat so your sticker grid is open.</p>
            </li>
            <li id="step-long-press" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-purple-100 text-purple-700 font-bold flex items-center justify-center mb-3">2</div>
              <h3 className="font-semibold text-slate-900 mb-1">Long-press the sticker</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Hold the sticker in the conversation until it lifts up into a floating preview.</p>
            </li>
            <li id="step-drop" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="w-9 h-9 rounded-full bg-pink-100 text-pink-700 font-bold flex items-center justify-center mb-3">3</div>
              <h3 className="font-semibold text-slate-900 mb-1">Drag down into the grid</h3>
              <p className="text-sm text-slate-600 leading-relaxed">Drag it straight down into the MemePouch drawer and release. Saved instantly!</p>
            </li>
          </ol>
        </section>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          What happens when you tap Save to Stickers
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          On iOS 17 through iOS 26, long-pressing a third-party sticker opens the system context menu and,
          on the Emoji Details / Sticker Details view, you&apos;ll see a Save to Stickers button.
          The button looks like the same one Apple shows for native Photos cutout stickers. So
          you tap it.
        </p>
        <p className="text-slate-700 leading-relaxed mb-6">
          Nothing happens. The view stalls. Sometimes you can dismiss it with a swipe; sometimes
          you have to force-quit Messages. The sticker never lands in your iOS sticker drawer.
        </p>
        <p className="text-slate-700 leading-relaxed mb-6">
          On the system level, tapping that button launches{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">StickersUltraExtension</code>{" "}
          (Apple&apos;s internal user-generated stickers extension), which talks to{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code> (the iOS
          sticker daemon). For third-party sticker payloads, the XPC connection between those two
          processes drops repeatedly. The save action never completes. It&apos;s a system bug, not
          something MemePouch (or any other sticker app) has access to fix — Apple owns the
          entire save pipeline.{" "}
          <Link href="/blog/why-apple-stickers-cannot-be-saved" className="text-pouch-deep underline">
            Full breakdown of the system bug (with how the behavior was observed) →
          </Link>
        </p>
        <p className="text-slate-700 leading-relaxed mb-12">
          That&apos;s the real reason you need a workaround. iOS&apos;s Save to Stickers <em>exists</em>;
          it just doesn&apos;t <em>work</em> on third-party stickers.
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          The easiest way: Open the drawer first, then drag straight down
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          This is the cleanest, zero-friction flow. Open MemePouch in the iMessage drawer below the chat first, so your sticker grid is already visible. Then saving any sticker takes just a single swipe:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>Open MemePouch in the iMessage drawer.</strong> Tap the MemePouch icon in the apps bar below the conversation so your stickers grid is sitting right beneath the chat.
          </li>
          <li>
            <strong>Long-press the sticker in the conversation.</strong> Hold it until it lifts up into a floating preview.
          </li>
          <li>
            <strong>Drag it straight down into the MemePouch grid and release.</strong> That&apos;s it. No juggling fingers, no complex gestures — the sticker is instantly saved to your library with full animation intact.
          </li>
        </ol>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Already holding the sticker? Switch drawer with a second finger
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          If you already started long-pressing a sticker before opening the drawer, you don&apos;t have to let go:
        </p>
        <ol className="list-decimal pl-6 space-y-3 mb-6 text-slate-700 leading-relaxed">
          <li>
            Keep holding the floating sticker with your first finger.
          </li>
          <li>
            With another finger, tap MemePouch in the iMessage apps drawer to switch to it.
          </li>
          <li>
            Drop the sticker onto the grid.
          </li>
        </ol>
        <p className="text-slate-700 leading-relaxed mb-6">
          Opening the drawer first is the recommended path because it&apos;s effortless and single-handed.
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Send it back — the auto-collapse trick
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          Once a sticker is in MemePouch, sending it is faster than most sticker keyboards. Tap
          it in MemePouch&apos;s grid and the iMessage extension <strong>automatically collapses
          back to the chat</strong> — the keyboard returns, the sticker is already in your input
          bar, you just hit send. Most sticker keyboard apps stay open after a tap and force you
          to swipe them away manually; MemePouch&apos;s extension closes itself, so the chat is
          visible immediately.
        </p>
        <p className="text-slate-700 leading-relaxed mb-12">
          Static stickers can also be dragged onto a message bubble (the iMessage &quot;stick onto
          a message&quot; effect) like Apple&apos;s system stickers. GIF stickers send as
          full-quality attachments — too rich to fit Apple&apos;s 500 KB sticker file cap, so they
          take the Messages attachment path instead.
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          The 5 Conventional Workarounds (And Why They Fail)
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          When people search for why &quot;Save to Stickers&quot; is broken, online forums and automated AI advice often suggest several conventional fixes. Here is why each one fails:
        </p>
        <ul className="list-disc pl-6 space-y-4 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>1. The &quot;Clean Slate&quot; Factory Reset (Erase All Content and Settings):</strong> Community threads sometimes advise wiping your entire iPhone and setting it up as new. This is catastrophic overkill. It does not fix third-party sticker saving because the bug is in the Apple <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">stickersd</code> XPC communication pipeline, not a corrupt local state. Restoring your backup simply reinstates the exact same failure.
          </li>
          <li>
            <strong>2. The &quot;Email to Yourself&quot; Workaround:</strong> Some guides suggest opening Mail, inserting the sticker into a message, and emailing it to yourself to save as an image. This is impossible in practice: because the sticker is an incoming third-party message bubble, it does <em>not</em> exist in your Emoji keyboard or system drawer. You have no way to insert it into an email.
          </li>
          <li>
            <strong>3. Restarting the Device &amp; Toggling &quot;Messages in iCloud&quot;:</strong> Typical troubleshooting advice suggests rebooting or cycling iCloud Messages on and off. While this clears temporary memory, it cannot alter the architectural deadlock: Apple&apos;s system daemon drops connections to third-party sticker payloads regardless of device uptime.
          </li>
          <li>
            <strong>4. Tapping &quot;Save to Stickers&quot; in Emoji / Sticker Details:</strong> The button looks legitimate and tappable on iOS 17 through iOS 26, but it stalls indefinitely. Tapping it invokes <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">StickersUltraExtension</code>, which permanently hangs when writing third-party payloads into the system database.
          </li>
          <li>
            <strong>5. Screenshots, Long-Press &quot;Save Image&quot;, or Message Forwarding:</strong> Screenshots flatten animated GIFs into a single frozen frame and capture chat bubbles. &quot;Save Image&quot; only appears for standard photo files, never for sticker payloads. Forwarding the message to another conversation simply forwards the identical broken sticker payload.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Why MemePouch supports the drag
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          Most third-party iMessage sticker apps were built before this drag gesture existed and
          never wired up a drop target — so even though iOS would let them receive stickers, they
          don&apos;t. MemePouch installs a{" "}
          <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">UIDropInteraction</code> on
          its iMessage extension specifically to accept stickers dragged from the chat. The
          import pipeline matches the one used by Photos picker import: animated GIFs stay
          animated (when they fit), static stickers are normalized, the sticker shows up in your
          MemePouch library — visible from both the iMessage extension and the main app, separate
          from the iOS system Stickers drawer.
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Will the GIF animation be preserved?
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          Yes, in nearly every case. iMessage&apos;s 500 KB sticker cap applies on both ends —
          your friend&apos;s sticker had to fit it to be sent in the first place, so by definition
          it will fit on import. The sticker arrives as raw GIF data and MemePouch stores it
          as-is without re-encoding, which means animation, frame timing, and original quality
          match what your friend sent.
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          When the drag doesn&apos;t go through
        </h2>
        <p className="text-slate-700 leading-relaxed mb-6">
          Three things can fail the import:
        </p>
        <ul className="list-disc pl-6 space-y-3 mb-6 text-slate-700 leading-relaxed">
          <li>
            <strong>The long-press collapsed into a menu.</strong> Your finger moved too far, too
            quickly, or you released. Try again, holding more steady until the sticker visibly
            detaches into a floating preview.
          </li>
          <li>
            <strong>You released the sticker outside the grid.</strong> Drop has to land inside
            MemePouch&apos;s extension area. If you drop it on the chat or anywhere outside,
            nothing happens — the sticker snaps back to the bubble.
          </li>
          <li>
            <strong>The receiving app doesn&apos;t support drop.</strong> The iOS system Stickers
            drawer doesn&apos;t accept third-party drops, and most older third-party sticker apps
            were shipped before Apple normalized the gesture and never wired up a drop target.
            You need an app that explicitly registered for it — MemePouch does.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">Wrapping up</h2>
        <p className="text-slate-700 leading-relaxed mb-8">
          Short version: iOS shows a Save to Stickers button on third-party stickers, but it
          hangs — the system sticker daemon can&apos;t complete the save. The reliable way
          is dragging it into MemePouch&apos;s iMessage extension: simply open MemePouch in the drawer
          and drag the sticker straight down. After it&apos;s saved, tap to send and the
          keyboard collapses back to the chat automatically. The{" "}
          <Link
            href="/blog/turn-photos-into-imessage-stickers"
            className="text-pouch-deep underline font-medium"
          >
            companion guide on making your own stickers
          </Link>{" "}
          covers the four other ways to import (Photos, video to GIF, clipboard, share sheet),
          and the{" "}
          <Link href="/faq" className="text-pouch-deep underline font-medium">
            FAQ
          </Link>{" "}
          collects smaller questions like supported formats and the free-tier limit.
        </p>

        <div className="not-prose mt-10 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">Save the next sticker your friend sends you.</p>
            <p className="text-slate-300 text-sm">Free to try. Unlock unlimited — once, or by subscription.</p>
          </div>
          <a
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md hover:bg-slate-100 hover:scale-[1.02] transition-all active:scale-95 self-start sm:self-auto whitespace-nowrap"
          >
            <svg className="w-5 h-5" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
              <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/>
            </svg>
            Get MemePouch
          </a>
        </div>

        <RelatedGuides href="/blog/save-sticker-someone-sent-imessage" />
      </article>
    </div>
  );
}
