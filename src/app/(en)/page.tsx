import type { Metadata } from "next";
import Link from "next/link";
import PromoFilmPlayer from "@/app/_components/PromoFilmPlayer";
import {
  APP_RATING,
  FOUNDER_ID,
  ORG_ID,
  WEBSITE_ID,
  safeJsonLd,
} from "@/app/_lib/schema";
import { postByHref } from "@/app/blog/_lib/posts";
import { APP_STORE_URL, siteUrl } from "@/app/site";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
    },
  },
};

const HOME_FAQ = [
  {
    q: "Does MemePouch remove backgrounds like Apple's tool?",
    a: "No — that's the whole point. MemePouch keeps the framing and content exactly as you import it. No subject detection, no auto-cutout.",
  },
  {
    q: "How do I save a sticker my friend sent me in iMessage?",
    a: "If your friend sent an Apple native cutout sticker, long-press and tap Save to Stickers. If it's a third-party or uncropped animated sticker, Apple's Save button hangs — open MemePouch in the iMessage app drawer, long-press the sticker in the chat, and drag it straight down into your MemePouch grid.",
  },
  {
    q: "Can I turn a video or TikTok into a looping GIF sticker with no watermark?",
    a: "Yes — pick or screen-record any clip, share it to MemePouch, trim up to 10 seconds, and MemePouch encodes it at up to 50 fps with Smart Loop seam matching and zero watermark.",
  },
  {
    q: "Can animated GIF stickers preview in the iMessage drawer and peel onto chat bubbles?",
    a: "Yes. Visible animated stickers play smoothly right inside the iMessage drawer (iOS 16+), and on iOS 18+ clips up to 200 frames that fit Apple's ≤500 KB .heics MSSticker cap can be long-pressed to peel and stick straight onto any chat bubble once prepared. Heavier animations or iOS 16/17 fall back seamlessly to iMessage's ≤10 MB full-quality attachment path.",
  },
  {
    q: "Can I use my MemePouch stickers in WhatsApp too?",
    a: "Yes. Export any 3 to 30 stickers from your library to WhatsApp as a static or animated WebP sticker pack for free — the same library works in both iMessage and WhatsApp.",
  },
  {
    q: "Does MemePouch work on iPad?",
    a: "Yes. MemePouch runs natively on both iPhone and iPad (iOS 16+ / iPadOS 16+) with an adaptive multi-column layout for portrait, landscape, Split View, Slide Over, and Stage Manager — and your library syncs automatically between iPhone and iPad via your own iCloud.",
  },
  {
    q: "How do I search 100+ memes and GIFs without scrolling?",
    a: "Type what you want in your own words — a mood, reaction, or text inside the image — in the MemePouch app or right inside the iMessage drawer. On-device AI matches static memes, multi-frame animated GIFs, and image text 100% offline, learns your phrasing when you send, and supports custom & batch tags.",
  },
  {
    q: "Does MemePouch upload my photos anywhere?",
    a: "No. Your stickers, tags, and local AI search index live in an on-device container shared between the app and the iMessage extension, and stickers sync through your own iCloud if you leave that on — never through a server of ours. No accounts.",
  },
] as const;

/** 首页「指南」区链到的 12 篇核心柱石文章（偶数 2 列对齐，覆盖 iPad、反周订阅、动图双轨排障、离线 AI 搜索、社媒蓝海搬运、朋友贴纸拖放护城河与不抠图；完整文章库见 /blog）。 */
const HOME_GUIDES = [
  "/blog/best-imessage-sticker-maker-for-ipad",
  "/blog/best-iphone-sticker-app-no-weekly-subscription",
  "/blog/why-imessage-gifs-stop-moving-send-as-still-image",
  "/blog/search-imessage-stickers-and-gifs-offline",
  "/blog/save-tiktok-gifs-to-imessage",
  "/blog/save-stickers-to-camera-roll",
  "/blog/save-sticker-someone-sent-imessage",
  "/blog/best-video-to-gif-apps-iphone-no-watermark",
  "/blog/imessage-stickers-without-auto-cutout",
  "/blog/compress-gif-for-imessage-under-10mb-iphone",
  "/blog/save-gif-from-x-twitter-to-iphone",
  "/blog/make-whatsapp-stickers-iphone",
].map(postByHref);

