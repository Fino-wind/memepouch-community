import { POSTS } from "@/app/blog/_lib/posts";
import { SITE_URL, siteUrl } from "@/app/site";

export const dynamic = "force-static";

function xml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function parseBadgeIsoDate(badge?: string): string {
  if (!badge) return "2026-12-14";
  const m = badge.match(/(\d{4}-\d{2}-\d{2})/);
  return m ? m[1] : "2026-12-14";
}

function rfc822(isoDay: string): string {
  return new Date(`${isoDay}T00:00:00Z`).toUTCString();
}

export function GET() {
  const enPosts = POSTS.filter((p) => !p.lang);
  const latestDate = enPosts
    .map((p) => parseBadgeIsoDate(p.badge))
    .reduce((a, b) => (a > b ? a : b), "2026-12-14");

  const items = enPosts
    .map((post) => {
      const url = siteUrl(post.href);
      const iso = parseBadgeIsoDate(post.badge);
      return `    <item>
      <title>${xml(post.title)}</title>
      <link>${xml(url)}</link>
      <guid isPermaLink="true">${xml(url)}</guid>
      <pubDate>${rfc822(iso)}</pubDate>
      <description>${xml(post.description)}</description>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>MemePouch — iMessage Sticker &amp; Video-to-GIF Guides</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/feed.xml" rel="self" type="application/rss+xml" />
    <description>Step-by-step iPhone and iPad guides for full-frame iMessage stickers without auto-cutout, 50 fps no-watermark video-to-GIF conversion, saving friends' stickers, offline AI search, and WhatsApp packs.</description>
    <language>en-US</language>
    <lastBuildDate>${rfc822(latestDate)}</lastBuildDate>
${items}
  </channel>
</rss>
`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
