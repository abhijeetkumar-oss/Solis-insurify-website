import React, { useState, useRef } from "react";

const insuranceTypes = [
  "Health Insurance",
  "Life Insurance",
  "Auto Insurance",
  "Home Insurance",
  "Business Insurance",
  "Other Insurance",
];

const GetForm = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [name, setName] = useState("");
  const [lastname, setlastName] = useState("");
  const [dob, setDob] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const dateInputRef = useRef(null);

  // Validation function
  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "First name is required";
    if (!lastname.trim()) newErrors.lastname = "Last name is required";
    if (!selectedType) newErrors.selectedType = "Insurance type is required";
    if (!dob.trim()) newErrors.dob = "Date of birth is required";
    if (!pincode.trim()) newErrors.pincode = "PIN code is required";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^\d{10}$/.test(phone)) newErrors.phone = "Enter a valid 10-digit phone number";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) newErrors.email = "Enter a valid email";
    return newErrors;
  };

  // API call function (replace URL with your endpoint)
  const submitForm = async () => {
    setSubmitting(true);
    try {
      const response = await fetch("https://your-api-endpoint.com/insurance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          lastname,
          insuranceType: selectedType,
          dob,
          phone,
          email,
        }),
      });
      if (!response.ok) throw new Error("Failed to submit");
      alert("Form submitted successfully!");
      // Optionally reset form here
    } catch (err) {
      alert("Submission failed. Please try again.");
    }
    setSubmitting(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      submitForm();
    }
  };

  return (
    <form className="relative max-w-xl mx-auto sm:w-full rounded-xl p-4 sm:p-8 bg-transparent" onSubmit={handleSubmit}>
      <h2 className="text-sm lg:text-xl font-bold text-[#2D3691] mb-4 sm:mb-6 text-center">
        Fill in the form to get your insurance information.
      </h2>

      {/* First Name and Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-4 sm:mb-6">
        <div className="flex flex-col items-start">
          <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
            First Name
          </label>
          <input
            id="firstName"
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="First Name"
            className="w-full text-left border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] bg-transparent text-gray-900 placeholder:uppercase placeholder:text-gray-300 text-sm sm:text-base"
          />
          {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
        </div>
        <div className="flex flex-col items-start">
          <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
            Last Name
          </label>
          <input
            id="lastName"
            type="text"
            value={lastname}
            onChange={e => setlastName(e.target.value)}
            placeholder="Last Name"
            className="w-full text-left border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] bg-transparent text-gray-900 placeholder:uppercase placeholder:text-gray-300 text-sm sm:text-base"
          />
          {errors.lastname && <div className="text-red-500 text-xs mt-1">{errors.lastname}</div>}
        </div>
      </div>


      {/* Insurance Type */}
      <div className="mb-4 sm:mb-6">
        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
          Select Insurance
        </label>
        <div className="relative">
          <button
            onClick={e => {
              e.preventDefault();
              setIsDropdownOpen(!isDropdownOpen);
            }}
            type="button"
            className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#2D3691] cursor-pointer flex justify-between items-center bg-transparent text-sm sm:text-base"
          >
            <span className={selectedType ? "text-gray-900" : "text-gray-300"}>
              {selectedType || "SELECT INSURANCE"}
            </span>
            <i className={`fas fa-chevron-${isDropdownOpen ? "up" : "down"} text-gray-500`}></i>
          </button>
          {isDropdownOpen && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
              <ul>
                {insuranceTypes.map(type => (
                  <li
                    key={type}
                    className="text-gray-800 text-left px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm sm:text-base"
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
        {errors.selectedType && <div className="text-red-500 text-xs mt-1">{errors.selectedType}</div>}
      </div>

      {/* Date of Birth */}
      {/* <div className="mb-4 sm:mb-6 relative">
        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
          Date of Birth
        </label>
        <input
          type="text"
          value={dob}
          onChange={e => setDob(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 pr-10 sm:pr-12 focus:outline-none focus:ring-2 focus:ring-[#2D3691] bg-transparent text-gray-900 placeholder:uppercase placeholder:text-gray-300 text-sm sm:text-base"
          placeholder="DD MM YYYY"
          maxLength={10}
          autoComplete="off"
        />
        <button
          type="button"
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-500"
          tabIndex={-1}
          onClick={() => dateInputRef.current && dateInputRef.current.showPicker && dateInputRef.current.showPicker()}
        >
          <i className="fas fa-calendar-alt"></i>
        </button>
        <input
          ref={dateInputRef}
          type="date"
          value={dob}
          onChange={e => setDob(e.target.value)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          tabIndex={-1}
        />
        {errors.dob && <div className="text-red-500 text-xs mt-1">{errors.dob}</div>}
      </div> */}

       {/* PIN Code */}
              <div className="mb-4 sm:mb-6">
                <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-1 text-left">
                  PIN Code
                </label>
                <input
                  id="pincode"
                  type="text"
                  value={pincode}
                  onChange={e => setPincode(e.target.value)}
                  placeholder="Enter PIN code"
                   className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] bg-transparent text-gray-900 placeholder:uppercase placeholder:text-gray-300 text-sm sm:text-base"
        />
                
              </div>


      {/* Phone Number */}
      <div className="mb-4 sm:mb-6">
        <label htmlFor="phonenumber" className="block text-sm font-medium text-gray-700 mb-1 text-left">
          Phone Number
        </label>
        <input
          type="text"
          value={phone}
          onChange={e => setPhone(e.target.value)}
          placeholder="Phone Number"
          className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] bg-transparent text-gray-900 placeholder:uppercase placeholder:text-gray-300 text-sm sm:text-base"
        />
        {errors.phone && <div className="text-red-500 text-xs mt-1">{errors.phone}</div>}
      </div>
      {/* Email */}
      <div className="mb-4 sm:mb-6">
        <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1 text-left">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691] bg-transparent text-gray-900 placeholder:uppercase placeholder:text-gray-300 text-sm sm:text-base"
        />
        {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
      </div>

      <div className="text-center flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto bg-[#F26422] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer disabled:opacity-60 text-sm sm:text-base"
        >
          {submitting ? "Submitting..." : <>Submit <i className="fas fa-arrow-right ml-2"></i></>}
        </button>
      </div>
    </form>
  );
};

export default GetForm;