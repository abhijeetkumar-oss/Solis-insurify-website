'use client';

import { useState } from 'react';
import Partner from '../Home/OurPartner';
import GetForm from '../Form';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image, { StaticImageData } from 'next/image';
import { travelPlansData } from '@/data/travelPlanData';
import {
  FaShieldAlt,
  FaBriefcase,
  FaHandHoldingUsd,
  FaChevronUp,
  FaChevronDown,
  FaPhoneAlt,
  FaComments,
  FaSuitcaseRolling,
  FaGlobe,
FaBoxOpen,
} from 'react-icons/fa';

// ----------------------------------------------------
// Icon mapping (declare before types that reference it)
// ----------------------------------------------------
const iconMap = {
  'fas fa-shield-alt': FaShieldAlt,
  'fas fa-briefcase': FaBriefcase,
  'fas fa-hand-holding-usd': FaHandHoldingUsd,
  'fas fa-suitcase-rolling': FaSuitcaseRolling,
  'fas fa-globe': FaGlobe,
  'fas fa-box-open': FaBoxOpen,
};
type IconKey = keyof typeof iconMap;

type ServiceItem = {
  id: string;
  icon: string;
  title: string;
};
type KeyBenefit = {
  icon: string;
  title: string;
  desc: string;
};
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
type FAQ = { question: string; answer: string };
type Resource = { image: string; title: string; description: string; link: string };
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

const VISIBLE_COUNT = 6;