/** 首页 FAQPage 结构化数据（WebSite / Organization / SoftwareApplication 已在 RootLayout 统一输出并靠 @id 互联，避免重复冲突）。 */
const HOME_FAQ_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/** 首页 32 秒实拍全功能宣传片 VideoObject 结构化数据（供 Google 视频富媒体与 AI 引擎索引）。 */
const HOME_VIDEO_LD = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "MemePouch 32-Second iPhone Walkthrough: Full-Frame iMessage Stickers, Offline AI Search & 50fps Smart Loop GIFs",
  description:
    "Watch four native iPhone workflows in MemePouch: keep whole-frame memes without Apple auto-cutout, search stickers by mood 100% offline in iMessage, drag friends' third-party stickers straight into your vault, crop screenshots cleanly, and convert video clips into 50fps Smart Loop GIFs with no watermark.",
  thumbnailUrl: [siteUrl("/img/promo-poster.webp")],
  contentUrl: siteUrl("/video/memepouch-demo.mp4"),
  embedUrl: "https://www.youtube.com/embed/L5ZkIsbNCd4",
  uploadDate: "2026-12-05T11:37:00+08:00",
  duration: "PT33S",
  author: { "@id": FOUNDER_ID },
  publisher: { "@id": ORG_ID },
  isPartOf: { "@id": WEBSITE_ID },
};

const tilt = (deg: number) => ({ "--tilt": `${deg}deg` } as React.CSSProperties);

function PhoneFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative rounded-[2.8rem] bg-ink p-[10px] shadow-lifted ${className}`}
    >
      <div className="relative overflow-hidden rounded-[2.2rem] bg-white">
        <img
          src={src}
          alt={alt}
          className={`block w-full h-auto ${imgClassName}`}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
        />
        {/* Dynamic Island */}
        <div aria-hidden="true" className="absolute top-2.5 left-1/2 -translate-x-1/2 w-[24%] h-[3.2%] rounded-full bg-ink" />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
    <div className="overflow-x-clip">
      {/* ───────────────────────── Hero ───────────────────────── */}
      <section className="relative pt-20 pb-10 sm:pt-24 lg:pt-20 lg:pb-14 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-8 items-center">
          <div className="text-center lg:text-left">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3.5 py-1 text-xs sm:text-sm font-semibold text-ink-soft mb-3.5 shadow-sm max-w-full" style={{ "--rise-delay": "0s" } as React.CSSProperties}>
              <span className="w-2 h-2 rounded-full bg-mint shrink-0" />
              <span>New in v2.25 · Animated peel &amp; live previews</span>
            </p>

            <h1 className="rise text-[2.1rem] sm:text-5xl lg:text-[3.1rem] xl:text-6xl font-bold tracking-tight text-ink mb-3.5 text-balance leading-[1.06]" style={{ "--rise-delay": "0.08s" } as React.CSSProperties}>
              Apple cuts your stickers in half.{" "}
              <span className="relative inline-block text-pouch">
                MemePouch doesn&apos;t.
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none" aria-hidden="true" preserveAspectRatio="none">
                  <path d="M3 9c60-6 180-6 294-3" stroke="currentColor" strokeWidth="5" strokeLinecap="round" className="text-sun" />
                </svg>
              </span>
            </h1>

            <p className="rise text-base sm:text-lg text-ink-soft font-medium mb-5 max-w-xl mx-auto lg:mx-0 leading-snug" style={{ "--rise-delay": "0.16s" } as React.CSSProperties}>
              Your private meme &amp; sticker vault for iPhone &amp; iPad — keep full-frame memes without Apple&apos;s auto-cutout, turn any video or Live Photo into a 50fps no-watermark GIF, and search 100+ reactions 100% offline.
            </p>

            <div className="rise flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4" style={{ "--rise-delay": "0.24s" } as React.CSSProperties}>
              <a
                href={APP_STORE_URL}
                data-track-location="hero_primary"
                data-above-fold-cta="true"
                className="flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm sm:text-base font-bold text-paper shadow-lg hover:bg-pouch hover:scale-105 transition-[background-color,transform] active:scale-95"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 384 512" fill="currentColor" aria-hidden="true">
                  <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
                </svg>
                Download on the App Store
              </a>
              <a
                href="#demo-film"
                className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-ink-soft hover:text-ink transition-colors px-3 py-2 sm:py-3"
              >
                <svg className="w-4 h-4 text-pouch" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6 4.75a1 1 0 0 1 1.5-.86l12.25 7.25a1 1 0 0 1 0 1.72L7.5 20.11A1 1 0 0 1 6 19.25V4.75Z" />
                </svg>
                Watch the 32s film ↓
              </a>
            </div>

            <p className="rise mt-3.5 text-xs sm:text-sm font-medium text-ink-faint" style={{ "--rise-delay": "0.32s" } as React.CSSProperties}>
              {`★ ${APP_RATING.value} on the App Store (${APP_RATING.count} ratings) · Native iPhone & iPad · No account, no ads · Free to try — buy once or subscribe`}
            </p>
          </div>

          {/* Real product, real phone */}
          <div className="rise relative mx-auto w-full max-w-[250px] sm:max-w-[270px] lg:max-w-[245px] xl:max-w-[290px]" style={{ "--rise-delay": "0.2s" } as React.CSSProperties}>
            <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-sun/25 blur-3xl" />
            <PhoneFrame
              src="/img/app-home.webp"
              alt="MemePouch v2.25 home screen — offline AI sticker search bar, Turn a video into a GIF, Import from Photos, Live Photo to GIF, Paste an image, AI Index, and WhatsApp export"
              className="rotate-2 hover:rotate-0 transition-transform"
              priority
            />
            <span
              aria-hidden="true"
              className="sticker-chip hidden sm:inline-flex absolute -left-8 top-12 w-14 h-14 p-1.5 overflow-hidden"
              style={tilt(-9)}
            >
              <img
                src="/img/full-meme.webp"
                alt=""
                className="w-full h-full object-cover rounded-[14%]"
                loading="eager"
              />
            </span>
            <span
              aria-hidden="true"
              className="sticker-chip hidden sm:inline-flex absolute -right-7 top-[34%] px-2.5 py-1.5 text-xs font-display font-bold tracking-tight text-ink tabular-nums"
              style={tilt(7)}
            >
              50 FPS
            </span>
            <span
              aria-hidden="true"
              className="sticker-chip hidden sm:inline-flex absolute -left-9 bottom-10 w-12 h-12 text-ink"
              style={tilt(5)}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </span>
          </div>
        </div>
      </section>

      {/* ─────────────── 32-second product film ─────────────── */}
      <PromoFilmPlayer />

      {/* ─────────────── Before / After cutout demo ─────────────── */}
      <section id="cutout-demo" className="max-w-6xl mx-auto px-6 pb-24 scroll-mt-24">
        <div data-reveal className="pouch-card p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-8 items-stretch">
            {/* Apple side */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-berry/10 text-rose-700 px-3 py-1 text-sm font-bold">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <circle cx="6" cy="6" r="3" />
                    <circle cx="6" cy="18" r="3" />
                    <path strokeLinecap="round" d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12" />
                  </svg>
                  Apple&apos;s &quot;Add Sticker&quot;
                </span>
              </div>
              <div className="relative flex-1 rounded-3xl checkerboard border border-line min-h-[280px] flex items-center justify-center overflow-hidden p-8">
                {/* the real thing: Apple's cutout even ate the first letter of the caption */}
                <img
                  src="/img/apple-cutout.webp"
                  alt="The same cat meme after Apple's Add Sticker: background deleted and the caption clipped to 'lways at your service'"
                  className="max-h-[300px] w-auto drop-shadow-lg rotate-[-2deg]"
                  loading="eager"
                />
                <span className="absolute top-5 left-5 rounded-lg bg-cream/95 border border-line px-3 py-1.5 text-xs font-bold text-ink-soft rotate-[-3deg] shadow-sm">background: gone</span>
                <span className="absolute bottom-5 right-5 rounded-lg bg-cream/95 border border-line px-3 py-1.5 text-xs font-bold text-berry rotate-[2deg] shadow-sm">even the caption got clipped</span>
              </div>
              <p className="mt-5 text-ink-soft leading-relaxed">
                iOS auto-detects &quot;the subject&quot; and deletes everything else. Same meme, real result — it even ate the first letter of the caption.
              </p>
            </div>

            {/* MemePouch side */}
            <div className="flex flex-col">
              <div className="flex items-center gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-mint/10 text-mint px-3 py-1 text-sm font-bold">
                  ✓ MemePouch
                </span>
              </div>
              <div className="relative flex-1 rounded-3xl bg-white border-[6px] border-white shadow-lifted min-h-[280px] overflow-hidden rotate-[1.5deg] hover:rotate-0 transition-transform">
                <img
                  src="/img/full-meme.webp"
                  alt="The same cat meme imported with MemePouch: full frame kept, caption 'Always at your service' intact"
                  className="absolute inset-0 w-full h-full object-cover"
                  loading="eager"
                />
                <span className="absolute top-4 right-4 rounded-lg bg-mint text-white px-3 py-1.5 text-xs font-bold rotate-[2deg] shadow-md">everything intact</span>
              </div>
              <p className="mt-5 text-ink-soft leading-relaxed">
                The whole frame becomes the sticker — caption, hands, background, context. What you import is what your friends see.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ────────── Feature band — save friends' stickers ────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <Link
          href="/blog/save-sticker-someone-sent-imessage"
          data-reveal
          className="block group relative overflow-hidden rounded-[2.5rem] bg-ink text-paper p-10 md:p-14 shadow-lifted hover:scale-[1.005] transition-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 items-center">
            <div className="relative">
              <p className="text-sm font-bold uppercase tracking-wide text-sun mb-3">
                Signature Feature · Apple&apos;s Save to Stickers hangs on third-party stickers
              </p>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
                Save the stickers your friends send you in iMessage.
              </h2>
              <p className="text-paper/70 text-lg leading-relaxed mb-6">
                iOS shows the button, but tapping it stalls — Apple&apos;s system sticker daemon
                drops the connection. The path that actually works: drag it into MemePouch. And it
                doesn&apos;t care what they sent — Apple&apos;s own stickers, packs from other sticker
                apps, animated GIFs, plain photos. All real-device tested.
              </p>
              <span className="inline-flex items-center gap-2 text-base font-bold text-paper group-hover:gap-3.5 transition-[gap]">
                See how it works
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>

            {/* The real v2.22 drag-save flow */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 items-start max-w-md mx-auto lg:max-w-none">
              {[
                { src: "/img/drag-save.webp", n: "1", caption: "Drag straight down into MemePouch", alt: "Long-pressing a friend's cat sticker in iMessage and dragging it straight into the MemePouch drawer grid" },
                { src: "/img/imessage-vault.webp", n: "2", caption: "Saved in your vault — search & send", alt: "Saved stickers and GIFs ready inside MemePouch's iMessage drawer with on-device semantic search bar" },
              ].map((s) => (
                <figure key={s.n} className="text-center">
                  <div className="relative rounded-[2.1rem] bg-paper/15 p-[5px]">
                    <img src={s.src} alt={s.alt} className="block w-full h-auto rounded-[1.8rem]" loading="eager" />
                    <span className="absolute -top-2.5 -left-2.5 w-7 h-7 rounded-full bg-sun text-ink text-sm font-bold flex items-center justify-center shadow-md">{s.n}</span>
                  </div>
                  <figcaption className="mt-3 text-xs sm:text-sm font-semibold text-paper/75 leading-snug">{s.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Link>
      </section>

      {/* ─────────────── Five import paths (bento) ─────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">Five magical ways to import</h2>
          <p className="mt-4 text-lg text-ink-soft">Add to your pouch from anywhere on your device.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Video to GIF (Large) */}
          <div data-reveal className="md:col-span-2 pouch-card relative overflow-hidden p-10 flex flex-col justify-between min-h-[320px] hover:-translate-y-1 transition-transform">
            <div aria-hidden="true" className="absolute -top-10 -right-10 w-56 h-56 rounded-full bg-grape/10" />
            <div aria-hidden="true" className="absolute top-10 right-10 hidden sm:flex items-end gap-1.5">
              {[28, 44, 36, 56, 40].map((h, i) => (
                <div key={i} className="w-3 rounded-full bg-grape/30" style={{ height: h }} />
              ))}
            </div>
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-5)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <rect x="2" y="4" width="20" height="16" rx="3" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m10 9.5 5 2.5-5 2.5v-5Z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-ink mb-3">Video to GIF</h3>
              <p className="text-ink-soft text-lg leading-relaxed max-w-md">Choose a short video, trim up to 10 seconds of the best moment, and turn it into a looping animated GIF sticker instantly.</p>
            </div>
          </div>

          {/* Card 2: Photos */}
          <div data-reveal style={{ "--reveal-delay": "0.06s" } as React.CSSProperties} className="relative overflow-hidden rounded-[1.75rem] bg-ink shadow-lifted p-10 flex flex-col justify-between min-h-[320px] hover:-translate-y-1 transition-transform">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(6)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <circle cx="8.5" cy="9.5" r="1.5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m21 16-5-5-6 6-2.5-2.5L3 19" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-paper mb-3">Photos</h3>
              <p className="text-paper/60 text-lg leading-relaxed">Select multiple images or GIFs directly from your library and import them all in one tap.</p>
            </div>
          </div>

          {/* Card 3: Clipboard */}
          <div data-reveal className="pouch-card relative overflow-hidden p-10 flex flex-col justify-between min-h-[300px] hover:-translate-y-1 transition-transform">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-4)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <rect x="8" y="2" width="8" height="4" rx="1" />
                <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink mb-2">Clipboard</h3>
              <p className="text-ink-soft leading-relaxed">Copy an image anywhere, then just tap &quot;Paste from Clipboard&quot;.</p>
            </div>
          </div>

          {/* Card 4: Share Sheet */}
          <div data-reveal className="pouch-card relative overflow-hidden p-10 flex flex-col justify-between min-h-[300px] hover:-translate-y-1 transition-transform">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(5)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 15V3m0 0-4 4m4-4 4 4" />
                <path strokeLinecap="round" d="M4 13v6a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-6" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink mb-2">Share Sheet</h3>
              <p className="text-ink-soft leading-relaxed">Share an image from Safari, Files, or another app directly to MemePouch.</p>
            </div>
          </div>

          {/* Card 5: Drag and Drop — styled as a drop zone */}
          <div data-reveal style={{ "--reveal-delay": "0.06s" } as React.CSSProperties} className="relative overflow-hidden rounded-[1.75rem] border-2 border-dashed border-pouch/40 bg-pouch/5 p-10 flex flex-col justify-between min-h-[300px] hover:-translate-y-1 hover:border-pouch/70 transition-[transform,border-color]">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-7)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-bold text-ink mb-2">Drag &amp; Drop</h3>
              <p className="text-ink-soft leading-relaxed">Open MemePouch in the iMessage drawer, long-press anything someone sent — a sticker, a GIF, a photo — and drag it straight down into the grid.</p>
            </div>
          </div>
        </div>

        {/* Feature: On-Device AI Semantic Search & Custom Tags (v2.22) */}
        <div data-reveal className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-pouch/10" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-4)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </div>
            <p className="text-xs font-bold uppercase tracking-wider text-pouch-deep mb-2">
              On-device AI semantic search · 100% Offline
            </p>
            <h3 className="text-3xl font-bold text-ink mb-4">
              You saved 300 memes. Your friend just teed up the joke. Now where is it?
            </h3>
            <p className="text-ink-soft text-lg leading-relaxed">
              Imagine you&apos;ve collected 100+ stickers — maybe 300+. Right when you&apos;re about to reply in iMessage, you know the exact meme is in there somewhere, you just can&apos;t scroll fast enough before the chat moves on.
            </p>
            <p className="text-ink-soft text-lg leading-relaxed mt-4">
              That&apos;s why MemePouch runs <strong className="text-ink">100% offline semantic search</strong> directly on your iPhone or iPad. Type how a sticker feels or what&apos;s happening in it — across <strong className="text-ink">static memes, text inside screenshots, and animated GIFs</strong> — right inside the iMessage drawer. Every time you search and send, MemePouch automatically learns your own phrasing, plus you can add <strong className="text-ink">custom &amp; batch tags</strong> in one tap. Nothing ever leaves your device.
            </p>
            <p className="mt-5">
              <Link href="/blog/search-imessage-stickers-and-gifs-offline" className="inline-flex items-center gap-1.5 font-semibold text-pouch-deep underline decoration-pouch/45 underline-offset-2 hover:decoration-pouch">
                Read the story &amp; how semantic search works →
              </Link>
            </p>
          </div>
          <div className="w-full md:w-auto relative shrink-0">
            <div className="mx-auto w-[240px] sm:w-[260px] rounded-[2.4rem] bg-ink p-[9px] shadow-lifted rotate-2 hover:rotate-0 transition-transform">
              <div className="overflow-hidden rounded-[1.95rem] bg-white">
                <img
                  src="/img/ai-search-imessage.webp"
                  alt="MemePouch on-device AI semantic search inside the iMessage drawer finding angry cat and frog reaction GIFs for the query angry"
                  className="block w-full h-auto"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feature: GIF loop modes */}
        <div data-reveal className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-grape/10" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-6)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m17 2 4 4-4 4" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 11V9a4 4 0 0 1 4-4h14M7 22l-4-4 4-4" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 13v2a4 4 0 0 1-4 4H3" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-ink mb-4">Loops That Don&apos;t Jump</h3>
            <p className="text-ink-soft text-lg leading-relaxed">Most GIFs snap back to the first frame — you see the cut every time it repeats. <strong className="text-ink">Smart</strong> hunts for the end frame that best matches the start, so the loop closes on itself. <strong className="text-ink">Boomerang</strong> plays forward then back, which always loops cleanly. <strong className="text-ink">Off</strong> keeps the clip exactly as shot, and the file smallest.</p>
            <p className="text-ink-soft text-lg leading-relaxed mt-4">Everything renders at up to <strong className="text-ink">50 frames per second</strong> — the format&apos;s ceiling — and if a clip won&apos;t fit iMessage&apos;s 10 MB limit, MemePouch steps the frame rate and size down on its own until it does. You never see a size error you have to solve yourself.</p>
          </div>
          <div className="w-full md:w-auto relative shrink-0">
            <div className="mx-auto w-[240px] sm:w-[260px] rounded-[2.4rem] bg-ink p-[9px] shadow-lifted -rotate-2 hover:rotate-0 transition-transform">
              <div className="overflow-hidden rounded-[1.95rem] bg-white">
                <img
                  src="/img/video-trim-gif.webp"
                  alt="MemePouch Video-to-GIF trim editor showing Start and End sliders, Trim 3.0 s, Use whole clip, Loop style, and Create GIF sticker"
                  className="block w-full h-auto"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feature: Screenshot Anything Into a Sticker */}
        <div data-reveal className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-mint/10" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(4)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 2v14a2 2 0 0 0 2 2h14" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 22V8a2 2 0 0 0-2-2H2" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-ink mb-4">Screenshot Anything Into a Sticker</h3>
            <p className="text-ink-soft text-lg leading-relaxed">
              See a funny frame in a movie, a TikTok comment, a friend&apos;s post on Instagram or X, or anything on your screen? <strong className="text-ink">Just screenshot it.</strong> Crop right in iOS&apos;s floating preview, tap <strong className="text-ink">Share → MemePouch</strong>, and it turns straight into a crisp, uncropped iMessage sticker — no download button required.
            </p>
            <p className="text-ink-soft text-lg leading-relaxed mt-4">
              Tap <strong className="text-ink">Delete Screenshot</strong> right there and it enters your vault without ever cluttering Photos (or turn on <strong className="text-ink">Auto-Delete</strong> when importing saved screenshots from your library — iOS asks you to confirm).
            </p>
            <p className="mt-5">
              <Link href="/blog/turn-screenshots-into-imessage-stickers" className="inline-flex items-center gap-1.5 font-semibold text-pouch-deep underline decoration-pouch/45 underline-offset-2 hover:decoration-pouch">
                See the screenshot-to-sticker workflow →
              </Link>
            </p>
          </div>
          <div className="w-full md:w-auto relative shrink-0">
            <div className="mx-auto w-[240px] sm:w-[260px] rounded-[2.4rem] bg-ink p-[9px] shadow-lifted rotate-2 hover:rotate-0 transition-transform">
              <div className="overflow-hidden rounded-[1.95rem] bg-white">
                <img
                  src="/img/screenshot-crop-vault.webp"
                  alt="Cropping anything from an iPhone screenshot in iOS preview and tapping Share to MemePouch to turn it into an uncropped sticker without cluttering Photos"
                  className="block w-full h-auto"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Feature: Pin to Top */}
        <div className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-sun/15" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-5)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6a1 1 0 0 1 1-1h.5a1 1 0 0 0 0-2h-9a1 1 0 0 0 0 2H8a1 1 0 0 1 1 1v4.76Z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-ink mb-4">Pin Your Go-To Stickers to the Top</h3>
            <p className="text-ink-soft text-lg leading-relaxed">Long-press a sticker and tap <strong className="text-ink">Pin to Top</strong> to keep your most-used reactions front and center — they stay above the rest, marked with a small pin badge. Drag the pinned ones to put them in exactly the order you want, and that order sticks in both the app and the iMessage drawer.</p>
          </div>
          <div className="w-full md:w-auto relative">
            <div className="bg-white border border-line shadow-lifted rounded-3xl p-6 w-full md:w-80 flex flex-col gap-4 -rotate-3 hover:-rotate-1 transition-transform">
              <div className="flex items-center gap-3">
                <img
                  src="/img/full-meme.webp"
                  alt="Pinned reaction sticker preview"
                  className="w-12 h-12 rounded-xl object-cover border border-line -rotate-3"
                  loading="lazy"
                />
                <span className="font-semibold text-ink">Pinned</span>
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-sun px-2.5 py-1 text-xs font-bold text-ink">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m12 17v5M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V6a1 1 0 0 1 1-1h.5a1 1 0 0 0 0-2h-9a1 1 0 0 0 0 2H8a1 1 0 0 1 1 1v4.76Z" />
                  </svg>
                  Pin
                </span>
              </div>
              <p className="text-sm text-ink-faint">Long-press any sticker and choose Pin to Top. Drag the pinned ones to reorder.</p>
            </div>
          </div>
        </div>

        {/* Feature: Categories + Custom Tags + Recently Deleted */}
        <div data-reveal className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-mint/10" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(-4)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-ink mb-4">Tags, Categories &amp; Safety Net</h3>
            <p className="text-ink-soft text-lg leading-relaxed">Add <strong className="text-ink">custom tags</strong> to one sticker or batch-tag a whole selection at once for instant search shortcuts. Or organize into up to 30 <strong className="text-ink">custom categories</strong> — cats, reactions, one per group chat — synced straight to the iMessage drawer. Delete a category and the stickers stay.</p>
            <p className="text-ink-soft text-lg leading-relaxed mt-4">Deleted something by mistake? It sits in <strong className="text-ink">Recently Deleted</strong> for 30 days — and it survives reinstalling the app or moving to a new iPhone.</p>
          </div>
          <div className="w-full md:w-auto relative">
            <div className="bg-white border border-line shadow-lifted rounded-3xl p-6 w-full md:w-80 flex flex-col gap-4 -rotate-2 hover:-rotate-1 transition-transform">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-ink text-paper px-3 py-1 text-sm font-bold">All</span>
                <span className="rounded-full bg-sun/25 text-ink px-3 py-1 text-sm font-semibold">Cats</span>
                <span className="rounded-full bg-sun/25 text-ink px-3 py-1 text-sm font-semibold">Reactions</span>
                <span className="rounded-full bg-pouch/12 text-pouch-deep px-3 py-1 text-sm font-semibold">#mood</span>
              </div>
              <p className="text-sm text-ink-soft">Up to 30 categories plus single &amp; batch custom tags. Long-press any sticker to organize.</p>
            </div>
          </div>
        </div>

        {/* Feature: WhatsApp Export */}
        <div data-reveal className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-mint/10" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(6)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-ink mb-4">Same Stickers, Now in WhatsApp Too</h3>
            <p className="text-ink-soft text-lg leading-relaxed">Import a meme once, send it everywhere. Tap the <strong className="text-ink">WhatsApp</strong> button in your library, pick the stickers you want, and MemePouch converts them to WhatsApp&apos;s sticker format and hands the pack over — GIFs become animated WhatsApp stickers. Completely free, no unlock needed.</p>
          </div>
          <div className="w-full md:w-auto relative">
            <div className="bg-white border border-line shadow-lifted rounded-3xl p-6 w-full md:w-80 flex flex-col gap-4 rotate-2 hover:rotate-1 transition-transform">
              <div className="flex items-center gap-2.5">
                <img
                  src="/img/full-meme.webp"
                  alt="Selected static sticker in WhatsApp pack"
                  className="w-12 h-12 rounded-xl object-cover border border-line rotate-3"
                  loading="lazy"
                />
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-paper border border-line text-xs font-bold text-ink -rotate-3">GIF</span>
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-paper border border-line text-xs font-bold text-ink rotate-2">WebP</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-ink">3 selected</span>
                <span className="inline-flex items-center rounded-full bg-mint px-4 py-1.5 text-sm font-bold text-ink">Add to WhatsApp</span>
              </div>
              <p className="text-sm text-ink-faint">Pick 3–30 stickers, tap Add, confirm in WhatsApp. Done.</p>
            </div>
          </div>
        </div>

        {/* Feature: iCloud Backup */}
        <div data-reveal className="mt-6 pouch-card p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden relative">
          <div aria-hidden="true" className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-sun/15" />
          <div className="max-w-xl relative">
            <div className="sticker-chip w-16 h-16 mb-6 text-ink" style={tilt(5)} aria-hidden="true">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.5 19H7a5 5 0 0 1-.4-9.98A7 7 0 0 1 19.8 11a4 4 0 0 1-2.3 8Z" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-ink mb-4">iPhone, iPad &amp; New Devices. Always in Sync.</h3>
            <p className="text-ink-soft text-lg leading-relaxed">Your library syncs and backs up through <strong className="text-ink">your own iCloud</strong> — the private part of your Apple ID, not a server of mine. Switch seamlessly between iPhone and iPad (with native Split View &amp; Stage Manager layout), or sign in on a new device, and your stickers, categories, pinned order, and Recently Deleted are all waiting. On by default; switch it off in Settings anytime.</p>
          </div>
          <div className="w-full md:w-auto relative">
            <div className="bg-white border border-line shadow-lifted rounded-3xl p-6 w-full md:w-80 flex flex-col gap-4 rotate-2 hover:rotate-1 transition-transform">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-ink">iCloud Sync</span>
                <div className="w-12 h-7 bg-mint rounded-full flex items-center px-1 justify-end">
                  <div className="w-5 h-5 bg-white rounded-full shadow-sm" />
                </div>
              </div>
              <p className="text-sm text-ink-faint">Saved to your own iCloud. I can&apos;t see it, and it never passes through a server of mine.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────── Pricing ───────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">Free to try. Then it&apos;s your call.</h2>
          <p className="mt-4 text-lg text-ink-soft">One unlock, three ways to pay — buy it outright, or subscribe monthly or yearly. Same app either way.</p>
        </div>

        <div className="max-w-xl mx-auto">
          <div data-reveal className="relative rounded-[1.75rem] bg-ink text-paper p-10 flex flex-col shadow-lifted">
            <span className="absolute -top-3.5 right-8 rounded-full bg-sun text-ink px-4 py-1.5 text-sm font-bold rotate-2 shadow-md">buy once or subscribe</span>
            <p className="text-sm font-bold uppercase tracking-wide text-paper/50 mb-6">What you get</p>
            <ul className="space-y-3 text-paper/80 mb-8 flex-1">
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> Unlimited stickers &amp; GIFs in your private vault</li>
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> Offline on-device AI semantic search + custom &amp; batch tags</li>
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> All import paths — Photos, paste, share, drag</li>
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> Video &amp; Live Photo → 50fps looping GIF maker</li>
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> No ads, no account, no watermark</li>
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> Native iPhone &amp; iPad · syncs &amp; restores with your Apple ID</li>
              <li className="flex gap-2.5"><span className="text-sun font-bold">✓</span> Supports a solo indie developer</li>
            </ul>
            <a href={APP_STORE_URL} data-track-location="bottom_banner" className="rounded-full bg-paper text-ink text-center font-bold py-3.5 hover:bg-sun transition-colors">
              Download on the App Store
            </a>
          </div>
        </div>
      </section>

      {/* ───────────────────── Guides ───────────────────── */}
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-ink">Guides &amp; how-tos</h2>
          <p className="mt-4 text-lg text-ink-soft">Step by step: saving stickers and making GIFs on iPhone &amp; iPad.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOME_GUIDES.map((post) => (
            <Link
              key={post.href}
              href={post.href}
              data-reveal
              className="group block pouch-card p-8 hover:shadow-lifted hover:-translate-y-0.5 transition-[transform,box-shadow]"
            >
              <h3 className="text-xl font-bold leading-snug text-ink group-hover:text-pouch transition-colors mb-3">
                {post.title}
              </h3>
              <p className="text-ink-soft line-clamp-2">{post.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base">
          <Link href="/blog" className="font-semibold text-pouch-deep hover:underline transition-colors">
            Browse all guides &amp; 7 languages →
          </Link>
          <Link href="/alternatives" className="font-semibold text-pouch-deep hover:underline transition-colors">
            Compare alternatives →
          </Link>
          <Link href="/tools/compress-gif-for-imessage" className="font-semibold text-pouch-deep hover:underline transition-colors">
            Free GIF Compressor &amp; MP4→GIF →
          </Link>
          <Link href="/press" className="font-semibold text-ink-soft hover:text-ink transition-colors">
            Fact sheet &amp; specs →
          </Link>
        </div>
      </section>

      {/* ───────────────────── FAQ teaser ───────────────────── */}
      <section className="max-w-3xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-ink text-center mb-10">Quick answers</h2>
        <div className="space-y-3">
          {HOME_FAQ.map((item) => (
            <details key={item.q} className="faq-item">
              <summary className="text-base sm:text-lg">{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
        <p className="text-center mt-8">
          <Link href="/faq" className="font-semibold text-pouch-deep hover:underline transition-colors">
            See all 25+ questions in the FAQ →
          </Link>
        </p>
      </section>
    </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(HOME_FAQ_LD) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: safeJsonLd(HOME_VIDEO_LD) }} />
    </>
  );
}
