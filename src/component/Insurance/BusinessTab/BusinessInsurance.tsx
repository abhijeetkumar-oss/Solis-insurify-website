import React, { useState } from 'react';
import Shop from '../../../assets/images/shop.png';
import Jew from '../../../assets/images/jew.png';
import Coverage from '../../../assets/images/coverage.png';
import Marine from '../../../assets/images/marine.png';
import Homesecure from '../../../assets/images/homesecure.png';
import Agri from '../../../assets/images/agri.png';
import Credit from '../../../assets/images/credit.png';
import Cyber from '../../../assets/images/cyber.png';
import Cattle from '../../../assets/images/cattle.png';
import Pump from '../../../assets/images/pump.png';
import Leg from '../../../assets/images/leg.png';
import Work from '../../../assets/images/work.png';
import Omi from '../../../assets/images/errors.png';
import Public from '../../../assets/images/public.png';
import Boiler from '../../../assets/images/boiler.png';
import Business from '../../../assets/images/business.png';
import Crop from '../../../assets/images/crop.png';
import STFI from '../../../assets/images/stfi.png';
import Farmer from '../../../assets/images/farmer.png';
import Fidelity from '../../../assets/images/fidelity.png';
import Plant from '../../../assets/images/plant.png';
import Delay from '../../../assets/images/delay.png';
import Multi from '../../../assets/images/multimedia.png';
import Contractor from '../../../assets/images/contrator.png';
import Poly from '../../../assets/images/political.png';
import Eraction from '../../../assets/images/erection.png';
import Earth from '../../../assets/images/earth.png';

const servicesDataa = [
  { icon: Shop, title: 'Shop Insurance' },
  { icon: Jew, title: 'Jewelry Shop Insurance' },
  { icon: Coverage, title: 'Coverage for Valuable' },
  { icon: Marine, title: 'Marine Insurance' },
  { icon: Homesecure, title: 'Home Secure Insurance' },
  { icon: Agri, title: 'Agriculture Insurance' },
  { icon: Credit, title: 'Credit Insurance' },
  { icon: Cyber, title: 'Cyber Risk Insurance' },
  { icon: Cattle, title: 'Cattle Insurance Policy' },
  { icon: Pump, title: 'Agriculture Pump set Policy' },
  { icon: Leg, title: 'Leg tunnel work' },
  { icon: Work, title: 'Workman Compensation' },
  { icon: Omi, title: 'Errors and Omissions' },
  { icon: Public, title: 'Public Liability Insurance' },
  { icon: Boiler, title: 'Boilers and Machinery ' },
  { icon: Business, title: 'Business Surksha Policy' },
  { icon: Crop, title: 'Crop Insurance Policy' },
  { icon: STFI, title: 'STFI Insurance' },
  { icon: Farmer, title: 'Farmer Package Insurance' },
  { icon: Fidelity, title: 'Fidelity Insurance' },
  { icon: Plant, title: 'Plant Glass Insurance' },
  { icon: Delay, title: 'Delay in startup Insurance Policy' },
  { icon: Multi, title: 'Multimedia liability Policy' },
  { icon: Contractor, title: 'Contractor all risk Insurance' },
  { icon: Poly, title: 'Political Insurance Policy' },
  { icon: Eraction, title: 'Erection all risk ' },
  { icon: Earth, title: 'Earthquake,Volcanic Insurance' },
];

const BusinessInsuranceComponent: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  // Calculate how many cards per row based on breakpoints (6 for xl, 5 for lg, 4 for md, 3 for sm, 2 for xs)
  // We'll use 2 rows, so show 12 for xl, 10 for lg, 8 for md, 6 for sm, 4 for xs
  // But for simplicity, show 12 for "two rows" (since xl is the max)
  const cardsPerRow = 6;
  const visibleCards = showAll ? servicesDataa.length : cardsPerRow * 2;

  return (
    <div className="px-2 sm:px-4 md:px-8 lg:px-24">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
        {servicesDataa.slice(0, visibleCards).map((service, index) => (
          <div
            key={index}
            className="cursor-pointer h-32 sm:h-36 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 flex flex-col items-center justify-center transition-all"
          >
            <div className="flex flex-col items-center justify-center h-full w-full px-1 py-2">
              <img
                src={service.icon}
                alt={service.title}
                className="w-10 h-10 sm:w-10 sm:h-10 md:w-16 md:h-16 object-contain mb-1"
              />
              <h3 className="lg:text-sm text-[12px] text-center font-medium text-gray-800 leading-tight">{service.title}</h3>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <button
          className="px-6 py-2 rounded-lg bg-[#F26422] text-white font-medium shadow transition"
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? 'View Less' : 'View More'}
        </button>
      </div>
    </div>
  );
};

export default BusinessInsuranceComponent;