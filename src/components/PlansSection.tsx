'use client';
import React, { useState } from 'react';
import OurPartner from './Home/OurPartner';
import {
  FaStar, FaShieldAlt, FaUserShield,
  FaClock, FaChevronDown, FaChevronUp, FaWallet, FaGlobeAmericas,
  FaCarCrash, FaCogs, FaBalanceScale, FaWhatsapp, FaFirstAid, FaHiking,
  FaFlag, FaHandHoldingUsd, FaBusinessTime, FaUserCheck, FaExpandArrowsAlt,
  FaUmbrellaBeach, FaGlobe , FaHandshake, FaFileInvoice, FaBan, FaChartLine, FaRocket, 
  FaDatabase, FaBolt, FaBriefcaseMedical, FaWheelchair,  FaAmbulance,FaSkullCrossbones,FaSlidersH, 
  FaTags, FaHardHat, FaProjectDiagram, FaPeace, FaFileMedical,FaMountain, FaShip, FaTruckLoading, FaLayerGroup,
  FaWater, FaCoins, FaBox, FaTruckMoving,FaPlaneDeparture, FaTools, FaBriefcase, FaSeedling, FaSuitcaseRolling, FaFireExtinguisher, FaIndustry,
  FaPassport} from "react-icons/fa";
import type { IconType } from "react-icons";
import Link from 'next/link';
import GetForm from './Form';

type Tag = { text: string; bg: string; color: string };
type Plan = {
  icon?: string;
  iconBg?: string;
  iconColor?: string;
  title: string;
  subtitle?: string;
  tags?: Tag[];
  starting?: string;
  coverage?: string;
  details?: string[];
};
type KeyBenefit = { icon: string; title: string; desc: string };
type FAQ = { question: string; answer: string };
type Resource = {
  image: string;
  title: string;
  description: string;
  link: string;
};

type HeroSection = {
  title: string;
  subtitle: string;
  button: { text: string; color: string; textColor: string };
};

type PlansSectionProps = {
  title: string;
  icon?: any; // pass StaticImageData or string as needed
  breadcrumbs: { label: string; href?: string }[];
  hero: HeroSection;
  FormComponent?: React.ComponentType<any>;
  subheading?: string;
  plans: Plan[];
  keyBenefits: KeyBenefit[];
  faq: FAQ[];
  resources: Resource[];
};

const iconMap: Record<string, IconType> = {
  "fas fa-star": FaStar,
  "fas fa-shield-alt": FaShieldAlt,
  "fas fa-user-shield": FaUserShield,
  "fas fa-clock": FaClock,
  'fas fa-wallet': FaWallet,
  "fas fa-car-crash": FaCarCrash,
  'fas fa-cogs': FaCogs,
  'fas fa-balance-scale': FaBalanceScale,
  'fas fa-flag': FaFlag,
  'fas fa-passport': FaPassport,
  'fas fa-hand-holding-usd': FaHandHoldingUsd,
  'fas fa-business-time': FaBusinessTime,
  'fas fa-user-check': FaUserCheck,
  'fas fa-umbrella-beach': FaUmbrellaBeach,
  'fas fa-globe': FaGlobe,
  'fas fa-mountain': FaMountain,
  'fas fa-handshake': FaHandshake,
  'fas fa-file-invoice': FaFileInvoice,
  'fas fa-ban': FaBan,
  'fas fa-chart-line': FaChartLine,
  'fas fa-rocket': FaRocket,
  'fas fa-database': FaDatabase,
  'fas fa-bolt': FaBolt,
  'fas fa-suitcase-rolling': FaSuitcaseRolling,
  'fas fa-briefcase-medical': FaBriefcaseMedical,
  'fas fa-wheelchair': FaWheelchair,
  'fas fa-plane-departure': FaPlaneDeparture,
  'fas fa-skull-crossbones': FaSkullCrossbones,
  'fas fa-tags': FaTags,
  'fas fa-briefcase': FaBriefcase,
  'fas fa-hard-hat': FaHardHat,
  'fas fa-project-diagram': FaProjectDiagram,
  'fas fa-file-medical': FaFileMedical,
  'fas fa-peace': FaPeace,
  'fas fa-ship': FaShip,
  'fas fa-truck-loading': FaTruckLoading,
  'fas fa-water': FaWater,
  'fas fa-ambulance': FaAmbulance,
  'fas fa-coins': FaCoins,
  'fas fa-box': FaBox,
  'fas fa-truck-moving': FaTruckMoving,
  'fas fa-tools': FaTools,
  'fas fa-seedling': FaSeedling,
  'fas fa-fire-extinguisher': FaFireExtinguisher,
  'fas fa-industry': FaIndustry,
  "fas fa-layer-group": FaLayerGroup,
  // "fas fa-hand-holding-usd": FaHandHoldingUsd,
  "fas fa-sliders-h": FaSlidersH,
  "fas fa-expand-arrows-alt": FaExpandArrowsAlt,
  "fas fa-first-aid": FaFirstAid,
  "fas fa-users": FaWhatsapp,
  "fas fa-hiking": FaHiking,
  // "fas fa-briefcase-medical": FaFirstAid,
  "fas fa-globe-americas": FaGlobeAmericas,
  // add more as needed
};


