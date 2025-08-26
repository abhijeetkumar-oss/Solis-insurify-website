"use client";

import React, { useRef } from "react";
import Slider, { Settings } from "react-slick";
import Image, { StaticImageData } from "next/image";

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

// repeat for smooth marquee
const marqueePartners: StaticImageData[] = [...partners, ...partners, ...partners];

// sizing
const CARD_WIDTH = 160;   // each slide's intrinsic width (works with variableWidth)
const CARD_HEIGHT = 110;
const LOGO_MAX_WIDTH = 160;
const LOGO_MAX_HEIGHT = 60;

const sliderSettings: Settings = {
  arrows: false,
  dots: false,
  infinite: true,
  autoplay: true,
  autoplaySpeed: 0,          // continuous marquee
  speed: 1000,               // movement rate (lower = faster with cssEase: linear)
  cssEase: "linear",
  pauseOnHover: true,       // <-- prevent hover pause
  pauseOnFocus: false,       // <-- prevent focus pause
  pauseOnDotsHover: false,   // <-- prevent dots hover pause
  swipe: false,
  draggable: false,

  // keep slides from being cropped at 1024px
  variableWidth: true,
  slidesToScroll: 1,

  responsive: [
    { breakpoint: 1280, settings: { variableWidth: true } },
    { breakpoint: 1024, settings: { variableWidth: true } },
    { breakpoint: 640,  settings: { variableWidth: true } },
  ],
};

const OurPartner: React.FC = () => {
  const sliderRef = useRef<Slider | null>(null);

  const forcePlay = () => {
    // ensure autoplay keeps running if any hover/focus quirk fires
    try { sliderRef.current?.slickPlay(); } catch {}
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-2">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
            Trusted by Leading Insurance Partners
          </h2>
          <p className="text-gray-600 max-w-full mx-auto">
            We work with the industry's most reputable insurance providers to bring you the best coverage options
          </p>
        </div>

        {/* Keep it playing even if mouse enters/leaves */}
        <div onMouseEnter={forcePlay} onMouseLeave={forcePlay}>
          <Slider ref={sliderRef} {...sliderSettings} className="partner-slider">
            {marqueePartners.map((logo, idx) => (
              <div key={idx} style={{ width: CARD_WIDTH }}>
                {/* Card background (you can keep your gap utilities via .partner-slider) */}
                <div
                  className="flex items-center justify-center gap-2 p-2"
                  style={{ height: CARD_HEIGHT }}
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
      </div>
    </section>
  );
};

export default OurPartner;
