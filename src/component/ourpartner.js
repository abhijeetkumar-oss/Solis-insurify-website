import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode } from 'swiper/modules';
import 'swiper/css';

import Star from '../assets/images/ourpartner/star.png';
import Icici from '../assets/images/ourpartner/icici.png';
import Aditya from '../assets/images/ourpartner/aditya.png';
import Bajaj from '../assets/images/ourpartner/bajaj.png';
import Care from '../assets/images/ourpartner/carehealth.png';
import Hdfc from '../assets/images/ourpartner/hdfc.png';
import Icicipro from '../assets/images/ourpartner/icicipro.png';
import Iffco from '../assets/images/ourpartner/iffco.png';
import India from '../assets/images/ourpartner/india.png';
import Life from '../assets/images/ourpartner/life.png';
import Mani from '../assets/images/ourpartner/manipal.png';
import Max from '../assets/images/ourpartner/max.png';
import New from '../assets/images/ourpartner/newindia.png';
import Niva from '../assets/images/ourpartner/niva.png';
import Orintal from '../assets/images/ourpartner/orintal.png';
import Rel from '../assets/images/ourpartner/reliance.png';
import Uni from '../assets/images/ourpartner/united.png';

const partners = [
  Icici, Aditya, Star, Bajaj, Care,Hdfc, Icicipro, Iffco, India, Life, Mani, Max, New, Niva, Rel, Uni, Orintal
];

// Duplicate the array for seamless looping
const marqueePartners = [...partners, ...partners, ...partners];

const PartnersSection = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto ">
      <h2 className="text-3xl font-bold text-[#2D3691] mb-12 text-center">Our Partners</h2>
      <Swiper
        modules={[Autoplay, FreeMode]}
        spaceBetween={0}
        slidesPerView={2}
        loop={true}
        speed={1000}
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
            <div className="w-5/6  border mx-auto shadow-md rounded-lg p-4 flex justify-center items-center shadow-md">
              <img
                src={logo}
                alt={`Partner ${idx + 1}`}
                className="object-contain"
                style={{ width: '100px', height: '70px' }}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default PartnersSection;