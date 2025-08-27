'use client';
import React, { useState } from 'react';
import OurPartner from './Home/OurPartner';
import Image from 'next/image';
import Aditya from '../../public/images/PlanIcon/aditya.png'; // image used when icon === "Aditya"
import Manipal from '../../public/images/PlanIcon/manipalcigna.png';
import Niva from '../../public/images/PlanIcon/niva.png';
import Relience from '../../public/images/PlanIcon/relience.png';
import Care from '../../public/images/PlanIcon/care.png';
import Fire from '../../public/images/PlanIcon/fire.png';
import Hdfc from '../../public/images/PlanIcon/hdfclife.png';
import Icici from '../../public/images/PlanIcon/icic.png';
// import Icicipro from '../../public/images/PlanIcon/icicipro.png';
import Hdfcergo from '../../public/images/PlanIcon/hdfcergo.png';
import United from '../../public/images/PlanIcon/unitedindia.png';
import Pnb from '../../public/images/PlanIcon/pnbmetlife.png';
import NewIndia from '../../public/images/PlanIcon/newindia.png';
import Orintal from '../../public/images/PlanIcon/oriental.png';
import Iffcotokio from '../../public/images/PlanIcon/iffcotokio.png';
import Axix from '../../public/images/PlanIcon/axismaxlife.png';
import Indiafirst from '../../public/images/PlanIcon/indiafirst.png';
import Icicilom from '../../public/images/PlanIcon/icicilombard.png';
import {
  FaStar, FaShieldAlt, FaUserShield, FaClock, FaChevronDown, FaChevronUp, FaWallet,
  FaGlobeAmericas, FaCarCrash, FaCogs, FaBalanceScale, FaWhatsapp, FaFirstAid, FaHiking,
  FaFlag, FaHandHoldingUsd, FaBusinessTime, FaUserCheck, FaExpandArrowsAlt, FaUmbrellaBeach,
  FaGlobe, FaHandshake, FaFileInvoice, FaBan, FaChartLine, FaRocket, FaDatabase, FaBolt,
  FaBriefcaseMedical, FaWheelchair, FaAmbulance, FaSkullCrossbones, FaSlidersH, FaTags,
  FaHardHat, FaProjectDiagram, FaPeace, FaFileMedical, FaMountain, FaShip, FaTruckLoading,
  FaLayerGroup, FaWater, FaCoins, FaBox, FaTruckMoving, FaPlaneDeparture, FaTools,
  FaBriefcase, FaSeedling, FaSuitcaseRolling, FaFireExtinguisher, FaIndustry, FaPassport
} from "react-icons/fa";
import type { IconType } from "react-icons";
import Link from 'next/link';
import GetForm from './Form';

type Tag = { text: string; bg: string; color: string };
type Plan = {
  icon?: string;              // "Aditya" for image, or "fas fa-star" for FA icon
  iconBg?: string;
  iconColor?: string;
  title: string;
  subtitle?: string;
  tags?: Tag[];
  starting?: string;
  coverage?: string;
  details?: string[];
};
type KeyBenefit = {
  icon?: string;
  image?: any;
  title: string;
  desc: string;
};
type FAQ = { question: string; answer: string };
type Resource = { image: string; title: string; description: string; link: string; };
type HeroSection = { title: string; subtitle: string; button: { text: string; color: string; textColor: string } };

type PlansSectionProps = {
  title: string;
  icon?: any;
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
  "fas fa-wallet": FaWallet,
  "fas fa-car-crash": FaCarCrash,
  "fas fa-cogs": FaCogs,
  "fas fa-balance-scale": FaBalanceScale,
  "fas fa-flag": FaFlag,
  "fas fa-passport": FaPassport,
  "fas fa-hand-holding-usd": FaHandHoldingUsd,
  "fas fa-business-time": FaBusinessTime,
  "fas fa-user-check": FaUserCheck,
  "fas fa-umbrella-beach": FaUmbrellaBeach,
  "fas fa-globe": FaGlobe,
  "fas fa-mountain": FaMountain,
  "fas fa-handshake": FaHandshake,
  "fas fa-file-invoice": FaFileInvoice,
  "fas fa-ban": FaBan,
  "fas fa-chart-line": FaChartLine,
  "fas fa-rocket": FaRocket,
  "fas fa-database": FaDatabase,
  "fas fa-bolt": FaBolt,
  "fas fa-suitcase-rolling": FaSuitcaseRolling,
  "fas fa-briefcase-medical": FaBriefcaseMedical,
  "fas fa-wheelchair": FaWheelchair,
  "fas fa-plane-departure": FaPlaneDeparture,
  "fas fa-skull-crossbones": FaSkullCrossbones,
  "fas fa-tags": FaTags,
  "fas fa-briefcase": FaBriefcase,
  "fas fa-hard-hat": FaHardHat,
  "fas fa-project-diagram": FaProjectDiagram,
  "fas fa-file-medical": FaFileMedical,
  "fas fa-peace": FaPeace,
  "fas fa-ship": FaShip,
  "fas fa-truck-loading": FaTruckLoading,
  "fas fa-water": FaWater,
  "fas fa-ambulance": FaAmbulance,
  "fas fa-coins": FaCoins,
  "fas fa-box": FaBox,
  "fas fa-truck-moving": FaTruckMoving,
  "fas fa-tools": FaTools,
  "fas fa-seedling": FaSeedling,
  "fas fa-fire-extinguisher": FaFireExtinguisher,
  "fas fa-industry": FaIndustry,
  "fas fa-layer-group": FaLayerGroup,
  "fas fa-sliders-h": FaSlidersH,
  "fas fa-expand-arrows-alt": FaExpandArrowsAlt,
  "fas fa-first-aid": FaFirstAid,
  "fas fa-users": FaWhatsapp,
  "fas fa-hiking": FaHiking,
  "fas fa-globe-americas": FaGlobeAmericas,
};

