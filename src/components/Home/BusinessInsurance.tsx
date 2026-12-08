"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { nonMotorPages } from "@/data/nonMotorData";

import {
  FaShieldAlt,
  FaBriefcase,
  FaHandHoldingUsd,
} from "react-icons/fa";

/** Map for any icon-string usage in data (if applicable) */
const iconMap = {
  "fas fa-shield-alt": FaShieldAlt,
  "fas fa-briefcase": FaBriefcase,
  "fas fa-hand-holding-usd": FaHandHoldingUsd,
};
type IconKey = keyof typeof iconMap;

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

type Service = {
  title: string;
  description: string;
  hero: {
    title: string;
    subtitle: string;
    button: { text: string; color: string; textColor: string };
  };
  keyBenefits: {
    icon: IconKey;
    title: string;
    desc: string;
  }[];
  plans: Plan[];
  faq: { question: string; answer: string }[];
  resources: {
    title: string;
    description: string;
    image: string;
    link: string;
  }[];
  contact: { phone: string; hours: string };
};

type PlanCard = {
  id: string;
  icon: string | StaticImageData;
  title: string;
};

// Build service card data from imported data
const servicesData: PlanCard[] = Object.entries(nonMotorPages).map(
  ([id, plan]) => ({
    id,
    icon: (plan as { icon?: string | import("next/image").StaticImageData; title: string }).icon as string | StaticImageData,
    title: (plan as { icon?: string | import("next/image").StaticImageData; title: string }).title,
  })
);

const cardsPerRow = 6;

const BusinessInsuranceComponent: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const maxVisible = cardsPerRow * 2; // 12
  const visibleCount = showAll ? servicesData.length : maxVisible;

  return (
    <div className="px-12 sm:px-4 md:px-8 lg:px-28">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
        {/* Every card is rendered; the ones past the fold are hidden with a class
            rather than sliced out, so all product links stay crawlable. */}
        {servicesData.map((service, index) => (
          <Link
            href={`/${service.id}`}
            key={service.id}
            className={`cursor-pointer h-44 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 flex flex-col items-center justify-center transition-transform ${
              index < visibleCount ? "" : "hidden"
            }`}
          >
            <div className="flex flex-col items-center justify-center w-full px-2 py-3">
              <Image
                src={service.icon}
                alt={service.title}
                width={96}
                height={96}
                className="w-24 h-24 object-contain mb-1"
              />
              <h3 className="text-sm text-center font-medium text-gray-700 leading-tight">
                {service.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>

      {servicesData.length > maxVisible && (
        <div className="flex justify-center mt-6">
          <button
            className="px-6 py-2 rounded-lg bg-[#F26422] text-white font-medium shadow transition"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "View Less" : "View More"}
          </button>
        </div>
      )}
    </div>
  );
};

export default BusinessInsuranceComponent;