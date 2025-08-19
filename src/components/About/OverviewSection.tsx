"use client";

import { Bold } from "lucide-react";
import React, { useState } from "react";
import {
  FaShieldAlt,
  FaUsers,
  FaLightbulb,
  FaHandsHelping,
  FaBullseye,
  FaEye,
} from "react-icons/fa";

const AboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-0 md:gap-32 lg:gap-44 items-start">
          {/* TABS & CONTENT */}
          <div className="lg:w-1/2">
            <div className="flex space-x-4 mb-8 border-b border-gray-200">
              {[
                { key: "overview", label: "Overview" },
                { key: "approach", label: "Our Approach" },
                { key: "mission", label: "Our Mission" },
                { key: "vision", label: "Our Vision" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2 text-sm sm:text-md lg:text-lg font-medium transition-colors duration-300 ${activeTab === tab.key
                      ? "text-[#2D3691] border-b-2 border-[#2D3691]"
                      : "text-gray-500 hover:text-[#2D3691]"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="space-y-8">
              {/* --- Overview Tab --- */}
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Who We Are</h2>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    At <span className="text-gray-900 font-bold">Solis Insurify IMF Pvt. Ltd.</span>, we believe in offering financial security to individuals, families and businesses through trusted insurance solutions. Founded with a commitment to helping you protect what matters most, we are dedicated to serving clients with transparency, integrity and an unwavering focus on their needs.
                  </p>
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaShieldAlt className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Trusted Protection</h3>
                      </div>
                      <p className="text-left text-gray-600">Safeguarding what matters most to you.</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaUsers className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Client First</h3>
                      </div>
                      <p className="text-left text-gray-600">Your needs drive our solutions.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* --- Approach Tab --- */}
              {activeTab === "approach" && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Our Approach</h2>
                  <p className=" text-lg text-gray-700 leading-relaxed mb-8">
                    At Solis Insurify IMF Pvt. Ltd., our approach is rooted in understanding before advising. We take time to listen, assess and guide you toward insurance solutions that truly fit your goals. By combining expertise with empathy, we ensure every recommendation is thoughtful, relevant and aligned with your interests.
                  </p>
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaLightbulb className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Personalized Guidance</h3>
                      </div>
                      <p className="text-left text-gray-600">Tailored solutions that match your life, not just your policy.</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaHandsHelping className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Transparent Advice</h3>
                      </div>
                      <p className="text-left text-gray-600">Clear, unbiased recommendations you can trust.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* --- Vision Tab --- */}
              {activeTab === "vision" && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Our Vision</h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-8">
                    Our vision is to be the most trusted insurance facilitator, empowering every individual and business to make informed and confident protection choices. We strive to simplify insurance, ensure accessibility and build lasting relationships through service excellence and expert guidance.
                  </p>
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaBullseye className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Empowered Choices</h3>
                      </div>
                      <p className="text-left text-gray-600">Helping you make smarter, stress-free insurance decisions.</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaEye className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Future-Oriented</h3>
                      </div>
                      <p className="text-left text-gray-600">Building long-term security for generations to come.</p>
                    </div>
                  </div>
                </div>
              )}

              {/* --- Mission Tab --- */}
              {activeTab === "mission" && (
                <div className="space-y-6">
                  <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Our Mission</h2>
                  <p className="text-lg text-gray-700 leading-relaxed mb-8">
                    At Solis Insurify IMF Pvt. Ltd., our mission is to empower every individual and business with the confidence that comes from being well-protected. We strive to simplify insurance by offering personalised, reliable and accessible solutions — always driven by ethics, efficiency and a commitment to long-term trust.
                  </p>
                  <div className="space-y-6">
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaShieldAlt className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Empowering Protection</h3>
                      </div>
                      <p className="text-left text-gray-600"> Insurance that supports your goals, not just covers risks.</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-xl">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                          <FaBullseye className="text-[#2D3691] text-xl" />
                        </div>
                        <h3 className="font-bold text-gray-700">Driven by Purpose</h3>
                      </div>
                      <p className="text-left text-gray-600">Guided by service, built on trust.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* IMAGE SECTION */}
          <div className="lg:w-1/3 mt-24 md:mt-2 w-full">
            <div className="relative">
              <div className="absolute -inset-4 rounded-xl transform rotate-3"></div>
              <div className="relative rounded-xl overflow-hidden shadow-lg">
                <img
                  src="https://readdy.ai/api/search-image?query=Modern%20corporate%20office%20interior%20with%20diverse%20team%20of%20insurance%20professionals%20collaborating%20in%20an%20open%20workspace.%20Contemporary%20design%20with%20glass%20walls%2C%20natural%20lighting%2C%20and%20subtle%20blue%20accents%20matching%20company%20branding.%20The%20scene%20shows%20digital%20displays%20and%20interactive%20technology%20integration%2C%20representing%20innovation%20in%20insurance%20solutions.&width=600&height=700&seq=aboutus2&orientation=portrait"
                  alt="Solis Insurify Team"
                  className="w-full h-72 md:h-[420px] lg:h-auto  md:w-full lg:object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;