// map string token -> imported image
const imageIconMap: Record<string, any> = {
  Aditya, Manipal, Niva, Relience, Care, Indiafirst, Hdfc, Icici, NewIndia, Orintal, Axix, Icicilom, Pnb, Hdfcergo, Iffcotokio, United, Fire // use icon: 'Aditya' in data to show this PNG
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
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const toggleAccordion = (idx: number) => setActiveAccordion(activeAccordion === idx ? null : idx);

  return (
    <>
      {/* Breadcrumb + Hero */}
      <section className="relative -mt-2">
        <div className="bg-[#F3F4FF] py-5">
          <div className="mx-auto w-full lg:w-2/3 px-4">
            <nav className="py-8" aria-label="Breadcrumb">
              <ol className="flex items-center space-x-0 text-sm text-gray-600">
                {breadcrumbs.map((bc, idx) => (
                  <React.Fragment key={idx}>
                    <li>
                      {bc.href ? (
                        <Link href={bc.href} className="hover:text-[#2D3691] text-[#2d369194] font-medium">
                          {bc.label}
                        </Link>
                      ) : (
                        <span className="text-[#2D3691] font-semibold">{bc.label}</span>
                      )}
                    </li>
                    {idx < breadcrumbs.length - 1 && <li><span className="mx-2 text-gray-400">/</span></li>}
                  </React.Fragment>
                ))}
              </ol>
            </nav>

            <div className="text-white mb-8 flex flex-col items-start">
              <div className="flex items-center gap-3 mb-4">
                <h1 className="text-[#2D3691] text-3xl md:text-4xl font-bold">{hero.title}</h1>
              </div>
              <p className="text-black text-lg mb-6">{hero.subtitle}</p>
              <button
                className={`${hero.button.color} ${hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer`}
                onClick={() => setShowInsuranceForm(true)}
              >
                {hero.button.text}
              </button>
            </div>
          </div>

           {showInsuranceForm && (
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setShowInsuranceForm(false)} // click outside to close
          >
            <div
              className="bg-white rounded-lg p-3 sm:p-4 w-full max-w-sm md:max-w-2xl relative"
              onClick={(e) => e.stopPropagation()} // stop inside clicks
            >
              {/* Close button */}
              <button
                type="button"
                className="absolute top-3 right-3 z-[999] 
             text-gray-500 hover:text-white 
             hover:bg-gray-500 rounded-full 
             w-8 h-8 flex items-center justify-center 
             transition-colors duration-200 focus:outline-none"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowInsuranceForm(false);
                }}
                aria-label="Close"
              >
                &times;
              </button>


              {/* Form content */}
              <div className="text-xs sm:text-sm">
                <GetForm />
              </div>
            </div>
          </div>

        )}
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
                  {benefit.image ? (
                    <Image
                      src={benefit.image}
                      alt={benefit.title}
                      width={60}
                      height={60}
                      className="object-contain"
                    />
                  ) : benefit.icon && iconMap[benefit.icon] ? (
                    React.createElement(iconMap[benefit.icon], { className: "text-4xl text-[#2D3691]" })
                  ) : null}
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-8">Plans</h2>
          {/* {subheading && <p className="text-gray-600 text-center mb-8">{subheading}</p>} */}

          <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-6 text-left">
            {plans.map((item, idx) => {
              const IconCmp = item.icon ? iconMap[item.icon] : undefined;
              const ImgSrc = item.icon ? imageIconMap[item.icon] : undefined;

              return (
                <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                  {/* Header */}
                  <div className="p-6 border-gray-500">
                    <div className="flex flex-col md:flex-row items-start">
                      {/* Icon / Image */}
                      <div className={`w-16 h-16 ${item.iconBg ?? ''} rounded-full flex items-center justify-center mr-4`}>
                        {ImgSrc ? (
                          <Image
                            src={ImgSrc}
                            alt={`${item.title} logo`}
                            width={40}
                            height={40}
                            className="h-16 w-auto object-contain"
                            priority={false}
                          />
                        ) : IconCmp ? (
                          React.createElement(IconCmp, { className: `${item.iconColor ?? ''} text-2xl` })
                        ) : (
                          <FaStar className={`${item.iconColor ?? ''} text-2xl`} />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex flex-col">
                        <h3 className="text-lg font-semibold text-gray-700 mb-1">{item.title}</h3>
                        <p className="text-sm text-gray-600 mb-1">{item.subtitle}</p>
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
                          {item.details.map((point, i) => <li key={i}>{point}</li>)}
                        </ul>
                      </div>
                    )}
                    <div className="mt-auto flex justify-center md:justify-end">
                      <button
                        className={`${hero.button.color} ${hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer`}
                        onClick={() => setShowInsuranceForm(true)}
                      >
                        {hero.button.text}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Frequently Asked Questions</h2>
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
                  {activeAccordion === index ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
                </button>
                {activeAccordion === index && (
                  <div id={`faq-panel-${index}`} className="text-left mt-3 text-gray-600">
                    {faqItem.answer.split('\n').map((line, idx) => (
                      <p key={idx} className="mb-2">{line.trim()}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <OurPartner />
    </>
  );
};

export default PlansSection;
