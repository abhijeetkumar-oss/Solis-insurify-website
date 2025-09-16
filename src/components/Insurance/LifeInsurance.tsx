"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Partner from "../Home/OurPartner";
import GetForm from "../Form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { lifePlansData } from "@/data/lifePlansData";
import Financial from '../../../public/images/Life Insurance/Financial-Security.png';
import Tax from '../../../public/images/Life Insurance/Tax-Benefits.png';
import Wealth from '../../../public/images/Life Insurance/Wealth-Creation.png';
import {
  FaShieldAlt,
  FaBriefcase,
  FaHandHoldingUsd,
  FaChevronDown,
  FaChevronUp,
  FaPhoneAlt,
  FaComments
} from "react-icons/fa";
import type { IconType } from "react-icons";

// 1) Icon Mapping for react-icons (typed)
const iconMap = {
  "fa-shield-alt": FaShieldAlt,
  "fa-briefcase": FaBriefcase,
  "fa-hand-holding-usd": FaHandHoldingUsd,
} as const;

type IconKey = keyof typeof iconMap;

// 2) Types
type Service = {
  title: string;
  description: string;
  hero: {
    title: string;
    subtitle: string;
    button: { text: string; color: string; textColor: string };
  };
  keyBenefits: {
    // icon: IconKey;
    image: StaticImageData;
    title: string;
    desc: string;
  }[];
  faq: { question: string; answer: string }[];
  resources: {
    title: string;
    description: string;
    image: string; // can be URL or local path used with <img>
    link: string;
  }[];
  contact: {
    phone: string;
    hours: string;
  };
};

type PlanCard = {
  id: string;
  icon: string | StaticImageData;
  title: string;
};

// 3) Static service data (added `resources` to avoid runtime error)
const service: Service = {
  title: "Life Insurance",
  description:
    "Protect your group with our comprehensive insurance plans tailored for all sizes and industries.",
  hero: {
    title: "Your Life. Their Future. Covered",
    subtitle:
      "Plan today for a secure tomorrow — with life insurance that protects your loved ones",
    button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
  },
  keyBenefits: [
    {
      image: Financial,
      title: "Financial Security",
      desc: "Ensures your family’s financial security in case of your absence.",
    },
    {
      image: Wealth,
      title: "Wealth Creation",
      desc: "Helps build long-term savings through investment-linked plans.",
    },
    {
      image: Tax,
      title: "Tax Benefits",
      desc: "Offers tax benefits on premiums and payouts under Indian tax laws.",
    },
  ],
  faq: [
    {
      question: "What is life insurance?",
      answer:
        "Life insurance is a financial safety net that provides a payout to your family if something happens to you. It helps cover expenses like living costs, debts or education, ensuring your loved ones are protected.",
    },
    {
      question: "Why should I buy a life insurance policy?",
      answer:
        "Life insurance provides financial security for your loved ones in case of your untimely death. It helps cover expenses like daily living costs, debts and future goals—ensuring your family stays protected when you're not around.",
    },
    {
      question: "What are the types of life insurance plans available?",
      answer:
        "The main types of life insurance plans include Term Insurance (pure protection), ULIPs (investment + protection), Participating Plans (with bonuses), Child Plans (for future goals), Retirement Plans (for post-retirement income) and Guaranteed Plans (fixed returns). Each plan serves different financial needs and life stages, offering flexibility and choice.",
    },
    {
      question: "How does a life insurance policy work?",
      answer:
        "You pay regular premiums and if you pass away during the policy term, your nominee receives a payout. Some plans also offer maturity or investment benefits if you outlive the policy.",
    },
    {
      question: "What are the benefits of a life insurance policy?",
      answer:
        "Life insurance offers financial security for your family, tax benefits, loan access and peace of mind. Some plans also help with wealth creation, ensuring your loved ones stay protected and can achieve future goals—even in uncertain times.",
    },
  ],
  resources: [
    {
      title: "Term Insurance Guide",
      description: "Understand coverage, riders and how to choose sum assured.",
      image:
        "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "ULIP vs Traditional Plans",
      description: "Compare features, returns and who should pick what.",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "Tax Benefits Explained",
      description: "Sections 80C and 10(10D) demystified for policyholders.",
      image:
        "https://images.unsplash.com/photo-1454165205744-3b78555e5572?q=80&w=1200&auto=format&fit=crop",
      link: "#",
    },
  ],
  contact: {
    phone: "+919899476000",
    hours: "Monday to Saturday, 10:00 AM – 6:30 PM"
  }
};

// 4) Build Service Card Data from lifePlansData
const servicesData: PlanCard[] = Object.entries(lifePlansData).map(([id, plan]) => ({
  id,
  icon: (plan as any).icon, // keep broad to support string | StaticImageData
  title: (plan as any).title as string,
}));

