import type { Metadata, Viewport } from "next";
import Link from "next/link";
import {
  ROOT_VIEWPORT,
  RootHtmlShell,
  buildRootMetadata,
} from "@/app/_components/RootHtmlShell";
import SiteFooter from "@/app/_components/SiteFooter";
import SiteNav from "@/app/_components/SiteNav";
import { APP_STORE_URL } from "@/app/site";

export const viewport: Viewport = ROOT_VIEWPORT;

export const metadata: Metadata = {
  ...buildRootMetadata("en_US"),
  title: { absolute: "Page Not Found · MemePouch" },
  description:
    "The MemePouch page you followed doesn't exist. Jump back to the homepage, guides, FAQ, or app comparison.",
};

/**
 * GitHub Pages serves `out/404.html` for any unknown path. Because the app uses
 * static locale Route Groups (`(en)`, `(es)`, `(pt-BR)`, `(ja)`, `(ko)`, `(zh)`,
 * `(zh-Hant)`), Next.js 16 `global-not-found.tsx` renders our styled 404 document
 * with the full RootHtmlShell and metadataBase so zero `localhost:3000` URLs leak.
 */
export default function GlobalNotFound() {
  return (
    <RootHtmlShell lang="en" inLanguage="en-US">
      <SiteNav />
      <main className="flex-1">
        <div className="max-w-3xl mx-auto px-6 pt-36 pb-24">
          <span
            aria-hidden="true"
            className="sticker-chip w-20 h-20 text-lg font-display font-bold mb-8"
            style={{ "--tilt": "-7deg" } as React.CSSProperties}
          >
            404
          </span>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-ink mb-4">
            This page peeled off.
          </h1>
          <p className="text-lg text-ink-soft mb-10">
            The link you followed doesn&apos;t exist (or it moved). The stickers
            are still fine — here&apos;s the way back:
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              href="/"
              className="pouch-card p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-lifted"
            >
              <p className="text-sm font-bold text-ink">MemePouch home</p>
              <p className="mt-1 text-xs text-ink-soft">
                What the app does, in one page.
              </p>
            </Link>
            <Link
              href="/blog"
              className="pouch-card p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-lifted"
            >
              <p className="text-sm font-bold text-ink">All guides</p>
              <p className="mt-1 text-xs text-ink-soft">
                Saving stickers, GIFs, and fixing cutoff.
              </p>
            </Link>
            <Link
              href="/faq"
              className="pouch-card p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-lifted"
            >
              <p className="text-sm font-bold text-ink">FAQ</p>
              <p className="mt-1 text-xs text-ink-soft">
                Pricing, privacy, iCloud, AI search.
              </p>
            </Link>
            <Link
              href="/compare"
              className="pouch-card p-5 transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-lifted"
            >
              <p className="text-sm font-bold text-ink">Compare</p>
              <p className="mt-1 text-xs text-ink-soft">
                MemePouch vs the other sticker apps.
              </p>
            </Link>
          </div>

          <a
            href={APP_STORE_URL}
            data-track-location="not_found_cta"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-pouch"
          >
            Download MemePouch on the App Store →
          </a>
        </div>
      </main>
      <SiteFooter />
    </RootHtmlShell>
  );
}
