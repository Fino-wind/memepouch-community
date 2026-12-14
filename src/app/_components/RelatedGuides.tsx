import Link from "next/link";
import { postByHref } from "../blog/_lib/posts";
import { relatedGuides } from "../blog/_lib/related";

const HEADING_BY_LANG: Record<string, string> = {
  es: "Guías relacionadas",
  "pt-BR": "Guias relacionados",
  ja: "関連ガイド",
  ko: "관련 가이드",
  "zh-Hans": "相关教程",
  "zh-Hant": "相關教學",
};

/**
 * 文章页底部的相关推荐卡片。
 * 列表由 `blog/_lib/related.ts` 的环形邻接生成，各篇不再手写 href —— 手写会让
 * 新文章永远吃不到内链投票（2026-11-29 审计：13 篇零出链、6 篇中文零入链）。
 */
export default function RelatedGuides({ href }: { href: string }) {
  const posts = relatedGuides(href);
  if (posts.length === 0) return null;

  const lang = postByHref(href).lang ?? "en";
  const heading = HEADING_BY_LANG[lang] ?? "Related guides";
  const gridCols =
    posts.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <aside className="mt-10 not-prose" aria-label={heading}>
      <p className="text-sm font-semibold text-ink">{heading}</p>
      <div className={`mt-3 grid gap-3 ${gridCols}`}>
        {posts.map((post) => (
          <Link
            key={post.href}
            href={post.href}
            lang={post.lang}
            className="pouch-card p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-lifted"
          >
            <p className="text-sm font-bold leading-snug text-ink">{post.title}</p>
            <p className="mt-1.5 line-clamp-2 text-xs text-ink-soft">
              {post.description}
            </p>
          </Link>
        ))}
      </div>
    </aside>
  );
}
