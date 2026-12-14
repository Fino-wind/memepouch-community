import type { Metadata } from "next";
import { siteUrl } from "../site";

export type PageLocale =
  | "en_US"
  | "es_ES"
  | "pt_BR"
  | "ja_JP"
  | "ko_KR"
  | "zh_CN"
  | "zh_TW";

export const OG_IMAGE_PATH = "/img/og-home.png";

export const DEFAULT_OG_IMAGE = {
  url: OG_IMAGE_PATH,
  width: 1200,
  height: 630,
  type: "image/png",
  alt: "MemePouch — Private iPhone & iPad meme & sticker vault and 50fps video-to-GIF converter",
} as const;

type CommonMetadataOptions = {
  path: string;
  title: string;
  description: string;
  locale?: PageLocale;
  languages?: Record<string, string>;
};

export type ArticleMetadataOptions = CommonMetadataOptions & {
  publishedTime: string;
  modifiedTime: string;
};

/**
 * Single source of truth for non-article subpages (/blog, /compare, /faq, /privacy, /support).
 * Emits an absolute <title> (preventing silent 12-char ` · MemePouch` SERP truncation) plus
 * page-specific OpenGraph and Twitter metadata so link previews never leak the homepage copy.
 */
export function buildPageMetadata({
  path,
  title,
  description,
  locale = "en_US",
  languages,
}: CommonMetadataOptions): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "website",
      url: siteUrl(path),
      siteName: "MemePouch",
      locale,
      title,
      description,
      images: [{ ...DEFAULT_OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_PATH],
    },
  };
}

/**
 * Single source of truth for blog guide pages.
 * Keeps SERP title/description, canonical + hreflang, OpenGraph article timestamps, and Twitter
 * cards aligned in one place.
 */
export function buildArticleMetadata({
  path,
  title,
  description,
  publishedTime,
  modifiedTime,
  locale = "en_US",
  languages,
}: ArticleMetadataOptions): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: path,
      ...(languages ? { languages } : {}),
    },
    openGraph: {
      type: "article",
      url: siteUrl(path),
      siteName: "MemePouch",
      locale,
      title,
      description,
      publishedTime,
      modifiedTime,
      images: [{ ...DEFAULT_OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_PATH],
    },
  };
}
