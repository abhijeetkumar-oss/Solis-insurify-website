'use client';
import React, { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaChevronUp, FaCalendarAlt, FaArrowRight } from "react-icons/fa";
import { Toaster, toast } from 'react-hot-toast';

const insuranceTypes: string[] = [
  "Health Insurance",
  "Life Insurance",
  "Auto Insurance",
  "Home Insurance",
  "Business Insurance",
  "Other Insurance",
];

const InsuranceForm: React.FC = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedType, setSelectedType] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [lastname, setLastName] = useState<string>("");
  const [dob, setDob] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [pincode, setPincode] = useState('');
  const dateInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [submitting, setSubmitting] = useState(false);

  // Validation function
  const validate = (): string => {
    if (!selectedType) return "Please select insurance type.";
    if (!name.trim()) return "First name is required.";
    if (!lastname.trim()) return "Last name is required.";
    // if (!dob) return "Date of birth is required.";
    if (!phone.match(/^\d{10}$/)) return "Enter a valid 10-digit phone number.";
    if (!email.match(/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/)) return "Enter a valid email address.";
    return "";
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setSubmitting(true);

      const res = await fetch("https://agent-backend.solisinsurify.com/website/lead", {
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
          message: "", // add a textarea later if you want to capture a message
        }),
      });

      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        throw new Error(errText || "Failed to submit");
      }

      const data = await res.json();
      // Optional: show the created lead id
      toast.success(`Form submitted successfully!`);

      // Reset fields
      setSelectedType("");
      setName("");
      setLastName("");
      setDob("");
      setPhone("");
      setEmail("");
      setPincode("");
    } catch (err: any) {
      toast.error(err?.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#2D3691] mb-4">Find Your Perfect Insurance Plan</h2>
          <p className="text-gray-600 mx-auto text-center">
            Answer a few simple questions to discover the insurance coverage that best fits your needs and budget.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">
                  Insurance Type
                </label>

                <div className="relative" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setIsDropdownOpen((prev) => !prev)}
                    className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 text-left focus:outline-none focus:ring-2 focus:ring-[#2D3691] cursor-pointer flex justify-between items-center text-gray-400"
                    aria-haspopup="listbox"
                    aria-expanded={isDropdownOpen}
                  >
                    <span className={selectedType ? "text-gray-600" : ""}>
                      {selectedType || "Select Insurance"}
                    </span>
                    {isDropdownOpen ? (
                      <FaChevronUp className="text-gray-300" />
                    ) : (
                      <FaChevronDown className="text-gray-300" />
                    )}
                  </button>

                  {isDropdownOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                      <ul role="listbox">
                        {insuranceTypes.map((type) => (
                          <li
                            key={type}
                            role="option"
                            aria-selected={selectedType === type}
                            className="text-gray-900 text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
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
                <label className="text-start block text-gray-700 font-medium mb-2">First Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="Enter name"
                  className="text-gray-700 w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                />
              </div>
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Last Name</label>
                <input
                  type="text"
                  value={lastname}
                  onChange={e => setLastName(e.target.value)}
                  placeholder="Enter last name"
                  className="text-gray-700 w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                />
              </div>
              {/* Pincode */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Pincode</label>
                <div className="relative">
                  <input
                    type="text"
                    value={pincode}
                    onChange={e => setPincode(e.target.value.replace(/\D/, ''))} // only numbers
                    maxLength={6}
                    placeholder="Enter Pincode"
                    className="text-gray-700 w-full bg-white border border-gray-300 rounded-lg px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                    inputMode="numeric"
                    pattern="[0-9]*"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                    >
                    </svg>
                  </span>
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="text-start block text-gray-700 font-medium mb-2">Phone Number</label>
                <input
                  type="text"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/, ""))}
                  maxLength={10}
                  placeholder="Enter Phone Number"
                  className="text-gray-700 w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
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
                  className="text-gray-700 w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2D3691]"
                />
              </div>
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={submitting}
                className="bg-[#F26422] text-white px-8 py-3 rounded-lg font-medium hover:bg-[#e05315] transition-colors duration-300 !rounded-button whitespace-nowrap cursor-pointer flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : <>Submit <FaArrowRight className="ml-2" /></>}
              </button>
            </div>
          </div>
        </form>
        {/* Only needs to be rendered once! */}
        <Toaster position="top-center" reverseOrder={false} />
      </div>
    </section>
  );
};

export default InsuranceForm;