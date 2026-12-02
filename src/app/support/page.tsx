import type { Metadata } from "next";
import { buildPageMetadata } from "../_lib/metadata";
import Link from "next/link";

export const metadata: Metadata = buildPageMetadata({
  path: "/support",
  title: "Support · MemePouch",
  description:
    "Need help with MemePouch? Get in touch with the developer, discover frequently asked questions, or report an issue.",
});

export default function Support() {
  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-6 pt-36 pb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-6">Support</h1>
        <p className="text-lg text-slate-600 mb-12">
          Need help with MemePouch? We&apos;re here for you. Discover frequently asked questions or get in touch with our team directly.
        </p>

        <section className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 border-b border-line pb-4 mb-6">Contact Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div data-reveal className="pouch-card p-8 hover:-translate-y-0.5 hover:shadow-lifted transition-all">
              <div className="sticker-chip w-12 h-12 mb-4 text-ink" style={{ "--tilt": "-4deg" } as React.CSSProperties} aria-hidden="true">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
                </svg>
              </div>
              <h3 className="font-bold text-ink text-lg mb-2">Email the developer</h3>
              <p className="text-ink-soft mb-4 text-sm leading-relaxed">
                Issues, feature requests, or just saying hi — replies come from the person who built the app.
              </p>
              <a
                href="mailto:support@memepouch.com"
                className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-5 py-2.5 text-sm font-bold hover:bg-pouch transition-colors"
              >
                support@memepouch.com
              </a>
            </div>
            <div data-reveal style={{ "--reveal-delay": "0.06s" } as React.CSSProperties} className="pouch-card p-8 hover:-translate-y-0.5 hover:shadow-lifted transition-all">
              <div className="sticker-chip w-12 h-12 mb-4 text-ink" style={{ "--tilt": "4deg" } as React.CSSProperties} aria-hidden="true">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
                </svg>
              </div>
              <h3 className="font-bold text-ink text-lg mb-2">Ask the community</h3>
              <p className="text-ink-soft mb-4 text-sm leading-relaxed">
                Public questions, bug reports, and ideas live on GitHub — searchable, so others benefit too.
              </p>
              <a
                href="https://github.com/Fino-wind/memepouch-community/issues"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink text-ink px-5 py-2.5 text-sm font-bold hover:bg-ink hover:text-paper transition-colors"
              >
                Open GitHub Issues →
              </a>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 border-b border-line pb-4 mb-6">FAQ</h2>
          <div className="space-y-6">
            <div className="pouch-card p-8">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">Where are my stickers saved?</h3>
              <p className="text-slate-600 leading-relaxed">
                Stickers are stored locally on your device in the shared container used by the main app and iMessage extension. MemePouch never uploads your stickers to our servers.
              </p>
            </div>
            <div className="pouch-card p-8">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">How do I make a GIF from a video?</h3>
              <p className="text-slate-600 leading-relaxed">
                Tap <strong>Turn a video into a GIF</strong> and select a video or Live Photo. You will see a timeline editor where you can trim the clip to your favorite moment (up to 10 seconds). MemePouch will then automatically convert it to a looping GIF sticker, which sends as a full-quality iMessage attachment (no 500 KB cap).
              </p>
            </div>
            <div className="pouch-card p-8">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">What does Auto-Delete do?</h3>
              <p className="text-slate-600 leading-relaxed">
                When enabled in Settings, any photo or video you import will be automatically moved to your Photos app&apos;s Recently Deleted folder. It&apos;s a great way to keep your camera roll clean from thousands of random memes!
              </p>
            </div>
            <div className="pouch-card p-8">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">How do I search 100+ stickers or add custom tags?</h3>
              <p className="text-slate-600 leading-relaxed">
                Tap the search bar at the top of the app or inside the iMessage drawer and describe any mood, scene, or text inside a meme in your own words — works offline for both static memes and animated GIFs. Long-press any sticker (or select a batch) to add custom tags, and tap the <strong>AI Index</strong> pill in your library or Settings → <strong>Smart Search</strong> to inspect searchable coverage.
              </p>
            </div>
            <div className="pouch-card p-8">
              <h3 className="font-bold text-slate-900 mb-3 text-lg">How do I access stickers in iMessage?</h3>
              <p className="text-slate-600 leading-relaxed">
                Open a conversation in the Messages app. Tap the App Store icon inside the message field, then select MemePouch. All your imported stickers and GIFs will be waiting for you.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-16 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 font-medium">
              &larr; Back to Home
            </Link>
        </div>
      </div>
    </div>
  );
}
