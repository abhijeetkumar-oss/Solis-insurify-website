"use client";
import { FaShieldAlt, FaBuilding, FaUserTie, FaHandHoldingUsd } from "react-icons/fa";

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Why Choose Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We&apos;re committed to providing exceptional service and tailored insurance solutions that meet your unique needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
              <FaShieldAlt className="text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">
              Comprehensive Coverage
            </h3>
            <p className="text-gray-600 text-center">
              Our insurance policies provide extensive protection, ensuring all your needs are covered under one roof.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
              <FaBuilding className="text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">
              Top Insurance Providers
            </h3>
            <p className="text-gray-600 text-center">
              We partner with leading insurance companies to offer you the best policies at competitive rates.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
              <FaUserTie className="text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">
              Expert Guidance
            </h3>
            <p className="text-gray-600 text-center">
              Our team of experienced professionals provides personalized advice to help you make informed decisions.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
              <FaHandHoldingUsd className="text-3xl" />
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-4 text-center">
              Affordable Plans
            </h3>
            <p className="text-gray-600 text-center">
              We offer cost-effective insurance solutions that provide maximum value without compromising on coverage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}