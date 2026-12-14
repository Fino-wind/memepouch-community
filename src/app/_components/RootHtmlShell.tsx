import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "@/app/globals.css";
import ClarityAnalytics from "@/app/_components/ClarityAnalytics";
import PostHogProvider from "@/app/_components/PostHogProvider";
import ScrollFX from "@/app/_components/ScrollFX";
import { DEFAULT_OG_IMAGE, OG_IMAGE_PATH } from "@/app/_lib/metadata";
import {
  FOUNDER_GITHUB_URL,
  buildRootGraphJsonLd,
  safeJsonLd,
} from "@/app/_lib/schema";
import { SITE_URL, siteUrl } from "@/app/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
});

const DEFAULT_TITLE = "MemePouch: Video to GIF & iMessage Stickers (No Cutout)";
const DEFAULT_DESCRIPTION =
  "Private iPhone & iPad meme vault: 50fps video-to-GIF (no watermark), full-frame iMessage stickers without auto-cutout, drag-save & offline AI search.";

export const ROOT_VIEWPORT: Viewport = {
  colorScheme: "light",
  themeColor: "#faf5ec",
};

export function buildRootMetadata(ogLocale = "en_US"): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: DEFAULT_TITLE,
      template: "%s · MemePouch",
    },
    description: DEFAULT_DESCRIPTION,
    applicationName: "MemePouch",
    keywords: [
      "iMessage stickers without auto-cutout",
      "video to gif iPhone no watermark",
      "iPad iMessage stickers",
      "search iMessage stickers",
      "find reaction GIFs iMessage offline",
      "offline AI sticker search iPhone",
      "private meme vault iPhone",
      "save TikTok stickers to iMessage",
      "save iMessage stickers someone sent",
      "save third-party stickers iMessage",
      "custom iMessage stickers",
      "iMessage sticker app no cutout",
      "gif to sticker iMessage",
      "make iMessage stickers from photos",
      "MemePouch",
    ],
    authors: [{ name: "Fino-Wind", url: FOUNDER_GITHUB_URL }],
    creator: "Fino-Wind",
    publisher: "MemePouch",
    openGraph: {
      type: "website",
      url: SITE_URL,
      siteName: "MemePouch",
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      locale: ogLocale,
      images: [{ ...DEFAULT_OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      images: [OG_IMAGE_PATH],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    category: "utilities",
    appleWebApp: {
      title: "MemePouch",
      capable: true,
      statusBarStyle: "default",
    },
    other: {
      "apple-itunes-app": "app-id=6763726992",
    },
  };
}

/**
 * Shared root HTML shell for static locale Route Groups (`(en)`, `(es)`, `(pt-BR)`, `(ja)`, `(ko)`, `(zh)`, `(zh-Hant)`).
 *
 * Root JSON-LD is intentionally rendered AFTER `{children}` at the bottom of `<body>` so every
 * route's `<h1>` and Direct Answer land near byte 0 for search & AI crawlers.
 */
export function RootHtmlShell({
  lang,
  inLanguage,
  children,
}: Readonly<{
  lang: string;
  inLanguage: string;
  children: React.ReactNode;
}>) {
  const rootGraphJsonLd = buildRootGraphJsonLd(inLanguage);

  return (
    <html
      lang={lang}
      className={`${bricolage.variable} ${instrument.variable} h-full antialiased`}
    >
      <head>
        <meta httpEquiv="content-language" content={lang} />
        <link
          rel="alternate"
          type="text/markdown"
          href={siteUrl("/llms.txt")}
          title="MemePouch LLM Summary"
        />
        <link
          rel="alternate"
          type="text/markdown"
          href={siteUrl("/llms-full.txt")}
          title="MemePouch Full Technical Documentation for LLMs"
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          href={siteUrl("/blog/feed.xml")}
          title="MemePouch Blog RSS"
        />
      </head>
      <body className="min-h-full flex flex-col grain">
        <PostHogProvider />
        <ClarityAnalytics />
        <ScrollFX />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(rootGraphJsonLd) }}
        />
      </body>
    </html>
  );
}
