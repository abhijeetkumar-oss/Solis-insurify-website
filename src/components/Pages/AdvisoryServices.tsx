"use client";

import React from "react";
import Head from "next/head";
import Image from "next/image";
import CTA from "../Home/CallToAction";
import Advisory from "../../../public/images/advisory-services.svg";
import {
  FaHeartbeat,
  FaHome,
  FaBuilding,
  FaChartLine,
  FaShieldAlt,
  FaGlobe,
  FaArrowRight,
  FaCheckCircle,
  FaCheck
} from "react-icons/fa";

// Map string icon to react-icon
const iconMap: Record<string, React.ReactNode> = {
  "fa-heartbeat": <FaHeartbeat className="text-[#2D3691] text-2xl" />,
  "fa-home": <FaHome className="text-[#2D3691] text-2xl" />,
  "fa-building": <FaBuilding className="text-[#2D3691] text-2xl" />,
  "fa-chart-line": <FaChartLine className="text-[#2D3691] text-2xl" />,
  "fa-shield-alt": <FaShieldAlt className="text-[#2D3691] text-2xl" />,
  "fa-globe": <FaGlobe className="text-[#2D3691] text-2xl" />,
};

const services = [
  {
    icon: "fa-heartbeat",
    title: "Health & Life Plan",
    description:
      "Expert guidance on selecting the right health and life insurance policies to protect you and your loved ones.",
    points: [
      "Individual & family health plans",
      "Term & whole life insurance",
      "Critical illness coverage",
    ],
  },
  {
    icon: "fa-home",
    title: "Property & Casualty",
    description:
      "Comprehensive advice on protecting your valuable assets, including homes, vehicles and personal property.",
    points: [
      "Homeowners & renters insurance",
      "Auto & vehicle coverage",
      "Umbrella liability policies",
    ],
  },
  {
    icon: "fa-building",
    title: "Business Insurance",
    description:
      "Strategic advice for businesses of all sizes to manage risks and protect their operations and employees.",
    points: [
      "Commercial property & liability",
      "Workers' compensation",
      "Business interruption coverage",
    ],
  },
  {
    icon: "fa-chart-line",
    title: "Financial Planning",
    description:
      "Holistic financial advice that integrates insurance solutions with your overall financial strategy.",
    points: [
      "Retirement planning",
      "Estate planning strategies",
      "Investment-linked insurance",
    ],
  },
  {
    icon: "fa-shield-alt",
    title: "Risk Management",
    description:
      "Proactive identification and mitigation of potential risks to protect your assets and interests.",
    points: [
      "Risk assessment & analysis",
      "Loss prevention strategies",
      "Crisis management planning",
    ],
  },
  {
    icon: "fa-globe",
    title: "Specialized Coverage",
    description:
      "Expert advice on specialized insurance needs for unique situations and high-value assets.",
    points: [
      "High-value asset protection",
      "International coverage",
      "Specialty risk insurance",
    ],
  },
];

const ducationalResources = [
  {
    id: 1,
    title: "Personal Insurance ",
    description: "Tailored advice for individuals and families, helping you select the best coverage.",
    icon: "fa-building"
  },
  {
    id: 2,
    title: "Corporate Insurance ",
    description: "Comprehensive solutions for businesses, ensuring all your employees and assets are protected.",
    icon: "fa-shield-alt"
  },
  {
    id: 3,
    title: "Risk Management ",
    description: "Identifying potential risks and providing strategies to mitigate them.",
    icon: "fa-home"
  }
];

