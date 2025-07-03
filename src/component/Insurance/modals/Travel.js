import React from 'react';
import Groupicon from '../../../assets/images/group.png';
import Health from '../../../assets/images/health.png';
import Personalicon from '../../../assets/images/personal.png';
import Motoicon from '../../../assets/images/moto.png';
import Nonicon from '../../../assets/images/nonmoter.png';
import Travel from '../../../assets/images/travel.png';

const moreInsuranceData = [
  { icon: Travel, title: 'Domestic Travel Insurance' },
  { icon: Travel, title: 'International Travel Insurance' },
  { icon: Travel, title: 'Single Trip Travel Insurance' },
  { icon: Travel, title: 'Multi-Trip Travel Insurance' },
  { icon: Personalicon, title: 'Student Travel Insurance' },
  { icon: Health, title: 'Senior Citizen Travel Insurance' },
  { icon: Groupicon, title: 'Family Travel Insurance' },
  { icon: Groupicon, title: 'Business Travel Insurance' },
  { icon: Groupicon, title: 'Group Travel Insurance' },
  { icon: Travel, title: 'Pilgrimage Travel Insurance (e.g., Hajj, Umrah, Char Dham)' },
  { icon: Motoicon, title: 'Adventure Travel Insurance' },
  { icon: Travel, title: 'Cruise Travel Insurance' },
  { icon: Travel, title: 'Schengen Travel Insurance' },
  { icon: Health, title: 'Medical Travel Insurance' },
  { icon: Travel, title: 'Trip Cancellation & Interruption Insurance' },
  { icon: Nonicon, title: 'Baggage Loss & Delay Cover' },
  { icon: Motoicon, title: 'Flight Delay & Missed Connection Cover' },
  { icon: Personalicon, title: 'Personal Liability During Travel' },
  { icon: Health, title: 'Accidental Death & Repatriation Cover' },
  { icon: Travel, title: 'Travel Insurance for COVID-19' },
];

const TravelInsuranceModal = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl relative">
        <button
          className="absolute top-2 right-3 text-gray-500 text-2xl"
          onClick={onClose}
        >
          &times;
        </button>
        <h2 className="text-xl font-bold mb-4 text-[#2D3691]">More Insurance Options</h2>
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
  );
};

export default TravelInsuranceModal;