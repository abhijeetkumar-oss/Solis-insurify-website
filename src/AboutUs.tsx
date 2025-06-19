// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from 'react';
import Header from './header';
import Footer from './footer';
import { Helmet } from 'react-helmet';
import Rahul from './assets/images/rahul.jpg';


interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, duration = 2000, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);


  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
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

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // 1. Define your team data
const teamData = [
  {
    name: "Rajiv Sharma",
    role: "Chief Executive Officer",
    description: "With over 25 years of experience in the insurance industry, Rajiv leads our company with vision and integrity.",
    image: "https://readdy.ai/api/search-image?query=Professional%2520headshot%2520portrait%2520of%2520a%2520confident%2520businesswoman%2520with%2520a%2520warm%2520smile%252C%2520wearing%2520professional%2520attire.%2520The%2520background%2520is%2520neutral%2520with%2520soft%2520lighting.%2520The%2520image%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520approachability%252C%2520suitable%2520for%2520an%2520insurance%2520advisor%2520profile.%2520High-quality%2520corporate%2520photography%2520style.&width=400&height=500&seq=advisor2&orientation=portrait",
  },
  {
    name: "Priya Patel",
    role: "Chief Operations Officer",
    description: "Priya ensures our operations run smoothly and efficiently, with a focus on exceptional client service.",
    image: Rahul,
  },
  {
    name: "Vikram Mehta",
    role: "Chief Financial Officer",
    description: "Vikram oversees our financial strategies, ensuring we deliver value to both clients and stakeholders.",
    image: Rahul,
  },
  {
    name: "Anita Rao",
    role: "Chief Marketing Officer",
    description: "Anita drives brand strategy and growth through creative and data-driven marketing initiatives.",
    image: Rahul,
  },
  {
    name: "Karan Sethi",
    role: "Chief Technology Officer",
    description: "Karan leads our tech strategy, building scalable, secure systems to support innovation.",
    image: Rahul,
  },

];

return (
<div className="min-h-screen bg-white">
  <Header/>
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
    <div className="flex flex-col lg:flex-row gap-44 items-start">
      <div className="lg:w-1/2">
        <div className="flex space-x-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2 text-md font-medium transition-colors duration-300 ${
              activeTab === 'overview'
                ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
                : 'text-gray-500 hover:text-[#2D3691]'
            }`}
          >
            Overview
          </button>
         
          <button
            onClick={() => setActiveTab('approach')}
            className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2 text-md font-medium transition-colors duration-300 ${
              activeTab === 'approach'
                ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
                : 'text-gray-500 hover:text-[#2D3691]'
            }`}
          >
            Our Approach
          </button>
