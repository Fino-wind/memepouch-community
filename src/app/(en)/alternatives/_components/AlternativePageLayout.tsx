import React from "react";
import Link from "next/link";
import AboveFoldCta from "@/app/_components/AboveFoldCta";
import {
  APP_ENTITY_ID,
  APP_RATING,
  ORG_ID,
  WEBSITE_ID,
  buildBreadcrumbLd,
  safeJsonLd,
} from "@/app/_lib/schema";
import { APP_STORE_URL, siteUrl } from "@/app/site";

export type AlternativeSlug =
  | "imgplay"
  | "ezgif"
  | "topstickers"
  | "stickies-store"
  | "apple-stickers";

export type ComparisonRow = {
  dimension: string;
  competitor: React.ReactNode;
  memepouch: React.ReactNode;
};

export type TradeoffPoint = {
  label: string;
  title: string;
  body: string;
  verdict: string;
};

export type DecisionPoint = {
  lead: string;
  body: string;
};

export type AlternativePageProps = {
  slug: AlternativeSlug;
  pageTitle: string;
  pageDescription: string;
  competitorName: string;
  competitorFullName: string;
  competitorCheckedNote: string;
  breadcrumbLabel: string;
  heroTitle: string;
  heroVerdict: React.ReactNode;
  comparisonTitle: string;
  comparisonIntro: React.ReactNode;
  comparisonRows: ComparisonRow[];
  tradeoffBand: {
    id: string;
    eyebrow: string;
    title: string;
    intro: React.ReactNode;
    points: [TradeoffPoint, TradeoffPoint, TradeoffPoint];
  };
  chooseCompetitor: {
    title: string;
    intro: string;
    points: DecisionPoint[];
  };
  chooseMemePouch: {
    title: string;
    intro: string;
    points: DecisionPoint[];
    ctaSubtext: string;
  };
  switchStepsTitle: string;
  switchStepsIntro: string;
  switchSteps: [
    { lead: string; body: string },
    { lead: string; body: string },
    { lead: string; body: string },
  ];
  faqs: { q: string; a: string }[];
};

const SIBLING_ALTERNATIVES: Array<{
  key: string;
  label: string;
  href: string;
}> = [
  { key: "imgplay", label: "vs. ImgPlay", href: "/alternatives/imgplay" },
  { key: "ezgif", label: "vs. Ezgif", href: "/alternatives/ezgif" },
  { key: "topstickers", label: "vs. Top Stickers", href: "/alternatives/topstickers" },
  {
    key: "stickies-store",
    label: "vs. Stickies.Store",
    href: "/alternatives/stickies-store",
  },
  {
    key: "apple-stickers",
    label: "vs. Apple Stickers",
    href: "/alternatives/apple-stickers",
  },
  {
    key: "sticker-ly",
    label: "vs. Sticker.ly",
    href: "/blog/sticker-ly-alternative-for-imessage",
  },
  {
    key: "gifit",
    label: "vs. GIFit",
    href: "/blog/gifit-alternative-iphone-imessage",
  },
  {
    key: "giphy",
    label: "vs. GIPHY",
    href: "/blog/giphy-alternative-save-own-gifs-imessage",
  },
];

const RELATED_RESOURCES = [
  { label: "All Alternatives Hub", href: "/alternatives" },
  { label: "Full Feature Matrix", href: "/compare" },
  { label: "Free GIF & Sticker Checker", href: "/tools/imessage-sticker-checker" },
  {
    label: "Best iMessage Sticker Apps",
    href: "/blog/best-imessage-sticker-apps-compared",
  },
  {
    label: "Best Video-to-GIF Apps (No Watermark)",
    href: "/blog/best-video-to-gif-apps-iphone-no-watermark",
  },
] as const;

export function AlternativePageLayout(props: AlternativePageProps) {
  const {
    slug,
    pageTitle,
    pageDescription,
    competitorName,
    competitorFullName,
    competitorCheckedNote,
    breadcrumbLabel,
    heroTitle,
    heroVerdict,
    comparisonTitle,
    comparisonIntro,
    comparisonRows,
    tradeoffBand,
    chooseCompetitor,
    chooseMemePouch,
    switchStepsTitle,
    switchStepsIntro,
    switchSteps,
    faqs,
  } = props;

  const path = `/alternatives/${slug}`;
  const canonicalUrl = siteUrl(path);

  const pageGraphLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: "en-US",
        datePublished: "2026-12-14",
        dateModified: "2026-12-14",
        about: { "@id": APP_ENTITY_ID },
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        mainEntity: { "@id": `${canonicalUrl}#faq` },
      },
      {
        ...buildBreadcrumbLd([
          { name: "Home", href: "/" },
          { name: "Alternatives", href: "/alternatives" },
          { name: breadcrumbLabel, href: path },
        ]),
        "@id": `${canonicalUrl}#breadcrumb`,
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        url: canonicalUrl,
        inLanguage: "en-US",
        about: { "@id": APP_ENTITY_ID },
        isPartOf: { "@id": WEBSITE_ID },
        publisher: { "@id": ORG_ID },
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <>
      <article className="pb-16">
        {/* Band 1: Above-the-Fold Verdict Hero */}
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-10 sm:pt-24 sm:pb-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-ink-faint"
          >
            <Link href="/" className="hover:text-ink transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/alternatives" className="hover:text-ink transition-colors">
              Alternatives
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-soft font-medium">{breadcrumbLabel}</span>
          </nav>

          <h1 className="max-w-4xl text-[1.85rem] sm:text-4xl lg:text-5xl font-bold tracking-tight text-ink leading-[1.08] mb-3">
            {heroTitle}
          </h1>

          <p className="text-xs sm:text-sm text-ink-faint mb-4">
            <time dateTime="2026-12-14">Verified 2026-12-14</time> · iPhone &amp; iPad
            (iOS 16 – iOS 26) · MemePouch v2.24 ({APP_RATING.value}★ / {APP_RATING.count}{" "}
            global App Store ratings)
          </p>

          <AboveFoldCta
            label="Download MemePouch Free"
            meta="iPhone & iPad · Free to try · $3.99/mo, $11.99/yr, or $29.99 lifetime"
            location="compare_cta"
          />

          <div className="pouch-card p-5 sm:p-6 mt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-pouch-deep mb-2">
              Short Answer &amp; Scoped Verdict
            </p>
            <div className="space-y-2.5 text-sm sm:text-base leading-relaxed text-ink">
              {heroVerdict}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold">
              <a
                href="#comparison"
                className="text-pouch-deep hover:text-ink underline underline-offset-4 transition-colors"
              >
                Side-by-side table ↓
              </a>
              <a
                href="#decision"
                className="text-ink-soft hover:text-ink underline underline-offset-4 transition-colors"
              >
                Which one fits you? ↓
              </a>
              <a
                href="#faq"
                className="text-ink-soft hover:text-ink underline underline-offset-4 transition-colors"
              >
                FAQ ↓
              </a>
            </div>
          </div>
        </section>

        {/* Band 2: Side-by-Side Comparison Matrix */}
        <section
          id="comparison"
          className="scroll-mt-24 border-t border-line py-10 sm:py-12"
        >
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-2">
              {comparisonTitle}
            </h2>
            <div className="max-w-3xl text-sm sm:text-base leading-relaxed text-ink-soft mb-6">
              {comparisonIntro}
            </div>

            <div className="overflow-x-auto rounded-2xl border border-line bg-cream shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-line bg-paper">
                    <th scope="col" className="py-3 px-4 font-bold text-ink min-w-[9rem]">
                      Capability
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-4 font-bold text-ink-soft min-w-[14rem]"
                    >
                      {competitorName}
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-4 font-bold text-pouch-deep min-w-[14.5rem]"
                    >
                      MemePouch (v2.24)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {comparisonRows.map((row) => (
                    <tr key={row.dimension}>
                      <td className="py-3 px-4 font-semibold text-ink align-top">
                        {row.dimension}
                      </td>
                      <td className="py-3 px-4 text-ink-soft align-top">
                        {row.competitor}
                      </td>
                      <td className="py-3 px-4 font-medium text-ink align-top">
                        {row.memepouch}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Band 3: High-Contrast Tradeoff Breakdown */}
        <section
          id={tradeoffBand.id}
          className="scroll-mt-24 bg-ink text-paper py-12 sm:py-14"
        >
          <div className="mx-auto max-w-5xl px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-sun mb-2">
              {tradeoffBand.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-paper mb-2">
              {tradeoffBand.title}
            </h2>
            <div className="max-w-3xl text-sm sm:text-base leading-relaxed text-paper/75 mb-7">
              {tradeoffBand.intro}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {tradeoffBand.points.map((pt) => (
                <div
                  key={pt.label}
                  className="rounded-2xl border border-white/12 bg-white/[0.05] p-5 flex flex-col justify-between"
                >
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-sun mb-1.5">
                      {pt.label}
                    </p>
                    <h3 className="text-base sm:text-lg font-bold text-paper mb-2">
                      {pt.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-paper/80">{pt.body}</p>
                  </div>
                  <p className="mt-4 pt-3 border-t border-white/10 text-xs font-semibold text-mint">
                    {pt.verdict}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Band 4: Asymmetric 5:7 Decision Cards */}
        <section
          id="decision"
          className="scroll-mt-24 border-t border-line py-10 sm:py-14"
        >
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-6">
              Which one fits your workflow?
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="pouch-card p-6 lg:col-span-5">
                <h3 className="text-xl font-bold text-ink mb-2">
                  {chooseCompetitor.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft mb-4">
                  {chooseCompetitor.intro}
                </p>
                <ul className="space-y-2.5 text-sm leading-relaxed text-ink-soft">
                  {chooseCompetitor.points.map((pt) => (
                    <li key={pt.lead}>
                      <strong className="font-semibold text-ink">{pt.lead}:</strong>{" "}
                      {pt.body}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.75rem] bg-ink text-paper p-6 lg:col-span-7 flex flex-col justify-between shadow-lifted">
                <div>
                  <h3 className="text-xl font-bold text-paper mb-2">
                    {chooseMemePouch.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-paper/75 mb-4">
                    {chooseMemePouch.intro}
                  </p>
                  <ul className="space-y-2.5 text-sm leading-relaxed text-paper/90">
                    {chooseMemePouch.points.map((pt) => (
                      <li key={pt.lead}>
                        <strong className="font-semibold text-paper">{pt.lead}:</strong>{" "}
                        {pt.body}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-5 border-t border-white/12">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={APP_STORE_URL}
                      data-track-location="compare_bottom_cta"
                      className="inline-flex items-center justify-center rounded-full bg-paper text-ink px-5 py-2.5 text-sm font-bold hover:bg-sun transition-colors"
                    >
                      Download MemePouch Free
                    </a>
                    <Link
                      href="/tools/imessage-sticker-checker"
                      className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-paper hover:bg-white/[0.14] transition-colors"
                    >
                      Test a GIF or sticker →
                    </Link>
                  </div>
                  <p className="mt-3 text-xs sm:text-sm text-paper/70">
                    {chooseMemePouch.ctaSubtext}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Band 5: Quick 3-Step Start & Pricing Transparency */}
        <section className="border-t border-line bg-cream py-10 sm:py-12">
          <div className="mx-auto max-w-5xl px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-ink mb-2">
                {switchStepsTitle}
              </h2>
              <p className="text-sm sm:text-base text-ink-soft mb-4">
                {switchStepsIntro}
              </p>
              <ol className="space-y-2.5 text-sm leading-relaxed text-ink-soft">
                {switchSteps.map((step, idx) => (
                  <li key={step.lead}>
                    <strong className="font-semibold text-ink">
                      {idx + 1}. {step.lead}:
                    </strong>{" "}
                    {step.body}
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-line bg-paper p-5 text-sm leading-relaxed text-ink-soft">
              <p className="text-xs font-bold uppercase tracking-wider text-pouch-deep mb-1.5">
                Transparent Pricing · Buy Once or Subscribe
              </p>
              <p className="text-ink font-medium mb-2">
                Free to try with zero ads, zero watermarks, and free WhatsApp sticker
                pack export.
              </p>
              <p>
                When you want an unlimited vault across iPhone and iPad, pick whichever
                model fits you: <strong className="text-ink">$3.99/month</strong>,{" "}
                <strong className="text-ink">$11.99/year</strong>, or a{" "}
                <strong className="text-ink">$29.99 lifetime</strong>{" "}one-time unlock.
                All three unlock the exact same app, and deleting stickers is never
                locked.
              </p>
            </div>
          </div>
        </section>

        {/* Band 6: FAQ + Sibling Strip + Bottom Disclosure */}
        <section id="faq" className="scroll-mt-24 border-t border-line py-10 sm:py-12">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink mb-6">
              Frequently asked questions
            </h2>

            <div className="space-y-3">
              {faqs.map((item, idx) => (
                <details
                  key={item.q}
                  open={idx === 0}
                  className="rounded-2xl border border-line bg-cream px-5 py-4"
                >
                  <summary className="cursor-pointer list-none font-semibold text-ink text-sm sm:text-base flex items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                    <span>{item.q}</span>
                    <span aria-hidden="true" className="text-ink-faint text-lg leading-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.a}</p>
                </details>
              ))}
            </div>

            <nav
              aria-label="More comparisons and guides"
              className="mt-10 border-t border-line pt-8"
            >
              <h2 className="text-lg font-bold text-ink mb-3">More comparisons</h2>
              <div className="flex flex-wrap gap-2">
                {SIBLING_ALTERNATIVES.map((item) => {
                  const isCurrent = item.key === slug;
                  return (
                    <Link
                      key={item.key}
                      href={item.href}
                      aria-current={isCurrent ? "page" : undefined}
                      className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors ${
                        isCurrent
                          ? "border-ink bg-ink text-paper"
                          : "border-line bg-cream text-ink-soft hover:border-ink hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm">
                {RELATED_RESOURCES.map((res) => (
                  <Link
                    key={res.href}
                    href={res.href}
                    className="font-semibold text-pouch-deep hover:text-ink transition-colors"
                  >
                    {res.label} →
                  </Link>
                ))}
              </div>
            </nav>

            <p className="mt-8 border-t border-line pt-5 text-xs leading-relaxed text-ink-faint">
              <strong className="font-semibold text-ink-soft">Disclosure:</strong>{" "}
              I build MemePouch (App Store ID 6763726992, v2.24, native iPhone &amp; iPad,{" "}
              {APP_RATING.value}★ across {APP_RATING.count} global ratings).{" "}
              {competitorFullName} details verified on 2026-12-14:{" "}
              {competitorCheckedNote}. Pricing and features on third-party apps can vary
              by region and update over time.
            </p>
          </div>
        </section>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(pageGraphLd) }}
      />
    </>
  );
}
