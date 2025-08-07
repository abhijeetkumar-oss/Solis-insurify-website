"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import Image from "next/image";

import Star from "../../../public/images/ourpartner/star.png";
import Icici from "../../../public/images/ourpartner/icici.png";
import Aditya from "../../../public/images/ourpartner/aditya.png";
import Bajaj from "../../../public/images/ourpartner/bajaj.png";
import Care from "../../../public/images/ourpartner/carehealth.png";
import Hdfc from "../../../public/images/ourpartner/hdfc.png";
import Icicipro from "../../../public/images/ourpartner/icicipro.png";
import Iffco from "../../../public/images/ourpartner/iffco.png";
import India from "../../../public/images/ourpartner/india.png";
import Life from "../../../public/images/ourpartner/life.png";
import Mani from "../../../public/images/ourpartner/manipal.png";
import Max from "../../../public/images/ourpartner/max.png";
import New from "../../../public/images/ourpartner/newindia.png";
import Niva from "../../../public/images/ourpartner/niva.png";
import Orintal from "../../../public/images/ourpartner/orintal.png";
import Rel from "../../../public/images/ourpartner/reliance.png";
import Uni from "../../../public/images/ourpartner/united.png";

const partners = [
  Icici, Aditya, Star, Bajaj, Care, Hdfc, Icicipro, Iffco, India, Life, Mani, Max, New, Niva, Rel, Uni, Orintal,
];
const marqueePartners = [...partners, ...partners, ...partners];

const CARD_WIDTH = 240;   // px
const CARD_HEIGHT = 90;   // px
const LOGO_MAX_WIDTH = 120;
const LOGO_MAX_HEIGHT = 70;

const OurPartner: React.FC = () => (
  <section className="py-20 bg-white">
    <div className="container mx-auto">
      <h2 className="text-3xl font-bold text-[#2D3691] mb-12 text-center">Our Partners</h2>
      <Swiper
        modules={[Autoplay, FreeMode]}
        spaceBetween={0}
        slidesPerView={2}
        loop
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
          1024: { slidesPerView: 5 },
        }}
        allowTouchMove={false}
      >
        {marqueePartners.map((logo, idx) => (
          <SwiperSlide key={idx}>
            <div
              className="bg-white border mx-auto shadow-lg rounded-2xl flex items-center justify-center overflow-hidden"
              style={{
                width: `${CARD_WIDTH}px`,
                height: `${CARD_HEIGHT}px`,
              }}
            >
              <Image
                src={logo}
                alt={`Partner ${idx + 1}`}
                width={LOGO_MAX_WIDTH}
                height={LOGO_MAX_HEIGHT}
                className="object-contain"
                style={{ maxWidth: `${LOGO_MAX_WIDTH}px`, maxHeight: `${LOGO_MAX_HEIGHT}px` }}
                priority={idx < partners.length}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
);

export default OurPartner;