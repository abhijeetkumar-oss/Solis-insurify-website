// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import Partner from '../component/ourpartner';
import GetForm from '../component/Getquate.js';

  
const App = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };
  
  const faqData = [
    {
      question: "What is term life insurance and how does it work?",
      answer: "Term life insurance provides coverage for a specific period, typically 10-30 years. If you pass away during the term, your beneficiaries receive a death benefit."
    },
    {
      question: "How much coverage do I need?",
      answer: "Your coverage should typically be 10-15 times your annual income, plus any major debts like mortgage or education costs."
    },
    {
      question: "What happens when my term insurance expires?",
      answer: "When your term expires, you can renew (usually at a higher premium), convert to permanent insurance, or let the coverage end."
    },
    {
      question: "Which is better: term life or whole life insurance?",
      answer: "It depends on your needs. Term life offers affordable coverage for a specific period, while whole life provides lifetime coverage with a cash value component."
    }
  ];

  // Add this above your return:
const plans = [
  {
    icon: "fas fa-shield-alt",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    title: "Life Shield Classic",
    tags: [
      { text: "1 Crore", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "30 Years", bg: "bg-green-100", color: "text-green-800" },
      { text: "All Ages", bg: "bg-purple-100", color: "text-purple-800" },
    ],
    starting: "₹599",
    coverage: "₹1,00,00,000",
    premium: "₹599",
  },
  {
    icon: "fas fa-star",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    title: "Premium Protection Plus",
    tags: [
      { text: "2 Crore", bg: "bg-blue-100", color: "text-blue-800" },
      { text: "25 Years", bg: "bg-green-100", color: "text-green-800" },
      { text: "All Ages", bg: "bg-purple-100", color: "text-purple-800" },
    ],
    starting: "₹899",
    coverage: "₹2,00,00,000",
    premium: "₹899",
  },
  {
    icon: "fas fa-crown",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    title: "Elite Guard",
    tags: [
      { text: "5 Crore", bg: "bg-blue-100", color: "text-[#2D3691]" },
      { text: "30 Years", bg: "bg-green-100", color: "text-green-800" },
      { text: "All Ages", bg: "bg-purple-100", color: "text-purple-800" },
    ],
    starting: "₹1499",
    coverage: "₹5,00,00,000",
    premium: "₹1,499",
  },
   {
    icon: "fas fa-crown",
    iconBg: "bg-blue-100",
    iconColor: "text-[#2D3691]",
    title: "Elite Guard",
    tags: [
      { text: "5 Crore", bg: "bg-blue-100", color: "text-[#2D3691]" },
      { text: "30 Years", bg: "bg-green-100", color: "text-green-800" },
      { text: "All Ages", bg: "bg-purple-100", color: "text-purple-800" },
    ],
    starting: "₹1499",
    coverage: "₹5,00,00,000",
    premium: "₹1,499",
  },
];
 const [currentPage, setCurrentPage] = useState(0);
  const plansPerPage = 3;
  const totalPages = Math.ceil(plans.length / plansPerPage);

  // Get the plans to display on the current page
  const visiblePlans = plans.slice(
    currentPage * plansPerPage,
    currentPage * plansPerPage + plansPerPage
  );

  // Handlers for pagination
  const handlePrev = () => {
    if (currentPage > 0) setCurrentPage(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPages - 1) setCurrentPage(currentPage + 1);
  };


  return (
    <div className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="relative">
        <div className="bg-gradient-to-r from-teal-400 to-blue-500 py-24">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 text-white mb-8 md:mb-0">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Term Insurance Plans</h1>
              <p className="text-lg mb-6">Secure your family's future with our comprehensive term insurance plans</p>
              <button
            className="bg-[#F26422] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer"
            onClick={() => setShowInsuranceForm(true)}
          >
            Get a Quote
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
            <div className="md:w-1/2 relative">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20medical%20stethoscope%20on%20a%20light%20blue%20background%20with%20calendar%20and%20insurance%20documents%2C%20clean%20medical%20concept%20image%20with%20soft%20lighting%20and%20minimalist%20composition%2C%20healthcare%20and%20insurance%20theme&width=800&height=400&seq=1&orientation=landscape" 
                alt="Term Insurance" 
                className="w-full h-auto object-cover object-top rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className=" text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Key Benefits</h2>
          <p className="text-gray-600 text-center mb-12">The best term life insurance plans offering comprehensive coverage at affordable premiums</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <i className="fas fa-home text-4xl text-[#2D3691] "></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Comprehensive Coverage</h3>
              <p className="text-gray-600">Get extensive coverage for your family with high sum assured at affordable premiums</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <i className="fas fa-shield-alt text-4xl text-[#2D3691] "></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Financial Security</h3>
              <p className="text-gray-600">Ensure your family's financial security with guaranteed death benefits</p>
            </div>
            
            <div className="text-center">
              <div className="flex justify-center mb-4">
                <i className="fas fa-mobile-alt text-4xl text-[#2D3691] "></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Digital Health Tools</h3>
              <p className="text-gray-600">Access to digital health services and wellness programs to keep you healthy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
 <section className="py-16 bg-gray-50">
        <div className="container w-full md:w-1/2 mx-auto px-4">
          <h2 className=" text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Plans</h2>
          <p className="text-gray-600 text-center mb-12">
            Choose from our range of flexible term insurance plans tailored to meet your specific needs
          </p>
          <div className="text-left space-y-6">
            {visiblePlans.map((plan, idx) => (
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
                        <span className="font-medium">Monthly Premium:</span> {plan.premium}
                      </p>
                    </div>
                    <div className="mt-4 md:mt-0 flex items-center">
                      <div className="flex items-center mr-6">
                        <span className="text-green-500 mr-1">
                          <i className="fas fa-check-circle"></i>
                        </span>
                        <span className="text-sm">Tax Benefits</span>
                      </div>
                      <button className="text-[#2D3691] bg-[#2D3691] text-white px-6 py-2 rounded-md hover:bg-blue-700 cursor-pointer !rounded-button whitespace-nowrap">
                        Sign Up
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center mt-8 text-sm text-gray-600">
            <span>
              {currentPage * plansPerPage + 1}-
              {Math.min((currentPage + 1) * plansPerPage, plans.length)} of {plans.length}
            </span>
            <div className="flex space-x-2">
              <button
                className="px-3 py-1 border rounded text-gray-500 cursor-pointer !rounded-button whitespace-nowrap disabled:opacity-50"
                onClick={handlePrev}
                disabled={currentPage === 0}
              >
                Previous
              </button>
              <button
                className="px-3 py-1 border text-gray-500 rounded cursor-pointer !rounded-button whitespace-nowrap disabled:opacity-50"
                onClick={handleNext}
                disabled={currentPage >= totalPages - 1}
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Frequently Asked Questions</h2>
          <p className="text-gray-600 text-center mb-12">Find answers to common questions about our term insurance plans</p>
          
          <div className="max-w-3xl mx-auto">
            {faqData.map((faq, index) => (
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

      {/* Get in Touch Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className=" text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Get in Touch</h2>
          <p className="text-gray-600 text-center mb-12">Have questions or need assistance? Our team is here to help you.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100   rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-phone-alt text-[#2D3691] text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our insurance experts</p>
              <p className="text-[#2D3691] font-bold text-lg mb-4">(800) 123-4567</p>
              <p className="text-sm text-gray-500">Monday to Friday, 9am to 6pm</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md text-center">
              <div className="w-16 h-16 bg-blue-100  rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-comments text-[#2D3691]  text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
              <p className="text-gray-600 mb-6">Chat with our customer support team</p>
              <button className="text-[#2D3691]  text-white px-6 py-2 rounded-md hover:bg-blue-700 cursor-pointer !rounded-button whitespace-nowrap">Start Chat</button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Resources Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className=" text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Related Resources</h2>
          <p className="text-gray-600 text-center mb-12">Explore our guides and articles to learn more about term insurance</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20financial%20advisor%20explaining%20insurance%20details%20to%20senior%20couple%2C%20warm%20lighting%2C%20office%20setting%2C%20documents%20on%20desk%2C%20professional%20atmosphere%2C%20focus%20on%20conversation&width=400&height=250&seq=2&orientation=landscape" 
                  alt="Understanding Term Insurance" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">Understanding Term Insurance Terms</h3>
                <p className="text-gray-600 mb-4">A comprehensive guide to all the terminology used in term insurance policies</p>
                <a href="#" className="text-blue-600 hover:text-[#2D3691] font-medium">Read More</a>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=Happy%20family%20with%20two%20children%20sitting%20on%20couch%20at%20home%20discussing%20financial%20plans%2C%20warm%20lighting%2C%20living%20room%20setting%2C%20casual%20atmosphere%2C%20focus%20on%20family%20interaction&width=400&height=250&seq=3&orientation=landscape" 
                  alt="Choosing the Right Plan" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">Choosing the Right Plan for Your Family</h3>
                <p className="text-gray-600 mb-4">Learn how to select the best term insurance plan based on your family's needs</p>
                <a href="#" className="text-blue-600 hover:text-[#2D3691] font-medium">Read More</a>
              </div>
            </div>
            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-48 overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=Modern%20laptop%20displaying%20insurance%20website%20with%20graphs%20and%20charts%2C%20clean%20desk%20setup%2C%20financial%20planning%20documents%2C%20calculator%2C%20professional%20workspace%2C%20soft%20lighting&width=400&height=250&seq=4&orientation=landscape" 
                  alt="Calculating Coverage Needs" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-2">Calculating Your Coverage Needs</h3>
                <p className="text-gray-600 mb-4">Use our tools and guidelines to determine how much coverage you need</p>
                <a href="#" className="text-blue-600 hover:text-[#2D3691] font-medium">Read More</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
     <Partner/>
    </div>
  );
};

export default App;
