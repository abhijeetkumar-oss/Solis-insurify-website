// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Header from './header';
import Lifeicon from './assets/images/life.png';
import Groupicon from './assets/images/group.png';
import Personalicon from './assets/images/personal.png';
import Motoicon from './assets/images/moto.png';
import Nonicon from './assets/images/nonmoter.png';
import PosImage from './assets/images/posimg.png';
import Health from './assets/images/health.png';
import Partner from './component/ourpartner.tsx';
import Footer from './footer';
import { Helmet } from 'react-helmet';
// import { useNavigate } from 'react-router-dom';

const NewApp: React.FC = () => {
  const [activeInsuranceType, setActiveInsuranceType] = useState('personal');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [dob, setDob] = useState("");
const [age, setAge] = useState("");
//   const navigate = useNavigate();
//   const handleAboutClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
//     e.preventDefault();
//     navigate('/about'); // Navigate to the About Us page
//     // Add your navigation logic here
//     console.log('About Us clicked');
//   };
const handleDobChange = (e) => {
  const value = e.target.value;
  setDob(value);
  if (value) {
    const today = new Date();
    const birthDate = new Date(value);
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    setAge(calculatedAge);
  } else {
    setAge("");
  }
};
const servicesData = [
  { icon: Lifeicon, title: 'Life Insurance' },
  { icon: Health, title: 'Health Insurance' },
  { icon: Groupicon, title: 'Group Insurance' },
  { icon: Motoicon, title: 'Motor Insurance' },
  { icon: Personalicon, title: 'Personal Insurance' },
  { icon: Nonicon, title: 'Non-motor Insurance' },


];

const servicesDataa = [
  { icon: Lifeicon, title: 'Shop Insurance' },
  { icon: Health, title: 'Jewelry Shop Insurance' },
  { icon: Groupicon, title: 'Marine Insurance' },
  { icon: Motoicon, title: 'Home Secure Insurance' },
  { icon: Personalicon, title: 'Agriculture Insurance' },
  { icon: Nonicon, title: 'Credit Insurance' },
  { icon: Lifeicon, title: 'Cyber Risk Insurance' },
  { icon: Health, title: 'Cattle Insurance Policy' },
  { icon: Groupicon, title: 'Agriculture Pump set Policy' },
  { icon: Motoicon, title: 'Leg tunnel work' },
  { icon: Personalicon, title: 'Workman Compensation' },
  { icon: Nonicon, title: 'Errors and Omissions' },
  { icon: Health, title: 'Public Liability Insurance' },
  { icon: Groupicon, title: 'Boilers and Machinery ' },
  { icon: Motoicon, title: 'Art Insurance' },
  { icon: Personalicon, title: 'Crop Insurance Policy' },
  { icon: Groupicon, title: 'STFI Insurance' },
  { icon: Motoicon, title: 'Farmer Package Insurance' },
  { icon: Personalicon, title: 'Fidelity Insurance' },
  { icon: Nonicon, title: 'Kidnap/Ransom & extortion policy' },
  { icon: Lifeicon, title: 'Plant Glass Insurance' },
  { icon: Health, title: 'Delay in startup Insurance Policy' },
  { icon: Groupicon, title: 'Multimedia liability Policy' },
  { icon: Motoicon, title: 'Contractor all risk Insurance' },
  { icon: Personalicon, title: 'Workman Compensation' },
  { icon: Nonicon, title: 'Mutual fund Insurance' },
  { icon: Health, title: 'Professional Indemnity' },
  { icon: Groupicon, title: 'Election all risk ' },
  { icon: Motoicon, title: 'Contractor all risk insurance (CAR)' },
  { icon: Personalicon, title: 'Earthquake,Volcanic Insurance' },
];
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
     <Header/>
     <Helmet>
             <title>Insurance - solis</title>
           </Helmet>
  <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop={true}
        pagination={{ clickable: true }}
        className="relative"
      >
        {['/bannertwo.jpg', '/bannerthree.jpg', '/banner.jpg'].map((img, i) => (
          <SwiperSlide key={i}>
            <section
              className="relative pt-20 bg-gradient-to-r from-[#2D3691]/10 to-transparent overflow-hidden h-screen"
              style={{
                backgroundImage: `url('${img}')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
               
              }}
            >
              {/* Add any content here */}
            </section>
          </SwiperSlide>
        ))}
      </Swiper>

      




      {/* Trust Badges */}
      <section className="bg-gray-50 py-8 border-t border-b border-gray-200">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            <div className="flex items-center text-gray-600">
              <i className="fas fa-shield-alt text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">Trusted by 5000+ Clients</span>
            </div>
            <div className="flex items-center text-gray-600">
              <i className="fas fa-award text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">A+ Rated Service</span>
            </div>
            <div className="flex items-center text-gray-600">
              <i className="fas fa-check-circle text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">99% Customer Satisfaction</span>
            </div>
            <div className="flex items-center text-gray-600">
              <i className="fas fa-clock text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">7+ Years of Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Plan Finder */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Find Your Perfect Insurance Plan</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Answer a few simple questions to discover the insurance coverage that best fits your needs and budget.</p>
          </div>
          
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className=" text-start block text-gray-700 font-medium mb-2">Insurance Type</label>
                <div className="relative">
                  <button 
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#2D3691] cursor-pointer flex justify-between items-center"
                  >
                    <span>Select Insurance Type</span>
                    <i className={`fas fa-chevron-${isDropdownOpen ? 'up' : 'down'} text-gray-500`}></i>
                  </button>
                  
                  {isDropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                      <ul>
                        <li className="text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Health Insurance</li>
                        <li className="text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Life Insurance</li>
                        <li className="text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Auto Insurance</li>
                        <li className="text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Home Insurance</li>
                        <li className="text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Business Insurance</li>
                         <li className="text-left text-left px-4 py-2 hover:bg-gray-100 cursor-pointer">Other Insurance</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              
    
                  <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="Enter name" 
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                />
              </div> 
<div>
  <label className="text-start block text-gray-700 font-medium mb-2">Date of Birth</label>
  <div className="relative">
    <input
      type="date"
      value={dob}
      onChange={handleDobChange}
      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
    />
  </div>
</div>         <div>
                <label className=" text-start block text-gray-700 font-medium mb-2">Phone Number</label>
                <input 
                  type="text" 
                  placeholder="Enter Phone Number" 
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                />
              </div>
              
                <div>
                <label className=" text-start block text-gray-700 font-medium mb-2">Email id</label>
                <input 
                  type="text" 
                  placeholder="Enter Phone Number" 
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                />
              </div>
            </div>
            
            <div className="text-center">
              <button className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">
                Find Plans <i className="fas fa-arrow-right ml-2"></i>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Insurance Solutions</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Explore our comprehensive range of insurance products designed to protect what matters most to you.</p>
          </div>
          
<div className="grid grid-cols-1 md:grid-cols-8 items-center  mb-10">
  {/* Centered Buttons: Span full on small, 8 cols on medium+ */}
<div className="md:col-span-8 flex justify-center">
  <div className="flex flex-row bg-gray-200 p-1 rounded-lg w-full sm:w-auto">
    <button 
      onClick={() => setActiveInsuranceType('personal')}
      className={`px-[4px] sm:px-6 py-1.5 sm:py-2 rounded-lg font-medium transition-colors duration-300 whitespace-nowrap text-sm  ${
        activeInsuranceType === 'personal'
          ? 'bg-white shadow-md text-[#2D3691]'
          : 'text-gray-600 hover:bg-gray-300'
      } cursor-pointer text-center w-full sm:w-auto`}
    >
      Personal Insurance
    </button>
    <button 
      onClick={() => setActiveInsuranceType('business')}
      className={`px-[4px] sm:px-6 py-1.5 sm:py-2 rounded-lg font-medium transition-colors duration-300 whitespace-nowrap text-sm ${
        activeInsuranceType === 'business'
          ? 'bg-white shadow-md text-[#2D3691]'
          : 'text-gray-600 hover:bg-gray-300'
      } cursor-pointer text-center w-full sm:w-auto`}
    >
      Business Insurance
    </button>
  </div>
</div>



  {/* View All Button: Full width on small, 4 cols on medium+ */}
  {/* <div className="md:col-span-4 flex justify-center md:justify-end">
    <button className="bg-white text-[#F26422] px-6 py-2 rounded-lg font-medium whitespace-nowrap cursor-pointer border">
      View All
    </button>
  </div> */}
</div>

    {activeInsuranceType === 'personal' && (
  <div className="px-2 sm:px-4 md:px-8 lg:px-16">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
    {servicesData.map((service, index) => (
      <div
        key={index}
        className="h-56 bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1"
      >
        <div className="h-44 overflow-hidden flex items-center justify-center bg-gray-100">
          <img
            src={service.icon}
            alt={service.title}
            className="w-24 h-24 object-cover object-top"
          />
        </div>
        <div className="p-4">
          <div className="items-center mb-3">
  <h3 className="text-sm font-medium text-gray-800 text-center whitespace-nowrap">
    {service.title}
  </h3>
</div>
        </div>
      </div>
    ))}
  </div>
</div>
)}
          
          {activeInsuranceType === 'business' && (
<div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-6">
  {servicesDataa.map((service, index) => (
    <div
      key={index}
      className="h-28 w-full bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 mx-auto"
    >
      <div className="h-16 flex items-center justify-center bg-gray-100">
        <img
          src={service.icon}
          alt={service.title}
          className="w-12 h-12 object-cover object-top"
        />
      </div>
      <div className="p-1">
        <div className="items-center mb-1">
          <h3 className="text-xs font-medium text-gray-800 text-center">{service.title}</h3>
        </div>
      </div>
    </div>
  ))}
</div>

          )}
        </div>
      </section>



      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Why Choose Solis Insurify IMF Pvt. Ltd.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We're committed to providing exceptional service and tailored insurance solutions that meet your unique needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-hand-holding-heart text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Client-Focused Approach</h3>
              <p className="text-gray-600">We put your needs first, providing personalized service and solutions tailored to your specific requirements.</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-search-dollar text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Competitive Rates</h3>
              <p className="text-gray-600">We work with multiple insurers to ensure you get the best coverage at the most competitive prices available.</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-headset text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Dedicated Support</h3>
              <p className="text-gray-600">Our team of experts is always available to provide guidance and assistance whenever you need it.</p>
            </div>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-file-signature text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Simplified Claims</h3>
              <p className="text-gray-600">We make the claims process straightforward and efficient, ensuring you receive prompt settlements.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
        <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Hear from our satisfied clients about their experience with Solis Insurify.</p>
          </div>
          
     <div className="max-w-7xl mx-auto px-4">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        spaceBetween={30}
        slidesPerView={1}
      
        className="testimonial-swiper"
      >
        {/* --- Slide 1 --- */}
        <SwiperSlide>
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 h-full">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20a%20middle-aged%20businessman%20with%20a%20friendly%20smile%2C%20wearing%20a%20business%20suit.%20Clean%20studio%20background%20with%20soft%20lighting.%20The%20image%20conveys%20trust%2C%20professionalism%2C%20and%20approachability%2C%20perfect%20for%20a%20corporate%20testimonial%20or%20profile%20picture.&width=200&height=200&seq=testimonial1&orientation=squarish" 
                  alt="John Anderson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
               <div className="flex justify-center md:justify-start text-[#F26422] mb-4">
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star-half-alt"></i>
  </div>
                <p className="lg:text-start text-gray-600 text-lg italic mb-6">
                  "I purchased life insurance through Insurify and was impressed by how quick and transparent the entire process was. Their team answered all my queries patiently. I highly recommend it!"
                </p>
                <h4 className="lg:text-start text-xl font-bold text-gray-800"> — Ramesh Verma, Mumbai</h4>
                <p className="lg:text-start text-gray-500">Chartered Accountant</p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* --- Slide 2 --- */}
        <SwiperSlide>
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 h-full">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20a%20middle-aged%20businessman%20with%20a%20friendly%20smile%2C%20wearing%20a%20business%20suit.%20Clean%20studio%20background%20with%20soft%20lighting.%20The%20image%20conveys%20trust%2C%20professionalism%2C%20and%20approachability%2C%20perfect%20for%20a%20corporate%20testimonial%20or%20profile%20picture.&width=200&height=200&seq=testimonial1&orientation=squarish" 
                  alt="Sarah Johnson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
               <div className="flex justify-center md:justify-start text-[#F26422] mb-4">
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star-half-alt"></i>
  </div>
                <p className=" lg:text-start text-gray-600 text-lg italic mb-6">
                  "When I was hospitalised unexpectedly, Insurify’s health insurance claim process was smooth and hassle-free. They settled the claim faster than expected."
                </p>
                <h4 className=" lg:text-start text-xl font-bold text-gray-800"> — Shruti Rao, Bengaluru</h4>
                <p className="lg:text-start text-gray-500">Logistics Business Owner</p>
              </div>
            </div>
          </div>
        </SwiperSlide>

        {/* --- Slide 3 --- */}
        <SwiperSlide>
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 h-full">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20a%20middle-aged%20businessman%20with%20a%20friendly%20smile%2C%20wearing%20a%20business%20suit.%20Clean%20studio%20background%20with%20soft%20lighting.%20The%20image%20conveys%20trust%2C%20professionalism%2C%20and%20approachability%2C%20perfect%20for%20a%20corporate%20testimonial%20or%20profile%20picture.&width=200&height=200&seq=testimonial1&orientation=squarish" 
                  alt="Michael Rodriguez" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
              
  <div className="flex justify-center md:justify-start text-[#F26422] mb-4">
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star-half-alt"></i>
  </div>


                <p className=" lg:text-start text-gray-600 text-lg italic mb-6">
                  "I bought a travel insurance plan just before my Europe trip. One missed flight later, I was grateful I had it — they covered the expenses quickly."
                </p>
                <h4 className=" lg:text-start text-xl font-bold text-gray-800"> — Rahul Kapoor, Delhi</h4>
                <p className=" lg:text-start text-gray-500">Corporate Legal Advisor</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
         <SwiperSlide>
          <div className="bg-white rounded-xl shadow-md p-8 md:p-10 h-full">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                <img 
                  src="https://readdy.ai/api/search-image?query=Professional%20headshot%20portrait%20of%20a%20middle-aged%20businessman%20with%20a%20friendly%20smile%2C%20wearing%20a%20business%20suit.%20Clean%20studio%20background%20with%20soft%20lighting.%20The%20image%20conveys%20trust%2C%20professionalism%2C%20and%20approachability%2C%20perfect%20for%20a%20corporate%20testimonial%20or%20profile%20picture.&width=200&height=200&seq=testimonial1&orientation=squarish" 
                  alt="Michael Rodriguez" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
              
  <div className="flex justify-center md:justify-start text-[#F26422] mb-4">
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star"></i>
    <i className="fas fa-star-half-alt"></i>
  </div>


                <p className=" lg:text-start text-gray-600 text-lg italic mb-6">
                  "After my accident, Insurify’s PA insurance helped me cover my medical bills and recovery time without financial strain. Grateful for their prompt service."
                </p>
                <h4 className=" lg:text-start text-xl font-bold text-gray-800">  — Neha Joshi, Pune</h4>
                <p className=" lg:text-start text-gray-500">Physiotherapist</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
        </div>
      </section>
<Partner/>
      {/* CTA Section */}
<section className="py-6 bg-cover bg-center bg-gray-50">
  <div className="container mx-auto px-6">
    <div className="max-w-3xl flex flex-col md:flex-row items-center  mx-auto">
      {/* Left Side: Text and Button */}
      <div className="flex-1 text-left">
       <h2 className="text-xl sm:text-3xl md:text-5xl font-bold text-[#F26422] mb-6">
  Join India Largest
</h2>
<h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#2D3691] mb-6">
  POSP Network
</h2>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-[#F26422] text-start text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">
            Become A POSP With Us
          </button>
        </div>
      </div>
      {/* Right Side: Image */}
      <div className=" mt-8 md:mt-0">
        <img
          src={PosImage}
          alt="POSP Network"
          className="w-68 h-72 object-contain"
        />
      </div>
    </div>
  </div>
</section>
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

      {/* Footer */}
     <Footer />
    </div>
  );
};

export default NewApp;
