// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Link } from "react-router-dom";
import 'swiper/css';
import 'swiper/css/pagination';

import Lifeicon from '../assets/images/life.png';
import Groupicon from '../assets/images/group.png';
import Personalicon from '../assets/images/personal.png';
import Motoicon from '../assets/images/moto.png';
import Nonicon from '../assets/images/nonmoter.png';
import PosImage from '../assets/images/posimg.png';
import Health from '../assets/images/health.png';
import Partner from '../component/ourpartner.tsx';
import { Helmet } from 'react-helmet';
import Banner from '../assets/images/bannerone.jpg';
import Bannertwo from '../assets/images/bannertwo.jpg';
import Bannerthree from '../assets/images/bannerthree.jpg';
import Bannerfour from '../assets/images/bannerfour.jpg';
import Bannerfive from '../assets/images/bannerfive.jpg';
import InsuranceForm from '../component/Insuranceform.tsx';
import GetForm from '../component/Getquate.tsx';
import CTA from '../component/Cta.tsx';
import Agri from '../assets/images/agri.png';
import Shop from '../assets/images/shop.png';
import Jew from '../assets/images/jew.png';
import Boiler from '../assets/images/boiler.png';
import Credit from '../assets/images/credit.png';
import Coverage from '../assets/images/coverage.png';
import Marine from '../assets/images/marine.png';
import Pump from '../assets/images/pump.png';
import Cattle from '../assets/images/cattle.png';
import Plant from '../assets/images/plant.png';
import Contractor from '../assets/images/contrator.png';
import Crop from '../assets/images/crop.png';
import Cyber from '../assets/images/cyber.png';
import Delay from '../assets/images/delay.png';
import Earth from '../assets/images/earth.png';
import Eraction from '../assets/images/erection.png';
import Omi from '../assets/images/errors.png';
import Farmer from '../assets/images/farmer.png';
import Fidelity from '../assets/images/fidelity.png';
import Leg from '../assets/images/leg.png';
import Multi from '../assets/images/multimedia.png';
import Mutual from '../assets/images/mutual.png';
import Public from '../assets/images/public.png';
import STFI from '../assets/images/stfi.png';
import Work from '../assets/images/work.png';
import Homesecure from '../assets/images/homesecure.png';
import Business from '../assets/images/business.png';
import Poly from '../assets/images/political.png';
import Travel from '../assets/images/travel.png';


// import { useNavigate } from 'react-router-dom';

