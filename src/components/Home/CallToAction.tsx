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
            <h2 className="text-3xl font-bold text-black mb-6">
              Ready to Simplify Your Insurance Search?
            </h2>
            <p className="text-black/80 text-lg mb-8">
              Get in touch with our insurance experts today and discover how we
              can help protect what matters most to you.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 whitespace-nowrap cursor-pointer"
                onClick={() => setShowInsuranceForm(true)}
              >
                Get a Quote
              </button>
              <Link
                href="/contact-us"
                className="bg-white text-[#F26422] px-8 py-3 border border-[#F26422] rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap cursor-pointer text-center"
              >
                Consult with an Advisor
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Popup Modal */}
      {showInsuranceForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6 relative">
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-2xl"
              onClick={() => setShowInsuranceForm(false)}
              aria-label="Close"
            >
              &times;
            </button>
            {/* Form Component */}
            <GetForm />
          </div>
        </div>
      )}
    </>
  );
};

export default CallToAction;