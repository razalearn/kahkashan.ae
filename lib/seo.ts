import type { Metadata } from "next";
import { siteUrl } from "@/lib/site-contact";

/** Default social / Open Graph share image (hosted under /public). */
export const defaultOgImage = {
  url: "/dubai-burj-khalifa-skyline-tallest-building-world-top-view-downtown.jpg",
  width: 1200,
  height: 630,
  alt: "Dubai skyline — Kahkashan Businessmen Services",
} as const;

type PageSeoInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  type?: "website" | "article";
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  section?: string;
  omitOgImage?: boolean;
};

/** Shared page metadata: canonical URL, Open Graph, Twitter, and article fields. */
export function pageMetadata({
  title,
  description,
  path,
  image = defaultOgImage.url,
  imageAlt = defaultOgImage.alt,
  noIndex = false,
  type = "website",
  keywords,
  publishedTime,
  modifiedTime,
  authors,
  tags,
  section,
  omitOgImage = false,
}: PageSeoInput): Metadata {
  const url = path === "/" ? siteUrl : `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
  const ogImages = omitOgImage
    ? undefined
    : [
        {
          url: image,
          width: defaultOgImage.width,
          height: defaultOgImage.height,
          alt: imageAlt,
        },
      ];

  return {
    title: {
      absolute: title,
    },
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: url,
      types: {
        "application/rss+xml": `${siteUrl}/rss.xml`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Kahkashan Businessmen Services",
      locale: "en_AE",
      type,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors,
            tags,
            section,
          }
        : {}),
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(omitOgImage ? {} : { images: [image] }),
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
