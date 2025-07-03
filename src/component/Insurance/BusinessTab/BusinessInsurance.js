import React, { useState } from 'react';
import { useNavigate,Link } from 'react-router-dom';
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
import Mutual from '../../../assets/images/mutualfun.png';
import Kidnap from '../../../assets/images/kidnap.png';

const servicesDataa = [
  { id: 'shopinsurance', icon: Shop, title: 'Shop Insurance' },
  { id: 'jewelryinsurance', icon: Jew, title: 'Jewelry Shop Insurance' },
  { id: 'coverageforvaluable', icon: Coverage, title: 'Coverage for Valuable' },
  { id: 'marineinsurance', icon: Marine, title: 'Marine Insurance' },
  { id: 'homesecureinsurance', icon: Homesecure, title: 'Home Secure Insurance' },
  { id: 'agricultureinsurance', icon: Agri, title: 'Agriculture Insurance' },
  { id: 'creditinsurance', icon: Credit, title: 'Credit Insurance' },
  { id: 'cyberinsurance', icon: Cyber, title: 'Cyber Risk Insurance' },
  { id: 'cattleinsurance', icon: Cattle, title: 'Cattle Insurance Policy' },
  { id: 'pumpinsurance', icon: Pump, title: 'Agriculture Pump set Policy' },
  { id: 'legtunnelinsurance', icon: Leg, title: 'Leg tunnel work' },
  { id: 'workmancompensation', icon: Work, title: 'Workman Compensation' },
  { id: 'errorsandomissions', icon: Omi, title: 'Errors and Omissions' },
  { id: 'publicliability', icon: Public, title: 'Public Liability Insurance' },
  { id: 'boilersandmachinery', icon: Boiler, title: 'Boilers and Machinery ' },
  { id: 'businesssurkshapolicy', icon: Business, title: 'Business Surksha Policy' },
  { id: 'cropinsurancepolicy', icon: Crop, title: 'Crop Insurance Policy' },
  { id: 'stfiinsurance', icon: STFI, title: 'STFI Insurance' },
  { id: 'farmerpackageinsurance', icon: Farmer, title: 'Farmer Package Insurance' },
  { id: 'fidelityinsurance', icon: Fidelity, title: 'Fidelity Insurance' },
  { id: 'plantglassinsurance', icon: Plant, title: 'Plant Glass Insurance' },
  { id: 'delayinstartupinsurancepolicy', icon: Delay, title: 'Delay in startup Insurance Policy' },
  { id: 'multimedialiability', icon: Multi, title: 'Multimedia liability Policy' },
  { id: 'contractorinsurance', icon: Contractor, title: 'Contractor all risk Insurance' },
  { id: 'politicalinsurance', icon: Poly, title: 'Political Insurance Policy' },
  { id: 'erectioninsurance', icon: Eraction, title: 'Erection all risk ' },
  { id: 'earthquakeinsurance', icon: Earth, title: 'Earthquake,Volcanic Insurance' },
  { id: 'mutualfundassets', icon: Mutual, title: 'Mutual fund asserts' },
  { id: 'kidnapransom', icon: Kidnap, title: 'Kidnap/Ransom & extortion Policy' },
];

const BusinessInsuranceComponent = () => {
  const [showAll, setShowAll] = useState(false);
  const navigate = useNavigate();

  const cardsPerRow = 6;
  const visibleCards = showAll ? servicesDataa.length : cardsPerRow * 2;

  return (
   <div className="px-2 sm:px-4 md:px-8 lg:px-24">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
        {servicesDataa.slice(0, visibleCards).map((service) => (
          <div
            key={service.id}
            className="cursor-pointer h-32 sm:h-36 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 flex flex-col items-center justify-center transition-all"
            onClick={() => navigate(`/business-insurance/${service.id}`)}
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
      {/* Add your list of links here */}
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