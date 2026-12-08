"use client";
import Image from "next/image";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

type Testimonial = {
  img: string;        // public path or remote URL
  quote: string;
  name: string;
  profession: string;
  rating: number;
};

const LOCAL_AVATAR = "/images/rahultest.png"; // put file at /public/images/rahultest.png
const LOCAL_AVATARtwo = "/images/shurti.png";
const LOCAL_AVATARthree = "/images/ramesh.png";
const LOCAL_AVATARfour = "/images/neha.png";

const testimonials: Testimonial[] = [
  {
    img: LOCAL_AVATARthree,
    quote:
      "I connected with Solis Insurify and was impressed by how their team answered all my queries patiently. I highly recommend it!",
    name: "— Ramesh Verma, Mumbai",
    profession: "Chartered Accountant",
    rating: 4.5,
  },
  {
    img: LOCAL_AVATARtwo,
    quote:
      "When I was hospitalised unexpectedly, I was clueless about claim procedure of insurance. I navigated the website of Solis Insurify and found the smooth process of it on its website. Kudos to its team for the commendable work.",
    name: "— Shruti Rao, Bengaluru",
    profession: "Logistics Business Owner",
    rating: 5,
  },
  {
    img: LOCAL_AVATAR,
    quote:
      "I bought a travel insurance plan just before my Europe trip. One missed flight later, I was grateful I had it — they covered the expenses quickly.",
    name: "— Rahul Kapoor, Delhi",
    profession: "Corporate Legal Advisor",
    rating: 4.5,
  },
  {
    img: LOCAL_AVATARfour,
    quote:
      "After my accident, Insurify’s PA insurance helped me cover my medical bills and recovery time without financial strain. Grateful for their prompt service.",
    name: "— Neha Joshi, Pune",
    profession: "Physiotherapist",
    rating: 5,
  },
];

function renderStars(rating: number) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <>
      {Array.from({ length: full }).map((_, i) => (
        <FaStar key={`f-${i}`} />
      ))}
      {half && <FaStarHalfAlt key="half" />}
    </>
  );
}

const Testimonials: React.FC = () => (
  <section className="py-16 bg-gray-50 z-10">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">What Our Clients Say</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Hear from our satisfied clients about their experience with Solis Insurify.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 ">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          spaceBetween={30}
          slidesPerView={1}
          className="relative orange-swiper"
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white rounded-xl shadow-md p-8 md:p-10 h-full ">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="relative w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                    <Image
                      src={t.img}
                      alt={t.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                      priority={idx === 0}
                    />
                  </div>
                  <div>
                    <div
                      className="flex justify-center md:justify-start text-[#F26422] mb-4 text-lg"
                      aria-label={`Rating ${t.rating} out of 5`}
                    >
                      {renderStars(t.rating)}
                    </div>
                    <p className=" text-center md:text-left lg:text-start text-gray-600 text-lg italic mb-6">
                      {t.quote}
                    </p>
                    <h4 className="md:text-left lg:text-start text-xl font-bold text-gray-700 whitespace-nowrap">
                      {t.name}
                    </h4>
                    {/* <p className="md:text-left lg:text-start text-gray-500">{t.profession}</p> */}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  </section>
);

export default Testimonials;