<button
  onClick={() => setActiveTab('vision')}
  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2 text-md font-medium transition-colors duration-300 ${
    activeTab === 'vision'
      ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
      : 'text-gray-500 hover:text-[#2D3691]'
  }`}
>
  Our Vision
</button>
<button
  onClick={() => setActiveTab('mission')}
  className={`pb-4 px-[4px] sm:px-6 py-1.5 sm:py-2 text-md font-medium transition-colors duration-300 ${
    activeTab === 'mission'
      ? 'text-[#2D3691] border-b-2 border-[#2D3691]'
      : 'text-gray-500 hover:text-[#2D3691]'
  }`}
>
  Our Mission
</button>
        </div>

        <div className="space-y-8">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-[#2D3691] mb-6">Who We Are</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                At Solis Insurify IMF Pvt. Ltd., we believe in offering financial security to individuals, families, and businesses through trusted insurance solutions. Founded with a commitment to helping you protect what matters most, we are dedicated to serving clients with integrity, transparency, and an unwavering focus on their needs.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
               <div className="bg-gray-50 p-6 rounded-xl">
  <div className="flex items-center  mb-2">
    {/* Icon on the left */}
    <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
      <i className="fas fa-shield-alt text-[#2D3691] text-xl"></i>
    </div>

    {/* Heading on the right */}
    <h3 className="font-bold text-gray-800 text-lg ml-4">Trusted Protection</h3>
  </div>

  {/* Paragraph below */}
  <p className="text-gray-600">Safeguarding what matters most to you</p>
</div>
         <div className="bg-gray-50 p-6 rounded-xl">
  <div className="flex items-center  mb-2">
    {/* Icon on the left */}
    <div className="w-12 h-12 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
      <i className="fas fa-users text-[#2D3691] text-xl"></i>
    </div>

    {/* Heading on the right */}
    <h3 className=" font-bold text-gray-800 text-lg ml-4">Client First</h3>
  </div>

  {/* Paragraph below */}
  <p className="lg:text-left text-gray-600">Your needs drive our solutions</p>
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
            <i className="fas fa-bullseye text-[#2D3691] text-xl"></i>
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
            <i className="fas fa-bullseye text-[#2D3691] text-xl"></i>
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

      <div className="lg:w-1/3 mt-24 ">
        <div className="relative">
          <div className="absolute -inset-4 bg-[#2D3691]/5 rounded-xl transform rotate-3"></div>
          <div className="relative rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://readdy.ai/api/search-image?query=Modern%20corporate%20office%20interior%20with%20diverse%20team%20of%20insurance%20professionals%20collaborating%20in%20an%20open%20workspace.%20Contemporary%20design%20with%20glass%20walls%2C%20natural%20lighting%2C%20and%20subtle%20blue%20accents%20matching%20company%20branding.%20The%20scene%20shows%20digital%20displays%20and%20interactive%20technology%20integration%2C%20representing%20innovation%20in%20insurance%20solutions.&width=600&height=700&seq=aboutus2&orientation=portrait"
              alt="Solis Insurify Team"
              className="w-full h-96 object-cover object-top"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
{/* Our Vision Section */}
{/* <section className="py-16 bg-gray-50">
<div className="container mx-auto px-6">
<div className="max-w-4xl mx-auto text-center">
<div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-6">
<i className="fas fa-eye text-4xl"></i>
</div>
<h2 className="text-3xl font-bold text-[#2D3691] mb-6">Our Vision</h2>
<div className="bg-white p-8 rounded-xl shadow-md border-l-4 border-[#F26422]">
<p className="text-xl text-gray-700 italic leading-relaxed">
To become India's most trusted and accessible insurance broker, providing innovative, tailored, and affordable solutions to meet all insurance needs.
</p>
</div>
</div>
</div>
</section> */}
{/* Our Mission Section */}
{/* <section className="py-16 bg-white">
<div className="container mx-auto px-6">
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
<div className="order-2 lg:order-1 rounded-xl overflow-hidden shadow-lg">
<img
src="https://readdy.ai/api/search-image?query=A%2520professional%2520image%2520showing%2520a%2520diverse%2520group%2520of%2520people%2520accessing%2520insurance%2520information%2520through%2520various%2520devices%2520like%2520smartphones%2520and%2520tablets.%2520The%2520scene%2520represents%2520accessibility%2520and%2520simplicity%2520in%2520understanding%2520insurance.%2520Clean%2520modern%2520setting%2520with%2520subtle%2520blue%2520accents%2520matching%2520company%2520branding.%2520The%2520image%2520conveys%2520innovation%252C%2520accessibility%252C%2520and%2520the%2520democratization%2520of%2520insurance%2520knowledge.&width=600&height=500&seq=mission1&orientation=landscape"
alt="Our Mission"
className="w-full h-full object-cover object-top"
/>
</div>
<div className="order-1 lg:order-2">
<h2 className="text-3xl font-bold text-[#2D3691] mb-6">Our Mission</h2>
<p className=" text-lg text-gray-700 mb-8 leading-relaxed">
We aim to simplify the world of insurance, making it understandable and accessible to everyone, regardless of their background or location.
</p>
<div className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#2D3691]">
<div className="flex items-center mb-4">
<i className="fas fa-lightbulb text-[#F26422] text-xl mr-3"></i>
<h3 className="text-xl font-bold text-gray-800">Simplifying Insurance</h3>
</div>
<p className="lg:text-left text-gray-600">
We break down complex insurance concepts into simple, easy-to-understand terms, empowering you to make informed decisions about your coverage.
</p>
</div>
</div>
</div>
</div>
</section> */}
{/* Our Values Section */}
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
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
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
  <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-black mb-6">Ready to Simplify Your Insurance Search?</h2>
            <p className="text-black/80 text-lg mb-8">Get in touch with our insurance experts today and discover how we can help protect what matters most to you.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Get a Free Quote</button>
              <button className="bg-white text-[#F26422] px-8 py-3 border border-[#F26422] rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Consult with an Advisor</button>
            </div>
          </div>
        </div>
      </section>
<div>
<Footer/>
</div>
</div>

);
};
export default App