// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import Header from './header';
import Footer from './footer';
import Sir from './assets/images/sirimg.jpg';
import Rahul from './assets/images/rahul.jpg';
import KeyImg from './assets/images/key.jpg';
import { Helmet } from 'react-helmet';
const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
     <Header/>
<Helmet>
        <title>Key-People-solis</title>
      </Helmet>
      {/* Page Content */}
      <main className=" ">
        <div className="min-h-[1024px] ">
          {/* Hero Section */}
       <section
         className="relative overflow-hidden w-full h-[250px] sm:h-[350px] md:h-[400px]"
         style={{
           backgroundImage: `url(${KeyImg})`,
           backgroundSize: 'cover',
           backgroundPosition: 'bottom',
           backgroundRepeat: 'no-repeat',
         }}
       >
       </section>
<section className="flex items-center justify-center bg-white">
  <div className="text-center max-w-6xl px-6">
    <div className="p-8 lg:p-16">
      <h1 className="text-3xl lg:text-4xl font-bold text-[#2D3691] mb-4">
        Meet Our Leadership Team
      </h1>
      <p className="w-full text-gray-700 text-lg">
        At Solis Insurify IMF Pvt. Ltd., we are driven by a passionate team of
        leaders, each bringing a wealth of experience and knowledge to guideour mission of providing comprehensive insurance solutions.
      </p>
    </div>
  </div>
</section>

          {/* Leadership Profiles */}
          <section className="max-w-7xl mx-auto px-4 space-y-16 pb-16">
            {/* Director */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/4 h-80 lg:h-auto overflow-hidden">
                  <img 
                    src={Sir} 
                    alt="Sachin Manchanda" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="lg:text-left p-8 lg:w-2/3">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#2D3691]">Sachin Manchanda</h2>
                    <p className="text-xl text-[#F26422] font-medium">Chairman</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-gray-700 mb-4">
                      Mr. Sachin Manchanda is the visionary Director of Solis
                      Insurify IMF Pvt. Ltd., with over 30 years of experience in diverse
                      sectors like technology, real estate, insurance, and philanthropy.
                      Under his leadership, Solis Insurify has grown into a leading
                      insurance broker, focusing on empowering underserved
                      communities through education and innovative insurance
                      solutions.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Key Skills & Expertise:</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Entrepreneurship
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Philanthropy & Community Service
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Leadership in Insurance Education
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Corporate Governance & Strategic Oversight
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* CEO */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg">
              <div className="flex flex-col lg:flex-row">
                <div className="lg:w-1/4 h-80 lg:h-auto overflow-hidden">
                  <img 
                    src={Rahul}
                    alt="Rahul Koul" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="lg:text-left p-8 lg:w-2/3">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#2D3691]">Rahul Koul</h2>
                    <p className="text-xl text-[#F26422] font-medium">CEO</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-gray-700 mb-4">
                      Mr. Rahul Koul is the CEO of Solis Insurify IMF Pvt. Ltd.,
                      bringing extensive experience in business development, operations
                      management, and strategic alliances. He has successfully led
                      companies like Iribl and Turtlemint, contributing to their growth
                      and success.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Key Skills & Expertise:</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Strategic Alliances
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Operations Management
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Profit & Loss Management
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        C-suite Leadership
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Advisor */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg ">
              <div className="flex flex-col lg:flex-row">
               <div className="lg:w-1/4 h-80 lg:h-auto overflow-hidden">
                  <img 
                    src={Rahul}
                    alt="Rahul Koul" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="lg:text-left p-8 lg:w-2/3">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-2xl lg:text-3xl font-bold text-[#2D3691]">Shoumitro Roy</h2>
                    <p className="text-xl text-[#F26422] font-medium">Advisor</p>
                  </div>
                  <div className="mb-6">
                    <p className="text-gray-700 mb-4">
                      Mr. Shoumitro Roy serves as an Advisor to Solis Insurify
                      IMF Pvt. Ltd., offering invaluable expertise in insurance, HR
                      consulting, financial consulting, and more. He has played a key
                      role in establishing companies like Aviva Life Insurance in India.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 mb-3">Key Skills & Expertise:</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Insurance Consulting
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        HR Consulting
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Financial & Business Consulting
                      </li>
                      <li className="flex items-center text-gray-700">
                        <i className="fas fa-check-circle text-[#F26422] mr-2"></i>
                        Political Consulting
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
           <section className="py-16 bg-[#2D3691] ">
        <div className=" px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">Connect With Our Leadership Team</h2>
            <p className="text-white/80 text-lg mb-8"> Interested in learning more about how our experienced leadership team can help address your insurance needs? 
                Reach out to schedule a consultation with one of our experts.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Contact Us</button>
              <button className="bg-white text-[#2D3691] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer"> Learn About Our Solutions</button>
            </div>
          </div>
        </div>
      </section>
        </div>
      </main>

      {/* Footer */}
      <Footer/>
    </div>
  );
};

export default App;
