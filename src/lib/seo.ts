import type { Metadata } from "next";
import {
  BRAND,
  DEFAULT_DESCRIPTION,
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_URL,
  canonical,
} from "./site";

export interface PageSeo {
  /** Goes through the `%s | Solis Insurify` template unless `absoluteTitle` is set. */
  title: string;
  description: string;
  /** Route path, e.g. "/motor-insurance". */
  path: string;
  /** Use the title verbatim (homepage — it already contains the brand). */
  absoluteTitle?: boolean;
  image?: string;
  noindex?: boolean;
}

/**
 * Builds a complete Metadata object: canonical + Open Graph + Twitter.
 * The root layout supplies metadataBase, the title template and the defaults,
 * so pages only need to state what is unique about them.
 */
export function buildMetadata({
  title,
  description,
  path,
  absoluteTitle,
  image = OG_IMAGE,
  noindex,
}: PageSeo): Metadata {
  const url = canonical(path);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: BRAND,
      locale: "en_IN",
      url,
      title: absoluteTitle ? title : `${title} | ${BRAND}`,
      description,
      images: [
        {
          url: image,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: `${BRAND} — insurance advisory in Gurugram`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${BRAND}`,
      description,
      images: [image],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/**
 * Description for a plan/detail page, built from the copy already on the page so
 * each of the ~100 detail pages gets a distinct, truthful meta description.
 */
export function planDescription(
  planTitle: string,
  heroSubtitle?: string,
  subheading?: string
): string {
  const lead = (heroSubtitle || subheading || "").replace(/\s+/g, " ").trim();
  const tail = `${planTitle} from ${BRAND} — compare cover, inclusions and premiums with an IRDAI-registered insurance marketing firm in Gurugram.`;
  const full = lead ? `${lead.replace(/[.\s]+$/, "")}. ${tail}` : tail;
  return full.length > 300 ? `${full.slice(0, 297)}...` : full;
}

/**
 * Titles and descriptions for the static routes. Kept in one place so they are
 * easy to audit for uniqueness — every title and description below is distinct.
 */
export const PAGE_SEO = {
  home: {
    title: `${BRAND} | Health, Life, Motor & Travel Insurance Advisory`,
    description: DEFAULT_DESCRIPTION,
    path: "/",
    absoluteTitle: true,
  },
  motorInsurance: {
    title: "Motor Insurance | Car & Two Wheeler Insurance",
    description:
      "Motor insurance from Solis Insurify — car, two wheeler and commercial vehicle cover. Compare third-party and own-damage policies with expert help in Gurugram.",
    path: "/motor-insurance",
  },
  healthInsurance: {
    title: "Health Insurance | Compare Health Insurance Plans",
    description:
      "Health insurance for individuals, families and senior citizens. Compare cashless hospitalisation, pre-existing disease cover and top-up plans with Solis Insurify.",
    path: "/health-insurance",
  },
  lifeInsurance: {
    title: "Life Insurance | Term, ULIP & Savings Plans",
    description:
      "Life insurance plans from Solis Insurify — term, ULIP, participating, child, retirement and guaranteed savings. Compare cover, riders and claim settlement records.",
    path: "/life-insurance",
  },
  travelInsurance: {
    title: "Travel Insurance | Domestic & International Plans",
    description:
      "Single-trip and multi-trip travel insurance covering medical emergencies, baggage loss and trip cancellation, for domestic, Schengen and student travel.",
    path: "/travel-insurance",
  },
  groupInsurance: {
    title: "Group Insurance | Employee Health & Term Cover",
    description:
      "Group insurance for employers — group health, group term life, group personal accident and top-up health plans, arranged and serviced by Solis Insurify.",
    path: "/group-insurance",
  },
  personalAccidental: {
    title: "Personal Accident Insurance | Accidental Cover",
    description:
      "Personal accident insurance covering accidental death, permanent and temporary disability, for individuals, families, students and employees.",
    path: "/personal-accidental",
  },
  aboutUs: {
    title: "About Us | Solis Insurify IMF Pvt. Ltd.",
    description: `${BRAND} IMF Pvt. Ltd. is an IRDAI-registered insurance marketing firm (IMF09490920250842) based in Sector 44, Gurugram, offering advisory across health, life, motor and general insurance.`,
    path: "/about-us",
  },
  contactUs: {
    title: "Contact Us | Sector 44, Gurugram",
    description:
      "Contact Solis Insurify at Ground Floor, Plot No 127, Sector 44, Gurugram, Haryana 122003. Call +91 9899476000, Monday to Saturday, 10:00 AM to 6:30 PM.",
    path: "/contact-us",
  },
  productsServices: {
    title: "Products & Services | Insurance We Arrange",
    description:
      "Every insurance product Solis Insurify arranges — health, life, motor, travel, group and personal accident cover, plus commercial and non-motor general insurance.",
    path: "/products&services",
  },
  advisoryServices: {
    title: "Advisory Services | Insurance Advice & Claim Support",
    description:
      "Independent insurance advisory from Solis Insurify — needs assessment, plan comparison, policy servicing and claim assistance for individuals and businesses.",
    path: "/advisory-services",
  },
  insuranceAwareness: {
    title: "Insurance Awareness | Learn How Insurance Works",
    description:
      "Insurance literacy resources from Solis Insurify — guides, calculators and explainers that help you understand cover, premiums, exclusions and claims.",
    path: "/insurance-awareness",
  },
  keyPeople: {
    title: "Key People | Leadership Team",
    description: `Meet the leadership team behind ${BRAND} IMF Pvt. Ltd., the IRDAI-registered insurance marketing firm based in Gurugram.`,
    path: "/key-people",
  },
  blog: {
    title: "Insurance Blog | Guides & Updates",
    description:
      "Insurance guides, product explainers and regulatory updates from the Solis Insurify team.",
    path: "/blog",
  },
  privacyPolicy: {
    title: "Privacy Policy",
    description: `How ${BRAND} IMF Pvt. Ltd. collects, uses, stores and protects the personal information you share with us.`,
    path: "/privacy-policy",
  },
  termsAndConditions: {
    title: "Terms and Conditions",
    description: `The terms governing your use of the ${BRAND} website and the insurance advisory services we provide.`,
    path: "/terms-and-conditions",
  },
  cookiePolicy: {
    title: "Cookie Policy",
    description: `How ${BRAND} uses cookies and similar technologies on this website, and how you can control them.`,
    path: "/cookie-policy",
  },
  grievancePolicy: {
    title: "Grievance Redressal Policy",
    description: `How to raise a complaint with ${BRAND} IMF Pvt. Ltd., our escalation matrix, turnaround times and the IRDAI Bima Bharosa route.`,
    path: "/grievance-policy",
  },
} satisfies Record<string, PageSeo>;

export { SITE_URL };
