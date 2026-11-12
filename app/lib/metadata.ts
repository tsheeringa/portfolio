import type { Metadata } from "next";

export const SITE_NAME = "Tobias Heeringa";

export const baseOpenGraph = {
  siteName: SITE_NAME,
  locale: "en_AU",
  type: "website",
} as const;

// app/opengraph-image.png (see scripts/generate-og-image.mjs). Listed explicitly because
// a page that sets its own openGraph/twitter no longer inherits the root image.
const shareImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Tobias Heeringa — Senior Product Designer",
};

// Per-page metadata. Pages must set their own openGraph/twitter, otherwise
// they inherit the root layout's (home page) title, description and URL when shared.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use `title` as-is instead of appending " — Tobias Heeringa" (home page). */
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, title: fullTitle, description, url: path, images: [shareImage] },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage] },
  };
}
