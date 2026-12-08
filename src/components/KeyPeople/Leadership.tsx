"use client";

import React from "react";
import Image from "next/image";
import CTA from "../Home/CallToAction";
import Sir from "../../../public/images/Sachin_Sir.jpg";
// import Rahul from "../../../public/images/Rahul_Sir.jpg";
import KeyImg from "../../../public/images/key-people.svg";
import {FaCheckCircle} from "react-icons/fa";
const Leadership = () => {
  return (
    <div className="min-h-screen bg-white">
      <main>
        <div className="min-h-[1024px] mt-14">
          {/* Hero Section */}
          <section className="relative bg-[#FFF4E7] py-12">
            <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-center justify-between gap-8">

              {/* Text Column */}
              <div className="w-full md:w-1/2 text-center md:text-left">
                <h1 className="text-xl md:text-3xl lg:text-5xl font-black text-gray-900 leading-snug">
                  <span className="text-[#F26422]">VISIONARIES INSPIRING </span><br />
                  <span className="text-[#2A3390] lg:whitespace-nowrap font-black">OUR FUTURE</span>
                </h1>
              </div>

              {/* Image Column */}
              <div className="w-full md:w-1/2 flex justify-center md:justify-end">
                <Image
                  src={KeyImg}
                  alt="Literacy Hero"
                  width={600}
                  height={600}
                  className="w-80 h-auto lg:mr-10"   // keep proportions
                  priority
                />
              </div>

            </div>
          </section>

          {/* Title */}
          <section className="flex items-center justify-center bg-white">
            <div className="text-center max-w-6xl px-6">
              <div className="p-8 lg:p-16">
                <h2 className="text-3xl lg:text-4xl font-bold text-[#2D3691] mb-4">
                  Meet Our Leadership Team
                </h2>
                <p className="w-full text-gray-700 text-lg">
                  At <span className="text-gray-900 font-bold">Solis Insurify IMF Pvt. Ltd.</span>, we are driven by a passionate team of leaders, each bringing a wealth of experience and knowledge to guide our mission of providing comprehensive insurance solutions.
                </p>
              </div>
            </div>
          </section>

          {/* Leadership Profiles */}
          <section className="max-w-7xl mx-auto px-4 space-y-16 pb-16">
            {/* Director */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg">
              <div className="flex flex-col md:flex-row text-left">
                <div className="lg:w-1/4 md:w-1/2 h-auto overflow-hidden">
                  <Image
                    src={Sir}
                    alt="Sachin Manchanda"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="lg:text-left p-8 md:w-2/3">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#2D3691]">Mr. Sachin Manchanda</h2>
                    <p className="text-xl text-[#F26422] font-medium">Chairman</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-gray-700 mb-4">
                      Mr. Sachin Manchanda is the visionary Director of <span className="text-gray-900 font-bold"> Solis Insurify IMF Pvt. Ltd.</span>, with over 30 years of experience in diverse sectors like technology, real estate, insurance and philanthropy.
                      Under his leadership, Solis Insurify has grown into a leading insurance broker, focusing on empowering underserved communities through education and innovative insurance solutions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#2D3691] mb-3">Key Skills & Expertise:</h3>
                    <ul className="text-left grid grid-cols-1 md:grid-cols-2 gap-2">
                      <li className="flex items-center text-gray-700">
                         <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        {/* <i className="fas fa-check-circle text-[#F26422] "></i> */}
                        Entrepreneurship
                      </li>
                      <li className="flex items-center text-gray-700">
                          <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        {/* <i className="fas fa-check-circle text-[#F26422] "></i> */}
                        Philanthropy & Community Service
                      </li>
                      <li className="flex items-center text-gray-700">
                        <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        Leadership in Insurance Education
                      </li>
                      <li className="flex items-center text-gray-700">
                        <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        Corporate Governance & Strategic Oversight
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Rahul Koul - CEO section commented out
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg">
              <div className="flex flex-col md:flex-row text-left">
                <div className="lg:w-1/4 md:w-1/2 h-auto overflow-hidden">
                  <Image
                    src={Rahul}
                    alt="Mr. Rahul Koul"
                    width={400}
                    height={400}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="lg:text-left p-8 md:w-2/3">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#2D3691]">Mr. Rahul Koul</h2>
                    <p className="text-xl text-[#F26422] font-medium">CEO & Principal Officer</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-gray-700 mb-4">
                      Mr. Rahul Koul is the CEO of <span className="text-gray-900 font-bold">Solis Insurify IMF Pvt. Ltd.</span>,
                      bringing extensive experience in business development, operations management and strategic alliances. He has successfully led companies like IRIBL and Turtlemint, contributing to their growth and success.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#2D3691] mb-3">Key Skills & Expertise:</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 ">
                      <li className="flex items-center text-gray-700">
                          <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        Strategic Alliances
                      </li>
                      <li className="flex items-center text-gray-700">
                        <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        Operations Management
                      </li>
                      <li className="flex items-center text-gray-700">
                        <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        Profit & Loss Management
                      </li>
                      <li className="flex items-center text-gray-700">
                        <FaCheckCircle className="text-[#F26422] mt-1 mr-3" />
                        C-suite Leadership
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            */}
          </section>

          {/* CTA Section */}
          <CTA />
        </div>
      </main>
    </div>
  );
};

export default Leadership;