import type { Metadata } from "next";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import { safeJsonLd } from "@/app/_lib/schema";
import Link from "next/link";
import { APP_STORE_URL } from "@/app/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/compare",
  title: "Compare iMessage Sticker Apps (2026) · MemePouch",
  description:
    "Compare MemePouch vs Apple's built-in cutout, Sticker.ly, and Sticker Maker Studio — full-frame memes, offline AI search, 50fps GIFs, pricing.",
});


/**
 * 单一真相源：这四句「该选谁」的判断，JSON-LD（进 Google rich result 与 AI 语料）
 * 和页面正文共用同一份文字。
 *
 * 为什么提出来：2026-09-06 修「no subscription」时，同一句话在结构化数据和正文
 * 各写了一遍，改了前者漏了后者——本地 grep 报「全站零命中」，线上才抓到。
 * 现在改这里，两处一起变。
 *
 * ⚠️ vsStickerMaker 在正文里另有一份带内嵌 <strong> 的富文本版本（搜
 * "single library-first grid"）。那一份没法直接复用这个字符串，改事实时两处都要动。
 */
const PICK = {
  stickerly:
    "you want a sticker community, AI-assisted creation, GIPHY browsing, and cross-platform pack sharing — and you're comfortable with a subscription and a card-on-file 3-day trial",
  vsStickerly:
    "you want a private iMessage-first vault with 100% offline AI search for memes and GIFs, custom & batch tags, no community feed, and the drag-import flow to save the stickers your friends send you in iMessage",
  stickerMaker:
    "you want a free way to build named sticker packs for WhatsApp; you like browsing community packs other people built; and you don't mind naming and organizing each pack before adding stickers to it",
  vsStickerMaker:
    "you want a single library-first vault instead of named packs, offline AI semantic search and custom tags, a private library (no community feed), and the drag-import flow for saving stickers your friends send you in iMessage — something Sticker Maker Studio doesn't document",
} as const;

