"use client";

import React from "react";
import { FaBalanceScale, FaGlasses, FaHandHoldingHeart, FaGlobeAsia } from "react-icons/fa";

const values = [
  {
    icon: <FaBalanceScale className="text-[#F26422] text-xl" />,
    title: "Integrity",
    description:
      "We prioritize your best interests in every interaction. Our suggestions are always based on what's right for you, not what's most profitable for us.",
  },
  {
    icon: <FaGlasses className="text-[#F26422] text-xl" />,
    title: "Transparency",
    description:
      "Clear and understandable insurance solutions. We believe in full disclosure about policies, coverage and costs, with no hidden fees or confusing jargon.",
  },
  {
    icon: <FaHandHoldingHeart className="text-[#F26422] text-xl" />,
    title: "Commitment to Client",
    description:
      "We care about your protection, now and in the future. Our relationship doesn't end when you sign a policy—we are here for the long term to ensure your coverage evolves with your needs.",
  },
  {
    icon: <FaGlobeAsia className="text-[#F26422] text-xl" />,
    title: "Social Responsibility",
    description:
      "We work toward social good, focusing on underserved communities and insurance education. We believe everyone deserves access to the security and peace of mind that insurance provides.",
  },
];

const OurValues: React.FC = () => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Values</h2>
        <p className="lg:text-left text-lg text-gray-600 max-w-3xl mx-auto">
          These core principles guide our approach to business and our relationship with clients.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {values.map((val, idx) => (
         <div
  key={val.title}
  className="bg-white rounded-xl shadow-md p-8 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1"
>
  {/* New separate flex container for header */}
  <div className="flex items-center mb-4">
    {/* Icon wrapper */}
    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#F26422]/10 flex items-center justify-center mr-4">
      {val.icon}
    </div>
    {/* Title wrapper */}
    <h3 className="text-xl font-bold text-gray-700">{val.title}</h3>
  </div>
  {/* Description */}
  <p className="text-left text-gray-600 leading-relaxed">{val.description}</p>
</div>

        ))}
      </div>
    </div>
  </section>
);

export default OurValues;