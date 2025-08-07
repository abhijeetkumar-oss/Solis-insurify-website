'use client';

import { useState } from 'react';
import Image from 'next/image';
import Partner from '../Home/OurPartner';
import GetForm from '../Form';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { plansData } from '@/data/lifePlansData';
import {
  FaShieldAlt,
  FaBriefcase,
  FaHandHoldingUsd,
  FaChevronDown,
  FaChevronUp,
} from 'react-icons/fa';

// 1. Icon Mapping for react-icons
const iconMap = {
  'fa-shield-alt': FaShieldAlt,
  'fa-briefcase': FaBriefcase,
  'fa-hand-holding-usd': FaHandHoldingUsd,
} as const;

// 2. Service type for local data (for hero, faqs, benefits)
type Service = {
  title: string;
  description: string;
  hero: {
    title: string;
    subtitle: string;
    button: { text: string; color: string; textColor: string };
  };
  keyBenefits: {
    icon: keyof typeof iconMap;
    title: string;
    desc: string;
  }[];
  faq: { question: string; answer: string }[];
};

// 3. Static Service Section Data (edit as needed)
const service: Service = {
  title: 'Life Insurance',
  description:
    'Protect your group with our comprehensive insurance plans tailored for all sizes and industries.',
  hero: {
    title: 'Confidence for Life’s Uncertainties',
    subtitle:
      'Secure comprehensive coverage for your family with trusted life insurance plans.',
    button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
  },
  keyBenefits: [
    {
      icon: 'fa-shield-alt',
      title: 'Financial Security',
      desc: 'Ensures your family’s financial security in case of your absence.',
    },
    {
      icon: 'fa-briefcase',
      title: 'Wealth Creation',
      desc: 'Helps build long-term savings through investment-linked plans.',
    },
    {
      icon: 'fa-hand-holding-usd',
      title: 'Tax Benefits',
      desc: 'Offers tax benefits on premiums and payouts under Indian tax laws.',
    },
  ],
  faq: [
    {
      question: 'What is life insurance?',
      answer:
        "Life insurance is a financial contract between you and an insurance company, where the insurer promises to pay a lump sum (called the death benefit) to your nominee in case of your untimely demise. In return, you pay regular premiums. It serves as a safety net, ensuring your family remains financially stable and protected even when you're no longer around.",
    },
    {
      question: 'Why should I buy a life insurance policy?',
      answer:
        "Buying life insurance is a crucial step in securing your family’s financial future. It helps cover daily living expenses, repay debts, protect your children’s education and future, and even support retirement goals. Additionally, it offers tax benefits under Sections 80C and 10(10D), making it both a protective and tax-efficient financial tool.",
    },
    {
      question: 'What are the types of life insurance plans available?',
      answer:
        "The main types of life insurance plans include Term Insurance (pure protection), ULIPs (investment + protection), Participating Plans (with bonuses), Child Plans (for future goals), Retirement Plans (for post-retirement income), and Guaranteed Plans (fixed returns). Each plan serves different financial needs and life stages, offering flexibility and choice.",
    },
    {
      question: 'How does a life insurance policy work?',
      answer:
        "A life insurance policy works by offering coverage for a specified term or for life. You pay premiums regularly, and in case of your death during the policy period, the insurer pays a predetermined sum to your nominee. Some policies also provide maturity or investment benefits if you survive the term, depending on the plan type.",
    },
    {
      question: 'What are the benefits of a life insurance policy?',
      answer:
        "Life insurance provides financial security for your family, helps with wealth creation (in selected plans), allows access to loans, offers tax benefits, and gives you peace of mind. It ensures your loved ones can maintain their lifestyle, fulfill important life goals, and stay protected during uncertain times.",
    },
    {
      question: 'Why choose Solis Insurify to buy life insurance plans?',
      answer:
        'Solis Insurify makes buying life insurance simple, transparent, and hassle-free. We offer curated plans from trusted insurers, expert guidance, easy comparison tools, and end-to-end digital services—from application to claim support. With a focus on high claim settlement ratios and customer-first solutions, we ensure you get the right cover, the right way.',
    },
  ],
};

// 4. Build Service Card Data from plansData (imported from /data/lifePlansData)
const servicesData = Object.entries(plansData).map(([id, plan]) => ({
  id,
  icon: plan.icon, // Should be StaticImageData (imported image)
  title: plan.title,
}));

const LifeInsuranceLanding = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const router = useRouter();

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const handleCardClick = (id: string) => {
    router.push(`/insurance/life/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{service.title} | Solis Insurance</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href="https://yourdomain.com/lifeinsurance" />
      </Head>

      {/* Breadcrumb */}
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
              <button
                className={`${service.hero.button.color} ${service.hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                onClick={() => setShowInsuranceForm(true)}
              >
                {service.hero.button.text}
              </button>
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

      {/* Key Benefits Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-6">
            Key Benefits
          </h2>
          <div className="lg:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.keyBenefits.map((benefit, idx) => {
              const Icon = iconMap[benefit.icon];
              return (
                <div
                  key={idx}
                  className="text-center border bg-white rounded-xl p-8 transition-transform duration-300 shadow-lg"
                >
                  <div className="flex justify-center mb-4">
                    {Icon && <Icon className="text-4xl text-[#2D3691]" />}
                  </div>
                  <h3 className="text-gray-700 text-xl font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plans Section */}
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
              {servicesData.map((serviceItem, index) => (
                <div
                  key={index}
                  onClick={() => handleCardClick(serviceItem.id)}
                  className="cursor-pointer h-42 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="h-32 flex items-center justify-center">
                    <Image
                      src={serviceItem.icon}
                      alt={serviceItem.title}
                      width={96}
                      height={96}
                      className="object-contain"
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm text-center font-medium text-gray-800">
                      {serviceItem.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Find answers to common questions
          </p>
          <div className="max-w-5xl lg:w-2/3 mx-auto">
            {service.faq.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 py-4">
                <button
                  className="flex justify-between items-center w-full text-left focus:outline-none cursor-pointer"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="font-medium text-gray-800">{faq.question}</span>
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

      <Partner />
    </div>
  );
};

export default LifeInsuranceLanding;