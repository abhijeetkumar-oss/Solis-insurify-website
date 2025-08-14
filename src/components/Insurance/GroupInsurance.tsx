'use client';

import { useState } from 'react';
import Image from 'next/image';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import plansData from '../../data/groupPlanData';

import Partner from '../Home/OurPartner';
import GetForm from '../Form';

// Static imports for Next.js images:
import Termlife from '../../../public/images/PlanIcon/termlife.png';
import Personal from '../../../public/images/PlanIcon/personal.png';
import Top from '../../../public/images/PlanIcon/top.png';
import Health from '../../../public/images/health.png';

// FontAwesome icon classes replaced with react-icons for benefits
import { FaShieldAlt, FaBriefcase, FaHandHoldingUsd, FaChevronUp, FaChevronDown } from 'react-icons/fa';

// Types
type Benefit = {
  icon: keyof typeof iconMap;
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
type ServiceItem = {
  icon: any; // StaticImageData for Next.js
  title: string;
};
type FAQ = {
  question: string;
  answer: string;
};
type Resource = {
  image: string;
  title: string;
  description: string;
  link: string;
};

const iconMap = {
  'fa-shield-alt': FaShieldAlt,
  'fa-briefcase': FaBriefcase,
  'fa-hand-holding-usd': FaHandHoldingUsd,
} as const;

const service = {
  title: "Group Insurance",
  description: "Protect your group with our comprehensive insurance plans tailored for all sizes and industries.",
  hero: {
    title: "Health Coverage Made Collective",
    subtitle: "Secure Your Team with Trusted Group Coverage.",
    button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
  },
  keyBenefits: [
    { icon: "fa-shield-alt", title: "Enhanced Employee Retention", desc: "Boost hiring and loyalty with valuable insurance perks." },
    { icon: "fa-briefcase", title: "Cost-Effective Coverage", desc: "Choose plans that fit your business size and sector." },
    { icon: "fa-hand-holding-usd", title: "Hassle-Free Claims & Administration", desc: "Simplified processes and support for HR efficiency." }
  ] as Benefit[],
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
  ] as Plan[],
  servicesData: [
    { icon: Termlife, title: 'Term Life' },
    { icon: Health, title: 'Health' },
    { icon: Personal, title: 'Personal Accidental' },
    { icon: Top, title: 'Top-up Health' },
  ] as ServiceItem[],
  faq: [
  { question: "What does business insurance cover?", answer: "It covers property, liability, and employee-related risks." },
  { question: "How do I choose the right plan?", answer: "Assess your business risks and consult our experts for guidance." },
  { question: "What is Group Insurance?", answer: "Group insurance provides coverage to a group of people—usually employees—under a single policy, offering uniform benefits at reduced costs." },
  { question: "Who is eligible for group insurance policies?", answer: "Employees of a company, members of an organization or professional groups are typically eligible for group insurance coverage." },
  { question: "Can we customize group insurance plans?", answer: "Yes, group insurance plans can be tailored with add-ons and coverage options to suit your team’s specific needs." },
  { question: "What are the tax benefits of group insurance for employers?", answer: "Premiums paid for group insurance are usually considered a business expense and may be eligible for tax deductions." },
  { question: "How is the premium calculated in group insurance?", answer: "Premiums are based on group size, age distribution, coverage type and claim history, often resulting in lower per-person costs." },
  { question: "How do claims work under group insurance?", answer: "Employees can file claims directly with the insurer or through a TPA, with support from the employer for documentation and processing." }

  ] as FAQ[],
  resources: [
    {
      image: "https://media.istockphoto.com/id/1226082621/photo/insurance-concept-stack-of-wooden-blocks-with-words-life-health-legal-expenses-business-house.jpg?s=612x612&w=0&k=20&c=5bKk7pRl9jewZM_nmIquyGOj4Q7BVNiYRcJC9H1smfE=",
      title: "Business Insurance Basics",
      description: "Learn the fundamentals of business insurance.",
      link: "#"
    },
    {
      image: "https://media.istockphoto.com/id/1226082621/photo/insurance-concept-stack-of-wooden-blocks-with-words-life-health-legal-expenses-business-house.jpg?s=612x612&w=0&k=20&c=5bKk7pRl9jewZM_nmIquyGOj4Q7BVNiYRcJC9H1smfE=",
      title: "How to File a Claim",
      description: "Step-by-step guide to filing your insurance claim.",
      link: "#"
    },
    {
      image: "https://media.istockphoto.com/id/1226082621/photo/insurance-concept-stack-of-wooden-blocks-with-words-life-health-legal-expenses-business-house.jpg?s=612x612&w=0&k=20&c=5bKk7pRl9jewZM_nmIquyGOj4Q7BVNiYRcJC9H1smfE=",
      title: "Risk Management Tips",
      description: "Reduce your business risks with these tips.",
      link: "#"
    }
  ] as Resource[],
  contact: {
    phone: "(800) 123-4567",
    hours: "Monday to Friday, 9am to 6pm"
  }
};

const GroupInsuranceDetail = () => {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const router = useRouter();

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const servicesData = Object.entries(plansData).map(([id, plan]) => ({
    id,
    icon: plan.icon, // Should be StaticImageData (imported image)
    title: plan.title,
  }));

  const handleCardClick = (id: string) => {
    router.push(`/group/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Head>
        <title>{service.title} | Solis Insurance</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href="https://yourdomain.com/business/insurance" />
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
                <div key={idx} className="text-center border-gray-100 bg-white rounded-xl p-8 transition-transform duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1">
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

      {/* Plans Section */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4 lg:w-full">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Group Insurance Products
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from our range of flexible plans tailored to meet your specific needs
          </p>
          <div className="container mx-auto px-4 sm:px-6 lg:px-12 py-6 text-center lg:w-2/3">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-6">
              {servicesData.map((serviceItem, index) => (
                <div
                  key={index}
                  onClick={() => handleCardClick(serviceItem.id)}
                  className="cursor-pointer h-45 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="flex items-center justify-center h-32">
                    <Image
                      src={serviceItem.icon}
                      alt={serviceItem.title}
                      width={80}
                      height={80}
                      className="object-contain"
                    />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm text-center font-medium text-gray-700">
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">
            Get in Touch
          </h2>
          <p className="text-gray-600 text-center mb-8">
            Have questions or need assistance? Our team is here to help you.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md text-center border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaHandHoldingUsd className="text-[#2D3691] text-xl" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-700">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our insurance experts</p>
              <p className="text-[#2D3691] font-bold text-lg mb-4">{service.contact.phone}</p>
              <p className="text-sm text-gray-500">{service.contact.hours}</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center border-gray-100">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBriefcase className="text-[#2D3691] text-xl" />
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
};

export default GroupInsuranceDetail;