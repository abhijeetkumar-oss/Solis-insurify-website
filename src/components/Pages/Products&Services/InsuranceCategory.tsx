"use client";
import Image from "next/image";
import { useState } from "react";
import { FaHospital, FaPlusCircle, FaCheckCircle, FaShieldAlt, FaPiggyBank, FaChartLine, FaChild, FaHandHoldingUsd, FaFire, FaShip, FaGavel } from "react-icons/fa";
import Link from "next/link";

import Term from "../../../../public/images/term.jpg";
import Endowment from "../../../../public/images/endoment.jpg";
import Unit from "../../../../public/images/unit.jpg";
import Child from "../../../../public/images/child.jpg";
import Fire from "../../../../public/images/firei.png";
import Burg from "../../../../public/images/burglary.png";

export default function InsuranceTabsSection() {
  const [activeTab, setActiveTab] = useState("health");

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-100 p-1 rounded-lg flex-wrap justify-center gap-2 sm:gap-0">
            <button
              onClick={() => setActiveTab("life")}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-300 text-sm sm:text-base ${
                activeTab === "life"
                  ? "bg-white shadow-md text-[#2D3691]"
                  : "text-gray-600 hover:bg-gray-200"
              } cursor-pointer lg:whitespace-nowrap`}
            >
              Life Insurance
            </button>
            <button
              onClick={() => setActiveTab("health")}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-300 text-sm sm:text-base ${
                activeTab === "health"
                  ? "bg-white shadow-md text-[#2D3691]"
                  : "text-gray-600 hover:bg-gray-200"
              } cursor-pointer lg:whitespace-nowrap`}
            >
              Health Insurance
            </button>
            <button
              onClick={() => setActiveTab("other")}
              className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-300 text-sm sm:text-base ${
                activeTab === "other"
                  ? "bg-white shadow-md text-[#2D3691]"
                  : "text-gray-600 hover:bg-gray-200"
              } cursor-pointer lg:whitespace-nowrap`}
            >
              Other Insurance
            </button>
          </div>
        </div>

        {/* Health Insurance Products */}
        {/* Rendered always, hidden by class, so every product link stays crawlable */}
        <div className={`grid grid-cols-1 xl:grid-cols-2 gap-8 ${activeTab === "health" ? "" : "hidden"}`}>
            {/* Mediclaim Policy */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <Image
                    src="https://readdy.ai/api/search-image?query=Professional%2520image%2520of%2520a%2520modern%2520hospital%2520or%2520healthcare%2520facility%2520with%2520medical%2520professionals%2520in%2520a%2520clean%2520environment.%2520The%2520image%2520represents%2520mediclaim%2520policy%2520coverage%2520for%2520hospitalization.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520healthcare%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=mediclaim&orientation=portrait"
                    alt="Mediclaim Policy"
                    fill
                    className="object-cover object-top"
                    unoptimized
                  />
                </div>
                <div className="md:w-3/5 p-6 md:p-8">
                  <div className="flex items-center mb-4">
                    <FaHospital className="text-[#F26422] text-2xl mr-3" />
                    <h3 className="text-2xl font-bold text-gray-700">Mediclaim Policy</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-6">
                    Covers hospitalization expenses for individuals and families, ensuring access to quality healthcare. Our mediclaim policies provide comprehensive coverage for pre and post hospitalization expenses, day care procedures and more.
                  </p>
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">Cashless treatment at network hospitals</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">Coverage for pre-existing diseases</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">No medical check-up up to a certain age</span>
                    </div>
                  </div>
                  <Link href="/health-insurance" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Mediclaim Policies</Link>
                </div>
              </div>
            </div>
            {/* Super Top-Up Plan */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <Image
                    src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520a%2520healthcare%2520professional%2520consulting%2520with%2520a%2520patient%252C%2520representing%2520super%2520top-up%2520health%2520insurance%2520coverage.%2520The%2520scene%2520depicts%2520additional%2520medical%2520coverage%2520beyond%2520basic%2520insurance.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520healthcare%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=topup&orientation=portrait"
                    alt="Super Top-Up Plan"
                    fill
                    className="object-cover object-top"
                    unoptimized
                  />
                </div>
                <div className="md:w-3/5 p-6 md:p-8">
                  <div className="flex items-center mb-4">
                    <FaPlusCircle className="text-[#F26422] text-2xl mr-3" />
                    <h3 className="text-2xl font-bold text-gray-700">Super Top-Up Plan</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-6">
                    Offers extra coverage over and above your existing health insurance policy for major medical expenses. These plans activate once your base insurance coverage is exhausted, providing an additional safety net.
                  </p>
                  <div className="space-y-3 mb-6 text-left">
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-gray-700">High sum insured at affordable premiums</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-gray-700">Coverage for multiple hospitalizations</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-gray-700">Family floater options available</span>
                    </div>
                  </div>
                  <Link href="/health-insurance" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Super Top-Up Health Plans</Link>
                </div>
              </div>
            </div>
          </div>


        {/* Life Insurance Products */}
        {/* Rendered always, hidden by class, so every product link stays crawlable */}
        <div className={`grid grid-cols-1 xl:grid-cols-2 gap-8 ${activeTab === "life" ? "" : "hidden"}`}>
            {/* Example Card */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <Image src={Term} alt="Term Insurance" fill className="object-cover object-top" />
                </div>
                <div className="md:w-3/5 p-6 md:p-8">
                  <div className="flex items-center mb-4">
                    <FaShieldAlt className="text-[#F26422] text-2xl mr-3" />
                    <h3 className="text-2xl font-bold text-gray-700">Term Insurance</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-6">
                    Offers affordable coverage to secure your family&apos;s financial future in case of an untimely demise. Term insurance provides high coverage at low premiums for a specified period.
                  </p>
                  <div className="text-left space-y-3 mb-6">
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">High sum assured at affordable premiums</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-gray-700">Additional riders for enhanced protection</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-gray-700">Tax benefits under Section 80C</span>
                    </div>
                  </div>
                  <Link href="/life-insurance/term-plan" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Term Insurance</Link>
                </div>
              </div>
            </div>
            {/* Endowment Plans */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image src={Endowment} alt="Endowment Plans" fill className="object-cover object-top" />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaPiggyBank className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Endowment Plans</h3>
      </div>
      <p className=" text-justify text-gray-600 mb-6">
        Combines insurance with savings to provide you with both protection and an opportunity to accumulate wealth. These plans help you meet your long-term financial goals while ensuring protection.
      </p>
      <div className="text-left space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-gray-700">Guaranteed returns at maturity</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-gray-700">Life cover throughout the policy term</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-gray-700">Bonus accumulation options</span>
        </div>
      </div>
      <Link href="/life-insurance" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Endowment Plans</Link>
    </div>
  </div>
</div>

{/* Unit Linked Insurance Plans */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image src={Unit} alt="Unit Linked Insurance Plans" fill className="object-cover object-top" />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaChartLine className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Unit Linked Insurance Plans</h3>
      </div>
      <p className=" text-justify text-gray-600 mb-6">
        Offers a dual benefit of life coverage along with an investment opportunity, allowing wealth-building for your future. ULIPs provide the flexibility to choose your investment strategy.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Market-linked returns potential</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className=" text-left text-gray-700">Flexibility to switch between funds</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Partial withdrawal options</span>
        </div>
      </div>
      <Link href="/life-insurance/ulip" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Unit Linked Insurance Plans</Link>
    </div>
  </div>
</div>

{/* Child Insurance Plans */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image src={Child} alt="Child Insurance Plans" fill className="object-cover object-top" />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaChild className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Child Insurance Plans</h3>
      </div>
      <p className=" text-justify text-gray-600 mb-6">
        Offers a dual benefit of life coverage along with an investment opportunity, allowing wealth-building for your future. ULIPs provide the flexibility to choose your investment strategy.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Market-linked returns potential</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Flexibility to switch between funds</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Partial withdrawal options</span>
        </div>
      </div>
      <Link href="/life-insurance/child-plan" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Child Insurance Plans</Link>
    </div>
  </div>
</div>

{/* Pension Plans */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image
        src="https://readdy.ai/api/search-image?query=Professional%2520image%2520of%2520a%2520happy%2520senior%2520couple%2520enjoying%2520retirement%252C%2520representing%2520pension%2520plans.%2520The%2520scene%2520depicts%2520financial%2520security%2520and%2520peace%2520of%2520mind%2520in%2520retirement.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520retirement%2520planning%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=pension&orientation=portrait"
        alt="Pension Plans"
        fill
        className="object-cover object-top"
        unoptimized
      />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaHandHoldingUsd className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Pension Plans</h3>
      </div>
      <p className="text-justify text-gray-600 mb-6">
        Provides a steady income after retirement, ensuring you live your post-working years with financial peace of mind. Our pension plans help you build a corpus for your retirement years.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Regular income post retirement</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Vesting age flexibility</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Option to receive lump sum or annuity</span>
        </div>
      </div>
      <Link href="/life-insurance/retirement-plan" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Pension Plans</Link>
    </div>
  </div>
</div>

          </div>


        {/* Other Insurance Products */}
        {/* Rendered always, hidden by class, so every product link stays crawlable */}
        <div className={`grid grid-cols-1 xl:grid-cols-2 gap-8 ${activeTab === "other" ? "" : "hidden"}`}>
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
                  <Image src={Fire} alt="Fire Insurance" fill className="object-cover object-top" />
                </div>
                <div className="md:w-3/5 p-6 md:p-8">
                  <div className="flex items-center mb-4">
                    <FaFire className="text-[#F26422] text-2xl mr-3" />
                    <h3 className="text-2xl font-bold text-gray-700">Fire Insurance</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-6">
                    Protects against damages caused by fire and related perils, covering your property and assets. Our fire insurance policies provide comprehensive protection for both residential and commercial properties.
                  </p>
                  <div className="text-left space-y-3 mb-6">
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">Coverage for building structure and contents</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">Protection against allied perils</span>
                    </div>
                    <div className="flex items-start">
                      <FaCheckCircle className="text-green-500 mt-1 mr-3" />
                      <span className="text-left text-gray-700">Add-on covers for additional protection</span>
                    </div>
                  </div>
                  <Link href="/fire-insurance" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Fire Insurance</Link>
                </div>
              </div>
            </div>
            {/* Burglary Insurance */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image src={Burg} alt="Burglary Insurance" fill className="object-cover object-top" />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaShip className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Burglary Insurance</h3>
      </div>
      <p className="text-justify text-gray-600 mb-6">
        Safeguards against losses caused by theft or burglary, ensuring your belongings are covered. Our burglary insurance provides financial protection for your valuable possessions.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Coverage for theft and housebreaking</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Protection for valuables and assets</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Coverage for damage during theft</span>
        </div>
      </div>
      <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Learn More</button>
    </div>
  </div>
</div>

{/* Marine Insurance */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image
        src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520cargo%2520shipping%2520and%2520logistics%252C%2520representing%2520marine%2520insurance.%2520The%2520scene%2520depicts%2520secure%2520transportation%2520of%2520goods%2520by%2520sea%2520or%2520air.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520shipping%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=marine&orientation=portrait"
        alt="Marine Insurance"
        fill
        className="object-cover object-top"
        unoptimized
      />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaShip className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Marine Insurance</h3>
      </div>
      <p className="text-justify text-gray-600 mb-6">
        Covers risks related to goods in transit, providing protection from theft, damage or loss during shipping and transportation. Our marine insurance ensures your cargo reaches its destination safely.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Coverage for goods in transit</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Protection against natural calamities</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Coverage for all modes of transport</span>
        </div>
      </div>
      <Link href="/marine-insurance" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Marine Insurance</Link>
    </div>
  </div>
</div>

{/* Liability Insurance */}
<div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
  <div className="flex flex-col md:flex-row">
    <div className="md:w-2/5 h-64 md:h-auto overflow-hidden relative">
      <Image
        src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520business%2520professionals%2520in%2520a%2520meeting%2520or%2520consultation%252C%2520representing%2520liability%2520insurance.%2520The%2520scene%2520depicts%2520protection%2520against%2520legal%2520claims.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520business%2520protection%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=liability&orientation=portrait"
        alt="Liability Insurance"
        fill
        className="object-cover object-top"
        unoptimized
      />
    </div>
    <div className="md:w-3/5 p-6 md:p-8">
      <div className="flex items-center mb-4">
        <FaGavel className="text-[#F26422] text-2xl mr-3" />
        <h3 className="text-2xl font-bold text-gray-700">Liability Insurance</h3>
      </div>
      <p className=" text-justify text-gray-600 mb-6">
        Protects against third-party claims arising from accidents, negligence or other legal liabilities. Our liability insurance shields you from financial losses due to legal claims.
      </p>
      <div className="space-y-3 mb-6">
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Protection against legal expenses</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Coverage for third-party damages</span>
        </div>
        <div className="flex items-start">
          <FaCheckCircle className="text-green-500 mt-1 mr-3" />
          <span className="text-left text-gray-700">Professional indemnity options</span>
        </div>
      </div>
      <Link href="/public-liability-insurance" className="inline-block bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer">Explore Liability Insurance</Link>
    </div>
  </div>
</div>

          </div>

      </div>
    </section>
  );
}