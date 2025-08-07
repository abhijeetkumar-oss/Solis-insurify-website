"use client";

import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

import ShopInsurance from '../../../public/images/shop.png';
import JewelryInsurance from '../../../public/images/jew.png';
import CoverageForValuable from '../../../public/images/coverage.png';
import MarineInsurance from '../../../public/images/marine.png';
import HomeSecureInsurance from '../../../public/images/homesecure.png';
import AgricultureInsurance from '../../../public/images/agri.png';
import CreditInsurance from '../../../public/images/credit.png';   
import CyberInsurance from '../../../public/images/cyber.png';
import CattleInsurance from '../../../public/images/cattle.png';
import PumpInsurance from '../../../public/images/pump.png';
import LegTunnelInsurance from '../../../public/images/leg.png';
import WorkmanCompensation from '../../../public/images/work.png';
import ErrorsAndOmissions from '../../../public/images/errors.png';
import PublicLiability from '../../../public/images/public.png';
import BoilersAndMachinery from '../../../public/images/boiler.png';
import BusinessSurkshaPolicy from '../../../public/images/business.png';
import CropInsurancePolicy from '../../../public/images/crop.png';
import STFIInsurance from '../../../public/images/stfi.png';
import FarmerPackageInsurance from '../../../public/images/farmer.png';
import FidelityInsurance from '../../../public/images/fidelity.png';   
import PlantGlassInsurance from '../../../public/images/plant.png';
import DelayInStartupInsurancePolicy from '../../../public/images/delay.png';
import MultimediaLiability from '../../../public/images/multimedia.png';
import ContractorInsurance from '../../../public/images/contrator.png';
import PoliticalInsurance from '../../../public/images/political.png';
import ErectionInsurance from '../../../public/images/erection.png';
import EarthquakeInsurance from '../../../public/images/earth.png';
import MutualFundAssets from '../../../public/images/mutualfun.png';
import Kidnapransom from '../../../public/images/kidnap.png';

type Service = {
  id: string;
  icon: StaticImageData;
  title: string;
};

const servicesDataa: Service[] = [
  { id: "shopinsurance", icon: ShopInsurance, title: "Shop Insurance" },
  { id: "jewelryinsurance", icon: JewelryInsurance, title: "Jewelry Shop Insurance" },
  { id: "coverageforvaluable", icon: CoverageForValuable, title: "Coverage for Valuable" },
  { id: "marineinsurance", icon: MarineInsurance, title: "Marine Insurance" },
  { id: "homesecureinsurance", icon: HomeSecureInsurance, title: "Home Secure Insurance" },
  { id: "agricultureinsurance", icon: AgricultureInsurance, title: "Agriculture Insurance" },
  { id: "creditinsurance", icon: CreditInsurance, title: "Credit Insurance" },
  { id: "cyberinsurance", icon: CyberInsurance, title: "Cyber Risk Insurance" },
  { id: "cattleinsurance", icon: CattleInsurance, title: "Cattle Insurance Policy" },
  { id: "pumpinsurance", icon: PumpInsurance, title: "Agriculture Pump set Policy" },
  { id: "legtunnelinsurance", icon: LegTunnelInsurance, title: "Leg tunnel work" },
  { id: "workmancompensation", icon: WorkmanCompensation, title: "Workman Compensation" },
  { id: "errorsandomissions", icon: ErrorsAndOmissions, title: "Errors and Omissions" },
  { id: "publicliability", icon: PublicLiability, title: "Public Liability Insurance" },
  { id: "boilersandmachinery", icon: BoilersAndMachinery, title: "Boilers and Machinery" },
  { id: "businesssurkshapolicy", icon: BusinessSurkshaPolicy, title: "Business Surksha Policy" },
  { id: "cropinsurancepolicy", icon: CropInsurancePolicy, title: "Crop Insurance Policy" },
  { id: "stfiinsurance", icon: STFIInsurance, title: "STFI Insurance" },
  { id: "farmerpackageinsurance", icon: FarmerPackageInsurance, title: "Farmer Package Insurance" },
  { id: "fidelityinsurance", icon: FidelityInsurance, title: "Fidelity Insurance" },
  { id: "plantglassinsurance", icon: PlantGlassInsurance, title: "Plant Glass Insurance" },
  { id: "delayinstartupinsurancepolicy", icon: DelayInStartupInsurancePolicy, title: "Delay in startup Insurance Policy" },
  { id: "multimedialiability", icon: MultimediaLiability, title: "Multimedia liability Policy" },
  { id: "contractorinsurance", icon: ContractorInsurance, title: "Contractor all risk Insurance" },
  { id: "politicalinsurance", icon: PoliticalInsurance, title: "Political Insurance Policy" },
  { id: "erectioninsurance", icon: ErectionInsurance, title: "Erection all risk" },
  { id: "earthquakeinsurance", icon: EarthquakeInsurance, title: "Earthquake,Volcanic Insurance" },
  { id: "mutualfundassets", icon: MutualFundAssets, title: "Mutual fund asserts" },
  { id: "kidnapransom", icon: Kidnapransom, title: "Kidnap/Ransom & extortion Policy" },
];

const cardsPerRow = 6;

const BusinessInsuranceComponent: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  const visibleCards = showAll ? servicesDataa.length : cardsPerRow * 2;

  return (
    <div className="px-2 sm:px-4 md:px-8 lg:px-24">
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 md:gap-8">
        {servicesDataa.slice(0, visibleCards).map((service) => (
          <Link
            href={`/business-insurance/${service.id}`}
            key={service.id}
            className="cursor-pointer h-32 sm:h-36 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 flex flex-col items-center justify-center transition-all"
          >
            <div className="flex flex-col items-center justify-center h-full w-full px-1 py-2">
              <Image
                src={service.icon}
                alt={service.title}
                width={64}
                height={64}
                className="w-10 h-10 sm:w-10 sm:h-10 md:w-16 md:h-16 object-contain mb-1"
                priority={true}
              />
              <h3 className="lg:text-sm text-[12px] text-center font-medium text-gray-800 leading-tight">
                {service.title}
              </h3>
            </div>
          </Link>
        ))}
      </div>
      <div className="flex justify-center mt-6">
        <button
          className="px-6 py-2 rounded-lg bg-[#F26422] text-white font-medium shadow transition"
          onClick={() => setShowAll((prev) => !prev)}
        >
          {showAll ? "View Less" : "View More"}
        </button>
      </div>
    </div>
  );
};

export default BusinessInsuranceComponent;