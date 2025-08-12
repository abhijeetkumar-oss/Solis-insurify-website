"use client";

import React from "react";
import Slider, { Settings } from "react-slick";
import Image, { StaticImageData } from "next/image";

// Import these once globally (e.g., app/layout.tsx) or keep here if preferred
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// images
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

const partners: StaticImageData[] = [
  Icici, Aditya, Star, Bajaj, Care, Hdfc, Icicipro, Iffco, India, Life, Mani, Max, New, Niva, Rel, Uni, Orintal,
];

const marqueePartners: StaticImageData[] = [...partners, ...partners, ...partners];

const CARD_WIDTH = 240;     // px
const CARD_HEIGHT = 110;    // px
const LOGO_MAX_WIDTH = 120;
const LOGO_MAX_HEIGHT = 80;

const sliderSettings: Settings = {
  arrows: false,
  dots: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 0,     // constant scroll
  speed: 6000,
  cssEase: "linear",
  pauseOnHover: false,
  swipe: false,
  draggable: false,
  slidesToShow: 8,
  slidesToScroll: 1,
  responsive: [
    { breakpoint: 1024, settings: { slidesToShow: 3 } },
    { breakpoint: 640, settings: { slidesToShow: 2 } },
  ],
};

const OurPartner: React.FC = () => {
  return (
   <section className="py-0 bg-white">
  <div className="container mx-auto px-0"> {/* or max-w-screen-xl mx-auto px-0 */}
    {/* Optional: keep or remove this heading */}
    {/* <h2 className="text-3xl font-bold text-[#2D3691] mb-3 text-center">Our Partners</h2> */}

    <Slider {...sliderSettings}>
      {marqueePartners.map((logo, idx) => (
        // remove px-2 here
        <div key={idx} className="px-0">
          <div
            className="bg-white rounded-2xl flex items-center justify-center overflow-hidden"
            style={{ width: CARD_WIDTH, height: CARD_HEIGHT }}
          >
            <Image
              src={logo}
              alt={`Partner ${idx + 1}`}
              width={LOGO_MAX_WIDTH}
              height={LOGO_MAX_HEIGHT}
              className="object-contain"
              style={{ maxWidth: LOGO_MAX_WIDTH, maxHeight: LOGO_MAX_HEIGHT }}
              priority
            />
          </div>
        </div>
      ))}
    </Slider>
  </div>
</section>

  );
};

export default OurPartner;