const PlansSection: React.FC<PlansSectionProps> = ({
  title,
  icon,
  breadcrumbs,
  hero,
  FormComponent,
  subheading,
  plans,
  keyBenefits,
  faq,
  resources,
}) => {
  // For FAQ accordion
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const toggleAccordion = (idx: number) => {
    setActiveAccordion(activeAccordion === idx ? null : idx);
  };

  return (
    <>
      {/* Breadcrumb + Hero */}
      <section className="relative -mt-2">
        <div className="bg-gradient-to-r from-teal-100 to-blue-500 py-5 ">
          <nav className="mx-auto px-4 py-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-0 text-sm text-gray-600 lg:w-2/3 lg:mx-auto">
              {breadcrumbs.map((bc, idx) => (
                <React.Fragment key={idx}>
                  <li>
                    {bc.href ? (
                      <Link href={bc.href} className="hover:text-[#2D3691] text-[#2d369194] font-medium">{bc.label}</Link>
                    ) : (
                      <span className="text-[#2D3691] font-semibold">{bc.label}</span>
                    )}
                  </li>
                  {idx < breadcrumbs.length - 1 && (
                    <li><span className="mx-2 text-gray-400">/</span></li>
                  )}
                </React.Fragment>
              ))}
            </ol>
          </nav>

          <div className="container mx-auto px-4 flex flex-col md:flex-row">
            <div className="md:w-1/2 lg:w-2/3 lg:mx-auto text-white mb-8 flex flex-col items-center md:items-start">
              {/* Icon and Title */}
              <div className="flex items-center gap-3 mb-4">

                <h1 className="text-[#2D3691] text-3xl md:text-4xl font-bold">{hero.title}</h1>
              </div>
              <p className="text-black text-lg mb-6">{hero.subtitle}</p>
              <button
                className={`${hero.button.color} ${hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                onClick={() => setShowInsuranceForm(true)}
              >
                {hero.button.text}
              </button>
              {showInsuranceForm && GetForm && (
                <div
                  className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
                  onClick={() => setShowInsuranceForm(false)} // close on outside click
                >
                  <div
                    className="bg-white rounded-lg p-10 p-3 max-w-md md:max-w-2xl relative"
                    onClick={(e) => e.stopPropagation()} // prevent close when clicking inside
                  >
                    <button
                      className="absolute top-2 right-4 text-gray-900 hover:text-gray-700 text-3xl"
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-6">Key Benefits</h2>
          <div className="lg:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {keyBenefits.map((benefit, idx) => (
              <div key={idx} className="text-center border-gray-100 bg-white rounded-xl p-8 shadow-lg">
                <div className="flex justify-center mb-4">
                  {benefit.icon && iconMap[benefit.icon] && (
                    React.createElement(iconMap[benefit.icon], { className: "text-4xl text-[#2D3691]" })
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-gray-700">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Plans</h2>
          {subheading && (
            <p className="text-gray-600 text-center mb-8">{subheading}</p>
          )}
          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 text-left">
            {plans.map((item, idx) => (
              <div
                key={idx}
                className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
              >
                {/* Header */}
                <div className="p-6 border-b">
                  <div className="flex flex-col md:flex-row items-start">
                    {/* Icon */}
                    <div className={`w-16 h-16 ${item.iconBg ?? ''} rounded-full flex items-center justify-center mr-4`}>
                      {item.icon && iconMap[item.icon] && (
                        React.createElement(iconMap[item.icon], { className: `${item.iconColor ?? ''} text-2xl` })
                      )}
                    </div>

                    {/* Content */}
                    <div className="flex flex-col">
                      {/* Title */}
                      <div className="mb-1">
                        <h3 className="text-lg font-semibold text-gray-700">{item.title}</h3>
                      </div>

                      {/* Subtitle */}
                      <div className="pb-1">
                        <p className="text-sm text-gray-600">{item.subtitle}</p>
                      </div>

                      {/* Tags */}
                      <div className="flex space-x-2 mt-1 flex-wrap">
                        {/* Uncomment if tags needed */}
                        {/* {item.tags?.map((tag, i) => (
          <span key={i} className={`${tag.bg} ${tag.color} text-xs px-2 py-1 rounded`}>
            {tag.text}
          </span>
        ))} */}
                      </div>

                      {/* Starting At */}
                      {item.starting && (
                        <div className="text-sm text-gray-500">
                          Starting at <span className="text-orange-500 font-bold">{item.starting}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 bg-gray-50 flex flex-col flex-grow justify-between">
                  {item.coverage && (
                    <div className="mb-4">
                      <p className="text-gray-700">
                        <span className="font-medium">Coverage Amount:</span> {item.coverage}
                      </p>
                    </div>
                  )}
                  {item.details && (
                    <div className="mb-6">
                      <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                        {item.details.map((point, i) => (
                          <li key={i}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-auto flex justify-center md:justify-end">
                    <button
                      className={`${hero.button.color} ${hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                      onClick={() => setShowInsuranceForm(true)}
                    >
                      {hero.button.text}
                    </button>
                    {showInsuranceForm && GetForm && (
                      <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
                        onClick={() => setShowInsuranceForm(false)} // close on outside click
                      >
                        <div
                          className="bg-white rounded-lg p-10 p-3 max-w-md md:max-w-2xl relative"
                          onClick={(e) => e.stopPropagation()} // prevent close when clicking inside
                        >
                          <button
                            className="absolute top-2 right-4 text-gray-900 hover:text-gray-700 text-3xl"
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
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Frequently Asked Questions</h2>
          {/* <p className="text-gray-600 text-center mb-8">Find answers to common questions</p> */}
          <div className="max-w-5xl lg:w-2/3 mx-auto">
            {faq.map((faqItem, index) => (
              <div key={index} className="border-b border-gray-200 py-4">
                <button
                  className="flex justify-between items-center w-full text-left"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={activeAccordion === index}
                  aria-controls={`faq-panel-${index}`}
                  type="button"
                >
                  <span className="font-medium text-gray-700">{faqItem.question}</span>
                  {activeAccordion === index ? (
                    <FaChevronUp className="text-gray-500" />
                  ) : (
                    <FaChevronDown className="text-gray-500" />
                  )}
                </button>
                {activeAccordion === index && (
                  <div id={`faq-panel-${index}`} className="text-left mt-3 text-gray-600">
                    <p>{faqItem.answer.split('\n').map((line, idx) => (
                      <p key={idx} className="mb-2">{line.trim()}</p>
                    ))}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Blogs</h2>
          <p className="text-gray-600 text-center mb-8">Explore our guides and articles to learn more</p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:w-2/3 mx-auto">
            {resources.map((res, idx) => (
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
                    target="_blank"
                    rel="noopener noreferrer"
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

      {/* Partners */}
      <OurPartner />
    </>
  );
};

export default PlansSection;