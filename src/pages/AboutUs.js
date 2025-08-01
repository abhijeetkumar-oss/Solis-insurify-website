// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Rahul from '../assets/images/rahull.png'; // Assuming you have an image named rahul.jpg in the assets/images folder
import CTA from '../component/Cta';
import Sudheer from '../assets/images/sudheer.png';

const AnimatedCounter = ({ end, duration = 2000, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return (
    <span>{prefix}{count}{suffix}</span>
  );
};

const App = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // 1. Define your team data
  const teamData = [
    {
      name: "Rahul Kaul",
      role: "CEO & Principal Officer",
      description: "Rahul ensures our operations run smoothly and efficiently, with a focus on exceptional client service.",
      image: Rahul,
    },
    {
      name: "Muskan Malik",
      role: "Human Resources Specialist",
      description: "Muskan oversees our financial strategies, ensuring we deliver value to both clients and stakeholders.",
      image: Rahul,
    },
    {
      name: "Neeraj Shisodia",
      role: "Chief Marketing Officer",
      description: "Neeraj drives brand strategy and growth through creative and data-driven marketing initiatives.",
      image: Sudheer,
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>About-us - solis</title>
      </Helmet>
      {/* Hero Section */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D3691]/5 to-transparent"></div>
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Modern%20abstract%20geometric%20pattern%20with%20subtle%20blue%20and%20orange%20gradient%20shapes%20creating%20a%20professional%20corporate%20background.%20Clean%20minimalist%20design%20with%20flowing%20curves%20and%20soft%20transitions.%20The%20composition%20suggests%20trust%2C%20innovation%2C%20and%20forward%20thinking%20in%20the%20insurance%20industry.%20Light%20and%20airy%20feel%20with%20professional%20sophistication.&width=1440&height=400&seq=hero-bg1&orientation=landscape"
            alt="Background Pattern"
            className="w-full h-full object-cover opacity-10"
          />
        </div>
        <div className="container relative mx-auto px-6">
          <div className="flex flex-col items-center text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-[#2D3691] mb-6">About Us</h1>
            <div className="w-24 h-1 bg-[#F26422] mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mb-12">Learn about our mission, vision, and the values that drive us to provide exceptional insurance solutions.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#2D3691] mb-2">
                  <AnimatedCounter end={30} suffix="+" />
                </h3>
                <p className="text-gray-600">Years Experience</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#2D3691] mb-2">
                  <AnimatedCounter end={50000} suffix="+" />
                </h3>
                <p className="text-gray-600">Happy Clients</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#2D3691] mb-2">
                  <AnimatedCounter end={98} suffix="%" />
                </h3>
                <p className="text-gray-600">Client Satisfaction</p>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-[#2D3691] mb-2">
                  <AnimatedCounter end={50} prefix="₹" suffix="Cr+" />
                </h3>
                <p className="text-gray-600">Claims Settled</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* About Section with Tabs */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-0 md:gap-32 lg:gap-44 items-start">
            <div className="lg:w-1/2">
              <div className="flex space-x-4 mb-8 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2  text-sm sm:text-md lg:text-lg font-medium transition-colors duration-300 ${
                    activeTab === 'overview'
                      ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
                      : 'text-gray-500 hover:text-[#2D3691]'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('approach')}
                  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2  text-sm sm:text-md lg:text-lg font-medium transition-colors duration-300 ${
                    activeTab === 'approach'
                      ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
                      : 'text-gray-500 hover:text-[#2D3691]'
                  }`}
                >
                  Our Approach
                </button>
                <button
                  onClick={() => setActiveTab('vision')}
                  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2  text-sm sm:text-md lg:text-lg  font-medium transition-colors duration-300 ${
                    activeTab === 'vision'
                      ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
                      : 'text-gray-500 hover:text-[#2D3691]'
                  }`}
                >
                  Our Vision
                </button>
                <button
                  onClick={() => setActiveTab('mission')}
                  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2  text-sm sm:text-md lg:text-lg  font-medium transition-colors duration-300 ${
                    activeTab === 'mission'
                      ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
                      : 'text-gray-500 hover:text-[#2D3691]'
                  }`}
                >
                  Our Mission
                </button>
              </div>

              <div className="space-y-8 text-left">
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Who We Are</h2>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      At Solis Insurify IMF Pvt. Ltd., we believe in offering financial security to individuals, families, and businesses through trusted insurance solutions. Founded with a commitment to helping you protect what matters most, we are dedicated to serving clients with integrity, transparency, and an unwavering focus on their needs.
                    </p>
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-shield-alt  text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Trusted Protection</h3>
                        </div>
                        <p className="text-left text-gray-600">Safe guarding what matters most to you.</p>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-users text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Client First</h3>
                        </div>
                        <p className="text-left text-gray-600">Your needs drive our solutions.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'approach' && (
                  <div className="space-y-6">
                    <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Our Approach</h2>
                    <p className=" text-lg text-gray-700 leading-relaxed mb-8">
                      At Solis Insurify IMF Pvt. Ltd., our approach is rooted in understanding before advising. We take the time to listen, assess, and guide you toward insurance solutions that truly fit your goals. By combining expertise with empathy, we ensure every recommendation is thoughtful, relevant, and aligned with your best interests.
                    </p>
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-lightbulb text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Personalized Guidance</h3>
                        </div>
                        <p className="text-left text-gray-600">Tailored solutions that match your life, not just your policy.</p>
                      </div>
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-hands-helping text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Transparent Advice</h3>
                        </div>
                        <p className="text-left text-gray-600">Clear, unbiased recommendations you can trust.</p>
                      </div>
                    </div>
                  </div>
                )}
                {activeTab === 'vision' && (
                  <div className="space-y-6">
                    <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Our Vision</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                      Our vision is to be the most trusted insurance facilitator, empowering every individual and business to make informed and confident protection choices. We strive to simplify insurance, ensure accessibility, and build lasting relationships through service excellence and expert guidance.
                    </p>
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-bullseye text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Empowered Choices</h3>
                        </div>
                        <p className="text-left text-gray-600">Helping you make smarter, stress-free insurance decisions.</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-eye text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Future-Focused</h3>
                        </div>
                        <p className="text-left text-gray-600">Building long-term security for generations to come.</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'mission' && (
                  <div className="space-y-6">
                    <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Our Mission</h2>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                      At Solis Insurify IMF Pvt. Ltd., our mission is to empower every individual and business with the confidence that comes from being well-protected. We strive to simplify insurance by offering personalized, reliable, and accessible solutions — always driven by ethics, efficiency, and a commitment to long-term trust.
                    </p>
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-shield-alt text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Empowering Protection</h3>
                        </div>
                        <p className="text-left text-gray-600"> Insurance that supports your goals, not just covers risks.</p>
                      </div>
                    </div>
                    <div className="space-y-6">
                      <div className="bg-gray-50 p-6 rounded-xl">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
                            <i className="fas fa-bullseye text-[#2D3691] text-xl"></i>
                          </div>
                          <h3 className="font-bold text-gray-800">Driven by Purpose</h3>
                        </div>
                        <p className="text-left text-gray-600">Guided by service, built on trust.</p>
                      </div>
                    </div>
                  </div>
                )}

              </div>
            </div>

            <div className="lg:w-1/3 mt-24 md:mt-2 w-full ">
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
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Values</h2>
            <p className="lg:text-left text-lg text-gray-600 max-w-3xl mx-auto">
              These core principles guide our approach to business and our relationship with clients.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl shadow-md p-8 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-[#F26422]/10 flex items-center justify-center mr-4">
                  <i className="fas fa-balance-scale text-[#F26422] text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Integrity</h3>
              </div>
              <p className="text-left text-gray-600 leading-relaxed">
                We prioritize your best interests in every interaction. Our recommendations are always based on what's right for you, not what's most profitable for us.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-[#F26422]/10 flex items-center justify-center mr-4">
                  <i className="fas fa-glasses text-[#F26422] text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Transparency</h3>
              </div>
              <p className="text-left text-gray-600 leading-relaxed">
                Clear and understandable insurance solutions. We believe in full disclosure about policies, coverage, and costs, with no hidden fees or confusing jargon.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-[#F26422]/10 flex items-center justify-center mr-4">
                  <i className="fas fa-hand-holding-heart text-[#F26422] text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Commitment to Client</h3>
              </div>
              <p className="text-left text-gray-600 leading-relaxed">
                We care about your protection, now and in the future. Our relationship doesn't end when you sign a policy—we're here for the long term to ensure your coverage evolves with your needs.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-[#F26422]/10 flex items-center justify-center mr-4">
                  <i className="fas fa-globe-asia text-[#F26422] text-xl"></i>
                </div>
                <h3 className="text-xl font-bold text-gray-800">Social Responsibility</h3>
              </div>
              <p className="text-left text-gray-600 leading-relaxed">
                We work toward social good, focusing on underserved communities and insurance education. We believe everyone deserves access to the security and peace of mind that insurance provides.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Meet Our Leadership Team</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Our experienced team of professionals is dedicated to providing exceptional service and innovative insurance solutions.
            </p>
          </div>
          {/* Grid layout for cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 lg:w-2/3 mx-auto">
            {teamData.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-lg font-bold text-gray-800">{member.name}</h3>
                  <p className="text-[#F26422] font-medium mb-2">{member.role}</p>
                  <p className="text-sm text-gray-600 mb-3">{member.description}</p>
                  <div className="flex justify-center space-x-3">
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300">
                      <i className="fab fa-twitter"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300">
                      <i className="fas fa-envelope"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <CTA />
      <div></div>
    </div>
  );
};

export default App;