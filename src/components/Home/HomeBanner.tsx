"use client";

import React, { useState, ReactNode, ComponentType } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";

// Types for your slides
export type BannerSlide = {
  image: string; // Path or URL to image
  heading: string | ReactNode;
  subheading: string | ReactNode;
  paraheading: string | ReactNode;
  button1: string;
  button2: string;
};

type BannerCarouselProps = {
  slidesData: BannerSlide[];
  GetFormComponent?: ComponentType<any>;
};

const BannerCarousel: React.FC<BannerCarouselProps> = ({
  slidesData,
  GetFormComponent,
}) => {
  const [showInsuranceForm, setShowInsuranceForm] = useState(false);

  return (
    <div className="relative overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 8000, disableOnInteraction: false }}
        loop
        pagination={{ clickable: true }}
        slidesPerView={1}
        className="relative orange-swiper"
      >
        {slidesData.map((slide, i) => (
          <SwiperSlide key={i}>
            <section
              className="
                relative md:h-100 lg:h-screen flex items-center
                mt-20 md:mb-12 mx-auto md:mt-20 lg:mt-2 xl:mb-0
              "
            >
              {/* Desktop-only background image layer */}
             <div
  className="hidden lg:block absolute lg:inset-0 bg-cover bg-center z-0"
  style={{ backgroundImage: `url(${slide.image})` }}   // quotes optional, this is fine
  aria-hidden="true"
/>


              {/* Foreground content (always visible) */}
              <div className="relative z-10 font-roboto px-4 sm:px-8 md:px-10 max-w-full w-full text-center lg:text-left">
                <h1 className="font-[900] text-2xl sm:text-3xl md:text-4xl lg:text-[50px] leading-tight mb-4 lg:mt-0 mt-10">
                  {slide.heading}
                </h1>
                <p className="border-black inline-block mt-4 text-sm sm:text-base md:text-lg lg:text-xl mb-4">
                  {slide.subheading}
                </p>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl mb-6">
                  {slide.paraheading}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 flex-wrap md:justify-center lg:justify-start lg:mt-0 mt-10">
                  <button
                    className="bg-[#F26422] text-white px-4 sm:px-6 py-3 lg:py-2 rounded-md text-sm font-semibold hover:bg-orange-600 transition"
                    onClick={() => setShowInsuranceForm(true)}
                  >
                    {slide.button1}
                  </button>
                  <Link
                    href="/contact-us"
                    className="border border-[#F26422] text-[#F26422] px-4 sm:px-6 py-3 lg:py-2 rounded-md text-sm font-semibold flex items-center justify-center"
                  >
                    {slide.button2}
                  </Link>
                </div>
              </div>
            </section>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Insurance Form Modal */}
    {showInsuranceForm && GetFormComponent && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
    onClick={() => setShowInsuranceForm(false)} // closes when clicking outside
  >
    <div
      className="bg-white rounded-lg lg:p-3 p-8 sm:p-2 w-full max-w-sm md:max-w-2xl relative"
      onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside form
    >
      <button
        className="absolute top-2 right-5 text-gray-400 hover:text-gray-700 text-3xl sm:text-3xl"
        onClick={() => setShowInsuranceForm(false)}
        aria-label="Close"
      >
        &times;
      </button>
      <div className="text-xs sm:text-sm">
        <GetFormComponent />
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default BannerCarousel;
