import React, { useState } from 'react';
import Partner from '../component/ourpartner';
import GetForm from '../component/Getquate.js';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import { plansData } from './LifeInsurancePage.js/lifePlansData';

const servicesData = Object.entries(plansData).map(([id, plan]) => ({
  id,
  icon: plan.icon,
  title: plan.title,
}));

const LifeInsuranceLanding = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
   const [activeAccordion, setActiveAccordion] = useState(null);
  const navigate = useNavigate();
const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };
  const service = {
    title: "Life Insurance",
    description: "Protect your group with our comprehensive insurance plans tailored for all sizes and industries.",
    hero: {
      title: "Secure Your Life Future",
      subtitle: "Get the best coverage for your life needs.",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
    },
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Comprehensive Coverage", desc: "Wide protection for your assets and liabilities." },
      { icon: "fas fa-briefcase", title: "Flexible Plans", desc: "Choose plans that fit your business size and sector." },
      { icon: "fas fa-hand-holding-usd", title: "Affordable Premiums", desc: "Get the best value for your investment." }
    ],
    faq: [
      { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness.It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
       { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
       { question: "What does life insurance cover?", answer: "It covers death, terminal illness, and sometimes critical illness." },
      { question: "How do I choose the right plan?", answer: "Assess your needs and consult our experts for guidance." },
    ],
  };

  const handleCardClick = (id) => {
    navigate(`/lifeinsurance/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{service.title} | Solis Insurance</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href="https://yourdomain.com/lifeinsurance" />
      </Helmet>
      {/* Breadcrumb */}
      <section className="relative">
        <div className="bg-gradient-to-r from-teal-100 to-blue-500 py-16">
          <nav className="mx-auto px-4 py-8" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-0 text-sm text-gray-600 lg:w-2/3 lg:mx-auto">
              <li>
                <Link to="/" className="hover:text-[#2D3691] text-[#2d369194] font-medium">Home</Link>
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-6">Key Benefits</h2>
          <div className="lg:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {service.keyBenefits.map((benefit, idx) => (
              <div key={idx} className="text-center border bg-white rounded-xl p-8 transition-transform duration-300 shadow-lg">
                <div className="flex justify-center mb-4">
                  <i className={`${benefit.icon} text-4xl text-[#2D3691]`}></i>
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Plans Section */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4 lg:w-full">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Life Insurance Products</h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from our range of flexible plans tailored to meet your specific needs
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
                    <img src={serviceItem.icon} alt={serviceItem.title} className="w-24 h-24" />
                  </div>
                  <div className="p-2">
                    <h3 className="text-sm text-center font-medium text-gray-800">{serviceItem.title}</h3>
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center mb-8">Find answers to common questions</p>
          <div className="max-w-5xl lg:w-2/3 mx-auto">
            {service.faq.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 py-4">
                <button
                  className="flex justify-between items-center w-full text-left focus:outline-none cursor-pointer"
                  onClick={() => toggleAccordion(index)}
                >
                  <span className="font-medium text-gray-800">{faq.question}</span>
                  <i className={`fas ${activeAccordion === index ? 'fa-chevron-up' : 'fa-chevron-down'} text-gray-500`}></i>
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