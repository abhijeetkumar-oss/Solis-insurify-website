"use client";

import React from "react";
import {
  FaHandHoldingHeart,
  FaSearchDollar,
  FaHeadset,
  FaFileSignature,
} from "react-icons/fa";

const features = [
  {
    icon: <FaHandHoldingHeart size={36} />,
    title: "Client-Focused Approach",
    desc: "We put your needs first, providing personalized service and solutions tailored to your specific requirements.",
  },
  {
    icon: <FaSearchDollar size={36} />,
    title: "Competitive Rates",
    desc: "We work with multiple insurers to ensure you get the best coverage at the most competitive prices available.",
  },
  {
    icon: <FaHeadset size={36} />,
    title: "Dedicated Support",
    desc: "Our team of experts is always available to provide guidance and assistance whenever you need it.",
  },
  {
    icon: <FaFileSignature size={36} />,
    title: "Simplified Claims",
    desc: "We make the claims process straightforward and efficient, ensuring you receive prompt settlements.",
  },
];

const WhyChooseUs: React.FC = () => (
  <section className="py-16 bg-white">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
          Why Choose Solis Insurify IMF Pvt. Ltd.
        </h2>
        <p className="text-gray-600 mx-auto text-center">
          Solis Insurify is committed to provide exceptional service and tailored insurance solutions that meet your unique needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((feature) => (
          <div
            className=" bg-white rounded-xl shadow-md p-6 text-center"
            key={feature.title}
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
              {feature.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;