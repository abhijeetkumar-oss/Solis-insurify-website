"use client";

import React, { useState } from "react";
import Link from "next/link";
import GetForm from "../Form";

const CallToAction: React.FC = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  return (
    <>
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
              Ready to Simplify Your Insurance Search
            </h2>
            <p className="text-black/80 text-lg mb-8 lg:whitespace-nowrap">
              Get in touch with our insurance experts today and discover how we
              can help protect what matters most to you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 lg:whitespace-nowrap cursor-pointer"
                onClick={() => setShowInsuranceForm(true)}
              >
                Request a Quote
              </button>
              <Link
                href="/contact-us"
                className="bg-white text-[#F26422] px-8 py-3 border border-[#F26422] rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 lg:whitespace-nowrap cursor-pointer text-center"
              >
                Consult an Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popup Modal */}
       {showInsuranceForm && (
          <div
            className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setShowInsuranceForm(false)} // click outside to close
          >
            <div
              className="bg-white rounded-lg p-3 sm:p-4 w-full max-w-sm md:max-w-2xl relative"
              onClick={(e) => e.stopPropagation()} // stop inside clicks
            >
              {/* Close button */}
              <button
                type="button"
                className="absolute top-3 right-3 z-[999] 
             text-gray-500 hover:text-white 
             hover:bg-gray-500 rounded-full 
             w-8 h-8 flex items-center justify-center 
             transition-colors duration-200 focus:outline-none"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowInsuranceForm(false);
                }}
                aria-label="Close"
              >
                &times;
              </button>


              {/* Form content */}
              <div className="text-xs sm:text-sm">
                <GetForm />
              </div>
            </div>
          </div>

        )}
    </>
  );
};

export default CallToAction;