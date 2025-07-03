import React from 'react';
import Groupicon from '../../../assets/images/group.png';
import Health from '../../../assets/images/health.png';
import Personalicon from '../../../assets/images/personal.png';
import Motoicon from '../../../assets/images/moto.png';
import Nonicon from '../../../assets/images/nonmoter.png';
import Travel from '../../../assets/images/travel.png';

const moreInsuranceData = [
  { icon: Groupicon, title: 'Fire' },
  { icon: Health, title: 'Marine' },
  { icon: Personalicon, title: 'Home Secure' },
  { icon: Motoicon, title: 'Credit Insurance' },
  { icon: Nonicon, title: 'Cyber Risk Insurance' },
  { icon: Travel, title: 'Professional indemnity' },
  { icon: Groupicon, title: 'Jewelry shop Insurance' },
  { icon: Health, title: 'Shop Insurance' },
  { icon: Personalicon, title: 'Errors & Omissions' },
  { icon: Motoicon, title: 'Boilers & machinery' },
  { icon: Nonicon, title: 'Workmen`s compensation policy' },
  { icon: Travel, title: 'Cattle Insurance' },
  { icon: Groupicon, title: 'STFI (Storm, Tempest, flood, Inundation)' },
  { icon: Health, title: 'Earthquake, Volcanic activity' },
  { icon: Personalicon, title: 'Leg tunnel work' },
  { icon: Motoicon, title: 'Coverage for valuable documents' },
  { icon: Nonicon, title: 'Contractor Plant in Machinery insurance' },
  { icon: Travel, title: 'Public liability insurance' },
  { icon: Groupicon, title: 'Agriculture Pump set policy' },
  { icon: Health, title: 'Contractor all risk insurance (CAR)' },
  { icon: Personalicon, title: 'Election all risk insurance (EAR)' },
  { icon: Motoicon, title: 'Plant glass insurance policy' },
  { icon: Nonicon, title: 'Fidelity insurance' },
  { icon: Travel, title: 'Mutual fund asserts insurance' },
  { icon: Groupicon, title: 'Multimedia liability insurance' },
  { icon: Health, title: 'Kidnap/Ransom & extortion policy' },
  { icon: Personalicon, title: 'Delay in startup insurance- link to marine cargo' },
  { icon: Motoicon, title: 'Crop insurance policy' },
  { icon: Nonicon, title: 'Art Insurance Policy' },
  { icon: Travel, title: 'Farmer package policy' },
  { icon: Groupicon, title: 'Business Suraksha Policy' },
  { icon: Health, title: 'Political Risk Policy' },
];

const NonmotorInsuranceModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg p-4 w-full max-w-2xl relative max-h-[90vh] flex flex-col">
        <button
          className="absolute top-2 right-3 text-gray-500 text-2xl"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4 text-[#2D3691]">More Insurance Options</h2>
        <div className="overflow-y-auto flex-1 pr-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {moreInsuranceData.map((item, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <img src={item.icon} alt={item.title} className="w-16 h-16 mb-2" />
                <span className="text-sm text-gray-700 text-center">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NonmotorInsuranceModal;