export default function ComparePage() {
  const COMPARE_LD = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "iMessage sticker apps compared",
    itemListElement: [
      {
        "@type": "SoftwareApplication",
        position: 1,
        name: "MemePouch",
        operatingSystem: "iOS, iPadOS",
        applicationCategory: "UtilitiesApplication",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "One-time unlock or subscription",
        },
      },
      {
        "@type": "SoftwareApplication",
        position: 2,
        name: "Apple Photos built-in sticker cutout (iOS 17+)",
        operatingSystem: "iOS",
        applicationCategory: "UtilitiesApplication",
      },
      {
        "@type": "SoftwareApplication",
        position: 3,
        name: "Sticker.ly",
        operatingSystem: "iOS",
        applicationCategory: "UtilitiesApplication",
      },
      {
        "@type": "SoftwareApplication",
        position: 4,
        name: "Sticker Maker Studio",
        operatingSystem: "iOS",
        applicationCategory: "UtilitiesApplication",
      },
      {
        "@type": "SoftwareApplication",
        position: 5,
        name: "Other iMessage-native sticker pack apps",
        operatingSystem: "iOS",
        applicationCategory: "UtilitiesApplication",
      },
    ],
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is MemePouch better than Apple's built-in sticker maker?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the use case. Apple Photos' long-press cutout is free, fast, and good for clean selfies and pet photos where you want a transparent subject. MemePouch is better when you want the WHOLE image (memes where the caption or context is the joke), GIF stickers from videos or Live Photos, or when you want to save a sticker a friend sent you in iMessage (Apple's Save to Stickers button hangs on third-party stickers; MemePouch's drag flow is the working alternative).",
        },
      },
      {
        "@type": "Question",
        name: "Should I use MemePouch or Sticker.ly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Sticker.ly is a subscription app (with a trial that requires a card on file) built around social discovery, verified profiles, AI sticker generation, and WhatsApp pack publishing. It does claim iMessage sticker support on its PLUS page, but it's not built around the 'save the sticker a friend sent you in iMessage' workflow. Pick Sticker.ly if ${PICK.stickerly}. Pick MemePouch if ${PICK.vsStickerly}.`,
        },
      },
      {
        "@type": "Question",
        name: "Should I use MemePouch or Sticker Maker Studio?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `Sticker Maker Studio (by Tamara Vardanyan) is free and built around a pack-based workflow: name a pack, add stickers, then add the pack to WhatsApp or iMessage. It supports community pack sharing and has background removal built in. Pick Sticker Maker Studio if ${PICK.stickerMaker}. Pick MemePouch if ${PICK.vsStickerMaker}.`,
        },
      },
      {
        "@type": "Question",
        name: "Does MemePouch charge a subscription?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You choose. MemePouch is free to try; unlocking unlimited stickers is either a one-time purchase that never expires, or a monthly or yearly subscription. All three unlock exactly the same app — there is no premium tier, no ads, and no feature held back from the cheaper option. It is built by a solo developer, and the one-time option exists because some people would rather never think about it again.",
        },
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pt-20 sm:pt-24 pb-8">
      <h1 className="text-[1.75rem] sm:text-4xl font-bold mb-2 text-ink leading-tight">
        MemePouch vs other iMessage sticker apps
      </h1>
      <p className="text-xs sm:text-sm text-ink-soft mb-4">Updated 2026-12-14 · iPhone &amp; iPad (iOS 16+ / iPadOS 16+)</p>

      <AboveFoldCta
        label="Try MemePouch Free"
        meta="iPhone & iPad · iOS 16+ · Full-frame stickers · 50fps GIFs"
        location="compare_cta"
      />

      <aside className="my-8 p-6 bg-cream border border-line rounded-2xl text-ink-soft">
        <p className="text-xs uppercase tracking-wider text-pouch-deep font-bold mb-2">Short Verdict</p>
        <p className="text-base leading-relaxed">
          <strong className="text-ink">
            When you want a private iPhone &amp; iPad sticker vault with full-frame memes (no auto-cutout), 50 fps no-watermark video-to-GIF, drag-saving friends&apos; iMessage stickers, 100% offline AI search, and a one-time $29.99 Lifetime unlock option, MemePouch is purpose-built for iMessage (with free WhatsApp export included).
          </strong>{" "}
          Pick Apple&apos;s built-in Photos cutout when you only need quick transparent subject cutouts, or Sticker.ly / Sticker Maker Studio if you primarily want a public sticker community feed or Telegram pack publishing.
        </p>
      </aside>

      <h2 className="text-2xl font-semibold mt-12 mb-6 text-ink">
        Quick feature comparison
      </h2>
      <div className="overflow-x-auto mb-16 rounded-2xl border border-line bg-cream shadow-sticker">
        <table className="w-full text-left border-collapse text-sm min-w-[920px]">
          <thead>
            <tr className="border-b-2 border-line">
              <th className="py-3 px-3 font-semibold text-ink bg-cream">Feature</th>
              <th className="py-3 px-3 font-bold text-pouch-deep bg-pouch/8 border-x border-line">MemePouch</th>
              <th className="py-3 px-3 font-semibold text-ink-soft">Apple built-in<sup className="text-ink-faint text-[10px] font-normal ml-0.5">[1]</sup></th>
              <th className="py-3 px-3 font-semibold text-ink-soft">Sticker.ly<sup className="text-ink-faint text-[10px] font-normal ml-0.5">[1]</sup></th>
              <th className="py-3 px-3 font-semibold text-ink-soft">Sticker Maker Studio<sup className="text-ink-faint text-[10px] font-normal ml-0.5">[1]</sup></th>
              <th className="py-3 px-3 font-semibold text-ink-soft">Other iMessage-native<sup className="text-ink-faint text-[10px] font-normal ml-0.5">[1]</sup></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line [&>tr]:transition-colors [&>tr:hover]:bg-white/80">
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Whole frame is the default (no cutout required)</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Whole frame, every time (no cutout UI anywhere)</td>
              <td className="py-3 px-3 text-rose-700">✗ Auto-cuts subject</td>
              <td className="py-3 px-3 text-rose-700">Auto Cut documented as the default flow<sup className="text-ink-faint text-[10px] font-normal ml-0.5">[2]</sup></td>
              <td className="py-3 px-3 text-emerald-700">✓ Whole frame on import; cutout is optional</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Saves friends&apos; iMessage stickers (drag flow)</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Drag into drawer (supported)</td>
              <td className="py-3 px-3 text-rose-700">✗ Save button hangs</td>
              <td className="py-3 px-3 text-rose-700">Not a documented feature</td>
              <td className="py-3 px-3 text-rose-700">Not a documented feature</td>
              <td className="py-3 px-3 text-ink-faint">Rare</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Library-first vs pack-based workflow</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">Library-first (one grid)</td>
              <td className="py-3 px-3 text-ink-faint">Photos integration</td>
              <td className="py-3 px-3 text-rose-700">Pack + community feed</td>
              <td className="py-3 px-3 text-rose-700">Pack-based (name a pack first)</td>
              <td className="py-3 px-3 text-ink-faint">Typically pack-based</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Video / Live Photo → GIF sticker</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Up to 10 s, 10 MB</td>
              <td className="py-3 px-3 text-rose-700">Live Photo only, system-compressed</td>
              <td className="py-3 px-3 text-emerald-700">✓ Supported (with cutout)</td>
              <td className="py-3 px-3 text-emerald-700">✓ Supported</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Peel &amp; attach stickers onto chat bubbles</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Static (iOS 16+) &amp; prepared animated .heics (iOS 18+) + live drawer previews</td>
              <td className="py-3 px-3 text-emerald-700">✓ Native (cutout only)</td>
              <td className="py-3 px-3 text-ink-faint">Claimed (PLUS tier)</td>
              <td className="py-3 px-3 text-emerald-700">Pack → iMessage</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Search 100+ personal memes &amp; GIFs</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Offline AI semantic search (static &amp; GIF) + OCR + custom/batch tags</td>
              <td className="py-3 px-3 text-rose-700">Emoji search only; no custom tags or GIF motion search</td>
              <td className="py-3 px-3 text-ink-soft">Smart search in PLUS subscription tier</td>
              <td className="py-3 px-3 text-rose-700">Pack names / browsing</td>
              <td className="py-3 px-3 text-ink-faint">Rare</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Auto-collapse keyboard after tap-to-send</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Yes</td>
              <td className="py-3 px-3 text-ink-faint">N/A</td>
              <td className="py-3 px-3 text-rose-700">✗ Stays open</td>
              <td className="py-3 px-3 text-rose-700">✗ Stays open</td>
              <td className="py-3 px-3 text-rose-700">✗ Stays open</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Community / social discovery</td>
              <td className="py-3 px-3 text-ink-faint bg-pouch/8 border-x border-line">None (private library)</td>
              <td className="py-3 px-3 text-ink-faint">N/A</td>
              <td className="py-3 px-3 text-ink-faint">Profiles, verified badges, packs</td>
              <td className="py-3 px-3 text-ink-faint">Community pack sharing</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">WhatsApp / Telegram export</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Free WhatsApp export (static &amp; animated; no Telegram)</td>
              <td className="py-3 px-3 text-ink-faint">N/A</td>
              <td className="py-3 px-3 text-emerald-700 font-semibold">✓ Core flow</td>
              <td className="py-3 px-3 text-emerald-700 font-semibold">✓ Core flow</td>
              <td className="py-3 px-3 text-rose-700">✗ No</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Native iPad layout &amp; multi-device iCloud sync</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">✓ Native iPadOS (Split View, Slide Over, Stage Manager) + private iCloud sync</td>
              <td className="py-3 px-3 text-emerald-700">✓ Built-in iCloud Messages sync</td>
              <td className="py-3 px-3 text-ink-soft">Account-based cloud sync</td>
              <td className="py-3 px-3 text-emerald-700">✓ iPad supported</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Pricing</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">Free to try · $29.99 Lifetime or $11.99/yr / $3.99/mo · zero ads</td>
              <td className="py-3 px-3 text-emerald-700">Free</td>
              <td className="py-3 px-3 text-rose-700">Subscription (trial requires card)</td>
              <td className="py-3 px-3 text-emerald-700">Free (with ads)</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
            <tr>
              <td className="py-3 px-3 text-ink font-medium">Free tier</td>
              <td className="py-3 px-3 text-emerald-700 bg-pouch/8 border-x border-line font-semibold">Free to try</td>
              <td className="py-3 px-3 text-emerald-700">Unlimited (free)</td>
              <td className="py-3 px-3 text-rose-700">Free tier limited; core features behind PLUS</td>
              <td className="py-3 px-3 text-emerald-700">Free</td>
              <td className="py-3 px-3 text-ink-faint">Varies</td>
            </tr>
          </tbody>
        </table>
        <p className="text-xs text-ink-faint mt-3 leading-relaxed">
          <sup>[1]</sup> Competitor descriptions reflect their App Store listings, in-app PLUS
          pages, and hands-on use where possible, as of 2026-05.{" "}
          <sup>[2]</sup> Sticker.ly&apos;s PLUS subscription requires a card-on-file 3-day trial
          to access, so we describe Sticker.ly&apos;s cutout flow based on its public App Store
            documentation (&quot;cut out stickers from your photos&quot;, &quot;Auto Cut
            technology&quot;, &quot;image segmentation by SenseTime&quot;) rather than personal
            hands-on use. MemePouch&apos;s own on-device AI search runs offline inside the app
            (no cloud community required). Sticker apps update frequently; if a row is wrong or
            out of date, please email{" "}
          <a href="mailto:support@memepouch.com" className="underline hover:text-ink-soft">support@memepouch.com</a>{" "}
          and we&apos;ll review and correct it within one business day.
        </p>
      </div>

      <div className="space-y-12">
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-ink">
            MemePouch vs Apple Photos built-in cutout
          </h2>
          <p className="text-ink-soft leading-relaxed mb-4">
            Apple&apos;s long-press &quot;lift subject&quot; from Photos (iOS 16+) and the system
            Stickers drawer (iOS 17+) are <strong>free, fast, and well-integrated</strong>. For
            single-subject photos of a person or pet against a simple background, it&apos;s often
            the right tool. Use it for those cases.
          </p>
          <p className="text-ink-soft leading-relaxed mb-4">
            <strong>Where it breaks:</strong>{" "}meme screenshots with text overlays (the caption
            gets clipped), multi-subject reactions (it picks the wrong subject), iMessage-bubble
            screenshots where the chat UI is the joke (it removes the context), and animated
            content beyond a single Live Photo. There is no setting to disable the cutout — you
            either get the auto-extracted subject or you don&apos;t make a sticker.
          </p>
          <p className="text-ink-soft leading-relaxed">
            MemePouch&apos;s approach is the opposite: <strong>whole frame is the default — no
            cutout step at all.</strong>{" "}Import a photo, GIF, video, or Live Photo and the whole
            frame becomes a sticker. Read more in{" "}
            <Link href="/blog/turn-screenshots-into-imessage-stickers" className="text-pouch-deep underline decoration-pouch/45 underline-offset-2 hover:decoration-pouch">
              the screenshots guide
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-ink">
            MemePouch vs Sticker.ly
          </h2>
          <p className="text-ink-soft leading-relaxed mb-4">
            <a
              href="https://apps.apple.com/app/id1458740001"
              target="_blank"
              rel="noopener"
              className="text-pouch-deep underline decoration-pouch/45 underline-offset-2 hover:decoration-pouch"
            >
              Sticker.ly
            </a>{" "}
            (by NAVER Z Corporation) is a <strong>subscription</strong>{" "}sticker app,
            with a trial that requires a card on file. The
            product is built around social discovery: search, verified profiles, exclusive
            sticker packs, GIPHY integration, AI sticker generation, and WhatsApp pack
            publishing. Sticker creation runs through an <strong>Auto Cut</strong>{" "}pipeline
            (image segmentation by SenseTime) — the documented flow is &quot;select photo →
            auto-cut subject → caption → export.&quot; Its PLUS page does claim iMessage sticker
            support (&quot;Send stickers on iMessage or stick them on bubbles&quot;), but
            Sticker.ly isn&apos;t designed around the &quot;save the sticker a friend just sent
            you in iMessage&quot; workflow.
          </p>
          <p className="text-ink-soft leading-relaxed mb-4">
            <strong>Pick Sticker.ly if:</strong> {PICK.stickerly}.
          </p>
          <p className="text-ink-soft leading-relaxed">
            <strong>Pick MemePouch if:</strong> {PICK.vsStickerly}.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-ink">
            MemePouch vs Sticker Maker Studio
          </h2>
          <p className="text-ink-soft leading-relaxed mb-4">
            <a
              href="https://apps.apple.com/app/id1443326857"
              target="_blank"
              rel="noopener"
              className="text-pouch-deep underline decoration-pouch/45 underline-offset-2 hover:decoration-pouch"
            >
              Sticker Maker Studio
            </a>{" "}
            (by Tamara Vardanyan) is a <strong>free</strong>, long-running sticker-creation
            utility. Its flow is <em>pack-based</em>: name a pack first, add stickers to that
            pack, then add the whole pack to WhatsApp, iMessage, or other messengers. While Sticker
            Maker Studio can import uncropped frames, it forces a cumbersome WhatsApp-style pack ceremony
            (mandatory pack naming, sticker thresholds, and unskippable ads) instead of an instant single-meme utility.
            MemePouch is purpose-built for iMessage: 100% on-device privacy, zero cloud uploads, zero watermarks,
            and instant access directly inside Apple&apos;s native <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">MSStickerBrowserView</code>{" "}drawer.
          </p>
          <p className="text-ink-soft leading-relaxed mb-4">
            <strong>Pick Sticker Maker Studio if:</strong> {PICK.stickerMaker}.
          </p>
          <p className="text-ink-soft leading-relaxed">
            <strong>Pick MemePouch if:</strong>{" "}you want a{" "}
            <strong>single library-first grid</strong>{" "}instead of named packs (every sticker you
            import lands in one shared library with no pack ceremony), a <strong>private</strong>{" "}
            library (no community feed, no profile, no shared discovery), and the drag-import
            flow for <strong>saving stickers your friends send you in iMessage</strong> —
            something Sticker Maker Studio doesn&apos;t document.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-ink">
            MemePouch vs other iMessage-native sticker apps
          </h2>
          <p className="text-ink-soft leading-relaxed mb-4">
            A handful of other apps ship with native iMessage sticker browsers using Apple&apos;s{" "}
            <code className="text-sm bg-slate-100 px-1 rounded">MSStickerBrowserView</code>. They
            generally do one thing well — shipping a pre-made themed sticker pack — but most lack
            the two things MemePouch is built around:
          </p>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-ink-soft leading-relaxed">
            <li>
              <strong>Saving stickers friends send you.</strong>{" "}Apple&apos;s
              <code className="text-sm bg-slate-100 px-1 rounded mx-1">UIDropInteraction</code>{" "}
              API has been on iOS since 2017, but most iMessage sticker apps were shipped before
              Apple normalized dragging stickers out of chat bubbles and never wired up a drop
              target. MemePouch did — that&apos;s the headline feature.
            </li>
            <li>
              <strong>Whole-image content imported from your library.</strong>{" "}Most are pre-made
              pack apps, not user-content tools. MemePouch is library-first: photos, GIFs, videos,
              Live Photos, screenshots — anything you have becomes a sticker.
            </li>
            <li>
              <strong>Auto-collapse after send.</strong>{" "}Most sticker keyboards stay open after a
              tap. MemePouch&apos;s extension closes itself, so the chat is visible immediately.
            </li>
          </ul>
          <p className="text-ink-soft leading-relaxed">
            For a deeper category breakdown, see{" "}
            <Link href="/blog/best-imessage-sticker-apps-compared" className="text-pouch-deep underline decoration-pouch/45 underline-offset-2 hover:decoration-pouch">
              the longer comparison article
            </Link>
            .
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-ink">
            What MemePouch deliberately doesn&apos;t do
          </h2>
          <ul className="list-disc pl-6 space-y-2 mb-4 text-ink-soft leading-relaxed">
            <li>
              <strong>No automatic background removal.</strong>{" "}Use Apple Photos&apos; built-in
              cutout (free) before importing if you want a transparent subject.
            </li>
            <li>
              <strong>No Telegram or Android version.</strong>{" "}MemePouch is native to iPhone, iPad, and iMessage (with free WhatsApp sticker pack export included). If you live on Telegram or Android, pick a cross-platform app.
            </li>
            <li>
              <strong>No social discovery / pack store.</strong>{" "}Your sticker library is private
              to your device.
            </li>
            <li>
              <strong>No premium tier.</strong>{" "}One unlock, three ways to pay — the cheapest one gets
              you the same app as the most expensive.
            </li>
            <li>
              <strong>No account, ever.</strong>{" "}Your library lives on your iPhone and iPad and syncs through
              your own iCloud — switch that off in Settings if you&apos;d rather it didn&apos;t. No server
              of mine ever holds your stickers.
            </li>
          </ul>
        </section>
      </div>

      <div className="not-prose mt-16 rounded-3xl bg-ink text-paper p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-xl font-bold mb-1">If you primarily chat in iMessage, give MemePouch a try.</p>
          <p className="text-paper/75 text-sm">Free to try. Unlock unlimited — once, or by subscription.</p>
        </div>
        <a
          href={APP_STORE_URL}
          data-track-location="compare_bottom_cta"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink shadow-md hover:bg-sun transition self-start sm:self-auto whitespace-nowrap"
        >
          Download MemePouch →
        </a>
      </div>

      <div className="mt-12 pt-6 border-t border-line text-xs text-ink-faint leading-relaxed space-y-2">
        <p>
          <strong className="text-ink-soft">Editorial disclosure &amp; trademarks.</strong>{" "}
          This comparison is written by the indie developer of MemePouch — I state where MemePouch
          wins, where another app fits better, and what MemePouch deliberately omits.
          Sticker.ly is a trademark of NAVER Z Corporation. Sticker Maker Studio is a product of
          Tamara Vardanyan. Apple, iMessage, iOS, iPadOS, iPhone, iPad, and related marks are trademarks of
          Apple Inc. MemePouch is not affiliated with, sponsored by, or endorsed by NAVER Z
          Corporation, Tamara Vardanyan, or Apple Inc. Competitor details reflect publicly
          available App Store listings and official documentation; sticker apps update frequently,
          so verify current pricing and features in each app&apos;s App Store listing before deciding.
          If you believe any row here is inaccurate, email{" "}
          <a href="mailto:support@memepouch.com" className="underline hover:text-ink-soft">support@memepouch.com</a>{" "}
          and I&apos;ll review and correct it within one business day.
        </p>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(COMPARE_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(FAQ_LD) }} />
    </div>
  );
}
