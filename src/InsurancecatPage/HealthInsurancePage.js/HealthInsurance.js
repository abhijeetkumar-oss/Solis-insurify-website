import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Partner from '../../component/ourpartner';
import GetForm from '../../component/Getquate';
import { Helmet } from 'react-helmet';
import { plansDataa } from './healthPlansData';

const HealthInsuranceDetail = () => {
  const { id } = useParams();
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const plan = plansDataa[id];

  if (!plan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div>
          <h2 className="text-2xl font-bold text-red-600 mb-4">Plan not found</h2>
          <Link to="/healthinsurance" className="text-blue-600 underline">Back to Health Insurance</Link>
        </div>
      </div>
    );
  }

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{plan.title} | Solis Insurance</title>
        <meta name="description" content={plan.description} />
        <link rel="canonical" href={`https://yourdomain.com/healthinsurance/${id}`} />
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
              <li>
                <Link to="/healthinsurance" className="hover:text-[#2D3691] text-[#2d369194] font-medium">
                  Health Insurance
                </Link>
              </li>
              <li>
                <span className="mx-2 text-gray-400">/</span>
              </li>
              <li className="text-[#2D3691] font-semibold">
                {plan.title}
              </li>
            </ol>
          </nav>
          <div className="container mx-auto px-4 flex flex-col md:flex-row md:text-left">
            <div className="md:w-1/2 h-auto lg:w-2/3 lg:mx-auto text-white mb-8 md:mb-0 flex flex-col items-center md:items-start text-center md:text-left">
              <h1 className="text-[#2D3691] text-3xl md:text-4xl font-bold mb-4">{plan.hero.title}</h1>
              <p className="text-black text-lg mb-6">{plan.hero.subtitle}</p>
              <button
                className={`${plan.hero.button.color} ${plan.hero.button.textColor} px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer`}
                onClick={() => setShowInsuranceForm(true)}
              >
                {plan.hero.button.text}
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
            {plan.keyBenefits.map((benefit, idx) => (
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

      {/* Description */}
      {/* <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <img src={plan.icon} alt={plan.title} className="w-24 h-24 mx-auto mb-4" />
            <p className="text-lg text-gray-700">{plan.description}</p>
          </div>
        </div>
      </section> */}

      {/* Plans Section */}
      <section className="py-12 bg-gray-50">
        <div className="container w-full md:w-2/3 mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Plans</h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from our range of flexible plans tailored to meet your specific needs
          </p>
          <div className="text-left space-y-6">
            {plan.plans.map((plan, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="p-6 border-b">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                    <div className="flex items-center mb-4 md:mb-0">
                      <div className={`w-16 h-16 ${plan.iconBg} rounded-full flex items-center justify-center mr-4`}>
                        <i className={`${plan.icon} ${plan.iconColor} text-2xl`}></i>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold">{plan.title}</h3>
                        <div className="flex space-x-2 mt-1">
                          {plan.tags.map((tag, i) => (
                            <span key={i} className={`${tag.bg} ${tag.color} text-xs px-2 py-1 rounded`}>
                              {tag.text}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <p className="text-sm text-gray-500 mr-4">
                        Starting at <span className="text-orange-500 font-bold">{plan.starting}</span>
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <div className="flex flex-col md:flex-row justify-between items-center">
                    <div>
                      <p className="text-gray-700 mb-1">
                        <span className="font-medium">Coverage Amount:</span> {plan.coverage}
                      </p>
                      <p className="text-gray-700">
                        <span className="font-medium">Premium:</span> {plan.premium}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0 flex items-center">
                      <div className="flex items-center mr-6">
                        <span className="text-green-500 mr-1">
                          <i className="fas fa-check-circle"></i>
                        </span>
                        <span className="text-sm">Tax Benefits</span>
                      </div>
                      <a
                        href="https://wa.me/919999999999"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                      >
                        <button className="flex items-center gap-2 text-[#2D3691] bg-[#2D3691] text-white px-6 py-2 rounded-md hover:bg-blue-700 cursor-pointer !rounded-button whitespace-nowrap">
                          <i className="fab fa-whatsapp text-xl"></i>
                          Reach Us
                        </button>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
        {/* FAQ Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center mb-8">Find answers to common questions</p>
          <div className="max-w-5xl lg:w-2/3 mx-auto">
            {plan.faq.map((faq, index) => (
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
       {/* Related Resources Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Related Resources</h2>
          <p className="text-gray-600 text-center mb-8">Explore our guides and articles to learn more</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:w-2/3 mx-auto">
            {plan.resources.map((res, idx) => (
              <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className="h-48 overflow-hidden">
                  <img
                    src={res.image}
                    alt={res.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-2">{res.title}</h3>
                  <p className="text-gray-600 mb-4">{res.description}</p>
                  <a href={res.link} className="text-blue-600 hover:text-[#2D3691] font-medium">Read More</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Partners Section */}
      <Partner />
    </div>
  );
};

export default HealthInsuranceDetail;