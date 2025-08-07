'use client';
import { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';

import CTA from '../../Home/CallToAction'; 
import WhyChooseUs from './WhyChoosePS';
import InsuranceCategory from './InsuranceCategory';

export default function ProductsAndServices() {
  const [activeTab, setActiveTab] = useState('health');

  return (
    <div className="min-h-screen bg-white">
      <Head>
        <title>Product-Services - solis</title>
      </Head>
      {/* Hero Section */}
      <section
        className="relative pt-20 overflow-hidden"
        style={{
          backgroundImage: `url(/images/services.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'bottom',
          height: '400px'
        }}
      ></section>

      <div className="container mx-auto px-6 mt-12">
        <div className="text-center mb-2">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">
            Our Insurance Products
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            At Solis Insurify IMF Pvt. Ltd., we offer a range of comprehensive insurance products designed to meet the diverse needs of individuals, families, and businesses.
          </p>
        </div>
      </div>

      {/* Insurance Categories Tabs */}
      <InsuranceCategory />

      {/* Why Choose Us */}
      <WhyChooseUs />

      {/* CTA Section */}
      <CTA />
      <div></div>
    </div>
  );
}