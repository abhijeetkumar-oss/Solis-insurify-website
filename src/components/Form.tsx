"use client";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FaChevronDown, FaChevronUp, FaCalendarAlt, FaArrowRight } from "react-icons/fa";

const insuranceTypes = [
  "Health Insurance",
  "Life Insurance",
  "Motor Insurance",
  "Group Insurance",
  "Personal Accident Insurance",
  "Travel Insurance",
  "Business Insurance",
  "Other Insurance",
];

const GetForm: React.FC = () => {
  const pathname = usePathname(); // 👈 get current path
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedType, setSelectedType] = useState("");
  const [name, setName] = useState("");
  const [lastname, setlastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [pincode, setPincode] = useState("");

  const dateInputRef = useRef<HTMLInputElement>(null);

  // 👇 set default insurance type based on pathname
  useEffect(() => {
    if (pathname.includes("life-insurance")) {
      setSelectedType("Life Insurance");
    } else if (pathname.includes("health-insurance")) {
      setSelectedType("Health Insurance");
    } else if (pathname.includes("motor-insurance")) {
      setSelectedType("Motor Insurance");
    } else if (pathname.includes("group-insurance")) {
      setSelectedType("Group Insurance");
    } else if (pathname.includes("personal-accidental")) {
      setSelectedType("Personal Accident Insurance");
    }else if (pathname.includes("travel-insurance")) {
      setSelectedType("Travel Insurance");
    }else if (pathname.includes("business-insurance")) {
      setSelectedType("Business Insurance");
    } else {
      setSelectedType(""); 
    }
  }, [pathname]);

  // Validation function
  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!name.trim()) newErrors.name = "First name is required";
    if (!lastname.trim()) newErrors.lastname = "Last name is required";
    if (!selectedType) newErrors.selectedType = "Insurance type is required";
    // if (!dob.trim()) newErrors.dob = "Date of birth is required";
     if (!pincode.trim()) newErrors.pincode = "Pincode is required";
  else if (!/^\d{6}$/.test(pincode)) newErrors.pincode = "Enter a valid 6-digit pincode";
    if (!phone.trim()) newErrors.phone = "Phone number is required";
    else if (!/^[6-9]\d{9}$/.test(phone)) newErrors.phone = "Enter a valid 10-digit Indian mobile number";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) newErrors.email = "Enter a valid email";
    return newErrors;
  };

  const submitForm = async () => {
    setSubmitting(true);
    try {
      const response = await fetch(
        "https://agent-backend.solisinsurify.com/website/lead",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "*/*",
          },
          body: JSON.stringify({
            firstName: name,
            lastName: lastname,
            email,
            pincode,
            phone,
            insuranceType: selectedType,
            message: "", // you can add a message field if you add it to UI
          }),
        }
      );

      if (!response.ok) throw new Error("Failed to submit");

      const data = await response.json();
      // console.log("Form submitted successfully:", data);

      alert("Form submitted successfully! We’ll contact you shortly.");

      // Reset form fields
      setName("");
      setlastName("");
      setSelectedType("");
      setPincode("");
      setPhone("");
      setEmail("");
    } catch (err) {
      console.error(err);
      alert("Submission failed. Please try again.");
    }
    setSubmitting(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      submitForm();
    }
  };

  return (
    <form className="relative w-full mx-auto sm:w-full rounded-xl lg:p-4" onSubmit={handleSubmit}>
      <div>
        <Image
          src="/images/insurify.png"
          alt="Solis Insurify"
          width={120}
          height={120}
          priority
          className="w-1/3 mx-auto h-auto object-contain"
        />
      </div>
      <p className="mt-1 text-sm text-gray-500 text-center">Tell us a few details and we’ll get back to you shortly.</p>

      {/* First Name and Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 mb-6">
        <div>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="First Name"
            className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900  placeholder:text-gray-300 text-sm sm:text-base"
          />
          {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
        </div>
        <div>
          <input
            type="text"
            value={lastname}
            onChange={e => setlastName(e.target.value)}
            placeholder="Last Name"
            className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900 placeholder:text-gray-300 text-sm sm:text-base"
          />
          {errors.lastname && <div className="text-red-500 text-xs mt-1">{errors.lastname}</div>}
        </div>
      </div>

      {/* Insurance Type Dropdown */}
      <div className="mb-4 sm:mb-6">
        <div className="relative">
          <button
            onClick={e => {
              e.preventDefault();
              setIsDropdownOpen(!isDropdownOpen);
            }}
            type="button"
            className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#a5acff] cursor-pointer flex justify-between items-center bg-transparent text-sm sm:text-base"
          >
            <span className={selectedType ? "text-gray-900" : "text-gray-300"}>
              {selectedType || "Select Insurance"}
            </span>
            {isDropdownOpen ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
          </button>
          {isDropdownOpen && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
              <ul>
                {insuranceTypes.map(type => (
                  <li
                    key={type}
                    className="text-gray-700 text-left px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm sm:text-base"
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

      {/* PinCode */}
      <div className="mb-4 sm:mb-6">
        <input
          type="text"
          value={pincode}
          onChange={e => setPincode(e.target.value.replace(/\D/, ""))} // Only numbers
          className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 pr-10 sm:pr-12 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900  placeholder:text-gray-300 text-sm sm:text-base"
          placeholder="Enter Pincode"
          maxLength={6}
          autoComplete="off"
          inputMode="numeric"
          pattern="[0-9]*"
        />
        <span
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
          tabIndex={-1}
        >
          {/* Simple map pin SVG */}
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          ></svg>
        </span>
        {errors.pincode && <div className="text-red-500 text-xs mt-1">{errors.pincode}</div>}
      </div>

      {/* Phone Number */}
      <div className="mb-4 sm:mb-6">
        <input
          type="text"
          value={phone}
          onChange={e => setPhone(e.target.value.replace(/\D/, ""))}
          maxLength={10}
          placeholder="Phone Number"
          className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900  placeholder:text-gray-300 text-sm sm:text-base"
        />
        {errors.phone && <div className="text-red-500 text-xs mt-1">{errors.phone}</div>}
      </div>

      {/* Email */}
      <div className="mb-4 sm:mb-6">
        <input
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900 placeholder:text-gray-300 text-sm sm:text-base"
        />
        {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
      </div>

      <div className="text-center flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto bg-[#F26422] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer disabled:opacity-60 text-sm sm:text-base flex items-center justify-center"
        >
          {submitting ? "Submitting..." : <>Submit <FaArrowRight className="ml-2" /></>}
        </button>
      </div>
    </form>
  );
};

export default GetForm;
