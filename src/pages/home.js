// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.

import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import { Link } from "react-router-dom";
import 'swiper/css';
import 'swiper/css/pagination';
import Insurancetab from '../component/Insurance/MainInsurancetab';
import PosImage from '../assets/images/posimg.png';
import Partner from '../component/ourpartner';
import { Helmet } from 'react-helmet';
import Banner from '../assets/images/bannerone.jpg';
import Bannertwo from '../assets/images/bannertwo.jpg';
import Bannerthree from '../assets/images/bannerthree.jpg';
import Bannerfour from '../assets/images/bannerfour.jpg';
import Bannerfive from '../assets/images/bannerfive.jpg';
import InsuranceForm from '../component/Insuranceform';
import GetForm from '../component/Getquate.js';
import CTA from '../component/Cta.js';

// import { useNavigate } from 'react-router-dom';

const NewApp = () => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);
  const slidesData = [
    {
      image: Banner,
      heading: (
        <>
          <span>
            <span className="text-[#e05315]">STATIC ASSETS,</span><br />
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
      button1: "Get a Quote",
      button2: "Contact Us",
    },
    {
      image: Bannertwo,
      heading: (
        <>
          <span>
            <span className="text-[#e05315]">LIFE COVERAGE,</span><br />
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
      button1: "Get a Quote",
      button2: "Contact Us",
    },
    {
      image: Bannerthree,
      heading: (
        <>
          <span>
            <span className="text-[#e05315]">EVERYDAY PROTECTION,</span><br />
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
      button1: "Get a Quote",
      button2: "Contact Us",
    },
    {
      image: Bannerfour,
      heading: (
        <>
          <span>
            <span className="text-[#e05315]">SMART TRAVEL BEGINS,</span><br />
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
      button1: "Get a Quote",
      button2: "Contact Us",
    },
    {
      image: Bannerfive,
      heading: (
        <>
          <span>
            <span className="text-[#e05315]">RELIABLE COVER FOR</span><br />
            <span className="text-[#2D3691]">LIFE'S UNCERTAINTIES.</span>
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
      button1: "Get a Quote",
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
              <div className="font-roboto relative z-10 px-4 sm:px-8 md:px-10 max-w-full md:w-full text-center md:text-center lg:text-left">
                <h1 className="font-[900] text-2xl sm:text-3xl md:text-5xl lg:text-[60px] leading-tight mb-4 lg:mt-0 mt-10">
                  {slide.heading}
                </h1>
                <p className="border-b border-black inline-block mt-4 text-sm sm:text-base md:text-lg lg:text-xl mb-4">{slide.subheading}</p>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6">{slide.paraheading}</p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-wrap md:justify-center lg:justify-start">
                  <button
                    className="bg-[#F26422] text-white px-4 sm:px-6 py-3 lg:py-2 rounded-md text-sm font-semibold hover:bg-orange-600 transition "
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-3 sm:p-2 w-full max-w-md md:max-w-2xl relative">
            <button
              className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 text-xl sm:text-2xl"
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
        <div className="container mx-auto px-6 ">
          <div className="flex flex-wrap items-center gap-8 md:gap-16 justify-start md:justify-center">
            <div className="flex items-center text-gray-600">
              <i className="fas fa-shield-alt text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">Trusted by 5000+ Clients</span>
            </div>
            <div className="flex items-center text-gray-600">
              <i className="fas fa-check-circle text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">99% Customer Satisfaction</span>
            </div>
            <div className="flex items-center text-gray-600">
              <i className="fas fa-award text-4xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">A+ Rated Services</span>
            </div>

            <div className="flex items-center text-gray-600">
              <i className="fas fa-clock text-3xl text-[#2D3691] mr-3"></i>
              <span className="font-medium">7+ Years of Experience</span>
            </div>

          </div>
        </div>
      </section>

      {/* Quick Plan Finder */}
      <InsuranceForm />

      {/* Insurance Products */}

      <Insurancetab />


      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Why Choose Solis Insurify IMF Pvt. Ltd.</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">We're committed to providing exceptional service and tailored insurance solutions that meet your unique needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="border bg-white rounded-xl shadow-md p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-hand-holding-heart text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Client-Focused Approach</h3>
              <p className="text-gray-600">We put your needs first, providing personalized service and solutions tailored to your specific requirements.</p>
            </div>

            <div className="border bg-white rounded-xl shadow-md p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-search-dollar text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Competitive Rates</h3>
              <p className="text-gray-600">We work with multiple insurers to ensure you get the best coverage at the most competitive prices available.</p>
            </div>

            <div className="border  bg-white rounded-xl shadow-md p-6 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#2D3691]/10 text-[#2D3691] mb-4">
                <i className="fas fa-headset text-3xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">Dedicated Support</h3>
              <p className="text-gray-600">Our team of experts is always available to provide guidance and assistance whenever you need it.</p>
            </div>

            <div className="border bg-white rounded-xl shadow-md p-6 text-center">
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
      <Partner />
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
                <a href="https://dev.d1w5e7d5gihezd.amplifyapp.com/">
                  <button className="bg-[#F26422] text-start text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">
                    Become A POSP With Us
                  </button>
                </a>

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
      <CTA />
    </div>
  );
};

export default NewApp;
