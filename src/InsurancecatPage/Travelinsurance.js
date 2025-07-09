import React, { useState } from 'react';
import Partner from '../component/ourpartner';
import GetForm from '../component/Getquate.js';
import { Helmet } from 'react-helmet';
import { Link, useNavigate } from 'react-router-dom';
import Lifeicon from '../assets/images/life.png';
import Groupicon from '../assets/images/group.png';
import Personalicon from '../assets/images/personal.png';
import Motoicon from '../assets/images/moto.png';
import Nonicon from '../assets/images/nonmoter.png';
import Health from '../assets/images/health.png';


const TravelInsuranceDetail = () => {
  const [activeAccordion, setActiveAccordion] = useState(null);
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
 const navigate = useNavigate();
  // Static content for the page
  const service = {
    title: "Travel Insurance",
    description: "Protect your group with our comprehensive insurance plans tailored for all sizes and industries.",
    hero: {
      title: "Secure Your Travel Future",
      subtitle: "Get the best coverage for your travel needs.",
      button: { text: "Get a Quote", color: "bg-[#F26422]", textColor: "text-white" },
      // image: "your-image-url"
    },
    keyBenefits: [
      { icon: "fas fa-shield-alt", title: "Comprehensive Coverage", desc: "Wide protection for your assets and liabilities." },
      { icon: "fas fa-briefcase", title: "Flexible Plans", desc: "Choose plans that fit your business size and sector." },
      { icon: "fas fa-hand-holding-usd", title: "Affordable Premiums", desc: "Get the best value for your investment." }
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
       { id: "domestic", icon: Lifeicon, title: "Domestic" },
  { id: "international", icon: Health, title: "International Travel Insurance" },
  { id: "single-trip", icon: Groupicon, title: "Single Trip Travel Insurance Plan" },
  { id: "multi-trip", icon: Motoicon, title: "Multi Trip Travel Insurance Plan" },
  { id: "student", icon: Personalicon, title: "Student Travel Insurance Plan" },
  { id: "senior-citizen", icon: Nonicon, title: "Senior Citizen Travel Insurance Plan" },
  { id: "family", icon: Lifeicon, title: "Family Travel Insurance Plan" },
  { id: "business", icon: Health, title: "Business Travel Insurance Plan" },
  { id: "group", icon: Groupicon, title: "Group Travel Insurance Plan" },
  { id: "pilgrimage", icon: Motoicon, title: "Pilgrimage Travel Insurance Plan" },
  { id: "adventure", icon: Personalicon, title: "Adventure Travel Insurance Plan" },
  { id: "cruise", icon: Nonicon, title: "Cruise Travel Insurance Plan" },
  { id: "schengen", icon: Lifeicon, title: "Schengen Travel Insurance Plan" },
  { id: "medical", icon: Health, title: "Medical Travel Insurance Plan" },
  { id: "trip-cancellation", icon: Groupicon, title: "Trip Cancellation Insurance Plan" },
  { id: "baggage-loss", icon: Motoicon, title: "Baggage Loss & Delay Cover" },
  { id: "flight-delay", icon: Personalicon, title: "Flight Delay & Missed Connection Cover" },
  { id: "liability", icon: Nonicon, title: "Personal Liability During Travel" },
  { id: "accidental-death", icon: Lifeicon, title: "Accidental Death & Repatriation Cover" },
  { id: "covid", icon: Health, title: "Travel Insurance for COVID-19" },
    ],
    faq: [
      { question: "What does business insurance cover?", answer: "It covers property, liability, and employee-related risks." },
      { question: "How do I choose the right plan?", answer: "Assess your business risks and consult our experts for guidance." }
    ],
    resources: [
      {
        image: "https://via.placeholder.com/400x250",
        title: "Business Insurance Basics",
        description: "Learn the fundamentals of business insurance.",
        link: "#"
      },
      {
        image: "https://via.placeholder.com/400x250",
        title: "How to File a Claim",
        description: "Step-by-step guide to filing your insurance claim.",
        link: "#"
      },
      {
        image: "https://via.placeholder.com/400x250",
        title: "Risk Management Tips",
        description: "Reduce your business risks with these tips.",
        link: "#"
      }
    ],
    contact: {
      phone: "(800) 123-4567",
      hours: "Monday to Friday, 9am to 6pm"
    }
  };
 const handleCardClick = (id) => {
  navigate(`/travelinsurance/${id}`);
};
  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };


  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>{service.title} | Solis Insurance</title>
        <meta name="description" content={service.description} />
        <link rel="canonical" href="https://yourdomain.com/business/travelinsurance" />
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
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Travel Insurance Products</h2>
          <p className="text-gray-600 text-center mb-8">
            Choose from our range of flexible plans tailored to meet your specific needs
          </p>
          <div className="px-12 sm:px-4 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-8">
              {service.servicesData.map((serviceItem, index) => (
                <div
                  key={index}
                  onClick={() => handleCardClick(serviceItem.title)}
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

      {/* Related Resources Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Related Resources</h2>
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
                  <h3 className="text-lg font-semibold mb-2">{res.title}</h3>
                  <p className="text-gray-600 mb-4">{res.description}</p>
                  <a href={res.link} className="text-blue-600 hover:text-[#2D3691] font-medium">Read More</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-[#2D3691] text-2xl md:text-3xl font-bold text-center mb-2">Get in Touch</h2>
          <p className="text-gray-600 text-center mb-8">Have questions or need assistance? Our team is here to help you.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md text-center border">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-phone-alt text-[#2D3691] text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Call Us</h3>
              <p className="text-gray-600 mb-4">Speak directly with our insurance experts</p>
              <p className="text-[#2D3691] font-bold text-lg mb-4">{service.contact.phone}</p>
              <p className="text-sm text-gray-500">{service.contact.hours}</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-md text-center border">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-comments text-[#2D3691] text-xl"></i>
              </div>
              <h3 className="text-xl font-semibold mb-2">Live Chat</h3>
              <p className="text-gray-600 mb-6">Chat with our customer support team</p>
              <button className="text-[#2D3691] bg-[#2D3691] text-white px-6 py-2 rounded-md hover:bg-blue-700 cursor-pointer !rounded-button whitespace-nowrap">Start Chat</button>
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