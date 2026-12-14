import type { Metadata } from "next";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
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
    a: "Open MemePouch, tap Import from Photos, pick a photo, GIF, or short video, and it becomes a reusable custom sticker in your iMessage sticker drawer.",
  },
  {
    q: "Does MemePouch remove the background like Apple's built-in sticker tool?",
    a: "No — MemePouch keeps the framing and content exactly as you import it, with no background removal and no subject detection. iOS 17+'s built-in Add Sticker feature runs Apple's foreground-object detection and auto-cuts what it thinks is the main subject; for memes with text overlays, reaction faces, hands, or intentional backgrounds, that detection often removes the context you wanted to keep. MemePouch imports the full frame — photo, GIF, or short video — and registers it as a regular iMessage sticker; static stickers may be auto-compressed to fit Apple's 500 KB MSSticker cap, but framing and content stay intact, so what you import is what your friends see.",
  },
  {
    q: "How do I save a sticker someone sent me in iMessage?",
    a: "It depends on how the sticker was created. If your friend made it with Apple's native Photos cutout or Memoji, long-press the sticker and tap Save to Stickers — Apple's built-in flow handles those. If it is a third-party, uncropped, or animated sticker where Save to Stickers hangs or jumps to the App Store, open MemePouch in the iMessage app drawer below the chat, long-press the sticker in the conversation, and drag it straight down onto the MemePouch grid.",
  },
  {
    q: "Can I make an animated sticker from a video?",
    a: "Yes. Tap Turn a video into a GIF, pick a clip, trim up to 10 seconds, and MemePouch encodes a smooth looping GIF (up to 50 fps, under 10 MB, no watermark). On iOS 18+, tapping an animated sticker sends a full-FPS .heics native sticker (≤500 KB) for crisp sticker sizing, automatically falling back to the full-quality 10 MB iMessage attachment track whenever needed.",
  },
  {
    q: "Can I use my MemePouch stickers in WhatsApp?",
    a: "Yes. In My Stickers, tap the WhatsApp button, pick the stickers you want (3 to 30 — that's WhatsApp's required pack size), and tap Add. MemePouch converts everything to WhatsApp's sticker format (512×512 WebP) automatically and hands the pack to WhatsApp, which shows an add-pack confirmation. Static and animated stickers go in separate packs (a WhatsApp rule), and your GIF stickers become animated WhatsApp stickers. The export is completely free — import a meme once, send it in both iMessage and WhatsApp.",
  },
  {
    q: "Does MemePouch work on iPad?",
    a: "Yes. MemePouch runs natively on both iPhone and iPad (iOS 16+ / iPadOS 16+) with a responsive container-width layout that adapts across portrait, landscape, Split View, Slide Over, and Stage Manager — plus private iCloud sync between your iPhone and iPad and drag-and-drop import in multitasking.",
  },
  {
    q: "Is MemePouch free?",
    a: "Yes — it's free to try. Unlock unlimited stickers with a one-time purchase that never expires, or with a monthly or yearly subscription. Same app either way.",
  },
  {
    q: "If I get a new iPhone or iPad, do I lose my stickers?",
    a: "No. Your library syncs and backs up through your own iCloud (the private storage on your Apple ID, not a server of mine). Sign in on your iPad or a new iPhone, open MemePouch, and your stickers, categories, pinned order, and Recently Deleted all come back automatically. It is on by default and can be switched off in Settings.",
  },
  {
    q: "How does MemePouch's on-device AI semantic search work?",
    a: "You can describe what you want in your own natural words — like 'awkward cat', 'fake smile', or 'good night' — inside either the main app or the iMessage keyboard drawer. MemePouch combines on-device visual/GIF semantic matching (all iOS 18+ iPhones and iPads globally, across static memes and multi-frame animated GIFs), multilingual in-image text recognition/OCR (all iOS 16+ devices, including Pinyin), and optional on-device Apple Intelligence tagging where supported.",
  },
  {
    q: "Does AI search send my memes or search words to any cloud server?",
    a: "No. Everything runs 100% offline on your device's Neural Engine. To keep the App Store download small, the local iOS 18+ AI search model downloads once on-demand onto your device (SHA-256 verified, removable anytime in Settings, zero personal data sent). Your stickers, extracted OCR text, custom tags, learned phrases, and semantic vectors stay strictly inside your local device container — never uploaded to a server of mine, never synced to CloudKit, never included in analytics, and search works even in Airplane Mode.",
  },
  {
    q: "How do custom tags, batch tagging, and self-learning search work?",
    a: "Whenever you search for a phrase and send or copy a sticker, MemePouch remembers your phrasing locally so that sticker pops up first next time you type those words. You can also long-press any sticker (or select a batch of stickers) to add or remove custom shortcut tags at once, and view detected text inside each sticker.",
  },
  {
    q: "Why does the very first AI index or search take a few seconds?",
    a: "Because the AI models run 100% locally on your device with zero cloud calls. On iOS 18+, the local model downloads once on-demand (over Wi-Fi or on tap) and first-time indexing warms up in ~10–20 seconds with a live progress bar; the first search after opening the app or iMessage drawer takes ~2–3 seconds to wake up. After that, searches run in milliseconds.",
  },
  {
    q: "Does MemePouch upload my photos anywhere?",
    a: "No. Your stickers, tags, and local AI search index live in an on-device container shared between the main app and the iMessage extension, and stickers sync through your own iCloud if you leave that switched on — never through a server of ours. No accounts. The app does send anonymous aggregate usage analytics (which features get used, whether something failed) — never the stickers, tags, OCR text, or search words themselves.",
  },
  {
    q: "What image formats does MemePouch support?",
    a: "PNG, JPEG, and GIF. HEIC photos from your iPhone are auto-converted on import.",
  },
  {
    q: "How big can a sticker file be?",
    a: "Static stickers go through Apple's MSSticker API (≤500 KB, auto-compressed) and can peel and stick directly onto message bubbles. For animated GIF, APNG, WebP, and HEICS stickers, iOS 18+ hardware-encodes a full-FPS .heics MSSticker (≤500 KB) on tap so it lands at clean native sticker size without a gray box; on iOS 16/17, or for longer/heavier animations above 500 KB or 200 frames, MemePouch seamlessly falls back to full-quality iMessage attachments up to 10 MB.",
  },
  {
    q: "Can I import multiple photos at once?",
    a: "Yes. The Photos picker lets you select up to 30 images or GIFs at a time, in any order, and they're imported into your sticker library preserving the selection order. Each one goes through the same dedup + auto-compress pipeline as a single import.",
  },
  {
    q: "Can I make a GIF from the entire video instead of trimming?",
    a: "Yes. In the trim view, tap Use whole clip to expand the trim to the full length of the imported clip (capped at MemePouch's 10-second maximum) in one tap. The button only appears when the trim isn't already full, so the UI stays clean when you do want to shorten a longer video.",
  },
  {
    q: "Can I turn a Live Photo into a sticker in one tap?",
    a: "Yes. The Live Photo flow gives you two choices: Save GIF now (skip the trim view, ship the full motion as a GIF immediately) or Trim before saving (open the trim + Smart loop pipeline for fine control). MemePouch sets the iCloud network-access flag, so Live Photos that live only in iCloud still convert.",
  },
  {
    q: "Can I share an image from Safari, Files, or another app into MemePouch?",
    a: "Yes. MemePouch installs an iOS Share Sheet extension. From Safari, Files, Photos, WhatsApp, Mail, or any app with the standard Share button, tap Share → MemePouch. Static images import straight into your sticker library. If you share a video, MemePouch hands it off to the main app and opens the trim view directly so you can turn it into a GIF sticker.",
  },
  {
    q: "How do I restore my MemePouch purchase on a new iPhone or iPad?",
    a: "Open MemePouch → Settings → Restore Purchase. As long as you're signed into the same Apple ID that bought the unlock, the app re-verifies the entitlement through StoreKit and immediately removes the free-tier limit. No account, no email, no extra steps.",
  },
  {
    q: "How does MemePouch decide the order my stickers appear in?",
    a: "Your library sorts itself by how often you actually use each sticker — the ones you send the most rise to the top automatically, so your go-to reactions stay within thumb's reach. Old favorites you haven't sent in weeks slowly fade down without disappearing. Just imported something new? It stays at the top for 24 hours so it's easy to find. It all happens invisibly — there's no setting to fiddle with and no 'frequently used' tab to switch into. The same order shows up in both the main app and the iMessage drawer. Want a few stickers locked to the very front regardless of usage? Long-press and Pin to Top — pinned stickers always sit above the auto-sorted ones.",
  },
  {
    q: "Can I change MemePouch's language? Which languages are supported?",
    a: "Yes. MemePouch supports 7 languages: English, Español, 日本語, 한국어, Português (Brasil), 简体中文, and 繁體中文. It follows your iOS language automatically, or you can tap Settings → Change Language in Settings inside MemePouch to pick a dedicated language for the app in iOS Settings.",
  },
  {
    q: "Does MemePouch support dark mode?",
    a: "Yes. Settings → Appearance lets you pick Follow System, Light, or Dark. The setting applies to both the main app and the iMessage extension drawer.",
  },
  {
    q: "Does the iMessage drawer stay open after I send a sticker?",
    a: "No — MemePouch auto-collapses the keyboard back to compact mode the moment you tap a sticker, so the chat field is immediately usable. Most older iMessage sticker apps leave the keyboard expanded, blocking the chat; MemePouch closes itself, which is a small but constant UX win.",
  },
  {
    q: "Can I drag and drop an image from another app onto MemePouch's home screen?",
    a: "Yes. On iPad in Split View or Stage Manager — or on iPhone with iOS's multi-touch drag gesture — lift an image from Safari, Photos, or Files and drop it straight onto the MemePouch home screen. A dashed highlight confirms the drop target and imports the image into your library. This is separate from the iMessage extension drop target used for saving stickers friends send you.",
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />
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
      <div className="space-y-4">
        {QA.map(({ q, a }, i) => (
          <details
            key={q}
            data-reveal
            style={{ "--reveal-delay": `${Math.min(i, 6) * 0.04}s` } as React.CSSProperties}
            className="pouch-card group px-7 py-5 open:shadow-lifted transition-shadow"
          >
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-start justify-between gap-4 font-bold text-ink text-lg leading-snug">
              <h2 className="text-lg font-bold">{q}</h2>
              <span
                className="text-ink-faint text-2xl leading-none group-open:rotate-45 transition-transform shrink-0 mt-0.5"
                aria-hidden="true"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-ink-soft leading-relaxed">{a}</p>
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
    </div>
  );
}
