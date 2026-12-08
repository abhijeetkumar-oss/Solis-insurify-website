'use client';
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import AboutImg from '../../../public/images/about-us.svg';

type AnimatedCounterProps = {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
};

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  prefix = '',
  suffix = '',
  duration = 1200,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);

    const step = () => {
      start += increment;
      if (start < end) {
        setCount(Math.floor(start));
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(step);
  }, [end, duration]);

  return (
    <span>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

const Banner: React.FC = () => {
  return (
    <div className='mt-14'>
      <section className="relative bg-[#FFF4E7] py-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center md:items-center justify-between gap-8">

          {/* Text Column */}
          <h1 className="text-xl md:text-3xl lg:text-5xl font-black text-gray-900 leading-snug text-center lg:text-left">
            <span className="text-[#F26422]">VALUES POWERING </span><br />
            <span className="text-[#2A3390] lg:whitespace-nowrap font-black">INSURANCE EXCELLENCE</span>
          </h1>





          {/* Image Column */}
          <div className="w-full md:w-1/2 flex justify-center md:justify-end">
            <Image
              src={AboutImg}
              alt="Literacy Hero"
              width={600}
              height={600}
              className="w-80 h-auto lg:mr-10"   // makes it smaller but keeps proportions
              priority
            />
          </div>

        </div>
      </section>
    </div>
  );
};

type StatCardProps = {
  label: string;
  value: React.ReactNode;
};

const StatCard: React.FC<StatCardProps> = ({ label, value }) => (
  <div className="text-center">
    <h3 className="text-3xl font-bold text-[#2D3691] mb-2">{value}</h3>
    <p className="text-gray-600">{label}</p>
  </div>
);

export default Banner;