"use client";

import { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Partner from "../Home/OurPartner";
import GetForm from "../Form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { lifePlansData } from "@/data/lifePlansData";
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
    icon: IconKey;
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
      icon: "fa-shield-alt",
      title: "Financial Security",
      desc: "Ensures your family’s financial security in case of your absence.",
    },
    {
      icon: "fa-briefcase",
      title: "Wealth Creation",
      desc: "Helps build long-term savings through investment-linked plans.",
    },
    {
      icon: "fa-hand-holding-usd",
      title: "Tax Benefits",
      desc: "Offers tax benefits on premiums and payouts under Indian tax laws.",
    },
  ],
  faq: [
    {
      question: "What is life insurance?",
      answer:
        "Life insurance is a financial contract between you and an insurance company, where the insurer promises to pay a lump sum (called the death benefit) to your nominee in case of your untimely demise. In return, you pay regular premiums. It serves as a safety net, ensuring your family remains financially stable and protected even when you're no longer around.",
    },
    {
      question: "Why should I buy a life insurance policy?",
      answer:
        "Buying life insurance is a crucial step in securing your family’s financial future. It helps cover daily living expenses, repay debts, protect your children’s education and future, and even support retirement goals. Additionally, it offers tax benefits under Sections 80C and 10(10D), making it both a protective and tax-efficient financial tool.",
    },
    {
      question: "What are the types of life insurance plans available?",
      answer:
        "The main types of life insurance plans include Term Insurance (pure protection), ULIPs (investment + protection), Participating Plans (with bonuses), Child Plans (for future goals), Retirement Plans (for post-retirement income), and Guaranteed Plans (fixed returns). Each plan serves different financial needs and life stages, offering flexibility and choice.",
    },
    {
      question: "How does a life insurance policy work?",
      answer:
        "A life insurance policy works by offering coverage for a specified term or for life. You pay premiums regularly, and in case of your death during the policy period, the insurer pays a predetermined sum to your nominee. Some policies also provide maturity or investment benefits if you survive the term, depending on the plan type.",
    },
    {
      question: "What are the benefits of a life insurance policy?",
      answer:
        "Life insurance provides financial security for your family, helps with wealth creation (in selected plans), allows access to loans, offers tax benefits, and gives you peace of mind. It ensures your loved ones can maintain their lifestyle, fulfill important life goals, and stay protected during uncertain times.",
    },
    {
      question: "Why choose Solis Insurify to buy life insurance plans?",
      answer:
        "Solis Insurify makes buying life insurance simple, transparent, and hassle-free. We offer curated plans from trusted insurers, expert guidance, easy comparison tools, and end-to-end digital services—from application to claim support. With a focus on high claim settlement ratios and customer-first solutions, we ensure you get the right cover, the right way.",
    },
  ],
  resources: [
    {
      title: "Term Insurance Guide",
      description: "Understand coverage, riders, and how to choose sum assured.",
      image:
        "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
      link: "#",
    },
    {
      title: "ULIP vs Traditional Plans",
      description: "Compare features, returns, and who should pick what.",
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
    phone: "(800) 123-4567",
    hours: "Monday to Friday, 9am to 6pm"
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
    router.push(`/life/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb & Hero (remove next/head in App Router; use layout metadata instead) */}
      <section className="relative">
        <div className="bg-gradient-to-r from-teal-100 to-blue-500 py-16">
          <nav className="mx-auto px-4 py-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-0 text-sm text-gray-600 lg:w-2/3 lg:mx-auto">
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

          <div className="container mx-auto px-4 flex flex-col md:flex-row md:text-left">
            <div className="md:w-1/2 h-auto lg:w-2/3 lg:mx-auto text-white mb-8 md:mb-0 flex flex-col items-center md:items-start text-center md:text-left">
              <h1 className="text-[#2D3691] text-3xl md:text-4xl font-bold mb-4">
                {service.hero.title}
              </h1>
              <p className="text-black text-lg mb-6">{service.hero.subtitle}</p>

              {/* Uncomment if you want the modal trigger */}
              {/* <button
                className={`${service.hero.button.color} ${service.hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                onClick={() => setShowInsuranceForm(true)}
              >
                {service.hero.button.text}
              </button> */}

              {showInsuranceForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
                  <div className="bg-white rounded-lg p-3 sm:p-2 w-11/12 max-w-md md:max-w-2xl relative">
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
            {service.keyBenefits.map((benefit, idx) => {
              const IconComp: IconType = iconMap[benefit.icon];
              return (
                <div
                  key={idx}
                  className="text-center bg-white border-gray-100 rounded-xl p-8 transition-transform duration-300 shadow-lg"
                >
                  <div className="flex justify-center mb-4">
                    <IconComp size={40} className="text-[#2D3691]" />
                  </div>
                  <h3 className="text-gray-700 text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </div>
              );
            })}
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
            Choose from a range of life insurance plans tailored to meet your protection, savings, and investment goals.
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
          <p className="text-gray-600 text-center mb-8">Find answers to common questions</p>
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
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Blogs
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Explore our guides and articles to learn more
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:w-2/3 mx-auto">
            {service.resources.map((res, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    src={res.image}
                    alt={res.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2 text-gray-700">{res.title}</h3>
                  <p className="text-gray-600 mb-4">{res.description}</p>
                  <a
                    href={res.link}
                    className="text-blue-600 hover:text-[#2D3691] font-medium"
                  >
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="mt-10 text-center">
            <a
              href="/blogs" // replace with your actual blogs page route
              className="inline-block px-6 py-3 bg-[#F26422] text-white rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300"
            >
              View All
            </a>
          </div>
        </div>
      </section>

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
              <p className="text-[#2D3691] font-bold text-lg mb-4">{service.contact.phone}</p>
              <p className="text-sm text-gray-500">{service.contact.hours}</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaComments className="text-[#2D3691] text-xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Live Chat</h3>
              <p className="text-gray-600 mb-6">Chat with our customer support team</p>
              <button className="text-[#2D3691] bg-[#F26422] hover:bg-[#e05315] text-white px-6 py-2 rounded-md cursor-pointer !rounded-button whitespace-nowrap">Start Chat</button>
            </div>
          </div>
        </div>
      </section>

      <Partner />
    </div>
  );
};

export default LifeInsuranceLanding;