'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Banner from '@/components/About/Banner';
import Layout from '../../components/layouts/Layout';
import CallToAction from '@/components/Home/CallToAction';
import OurValues from '@/components/About/ValuesGrid';
import TeamGrid from '@/components/About/TeamGrid';
import AboutSection from '@/components/About/OverviewSection';
import ScrollToTop from '@/components/ScrollToTop';
// import CTA from '../components/CTA'; // adjust path if needed

// import rahulImg from '../public/assets/images/rahull.png';
// import sudheerImg from '../public/assets/images/sudheer.png';


const AnimatedCounter = ({  duration = 2000, prefix = '', suffix = '' }) => {
  const [count, setCount] = useState(0);

  // useEffect(() => {
  //   let startTimestamp = null;
  //   const step = (timestamp) => {
  //     if (!startTimestamp) startTimestamp = timestamp;
  //     const progress = Math.min((timestamp - startTimestamp) / duration, 1);
  //     setCount(Math.floor(progress * end));
  //     if (progress < 1) {
  //       window.requestAnimationFrame(step);
  //     }
  //   };
  //   window.requestAnimationFrame(step);
  // }, [end, duration]);

  return <span>{prefix}{count}{suffix}</span>;
};

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const teamData = [
    {
      name: "Rahul Kaul",
      role: "CEO & Principal Officer",
      description: "Rahul ensures our operations run smoothly and efficiently, with a focus on exceptional client service.",
      // image: rahulImg,
    },
    {
      name: "Muskan Malik",
      role: "Human Resources Specialist",
      description: "Muskan oversees our financial strategies, ensuring we deliver value to both clients and stakeholders.",
      // image: rahulImg,
    },
    {
      name: "Neeraj Shisodia",
      role: "Chief Marketing Officer",
      description: "Neeraj drives brand strategy and growth through creative and data-driven marketing initiatives.",
      // image: sudheerImg,
    },
  ];

  return (
    <Layout>
    <div className="min-h-screen bg-white">
      <Banner />
      <AboutSection />
      <OurValues />
      <TeamGrid />
      <CallToAction />
    </div>
    <ScrollToTop />
    </Layout>
  );
};

export default AboutPage;
