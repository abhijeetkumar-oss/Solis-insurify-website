"use client";

import React, { useState } from "react";
import Image from "next/image";
import PosImage from "../../../public/images/posimg.png"; // Adjust path as per your project
import GetForm from "../Form";

const CTASection: React.FC = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  return (
    <section className="py-6 bg-cover bg-center bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl flex flex-col md:flex-row items-center mx-auto">
          {/* Left Side: Text and Button */}
          <div className="flex-1 lg:text-left">
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#F26422] mb-6">
              Join India's Largest
            </h2>
            <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D3691] mb-6">
              POSP Network
            </h2>

            <div className="flex flex-col sm:flex-row items-start gap-4">
              {/* <a
                href="https://dev.d1w5e7d5gihezd.amplifyapp.com/"
                target="_blank"
                rel="noopener noreferrer"
              > */}
              <button
                className="bg-[#F26422] text-start text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 whitespace-nowrap cursor-pointer"
                onClick={() => setShowInsuranceForm(true)}
                aria-label="Open form"
              >
                Become A POSP With Us
              </button>
              {/* Render nothing inline; form opens in modal */}
              <div className="hidden">
                {/* <GetForm /> */}
              </div>
              {/* </a> */}
            </div>
          </div>

          {/* Right Side: Image */}
          <div className="mt-8 md:mt-0">
            <Image
              src={PosImage}
              alt="POSP Network"
              width={272} // ~w-68 (68*4=272px)
              height={288} // ~h-72 (72*4=288px)
              className="object-contain"
              priority
            />
          </div>
        </div>
      </div>

      {/* GetForm Modal (same approach as Header example) */}
      {showInsuranceForm && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setShowInsuranceForm(false)} // Close when clicking outside
        >
          <div
            className="bg-white rounded-lg p-3 sm:p-4 w-full max-w-sm md:max-w-2xl relative"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            role="dialog"
            aria-modal="true"
          >
            <button
              className="absolute top-2 right-4 text-gray-400 hover:text-gray-700 text-3xl lg:text-2xl"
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
    </section>
  );
};

export default CTASection;