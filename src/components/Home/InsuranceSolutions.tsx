'use client';
import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import BusinessInsurance from './BusinessInsurance';
import Lifeicon from '../../../public/images/life.png';
import Groupicon from '../../../public/images/group.png';
import Personalicon from '../../../public/images/personal.png';
import Motoicon from '../../../public/images/Moto.png';
import Health from '../../../public/images/health.png';
import Travel from '../../../public/images/travel.png';

const servicesData = [
  { icon: Lifeicon, title: 'Life Insurance', path: '/life-insurance' },
  { icon: Health, title: 'Health Insurance', path: '/health-insurance' },
  { icon: Groupicon, title: 'Group Insurance', path: '/group-insurance' },
  { icon: Motoicon, title: 'Motor Insurance', path: '/motor-insurance' },
  { icon: Personalicon, title: 'Personal Accidental Insurance', path: '/personal-accidental' },
  { icon: Travel, title: 'Travel Insurance', path: '/travel-insurance' },
];

const InsuranceSolutions = () => {
  const [activeInsuranceType, setActiveInsuranceType] = useState('personal');
  const router = useRouter();

  const handleCardClick = (servicePath: string) => {
    router.push(servicePath);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Our Insurance Solutions</h2>
          <p className="text-gray-600 mx-auto text-center">
            Explore our comprehensive range of insurance products designed to protect what matters most to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-8 items-center mb-10">
          <div className="md:col-span-8 flex justify-center">
            <div className="flex flex-row bg-gray-200 p-1 rounded-lg w-full sm:w-auto">
              <button
                onClick={() => setActiveInsuranceType('personal')}
                className={`px-[4px] sm:px-6 py-1.5 sm:py-2 rounded-lg font-medium transition-colors duration-300 lg:whitespace-nowrap text-sm  ${activeInsuranceType === 'personal'
                    ? 'bg-white shadow-md text-[#2D3691]'
                    : 'text-gray-600 hover:bg-gray-300'
                  } cursor-pointer text-center w-full sm:w-auto`}
              >
                Personal Insurance
              </button>
              <button
                onClick={() => setActiveInsuranceType('business')}
                className={`px-[4px] sm:px-6 py-1.5 sm:py-2 rounded-lg font-medium transition-colors duration-300 lg:whitespace-nowrap text-sm ${activeInsuranceType === 'business'
                    ? 'bg-white shadow-md text-[#2D3691]'
                    : 'text-gray-600 hover:bg-gray-300'
                  } cursor-pointer text-center w-full sm:w-auto`}
              >
                Business Insurance
              </button>
            </div>
          </div>
        </div>

        {activeInsuranceType === 'personal' && (
          <div className="px-12 sm:px-4 md:px-8 lg:px-28">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-6 gap-8">
              {servicesData.map((service, index) => (
                <div
                  key={index}
                  onClick={() => handleCardClick(service.path)}
                  className="cursor-pointer h-42 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform"
                >
                  <div className="h-32 flex items-center justify-center">
                    <Image src={service.icon} alt={service.title} className="w-24 h-24" width={96} height={96} />
                  </div>
                  <div className="">
                    <h3 className="text-sm text-center font-medium text-gray-700">{service.title}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeInsuranceType === 'business' && (
          <BusinessInsurance />
        )}
      </div>
    </section>
  );
};

export default InsuranceSolutions;
