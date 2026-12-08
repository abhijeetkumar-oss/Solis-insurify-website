"use client";
import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FaChevronDown, FaChevronUp, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { sendEnquiryEmail } from "@/utils/emailjs";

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
  // ✅ Default to "Life Insurance"
  const [selectedType, setSelectedType] = useState<string>("Life Insurance");
  const [name, setName] = useState("");
  const [lastname, setlastName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [pincode, setPincode] = useState("");
  const [formAlert, setFormAlert] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const dropdownRef = useRef<HTMLDivElement>(null);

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
    // since we now have a default, this will almost never trigger—but keep it safe:
    if (!selectedType) newErrors.selectedType = "Insurance type is required";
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
      await sendEnquiryEmail({
        firstName: name,
        lastName: lastname,
        email,
        phone,
        pincode,
        insuranceType: selectedType, // will be "Life Insurance" by default
        formName: "Get a Quote — Banner Form",
      });

      setFormAlert({
        type: "success",
        text: "Form submitted successfully! We’ll contact you shortly.",
      });

      // Reset form fields (keep default selection)
      setName("");
      setlastName("");
      setSelectedType("Life Insurance");
      setPincode("");
      setPhone("");
      setEmail("");
    } catch (err: unknown) {
      console.error(err);
      const e = err as { text?: string; message?: string };
      setFormAlert({
        type: "error",
        text: e?.text || e?.message || "Submission failed. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormAlert(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) submitForm();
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
      <p className="mt-1 text-sm text-gray-500 text-center">
        Tell us a few details and we’ll get back to you shortly.
      </p>

      {formAlert && (
        <div
          role="alert"
          className={`mt-6 rounded-lg border px-4 py-3 text-sm ${
            formAlert.type === "success"
              ? "border-green-300 bg-green-50 text-green-700"
              : "border-red-300 bg-red-50 text-red-700"
          }`}
        >
          {formAlert.text}
        </div>
      )}

      {/* First Name and Last Name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mt-8 mb-6">
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First Name"
            className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900  placeholder:text-gray-300 text-sm sm:text-base"
          />
          {errors.name && <div className="text-red-500 text-xs mt-1">{errors.name}</div>}
        </div>
        <div>
          <input
            type="text"
            value={lastname}
            onChange={(e) => setlastName(e.target.value)}
            placeholder="Last Name"
            className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900 placeholder:text-gray-300 text-sm sm:text-base"
          />
          {errors.lastname && <div className="text-red-500 text-xs mt-1">{errors.lastname}</div>}
        </div>
      </div>

      {/* Insurance Type Dropdown */}
      <div className="mb-4 sm:mb-6" ref={dropdownRef}>
        <div className="relative">
          <button
            onClick={(e) => {
              e.preventDefault();
              setIsDropdownOpen((v) => !v);
            }}
            type="button"
            className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#a5acff] cursor-pointer flex justify-between items-center bg-transparent text-sm sm:text-base"
            aria-haspopup="listbox"
            aria-expanded={isDropdownOpen}
          >
            <span className={selectedType ? "text-gray-900" : "text-gray-300"}>
              {selectedType || "Select Insurance"}
            </span>
            {isDropdownOpen ? <FaChevronUp className="text-gray-500" /> : <FaChevronDown className="text-gray-500" />}
          </button>

          {isDropdownOpen && (
            <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
              <ul role="listbox" aria-activedescendant={selectedType}>
                {insuranceTypes.map((type) => {
                  const active = type === selectedType;
                  return (
                    <li
                      id={type}
                      key={type}
                      role="option"
                      aria-selected={active}
                      className={`text-left px-4 py-2 cursor-pointer text-sm sm:text-base ${
                        active ? "bg-gray-100 text-gray-900 font-medium" : "text-gray-700 hover:bg-gray-100"
                      }`}
                      onClick={() => {
                        setSelectedType(type);
                        setIsDropdownOpen(false);
                      }}
                    >
                      {type}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
        {errors.selectedType && <div className="text-red-500 text-xs mt-1">{errors.selectedType}</div>}
      </div>

      {/* Pincode */}
      <div className="mb-4 sm:mb-6 relative">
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
        {/* icon container kept for layout symmetry */}
        <span className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
        {errors.pincode && <div className="text-red-500 text-xs mt-1">{errors.pincode}</div>}
      </div>

      {/* Phone */}
      <div className="mb-4 sm:mb-6">
        <input
          type="text"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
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
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full border border-gray-500 rounded-lg px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-[#a5acff] bg-transparent text-gray-900 placeholder:text-gray-300 text-sm sm:text-base"
        />
        {errors.email && <div className="text-red-500 text-xs mt-1">{errors.email}</div>}
      </div>

      <div className="text-center flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto bg-[#F26422] text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button lg:whitespace-nowrap cursor-pointer disabled:opacity-60 text-sm sm:text-base flex items-center justify-center"
        >
          {submitting ? "Submitting..." : <>Submit <FaArrowRight className="ml-2" /></>}
        </button>
      </div>
    </form>
  );
};

export default GetForm;
