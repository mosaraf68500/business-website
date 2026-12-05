import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

interface PageMetaInput {
  /** Page title without the " | MS Web Solution" suffix (added by the root template). */
  title: string;
  description: string;
  /** Path for the canonical URL, e.g. "/about". */
  path: string;
  keywords?: string;
  ogImage?: string;
}

/** Builds per-page Next.js metadata matching the original site's SEO tags. */
export function createMetadata({ title, description, path, keywords, ogImage }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const image = ogImage ?? siteConfig.ogImage;
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
