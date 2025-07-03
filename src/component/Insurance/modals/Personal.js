import React from 'react';
import Groupicon from '../../../assets/images/group.png';
import Health from '../../../assets/images/health.png';
import Personalicon from '../../../assets/images/personal.png';
import Motoicon from '../../../assets/images/moto.png';
import Nonicon from '../../../assets/images/nonmoter.png';
import Travel from '../../../assets/images/travel.png';

const moreInsuranceData = [
  { icon: Groupicon, title: 'Individual Insurance' },
  { icon: Health, title: 'Group Insurance' },
  { icon: Personalicon, title: 'Family Insurance' },
  { icon: Motoicon, title: 'Student Insurance' },
  { icon: Nonicon, title: 'Employee Insurance' },
  { icon: Travel, title: 'Driver & Conductor Policy' },
  { icon: Groupicon, title: 'Passenger Insurance' },
  { icon: Health, title: 'Traffic/Travel Insurance' },
  { icon: Personalicon, title: 'Accidental Death Cover' },
  { icon: Motoicon, title: 'Permanent Total Disability (PTD) Cover' },
  { icon: Nonicon, title: 'Permanent Partial Disability (PPD) Cover' },
  { icon: Travel, title: 'Temporary Total Disability (TTD) Cover' },
  { icon: Groupicon, title: "Children's Policy" },
  { icon: Health, title: 'Senior Citizen Cover' },
  { icon: Personalicon, title: 'Adventure Sports Cover' }
];

const PersonalInsuranceModal = ({ onClose }) => {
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

export default PersonalInsuranceModal;