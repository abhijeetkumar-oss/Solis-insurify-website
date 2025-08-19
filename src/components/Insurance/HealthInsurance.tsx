'use client';

import { useState } from 'react';
import Image from 'next/image';
import Partner from '../Home/OurPartner';
import GetForm from '../Form';
import { useRouter } from 'next/navigation';
import healthPlansData from '../../data/healthPlanData';
import {
  FaShieldAlt,
  FaBriefcase,
  FaHandHoldingUsd,
  FaPhoneAlt,
  FaComments,
  FaChevronUp,
  FaChevronDown,
  FaWallet
} from 'react-icons/fa';

type Faq = { question: string; answer: string };
type Plan = {
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  tags: { text: string; bg: string; color: string }[];
  starting: string;
  coverage: string;
  premium?: string;
};
type ServiceData = { icon: string; title: string };

type Service = {
  title: string;
  description: string;
  hero: {
    title: string;
    subtitle: string;
    button: { text: string; color: string; textColor: string };
  };
  keyBenefits: {
    icon: string; // fixed to string for mapping
    title: string;
    desc: string;
  }[];
  plans: Plan[];
  servicesData: ServiceData[];
  faq: Faq[];
  resources: {
    image: string;
    title: string;
    description: string;
    link: string;
  }[];
  contact: {
    phone: string;
    hours: string;
  };
};

const iconMap: { [key: string]: React.ElementType } = {
  'fas fa-shield-alt': FaShieldAlt,
  'fas fa-briefcase': FaBriefcase,
  'fas fa-hand-holding-usd': FaHandHoldingUsd,
  'fas fa-wallet': FaWallet,
};

export default function HealthInsuranceLanding() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const router = useRouter();

  // You would typically fetch this from your data source
  const service: Service = {
    title: "Health Insurance",
    description:
      "Protect your group with our comprehensive insurance plans tailored for all sizes and industries.",
    hero: {
      title: "Protect Your Health, Secure Your Future",
      subtitle: "Get comprehensive coverage for medical emergencies, hospital bills and peace of mind for your family",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
    },
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Covers Medical Bills", desc: "Protects against high hospital costs." },
      { icon: "fas fa-briefcase", title: "Cashless Treatment", desc: "Easy, worry-free hospitalisation." },
      { icon: "fas fa-hand-holding-usd", title: "Tax Benefits", desc: "Save under Section 80D." }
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
    servicesData: [
      { icon: "/images/PlanIcon/portbusi.png", title: 'Health (Port Business)' },
      { icon: "/images/PlanIcon/newbusi.png", title: 'Health (New Business)' },
    ],
    faq: [
      { question: "What is health insurance and why do I need it?", answer: "Health insurance covers your medical and hospital expenses, protecting you from high healthcare costs. It ensures you get quality treatment without financial stress, giving peace of mind during medical emergencies." },
      { question: "What is cashless hospitalization?", answer: "It lets you get treated at network hospitals without paying upfront, as the insurer pays directly." },
      { question: "Can I port my current health insurance policy?", answer: "Yes, you can switch to a new insurer while keeping benefits like waiting periods, for better coverage or service." },
      { question: "What is covered under health insurance?", answer: "Health insurance typically covers hospitalisation, surgeries, doctor fees, medicines and pre- and post-hospitalisation expenses. Some plans also cover daycare procedures and critical illnesses." },
      { question: "Are there any tax benefits for buying health insurance?", answer: "NCB is a reward for not making any claims in a policy year, usually given as a discount on your premium or an increase in your sum insured at no extra cost." },
      { question: "What is a No Claim Bonus (NCB)?", answer: "NCB is a reward for not making any claims in a policy year, usually given as a discount on your premium or an increase in your sum insured at no extra cost." },
    ],
    resources: [
      {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "Business Insurance Basics",
        description: "Learn the fundamentals of business insurance.",
        link: "#"
      },
      {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
        title: "How to File a Claim",
        description: "Step-by-step guide to filing your insurance claim.",
        link: "#"
      },
      {
        image: "https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=1200&auto=format&fit=crop",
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

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const servicesData = Object.entries(healthPlansData).map(([id, plan]) => ({
    id,
    icon: plan.icon, // Should be StaticImageData (imported image)
    title: plan.title,
  }));

  const handleCardClick = (id: string) => {
    router.push(`/health-insurance/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero/Breadcrumb */}
      <section className="relative">
        <div className="bg-gradient-to-r from-teal-100 to-blue-500 py-16">
          <nav className="mx-auto px-4 py-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-0 text-sm text-gray-600 lg:w-2/3 lg:mx-auto">
              <li>
                <a href="/" className="hover:text-[#2D3691] text-[#2d369194] font-medium">Home</a>
              </li>
              <li>
                <span className="mx-2 text-gray-400">/</span>
              </li>
              <li className="text-[#2D3691] font-semibold">{service.title}</li>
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-6">
            Key Benefits
          </h2>
          <div className="lg:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.keyBenefits.map((benefit, idx) => {
              const Icon = iconMap[benefit.icon];
              return (
                <div
                  key={idx}
                  className="text-center bg-white border-gray-100 rounded-xl p-8 transition-transform duration-300 shadow-lg"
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Health Insurance Products</h2>
          <p className="text-gray-600 text-center mb-8">
            Upgrade or begin anew our health plans are built to protect you at every stage.
          </p>
          <div className="px-12 sm:px-4 md:px-8 lg:px-28 lg:w-1/2 mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8">
               {servicesData.map((serviceItem, index) => (
                <div
                  key={index}
                  onClick={() => handleCardClick(serviceItem.id)}
                  className="cursor-pointer h-45 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="h-32 flex items-center justify-center">
                    {/* If using public/PlanIcon, use / prefix, else static import for next/image */}
                    <Image src={serviceItem.icon} alt={serviceItem.title} width={96} height={96} className="w-24 h-24" />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm text-center font-medium text-gray-700">{serviceItem.title}</h3>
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
              <button className="text-[#2D3691] bg-[#F26422] hover:bg-[#e05315] text-white px-6 py-2 rounded-md cursor-pointer !rounded-button whitespace-nowrap">Start Chat</button>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <Partner />
    </div>
  );
}