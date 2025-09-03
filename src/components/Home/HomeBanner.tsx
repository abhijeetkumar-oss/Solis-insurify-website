"use client";

import React, { useState, ComponentType } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import Link from "next/link";

import BannerDesktop from "./BannerDesktop";
import BannerMobile from "./BannerMobile";

// Types for your slides
export type BannerSlide = {
  image: string; // Desktop
  mobileImage?: string; //mobile
  heading: React.ReactNode;
  subheading: React.ReactNode;
  paraheading: React.ReactNode;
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
            {/* Desktop version */}
            <BannerDesktop
              {...slide}
              image={slide.image} // desktop image
              onButton1Click={() => setShowInsuranceForm(true)}
            />
            <BannerMobile
              {...slide}
              image={slide.mobileImage || slide.image} // fallback to desktop if mobile not provided
              onButton1Click={() => setShowInsuranceForm(true)}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Insurance Form Modal */}
      {showInsuranceForm && GetFormComponent && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center backdrop-blur-sm"
          onClick={() => setShowInsuranceForm(false)} // closes when clicking outside
        >
          <div
            className="bg-white rounded-lg p-3 sm:p-4 w-full max-w-sm md:max-w-2xl relative"
            onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside
          >
            {/* Close button */}
            <button
              type="button"
              className="absolute top-3 right-3 z-[1000] 
                         text-gray-500 hover:text-white 
                         hover:bg-gray-500 rounded-full 
                         w-8 h-8 flex items-center justify-center 
                         transition-colors duration-200 focus:outline-none"
              onClick={(e) => {
                e.stopPropagation();
                setShowInsuranceForm(false);
              }}
              aria-label="Close"
            >
              &times;
            </button>

            {/* Form content */}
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