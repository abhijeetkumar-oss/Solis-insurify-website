"use client";

import React from "react";
import {
  FaShieldAlt,
  FaCheckCircle,
  FaAward,
  FaClock,
  FaTag
} from "react-icons/fa";

const badges = [
  {
    icon: <FaShieldAlt className="text-3xl text-[#2D3691] mr-3" />,
    label: "IRDAI Registered Agents",
  },
  {
    icon: <FaCheckCircle className="text-3xl text-[#2D3691] mr-3" />,
    label: "Customer Satisfaction",
  },
  {
    icon: <FaAward className="text-4xl text-[#2D3691] mr-3" />,
    label: "A+ Rated Services",
  },
  {
    icon: <FaTag className="text-3xl text-[#2D3691] mr-3" />,
    label: "Transparent Pricing",
  },
];

const TrustBadges: React.FC = () => (
  <section className="bg-gray-50 py-8 border-t border-b border-gray-200">
    <div className="container mx-auto px-6">
      <div className="flex flex-wrap items-center gap-8 md:gap-16 justify-start md:justify-center">
        {badges.map((badge, idx) => (
          <div key={idx} className="flex items-center text-gray-600">
            {badge.icon}
            <span className="font-medium">{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBadges;