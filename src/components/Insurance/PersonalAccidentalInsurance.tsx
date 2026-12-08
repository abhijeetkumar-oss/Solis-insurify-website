'use client';

import { useState } from 'react';
import Image, { StaticImageData } from 'next/image';
import Partner from '../Home/OurPartner';
import GetForm from '../Form';
import Link from 'next/link';
import { personalAccidentialPlan } from '@/data/personalAccidentialData';
import {
  FaShieldAlt,
  FaBriefcase,
  FaHandHoldingUsd,
  FaChevronUp,
  FaChevronDown,
  FaPhoneAlt,
  FaComments,
} from 'react-icons/fa';

//keybenefit icons
import Accident from '../../../public/images/Personal Accidental Insurance/Accident Coverage.png';
import Income from '../../../public/images/Personal Accidental Insurance/Income-Support.png';
import Affordable from '../../../public/images/Personal Accidental Insurance/Affordable-Premiums.png';
import { personalAccidentFaqs } from "../../data/insuranceFaqs";


const iconMap = {
  'fas fa-shield-alt': FaShieldAlt,
  'fas fa-briefcase': FaBriefcase,
  'fas fa-hand-holding-usd': FaHandHoldingUsd,
};
type IconKey = keyof typeof iconMap;

// --------------------
// Types
// --------------------
type Plan = {
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  tags: { text: string; bg: string; color: string }[];
  starting: string;
  coverage: string;
  premium: string;
};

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
  plans: Plan[];
  faq: { question: string; answer: string }[];
  resources: {
    title: string;
    description: string;
    image: string;
    link: string;
  }[];
  contact: { phone: string; hours: string };
};

type PlanCard = {
  id: string;
  icon: string | StaticImageData;
  title: string;
};

// --------------------
// Constants
// --------------------
const VISIBLE_COUNT = 6;

// --------------------
// Component
// --------------------
const PersonalInsuranceDetail = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const [showAll, setShowAll] = useState(false);

  // Page content data
  const service: Service = {
    title: 'Personal Accident Insurance',
    description:
      'Protect your personal with our comprehensive insurance plans tailored for all sizes and industries.',
    hero: {
      title: 'Every Life Deserves a Safety Net',
      subtitle: 'Affordable accident insurance for individuals, families and employees',
      button: { text: 'Get a Quote', color: 'bg-[#F26422]', textColor: 'text-white' },
    },
    keyBenefits: [
      { image: Accident, title: 'Accident Coverage ', desc: 'Financial protection for accidental death, injury or disability.' },
      { image: Income, title: 'Income Support', desc: 'Lump sum payouts to manage loss of income during recovery or disability.' },
      { image: Affordable, title: 'Affordable Premiums', desc: 'High coverage at low cost with optional add-ons for enhanced protection.' },
    ],
    plans: [
      {
        icon: 'fas fa-star',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        title: 'Starter Plan',
        tags: [
          { text: '1 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '5 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹999',
        coverage: '₹1,00,00,000',
        premium: '₹999',
      },
      {
        icon: 'fas fa-crown',
        iconBg: 'bg-blue-100',
        iconColor: 'text-[#2D3691]',
        title: 'Premium Plan',
        tags: [
          { text: '5 Cr', bg: 'bg-blue-100', color: 'text-blue-800' },
          { text: '10 Years', bg: 'bg-green-100', color: 'text-green-800' },
        ],
        starting: '₹2999',
        coverage: '₹5,00,00,000',
        premium: '₹2,999',
      },
    ],
    faq: personalAccidentFaqs,

    resources: [
      {
        image: 'https://static.pbcdn.in/cdn/images/bu/term/1-crore-term-insurance-shield-desktop.png',
        title: 'Business Insurance Basics',
        description: 'Learn the fundamentals of business insurance.',
        link: '#',
      },
      {
        image: 'https://static.pbcdn.in/cdn/images/bu/term/1-crore-term-insurance-shield-desktop.png',
        title: 'How to File a Claim',
        description: 'Step-by-step guide to filing your insurance claim.',
        link: '#',
      },
      {
        image: 'https://static.pbcdn.in/cdn/images/bu/term/1-crore-term-insurance-shield-desktop.png',
        title: 'Risk Management Tips',
        description: 'Reduce your business risks with these tips.',
        link: '#',
      },
    ],
    contact: {
      phone: '+91 9899476000',
      hours: 'Monday to Saturday, 10:00 AM – 6:30 PM',
    },
  };

  // Build service card data from imported data
  const servicesData: PlanCard[] = Object.entries(personalAccidentialPlan).map(([id, plan]) => ({
    id,
    icon: (plan as { icon: string | import("next/image").StaticImageData; title: string }).icon,
    title: (plan as { icon?: string | import("next/image").StaticImageData; title: string }).title,
  }));


  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  // Use the actual list we built (servicesData), not service.servicesData
  const visibleCount = showAll ? servicesData.length : VISIBLE_COUNT;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Breadcrumb + Hero */}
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
              {/* The page keyword is the H1; the slogan below stays the visual headline. */}
              <h1 className="text-[#2D3691] text-lg md:text-xl font-semibold mb-1 tracking-wide">
                Personal Accident Insurance
              </h1>
              <h2 className="text-[#2D3691] text-3xl md:text-4xl font-bold mb-4">
                {service.hero.title}
              </h2>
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

      {/* Products Grid with View More/Less */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4 lg:w-full">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Personal Insurance Products
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from our range of flexible plans tailored to meet your specific needs
          </p>

          <div className="px-12 sm:px-4 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-8">
              {servicesData.map((serviceItem, index) => (
                <Link
                  key={serviceItem.id}
                  href={`/personal-accidental/${serviceItem.id}`}
                  className={`block cursor-pointer h-45 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1${index < visibleCount ? "" : " hidden"}`}
                >
                  <div className="h-32 flex items-center justify-center">
                    <Image
                      src={serviceItem.icon}
                      alt={serviceItem.title}
                      width={96}
                      height={96}
                      className="w-24 h-24"
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm text-center font-medium text-gray-700">{serviceItem.title}</h3>
                  </div>
                </Link>
              ))}
            </div>

            {/* View More / View Less */}
            {servicesData.length > VISIBLE_COUNT && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-6 py-2 bg-[#F26422] hover:bg-[#e05315] text-white rounded-lg font-semibold transition-colors duration-200"
                >
                  {showAll ? 'View Less' : 'View More'}
                </button>
              </div>
            )}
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
      {/* <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Blogs</h2>
          <p className="text-gray-600 text-center mb-8">Explore our guides and articles to learn more</p>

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
                  <a href={res.link} className="text-blue-600 hover:text-[#2D3691] font-medium">
                    Read More
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/blog"
              className="inline-block px-6 py-3 bg-[#F26422] text-white rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300"
            >
              View all insurance articles
            </Link>
          </div>
        </div>
      </section> */}

      {/* Contact */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Get in Touch</h2>
          <p className="text-gray-600 text-center mb-8">
            Have questions or need assistance? Our team is here to help you.
          </p>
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
              <button className="text-[#2D3691] bg-[#F26422] hover:bg-[#e05315] text-white px-6 py-2 rounded-md cursor-pointer !rounded-button lg:whitespace-nowrap">
                Start Chat
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <Partner />
    </div>
  );
};

export default PersonalInsuranceDetail;
