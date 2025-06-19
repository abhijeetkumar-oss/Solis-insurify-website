import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

import relianceLogo from '../assets/images/reliance.png';
import IciLogo from '../assets/images/icici.png';

const partners = [
  relianceLogo, IciLogo, relianceLogo, relianceLogo,
  IciLogo, relianceLogo, IciLogo, relianceLogo
];

// Duplicate the array for seamless looping
const marqueePartners = [...partners, ...partners, ...partners];

const PartnersSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-[#2D3691] mb-12 text-center">Our Partners</h2>
      <Swiper
        modules={[Autoplay, FreeMode]}
        spaceBetween={0}
        slidesPerView={2}
        loop={true}
        speed={4000}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        freeMode={{
          enabled: true,
          momentum: false,
        }}
        breakpoints={{
          640: { slidesPerView: 3 },
          768: { slidesPerView: 4 },
          1024: { slidesPerView: 6 },
        }}
        allowTouchMove={false}
      >
        {marqueePartners.map((logo, idx) => (
          <SwiperSlide key={idx}>
            <div className="w-2/3 mx-auto border rounded-lg p-2 flex justify-center items-center bg-white hover:shadow-md transition">
              <img
                src={logo}
                alt={`Partner ${idx + 1}`}
                className="max-h-12 object-contain sm:max-h-12 md:max-h-24 lg:max-h-12 xl:max-h-24"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default PartnersSection;