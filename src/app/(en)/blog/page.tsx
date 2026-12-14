import type { Metadata } from "next";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import { ORG_ID, WEBSITE_ID, safeJsonLd } from "@/app/_lib/schema";
import { POSTS } from "@/app/blog/_lib/posts";
import { siteUrl } from "@/app/site";

export const metadata: Metadata = buildPageMetadata({
  path: "/blog",
  title: "MemePouch Guides: iMessage Stickers & Video to GIF",
  description:
    "Step-by-step iPhone & iPad guides on saving TikTok and iMessage stickers, making 50fps looping GIFs without watermarks, fixing cutoff, and WhatsApp packs.",
});

const EN_POSTS = POSTS.filter((p) => !p.lang);

const LOCALE_GROUPS = [
  { id: "es", label: "Español", lang: "es", matches: (p: (typeof POSTS)[number]) => p.lang === "es" },
  { id: "pt-BR", label: "Português (BR)", lang: "pt-BR", matches: (p: (typeof POSTS)[number]) => p.lang === "pt-BR" },
  { id: "ja", label: "日本語", lang: "ja", matches: (p: (typeof POSTS)[number]) => p.lang === "ja" },
  { id: "ko", label: "한국어", lang: "ko", matches: (p: (typeof POSTS)[number]) => p.lang === "ko" },
  { id: "zh-Hans", label: "简体中文", lang: "zh-Hans", matches: (p: (typeof POSTS)[number]) => p.lang === "zh-Hans" },
  { id: "zh-Hant", label: "繁體中文", lang: "zh-Hant", matches: (p: (typeof POSTS)[number]) => p.lang === "zh-Hant" },
] as const;

const COLLECTION_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": siteUrl("/blog#collection"),
      name: "MemePouch Blog & Guides",
      description:
        "iPhone & iPad guides for iMessage stickers, GIF stickers, sticker cutoff fixes, offline AI search, and WhatsApp sticker packs.",
      url: siteUrl("/blog"),
      isPartOf: { "@id": WEBSITE_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
      mainEntity: { "@id": siteUrl("/blog#itemlist") },
    },
    {
      "@type": "ItemList",
      "@id": siteUrl("/blog#itemlist"),
      numberOfItems: EN_POSTS.length,
      itemListElement: EN_POSTS.slice(0, 20).map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: siteUrl(post.href),
        name: post.title,
      })),
    },
  ],
};

export default function BlogIndexPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-8">
      <h1 className="text-[1.85rem] sm:text-4xl md:text-5xl font-bold tracking-tight text-ink mb-2.5 leading-tight">
        Blog &amp; Tutorials
      </h1>
      <p className="text-base sm:text-lg text-ink-soft mb-4">
        Step-by-step guides for iMessage stickers, 50fps no-watermark GIFs, offline AI search, and WhatsApp packs on iPhone &amp; iPad.
      </p>
      <AboveFoldCta
        label="Download MemePouch Free"
        meta="iPhone & iPad · iOS 16+ · Full-frame stickers & 50fps GIFs"
        location="blog_index_cta"
      />

      <div className="mb-10 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-1">
            Free Browser Tool · Zero Uploads
          </p>
          <p className="text-sm sm:text-base font-semibold text-ink">
            Check if your sticker or GIF fits iMessage&apos;s 500 KB / 10 MB &amp; 50 fps limits
          </p>
        </div>
        <Link
          href="/tools/imessage-sticker-checker"
          className="inline-flex items-center justify-center rounded-full bg-ink text-paper px-5 py-2.5 text-sm font-semibold hover:bg-pouch transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          Open Free Checker →
        </Link>
      </div>

      {/* Compact language index strip so all 24 localized guides remain 1 click away without HTML bloat */}
      <section aria-labelledby="guides-locales" className="mb-12 rounded-2xl border border-line bg-cream p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
          <h2 id="guides-locales" className="text-sm font-bold uppercase tracking-wide text-ink-faint">
            Guides in 6 other languages
          </h2>
          <a
            href={siteUrl("/blog/feed.xml")}
            className="text-xs font-semibold text-pouch-deep hover:underline"
          >
            RSS Feed (XML) →
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {LOCALE_GROUPS.map((group) => {
            const posts = POSTS.filter(group.matches);
            if (posts.length === 0) return null;
            return (
              <div key={group.id} lang={group.lang} className="text-sm">
                <p className="font-bold text-ink mb-1.5">{group.label}</p>
                <ul className="space-y-1 text-xs sm:text-sm text-ink-soft">
                  {posts.map((post) => (
                    <li key={post.href}>
                      <Link
                        href={post.href}
                        hrefLang={group.lang}
                        className="text-pouch-deep hover:underline leading-snug"
                      >
                        {post.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="guides-en" className="mb-10">
        <h2
          id="guides-en"
          className="text-sm font-bold uppercase tracking-wide text-ink-faint mb-5"
        >
          English guides ({EN_POSTS.length})
        </h2>
        <div className="divide-y divide-line pouch-card overflow-hidden">
          {EN_POSTS.map((post) => (
            <article key={post.href} className="px-5 py-4 sm:px-6 sm:py-4.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <h3 className="text-base sm:text-lg font-bold leading-snug">
                  <Link
                    href={post.href}
                    className="text-ink hover:text-pouch transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                {post.badge && (
                  <span className="text-xs font-semibold text-ink-faint shrink-0">
                    {post.badge}
                  </span>
                )}
              </div>
              <p className="text-sm text-ink-soft line-clamp-1">{post.description}</p>
            </article>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(COLLECTION_LD) }}
      />
    </div>
  );
}
