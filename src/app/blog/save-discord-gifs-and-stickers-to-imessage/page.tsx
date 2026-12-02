import type { Metadata } from "next";
import { buildArticleMetadata } from "../../_lib/metadata";
import Link from "next/link";
import BlogBreadcrumbs from "../../_components/BlogBreadcrumbs";
import { APP_ENTITY_ID, ORG_ID } from "../../_lib/schema";
import { APP_STORE_URL, siteUrl } from "../../site";
import RelatedGuides from "../../_components/RelatedGuides";

export const metadata: Metadata = buildArticleMetadata({
  path: "/blog/save-discord-gifs-and-stickers-to-imessage",
  title: "How to Save Discord GIFs & Stickers to iMessage (2026)",
  description:
    "Discord favorites and server stickers stay trapped inside Discord. Save Discord GIFs, custom emotes & stickers to iMessage or Camera Roll on iPhone in 20s.",
  publishedTime: "2026-12-02",
  modifiedTime: "2026-12-02",
});

export default function ArticlePage() {
  const ARTICLE_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: "en",
    headline: "How to Save Discord GIFs, Emotes & Stickers to iMessage on iPhone (2026)",
    description:
      "Starring a GIF in Discord only keeps it inside Discord, and server stickers have no Export to iMessage button on iPhone. Learn how to move static Discord stickers and animated GIFs into your iMessage drawer and Camera Roll with MemePouch.",
    datePublished: "2026-12-02",
    dateModified: "2026-12-02",
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: [{ "@id": APP_ENTITY_ID }],
    image: siteUrl("/img/imessage-vault.webp"),
    mainEntityOfPage: siteUrl("/blog/save-discord-gifs-and-stickers-to-imessage"),
  };

  const HOWTO_LD = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Save Discord GIFs and stickers into iMessage on iPhone",
    description:
      "Move static Discord stickers and custom emotes via iOS screenshot preview without auto-cutout, or convert animated Discord GIFs and Nitro stickers into 50 fps Smart Loop iMessage GIFs with MemePouch.",
    totalTime: "PT30S",
    tool: [
      { "@type": "HowToTool", name: "iPhone running iOS 16 or later" },
      { "@type": "HowToTool", name: "Discord iOS app" },
      { "@type": "HowToTool", name: "MemePouch (free to try)" },
    ],
    step: [
      {
        "@type": "HowToStep",
        name: "Capture the Discord sticker or GIF on iPhone",
        text: "For a static server sticker or custom emote, screenshot it and tap the floating thumbnail. For an animated Discord GIF or Nitro sticker, screen-record one or two loops via Control Center.",
      },
      {
        "@type": "HowToStep",
        name: "Crop cleanly to the sticker",
        text: "Crop tightly around the sticker in the screenshot preview (for static memes) or in Apple Photos (for screen-recorded animations) so Discord's dark chat frame disappears.",
      },
      {
        "@type": "HowToStep",
        name: "Share straight into MemePouch",
        text: "Tap Share → MemePouch. Static stickers import full-frame (then tap Done → Delete Screenshot). Screen recordings open in MemePouch's trim editor — trim up to 10 seconds with Smart Loop on and tap Create GIF Sticker.",
      },
      {
        "@type": "HowToStep",
        name: "Send from your iMessage drawer or export to Photos / WhatsApp",
        text: "Open Messages → MemePouch in the iMessage drawer to send in one tap forever. Long-press any GIF in MemePouch → Save to Photos to export a real .gif to Camera Roll, or export packs to WhatsApp for free.",
      },
    ],
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do I use my favorite Discord GIFs in iMessage on iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Discord's starred GIF favorites only exist inside Discord and cannot be exported to iMessage. On iPhone, screen-record the GIF while it plays in Discord, crop out the chat background in Apple Photos, tap Share → MemePouch, and trim with Smart Loop enabled. MemePouch saves it as a 50 fps looping GIF directly inside your iMessage keyboard drawer.",
        },
      },
      {
        "@type": "Question",
        name: "Can I save animated Discord Nitro stickers or server emotes to iPhone?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Discord uses custom APNG, Lottie, and WebP containers for Nitro stickers and animated server emotes with no Save to Photos button on iOS. Screen-recording and converting through MemePouch captures any animated sticker on screen into a standard looping GIF under iMessage's 10 MB cap with zero watermarks.",
        },
      },
      {
        "@type": "Question",
        name: "What if I already downloaded a transparent PNG Discord emote?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "If you already have a transparent PNG file in Photos or Files, import it straight into MemePouch — unlike Apple's built-in Add Sticker (which flattens transparent PNGs onto a white background box), MemePouch preserves 32-bit RGBA transparency cleanly in iMessage.",
        },
      },
      {
        "@type": "Question",
        name: "Can I search my saved Discord memes inside iMessage later?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. MemePouch v2.22 includes 100% offline on-device AI search across static memes, image text, and animated GIFs, plus custom tags (so you can tag stickers by the exact Discord emote name you already remember).",
        },
      },
    ],
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <BlogBreadcrumbs
        current="Save Discord GIFs & Stickers to iMessage"
        currentHref="/blog/save-discord-gifs-and-stickers-to-imessage"
      />

      <article>
        <h1 className="text-4xl font-bold mb-4 text-slate-900 leading-tight">
          How to Save Discord GIFs, Emotes &amp; Stickers to iMessage on iPhone (2026)
        </h1>
        <p className="text-sm text-ink-soft mb-8">
          <time dateTime="2026-12-02">Last updated 2026-12-02</time> · iPhone (iOS 16 – iOS 26) · 3 min read
        </p>

        <aside className="not-prose mb-10 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            Direct Answer / Bring Discord Favorites &amp; Server Stickers to iMessage
          </p>
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug mb-3">
            Starring a GIF in Discord only saves it inside Discord, and Discord&apos;s server
            stickers and animated Nitro emotes have no native export to iMessage on iPhone. Move
            them into your iMessage keyboard in seconds with <strong>MemePouch</strong> (a private
            meme vault and video-to-GIF converter for iPhone):
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-slate-800 mb-5 list-disc pl-5">
            <li>
              <strong>Animated Discord GIF / Nitro sticker:</strong> Screen-record one loop in
              Discord → crop in Photos → <strong>Share → MemePouch</strong> → trim with{" "}
              <strong>Smart Loop</strong> (up to 50 fps, &lt;10 MB, no watermark) → send from your
              iMessage drawer (or long-press → <strong>Save to Photos</strong> for a real{" "}
              <code className="text-xs bg-blue-100 px-1 py-0.5 rounded">.gif</code>).
            </li>
            <li>
              <strong>Static Discord meme / server sticker:</strong> Screenshot → crop in the iOS
              preview → <strong>Share → MemePouch</strong> → Delete Screenshot. Or import a saved
              transparent PNG directly to keep true alpha transparency without Apple&apos;s white
              box.
            </li>
          </ul>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={APP_STORE_URL}
              data-track-location="blog_direct_answer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-slate-800 hover:scale-[1.02] transition-all active:scale-95"
            >
              Download MemePouch — Free to Try
            </a>
            <span className="text-sm text-ink-soft">
              iPhone · iOS 16+ · Keeps PNG alpha · Offline AI &amp; tag search
            </span>
          </div>
        </aside>

        <p className="text-lg text-slate-700 mb-6 leading-relaxed">
          If your best reaction GIFs live in your Discord Favorites tab or inside a friend&apos;s
          server sticker pack, switching over to an iMessage group chat feels like starting from
          zero. Discord doesn&apos;t sync favorites to iOS, and mobile Discord has no Inspect
          Element trick to grab raw <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.webp</code>{" "}
          or <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.apng</code> assets.
        </p>
        <p className="text-lg text-slate-700 mb-8 leading-relaxed">
          Even better: with MemePouch v2.22&apos;s custom tags, you can tag your imported Discord
          memes with the exact shortcodes you already type by muscle memory — and search them
          offline right inside iMessage.
        </p>

        <figure className="not-prose my-8 rounded-3xl bg-ink text-paper p-5 sm:p-7 shadow-lifted">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start max-w-lg mx-auto">
            <div className="text-center">
              <div className="mx-auto max-w-[220px] rounded-[2.1rem] bg-paper/15 p-[5px]">
                <img
                  src="/img/video-trim-gif.webp"
                  alt="Converting a screen-recorded Discord animated GIF into a 50 fps Smart Loop GIF in MemePouch"
                  className="block w-full h-auto rounded-[1.8rem]"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-xs font-semibold text-paper/80">
                1. Turn any Discord GIF or Nitro sticker into a 50 fps loop
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto max-w-[220px] rounded-[2.1rem] bg-paper/15 p-[5px]">
                <img
                  src="/img/ai-search-imessage.webp"
                  alt="Finding saved Discord reaction GIFs by custom tag or mood offline inside iMessage"
                  className="block w-full h-auto rounded-[1.8rem]"
                  loading="lazy"
                />
              </div>
              <p className="mt-3 text-xs font-semibold text-paper/80">
                2. Search by mood or custom emote tag — 100% offline in iMessage
              </p>
            </div>
          </div>
        </figure>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Two fast iPhone workflows for Discord memes
        </h2>

        <h3 className="text-xl font-semibold mt-8 mb-3 text-slate-900">
          1. Animated Discord GIFs &amp; Nitro stickers → 50 fps iMessage GIF
        </h3>
        <ol className="text-slate-700 leading-relaxed mb-6 list-decimal pl-6 space-y-3">
          <li>
            Tap the GIF or sticker in Discord so it displays cleanly, then{" "}
            <strong>Screen Record</strong> 2–4 seconds via Control Center.
          </li>
          <li>
            Open the clip in Apple Photos, tap <strong>Edit → Crop</strong> around the GIF, and tap{" "}
            <strong>Done</strong>.
          </li>
          <li>
            Tap <strong>Share → MemePouch</strong>, trim to one loop (up to 10s) with{" "}
            <strong>Smart Loop</strong> enabled, and tap <strong>Create GIF Sticker</strong>.
          </li>
          <li>
            Open Messages → <strong>MemePouch</strong> in the iMessage drawer to send in one tap
            forever (or long-press inside MemePouch → <strong>Save to Photos</strong> for a real
            Camera Roll <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">.gif</code>).
          </li>
        </ol>

        <h3 className="text-xl font-semibold mt-8 mb-3 text-slate-900">
          2. Static Discord stickers &amp; transparent PNG emotes (no white box)
        </h3>
        <p className="text-slate-700 leading-relaxed mb-6">
          If you&apos;re grabbing a static meme straight from Discord chat, take a screenshot → crop
          in the preview → <strong>Share → MemePouch</strong> → <strong>Delete Screenshot</strong>.
          And if you already saved a transparent PNG emote from Discord&apos;s CDN or a desktop
          browser, import the PNG directly into MemePouch: unlike Apple&apos;s built-in Add Sticker
          (which fills transparent backgrounds with an ugly white box in Dark Mode), MemePouch keeps
          raw 32-bit RGBA transparency intact (
          <Link
            href="/blog/how-to-save-transparent-stickers-in-imessage"
            className="text-pouch-deep underline"
          >
            transparent sticker guide
          </Link>
          ).
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          Tag your Discord emotes so you can find them like :shortcodes:
        </h2>
        <p className="text-slate-700 leading-relaxed mb-8">
          Discord users are used to typing a quick keyword like <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">skull</code>{" "}
          or <code className="text-sm bg-slate-100 px-1 py-0.5 rounded">catstare</code> to pull up
          an emote instantly. Inside MemePouch v2.22, you can add custom tags (single or batch) to
          any sticker or GIF — and on-device AI also matches moods, animated motion, and text inside
          memes 100% offline inside the iMessage drawer (
          <Link
            href="/blog/search-imessage-stickers-and-gifs-offline"
            className="text-pouch-deep underline"
          >
            how offline AI sticker search works
          </Link>
          ).
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">FAQ</h2>
        <div className="space-y-6 mb-10">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Why doesn&apos;t starring a GIF in Discord put it on my iPhone?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Discord stores starred GIFs as URLs tied to your Discord account inside the Discord
              client — it never downloads them to iOS Photos or registers them with iMessage.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              Can I also export my saved Discord stickers to WhatsApp?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Yes — export 3–30 static or animated stickers from your MemePouch vault straight to
              WhatsApp as WebP packs for free.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900 mb-2">
              How much does MemePouch cost?
            </h3>
            <p className="text-slate-700 leading-relaxed">
              Free to try on iPhone (iOS 16+) with no ads and no watermarks. Unlock unlimited
              stickers with a one-time purchase or a monthly/yearly subscription.
            </p>
          </div>
        </div>

        <div className="not-prose my-10 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">
              Bring your favorite Discord GIFs &amp; emotes into iMessage.
            </p>
            <p className="text-slate-400 text-sm">
              50 fps Smart Loop · Custom tags &amp; offline AI search · Free to try on iPhone.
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

        <RelatedGuides href="/blog/save-discord-gifs-and-stickers-to-imessage" />
      </article>
    </div>
  );
}