const NewApp: React.FC = () => {
  const [activeInsuranceType, setActiveInsuranceType] = useState('personal');
const [showInsuranceForm, setShowInsuranceForm] = useState(false);

const servicesData = [
  { icon: Lifeicon, title: 'Life Insurance' },
  { icon: Health, title: 'Health Insurance' },
  { icon: Groupicon, title: 'Group Insurance' },
  { icon: Motoicon, title: 'Motor Insurance' },
  { icon: Personalicon, title: 'Personal Insurance' },
  { icon: Nonicon, title: 'Non-motor Insurance' },
  { icon: Travel, title: 'Travel Insurance' },


];

const servicesDataa = [
  { icon: Shop, title: 'Shop Insurance' },
  { icon: Jew, title: 'Jewelry Shop Insurance' },
   { icon: Coverage, title: 'Coverage for Valuable' },
  { icon: Marine, title: 'Marine Insurance' },
  { icon: Homesecure, title: 'Home Secure Insurance' },
  { icon: Agri, title: 'Agriculture Insurance' },
  { icon: Credit, title: 'Credit Insurance' },
  { icon: Cyber, title: 'Cyber Risk Insurance' },
  { icon: Cattle, title: 'Cattle Insurance Policy' },
  { icon: Pump, title: 'Agriculture Pump set Policy' },
  { icon: Leg, title: 'Leg tunnel work' },
  { icon: Work, title: 'Workman Compensation' },
  { icon: Omi, title: 'Errors and Omissions' },
  { icon: Public, title: 'Public Liability Insurance' },
  { icon: Boiler, title: 'Boilers and Machinery ' },
  { icon: Business, title: 'Business Surksha Policy' },
  { icon: Crop, title: 'Crop Insurance Policy' },
  { icon: STFI, title: 'STFI Insurance' },
  { icon: Farmer, title: 'Farmer Package Insurance' },
  { icon: Fidelity, title: 'Fidelity Insurance' },
  { icon: Plant, title: 'Plant Glass Insurance' },
  { icon: Delay, title: 'Delay in startup Insurance Policy' },
  { icon: Multi, title: 'Multimedia liability Policy' },
  { icon: Contractor, title: 'Contractor all risk Insurance' },
  { icon: Poly, title: 'Political Insurance Policy' },

  { icon: Eraction, title: 'Erection all risk ' },
  { icon: Earth, title: 'Earthquake,Volcanic Insurance' },
];
const slidesData = [
  {
    image: Banner,
    heading: (
      <>
<span>
  <span className="text-[#e05315]">STATIC ASSETS,</span><br/>
  <span className="text-[#2D3691]">SMARTLY SAFE.</span>
</span>
      </>
    ),
    subheading: "Protect your home, business and valuables from unexpected loss.",
    paraheading: (
      <>
        <span className="text-black">STARTING AT JUST </span>
        <span className="text-[#2D3691]">₹50K/year*</span>
      </>
    ),
 button1: "Get a Quoate",
    button2: "Contact Us",
  },
  {
    image: Bannertwo,
    heading: (
      <>
<span>
  <span className="text-[#e05315]">LIFE COVERAGE,</span><br/>
  <span className="text-[#2D3691]">LIFELONG CONFIDENCE.</span>
</span>
      </>
    ),
    subheading: "A plan that grows with your needs and safeguards your future.",
    paraheading: (
      <>
        <span className="text-black">STARTING AT JUST </span>
        <span className="text-[#2D3691]">₹475/month*</span>
      </>
    ),
    button1: "Get a Quoate",
    button2: "Contact Us",
  },
    {
    image: Bannerthree,
    heading: (
      <>
<span>
  <span className="text-[#e05315]">EVERYDAY PROTECTION,</span><br/>
  <span className="text-[#2D3691]">EXTRAORDINARY CARE.</span>
</span>
      </>
    ),
    subheading: "Shield yourself against life’s sudden shocks and setbacks.",
    paraheading: (
      <>
        <span className="text-black">STARTS AT </span>
        <span className="text-[#2D3691]">₹999/year*</span>
      </>
    ),
    button1: "Get a Quoate",
    button2: "Contact Us",
  },
    {
    image: Bannerfour,
    heading: (
      <>
<span>
  <span className="text-[#e05315]">SMART TRAVEL BEGINS,</span><br/>
  <span className="text-[#2D3691]">WITH SMARTER INSURANCE.</span>
</span>
      </>
    ),
    subheading: "Wherever you travel, your safety, comfort and coverage go with you.",
    paraheading: (
      <>
        <span className="text-black">PLANS FROM </span>
        <span className="text-[#2D3691]">₹2499/International Trip*</span>
      </>
    ),
    button1: "Get a Quoate",
    button2: "Contact Us",
  },
   {
    image: Bannerfive,
    heading: (
      <>
<span>
  <span className="text-[#e05315]">RELIABLE COVER FOR</span><br/>
  <span className="text-[#2D3691]">LIFE'S UNCERTAINTIES</span>
</span>
      </>
    ),
    subheading: "Medical emergencies are manageable, financially and emotionally.",
    paraheading: (
      <>
        <span className="text-black">PREMIUMS FROM </span>
        <span className="text-[#2D3691]">₹399/month*</span>
      </>
    ),
    button1: "Get a Quoate",
    button2: "Contact Us",
  },
];


  return (
    <div className="min-h-screen bg-white">
     
     <Helmet>
             <title>Insurance - solis</title>
           </Helmet>
<Swiper
  modules={[Autoplay, Pagination]}
  autoplay={{ delay: 8000, disableOnInteraction: false }}
  loop={true}
  pagination={{ clickable: true }}
  className="relative"
>
  {slidesData.map((slide, i) => (
   <SwiperSlide key={i}>
      <section
        className={`
          relative md:h-100 lg:h-screen flex items-center mt-20 md:mb-12 md:text-center mx-auto md:mt-20 lg:mt-2 xl:mb-0 
          ${i === 0 ? "md:bg-cover md:bg-center" : "bg-cover bg-center"}
        `}
        style={
          window.innerWidth >= 900
            ? { backgroundImage: `url('${slide.image}')`, backgroundSize: "cover", backgroundPosition: "center" }
            : { backgroundImage: "none" }
        }
      >
        {/* Overlay */}

        {/* Content */}
        <div className="font-roboto relative z-10 px-4 sm:px-8 md:px-10 max-w-full md:max-w-3xl text-center md:text-center lg:text-left">
          <h1 className="font-[900] text-2xl sm:text-3xl md:text-5xl lg:text-[60px] leading-tight mb-4 lg:mt-0 mt-10">
            {slide.heading}
          </h1>
          <p className="border-b border-black inline-block mt-4 text-sm sm:text-base md:text-lg lg:text-xl mb-4">{slide.subheading}</p>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6">{slide.paraheading}</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-wrap">
            <button
              className="bg-[#F26422] text-white px-4 sm:px-6 py-3 lg:py-2 rounded-md text-sm font-semibold hover:bg-orange-600 transition"
              onClick={() => setShowInsuranceForm(true)}
            >
              {slide.button1}
            </button>
            {slide.button2?.toLowerCase() === "contact us" ? (
              <Link
                to="/contact-us"
                className="border border-[#F26422] text-[#F26422] px-4 sm:px-6 py-3 lg:py-2 rounded-md text-sm font-semibold flex items-center justify-center"
              >
                {slide.button2}
              </Link>
            ) : (
              <button className="border border-[#F26422] text-[#F26422] px-4 sm:px-6 py-2 rounded-md text-sm font-semibold">
                {slide.button2}
              </button>
            )}
          </div>
        </div>
      </section>
    </SwiperSlide>
  ))}
</Swiper>


{showInsuranceForm && (
  <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div className="bg-white rounded-lg p-3 sm:p-2 w-2/3 max-w-md md:max-w-2xl relative shadow">
      <button
        className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl sm:text-2xl"
        onClick={() => setShowInsuranceForm(false)}
        aria-label="Close"
      >
        &times;
      </button>
      <div className="text-xs sm:text-sm">
        <GetForm />
      </div>
    </div>
  </div>
)}



      {/* Trust Badges */}
      <section className="bg-gray-50 py-8 border-t border-b border-gray-200 ">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap items-center gap-8 md:gap-16 justify-start md:justify-center">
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
  <InsuranceForm/>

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
 <div className="px-2 sm:px-4 md:px-8 lg:px-28">
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-8">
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
            <h3 className="text-sm md:text-[12px] md:text-center font-medium text-gray-800 text-center whitespace-nowrap">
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
<div className="container px-4 sm:px-6 md:px-8 lg:px-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-4 sm:gap-6 md:gap-8 lg:gap-10 xl:gap-12">
  {servicesDataa.map((service, index) => (
    <div
      key={index}
      className="h-28 w-full bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1 mx-auto"
    >
     <div className="h-16 flex items-center justify-center bg-gray-100">
  <img
    src={service.icon}
    alt={service.title}
    className="w-12 h-12 object-contain object-top bg-white rounded-full"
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
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-hand-holding-heart text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Client-Focused Approach</h3>
              <p className="text-gray-600">We put your needs first, providing personalized service and solutions tailored to your specific requirements.</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-search-dollar text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Competitive Rates</h3>
              <p className="text-gray-600">We work with multiple insurers to ensure you get the best coverage at the most competitive prices available.</p>
            </div>
            
            <div className=" bg-white rounded-xl shadow-md p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-headset text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Dedicated Support</h3>
              <p className="text-gray-600">Our team of experts is always available to provide guidance and assistance whenever you need it.</p>
            </div>
            
            <div className="bg-white rounded-xl shadow-md p-6 text-center">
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
                <p className="md:text-left lg:text-start text-gray-600 text-lg italic mb-6">
                  "I purchased life insurance through Insurify and was impressed by how quick and transparent the entire process was. Their team answered all my queries patiently. I highly recommend it!"
                </p>
                <h4 className="md:text-left lg:text-start text-xl font-bold text-gray-800"> — Ramesh Verma, Mumbai</h4>
                <p className=" md:text-left lg:text-start text-gray-500">Chartered Accountant</p>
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
                <p className=" md:text-left lg:text-start text-gray-600 text-lg italic mb-6">
                  "When I was hospitalised unexpectedly, Insurify’s health insurance claim process was smooth and hassle-free. They settled the claim faster than expected."
                </p>
                <h4 className="md:text-left lg:text-start text-xl font-bold text-gray-800"> — Shruti Rao, Bengaluru</h4>
                <p className="md:text-left lg:text-start text-gray-500">Logistics Business Owner</p>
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


                <p className="md:text-left lg:text-start text-gray-600 text-lg italic mb-6">
                  "I bought a travel insurance plan just before my Europe trip. One missed flight later, I was grateful I had it — they covered the expenses quickly."
                </p>
                <h4 className="md:text-left lg:text-start text-xl font-bold text-gray-800"> — Rahul Kapoor, Delhi</h4>
                <p className=" md:text-left lg:text-start text-gray-500">Corporate Legal Advisor</p>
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


                <p className=" md:text-left lg:text-start text-gray-600 text-lg italic mb-6">
                  "After my accident, Insurify’s PA insurance helped me cover my medical bills and recovery time without financial strain. Grateful for their prompt service."
                </p>
                <h4 className="md:text-left lg:text-start text-xl font-bold text-gray-800">  — Neha Joshi, Pune</h4>
                <p className="md:text-left lg:text-start text-gray-500">Physiotherapist</p>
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
      <div className="flex-1 lg:text-left">
       <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-[#F26422] mb-6">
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
     <CTA/>
    </div>
  );
};

export default NewApp;
