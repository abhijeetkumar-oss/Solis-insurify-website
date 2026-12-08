// JSON-LD builders. Every node gets a stable @id so the same entity is never
// declared twice: the Organization and WebSite live in the root layout, and
// page-level nodes reference them by @id instead of repeating them.

import {
  ADDRESS,
  ALTERNATE_NAME,
  BRAND,
  DEFAULT_DESCRIPTION,
  EMAIL,
  GEO,
  IRDAI_LICENCE,
  LEGAL_NAME,
  LOGO_HEIGHT,
  LOGO_URL,
  LOGO_WIDTH,
  MAP_URL,
  OPENING_HOURS,
  PHONE,
  SAME_AS,
  SITE_URL,
  canonical,
} from "./site";

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

type Json = Record<string, unknown>;

/**
 * The single business entity. Typed as both Organization and InsuranceAgency so
 * the location details live on one node — no separate LocalBusiness duplicate.
 */
export function organizationSchema(): Json {
  return {
    "@type": ["Organization", "InsuranceAgency"],
    "@id": ORG_ID,
    name: BRAND,
    legalName: LEGAL_NAME,
    alternateName: [ALTERNATE_NAME, LEGAL_NAME],
    url: `${SITE_URL}/`,
    description: DEFAULT_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      "@id": `${SITE_URL}/#logo`,
      url: LOGO_URL,
      contentUrl: LOGO_URL,
      width: LOGO_WIDTH,
      height: LOGO_HEIGHT,
      caption: BRAND,
    },
    image: { "@id": `${SITE_URL}/#logo` },
    telephone: PHONE,
    email: EMAIL,
    address: { "@type": "PostalAddress", ...ADDRESS },
    geo: { "@type": "GeoCoordinates", ...GEO },
    hasMap: MAP_URL,
    areaServed: { "@type": "Country", name: "India" },
    identifier: {
      "@type": "PropertyValue",
      name: "IRDAI Insurance Marketing Firm Registration",
      value: IRDAI_LICENCE,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: OPENING_HOURS.days,
        opens: OPENING_HOURS.opens,
        closes: OPENING_HOURS.closes,
      },
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: PHONE,
        email: EMAIL,
        areaServed: "IN",
        availableLanguage: ["en", "hi"],
      },
    ],
    sameAs: SAME_AS,
  };
}

export function websiteSchema(): Json {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: BRAND,
    alternateName: ALTERNATE_NAME,
    url: `${SITE_URL}/`,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "en-IN",
    publisher: { "@id": ORG_ID },
  };
}

/** The sitewide entity graph, rendered once in the root layout. */
export function siteGraph(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationSchema(), websiteSchema()],
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** `Home` is prepended automatically; pass only the deeper levels. */
export function breadcrumbSchema(crumbs: Crumb[]): Json {
  const all: Crumb[] = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: canonical(c.path),
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
}: {
  name: string;
  description: string;
  path: string;
  serviceType: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonical(path)}#service`,
    name,
    description,
    serviceType,
    url: canonical(path),
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "India" },
  };
}

export function faqSchema(
  faqs: { question: string; answer: string }[],
  path: string
): Json | null {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonical(path)}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function webPageSchema({
  type,
  name,
  description,
  path,
}: {
  type: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}): Json {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${canonical(path)}#webpage`,
    url: canonical(path),
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
  };
}