const AdvisoryServices = () => {
  return (
    <div className="min-h-screen bg-white mt-14">
      <Head>
        <title>Advisory - solis</title>
      </Head>

      {/* Banner */}
      <section className="relative bg-[#FFF4E7] py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-center justify-between gap-8">

          {/* Text Column */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-xl md:text-3xl lg:text-5xl font-black text-gray-900 leading-snug">
              <span className="text-[#F26422]">SIMPLIFYING SMART </span><br />
              <span className="text-[#2A3390] lg:whitespace-nowrap font-black">INSURANCE DECISIONS</span>
            </h1>
          </div>

          {/* Image Column */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <Image
              src={Advisory}
              alt="Literacy Hero"
              width={600}
              height={600}
              className="w-80 h-auto lg:mr-8"  // keep proportions
              priority
            />
          </div>

        </div>
      </section>

      <main className="min-h-[1024px]">
        {/* Hero Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-4">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
                Expert Advisory Services
              </h2>
              <p className="text-gray-600 mx-auto max-w-6xl text-lg leading-relaxed">
                In addition to offering insurance products, we provide expert advisory
                services to ensure that you choose the best insurance solutions tailored
                to your needs. Our advisory services help individuals and businesses
                navigate the complex world of insurance with ease and confidence. Our
                expert advisory services are designed to help you navigate the complex
                world of insurance, ensuring you make informed decisions that best suit
                your needs.
              </p>
            </div>
          </div>
        </section>


        {/* Educational Resources */}
        <section className="py-16 bg-gray-50">
          <div className="mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Key Advisory Services Include</h2>
              <p className="text-gray-600 max-w-2xl mx-auto lg:lg:whitespace-nowrap">Access our comprehensive collection of resources designed to help you understand insurance better.</p>
            </div>
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ducationalResources.map(resource => (
                <div key={resource.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                  <div className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-16 h-16 bg-[#2D3691]/10 rounded-full flex items-center justify-center mr-4">
                        {iconMap[resource.icon]}
                      </div>
                      <h3 className="text-start text-lg font-bold text-gray-700">{resource.title}</h3>
                    </div>
                    <p className="text-left text-gray-600 mb-4">{resource.description}</p>
                    <button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer lg:whitespace-nowrap">
                      {/* Learn More <FaArrowRight className="ml-2" /> */}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Advisory Process */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Advisory Process</h2>
              <p className="text-gray-600 max-w-2xl mx-auto ">We follow a structured approach to ensure you receive the most effective insurance advice tailored to your specific situation.</p>
            </div>
            <div className="max-w-5xl mx-auto">
              {/* Step 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div>
                  <img
                    src="https://readdy.ai/api/search-image?query=Professional%2520insurance%2520consultant%2520meeting%2520with%2520clients%2520in%2520a%2520modern%2520office%2520setting.%2520The%2520consultant%2520is%2520explaining%2520insurance%2520options%2520using%2520digital%2520displays%2520with%2520charts%2520and%2520graphs.%2520The%2520clients%2520look%2520engaged%2520and%2520interested.%2520The%2520scene%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520professional%2520consultation.%2520High-quality%2520corporate%2520photography%2520style.&width=600&height=400&seq=process1&orientation=landscape"
                    alt="Initial Consultation"
                    className="w-full h-full object-cover object-top rounded-lg shadow-md"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#2D3691] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700">Initial Consultation</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-4">
                    We begin with a comprehensive consultation to understand your specific needs, goals and concerns. This helps us create a foundation for personalised recommendations.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-left text-gray-600">In-depth discussion of your current situation</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-left text-gray-600">Identification of key risk areas</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className=" text-left text-gray-600">Assessment of existing insurance coverage</span>
                    </li>
                  </ul>
                </div>
              </div>
              {/* Step 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="flex flex-col justify-center md:order-1 order-2">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#2D3691] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700 text-start">Risk Analysis Development</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-4">
                    Our experts conduct a thorough analysis of your risk profile and develop a comprehensive strategy to address your insurance needs.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-gray-600">Detailed risk assessment</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-gray-600">Gap analysis of current coverage</span>
                    </li>
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-gray-600">Custom strategy development</span>
                    </li>
                  </ul>
                </div>
                <div className="md:order-2 order-1">
                  <img
                    src="https://readdy.ai/api/search-image?query=Insurance%2520risk%2520analysis%2520being%2520conducted%2520by%2520professionals%2520in%2520a%2520modern%2520office.%2520The%2520scene%2520shows%2520experts%2520analyzing%2520data%2520on%2520multiple%2520screens%2520with%2520risk%2520assessment%2520charts%2520and%2520graphs.%2520The%2520environment%2520is%2520professional%2520with%2520clean%2520lines%2520and%2520modern%2520technology.%2520High-quality%2520corporate%2520photography%2520style%2520conveying%2520expertise%2520and%2520precision.&width=600&height=400&seq=process2&orientation=landscape"
                    alt="Risk Analysis"
                    className="w-full h-full object-cover object-top rounded-lg shadow-md"
                  />
                </div>
              </div>
              {/* Step 3 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <img
                    src="https://readdy.ai/api/search-image?query=Insurance%2520consultant%2520presenting%2520customized%2520solutions%2520to%2520clients%2520in%2520a%2520professional%2520meeting.%2520The%2520consultant%2520is%2520showing%2520insurance%2520plan%2520options%2520on%2520a%2520tablet%2520while%2520clients%2520review%2520documents.%2520The%2520setting%2520is%2520a%2520modern%2520conference%2520room%2520with%2520professional%2520atmosphere.%2520High-quality%2520corporate%2520photography%2520style%2520conveying%2520trust%2520and%2520expertise.&width=600&height=400&seq=process3&orientation=landscape"
                    alt="Customized Solutions"
                    className="w-full h-full object-cover object-top rounded-lg shadow-md"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#2D3691] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700"> Solutions & Implementation</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-4">
                    We present tailored insurance solutions and guide you through the implementation process, ensuring a seamless transition to your new coverage.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-left text-gray-600">Presentation of customized insurance options</span>
                    </li>
                    <li className="flex items-start text-left">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-left text-gray-600">Clear explanation of coverage details and benefits</span>
                    </li>
                    <li className="flex items-start text-left">
                      <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                      <span className="text-left text-gray-600">Assistance with application and implementation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Expertise */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
                Our Areas of Expertise
              </h2>
              <p className="text-gray-600 mx-auto text-center lg:lg:whitespace-nowrap">
                Our advisory team specializes in various insurance domains to provide comprehensive guidance for all your needs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 xl:px-8 gap-8">
              {services.map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1"
                >
                  {/* Icon and Title in flex row */}
                  <div className="flex items-center mb-4">
                    <div className="w-16 h-16 bg-[#2D3691]/10 rounded-full flex items-center justify-center mr-4 ">
                      {iconMap[service.icon]}
                    </div>
                    <h3 className="text-xl font-bold text-gray-700">{service.title}</h3>
                  </div>
                  <p className="text-left text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-2">
                    {service.points.map((point, idx) => (
                      <li className="flex items-start" key={idx}>
                        <FaCheck className="text-[#F26422] mt-1 mr-3" />
                        <span className="text-gray-600">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <CTA />
      </main>
    </div>
  );
};

export default AdvisoryServices;
