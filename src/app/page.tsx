// app/page.tsx
import type { Metadata } from "next";
import Script from "next/script";

import Layout from "@/components/layouts/Layout";
import BannerCarousel, { BannerSlide } from "@/components/Home/HomeBanner";
import InsuranceForm from "@/components/Home/Insuranceform";
import InsuranceSolutions from "@/components/Home/InsuranceSolutions";
import WhyChooseUs from "@/components/Home/WhyChooseUs";
import TrustBadges from "@/components/Home/TrustBadges";
import Testimonials from "@/components/Home/Testimonials";
import OurPartner from "@/components/Home/OurPartner";
import CTASection from "@/components/Home/PospCta";
import CallToAction from "@/components/Home/CallToAction";
import ScrollToTop from "@/components/ScrollToTop";
import GetForm from "@/components/Form";

import Banner from "../../public/images/bannerone.jpg";
import Bannertwo from "../../public/images/bannertwo.jpg";
import Bannerthree from "../../public/images/bannerthree.jpg";
import Bannerfour from "../../public/images/bannerfour.jpg";
import Bannerfive from "../../public/images/bannerfive.jpg";
import BannerMobileImg1 from "../../public/images/Insurify_Banners.webp";
import BannerMobileImg2 from "../../public/images/Insurify_Banners2.webp";
import BannerMobileImg3 from "../../public/images/Insurify_Banners3.webp";
import BannerMobileImg4 from "../../public/images/Insurify_Banners4.webp";
import BannerMobileImg5 from "../../public/images/Insurify_Banners5.webp";

// ✅ Page-level SEO (title, description, canonical, robots, OG)
export const metadata: Metadata = {
  title: "Solis Insurify – Insurance for Life, Health, Motor, Travel & Business",
  description:
    "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
  alternates: { canonical: "https://www.solisinsurify.com/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/",
    title:
      "Solis Insurify – Insurance for Life, Health, Motor, Travel & Business",
    description:
      "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
    images: [
      {
        url: "https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
        width: 1200,
        height: 630,
        alt: "Solis Insurify",
      },
    ],
  },
};

// Slider data
const slidesData: BannerSlide[] = [
  {
    image: Bannertwo.src,
    mobileImage: BannerMobileImg2.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">LIFE COVERAGE,</span>
          <br />
          <span className="text-[#2D3691]">LIFELONG CONFIDENCE</span>
        </span>
      </>
    ),
    subheading: (
      <span className="text-black">
        A plan that grows with your needs and safeguards your future
      </span>
    ),
    paraheading: (
      <>
        <span className="text-black tracking-wide">Just </span>
        <span className="text-[#2D3691]">
          ₹475 per month{" "}
          <span className="text-xs text-gray-500 ml-1">(T&amp;C apply)</span>
        </span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Banner.src,
    mobileImage: BannerMobileImg1.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">SECURE YOUR VEHICLE</span>
          <br />
          <span className="text-[#2D3691]">WITH CONFIDENCE</span>
        </span>
      </>
    ),
    subheading: (
      <span className="text-black">
        Protect your vehicle from unexpected loss
      </span>
    ),
    paraheading: (
      <>
        <span className="text-black tracking-wide">Starting at </span>
        <span className="text-[#2D3691]">
          ₹15,000 per year{" "}
          <span className="text-xs text-gray-500 ml-1">(T&amp;C apply)</span>
        </span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannerthree.src,
    mobileImage: BannerMobileImg4.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">EVERYDAY PROTECTION,</span>
          <br />
          <span className="text-[#2D3691] ">EXTRAORDINARY CARE</span>
        </span>
      </>
    ),
    subheading: (
      <span className="text-black">
        Shield yourself against life’s sudden shocks and setbacks
      </span>
    ),
    paraheading: (
      <>
        <span className="text-black tracking-wide">Plans from </span>
        <span className="text-[#2D3691]">
          ₹999 per year{" "}
          <span className="text-xs text-gray-500 ml-1">(T&amp;C apply)</span>
        </span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannerfour.src,
    mobileImage: BannerMobileImg3.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">SMART TRAVEL BEGINS</span>
          <br />
          <span className="text-[#2D3691]">WITH SMARTER INSURANCE</span>
        </span>
      </>
    ),
    subheading: (
      <span className="text-black">
        Wherever you travel, your safety, comfort and coverage goes with you
      </span>
    ),
    paraheading: (
      <>
        <span className="text-black  tracking-wide">Plans from </span>
        <span className="text-[#2D3691]">
          ₹2499/International Trip*
          <span className="text-xs text-gray-500 ml-1">(T&amp;C apply)</span>
        </span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
  {
    image: Bannerfive.src,
    mobileImage: BannerMobileImg5.src,
    heading: (
      <>
        <span>
          <span className="text-[#e05315]">RELIABLE COVER FOR</span>
          <br />
          <span className="text-[#2D3691]">LIFE'S UNCERTAINTIES</span>
        </span>
      </>
    ),
    subheading: (
      <span className="text-black">
        Medical emergencies are manageable, financially and emotionally
      </span>
    ),
    paraheading: (
      <>
        <span className="text-black  tracking-wide">Premium from </span>
        <span className="text-[#2D3691]">
          ₹399/month*
          <span className="text-xs text-gray-500 ml-1">(T&amp;C apply)</span>
        </span>
      </>
    ),
    button1: "Get a Quote",
    button2: "Contact Us",
  },
];

export default function Home() {
  // ✅ Organization JSON-LD
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Solis Insurify",
    alternateName: "SolisInsurify",
    url: "https://www.solisinsurify.com/",
    logo:
      "https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
    description:
      "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-9899476000",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot No 127, Sector 44 Rd, Sector 44",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: "122003",
      addressCountry: "IN",
    },
    sameAs: [
      "https://www.facebook.com/solisinsurify",
      "https://www.instagram.com/solisinsurify",
      "https://www.linkedin.com/company/solis-insurify",
      "https://www.youtube.com/@SolisInsurify",
    ],
  };

  return (
    <>
    {/* ✅ Schema injection into <head> */}
     <Script
        id="org-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
    <Layout>
      <BannerCarousel slidesData={slidesData} GetFormComponent={GetForm} />
      <TrustBadges />
      <InsuranceForm />
      <InsuranceSolutions />
      <WhyChooseUs />
      <Testimonials />
      <OurPartner />
      <CTASection />
      <CallToAction />
    </Layout>
    </>
  );
}