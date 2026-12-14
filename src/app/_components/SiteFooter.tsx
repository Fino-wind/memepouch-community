import Link from "next/link";
import { APP_STORE_URL, siteUrl } from "../site";

const POPULAR_GUIDES = [
  {
    href: "/blog/best-imessage-sticker-maker-for-ipad",
    label: "iMessage Sticker Maker for iPad",
  },
  {
    href: "/blog/save-tiktok-gifs-to-imessage",
    label: "Save TikTok Stickers & GIFs",
  },
  {
    href: "/blog/save-sticker-someone-sent-imessage",
    label: "Save a Friend's iMessage Sticker",
  },
  {
    href: "/blog/best-video-to-gif-apps-iphone-no-watermark",
    label: "Best Video-to-GIF Apps (No Watermark)",
  },
  {
    href: "/blog/search-imessage-stickers-and-gifs-offline",
    label: "Offline AI Sticker & GIF Search",
  },
  {
    href: "/blog/imessage-stickers-without-auto-cutout",
    label: "Stickers Without Auto-Cutout",
  },
] as const;

export default function SiteFooter() {
  return (
    <footer className="mt-20">
      {/* Compact high-contrast closing CTA bar */}
      <div className="max-w-6xl mx-auto px-6 pb-14">
        <div className="rounded-[2rem] bg-ink text-paper px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-1.5">
              Your memes deserve the whole frame.
            </h2>
            <p className="text-paper/75 text-sm sm:text-base">
              Free to try on iPhone &amp; iPad (iOS 16+). One-time unlock or flexible subscription — no ads, no watermark.
            </p>
          </div>
          <a
            href={APP_STORE_URL}
            data-track-location="footer_cta"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-paper text-ink px-6 py-3.5 text-sm sm:text-base font-bold hover:bg-sun transition-colors whitespace-nowrap self-start md:self-auto shrink-0"
          >
            Download on the App Store →
          </a>
        </div>
      </div>

      <div className="border-t border-line bg-cream">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-[1.2fr_1.4fr_0.9fr_0.9fr] gap-8">
          <div>
            <Link
              href="/"
              aria-label="MemePouch home"
              className="inline-flex items-center gap-2 group mb-3"
            >
              <img
                src="/icon.png"
                alt=""
                width={24}
                height={24}
                className="w-6 h-6 rounded-md -rotate-3 transition-transform group-hover:rotate-3"
              />
              <span className="font-display font-bold text-ink tracking-tight">
                MemePouch
              </span>
            </Link>
            <p className="text-sm text-ink-soft leading-relaxed mb-3">
              iPhone &amp; iPad video-to-GIF converter and private iMessage sticker vault. No
              auto-cutout, no watermark, no account required.
            </p>
            <p className="text-xs text-ink-faint">
              {`© ${new Date().getFullYear()} MemePouch · iPhone & iPad (iOS 16+)`}
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-faint mb-3">
              Popular Guides
            </p>
            <ul className="foot-links">
              {POPULAR_GUIDES.map((g) => (
                <li key={g.href}>
                  <Link href={g.href}>{g.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-faint mb-3">
              Product
            </p>
            <ul className="foot-links">
              <li><Link href="/tools/compress-gif-for-imessage">GIF Compressor &amp; MP4→GIF</Link></li>
              <li><Link href="/tools/imessage-sticker-checker">GIF &amp; Sticker Checker</Link></li>
              <li><Link href="/alternatives">Alternatives Hub</Link></li>
              <li><Link href="/compare">Compare Apps</Link></li>
              <li><Link href="/press">Press &amp; Fact Sheet</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/blog">All Guides</Link></li>
              <li><Link href="/support">Support</Link></li>
              <li><Link href="/privacy">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-ink-faint mb-3">
              Community &amp; AI
            </p>
            <ul className="foot-links">
              <li>
                <a href="https://github.com/Fino-wind/memepouch-community" target="_blank" rel="noopener noreferrer">
                  GitHub Community
                </a>
              </li>
              <li>
                <a href="https://www.tiktok.com/@finowind" target="_blank" rel="noopener noreferrer">
                  TikTok (@finowind)
                </a>
              </li>
              <li>
                <a href={siteUrl("/llms.txt")}>llms.txt (AI Summary)</a>
              </li>
              <li>
                <a href={siteUrl("/llms-full.txt")}>llms-full.txt</a>
              </li>
              <li>
                <a href={siteUrl("/blog/feed.xml")}>Blog RSS Feed</a>
              </li>
              <li>
                <a
                  href={APP_STORE_URL}
                  data-track-location="footer_link"
                  className="!font-semibold !text-pouch-deep hover:underline"
                >
                  App Store →
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
