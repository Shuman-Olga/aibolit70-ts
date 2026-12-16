import type { Metadata } from "next";
import type { SiteRoute } from "@/types/content";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  SITE_FULL_NAME,
  SITE_NAME,
  SITE_PHONE,
  SITE_SOCIAL,
  SITE_ADDRESS,
  SITE_URL,
  SITE_HOURS,
} from "@/config/site";

export function createPageMetadata(route: SiteRoute): Metadata {
  const canonical = new URL(route.path, SITE_URL).toString();
  const image = new URL(route.image ?? DEFAULT_OG_IMAGE, SITE_URL).toString();

  return {
    title: { absolute: route.title },
    description: route.description,
    keywords: route.keywords ? [...route.keywords] : undefined,
    alternates: { canonical },
    robots: { index: route.indexable === true, follow: true },
    openGraph: {
      type: "website",
      locale: "ru_RU",
      siteName: SITE_NAME,
      title: { absolute: route.title },
      description: route.description,
      url: canonical,
      images: [{ url: image }],
    },
    twitter: {
      card: "summary_large_image",
      title: { absolute: route.title },
      description: route.description,
      images: [image],
    },
  };
}

/** Structured data describing the real-world medical service. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": `${SITE_URL}/#medical-business`,
    name: SITE_FULL_NAME,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    telephone: SITE_PHONE,
    image: new URL(DEFAULT_OG_IMAGE, SITE_URL).toString(),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_ADDRESS.street,
      addressLocality: SITE_ADDRESS.city,
      addressCountry: SITE_ADDRESS.country,
    },
    areaServed: {
      "@type": "City",
      name: SITE_ADDRESS.city,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "09:00",
        closes: "14:00",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_PHONE,
      contactType: "customer service",
      availableLanguage: "Russian",
    },
    sameAs: [...SITE_SOCIAL],
  };
}
