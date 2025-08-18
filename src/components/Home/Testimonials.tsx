"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaStar, FaStarHalfAlt } from "react-icons/fa";

const testimonials = [
  {
    img: "https://plus.unsplash.com/premium_photo-1739786996022-5ed5b56834e2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    quote:
      "I purchased life insurance through Insurify and was impressed by how quick and transparent the entire process was. Their team answered all my queries patiently. I highly recommend it!",
    name: "— Ramesh Verma, Mumbai",
    profession: "Chartered Accountant",
    rating: 4.5,
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1739786995552-0a2ccfa62ba5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    quote:
      "When I was hospitalised unexpectedly, Insurify’s health insurance claim process was smooth and hassle-free. They settled the claim faster than expected.",
    name: "— Shruti Rao, Bengaluru",
    profession: "Logistics Business Owner",
    rating: 4.5,
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1739786996022-5ed5b56834e2?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    quote:
      "I bought a travel insurance plan just before my Europe trip. One missed flight later, I was grateful I had it — they covered the expenses quickly.",
    name: "— Rahul Kapoor, Delhi",
    profession: "Corporate Legal Advisor",
    rating: 4.5,
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1739786995552-0a2ccfa62ba5?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    quote:
      "After my accident, Insurify’s PA insurance helped me cover my medical bills and recovery time without financial strain. Grateful for their prompt service.",
    name: "— Neha Joshi, Pune",
    profession: "Physiotherapist",
    rating: 4.5,
  },
];

function renderStars(rating: number) {
  const stars = [];
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  for (let i = 0; i < full; i++) stars.push(<FaStar key={i} />);
  if (hasHalf) stars.push(<FaStarHalfAlt key="half" />);
  return stars;
}

const Testimonials: React.FC = () => (
  <section className="py-16 bg-gray-50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">What Our Clients Say</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Hear from our satisfied clients about their experience with Solis Insurify.
        </p>
      </div>
      <div className="max-w-7xl mx-auto px-4">
        <Swiper
          modules={[Pagination, Autoplay]}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000 }}
          spaceBetween={30}
          slidesPerView={1}
          className="relative orange-swiper "
        >
          {testimonials.map((t, idx) => (
            <SwiperSlide key={idx}>
              <div className="bg-white rounded-xl shadow-md p-8 md:p-10 h-full">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                  <div className="w-24 h-24 rounded-full overflow-hidden flex-shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.img} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <div className="flex justify-center md:justify-start text-[#F26422] mb-4 text-lg">
                      {renderStars(t.rating)}
                    </div>
                    <p className="md:text-left lg:text-start text-gray-600 text-lg italic mb-6">
                      {t.quote}
                    </p>
                    <h4 className="md:text-left lg:text-start text-xl font-bold text-gray-700">{t.name}</h4>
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