import Link from "next/link";
import { buildBreadcrumbLd, safeJsonLd, type BreadcrumbItem } from "../_lib/schema";

export default function BlogBreadcrumbs({
  current,
  currentHref,
  guidesLabel = "Guides",
  homeLabel = "Home",
}: {
  current: string;
  currentHref: string;
  guidesLabel?: string;
  homeLabel?: string;
}) {
  const items: BreadcrumbItem[] = [
    { name: homeLabel, href: "/" },
    { name: guidesLabel, href: "/blog" },
    { name: current, href: currentHref },
  ];

  const ld = buildBreadcrumbLd(items);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(ld) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="not-prose text-xs sm:text-sm text-ink-soft mb-3 flex flex-wrap items-center gap-1.5 sm:gap-2"
      >
        <Link href="/" className="hover:text-ink transition-colors">
          {homeLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog" className="hover:text-ink transition-colors">
          {guidesLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink font-medium truncate max-w-[260px] sm:max-w-none">
          {current}
        </span>
      </nav>
    </>
  );
}
