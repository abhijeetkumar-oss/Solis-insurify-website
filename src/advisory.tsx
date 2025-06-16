// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React from 'react';
import Header from './header';
import Footer from './footer';
import AdImg from './assets/images/advisory.jpeg';
import { Helmet } from 'react-helmet';
const App: React.FC = () => {
const services = [
  {
    icon: "fa-heartbeat",
    title: "Health & Life Insurance",
    description:
      "Expert guidance on selecting the right health and life insurance policies to protect you and your loved ones.",
    points: [
      "Individual & family health plans",
      "Term & whole life insurance",
      "Critical illness coverage",
    ],
  },
  {
    icon: "fa-home",
    title: "Property & Casualty",
    description:
      "Comprehensive advice on protecting your valuable assets, including homes, vehicles, and personal property.",
    points: [
      "Homeowners & renters insurance",
      "Auto & vehicle coverage",
      "Umbrella liability policies",
    ],
  },
  {
    icon: "fa-building",
    title: "Business Insurance",
    description:
      "Strategic advice for businesses of all sizes to manage risks and protect their operations and employees.",
    points: [
      "Commercial property & liability",
      "Workers' compensation",
      "Business interruption coverage",
    ],
  },
  {
    icon: "fa-chart-line",
    title: "Financial Planning",
    description:
      "Holistic financial advice that integrates insurance solutions with your overall financial strategy.",
    points: [
      "Retirement planning",
      "Estate planning strategies",
      "Investment-linked insurance",
    ],
  },
  {
    icon: "fa-shield-alt",
    title: "Risk Management",
    description:
      "Proactive identification and mitigation of potential risks to protect your assets and interests.",
    points: [
      "Risk assessment & analysis",
      "Loss prevention strategies",
      "Crisis management planning",
    ],
  },
  {
    icon: "fa-globe",
    title: "Specialized Coverage",
    description:
      "Expert advice on specialized insurance needs for unique situations and high-value assets.",
    points: [
      "High-value asset protection",
      "International coverage",
      "Specialty risk insurance",
    ],
  },
];
 const ducationalResources = [
{
id: 1,
title:'Personal Insurance Consulting',
description: 'Tailored advice for individuals and families, helping you select the best coverage.',
icon: 'fas fa-building '
},
{
id: 2,
title: 'Corporate Insurance Consulting',
description: 'Comprehensive solutions for businesses, ensuring all your employees and assets are protected..',
icon: 'fas fa-shield-alt'
},
{
id: 3,
title: 'Risk Management Services',
description: 'Identifying potential risks and providing strategies to mitigate them.',
icon: 'fas fa-shield-alt'
}
];
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
    <Header/>
    <Helmet>
            <title>Advisory - solis</title>
          </Helmet>
  <section className="relative pt-20 overflow-hidden" style={{
         backgroundImage: `url(${AdImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'bottom',
        height: '400px'
      }}>
        
      </section>
      {/* Main Content */}
      <main className=" min-h-[1024px]">
        {/* Hero Section */}
        <section className="py-16 bg-white">
<div className="container mx-auto px-6">
<div className="text-center mb-4">
<h2 className="text-3xl font-bold text-[#2D3691] mb-4">Expert Advisory Services</h2>
<p className="text-gray-600 max-w-2xl mx-auto">In addition to offering insurance products, we provide expert advisory services to ensure that you choose the best insurance solutions tailored to your needs. Our advisory services help individuals and businesses navigate the complex world of insurance with ease and confidenceOur expert advisory services are designed to help you navigate the complex world of insurance, ensuring you make informed decisions that best suit your needs.</p>
</div>

</div>
</section>
<section className="py-16 bg-gray-50">
<div className=" mx-auto px-6">
<div className="text-center mb-12">
<h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Key Advisory Services Include</h2>
<p className="text-gray-600 max-w-2xl mx-auto">Access our comprehensive collection of resources designed to help you understand insurance better.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{ducationalResources.map(resource => (
<div key={resource.id} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
<div className="p-6">
{/* <div className="w-16 h-16 mb-4 rounded-full bg-[#2D3691]/10 flex items-center justify-center">
<i className={`fas ${resource.icon} text-2xl text-[#2D3691]`}></i>
</div>
<h3 className="text-left text-xl font-bold text-gray-800 mb-3">{resource.title}</h3> */}
 <div className="flex items-center  mb-4">
            <div className="w-16 h-16 bg-[#2D3691]/10 rounded-full flex items-center justify-center mr-4 ">
              <i className={`fas ${resource.icon} text-[#2D3691] text-2xl`}></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800">{resource.title}</h3>
          </div>
<p className="text-left text-gray-600 mb-4">{resource.description}</p>
<button className="text-[#2D3691] font-medium hover:text-[#F26422] transition-colors duration-300 flex items-center cursor-pointer whitespace-nowrap">
Learn More <i className="fas fa-arrow-right ml-2"></i>
</button>
</div>
</div>
))}
</div>
</div>
</section>
        
        {/* Our Advisory Process */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Advisory Process</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">We follow a structured approach to ensure you receive the most effective insurance advice tailored to your specific situation.</p>
            </div>
            
            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div>
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%2520insurance%2520consultant%2520meeting%2520with%2520clients%2520in%2520a%2520modern%2520office%2520setting.%2520The%2520consultant%2520is%2520explaining%2520insurance%2520options%2520using%2520digital%2520displays%2520with%2520charts%2520and%2520graphs.%2520The%2520clients%2520look%2520engaged%2520and%2520interested.%2520The%2520scene%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520professional%2520consultation.%2520High-quality%2520corporate%2520photography%2520style.&width=600&height=400&seq=process1&orientation=landscape" 
                    alt="Initial Consultation" 
                    className="w-full h-full object-cover object-top rounded-lg shadow-md"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#2D3691] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-white font-bold">1</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">Initial Consultation</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-4">We begin with a comprehensive consultation to understand your specific needs, goals, and concerns. This helps us create a foundation for personalized recommendations.</p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">In-depth discussion of your current situation</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Identification of key risk areas</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Assessment of existing insurance coverage</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="flex flex-col justify-center md:order-1 order-2">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#2D3691] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-white font-bold">2</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800">Risk Analysis & Development</h3>
                  </div>
                  <p className="text-justify text-gray-600 mb-4">Our experts conduct a thorough analysis of your risk profile and develop a comprehensive strategy to address your insurance needs.</p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Detailed risk assessment</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Gap analysis of current coverage</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Custom strategy development</span>
                    </li>
                  </ul>
                </div>
                <div className="md:order-2 order-1">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Insurance%2520risk%2520analysis%2520being%2520conducted%2520by%2520professionals%2520in%2520a%2520modern%2520office.%2520The%2520scene%2520shows%2520experts%2520analyzing%2520data%2520on%2520multiple%2520screens%2520with%2520risk%2520assessment%2520charts%2520and%2520graphs.%2520The%2520environment%2520is%2520professional%2520with%2520clean%2520lines%2520and%2520modern%2520technology.%2520High-quality%2520corporate%2520photography%2520style%2520conveying%2520expertise%2520and%2520precision.&width=600&height=400&seq=process2&orientation=landscape" 
                    alt="Risk Analysis" 
                    className="w-full h-full object-cover object-top rounded-lg shadow-md"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <img 
                    src="https://readdy.ai/api/search-image?query=Insurance%2520consultant%2520presenting%2520customized%2520solutions%2520to%2520clients%2520in%2520a%2520professional%2520meeting.%2520The%2520consultant%2520is%2520showing%2520insurance%2520plan%2520options%2520on%2520a%2520tablet%2520while%2520clients%2520review%2520documents.%2520The%2520setting%2520is%2520a%2520modern%2520conference%2520room%2520with%2520professional%2520atmosphere.%2520High-quality%2520corporate%2520photography%2520style%2520conveying%2520trust%2520and%2520expertise.&width=600&height=400&seq=process3&orientation=landscape" 
                    alt="Customized Solutions" 
                    className="w-full h-full object-cover object-top rounded-lg shadow-md"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-[#2D3691] rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-white font-bold">3</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800"> Solutions & Implementation</h3>
                  </div>
                  <p className="text-gray-600 mb-4">We present tailored insurance solutions and guide you through the implementation process, ensuring a seamless transition to your new coverage.</p>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Presentation of customized insurance options</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Clear explanation of coverage details and benefits</span>
                    </li>
                    <li className="flex items-start">
                      <i className="fas fa-check-circle text-[#F26422] mt-1 mr-3"></i>
                      <span className="text-gray-600">Assistance with application and implementation</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* Our Expertise */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Areas of Expertise</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Our advisory team specializes in various insurance domains to provide comprehensive guidance for all your needs.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow-md p-6 transition-transform duration-300 hover:shadow-lg hover:-translate-y-1"
        >
          {/* Icon and Title in flex row */}
          <div className="flex items-center  mb-4">
            <div className="w-16 h-16 bg-[#2D3691]/10 rounded-full flex items-center justify-center mr-4 ">
              <i className={`fas ${service.icon} text-[#2D3691] text-2xl`}></i>
            </div>
            <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
          </div>

          {/* Description */}
          <p className="text-left text-gray-600 mb-4">{service.description}</p>

          {/* Bullet points */}
          <ul className="space-y-2 mb-6">
            {service.points.map((point, idx) => (
              <li className="flex items-start" key={idx}>
                <i className="fas fa-check text-[#F26422] mt-1 mr-3"></i>
                <span className="text-gray-600">{point}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
          </div>
        </section>
        
        {/* Meet Our Advisors */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Meet Our Expert Advisors</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Our team of experienced insurance professionals is dedicated to providing you with the best advice and solutions.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%2520headshot%2520portrait%2520of%2520a%2520confident%2520middle-aged%2520businessman%2520with%2520a%2520friendly%2520smile%252C%2520wearing%2520a%2520navy%2520blue%2520suit%2520and%2520tie.%2520The%2520background%2520is%2520neutral%2520with%2520soft%2520lighting.%2520The%2520image%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520professionalism%252C%2520suitable%2520for%2520an%2520insurance%2520advisor%2520profile.%2520High-quality%2520corporate%2520photography%2520style.&width=400&height=500&seq=advisor1&orientation=portrait" 
                    alt="Michael Thompson" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">Michael Thompson</h3>
                  <p className="text-[#F26422] font-medium mb-4">Senior Insurance Advisor</p>
                  <p className="text-gray-600 mb-4">Over 15 years of experience in personal and business insurance consulting, specializing in comprehensive risk management strategies.</p>
                  <div className="text-center space-x-3">
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-envelope"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-phone"></i>
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%2520headshot%2520portrait%2520of%2520a%2520confident%2520businesswoman%2520with%2520a%2520warm%2520smile%252C%2520wearing%2520professional%2520attire.%2520The%2520background%2520is%2520neutral%2520with%2520soft%2520lighting.%2520The%2520image%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520approachability%252C%2520suitable%2520for%2520an%2520insurance%2520advisor%2520profile.%2520High-quality%2520corporate%2520photography%2520style.&width=400&height=500&seq=advisor2&orientation=portrait" 
                    alt="Jennifer Martinez" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">Jennifer Martinez</h3>
                  <p className="text-[#F26422] font-medium mb-4">Corporate Insurance Specialist</p>
                  <p className="text-gray-600 mb-4">Specialized in developing tailored insurance solutions for businesses of all sizes, with expertise in liability and property coverage.</p>
                  <div className="text-center space-x-3">
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-envelope"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-phone"></i>
                    </a>
                  </div>
                </div>
                
              </div>
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%2520headshot%2520portrait%2520of%2520a%2520confident%2520businesswoman%2520with%2520a%2520warm%2520smile%252C%2520wearing%2520professional%2520attire.%2520The%2520background%2520is%2520neutral%2520with%2520soft%2520lighting.%2520The%2520image%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520approachability%252C%2520suitable%2520for%2520an%2520insurance%2520advisor%2520profile.%2520High-quality%2520corporate%2520photography%2520style.&width=400&height=500&seq=advisor2&orientation=portrait" 
                    alt="Jennifer Martinez" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">Jennifer Martinez</h3>
                  <p className="text-[#F26422] font-medium mb-4">Corporate Insurance Specialist</p>
                  <p className="text-gray-600 mb-4">Specialized in developing tailored insurance solutions for businesses of all sizes, with expertise in liability and property coverage.</p>
                  <div className="text-center space-x-3">
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-envelope"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-phone"></i>
                    </a>
                  </div>
                </div>
                
              </div>
              
              <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
                <div className="h-64 overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=Professional%2520headshot%2520portrait%2520of%2520a%2520young%2520professional%2520man%2520with%2520a%2520confident%2520expression%252C%2520wearing%2520business%2520attire.%2520The%2520background%2520is%2520neutral%2520with%2520soft%2520lighting.%2520The%2520image%2520conveys%2520trust%252C%2520expertise%252C%2520and%2520approachability%252C%2520suitable%2520for%2520an%2520insurance%2520advisor%2520profile.%2520High-quality%2520corporate%2520photography%2520style.&width=400&height=500&seq=advisor3&orientation=portrait" 
                    alt="David Wilson" 
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">David Wilson</h3>
                  <p className="text-[#F26422] font-medium mb-4">Risk Management Advisor</p>
                  <p className="text-gray-600 mb-4">Expert in identifying and mitigating potential risks for both individuals and businesses, with a focus on comprehensive protection strategies.</p>
                  <div className="text-center space-x-3">
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-envelope"></i>
                    </a>
                    <a href="#" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300 cursor-pointer">
                      <i className="fas fa-phone"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-[#2D3691]">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-white mb-6">Ready to Get Expert Insurance Advice?</h2>
              <p className="text-white/80 text-lg mb-8">Schedule a consultation with our insurance advisors today and take the first step toward securing your future with confidence.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <button className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Schedule a Consultation</button>
                <button className="bg-white text-[#2D3691] px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">Learn More About Our Services</button>
              </div>
            </div>
          </div>
        </section>
      </main>

     <Footer/>
    </div>
  );
};

export default App;
