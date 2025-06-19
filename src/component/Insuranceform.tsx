import React, { useState } from "react";

const insuranceTypes = [
  "Health Insurance",
  "Life Insurance",
  "Auto Insurance",
  "Home Insurance",
  "Business Insurance",
  "Other Insurance",
];

const InsuranceForm = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Find Your Perfect Insurance Plan</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Answer a few simple questions to discover the insurance coverage that best fits your needs and budget.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {/* Insurance Type Dropdown */}
            <div>
              <label className="text-start block text-gray-700 font-medium mb-2">Insurance Type</label>
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#2D3691] cursor-pointer flex justify-between items-center"
                >
                  <span>{selectedType || "Select Insurance Type"}</span>
                  <i className={`fas fa-chevron-${isDropdownOpen ? "up" : "down"} text-gray-500`}></i>
                </button>
                {isDropdownOpen && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                    <ul>
                      {insuranceTypes.map((type) => (
                        <li
                          key={type}
                          className="text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                          onClick={() => {
                            setSelectedType(type);
                            setIsDropdownOpen(false);
                          }}
                        >
                          {type}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            {/* Name */}
            <div>
              <label className="text-start block text-gray-700 font-medium mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Enter name"
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
              />
            </div>
            {/* Date of Birth */}
            <div>
              <label className="text-start block text-gray-700 font-medium mb-2">Date of Birth</label>
              <input
                type="date"
                value={dob}
                onChange={e => setDob(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
              />
            </div>
            {/* Phone Number */}
            <div>
              <label className="text-start block text-gray-700 font-medium mb-2">Phone Number</label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="Enter Phone Number"
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
              />
            </div>
            {/* Email */}
            <div>
              <label className="text-start block text-gray-700 font-medium mb-2">Email id</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter Email"
                className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
              />
            </div>
          </div>

          {/* Show selected insurance type in the container */}
          {selectedType && (
            <div className="mb-4 text-center">
              <span className="inline-block bg-[#2D3691]/10 text-[#2D3691] px-4 py-2 rounded-lg font-semibold">
                Selected: {selectedType}
              </span>
            </div>
          )}

          <div className="text-center">
            <button className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer">
              Submit <i className="fas fa-arrow-right ml-2"></i>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsuranceForm;