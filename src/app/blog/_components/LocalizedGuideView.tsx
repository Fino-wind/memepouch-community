import Link from "next/link";
import BlogBreadcrumbs from "../../_components/BlogBreadcrumbs";
import RelatedGuides from "../../_components/RelatedGuides";
import { APP_ENTITY_ID, ORG_ID } from "../../_lib/schema";
import { APP_STORE_URL, siteUrl } from "../../site";
import { LANG_SWITCH_LABELS, type CashCowSlug } from "../_lib/i18n/hreflang";

export type LocalizedGuideData = {
  slug: CashCowSlug;
  href: string;
  lang: string; // BCP-47: es, pt-BR, ja, ko, zh-Hans, zh-Hant
  homeLabel: string;
  guidesLabel: string;
  breadcrumbLabel: string;
  updatedLabel: string;
  updatedDate: string;
  publishedDate: string;
  h1: string;
  headlineLd: string;
  descriptionLd: string;
  imagePath: string;
  directAnswerBadge: string;
  directAnswerLead: string;
  directAnswerBullets: Array<{ label: string; text: string }>;
  ctaPrimary: string;
  ctaMeta: string;
  stepsHeading: string;
  steps: Array<{ name: string; text: string }>;
  whyHeading: string;
  whyParagraphs: string[];
  faqHeading: string;
  faqs: Array<{ q: string; a: string }>;
  bottomTitle: string;
  bottomSubtitle: string;
  bottomCta: string;
  checkerPromo: string;
  checkerLinkLabel: string;
};

export default function LocalizedGuideView({ guide }: { guide: LocalizedGuideData }) {
  const ARTICLE_LD = {
    "@context": "https://schema.org",
    "@type": "Article",
    inLanguage: guide.lang,
    headline: guide.headlineLd,
    description: guide.descriptionLd,
    datePublished: guide.publishedDate,
    dateModified: guide.updatedDate,
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    about: [{ "@id": APP_ENTITY_ID }],
    image: siteUrl(guide.imagePath),
    mainEntityOfPage: siteUrl(guide.href),
  };

  const HOWTO_LD = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    inLanguage: guide.lang,
    name: guide.stepsHeading,
    description: guide.descriptionLd,
    totalTime: "PT1M",
    tool: [
      { "@type": "HowToTool", name: "iPhone (iOS 16+)" },
      { "@type": "HowToTool", name: "MemePouch" },
    ],
    step: guide.steps.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };

  const FAQ_LD = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: guide.lang,
    mainEntity: guide.faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="max-w-3xl mx-auto px-6 pt-28 pb-24" lang={guide.lang}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ARTICLE_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOWTO_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_LD) }}
      />

      <BlogBreadcrumbs
        current={guide.breadcrumbLabel}
        currentHref={guide.href}
        homeLabel={guide.homeLabel}
        guidesLabel={guide.guidesLabel}
      />

      <article>
        <h1 className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 leading-tight">
          {guide.h1}
        </h1>
        <p className="text-sm text-ink-soft mb-4">
          <time dateTime={guide.updatedDate}>{guide.updatedLabel}</time> · iPhone (iOS 16 – iOS 26)
        </p>

        <nav
          aria-label="Languages"
          className="not-prose mb-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft"
        >
          {LANG_SWITCH_LABELS.map((item) => {
            const target = `/blog${item.prefix}/${guide.slug}`;
            const active = item.code === guide.lang;
            return active ? (
              <span key={item.code} className="font-bold text-ink">
                {item.label}
              </span>
            ) : (
              <Link
                key={item.code}
                href={target}
                hrefLang={item.code}
                className="text-pouch-deep hover:underline"
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <aside className="not-prose mb-10 rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-6 sm:p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-blue-700 mb-2">
            {guide.directAnswerBadge}
          </p>
          <p className="text-base sm:text-lg font-medium text-slate-900 leading-snug mb-4">
            {guide.directAnswerLead}
          </p>
          <ul className="space-y-2 text-sm sm:text-base text-slate-800 mb-5 list-disc pl-5">
            {guide.directAnswerBullets.map((b) => (
              <li key={b.label}>
                <strong>{b.label}:</strong> {b.text}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <a
              href={APP_STORE_URL}
              data-track-location="blog_direct_answer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-slate-800 hover:scale-[1.02] transition-all active:scale-95"
            >
              {guide.ctaPrimary}
            </a>
            <span className="text-sm text-ink-soft">{guide.ctaMeta}</span>
          </div>
        </aside>

        <h2 className="text-2xl font-semibold mt-12 mb-5 text-slate-900">
          {guide.stepsHeading}
        </h2>
        <ol className="list-decimal pl-6 space-y-4 mb-8 text-slate-700 leading-relaxed">
          {guide.steps.map((s) => (
            <li key={s.name}>
              <strong>{s.name}:</strong> {s.text}
            </li>
          ))}
        </ol>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          {guide.whyHeading}
        </h2>
        {guide.whyParagraphs.map((p, idx) => (
          <p key={idx} className="text-slate-700 leading-relaxed mb-4">
            {p}
          </p>
        ))}

        <p className="text-sm text-slate-600 mt-6 mb-10 rounded-2xl bg-slate-50 border border-slate-200 p-4">
          {guide.checkerPromo}{" "}
          <Link
            href="/tools/imessage-sticker-checker"
            className="font-semibold text-pouch-deep hover:underline"
          >
            {guide.checkerLinkLabel} →
          </Link>
        </p>

        <h2 className="text-2xl font-semibold mt-12 mb-4 text-slate-900">
          {guide.faqHeading}
        </h2>
        <div className="space-y-6">
          {guide.faqs.map((item) => (
            <div key={item.q}>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.q}</h3>
              <p className="text-slate-700 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="not-prose mt-12 rounded-3xl bg-slate-900 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div>
            <p className="text-xl font-bold mb-1">{guide.bottomTitle}</p>
            <p className="text-slate-300 text-sm">{guide.bottomSubtitle}</p>
          </div>
          <a
            href={APP_STORE_URL}
            data-track-location="blog_bottom_cta"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-md hover:bg-slate-100 transition self-start sm:self-auto whitespace-nowrap"
          >
            {guide.bottomCta}
          </a>
        </div>

        <RelatedGuides href={guide.href} />
      </article>
    </div>
  );
}
