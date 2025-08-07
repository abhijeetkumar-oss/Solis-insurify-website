"use client";

import React from "react";
import Image from "next/image";
import PosImage from "../../../public/images/posimg.png"; // Adjust path as per your project

const CTASection: React.FC = () => (
  <section className="py-6 bg-cover bg-center bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="max-w-3xl flex flex-col md:flex-row items-center mx-auto">
        {/* Left Side: Text and Button */}
        <div className="flex-1 lg:text-left">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#F26422] mb-6">
            Join India Largest
          </h2>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D3691] mb-6">
            POSP Network
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://dev.d1w5e7d5gihezd.amplifyapp.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="bg-[#F26422] text-start text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 whitespace-nowrap cursor-pointer">
                Become A POSP With Us
              </button>
            </a>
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
  </section>
);

export default CTASection;