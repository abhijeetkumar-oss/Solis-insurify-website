"use client";

import React from "react";
import Image from "next/image";
import { FaLinkedinIn, FaTwitter, FaEnvelope } from "react-icons/fa";
// import Rahul from "../../../public/images/Rahul_Sir.jpg";
// import Sachin from '../../../public/images/Sachin_Sir.jpg';

// ...imports unchanged

const teamData: { name: string; role: string; image: import("next/image").StaticImageData | string; description: string; linkedin: string; email: string }[] = [
  // {
  //   name: "Mr. Sachin Manchanda",
  //   role: "Chairman",
  //   image: Sachin,
  //   description: "Visionary Director, Mr. Sachin Manchanda leads Solis Insurify IMF Pvt. Ltd., empowering communities through innovative insurance, education, inclusion.",
  //   linkedin: "https://www.linkedin.com/in/sachin-manchanda/",
  //   email: "mailto:solis@solisinsurify.in"
  // },
  // {
  //   name: "Mr. Rahul Koul",
  //   role: "CEO & Principal Officer",
  //   image: Rahul,
  //   description: "Mr. Rahul ensures our operations run smoothly and efficiently, with a focus on exceptional client service.",
  //   linkedin: "https://www.linkedin.com/in/rahul-koul-2790254/",
  //   email: "mailto:solis@solisinsurify.in"
  // },

];

const TeamGrid: React.FC = () => (
  <section className="py-16 bg-white">
    <div className="container mx-auto px-6">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Meet Our Leadership Team</h2>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Our experienced team of professionals is dedicated to providing exceptional service and innovative insurance solutions.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:w-1/3 md:w-1/2 mx-auto">
        {teamData.map((member, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-lg hover:-translate-y-1">
            <div className="h-84 overflow-hidden relative">
              <Image
                src={member.image}
                alt={member.name}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority={index === 0}
              />
            </div>
            <div className="p-4 text-center">
              <h3 className="text-lg font-bold text-gray-700 lg:whitespace-nowrap">{member.name}</h3>
              <p className="text-[#F26422] font-medium mb-2">{member.role}</p>
              <p className="text-sm text-gray-600 mb-3">{member.description}</p>
              <div className="flex justify-center space-x-3">
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300">
                  <FaLinkedinIn />
                </a>
                <a href={member.email} className="text-gray-400 hover:text-[#2D3691] transition-colors duration-300">
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TeamGrid;