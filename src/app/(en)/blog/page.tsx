import type { Metadata } from "next";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import { buildPageMetadata } from "@/app/_lib/metadata";
import Link from "next/link";
import { siteUrl } from "@/app/site";
import { POSTS } from "@/app/blog/_lib/posts";

export const metadata: Metadata = buildPageMetadata({
  path: "/blog",
  title: "MemePouch Guides: iMessage Stickers & Video to GIF",
  description:
    "Step-by-step iPhone guides on saving TikTok and iMessage stickers, making 50fps looping GIFs without watermarks, fixing sticker cutoff, and WhatsApp packs.",
});

/**
 * 列表页的结构化数据。之前 /blog 是唯一没有 JSON-LD 可索引页 —— 26 篇文章的
 * 聚合视图对 AI 检索（「有哪些教程」这类问题）和 Google 的集合页判定都有用。
 * ItemList 的 position 顺序 = POSTS 顺序 = 页面展示顺序，别分开维护。
 */
const COLLECTION_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": siteUrl("/blog#collection"),
      name: "MemePouch Blog & Guides",
      description:
        "iPhone guides for iMessage stickers, GIF stickers, sticker cutoff fixes, and WhatsApp sticker packs.",
      url: siteUrl("/blog"),
      inLanguage: ["en", "es", "pt-BR", "ja", "ko", "zh-Hans", "zh-Hant"],
      mainEntity: { "@id": siteUrl("/blog#itemlist") },
    },
    {
      "@type": "ItemList",
      "@id": siteUrl("/blog#itemlist"),
      numberOfItems: POSTS.length,
      itemListElement: POSTS.map((post, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: siteUrl(post.href),
        name: post.title,
      })),
    },
  ],
};

/** 按语言分节，空组不渲染 —— 各语种读者不必在长英文列表里翻找。 */
const SECTIONS = [
  {
    id: "en",
    heading: "English guides",
    matches: (post: (typeof POSTS)[number]) => !post.lang,
  },
  {
    id: "es",
    heading: "Español",
    matches: (post: (typeof POSTS)[number]) => post.lang === "es",
  },
  {
    id: "pt-BR",
    heading: "Português (Brasil)",
    matches: (post: (typeof POSTS)[number]) => post.lang === "pt-BR",
  },
  {
    id: "ja",
    heading: "日本語",
    matches: (post: (typeof POSTS)[number]) => post.lang === "ja",
  },
  {
    id: "ko",
    heading: "한국어",
    matches: (post: (typeof POSTS)[number]) => post.lang === "ko",
  },
  {
    id: "zh",
    heading: "中文指南（简体 / 繁體）",
    matches: (post: (typeof POSTS)[number]) =>
      post.lang === "zh-Hans" || post.lang === "zh-Hant",
  },
];

export default function BlogIndexPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-20 sm:pt-24 pb-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COLLECTION_LD) }}
      />
      <h1 className="text-[1.85rem] sm:text-4xl md:text-5xl font-bold tracking-tight text-ink mb-2.5 leading-tight">
        Blog &amp; Tutorials
      </h1>
      <p className="text-base sm:text-lg text-ink-soft mb-4">
        Learn how to get the most out of iMessage on iPhone &amp; iPad,
        organize your memes, and create custom stickers from photos and videos.
      </p>
      <AboveFoldCta
        label="Download MemePouch Free"
        meta="iPhone & iPad · iOS 16+ · Full-frame stickers & 50fps GIFs"
        location="blog_index_cta"
      />

      <div className="mb-12 rounded-2xl border border-blue-200 bg-blue-50/60 p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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

      {SECTIONS.map((section) => {
        const posts = POSTS.filter(section.matches);
        if (posts.length === 0) return null;
        return (
          <section key={section.id} className="mb-10" aria-labelledby={`guides-${section.id}`}>
            <h2
              id={`guides-${section.id}`}
              className="text-sm font-bold uppercase tracking-wide text-ink-faint mb-5"
            >
              {section.heading}
            </h2>
            <div className="space-y-6">
              {posts.map((post) => (
                <article
                  key={post.href}
                  data-reveal
                  className="group pouch-card p-8 hover:shadow-lifted hover:-translate-y-0.5 transition-[transform,box-shadow]"
                  lang={post.lang}
                >
                  {post.badge && (
                    <p
                      className={`text-xs font-bold uppercase tracking-wide mb-3 ${
                        post.badge.startsWith("New") ? "text-pouch-deep" : "text-ink-faint"
                      }`}
                    >
                      {post.badge}
                    </p>
                  )}
                  <h3 className="text-2xl font-bold mb-3 leading-snug">
                    <Link
                      href={post.href}
                      className="text-ink hover:text-pouch transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-ink-soft mb-4 line-clamp-2">{post.description}</p>
                  <Link
                    href={post.href}
                    className="font-semibold text-pouch-deep hover:text-ink transition-colors"
                  >
                    {post.cta ?? "Read article"}{" "}
                    <span className="inline-block group-hover:translate-x-1 transition-transform">
                      &rarr;
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
