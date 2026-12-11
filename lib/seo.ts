import type { Metadata } from "next";
import { AREA_SERVED, SITE_NAME, SITE_URL } from "./site";

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;

// A child segment's openGraph/twitter replaces the parent's whole object, so every field is repeated here.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
}): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: `${SITE_NAME} — Jasa Web untuk Bisnis & Mahasiswa` }];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path, siteName: SITE_NAME, locale: "id_ID", type: "website", images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
  };
}

export function breadcrumbJsonLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Beranda", item: SITE_URL },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  };
}

export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${SITE_URL}${path}`,
    areaServed: AREA_SERVED,
    provider: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL },
  };
}
