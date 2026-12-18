import type { Metadata } from "next";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import { safeJsonLd } from "@/app/_lib/schema";
import { APP_STORE_URL } from "@/app/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/faq",
  title: "MemePouch FAQ: iMessage Stickers, AI Search & GIFs",
  description:
    "Answers on offline AI sticker search, custom tags, saving friends' stickers, full-frame memes, 50fps video-to-GIF, WhatsApp export, iCloud, pricing.",
});

const QA = [
  {
    q: "How do I make custom stickers for iMessage?",
    a: "Open MemePouch, tap Import from Photos (or Share → MemePouch from any app), pick a photo, GIF, or short video, and it becomes a reusable sticker in your iMessage drawer.",
  },
  {
    q: "Does MemePouch remove the background like Apple's built-in sticker tool?",
    a: "No. Apple's Add Sticker runs VisionKit subject cutout and often clips meme captions, hands, or backgrounds. MemePouch imports the entire frame intact with zero auto-cutout.",
  },
  {
    q: "How do I save a sticker someone sent me in iMessage?",
    a: "For Apple native cutout or Memoji stickers, long-press → Save to Stickers works. For third-party, uncropped, or animated stickers where Apple's Save hangs, open MemePouch in the iMessage drawer, long-press the sticker in chat, and drag it straight down onto the MemePouch grid.",
  },
  {
    q: "Can I make an animated sticker from a video?",
    a: "Yes. Tap Turn a video into a GIF, trim up to 10 seconds, and MemePouch encodes a smooth looping GIF (up to 50 fps, under 10 MB, no watermark) with Smart Loop seam matching.",
  },
  {
    q: "Can I use my MemePouch stickers in WhatsApp?",
    a: "Yes — completely free. Tap WhatsApp in My Stickers, pick 3 to 30 stickers, and tap Add. MemePouch converts them to 512×512 static or animated WebP packs automatically.",
  },
  {
    q: "Does MemePouch work on iPad?",
    a: "Yes. MemePouch runs natively on iPhone and iPad (iOS 16+ / iPadOS 16+) with an adaptive layout for portrait, landscape, Split View, Slide Over, and Stage Manager, plus private iCloud sync and multitasking drag-and-drop.",
  },
  {
    q: "Is MemePouch free?",
    a: "Yes — free to try with zero ads and zero watermarks. Unlock unlimited stickers with a $29.99 one-time Lifetime purchase, or subscribe yearly ($11.99/yr) or monthly ($3.99/mo).",
  },
  {
    q: "If I get a new iPhone or iPad, do I lose my stickers?",
    a: "No. Your library syncs through your own private Apple ID iCloud (not a server of mine). Sign in on another device and your stickers, categories, pinned order, and 30-day Recently Deleted return automatically. Toggle off anytime in Settings.",
  },
  {
    q: "How does MemePouch's on-device AI semantic search work?",
    a: "Describe any mood, scene, or caption in your own words inside the app or iMessage drawer. MemePouch combines local visual/GIF semantic matching (all iOS 18+ devices globally), multilingual OCR including Pinyin (iOS 16+), and optional on-device Apple Intelligence tagging.",
  },
  {
    q: "Does AI search send my memes or search words to any cloud server?",
    a: "No. Everything runs 100% offline on your device's Neural Engine. On iOS 18+, the local model downloads once on-demand (SHA-256 verified, removable in Settings, zero personal data sent). Stickers, tags, OCR text, vectors, and queries never leave your device.",
  },
  {
    q: "How do custom tags, batch tagging, and self-learning search work?",
    a: "When you search a phrase and send a sticker, MemePouch learns that phrasing locally so it ranks first next time. Long-press any sticker (or multi-select a batch) to add custom tags and inspect detected OCR text.",
  },
  {
    q: "Why does the very first AI index or search take a few seconds?",
    a: "Because all AI runs locally with zero cloud calls. On iOS 18+, the model downloads once on-demand and initial indexing takes ~10–20 seconds once; the first search after launch warms up in ~2–3 seconds, then runs in milliseconds.",
  },
  {
    q: "Does MemePouch upload my photos anywhere?",
    a: "No. Stickers, tags, and the local AI index live on-device (plus your own private iCloud if enabled) — never on a server of ours. No accounts. Anonymous EU-hosted PostHog usage analytics record feature counts only, never media or search text.",
  },
  {
    q: "What image formats does MemePouch support?",
    a: "PNG (including 32-bit RGBA transparency), JPEG, GIF, APNG, animated WebP, HEICS, and HEIC (auto-converted on import).",
  },
  {
    q: "Can animated GIF stickers peel onto iMessage bubbles and play in the drawer?",
    a: "Yes. Visible animated stickers play smoothly right inside the iMessage drawer so you can spot the exact reaction at a glance. On iOS 18+, animated GIF, APNG, WebP, and HEICS stickers that fit Apple's ≤500 KB / ≤200-frame native .heics MSSticker limit can be long-pressed and peeled straight onto any chat bubble (with clean aspect-fit framing once prepared); heavier clips or iOS 16/17 automatically send as unmodified ≤10 MB animated attachments.",
  },
  {
    q: "How big can a sticker file be?",
    a: "Static stickers route via Apple's MSSticker API (≤500 KB, peel-and-stick). On iOS 18+, animated stickers up to 200 frames hardware-encode into ≤500 KB .heics MSSticker for crisp native sizing and aspect-fit peel-and-stick onto chat bubbles once prepared; on iOS 16/17 or heavier clips (>200 frames or >500 KB encoded), MemePouch falls back seamlessly to ≤10 MB iMessage attachments.",
  },
  {
    q: "Can I import multiple photos at once?",
    a: "Yes. Select up to 30 images or GIFs at once in the Photos picker — MemePouch preserves selection order and runs SHA-256 duplicate detection automatically.",
  },
  {
    q: "Can I make a GIF from the entire video instead of trimming?",
    a: "Yes. Tap Use whole clip in the trim editor to select the full clip (up to MemePouch's 10-second maximum) in one tap.",
  },
  {
    q: "Can I turn a Live Photo into a sticker in one tap?",
    a: "Yes. Choose Save GIF now for instant conversion or Trim before saving for Smart Loop control — even for Live Photos stored only in iCloud.",
  },
  {
    q: "Can I share an image or video from another app into MemePouch?",
    a: "Yes. Tap Share → MemePouch from Safari, Photos, Files, or screenshot preview. Images save straight to your vault; videos hand off directly into the GIF trim editor.",
  },
  {
    q: "How do I restore my MemePouch purchase on a new iPhone or iPad?",
    a: "Open Settings → Restore Purchase while signed into the same Apple ID. StoreKit re-verifies your unlock immediately with no account required.",
  },
  {
    q: "How does MemePouch sort my stickers?",
    a: "Most-sent reactions float to the top automatically, and new imports stay up front for 24 hours. Long-press any sticker to Pin to Top and drag pinned items into your exact order, or group into up to 30 custom categories.",
  },
  {
    q: "Which languages are supported?",
    a: "7 languages: English, Español, 日本語, 한국어, Português (Brasil), 简体中文, and 繁體中文. Switch per-app via Settings → Change Language in Settings.",
  },
  {
    q: "Does MemePouch support dark mode?",
    a: "Yes. Settings → Appearance lets you pick Follow System, Light, or Dark for both the main app and the iMessage drawer.",
  },
  {
    q: "Does the iMessage drawer stay open after I send a sticker?",
    a: "No. MemePouch auto-collapses back to compact mode the moment you tap a sticker so your chat stays immediately visible.",
  },
  {
    q: "Can I drag and drop images onto MemePouch's home screen?",
    a: "Yes — in iPad Split View or Stage Manager, or via iPhone multi-touch drag from Safari, Photos, or Files straight onto MemePouch's library grid.",
  },
];

const FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: QA.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-8">
      <h1 className="text-[1.85rem] sm:text-4xl md:text-5xl font-bold tracking-tight text-ink mb-2.5 leading-tight">
        Frequently asked questions
      </h1>
      <p className="text-base sm:text-lg text-ink-soft mb-4">
        Everything about importing, saving, formats, and pricing — straight answers, no fluff.
      </p>
      <AboveFoldCta
        label="Download MemePouch Free"
        meta="iPhone & iPad · iOS 16+ · Free to try · Buy once or subscribe"
        location="faq_cta"
      />
      <div className="space-y-3">
        {QA.map(({ q, a }) => (
          <details key={q} className="faq-item">
            <summary>
              <h2 className="text-base sm:text-lg font-bold">{q}</h2>
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>

      <div className="not-prose mt-12 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <div>
          <p className="text-xl font-bold mb-1">Ready to keep every meme full-frame?</p>
          <p className="text-slate-400 text-sm">Free to try on iPhone &amp; iPad (iOS 16+). One-time unlock or subscription, zero ads.</p>
        </div>
        <a
          href={APP_STORE_URL}
          data-track-location="faq_bottom_cta"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md hover:bg-slate-100 transition self-start sm:self-auto whitespace-nowrap"
        >
          Download MemePouch →
        </a>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(FAQ_LD) }}
      />
    </div>
  );
}