const TravelInsuranceDetail = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const router = useRouter();

  const service: Service = {
    title: "Travel Insurance",
    description: "Protect your group with our comprehensive insurance plans tailored for all sizes and industries.",
    hero: {
      title: "The Safest Way to Travel the World",
      subtitle: "Comprehensive coverage for your domestic and international journeys—because your peace of mind should travel with you.",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
    },
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Global Coverage", desc: "Get protected against trip cancellations, medical emergencies and travel disruptions across the world including the UK, Canada, Schengen countries and more." },
      { icon: "fas fa-briefcase", title: "Emergency Medical Assistance", desc: "Access 24/7 emergency support and cashless hospitalization at leading network hospitals abroad." },
      { icon: "fas fa-hand-holding-usd", title: "Hassle-Free Claims", desc: "Quick, transparent and paperless claim process with dedicated assistance to support you throughout your journey." }
    ],
    plans: [
      {
        icon: "fas fa-star", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Starter Plan", tags: [
          { text: "1 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "5 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹999", coverage: "₹1,00,00,000", premium: "₹999"
      },
      {
        icon: "fas fa-crown", iconBg: "bg-blue-100", iconColor: "text-[#2D3691]",
        title: "Premium Plan", tags: [
          { text: "5 Cr", bg: "bg-blue-100", color: "text-blue-800" },
          { text: "10 Years", bg: "bg-green-100", color: "text-green-800" }
        ],
        starting: "₹2999", coverage: "₹5,00,00,000", premium: "₹2,999"
      }
    ],
    
faq: [
  { 
    question: "What is covered under a travel insurance policy?", 
    answer: "Travel insurance typically covers medical emergencies, trip cancellations or interruptions, lost baggage, travel delays, personal accidents and passport loss. The coverage varies based on the type of plan you choose." 
  },
  { 
    question: "Is travel insurance mandatory for international trips?", 
    answer: "Yes, many countries including Schengen, USA, UK and Canada require travel insurance for visa approval. It also ensures you're not financially burdened in case of unexpected events abroad." 
  },
  { 
    question: "Can I buy travel insurance after starting my trip?", 
    answer: "No, travel insurance must be purchased before your journey begins. Buying after departure may invalidate coverage or restrict claim eligibility." 
  },
  { 
    question: "Does travel insurance cover COVID-19?", 
    answer: "Yes, most modern travel insurance policies include COVID-19 coverage, including quarantine costs, trip cancellations due to positive results and emergency medical care (subject to policy terms)." 
  },
  { 
    question: "How do I file a travel insurance claim?", 
    answer: "You can file a claim online or via the insurer’s helpline. Keep your documents—boarding pass, bills, ID proof and policy number—ready. Our team at Solis Insurify can assist you with the process end-to-end." 
  },
  { 
    question: "Can I extend my travel insurance coverage during the trip?", 
    answer: "Yes, many insurers allow policy extensions if requested before the current policy expires. However, you must not have any pending claims or ongoing emergencies." 
  }
],

    resources: [
      {
        image: "https://plus.unsplash.com/premium_photo-1684407617181-275e50374e95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Business Insurance Basics",
        description: "Learn the fundamentals of business insurance.",
        link: "#"
      },
      {
        image: "https://plus.unsplash.com/premium_photo-1684407617181-275e50374e95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "How to File a Claim",
        description: "Step-by-step guide to filing your insurance claim.",
        link: "#"
      },
      {
        image: "https://plus.unsplash.com/premium_photo-1684407617181-275e50374e95?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Risk Management Tips",
        description: "Reduce your business risks with these tips.",
        link: "#"
      }
    ],
    contact: {
      phone: "+91 9899-476000",
      hours: "Monday to Friday, 9am to 6pm"
    }
  };

   // Build service card data from imported data
    const servicesData: PlanCard[] = Object.entries(travelPlansData).map(([id, plan]) => ({
      id,
      icon: (plan as any).icon,
      title: (plan as any).title as string,
    }));

  const handleCardClick = (id: string) => {
    router.push(`/travel-insurance/${id}`);
  };
  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  // Use the actual list we built (servicesData), not service.servicesData
  const visibleServices = showAll ? servicesData : servicesData.slice(0, VISIBLE_COUNT);

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{service.title} | Solis Insurance</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href="https://yourdomain.com/business/travelinsurance" />
      </Head>
      {/* Breadcrumb */}
      <section className="relative">
        <div className="bg-gradient-to-r from-teal-100 to-blue-500 py-16">
          <nav className="mx-auto px-4 py-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-0 text-sm text-gray-600 lg:w-2/3 lg:mx-auto">
              <li>
                <Link href="/" className="hover:text-[#2D3691] text-[#2d369194] font-medium">Home</Link>
              </li>
              <li>
                <span className="mx-2 text-gray-400">/</span>
              </li>
              <li className="text-[#2D3691] font-semibold">
                {service.title}
              </li>
            </ol>
          </nav>
          <div className="container mx-auto px-4 flex flex-col md:flex-row md:text-left">
            <div className="md:w-1/2 h-auto lg:w-2/3 lg:mx-auto text-white mb-8 md:mb-0 flex flex-col items-center md:items-start text-center md:text-left">
              <h1 className="text-[#2D3691] text-3xl md:text-4xl font-bold mb-4">{service.hero.title}</h1>
              <p className="text-black text-lg mb-6">{service.hero.subtitle}</p>
              {/* <button
                className={`${service.hero.button.color} ${service.hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                onClick={() => setShowInsuranceForm(true)}
              >
                {service.hero.button.text}
              </button> */}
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-6">Key Benefits</h2>
          <div className="lg:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.keyBenefits.map((benefit, idx) => {
              const Icon = iconMap[benefit.icon];
              return (
                <div key={idx} className="text-center border-gray-100 bg-white rounded-xl p-8 transition-transform duration-300 shadow-lg">
                  <div className="flex justify-center mb-4">
                    {Icon && <Icon className="text-4xl text-[#2D3691]" />}
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-700">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Products Grid with View More/Less */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4 lg:w-full">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Travel Insurance Products</h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from our range of flexible plans tailored to meet your specific needs
          </p>
          <div className="px-12 sm:px-4 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-8">
              {visibleServices.map((serviceItem) => (
                <div
                  key={serviceItem.id}
                  onClick={() => handleCardClick(serviceItem.id)}
                  className="cursor-pointer h-45 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1"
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
                </div>
              ))}
            </div>
            {/* View More / View Less */}
             {servicesData.length > VISIBLE_COUNT && (
              <div className="flex justify-center mt-8">
                <button
                  onClick={() => setShowAll((prev) => !prev)}
                  className="px-6 py-2  text-white rounded-lg font-semibold bg-[#F26422] hover:bg-[#e05315] transition-colors duration-200"
                >
                  {showAll ? 'View Less' : 'View More'}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Frequently Asked Questions</h2>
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

      {/* Blogs Section */}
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
              <button className="text-[#2D3691] bg-[#F26422] hover:bg-[#e05315] text-white px-6 py-2 rounded-md  cursor-pointer !rounded-button whitespace-nowrap">Start Chat</button>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <Partner />
    </div>
  );
};

export default TravelInsuranceDetail;