const LifeInsuranceLanding: React.FC = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const router = useRouter();

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleCardClick = (id: string) => {
    router.push(`/life-insurance/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb & Hero (remove next/head in App Router; use layout metadata instead) */}
      <section className="relative">
        <div className="bg-[#FFF4E7] py-16 lg:py-20">
          {/* Shared container for identical width/alignment */}
          <div className="w-full lg:w-2/3 mx-auto px-4">
            <nav className="py-8" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-0 text-sm text-gray-600">
                <li>
                  <Link href="/" className="hover:text-[#2D3691] text-[#2d369194] font-medium">
                    Home
                  </Link>
                </li>
                <li>
                  <span className="mx-2 text-gray-400">/</span>
                </li>
                <li className="text-[#2D3691] font-semibold">{service.title}</li>
              </ol>
            </nav>

            {/* Title + Subtitle now aligned exactly with breadcrumbs */}
            <div className="text-white">
              <h1 className="text-[#2D3691] text-3xl md:text-4xl font-bold mb-4">
                {service.hero.title}
              </h1>
              <p className="text-black text-lg mb-6">
                {service.hero.subtitle}
              </p>

              {showInsuranceForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  <div className="bg-white rounded-lg p-3 sm:p-2 w-2/3 max-w-md md:max-w-2xl relative">
                    <button
                      className="absolute top-2 right-2 text-gray-900 hover:text-gray-700 text-xl sm:text-2xl"
                      onClick={() => setShowInsuranceForm(false)}
                      aria-label="Close"
                    >
                      &times;
                    </button>
                    <div className="text-xs sm:text-sm">
                      <GetForm />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

      </section>

      {/* Key Benefits */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-6">
            Key Benefits
          </h2>
          <div className="lg:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.keyBenefits.map((benefit, idx) => (
              <div
                key={idx}
                className="text-center bg-white border-gray-100 rounded-xl p-8 transition-transform duration-300 shadow-lg"
              >
                <div className="flex justify-center mb-4">
                  <Image
                    src={benefit.image}
                    alt={benefit.title}
                    width={60}
                    height={60}
                    className="object-contain"
                  />
                </div>
                <h3 className="text-gray-700 text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Plans */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4 lg:w-full">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Life Insurance Products
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from a range of life insurance plans tailored to meet your protection, savings and investment goals.
          </p>
          <div className="px-12 sm:px-4 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-8">
              {servicesData.map((serviceItem) => (
                <div
                  key={serviceItem.id}
                  onClick={() => handleCardClick(serviceItem.id)}
                  className="cursor-pointer bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform"
                >
                  <div className="flex items-center justify-center h-[120px]">
                    <Image
                      src={serviceItem.icon}
                      alt={serviceItem.title}
                      width={96}
                      height={96}
                      className="object-contain"
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm text-center text-gray-700 break-words">
                      {serviceItem.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Frequently Asked Questions
          </h2>
          {/* <p className="text-gray-600 text-center mb-8">Find answers to common questions</p> */}
          <div className="max-w-5xl lg:w-2/3 mx-auto">
            {service.faq.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 py-4">
                <button
                  className="flex justify-between items-center w-full text-left focus:outline-none cursor-pointer"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="font-medium text-gray-700">{faq.question}</span>
                  {activeAccordion === index ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </button>
                {activeAccordion === index && (
                  <div className="mt-3 text-gray-600 text-left">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blogs */}

      {/* Contact Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Get in Touch</h2>
          <p className="text-gray-600 text-center mb-8">Have questions or need assistance? Our team is here to help you.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md text-center border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaPhoneAlt className="text-[#2D3691] text-xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our insurance experts</p>
             <a
  href={`tel:${service.contact.phone.replace(/[^\d+]/g, '')}`}
  className="inline-block text-[#2D3691] font-bold text-lg mb-4
             border-b border-transparent hover:border-current
             transition-colors"
  aria-label={`Call ${service.contact.phone}`}
>
  {service.contact.phone}
</a>

              <p className="text-sm text-gray-500">{service.contact.hours}</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaComments className="text-[#2D3691] text-xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Live Chat</h3>
              <p className="text-gray-600 mb-6">Chat with our customer support team</p>
              <button className="text-[#2D3691] bg-[#F26422] hover:bg-[#e05315] text-white px-6 py-2 rounded-md cursor-pointer !rounded-button lg:whitespace-nowrap">Start Chat</button>
            </div>
          </div>
        </div>
      </section>

      <Partner />
    </div>
  );
};

export default LifeInsuranceLanding;