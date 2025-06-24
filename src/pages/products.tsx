// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { Link } from "react-router-dom";
import ServiceImg from '../assets/images/services.jpg'; // Adjust the path as necessary
import { Helmet } from 'react-helmet';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('health');

  return (
    <div className="min-h-screen bg-white">
<Helmet>
        <title>Product-Services - solis</title>
      </Helmet>
      {/* Hero Section */}
      <section className="relative pt-20 overflow-hidden" style={{
              backgroundImage: `url(${ServiceImg})`,
             backgroundSize: 'cover',
             backgroundPosition: 'bottom',
             height: '400px'
           }}>
             
           </section>
         <div className="container mx-auto px-6 mt-12">
          <div className="text-center mb-2">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Insurance Products</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">At Solis Insurify IMF Pvt. Ltd., we offer a range of comprehensive insurance products designed to meet the diverse needs of individuals, families, and businesses.</p>
          </div>
          </div>
       
      {/* Insurance Categories Tabs */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
         <div className="flex justify-center mb-12">
  <div className="inline-flex bg-gray-100 p-1 rounded-lg flex-wrap justify-center gap-2 sm:gap-0">
    <button
      onClick={() => setActiveTab('health')}
      className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-300 text-sm sm:text-base ${
        activeTab === 'health'
          ? 'bg-white shadow-md text-[#2D3691]'
          : 'text-gray-600 hover:bg-gray-200'
      } cursor-pointer whitespace-nowrap`}
    >
      Health Insurance
    </button>
    <button
      onClick={() => setActiveTab('life')}
      className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-300 text-sm sm:text-base ${
        activeTab === 'life'
          ? 'bg-white shadow-md text-[#2D3691]'
          : 'text-gray-600 hover:bg-gray-200'
      } cursor-pointer whitespace-nowrap`}
    >
      Life Insurance
    </button>
    <button
      onClick={() => setActiveTab('other')}
      className={`px-3 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-colors duration-300 text-sm sm:text-base ${
        activeTab === 'other'
          ? 'bg-white shadow-md text-[#2D3691]'
          : 'text-gray-600 hover:bg-gray-200'
      } cursor-pointer whitespace-nowrap`}
    >
      Other Insurance
    </button>
  </div>
</div>


          {/* Health Insurance Products */}
          {activeTab === 'health' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520of%2520a%2520modern%2520hospital%2520or%2520healthcare%2520facility%2520with%2520medical%2520professionals%2520in%2520a%2520clean%2520environment.%2520The%2520image%2520represents%2520mediclaim%2520policy%2520coverage%2520for%2520hospitalization.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520healthcare%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=mediclaim&orientation=portrait" 
                      alt="Mediclaim Policy" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-hospital text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Mediclaim Policy</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Covers hospitalization expenses for individuals and families, ensuring access to quality healthcare. Our mediclaim policies provide comprehensive coverage for pre and post hospitalization expenses, day care procedures, and more.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Cashless treatment at network hospitals</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for pre-existing diseases</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">No medical check-up up to a certain age</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520a%2520healthcare%2520professional%2520consulting%2520with%2520a%2520patient%252C%2520representing%2520super%2520top-up%2520health%2520insurance%2520coverage.%2520The%2520scene%2520depicts%2520additional%2520medical%2520coverage%2520beyond%2520basic%2520insurance.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520healthcare%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=topup&orientation=portrait" 
                      alt="Super Top-Up Plan" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-plus-circle text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Super Top-Up Plan</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Offers extra coverage over and above your existing health insurance policy for major medical expenses. These plans activate once your base insurance coverage is exhausted, providing an additional safety net.</p>
                    <div className="space-y-3 mb-6 text-left">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">High sum insured at affordable premiums</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for multiple hospitalizations</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Family floater options available</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>
{/* 
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520depicting%2520a%2520doctor%2520consulting%2520with%2520a%2520patient%2520about%2520serious%2520health%2520conditions%252C%2520representing%2520critical%2520illness%2520insurance.%2520The%2520scene%2520conveys%2520support%2520during%2520major%2520health%2520challenges.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520healthcare%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=critical&orientation=portrait" 
                      alt="Critical Illness Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-heartbeat text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Critical Illness Insurance</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Provides a lump sum benefit in the event of a diagnosis of life-threatening illnesses like cancer or heart disease. This financial support helps manage treatment costs and maintain your lifestyle during recovery.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for up to 30+ critical illnesses</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">One-time lump sum payout</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">No restrictions on usage of funds</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div> */}

              {/* <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520of%2520travelers%2520with%2520luggage%2520at%2520an%2520airport%2520or%2520international%2520destination%252C%2520representing%2520travel%2520insurance%2520coverage.%2520The%2520scene%2520depicts%2520security%2520and%2520protection%2520while%2520traveling.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520travel%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=travel&orientation=portrait" 
                      alt="Travel Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-plane text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Travel Insurance</h3>
                    </div>
                    <p className=" text-justify text-gray-600 mb-6">Comprehensive coverage for medical emergencies, trip cancellations, lost baggage, and more during international or domestic travel. Enjoy your journey with complete peace of mind.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">24/7 emergency assistance worldwide</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for medical expenses abroad</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Trip cancellation and interruption benefits</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div> */}
            </div>
          )}

          {/* Life Insurance Products */}
          {activeTab === 'life' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520of%2520a%2520family%2520looking%2520secure%2520and%2520protected%252C%2520representing%2520term%2520life%2520insurance.%2520The%2520scene%2520conveys%2520financial%2520security%2520and%2520family%2520protection.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520life%2520insurance%2520theme.%2520High-quality%2520professional%2520photography%2520showing%2520peace%2520of%2520mind.&width=500&height=600&seq=term&orientation=portrait" 
                      alt="Term Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-shield-alt text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Term Insurance</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Offers affordable coverage to secure your family's financial future in case of an untimely demise. Term insurance provides high coverage at low premiums for a specified period.</p>
                    <div className="text-left space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">High sum assured at affordable premiums</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Additional riders for enhanced protection</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Tax benefits under Section 80C</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520financial%2520growth%2520and%2520security%252C%2520representing%2520endowment%2520insurance%2520plans.%2520The%2520scene%2520depicts%2520savings%2520and%2520investment%2520growth%2520combined%2520with%2520protection.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520financial%2520planning%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=endowment&orientation=portrait" 
                      alt="Endowment Plans" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-piggy-bank text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Endowment Plans</h3>
                    </div>
                    <p className=" text-justify text-gray-600 mb-6">Combines insurance with savings to provide you with both protection and an opportunity to accumulate wealth. These plans help you meet your long-term financial goals while ensuring protection.</p>
                    <div className="text-left space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Guaranteed returns at maturity</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Life cover throughout the policy term</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Bonus accumulation options</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520investment%2520growth%2520and%2520financial%2520planning%252C%2520representing%2520Unit%2520Linked%2520Insurance%2520Plans.%2520The%2520scene%2520depicts%2520market-linked%2520investments%2520with%2520insurance%2520protection.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520investment%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=ulip&orientation=portrait" 
                      alt="Unit Linked Insurance Plans" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-chart-line text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Unit Linked Insurance Plans</h3>
                    </div>
                    <p className=" text-justify text-gray-600 mb-6">Offers a dual benefit of life coverage along with an investment opportunity, allowing wealth-building for your future. ULIPs provide the flexibility to choose your investment strategy.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Market-linked returns potential</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Flexibility to switch between funds</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Partial withdrawal options</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>
               <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520investment%2520growth%2520and%2520financial%2520planning%252C%2520representing%2520Unit%2520Linked%2520Insurance%2520Plans.%2520The%2520scene%2520depicts%2520market-linked%2520investments%2520with%2520insurance%2520protection.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520investment%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=ulip&orientation=portrait" 
                      alt="Unit Linked Insurance Plans" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-chart-line text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Child Insurance Plans</h3>
                    </div>
                    <p className=" text-justify text-gray-600 mb-6">Offers a dual benefit of life coverage along with an investment opportunity, allowing wealth-building for your future. ULIPs provide the flexibility to choose your investment strategy.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Market-linked returns potential</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Flexibility to switch between funds</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Partial withdrawal options</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520of%2520a%2520happy%2520senior%2520couple%2520enjoying%2520retirement%252C%2520representing%2520pension%2520plans.%2520The%2520scene%2520depicts%2520financial%2520security%2520and%2520peace%2520of%2520mind%2520in%2520retirement.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520retirement%2520planning%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=pension&orientation=portrait" 
                      alt="Pension Plans" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-hand-holding-usd text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Pension Plans</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Provides a steady income after retirement, ensuring you live your post-working years with financial peace of mind. Our pension plans help you build a corpus for your retirement years.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Regular income post retirement</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Vesting age flexibility</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Option to receive lump sum or annuity</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Insurance Products */}
          {activeTab === 'other' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520fire%2520safety%2520and%2520property%2520protection%252C%2520representing%2520fire%2520insurance.%2520The%2520scene%2520depicts%2520a%2520secure%2520property%2520with%2520fire%2520safety%2520measures.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520property%2520protection%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=fire&orientation=portrait" 
                      alt="Fire Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-fire text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Fire Insurance</h3>
                    </div>
                    <p className=" text-justify text-gray-600 mb-6">Protects against damages caused by fire and related perils, covering your property and assets. Our fire insurance policies provide comprehensive protection for both residential and commercial properties.</p>
                    <div className="text-left space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for building structure and contents</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Protection against allied perils</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Add-on covers for additional protection</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520home%2520security%2520and%2520protection%2520against%2520theft%252C%2520representing%2520burglary%2520insurance.%2520The%2520scene%2520depicts%2520a%2520secure%2520home%2520with%2520security%2520measures.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520property%2520protection%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=burglary&orientation=portrait" 
                      alt="Burglary Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-lock text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Burglary Insurance</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Safeguards against losses caused by theft or burglary, ensuring your belongings are covered. Our burglary insurance provides financial protection for your valuable possessions.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for theft and housebreaking</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Protection for valuables and assets</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for damage during theft</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520cargo%2520shipping%2520and%2520logistics%252C%2520representing%2520marine%2520insurance.%2520The%2520scene%2520depicts%2520secure%2520transportation%2520of%2520goods%2520by%2520sea%2520or%2520air.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520shipping%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=marine&orientation=portrait" 
                      alt="Marine Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-ship text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Marine Insurance</h3>
                    </div>
                    <p className="text-justify text-gray-600 mb-6">Covers risks related to goods in transit, providing protection from theft, damage, or loss during shipping and transportation. Our marine insurance ensures your cargo reaches its destination safely.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for goods in transit</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Protection against natural calamities</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for all modes of transport</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="flex flex-col md:flex-row">
                  <div className="md:w-2/5 h-64 md:h-auto overflow-hidden">
                    <img 
                      src="https://readdy.ai/api/search-image?query=Professional%2520image%2520showing%2520business%2520professionals%2520in%2520a%2520meeting%2520or%2520consultation%252C%2520representing%2520liability%2520insurance.%2520The%2520scene%2520depicts%2520protection%2520against%2520legal%2520claims.%2520Clean%2520minimalist%2520background%2520with%2520soft%2520blue%2520tones%2520consistent%2520with%2520business%2520protection%2520and%2520insurance%2520theme.%2520High-quality%2520professional%2520photography.&width=500&height=600&seq=liability&orientation=portrait" 
                      alt="Liability Insurance" 
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="md:w-3/5 p-6 md:p-8">
                    <div className="flex items-center mb-4">
                      <i className="fas fa-gavel text-[#F26422] text-2xl mr-3"></i>
                      <h3 className="text-2xl font-bold text-gray-800">Liability Insurance</h3>
                    </div>
                    <p className=" text-justify text-gray-600 mb-6">Protects against third-party claims arising from accidents, negligence, or other legal liabilities. Our liability insurance shields you from financial losses due to legal claims.</p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Protection against legal expenses</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Coverage for third-party damages</span>
                      </div>
                      <div className="flex items-start">
                        <i className="fas fa-check-circle text-green-500 mt-1 mr-3"></i>
                        <span className="text-gray-700">Professional indemnity options</span>
                      </div>
                    </div>
                    <button className="bg-[#2D3691] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#232a70] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More</button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We're committed to providing exceptional service and tailored insurance solutions that meet your unique needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
                <i className="fas fa-shield-alt text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Comprehensive Coverage</h3>
              <p className="text-gray-600 text-center">Our insurance policies provide extensive protection, ensuring all your needs are covered under one roof.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
                <i className="fas fa-building text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Top Insurance Providers</h3>
              <p className="text-gray-600 text-center">We partner with leading insurance companies to offer you the best policies at competitive rates.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
                <i className="fas fa-user-tie text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Expert Guidance</h3>
              <p className="text-gray-600 text-center">Our team of experienced professionals provides personalized advice to help you make informed decisions.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6 mx-auto">
                <i className="fas fa-hand-holding-usd text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">Affordable Plans</h3>
              <p className="text-gray-600 text-center">We offer cost-effective insurance solutions that provide maximum value without compromising on coverage.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
             <div className="container mx-auto px-6">
               <div className="max-w-4xl mx-auto text-center">
                 <h2 className="text-3xl font-bold text-black mb-6">Ready to Simplify Your Insurance Search?</h2>
                 <p className="text-black/80 text-lg mb-8">Get in touch with our insurance experts today and discover how we can help protect what matters most to you.</p>
                 <div className="flex flex-col sm:flex-row justify-center gap-4">
                   <button className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Get a Free Quote</button>
                 <Link
       to="/contact-us"
       className="bg-white text-[#F26422] px-8 py-3 border border-[#F26422] rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer"
     >
       Consult with an Advisor
     </Link>
                 </div>
               </div>
             </div>
           </section>
      <div>
</div>
    </div>
  );
};

export default App;
