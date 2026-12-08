"use client";

import React, { useState } from "react";
import Image from "next/image";
// import GetForm from "../Form"; // Uncomment if you want to use the modal later

const CTASection: React.FC = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  return (
    <section className="py-6 bg-cover bg-center bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8">
          {/* Left Side: Text and CTA */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#F26422] mb-2">
              Join India&apos;s Largest
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D3691] mb-6">
              POSP Network
            </h2>

            <div className="flex flex-col sm:flex-row items-start md:items-center gap-4">
              <a
                href="https://agent.solisinsurify.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 lg:whitespace-nowrap"
              >
                Become A POSP With Us
              </a>
              {/* If you want to open a modal instead of navigating, use a button:
              <button
                className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 lg:whitespace-nowrap"
                onClick={() => setShowInsuranceForm(true)}
                aria-label="Open form"
              >
                Become A POSP With Us
              </button>
              */}
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="mt-2 md:mt-0">
            <Image
              src="/images/Join-India-Largest-POSP-Network.png"  // file should be in /public/images/posimg.png
              alt="POSP Network"
              width={272}  // ~w-68
              height={288} // ~h-72
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* Optional modal rendering if you switch to the button variant above */}
      {/* {showInsuranceForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-4 sm:p-6 w-11/12 max-w-2xl relative">
            <button
              className="absolute top-2 right-3 text-gray-900 hover:text-gray-700 text-2xl"
              onClick={() => setShowInsuranceForm(false)}
              aria-label="Close"
            >
              &times;
            </button>
            <GetForm />
          </div>
        </div>
      )} */}
    </section>
  );
};

export default CTASection;
