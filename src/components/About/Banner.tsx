'use client';
import React, { useEffect, useState } from 'react';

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
    <section className="relative pt-28 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#2D3691]/5 to-transparent" />
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Modern%20abstract%20geometric%20pattern%20with%20subtle%20blue%20and%20orange%20gradient%20shapes%20creating%20a%20professional%20corporate%20background.%20Clean%20minimalist%20design%20with%20flowing%20curves%20and%20soft%20transitions.%20The%20composition%20suggests%20trust%2C%20innovation%2C%20and%20forward%20thinking%20in%20the%20insurance%20industry.%20Light%20and%20airy%20feel%20with%20professional%20sophistication.&amp;width=1440&amp;height=400&amp;seq=hero-bg1&amp;orientation=landscape"
          alt="Corporate abstract background pattern"
          className="w-full h-full object-cover opacity-10"
        />
      </div>

      <div className="container relative mx-auto px-6">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-[#2D3691] mb-6">
            About Us
          </h1>
          <div className="w-24 h-1 bg-[#F26422] mb-8" />
          <p className="text-xl text-gray-600 max-w-3xl mb-12">
            Learn about our mission, vision and the values that drive us to provide exceptional insurance solutions.
          </p>

          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
            <StatCard label="Years Experience" value={<AnimatedCounter end={30} suffix="+" />} />
            <StatCard label="Happy Clients" value={<AnimatedCounter end={50000} suffix="+" />} />
            <StatCard label="Client Satisfaction" value={<AnimatedCounter end={98} suffix="%" />} />
            <StatCard label="Claims Settled" value={<AnimatedCounter end={50} prefix="₹" suffix="Cr+" />} />
          </div> */}
        </div>
      </div>
    </section>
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