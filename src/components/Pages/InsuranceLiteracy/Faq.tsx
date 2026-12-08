import React, { useState } from "react";

const faqs = [
  {
    q: "What is insurance and why do I need it?",
    a: " Insurance is a financial arrangement that provides protection against financial losses from specific risks. You need insurance to protect yourself, your family and your assets from unexpected events that could cause significant financial hardship.",
  },
  {
    q: "How do I choose the right insurance policy?",
    a: "Choosing the right policy involves assessing your specific needs, comparing different options, understanding the coverage details and considering factors like premium costs, deductibles and the insurer's reputation for customer service and claims handling.",
  },
  {
    q: "What factors affect my insurance premium?",
    a: "Insurance premiums are affected by various factors including your age, location, past claims history, coverage amount, deductible level and risk factors specific to the type of insurance (such as driving record for auto insurance or health conditions for health insurance).",
  },
  {
    q: "How do I file an insurance claim?",
    a: "To file a claim, contact your insurance provider as soon as possible after the incident. Provide all required documentation, including proof of loss, police reports (if applicable) and any other supporting evidence. Follow your insurer's specific claims process and keep records of all communications.",
  },
  {
    q: "What insurance types are essential for most people?",
    a: "Most individuals should consider having health insurance, life insurance (especially if you have dependents), auto insurance (if you own a vehicle) and home/renters insurance to protect your property. The specific needs may vary based on your personal situation.",
  },
];

const FaqAccordion = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, idx) => (
        <div key={idx} className="bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
          <button
            className="w-full flex justify-between items-center p-6 focus:outline-none"
            onClick={() => toggle(idx)}
            aria-expanded={openIdx === idx}
            aria-controls={`faq-panel-${idx}`}
          >
            <h4 className="text-lg text-gray-700 text-left">{faq.q}</h4>
            <span className={`transform transition-transform duration-200 ${openIdx === idx ? "rotate-180" : ""}`}>
              <svg className="w-5 h-5 text-[#2D3691]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </span>
          </button>
          {openIdx === idx && (
            <div
              id={`faq-panel-${idx}`}
              className="px-6 pb-6"
            >
              <p className="text-gray-600">{faq.a}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FaqAccordion;